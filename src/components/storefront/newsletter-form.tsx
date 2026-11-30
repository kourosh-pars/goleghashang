"use client";

import { useState } from "react";

export function NewsletterForm() {
  const [state, setState] = useState<"idle" | "submitting" | "done" | "error">(
    "idle",
  );
  const [email, setEmail] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState("error");
      return;
    }
    setState("submitting");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      if (!res.ok) throw new Error();
      setState("done");
      setEmail("");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return (
      <p className="mt-6 rounded-full bg-ivory/10 px-6 py-3.5 text-sm font-bold text-ivory">
        🌸 خوش آمدی! از این پس در جریان تازه‌های گلستان خواهی بود.
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor="newsletter-email" className="sr-only">
          ایمیل شما
        </label>
        <input
          id="newsletter-email"
          type="email"
          dir="ltr"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setState("idle");
          }}
          placeholder="you@example.com"
          className="h-13 flex-1 rounded-full border border-white/15 bg-ivory/10 px-6 text-left text-sm text-ivory placeholder:text-rose-soft/50 focus:border-gold focus:outline-none"
        />
        <button
          type="submit"
          disabled={state === "submitting"}
          className="h-13 rounded-full bg-gold px-8 text-sm font-bold text-plum-deep transition-all hover:bg-gold-deep hover:text-ivory disabled:opacity-60"
        >
          {state === "submitting" ? "در حال ارسال…" : "عضویت در خبرنامه"}
        </button>
      </div>
      {state === "error" ? (
        <p className="mt-2.5 text-xs font-medium text-rose-soft">
          لطفاً یک ایمیل معتبر وارد کنید.
        </p>
      ) : null}
    </form>
  );
}
