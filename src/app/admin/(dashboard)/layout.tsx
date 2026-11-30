import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/supabase/server";
import { AdminSidebar } from "@/components/admin/sidebar";
import { AdminTopbar } from "@/components/admin/topbar";

export const metadata = {
  title: "مدیریت | گل قشنگ",
  robots: { index: false, follow: false },
};

export default async function AdminLayout({ children }: LayoutProps<"/admin">) {
  const admin = await isAdmin();
  if (!admin) redirect("/admin/login");

  return (
    <div className="min-h-dvh bg-cream">
      <AdminSidebar />
      <div className="md:ms-64">
        <AdminTopbar />
        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
