import { NextResponse } from "next/server";
import { SAVE_FAILED_MESSAGE, saveSubmission } from "@/lib/submissions";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const { email } = body as { email?: unknown };

    if (!email || typeof email !== "string" || !EMAIL.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please share a valid email." },
        { status: 400 }
      );
    }

    const saved = await saveSubmission("newsletter", { email: email.trim() });
    if (!saved.ok) {
      return NextResponse.json({ ok: false, error: SAVE_FAILED_MESSAGE }, { status: 503 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
