import { NewsletterForm } from "@/components/storefront/newsletter-form";

export function Newsletter() {
  return (
    <section className="bg-ivory">
      <div className="shell py-14 md:py-20">
        <div className="relative overflow-hidden rounded-[2rem] rounded-tl-[0.8rem] bg-gradient-to-l from-wine to-plum px-6 py-12 text-center shadow-soft md:px-16 md:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -end-16 -top-16 h-64 w-64 rounded-full bg-rose/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -start-16 -bottom-16 h-64 w-64 rounded-full bg-gold/15 blur-3xl"
          />

          <div className="relative mx-auto max-w-lg">
            <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-ivory/10 text-3xl">
              ✉️
            </span>
            <h2 className="mt-5 text-2xl font-black text-ivory md:text-3xl">
              از گلستان خبر داشته باش
            </h2>
            <p className="mt-3 text-sm leading-7 text-rose-soft/80">
              هر هفته، ایده‌های هدیه، نکات نگهداری گل و تخفیف‌های ویژه اعضای
              خبرنامه.
            </p>
            <NewsletterForm />
          </div>
        </div>
      </div>
    </section>
  );
}
