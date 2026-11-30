import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/supabase/server";
import { LoginForm } from "@/components/admin/login-form";

export const metadata: Metadata = {
  title: "ورود مدیر | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await isAdmin()) redirect("/admin");

  return (
    <div className="relative grid min-h-dvh place-items-center overflow-hidden bg-gradient-to-br from-plum via-wine to-plum px-4">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-24 -top-24 h-96 w-96 rounded-full bg-rose/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -end-24 h-96 w-96 rounded-full bg-gold/10 blur-3xl"
      />
      <LoginForm />
    </div>
  );
}
