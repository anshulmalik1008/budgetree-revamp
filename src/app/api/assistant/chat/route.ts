import { NextRequest, NextResponse } from "next/server";
import { POST as knowledgeAnswer } from "../route";
import { saveChat } from "@/lib/taraStore";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Entry = { role: "user" | "assistant"; content: string };
const DEVANAGARI = /[\u0900-\u097F]/;
const HINGLISH = /\b(kya|kaise|kese|kaisi|kaisa|hai|hain|ho|hoon|hu|batao|btao|bata|bataiye|batayiye|mujhe|mujhko|mera|meri|karna|krna|chahiye|chaiye|karo|kro|kr|samjhao|kitna|kitne|sare|sab|iska|iske|aap|tum|tera|hum|bhai|kaun|kon|kab|kyu|kyun|kahan|naam|haan|nahi|nhi|accha|achha|acha|theek|thik|milta|milega|wala|wali|dena|dedo|shukriya|dhanyavad|namaste|ji|yaar|abhi|aaj|kal|sunao|suno|bolo|dikhao|ek|baje|mausam|haal|raha|rahi|rahe|lagta|pata|kuch|batana|chalo|karti|karte|sakti|sakte)\b/i;

function detectLanguage(last: string): "hi" | "en" | "hinglish" {
  if (DEVANAGARI.test(last)) return "hi";
  if (HINGLISH.test(last)) return "hinglish";
  return "en";
}

export async function POST(req: NextRequest) {
  const length = Number(req.headers.get("content-length") || "0");
  if (length > 18_000) {
    return NextResponse.json({ message: "Message is too long" }, { status: 413 });
  }
  let input: unknown;
  try { input = await req.json(); } catch {
    return NextResponse.json({ message: "Invalid JSON" }, { status: 400 });
  }
  if (!input || typeof input !== "object") {
    return NextResponse.json({ message: "Invalid chat request" }, { status: 400 });
  }
  const data = input as Record<string, unknown>;
  const messages: Entry[] = Array.isArray(data.messages)
    ? data.messages.slice(-12)
      .filter((value): value is Entry => Boolean(value) &&
        (value.role === "assistant" || value.role === "user") &&
        typeof value.content === "string" && Boolean(value.content.trim()))
      .map((value) => ({ role: value.role, content: value.content.slice(0, 1300) }))
    : [];
  const last = messages[messages.length - 1];
  if (!last || last.role !== "user") {
    return NextResponse.json({ message: "Please enter your question." }, { status: 400 });
  }

  const payload = {
    message: last.content,
    mode: data.mode === "voice" ? "voice" : "chat",
    language: detectLanguage(last.content),
    history: messages.slice(0, -1).slice(-8).map((m) => ({
      role: m.role, text: m.content
    })),
  };
  try {
    const internalReq = new NextRequest(new URL("/api/assistant", req.url), {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // Propagate forwarded information for the same visitor rate limit.
        ...(req.headers.get("x-forwarded-for") ?
          { "x-forwarded-for": req.headers.get("x-forwarded-for")! } : {})
      },
      body: JSON.stringify(payload)
    });
    const result = await knowledgeAnswer(internalReq);
    if (!result.ok) {
      return NextResponse.json({
        message: result.status === 429
          ? "Tara has received too many requests. Please try again shortly."
          : "Tara's website knowledge service is temporarily unavailable."
      }, { status: result.status });
    }
    const parsed: unknown = await result.json();
    if (!parsed || typeof parsed !== "object") throw new Error("Empty answer");
    const { answer } = parsed as { answer?: string };
    if (!answer) throw new Error("Empty answer");
    await saveChat(typeof data.sid === "string" ? data.sid : "", last.content, answer,
      typeof data.page === "string" ? data.page : "");
    const encoder = new TextEncoder();
    const output = new ReadableStream({
      async start(controller) {
        // The original Tara ZIP widget expects newline-delimited JSON.
        // Split after sentence ends and newlines without dropping any characters,
        // so line breaks and numbered lists reach the widget intact.
        // Stream a few words at a time with a short pause so Tara "types" like a
        // person (total typing time is capped so long answers stay quick).
        const pieces = answer.match(/\S+\s*/g) ?? [answer];
        const step = Math.max(2, Math.ceil(pieces.length / 90));
        const pause = Math.min(38, Math.max(12, 2400 / Math.ceil(pieces.length / step)));
        if (data.mode !== "voice") await new Promise((r) => setTimeout(r, 350));
        for (let i = 0; i < pieces.length; i += step) {
          controller.enqueue(encoder.encode(JSON.stringify({ t: "text", v: pieces.slice(i, i + step).join("") }) + "\n"));
          if (data.mode !== "voice") await new Promise((r) => setTimeout(r, pause));
        }
        // Visitors asking for a demo, callback, pricing or sales get Tara's lead form
        const wantsContact = /\b(demo|callback|call back|call me|contact|sales|quote|quotation|pricing|price|baat|sampark)\b|डेमो|संपर्क|कॉल|बात/i.test(last.content);
        if (wantsContact && data.leadDone !== true) {
          controller.enqueue(encoder.encode(JSON.stringify({ t: "action", v: "lead_form" }) + "\n"));
        }
        controller.enqueue(encoder.encode(JSON.stringify({ t: "done" }) + "\n"));
        controller.close();
      }
    });
    return new Response(output, { headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store, no-transform",
      "X-Content-Type-Options": "nosniff"
    } });
  } catch {
    return NextResponse.json({ message: "Tara is temporarily unavailable." }, { status: 503 });
  }
}
