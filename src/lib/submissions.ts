import "server-only";
import { redisBatch, storageConfigured } from "./taraStore";

/* Website form submissions (contact, demo, newsletter).
   On Vercel the filesystem is read-only, so submissions go to the same
   Redis store the assistant uses and appear in /admin/leads.
   In local development without Redis they are written to ./data. */

export type SaveResult = { ok: true; id: string } | { ok: false };

export async function saveSubmission(kind: "contact" | "demo" | "newsletter", fields: Record<string, unknown>): Promise<SaveResult> {
  const now = Date.now();
  const id = `${kind.slice(0, 1).toUpperCase()}-${now.toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const flat: Record<string, string> = {
    id,
    createdAt: String(now),
    status: "new",
    source: kind,
  };
  for (const [k, v] of Object.entries(fields)) {
    flat[k] = Array.isArray(v) ? v.join(", ") : String(v ?? "").slice(0, 2000);
  }
  // Admin table reads "need" - fill it with the most useful text
  if (!flat.need) {
    const meta = [
      flat.date && flat.slot ? `Demo slot: ${flat.date} ${flat.slot} IST` : "",
      flat.topic ? `Topic: ${flat.topic}` : "",
      flat.interests ? `Interests: ${flat.interests}` : flat.solution ? `Interest: ${flat.solution}` : "",
      flat.industry ? `Industry: ${flat.industry}` : "",
      flat.role ? `Role: ${flat.role}` : "",
      flat.size || flat.users ? `Size: ${flat.size || flat.users}` : "",
    ].filter(Boolean);
    flat.need = [flat.message || flat.notes, meta.join(" · ")].filter(Boolean).join("\n") || kind;
  }

  if (storageConfigured()) {
    try {
      await redisBatch([
        ["HSET", "bt:lead:" + id, ...Object.entries(flat).flat()],
        ["ZADD", "bt:leads", String(now), id],
      ]);
      return { ok: true, id };
    } catch {
      return { ok: false };
    }
  }

  if (process.env.NODE_ENV !== "production") {
    try {
      const { appendFile, mkdir } = await import("fs/promises");
      const path = await import("path");
      const dir = path.join(process.cwd(), "data");
      await mkdir(dir, { recursive: true });
      await appendFile(path.join(dir, `${kind}.json`), JSON.stringify(flat) + "\n");
      return { ok: true, id };
    } catch {
      return { ok: false };
    }
  }
  return { ok: false };
}

export const SAVE_FAILED_MESSAGE =
  "We could not save your request right now. Please email sales@budgetree.in or call +91 91939 11100.";
