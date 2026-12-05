import { NextResponse } from "next/server";
import { SAVE_FAILED_MESSAGE, saveSubmission } from "@/lib/submissions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const {
      name,
      email,
      region,
      country,
      phone,
      users,
      solution,
      message,
      company,
      role,
      industry,
      topic,
    } = body as Record<string, unknown>;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please share your name." },
        { status: 400 }
      );
    }
    if (!email || typeof email !== "string" || !EMAIL.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please share a valid email." },
        { status: 400 }
      );
    }
    if (!message || typeof message !== "string" || message.trim().length < 5) {
      return NextResponse.json(
        { ok: false, error: "Please write a short message." },
        { status: 400 }
      );
    }

    const saved = await saveSubmission("contact", {
      name: name.trim(),
      email: email.trim(),
      region: typeof region === "string" ? region : "",
      country: typeof country === "string" ? country : "",
      phone: typeof phone === "string" ? phone : "",
      company: typeof company === "string" ? company : "",
      role: typeof role === "string" ? role.slice(0, 60) : "",
      industry: typeof industry === "string" ? industry.slice(0, 80) : "",
      topic: typeof topic === "string" ? topic.slice(0, 60) : "",
      users: typeof users === "string" ? users : "",
      solution: typeof solution === "string" ? solution : "",
      message: message.trim(),
      page: req.headers.get("referer") || "",
    });
    if (!saved.ok) {
      return NextResponse.json({ ok: false, error: SAVE_FAILED_MESSAGE }, { status: 503 });
    }
    const id = saved.id;

    return NextResponse.json({ ok: true, id });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
