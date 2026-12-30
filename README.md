# گل قشنگ — Goleghashang 🌸

فروشگاه اینترنتی پریمیوم گل و گیاه، کاملاً فارسی و راست‌به‌چپ، با پنل مدیریت کامل و زیرساخت
خودمیزبان (self-hosted) Supabase.

**سایت:** Next.js 16 (App Router) · TypeScript · Tailwind CSS v4 · فونت وزیرمتن
**دیتابیس:** Supabase خودمیزبان (PostgreSQL + Auth + Storage + Realtime + Studio) روی Docker

---

## ✨ امکانات

### فروشگاه

- طراحی گل‌فروشی لوکس با پالت رنگی اختصاصی (آلو، شرابی، رز، عاجی، سبز مریم‌گلی، طلایی)
- چیدمان کاملاً راست‌به‌چپ با اعداد و تاریخ شمسی در همه‌جا
- هدر با مگامنو، دراور موبایل، سبد خرید شناور و اعلان‌ها
- صفحه اصلی: هیرو، دسته‌بندی‌های ویژه، **محبوب‌ترین گل‌ها**، **تازه‌های گلستان**، داستان برند، خرید بر اساس مناسبت، خبرنامه
- فروشگاه با فیلتر (دسته‌بندی، مناسبت، قیمت، موجودی، ویژه)، جستجو، مرتب‌سازی و صفحه‌بندی
- صفحه محصول با گالری، گزینه‌های پیکربندی (سایز، گلدان، کادوپیچ، کارت پیام) و قیمت زنده
- **استودیوی گل اختصاصی (`/custom`)**: ساخت دسته‌گل یا باکس با انتخاب نوع و تعداد گل، سبک طراحی، رنگ‌بندی و توضیحات آزاد — با قیمت‌گذاری زنده و ثبت سفارش واقعی
- سبد خرید، تسویه حساب چندبخشی با اعتبارسنجی، صفحه موفقیت سفارش
- مجله «قشنگ جان»، درباره ما، تماس با ما و فرم‌ها
- SEO کامل: متادیتا، OpenGraph، Schema.org محصول، نقشه سایت، robots.txt، اعداد فارسی

### پنل مدیریت (`/admin`)

- ورود امن با Supabase Auth + نقش ادمین (RLS)
- داشبورد با آمار، نمودار فروش ۱۴ روزه و پرفروش‌ترین‌ها (بر اساس **سفارش‌های واقعی**)
- مدیریت کامل محصولات (ایجاد/ویرایش/کپی/حذف/انتشار، چند تصویر، گزینه‌ها، دسته‌ها، برچسب‌ها)
- مدیریت دسته‌بندی‌ها، برچسب‌ها (با رنگ و اولویت)، سفارش‌ها (وضعیت + یادداشت داخلی، با فیلتر سفارش‌های اختصاصی)، مشتریان
- **استودیوی گل اختصاصی:** مدیریت چیدمان‌ها و گل‌های قابل انتخاب (قیمت، ظرفیت شاخه، رنگ، ترتیب و فعال/غیرفعال)
- **طراحی‌های کاربران:** مشاهده کامل طراحی‌های ساخته‌شده در استودیو (چیدمان، گل‌ها و تعداد، طرح، رنگ‌بندی و توضیحات) و تغییر وضعیت سفارش
- **مجله «قشنگ جان»:** ایجاد، ویرایش، انتشار/پیش‌نویس و حذف مقالات
- **پیام‌ها و خبرنامه:** مشاهده و مدیریت پیام‌های تماس و اعضای خبرنامه
- کتابخانه رسانه روی Supabase Storage
- تنظیمات فروشگاه (هزینه ارسال، آستانه ارسال رایگان، بازه برچسب «جدید»)

### برچسب‌های خودکار

- **جدید:** محصولات منتشرشده در بازه قابل‌تنظیم (پیش‌فرض ۱۴ روز)
- **پرفروش:** محاسبه از اقلام سفارش‌های تکمیل‌شده — بدون عدد ساختگی؛ با قابلیت فعال/غیرفعال‌سازی دستی
- **تخفیف‌دار** و **ناموجود:** به‌صورت خودکار

---

## 🚀 راه‌اندازی سریع (Docker — همه‌چیز)

