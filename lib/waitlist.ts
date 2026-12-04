import { PRIVACY_VERSION } from "./site";

export type WaitlistReply = { ok: true } | { ok: false; message: string };

const ROLES = ["seller", "creator", "business"] as const;

export type WaitlistRow = {
  email: string;
  role: (typeof ROLES)[number] | null;
  consent_version: string;
};

type Parsed = { row: WaitlistRow } | { bot: true } | { error: string };

/** Checks what the browser sent. Never trust the form on its own. */
export function parseSignup(body: unknown): Parsed {
  if (typeof body !== "object" || body === null) return { error: "May mali sa form. Subukan ulit." };
  const { email, role, consent, website } = body as Record<string, unknown>;

  if (typeof website === "string" && website.trim() !== "") return { bot: true };

  const clean = typeof email === "string" ? email.trim().toLowerCase() : "";
  if (clean.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean)) {
    return { error: "Parang mali ang email. Paki-check." };
  }
  if (consent !== true) {
    return { error: "Kailangan namin ang payag mo bago i-save ang email mo." };
  }
  return {
    row: {
      email: clean,
      role: ROLES.find((r) => r === role) ?? null,
      consent_version: PRIVACY_VERSION,
    },
  };
}
