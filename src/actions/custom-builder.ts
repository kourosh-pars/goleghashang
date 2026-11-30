"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export interface CustomOrderState {
  error: string | null;
}

const PHONE_RE = /^(\+98|0)?9\d{9}$/;

interface CustomDesignPayload {
  arrangementId: string;
  flowers: { flowerId: string; quantity: number }[];
  style: string;
  palette: string;
  description: string;
}

/** Persian messages for the validations enforced inside `create_custom_order`. */
const RPC_ERRORS: Record<string, string> = {
  INVALID_NAME: "نام سفارش‌دهنده را کامل وارد کنید.",
  INVALID_PHONE: "شماره موبایل سفارش‌دهنده معتبر نیست.",
  INVALID_ADDRESS: "آدرس تحویل را کامل وارد کنید.",
  EMPTY_DESIGN: "حداقل یک گل برای طراحی خود انتخاب کنید.",
  ARRANGEMENT_NOT_FOUND: "نوع چیدمان انتخابی معتبر نیست. صفحه را تازه کنید.",
  FLOWER_NOT_FOUND: "یکی از گل‌های انتخابی دیگر موجود نیست. لطفاً انتخاب‌ها را بازبینی کنید.",
  BAD_QUANTITY: "تعداد گل‌های انتخابی معتبر نیست.",
  TOO_MANY_STEMS: "تعداد شاخه‌ها از ظرفیت این نوع چیدمان بیشتر است.",
};

function text(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value.trim() : "";
}

export async function createCustomOrderAction(
  prev: CustomOrderState,
  formData: FormData,
): Promise<CustomOrderState> {
  void prev;

  const raw = formData.get("payload");
  if (typeof raw !== "string")
    return { error: "داده‌های طراحی نامعتبر است." };

  let design: CustomDesignPayload;
  try {
    design = JSON.parse(raw);
  } catch {
    return { error: "داده‌های طراحی نامعتبر است." };
  }

  const customerName = text(formData, "customerName");
  const customerPhone = text(formData, "customerPhone");
  const deliveryAddress = text(formData, "deliveryAddress");
  const recipientPhone = text(formData, "recipientPhone");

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

  const arrangementId =
    typeof design.arrangementId === "string" ? design.arrangementId : "";
  const flowers = Array.isArray(design.flowers)
    ? design.flowers
        .filter(
          (f) =>
            f &&
            typeof f.flowerId === "string" &&
            Number.isFinite(Number(f.quantity)) &&
            Number(f.quantity) > 0,
        )
        .map((f) => ({
          flower_id: f.flowerId,
          quantity: Math.min(100, Math.round(Number(f.quantity))),
        }))
    : [];

  if (!arrangementId) return { error: "نوع چیدمان را انتخاب کنید." };
  if (flowers.length === 0)
    return { error: "حداقل یک گل برای طراحی خود انتخاب کنید." };

  let supabase;
  try {
    supabase = await createClient();
  } catch {
    return { error: "اتصال به فروشگاه برقرار نیست. لطفاً دوباره تلاش کنید." };
  }

  const { data, error } = await supabase.rpc("create_custom_order", {
    p_customer_name: customerName,
    p_customer_phone: customerPhone.replace(/[\s-]/g, ""),
    p_delivery_address: deliveryAddress,
    p_delivery_date: text(formData, "deliveryDate") || null,
    p_delivery_time: text(formData, "deliveryTime") || null,
    p_recipient_name: text(formData, "recipientName") || null,
    p_recipient_phone: recipientPhone.replace(/[\s-]/g, "") || null,
    p_gift_message: text(formData, "giftMessage") || null,
    p_description:
      (typeof design.description === "string"
        ? design.description
        : ""
      ).trim() || null,
    p_arrangement_id: arrangementId,
    p_flowers: flowers,
    p_style: typeof design.style === "string" ? design.style : "",
    p_palette: typeof design.palette === "string" ? design.palette : "",
  });

  if (error) {
    console.error("create_custom_order failed:", error.message);
    const known = Object.keys(RPC_ERRORS).find((code) =>
      error.message.includes(code),
    );
    return {
      error:
        (known ? RPC_ERRORS[known] : null) ??
        "ثبت سفارش اختصاصی با مشکل مواجه شد. لطفاً دوباره تلاش کنید.",
    };
  }

  const orderId = data as string;
  if (!orderId) return { error: "ثبت سفارش اختصاصی با مشکل مواجه شد." };

  redirect(`/checkout/success?order=${orderId}`);
}
