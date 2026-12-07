import type { Metadata } from "next";
import { NotWordPressPage } from "@/components/storefront/not-wordpress";

export const metadata: Metadata = {
  title: "اینجا وردپرس نیست!",
  description:
    "این سایت با Next.js و Supabase ساخته شده؛ فایل wp-config وجود ندارد و اطلاعات محرمانه‌ای اینجا نیست.",
  robots: { index: false, follow: false },
};

export default function WpConfigPage() {
  return <NotWordPressPage path="/wp-config" />;
}
