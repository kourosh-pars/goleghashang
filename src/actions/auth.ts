"use server";

import { redirect } from "next/navigation";
import { createClient, getUserProfile } from "@/lib/supabase/server";

export interface AdminLoginState {
  error: string | null;
}

export async function adminLoginAction(
  prev: AdminLoginState,
  formData: FormData,
): Promise<AdminLoginState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");

  if (!email || !password) return { error: "ایمیل و رمز عبور را وارد کنید." };

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return { error: "اتصال به سرویس احراز هویت برقرار نیست." };
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) return { error: "ایمیل یا رمز عبور اشتباه است." };

  const profile = await getUserProfile();
  if (profile?.role !== "admin") {
    await supabase.auth.signOut();
    return { error: "این حساب دسترسی مدیریتی ندارد." };
  }

  redirect("/admin");
}

export async function adminLogoutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/admin/login");
}