```bash
# ۱) تنظیمات
cp docker/.env.example docker/.env      # در پروداکشن حتماً رمزها را عوض کنید
cp .env.example .env.local

# ۲) بالا آوردن کل استک (دیتابیس + Supabase + سایت)
docker compose -f docker/docker-compose.yml up -d --build

# ۳) اجرای داده‌های نمونه (فقط بار اول، بعد از سالم شدن دیتابیس)
docker compose -f docker/docker-compose.yml exec -T -e PGPASSWORD=$POSTGRES_PASSWORD db \
  psql -U supabase_admin -h localhost -d postgres -v ON_ERROR_STOP=1 -f /seed/seed.sql
```

> اگر در مرحله اول compose به‌خاطر healthcheck دیتابیس خطا داد، نگران نباشید —
> مقداردهی اولیه دیتابیس حدود یک دقیقه طول می‌کشد؛ کافی است `docker compose up -d`
> را یک بار دیگر اجرا کنید.

> اگر روی یک نصب موجود به‌روزرسانی می‌کنید (volume دیتابیس از قبل ساخته شده)، مایگریشن‌های
> جدید خودکار اجرا نمی‌شوند؛ فایل‌های لازم از `supabase/migrations` را به‌ترتیب روی دیتابیس
> اجرا کنید و سپس `notify pgrst, 'reload schema';` بزنید. برای اشتراک گل هفتگی، مایگریشن
> `00005_flower_subscriptions.sql` و سپس `00006_flower_subscription_four_weeks.sql` را اجرا کنید.

پس از راه‌اندازی:

| سرویس           | آدرس                        |
| --------------- | --------------------------- |
| فروشگاه         | http://localhost:3000       |
| پنل مدیریت      | http://localhost:3000/admin |
| Supabase Studio | http://localhost:8000       |

**حساب مدیر پیش‌فرض** (بعد از اولین ورود رمز را عوض کنید):

```
admin@goleghashang.ir  /  Gol1234!
```

مایگریشن‌ها هنگام اولین راه‌اندازی دیتابیس به‌صورت خودکار اجرا می‌شوند
(`supabase/migrations` به `/docker-entrypoint-initdb.d` مانت می‌شود). داده‌های نمونه شامل
۱۸ محصول فارسی، دسته‌بندی‌ها، برچسب‌ها، مقالات مجله و سفارش‌های نمونه (برای برچسب پرفروش) است.

---

## 💻 توسعه محلی

دیتابیس Supabase را با Docker بالا بیاورید و سایت را با `next dev` اجرا کنید:

```bash
# استک Supabase (بدون سرویس app)
docker compose -f docker/docker-compose.yml up -d db kong auth rest realtime storage imgproxy meta studio

# اجرای سید (بار اول)
docker compose -f docker/docker-compose.yml exec -T -e PGPASSWORD=$POSTGRES_PASSWORD db \
  psql -U supabase_admin -h localhost -d postgres -v ON_ERROR_STOP=1 -f /seed/seed.sql

# سایت
npm install
npm run dev        # http://localhost:3000
```

### ایران / داکرهاب مسدود

اگر داکرهاب در دسترس نیست، در `docker/.env`:

```dotenv
# میرور برای همه ایمیج‌ها
IMAGE_REGISTRY_PREFIX=docker.iranserver.com/
# برخی ایمیج‌های جدید supabase مبتنی بر Nix هستند و از این میرورها سالم نمی‌آیند؛
# این نسخه‌های Ubuntu-based تست شده‌اند:
POSTGRES_IMAGE=docker.1ms.run/supabase/postgres:15.1.1.41
STORAGE_IMAGE=docker.iranserver.com/supabase/storage-api:v0.46.4
```

### متغیرهای محیطی

| متغیر                           | توضیح                                                                    |
| ------------------------------- | ------------------------------------------------------------------------ |
| `NEXT_PUBLIC_SUPABASE_URL`      | آدرس عمومی Supabase از دید مرورگر                                        |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | کلید عمومی (anon)                                                        |
| `SUPABASE_SERVICE_ROLE_KEY`     | کلید سرویس — فقط سمت سرور، هرگز به مرورگر نمی‌رسد                        |
| `SUPABASE_INTERNAL_URL`         | اختیاری؛ آدرس داخلی Supabase از دید سرور (در Docker: `http://kong:8000`) |
| `NEXT_PUBLIC_SITE_URL`          | دامنه عمومی سایت (متادیتا، canonical، نقشه سایت) — پروداکشن: `https://goleghashang.ir` |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | اختیاری؛ کد تأیید مالکیت در Google Search Console                |
| `SITE_COMING_SOON`              | اختیاری؛ فقط برای حالت «به‌زودی» (`true`) — در پروداکشن خالی بماند تا سایت ایندکس شود |
| `SUPABASE_FETCH_TIMEOUT_MS`     | اختیاری؛ مهلت درخواست‌ها (پیش‌فرض ۵۰۰۰)                                  |

