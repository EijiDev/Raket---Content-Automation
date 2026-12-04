import { createClient } from "@supabase/supabase-js";
import { parseSignup, type WaitlistReply } from "@/lib/waitlist";

const reply = (body: WaitlistReply, status: number) => Response.json(body, { status });

const UNIQUE_VIOLATION = "23505";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return reply({ ok: false, message: "May mali sa form. Subukan ulit." }, 400);
  }

  const parsed = parseSignup(body);
  // Let bots think it worked, so they do not try harder.
  if ("bot" in parsed) return reply({ ok: true }, 200);
  if ("error" in parsed) return reply({ ok: false, message: parsed.error }, 400);

  const url = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) {
    console.error("Waitlist: SUPABASE_URL or SUPABASE_SECRET_KEY is missing. See .env.example.");
    return reply({ ok: false, message: "Hindi pa bukas ang waitlist. Balik ka mamaya." }, 503);
  }

  try {
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { error } = await supabase.from("waitlist").insert(parsed.row);
    // Already signed up: answer the same way, so nobody can probe who is on the list.
    if (error && error.code !== UNIQUE_VIOLATION) {
      console.error("Waitlist insert failed:", error.code, error.message);
      return reply({ ok: false, message: "Hindi na-save. Subukan ulit mamaya." }, 500);
    }
  } catch (e) {
    console.error("Waitlist insert crashed:", e instanceof Error ? e.message : "unknown");
    return reply({ ok: false, message: "Hindi na-save. Subukan ulit mamaya." }, 500);
  }
  return reply({ ok: true }, 200);
}
