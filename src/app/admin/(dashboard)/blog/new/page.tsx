import { PageHeader } from "@/components/admin/admin-ui";
import { BlogPostForm } from "@/components/admin/blog-form";

export const metadata = {
  title: "نوشته جدید | گل قشنگ",
  robots: { index: false, follow: false },
};

export default function AdminBlogNewPage() {
  return (
    <div>
      <PageHeader
        title="نوشته جدید"
        description="یک مقاله تازه برای مجله «قشنگ جان» بنویسید"
      />
      <BlogPostForm />
    </div>
  );
}