> ⚠️ اگر `JWT_SECRET` را در `docker/.env` عوض کنید، باید `ANON_KEY` و `SERVICE_ROLE_KEY`
> را دوباره با همان secret امضا کنید.

---

## 🌐 استقرار در سرور (Self-Hosting)

خروجی Next.js به‌صورت `standalone` ساخته می‌شود:

```bash
npm run build
node .next/standalone/server.js   # یا npm start
```

برای پروداکشن، یک پروکسی معکوس (Nginx/Caddy) جلوی سایت بگذارید:

```nginx
server {
  server_name goleghashang.ir;

  # Allow image uploads from the admin panel (Nginx defaults to 1m, which
  # rejects normal photos with an HTML 413 page — the app expects JSON).
  client_max_body_size 25m;

  location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_set_header Host $host;
    proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    proxy_set_header X-Forwarded-Proto https;
    proxy_read_timeout 120s;
    proxy_send_timeout 120s;
  }
}
```

و در `.env.local` مقدار `NEXT_PUBLIC_SITE_URL=https://goleghashang.ir` و
`NEXT_PUBLIC_SUPABASE_URL=https://api.goleghashang.ir` را تنظیم کنید (ترمینال Supabase روی
دامنه جداگانه با TLS).

---

## 🗄️ ساختار دیتابیس

```
products            محصولات (قیمت، تخفیف، موجودی، ویژه، انتشار، ردگیری پرفروش)
product_images      تصاویر محصول
categories          دسته‌بندی‌ها (گل‌ها / مناسبت‌ها / محصولات) با والد-فرزند
product_categories  اتصال چند-به-چند
tags / product_tags برچسب‌ها (خودکار و دستی)
product_options     گزینه‌های پیکربندی محصول (jsonb)
custom_arrangements چیدمان‌های استودیوی اختصاصی (دسته‌گل / باکس) و قیمت پایه
custom_flowers      گل‌های قابل انتخاب در استودیو با قیمت هر شاخه
orders / order_items سفارش‌ها و اقلام
customers           مشتریان
store_settings      تنظیمات فروشگاه
blog_posts          مقالات «قشنگ جان»
newsletter_subscribers / contact_messages
profiles            پروفایل کاربران Auth (نقش admin)
```

Row Level Security روی همه جدول‌ها فعال است:

- عموم فقط محصولات منتشرشده و دسته‌ها را می‌بینند.
- فقط ادمین می‌تواند داده را تغییر دهد.
- ثبت سفارش از طریق تابع امن `create_order` انجام می‌شود که قیمت‌ها را از دیتابیس می‌خواند. سفارش‌های استودیوی اختصاصی هم از طریق تابع `create_custom_order` ثبت
  می‌شوند و قیمت چیدمان را از روی `custom_arrangements` و `custom_flowers` محاسبه
  می‌کنند، نه از ورودی کاربر.

## 📁 ساختار پروژه

```
src/app/                 صفحات (فروشگاه + پنل مدیریت)
src/components/          کامپوننت‌ها (storefront, admin, ui)
src/lib/                 کلاینت‌های Supabase، کوئری‌ها، تایپ‌ها، ابزارها
src/actions/             Server Actions (سفارش، مدیریت، احراز هویت)
supabase/                مایگریشن‌ها و سید
docker/                  docker-compose خودمیزبان + kong.yml
public/images/           تصاویر محصولات و بخش‌ها
```

---

## 🖼️ اعتبار تصاویر

تصاویر نمونه از **Wikimedia Commons** هستند و تحت مجوزهای آزاد (CC BY / CC BY-SA / عمومی)
منتشر شده‌اند. برای استفاده تجاری، تصاویر را با عکس‌های اختصاصی محصولات خود جایگزین کنید.

---

## 🧰 اسکریپت‌ها

| فرمان           | توضیح                  |
| --------------- | ---------------------- |
| `npm run dev`   | توسعه محلی             |
| `npm run build` | بیلد پروداکشن          |
| `npm run start` | اجرای خروجی standalone |
| `npm run lint`  | ESLint                 |

ساخته شده با ❤️ و کمی گل — **گل قشنگ**
