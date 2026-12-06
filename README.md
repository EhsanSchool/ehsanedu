# وب‌سایت جشنواره نوجوان خوارزمی

فرانت‌اند: HTML/CSS/JS — بک‌اند: Node.js + Express — دیتابیس: PostgreSQL (لوکال یا Supabase)

## راه‌اندازی
1. Node.js (نسخه 18 یا بالاتر) را نصب کنید.
2. یک دیتابیس PostgreSQL بسازید:
   - **ساده‌ترین راه: Supabase** (رایگان). پروژه بسازید و از Project Settings ← Database رشته اتصال (Connection string) را بردارید.
   - یا PostgreSQL را روی سیستم نصب کنید و دیتابیسی به نام `kharazmi` بسازید.
3. فایل `.env.example` را کپی کنید و اسمش را `.env` بگذارید. مقدار `DATABASE_URL` را بنویسید (برای Supabase مقدار `DB_SSL=true`).
4. در ترمینال داخل پوشه پروژه:
   ```
   npm install
   npm start
   ```
5. مرورگر: http://localhost:3000

جدول `registrations` در اولین اجرا خودکار ساخته می‌شود (ساختار در `schema.sql`).

## ساختار
- `public/` ← صفحات و فایل‌های ظاهری (index.html، register.html، css، js)
- `public/js/data.js` ← فهرست ۱۴ محور، پایه‌ها و استان‌ها (برای هر دو سمت)
- `server.js` ← API (`POST /api/register`) و اعتبارسنجی
- `db.js` و `schema.sql` ← اتصال و ساختار دیتابیس

## نکات
- اطلاعات محرمانه فقط در `.env` است. این فایل را جایی منتشر نکنید.
- ثبت‌نام تکراری (نام، نام خانوادگی، پایه، مدرسه، شهر یکسان) رد می‌شود.
- آدرس، تلفن و ایمیل فوتر را در `public/index.html` جایگزین کنید. برای لوگو، `<span class="logo">` را با `<img>` عوض کنید.
- مشاهده ثبت‌نام‌ها: در Supabase بخش Table Editor، یا `SELECT * FROM registrations;`
