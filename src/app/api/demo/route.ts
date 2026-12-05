import { NextResponse } from "next/server";
import { SAVE_FAILED_MESSAGE, saveSubmission } from "@/lib/submissions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { name, email, phone, company, role, industry, size, interests, date, slot, notes } =
      body as Record<string, unknown>;

    if (!name || typeof name !== "string" || name.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please share your name." },
        { status: 400 }
      );
    }
    if (!email || typeof email !== "string" || !EMAIL.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please share a valid work email." },
        { status: 400 }
      );
    }
    if (!company || typeof company !== "string" || company.trim().length < 2) {
      return NextResponse.json(
        { ok: false, error: "Please share your company name." },
        { status: 400 }
      );
    }
    if (!date || typeof date !== "string" || !slot || typeof slot !== "string") {
      return NextResponse.json(
        { ok: false, error: "Please pick a date and time slot." },
        { status: 400 }
      );
    }

    const saved = await saveSubmission("demo", {
      name: name.trim(),
      email: email.trim(),
      phone: typeof phone === "string" ? phone.trim().slice(0, 20) : "",
      company: company.trim(),
      role: typeof role === "string" ? role.slice(0, 60) : "",
      industry: typeof industry === "string" ? industry.slice(0, 80) : "",
      size: typeof size === "string" ? size : "",
      interests: Array.isArray(interests) ? interests.filter((x) => typeof x === "string").slice(0, 12) : [],
      date,
      slot,
      notes: typeof notes === "string" ? notes.trim().slice(0, 2000) : "",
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
