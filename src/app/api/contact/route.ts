import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

export async function POST(request: Request) {
  let body: {
    name?: string;
    phone?: string;
    subject?: string;
    message?: string;
  };
  try {
    body = (await request.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "BAD_REQUEST" }, { status: 400 });
  }

  const name = (body.name ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const subject = (body.subject ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || phone.length < 7 || message.length < 5) {
    return NextResponse.json({ error: "INVALID_INPUT" }, { status: 400 });
  }

  try {
    const admin = createAdminClient();
    const { error } = await admin.from("contact_messages").insert({
      name,
      phone,
      subject: subject || "پیام از فرم تماس",
      message,
    });
    if (error) {
      console.error("contact insert failed:", error.message);
      return NextResponse.json({ error: "DB_ERROR" }, { status: 500 });
    }
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("contact insert failed:", e);
    return NextResponse.json({ error: "DB_ERROR" }, { status: 500 });
  }
}
