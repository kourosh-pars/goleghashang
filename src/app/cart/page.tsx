import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { CartPageContent } from "@/components/storefront/cart-page-content";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "سبد خرید گل قشنگ",
};

export default function CartPage() {
  return (
    <div className="bg-ivory">
      <div className="shell py-8 md:py-10">
        <Breadcrumbs
          items={[{ label: "صفحه اصلی", href: "/" }, { label: "سبد خرید" }]}
        />
        <h1 className="mt-6 text-2xl font-black text-plum md:text-3xl">
          سبد خرید
        </h1>
        <div className="mt-8">
          <CartPageContent />
        </div>
      </div>
    </div>
  );
}
