"use client";

import { useEffect } from "react";
import { DEVELOPER } from "@/lib/constants";

const badge =
  "color:#fff9f4;background:#32101f;font-weight:700;padding:4px 10px;border-radius:6px";
const label = "color:#7a6f73;font-weight:600";
const value = "color:#542342;font-weight:700";
const note = "color:#737d5b;font-weight:600";

let printed = false;

/** Prints the project credits in the browser console (once, after hydration). */
export function DevConsole() {
  useEffect(() => {
    if (printed) return;
    printed = true;
    console.log("%c🌸 گل قشنگ", badge);
    console.log("%cساخته‌شده توسط", label, `%c${DEVELOPER.name}`, value);
    console.log("%cسازمان", label, `%c${DEVELOPER.organization}`, value);
    console.log("%cGitHub", label, `%c${DEVELOPER.github}`, value);
    console.log("%cEmail", label, `%c${DEVELOPER.email}`, value);
    console.log("%cPortfolio", label, `%c${DEVELOPER.portfolio}`, value);
    console.log(
      "%cNext.js + Supabase — نه وردپرس 😉  (مسیر /wp-admin فقط یک شوخی است)",
      note,
    );
  }, []);

  return null;
}
