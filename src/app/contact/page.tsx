import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/storefront/breadcrumbs";
import { ContactForm } from "@/components/storefront/contact-form";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "تماس با گل قشنگ؛ مشاوره رایگان خرید گل، پیگیری سفارش و همکاری.",
};

const INFO = [
  {
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11z" />
        <circle cx="12" cy="10" r="2.6" />
      </svg>
    ),
    title: "آدرس",
    value: SITE.address,
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <path
          d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "تلفن",
    value: SITE.phone,
    ltr: true,
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <rect x="3" y="5" width="18" height="14" rx="2.5" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    ),
    title: "ایمیل",
    value: SITE.email,
    ltr: true,
  },
  {
    icon: (
      <svg
        aria-hidden="true"
        className="h-5 w-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "ساعت کاری",
    value: "همه‌روزه، ۸ صبح تا ۱۱ شب",
  },
];

const FAQS = [
  {
    q: "ارسال گل در تهران چقدر طول می‌کشد؟",
    a: "سفارش‌هایی که تا ساعت ۱۶ ثبت شوند، معمولاً همان روز و بقیه سفارش‌ها روز بعد تحویل می‌شوند. برای تاریخ دلخواه می‌توانید در فرم سفارش، روز تحویل را انتخاب کنید.",
  },
  {
    q: "آیا می‌توانم سفارش را برای شخص دیگری بفرستم؟",
    a: "بله! در صفحه تسویه حساب، نام و شماره گیرنده هدیه و پیام اختصاصی را وارد کنید؛ کارت پیام با دست‌خط زیبا همراه گل ارسال می‌شود.",
  },
  {
    q: "اگر گل تازه نبود چه؟",
    a: "تازگی گل تضمین ماست. اگر از کیفیت راضی نبودید، تا ۲۴ ساعت پس از تحویل با ما تماس بگیرید تا گل جدید برایتان ارسال کنیم.",
  },
  {
    q: "امکان سفارش سازمانی و عمده هست؟",
    a: "بله، برای مراسم، همایش و هدایای سازمانی با تخفیف ویژه، فرم تماس را پر کنید یا مستقیم تماس بگیرید.",
  },
];

export default function ContactPage() {
  return (
    <div className="bg-ivory">
      <div className="border-b border-line bg-cream/70">
        <div className="shell py-12 md:py-16">
          <Breadcrumbs
            items={[{ label: "صفحه اصلی", href: "/" }, { label: "تماس با ما" }]}
          />
          <span className="eyebrow mt-6">تماس با ما</span>
          <h1 className="mt-3 text-3xl font-black text-plum md:text-4xl">
            کنار شما هستیم
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-8 text-muted">
            برای مشاوره رایگان خرید گل، پیگیری سفارش یا هر سؤالی که دارید، پیام
            بدهید.
          </p>
        </div>
      </div>

      <div className="shell py-10 md:py-14">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.3fr]">
          {/* info cards */}
          <div className="space-y-4">
            {INFO.map((c) => (
              <div
                key={c.title}
                className="flex items-center gap-4 rounded-2xl border border-line bg-white p-5 shadow-card"
              >
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-rose-soft/60 text-wine">
                  {c.icon}
                </span>
                <div>
                  <p className="text-xs text-muted">{c.title}</p>
                  <p
                    className={`mt-1 text-sm font-bold text-plum ${c.ltr ? "dir-ltr" : ""}`}
                  >
                    {c.value}
                  </p>
                </div>
              </div>
            ))}

            <div
              id="consult"
              className="rounded-2xl border border-gold/30 bg-gradient-to-l from-wine to-plum p-6 text-ivory"
            >
              <h2 className="text-base font-extrabold">مشاوره رایگان گل</h2>
              <p className="mt-2 text-xs leading-6 text-rose-soft/85">
                نمی‌دانید چه گلی مناسب است؟ به ما بگویید مناسبت و بودجه‌تان
                چیست؛ ما بهترین انتخاب را پیشنهاد می‌دهیم.
              </p>
            </div>
          </div>

          <ContactForm />
        </div>

        {/* FAQ */}
        <div className="mt-16">
          <h2 className="text-center text-2xl font-black text-plum md:text-3xl">
            سؤالات پرتکرار
          </h2>
          <div className="mx-auto mt-8 max-w-3xl space-y-3">
            {FAQS.map((f) => (
              <details
                key={f.q}
                className="group rounded-2xl border border-line bg-white shadow-card"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-sm font-bold text-plum">
                  {f.q}
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-muted transition-transform duration-300 group-open:rotate-180"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M4 6l4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </summary>
                <p className="px-6 pb-5 text-sm leading-8 text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
