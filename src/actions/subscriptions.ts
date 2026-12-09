"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface CheckoutState {
  error: string | null;
}

const PHONE_RE = /^(\+98|0)?9\d{9}$/;

export async function createFlowerSubscriptionOrderAction(
  _prev: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const planId = String(formData.get("plan_id") ?? "");
  const name = String(formData.get("customer_name") ?? "").trim();
  const phone = String(formData.get("customer_phone") ?? "").trim();
  const organization = String(formData.get("organization") ?? "").trim();
  const address = String(formData.get("delivery_address") ?? "").trim();
  const notes = String(formData.get("notes") ?? "").trim();

  if (!planId) return { error: "طرح اشتراک انتخاب‌شده معتبر نیست." };
  if (name.length < 2) return { error: "نام سفارش‌دهنده را کامل وارد کنید." };
  if (!PHONE_RE.test(phone.replace(/[\s-]/g, "")))
    return { error: "شماره موبایل معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹)." };
  if (organization.length < 2)
    return { error: "نام شرکت یا محل تحویل را وارد کنید." };
  if (address.length < 5) return { error: "نشانی محل تحویل را کامل وارد کنید." };

  let supabase;
  try {
    supabase = await createClient();
  } catch (error) {
    console.error("flower subscription order client failed:", error);
    return { error: "اتصال به فروشگاه برقرار نیست. لطفاً دوباره تلاش کنید." };
  }

  const { data, error } = await supabase.rpc(
    "create_flower_subscription_order",
    {
      p_plan_id: planId,
      p_customer_name: name,
      p_customer_phone: phone.replace(/[\s-]/g, ""),
      p_organization: organization,
      p_delivery_address: address,
      p_notes: notes,
    },
  );

  if (error) {
    console.error("flower subscription order failed:", error.message);
    return {
      error:
        error.message.includes("PLAN_NOT_FOUND")
          ? "این طرح دیگر در دسترس نیست."
          : "ثبت درخواست با مشکل مواجه شد. لطفاً دوباره تلاش کنید.",
    };
  }

  if (typeof data !== "string") {
    console.error("flower subscription order returned no order id");
    return { error: "ثبت درخواست با مشکل مواجه شد. لطفاً دوباره تلاش کنید." };
  }

  redirect(`/checkout/success?order=${data}`);
}
