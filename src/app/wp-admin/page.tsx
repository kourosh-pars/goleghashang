import type { Metadata } from "next";
import { NotWordPressPage } from "@/components/storefront/not-wordpress";

export const metadata: Metadata = {
  title: "اینجا وردپرس نیست!",
  description:
    "این سایت با Next.js و Supabase ساخته شده؛ سریع، پایدار و امن. خبری از پنل وردپرس نیست.",
  robots: { index: false, follow: false },
};

export default function WpAdminPage() {
  return <NotWordPressPage path="/wp-admin" />;
}
