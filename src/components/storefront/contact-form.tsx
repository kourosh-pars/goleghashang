"use client";

import { useState } from "react";
import { Input, Label, Select, Textarea } from "@/components/ui/inputs";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const body = {
      name: fd.get("name"),
      phone: fd.get("phone"),
      subject: fd.get("subject"),
      message: fd.get("message"),
    };
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });
      if (!res.ok) throw new Error();
      setStatus("done");
      e.currentTarget.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="grid h-full min-h-80 place-items-center rounded-3xl border border-sage/40 bg-sage/10 p-8 text-center">
        <div>
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-white text-3xl shadow-card">
            🌸
          </span>
          <h3 className="mt-5 text-base font-extrabold text-plum">
            پیام شما رسید!
          </h3>
          <p className="mt-2 text-sm leading-7 text-muted">
            به‌زودی با شما تماس می‌گیریم.
          </p>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-line bg-white p-6 shadow-card md:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">نام و نام خانوادگی *</Label>
          <Input id="name" name="name" required placeholder="نام شما" />
        </div>
        <div>
          <Label htmlFor="phone">شماره تماس *</Label>
          <Input
            id="phone"
            name="phone"
            required
            inputMode="tel"
            placeholder="۰۹۱۲۳۴۵۶۷۸۹"
          />
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="subject">موضوع</Label>
          <Select id="subject" name="subject" defaultValue="مشاوره خرید گل">
            <option>مشاوره خرید گل</option>
            <option>پیگیری سفارش</option>
            <option>همکاری و سفارش سازمانی</option>
            <option>انتقاد و پیشنهاد</option>
            <option>سایر</option>
          </Select>
        </div>
        <div className="sm:col-span-2">
          <Label htmlFor="message">پیام شما *</Label>
          <Textarea
            id="message"
            name="message"
            required
            rows={5}
            placeholder="بنویسید چه کمکی از دستمان برمی‌آید…"
          />
        </div>
      </div>
      {status === "error" ? (
        <p className="mt-4 text-xs font-medium text-danger">
          ارسال پیام با مشکل مواجه شد. لطفاً دوباره تلاش کنید.
        </p>
      ) : null}
      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex h-12 items-center rounded-full bg-plum px-8 text-sm font-bold text-ivory transition-all hover:-translate-y-0.5 hover:bg-wine disabled:opacity-60"
      >
        {status === "sending" ? "در حال ارسال…" : "ارسال پیام"}
      </button>
    </form>
  );
}
