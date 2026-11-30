"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { CartLine } from "@/lib/types";

export interface CheckoutState {
  error: string | null;
}

const PHONE_RE = /^(\+98|0)?9\d{9}$/;

interface SubmitPayload {
  items: CartLine[];
  customerName: string;
  customerPhone: string;
  deliveryAddress: string;
  deliveryDate: string;
  deliveryTime: string;
  recipientName: string;
  recipientPhone: string;
  giftMessage: string;
  notes: string;
}

export async function createOrderAction(
  prev: CheckoutState,
  formData: FormData,
): Promise<CheckoutState> {
  const raw = formData.get("payload");
  if (typeof raw !== "string") return { error: "داده‌های سفارش نامعتبر است." };

  let payload: SubmitPayload;
  try {
    payload = JSON.parse(raw);
  } catch {
    return { error: "داده‌های سفارش نامعتبر است." };
  }

  const customerName = payload.customerName.trim();
  const customerPhone = payload.customerPhone.trim();
  const deliveryAddress = payload.deliveryAddress.trim();
  const recipientPhone = payload.recipientPhone.trim();

  if (customerName.length < 2)
    return { error: "نام سفارش‌دهنده را کامل وارد کنید." };
  if (!PHONE_RE.test(customerPhone.replace(/[\s-]/g, "")))
    return {
      error: "شماره موبایل سفارش‌دهنده معتبر نیست (مثال: ۰۹۱۲۳۴۵۶۷۸۹).",
    };
  if (deliveryAddress.length < 5)
    return { error: "آدرس تحویل را کامل وارد کنید." };
  if (recipientPhone && !PHONE_RE.test(recipientPhone.replace(/[\s-]/g, "")))
    return { error: "شماره موبایل گیرنده هدیه معتبر نیست." };

  if (!Array.isArray(payload.items) || payload.items.length === 0)
    return { error: "سبد خرید شما خالی است." };

  const items = payload.items.map((line) => ({
    product_id: line.productId,
    quantity: Math.min(99, Math.max(1, Math.round(line.quantity))),
    options: line.options as Record<string, string>,
  }));

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return { error: "اتصال به فروشگاه برقرار نیست. لطفاً دوباره تلاش کنید." };
  }

  const { data, error } = await supabase.rpc("create_order", {
    p_customer_name: customerName,
    p_customer_phone: customerPhone.replace(/[\s-]/g, ""),
    p_delivery_address: deliveryAddress,
    p_delivery_date: payload.deliveryDate || null,
    p_delivery_time: payload.deliveryTime || null,
    p_recipient_name: payload.recipientName.trim() || null,
    p_recipient_phone: recipientPhone.replace(/[\s-]/g, "") || null,
    p_gift_message: payload.giftMessage.trim() || null,
    p_notes: payload.notes.trim() || null,
    p_items: items,
  });

  if (error) {
    console.error("create_order failed:", error.message);
    return { error: "ثبت سفارش با مشکل مواجه شد. لطفاً دوباره تلاش کنید." };
  }

  const orderId = data as string;
  if (!orderId) return { error: "ثبت سفارش با مشکل مواجه شد." };

  redirect(`/checkout/success?order=${orderId}`);
}
