import { MediaLibrary } from "@/components/admin/media-library";

export const metadata = {
  title: "رسانه‌ها | گل قشنگ",
  robots: { index: false, follow: false },
};

export default function AdminMediaPage() {
  return <MediaLibrary />;
}
