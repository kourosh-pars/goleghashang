import type { Metadata } from "next";
import { CheckoutContent } from "@/components/storefront/checkout-content";

export const metadata: Metadata = {
  title: "تکمیل سفارش",
  description: "تکمیل سفارش گل قشنگ",
};

export default function CheckoutPage() {
  return (
    <div className="bg-ivory">
      <div className="shell py-8 md:py-10">
        <h1 className="text-2xl font-black text-plum md:text-3xl">
          تکمیل سفارش
        </h1>
        <p className="mt-2 text-sm text-muted">
          اطلاعات زیر را کامل کنید؛ بقیه‌اش با ما.
        </p>
        <div className="mt-8">
          <CheckoutContent />
        </div>
      </div>
    </div>
  );
}
