-- ساختار جدول ثبت‌نام (سرور در اولین اجرا خودکار آن را می‌سازد)
CREATE TABLE IF NOT EXISTS registrations (
  id          SERIAL PRIMARY KEY,                 -- شناسه اختصاصی هر ثبت‌نام
  first_name  TEXT   NOT NULL,
  last_name   TEXT   NOT NULL,
  grade       TEXT   NOT NULL,
  branch      TEXT   NOT NULL,
  school      TEXT   NOT NULL,
  city        TEXT   NOT NULL,
  province    TEXT   NOT NULL,
  axes        TEXT[] NOT NULL,                    -- محورهای انتخاب‌شده
  unique_key  TEXT   NOT NULL UNIQUE,             -- جلوگیری از ثبت‌نام تکراری
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()  -- تاریخ و ساعت ثبت‌نام
);
