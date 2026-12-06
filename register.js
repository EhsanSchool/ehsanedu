const form = document.getElementById('form');
const opt = (list) => '<option value="">انتخاب کنید…</option>' + list.map(v => `<option>${v}</option>`).join('');
form.grade.innerHTML = opt(DATA.GRADES);
form.province.innerHTML = opt(DATA.PROVINCES);
document.getElementById('pick').innerHTML = DATA.AXES.map(a =>
  `<label><input type="checkbox" name="axes" value="${a.t}"><span>${ico(a.s)}${a.t}</span></label>`).join('');

const clean = v => v.replace(/\s+/g, ' ').trim();
const setErr = (name, msg) => {
  const f = form[name].closest('.f'); f.classList.toggle('bad', !!msg); f.querySelector('.err').textContent = msg || '';
};

// اعتبارسنجی سمت کاربر (سرور هم دوباره بررسی می‌کند)
function check() {
  let ok = true;
  for (const n of ['firstName', 'lastName', 'branch', 'school', 'city']) {
    const bad = clean(form[n].value).length < 2; setErr(n, bad ? 'این فیلد را پر کنید.' : ''); ok &&= !bad;
  }
  for (const n of ['grade', 'province']) { const bad = !form[n].value; setErr(n, bad ? 'یک گزینه انتخاب کنید.' : ''); ok &&= !bad; }
  const axes = [...form.querySelectorAll('[name=axes]:checked')].map(c => c.value);
  document.getElementById('axesErr').textContent = axes.length ? '' : 'حداقل یک محور را انتخاب کنید.';
  return ok && axes.length ? axes : null;
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  const banner = document.getElementById('banner'), btn = document.getElementById('send');
  banner.style.display = 'none';
  const axes = check(); if (!axes) return;
  const body = { axes };
  for (const n of ['firstName', 'lastName', 'grade', 'branch', 'school', 'city', 'province']) body[n] = clean(form[n].value);
  btn.classList.add('load');
  try {
    const r = await fetch('/api/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
    const j = await r.json();
    if (!r.ok) {
      if (j.errors) Object.entries(j.errors).forEach(([k, m]) => k === 'axes' ? document.getElementById('axesErr').textContent = m : setErr(k, m));
      throw new Error(j.message || 'خطایی رخ داد.');
    }
    document.getElementById('rid').textContent = j.id;
    document.getElementById('ok').classList.add('on'); form.reset();
  } catch (err) {
    banner.textContent = err.message === 'Failed to fetch' ? 'اتصال به سرور برقرار نشد. اینترنت یا سرور را بررسی کنید.' : err.message;
    banner.style.display = 'block';
  } finally { btn.classList.remove('load'); }
});
