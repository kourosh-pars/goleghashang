import { createClient } from "@/lib/supabase/server";
import {
  AdminTable,
  EmptyRow,
  PageHeader,
  Toggle,
} from "@/components/admin/admin-ui";
import {
  deleteContactMessageAction,
  deleteNewsletterSubscriberAction,
  toggleContactMessageReadAction,
} from "@/actions/admin";
import { formatJalali, faNum } from "@/lib/utils";

export const metadata = {
  title: "پیام‌ها و خبرنامه | گل قشنگ",
  robots: { index: false, follow: false },
};

interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  is_read: boolean;
  created_at: string;
}

interface Subscriber {
  email: string;
  created_at: string;
}

export default async function AdminMessagesPage() {
  const supabase = await createClient();
  const [{ data: messages }, { data: subscribers }] = await Promise.all([
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false }),
    supabase
      .from("newsletter_subscribers")
      .select("*")
      .order("created_at", { ascending: false }),
  ]);

  const messageRows = (messages ?? []) as ContactMessage[];
  const subscriberRows = (subscribers ?? []) as Subscriber[];
  const unread = messageRows.filter((m) => !m.is_read).length;

  return (
    <div>
      <PageHeader
        title="پیام‌ها و خبرنامه"
        description={`${faNum(messageRows.length)} پیام (${faNum(unread)} خوانده‌نشده) · ${faNum(subscriberRows.length)} عضو خبرنامه`}
      />

      <section className="mb-10">
        <h2 className="mb-3 text-sm font-black text-plum">پیام‌های تماس</h2>
        <AdminTable
          headers={["فرستنده", "موضوع", "متن", "تاریخ", "وضعیت", "عملیات"]}
        >
          {messageRows.length === 0 ? (
            <EmptyRow colSpan={6} text="پیامی دریافت نشده است." />
          ) : (
            messageRows.map((m) => (
              <tr key={m.id} className="align-top transition-colors hover:bg-cream/50">
                <td className="px-4 py-3.5">
                  <p className="text-xs font-bold text-charcoal">{m.name}</p>
                  <p className="mt-0.5 text-[10px] text-muted" dir="ltr">
                    {m.phone}
                  </p>
                </td>
                <td className="px-4 py-3.5 text-xs font-medium text-charcoal">
                  {m.subject}
                </td>
                <td className="max-w-xs px-4 py-3.5 text-xs leading-6 text-charcoal/80">
                  <details>
                    <summary className="line-clamp-1 cursor-pointer text-charcoal/80">
                      {m.message}
                    </summary>
                    <p className="mt-2 whitespace-pre-wrap rounded-xl bg-cream p-3 text-xs leading-7">
                      {m.message}
                    </p>
                  </details>
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted">
                  {formatJalali(m.created_at)}
                </td>
                <td className="px-4 py-3.5">
                  <Toggle
                    on={m.is_read}
                    label={m.is_read ? "خوانده شده" : "جدید"}
                  />
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <form action={toggleContactMessageReadAction}>
                      <input type="hidden" name="id" value={m.id} />
                      <input type="hidden" name="read" value={m.is_read ? "0" : "1"} />
                      <button
                        type="submit"
                        className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-plum hover:bg-rose-soft"
                      >
                        {m.is_read ? "خوانده‌نشده" : "خوانده‌شده"}
                      </button>
                    </form>
                    <form action={deleteContactMessageAction}>
                      <input type="hidden" name="id" value={m.id} />
                      <button
                        type="submit"
                        className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10"
                      >
                        حذف
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))
          )}
        </AdminTable>
      </section>

      <section>
        <h2 className="mb-3 text-sm font-black text-plum">
          اعضای خبرنامه
        </h2>
        <AdminTable headers={["ایمیل", "تاریخ عضویت", "عملیات"]}>
          {subscriberRows.length === 0 ? (
            <EmptyRow colSpan={3} text="هنوز کسی در خبرنامه عضو نشده است." />
          ) : (
            subscriberRows.map((s) => (
              <tr key={s.email} className="transition-colors hover:bg-cream/50">
                <td className="px-4 py-3.5 text-xs text-charcoal" dir="ltr">
                  {s.email}
                </td>
                <td className="whitespace-nowrap px-4 py-3.5 text-xs text-muted">
                  {formatJalali(s.created_at)}
                </td>
                <td className="px-4 py-3.5">
                  <form action={deleteNewsletterSubscriberAction}>
                    <input type="hidden" name="email" value={s.email} />
                    <button
                      type="submit"
                      className="rounded-full bg-cream px-3 py-1.5 text-[11px] font-bold text-danger hover:bg-danger/10"
                    >
                      حذف
                    </button>
                  </form>
                </td>
              </tr>
            ))
          )}
        </AdminTable>
      </section>
    </div>
  );
}
