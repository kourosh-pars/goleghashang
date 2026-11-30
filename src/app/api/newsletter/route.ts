import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  let email: string;
  try {
    const body = (await request.json()) as { email?: string };
    email = (body.email ?? "").trim().toLowerCase();
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "INVALID_EMAIL" }, { status: 400 });
  }

  try {
    const admin = createAdminClient();
    const { error } = await admin
      .from("newsletter_subscribers")
      .upsert({ email }, { onConflict: "email" });
    if (error) {
      console.error("newsletter subscribe failed:", error.message);
      return NextResponse.json({ error: "DB_ERROR" }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("newsletter subscribe failed:", e);
    return NextResponse.json({ error: "DB_ERROR" }, { status: 500 });
  }
}
