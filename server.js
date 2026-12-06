require('dotenv').config();
const express = require('express');
const path = require('path');
const { pool, init } = require('./db');
const DATA = require('./public/js/data.js'); // همان فهرست‌های سمت کاربر (یک منبع واحد)

const app = express();
app.use(express.json({ limit: '10kb' }));
app.use(express.static(path.join(__dirname, 'public')));

// پاکسازی متن: حذف فاصله اضافه و یکسان‌سازی «ي» و «ك» عربی
const clean = (v) => String(v ?? '').replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/\s+/g, ' ').trim();

function validate(body) {
  const d = {
    firstName: clean(body.firstName), lastName: clean(body.lastName), grade: clean(body.grade),
    branch: clean(body.branch), school: clean(body.school), city: clean(body.city),
    province: clean(body.province),
    axes: Array.isArray(body.axes) ? [...new Set(body.axes.map(clean))] : [],
  };
  const errors = {};
  for (const k of ['firstName', 'lastName', 'branch', 'school', 'city']) {
    if (d[k].length < 2 || d[k].length > 80) errors[k] = 'این فیلد را به‌درستی پر کنید.';
  }
  if (!DATA.GRADES.includes(d.grade)) errors.grade = 'پایه تحصیلی را انتخاب کنید.';
  if (!DATA.PROVINCES.includes(d.province)) errors.province = 'استان را انتخاب کنید.';
  const titles = DATA.AXES.map((a) => a.t);
  if (!d.axes.length || !d.axes.every((a) => titles.includes(a))) errors.axes = 'حداقل یک محور را انتخاب کنید.';
  return { d, errors };
}

app.post('/api/register', async (req, res) => {
  const { d, errors } = validate(req.body || {});
  if (Object.keys(errors).length) return res.status(400).json({ message: 'اطلاعات ناقص یا نامعتبر است.', errors });
  const key = [d.firstName, d.lastName, d.grade, d.school, d.city].join('|').toLowerCase();
  try {
    const r = await pool.query(
      `INSERT INTO registrations (first_name,last_name,grade,branch,school,city,province,axes,unique_key)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9) ON CONFLICT (unique_key) DO NOTHING RETURNING id, created_at`,
      [d.firstName, d.lastName, d.grade, d.branch, d.school, d.city, d.province, d.axes, key]);
    if (!r.rowCount) return res.status(409).json({ message: 'این دانش‌آموز قبلاً ثبت‌نام شده است.' });
    res.status(201).json({ id: r.rows[0].id, createdAt: r.rows[0].created_at });
  } catch (e) {
    console.error(e);
    res.status(500).json({ message: 'خطای سرور. چند دقیقه بعد دوباره تلاش کنید.' });
  }
});

app.get('/api/health', (_q, res) => res.json({ ok: true }));

const port = process.env.PORT || 3000;
init().then(() => app.listen(port, () => console.log(`http://localhost:${port}`)))
  .catch((e) => { console.error('اتصال به دیتابیس ناموفق بود. فایل .env را بررسی کنید:', e.message); process.exit(1); });
