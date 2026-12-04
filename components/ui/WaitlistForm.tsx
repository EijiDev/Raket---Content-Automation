"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import type { WaitlistReply } from "@/lib/waitlist";

const ROLES = [
  ["seller", "Online seller"],
  ["creator", "Creator"],
  ["business", "Business page"],
] as const;

type Status = { kind: "idle" | "sending" | "done" | "error"; text?: string };

export function WaitlistForm() {
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const doneRef = useRef<HTMLHeadingElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setStatus({ kind: "sending" });
    try {
      const res = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: data.get("email"),
          role: data.get("role"),
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      const reply = (await res.json()) as WaitlistReply;
      if (!reply.ok) return setStatus({ kind: "error", text: reply.message });
      setStatus({ kind: "done" });
      requestAnimationFrame(() => doneRef.current?.focus());
    } catch {
      setStatus({ kind: "error", text: "Hindi umabot sa amin. Check mo ang internet mo at subukan ulit." });
    }
  }

  if (status.kind === "done") {
    return (
      <div className="rounded-[1.4rem] bg-ink p-8 text-cream sm:p-10">
        <h3 ref={doneRef} tabIndex={-1} className="display text-3xl text-lime outline-none sm:text-4xl">
          Ayos, nasa listahan ka na.
        </h3>
        <p className="mt-4 text-lg">Ie-email ka namin kapag bukas na ang beta. Balik ka muna sa pagbebenta.</p>
      </div>
    );
  }

  const sending = status.kind === "sending";
  return (
    <form onSubmit={submit} className="rounded-[1.4rem] bg-ink p-6 text-cream sm:p-9">
      <label htmlFor="wl-email" className="text-lg font-semibold">
        Email mo
      </label>
      <input
        id="wl-email"
        name="email"
        type="email"
        required
        maxLength={254}
        autoComplete="email"
        inputMode="email"
        placeholder="ikaw@email.com"
        aria-describedby="wl-status"
        className="mt-2 block w-full rounded-xl border-2 border-[#4a4a57] bg-charcoal px-4 py-3.5 text-lg placeholder:text-ash-hi focus:border-lime focus:outline-none"
      />

      <fieldset className="mt-6">
        <legend className="text-lg font-semibold">
          Ano ang raket mo? <span className="font-normal text-ash-hi">(kahit hindi sagutan)</span>
        </legend>
        <div className="mt-2.5 flex flex-wrap gap-2.5">
          {ROLES.map(([value, label]) => (
            <label key={value} className="relative">
              <input type="radio" name="role" value={value} className="peer absolute inset-0 opacity-0" />
              <span className="block rounded-xl bg-charcoal px-4 py-3 font-medium transition-all peer-checked:-rotate-2 peer-checked:bg-lime peer-checked:text-ink peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-lime hover:bg-line peer-checked:hover:bg-lime">
                {label}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Bots fill this in, people never see it. */}
      <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <label className="mt-6 flex items-start gap-3 text-base leading-snug">
        <input type="checkbox" name="consent" required className="mt-0.5 size-6 shrink-0 accent-lime" />
        <span>
          Pumapayag akong i-save ni Raket ang email ko para balitaan ako tungkol sa launch. Nabasa ko ang{" "}
          <Link prefetch={false} href="/privacy" className="font-semibold underline decoration-lime decoration-2 underline-offset-4">
            Privacy Policy
          </Link>
          .
        </span>
      </label>

      <button type="submit" disabled={sending} className="press mt-7 w-full text-lg">
        {sending ? "Sinasave…" : "Ilista mo ako"}
      </button>
      <p id="wl-status" role="status" className="mt-4 min-h-6 text-base font-medium text-coral empty:hidden">
        {status.kind === "error" ? status.text : ""}
      </p>
    </form>
  );
}
