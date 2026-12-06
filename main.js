const hd = document.querySelector('header');
addEventListener('scroll', () => hd.classList.toggle('solid', scrollY > 20));

// منوی موبایل
const burger = document.getElementById('burger');
burger.addEventListener('click', () => burger.setAttribute('aria-expanded', hd.classList.toggle('open')));

// کارت‌های ۱۴ محور (صفحه معرفی)
const grid = document.getElementById('axesGrid');
if (grid) grid.innerHTML = DATA.AXES.map((a, i) =>
  `<div class="axis">${ico(a.s)}<span class="n">${(i + 1).toLocaleString('fa-IR')}</span><b>${a.t}</b></div>`).join('');

// روایت اسکرولی صفحه اصلی: هر اسکرول یک متن
const story = document.getElementById('story');
if (story) {
  const steps = [...story.querySelectorAll('.step')], fill = document.getElementById('fill');
  const update = () => {
    const p = Math.min(1, Math.max(0, scrollY / (story.offsetHeight - innerHeight)));
    const i = Math.min(steps.length - 1, Math.floor(p * steps.length));
    steps.forEach((s, k) => s.classList.toggle('on', k === i));
    fill.style.width = (p * 100) + '%';
    story.style.setProperty('--p', p);
  };
  addEventListener('scroll', () => requestAnimationFrame(update)); addEventListener('resize', update); update();
}

// انتقال نرم بین صفحات
document.querySelectorAll('a[href]').forEach(a => a.addEventListener('click', e => {
  const u = new URL(a.href, location.href);
  if (u.origin !== location.origin || u.pathname === location.pathname) return;
  e.preventDefault(); document.body.classList.add('leaving'); setTimeout(() => location.href = u.href, 220);
}));
