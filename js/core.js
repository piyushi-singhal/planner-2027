'use strict';
const $ = (s, r = document) => r.querySelector(s),
  esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => '&#' + c.charCodeAt(0) + ';');
const STAR =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/></svg>';
const calm = matchMedia('(prefers-reduced-motion:reduce)');
/* ---------- motion engine: everything is time based and moves on the compositor where it can ---------- */
const clamp = (v, a = 0, b = 1) => (v < a ? a : v > b ? b : v),
  lerp = (a, b, t) => a + (b - a) * t,
  sm = (x) => ((x = clamp(x)), x * x * x * (x * (6 * x - 15) + 10)),
  OUT = 'cubic-bezier(.16,1,.3,1)';
const SPR = (() => {
  const f = (t) => 1 - Math.exp(-6.2 * t) * Math.cos(11 * t),
    s = 'linear(' + [...Array(41)].map((_, i) => (i === 40 ? 1 : +f(i / 40).toFixed(4))).join() + ')';
  return CSS.supports('animation-timing-function', s) ? s : 'cubic-bezier(.3,1.5,.5,1)';
})();
document.documentElement.style.setProperty('--spr', SPR);
const same = (a, b) => a.nodeType === b.nodeType && a.nodeName === b.nodeName && keyOf(a) === keyOf(b),
  keyOf = (n) => (n.nodeType === 1 ? n.id || n.dataset?.it || '' : '');
/* change only what changed, so progress bars, stars and boxes glide to their new state */
function morph(a, b) {
  let x = a.firstChild;
  const nx = () => {
    while (x && x.nodeType === 1 && x.matches('.lw,.shd')) x = x.nextSibling;
  };
  nx();
  for (const n of [...b.childNodes]) {
    nx();
    if (x && !same(x, n)) {
      const k = keyOf(n);
      let y = k ? x.nextSibling : null;
      while (y && !same(y, n)) y = y.nextSibling;
      if (!y) {
        a.insertBefore(n, x);
        continue;
      }
      a.insertBefore(y, x);
      x = y;
    } else if (!x) {
      a.append(n);
      continue;
    }
    const c = x;
    x = x.nextSibling;
    if (c.nodeType !== 1) {
      if (c.nodeValue !== n.nodeValue) c.nodeValue = n.nodeValue;
      continue;
    }
    if (c.nodeName === 'CANVAS') continue;
    for (const t of [...c.attributes])
      if (!n.hasAttribute(t.name) && !(t.name === 'open' && c.nodeName === 'DETAILS'))
        c.removeAttribute(t.name);
    for (const t of n.attributes) if (c.getAttribute(t.name) !== t.value) c.setAttribute(t.name, t.value);
    if (c.nodeName === 'TEXTAREA') {
      if (c !== document.activeElement && c.value !== n.value) c.value = n.value;
      continue;
    }
    morph(c, n);
    if (c !== document.activeElement) {
      if (c.nodeName === 'SELECT') c.value = n.value;
      else if (c.nodeName === 'INPUT') {
        if (/checkbox|radio/.test(c.type)) c.checked = n.checked;
        else if (c.type !== 'file' && c.value !== n.value) c.value = n.value;
      }
    }
  }
  while (x) {
    const y = x.nextSibling;
    if (!(x.nodeType === 1 && x.matches('.lw,.shd'))) x.remove();
    x = y;
  }
}
const put$ = (h) => {
  const t = document.createElement('template');
  t.innerHTML = h;
  morph($('#main'), document.importNode(t.content, true));
};
/* the marker under the tabs slides with a spring */
let pilX = null;
function pill() {
  const n = $('#nav'),
    p = $('#pill'),
    b = n.querySelector('[aria-current=page]'),
    r = b && b.offsetWidth ? { x: b.offsetLeft, y: b.offsetTop, w: b.offsetWidth } : null;
  p.hidden = !r;
  if (!r) {
    pilX = null;
    return;
  }
  if (pilX && pilX.x === r.x && pilX.w === r.w && pilX.y === r.y) return;
  const o = pilX;
  pilX = r;
  p.style.width = r.w + 'px';
  p.style.transform = `translate(${r.x}px,${r.y}px)`;
  if (o && !calm.matches)
    p.animate(
      [
        { transform: `translate(${o.x}px,${o.y}px) scaleX(${o.w / r.w})` },
        { transform: `translate(${r.x}px,${r.y}px)` },
      ],
      { duration: 620, easing: OUT },
    );
}
/* sections rise in one after another, numbers count, bars draw */
let io;
function enter() {
  if (calm.matches) return;
  io?.disconnect();
  io = new IntersectionObserver(
    (es) => {
      let n = 0;
      for (const e of es)
        if (e.isIntersecting) {
          io.unobserve(e.target);
          const a = e.target._in;
          if (a) {
            a.effect.updateTiming({ delay: n++ * 60 });
            a.play();
          }
        }
    },
    { rootMargin: '0px 0px -4% 0px' },
  );
  const M = $('#main');
  for (const e of M.querySelectorAll('section.p,.fig>div,#looks')) {
    if (e.parentElement.closest('section.p')) continue;
    e._in = e.animate(
      [
        { opacity: 0, translate: '0 38px' },
        { opacity: 1, translate: '0 0' },
      ],
      { duration: 850, easing: OUT, fill: 'backwards' },
    );
    e._in.pause();
    io.observe(e);
  }
  for (const e of M.querySelectorAll('.pr i'))
    (e.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], {
      duration: 1300,
      delay: 260,
      easing: OUT,
      fill: 'backwards',
    }),
      (e.style.transformOrigin = '0 50%'));
  for (const e of M.querySelectorAll('.fig strong')) {
    const n = +e.textContent;
    if (!(n > 0)) continue;
    const t0 = performance.now() + 200,
      f = (t) => {
        if (!e.isConnected) return;
        const q = clamp((t - t0) / 1100);
        e.textContent = Math.round(n * (1 - Math.pow(1 - q, 4)));
        if (q < 1) requestAnimationFrame(f);
      };
    requestAnimationFrame(f);
  }
  M.querySelectorAll('#whl .cp').forEach((e, i) =>
    e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, delay: 250 + i * 7, fill: 'backwards' }),
  );
}
const ORD = ['today', 'board', 'book', 'journal', 'progress', 'skills', 'people', 'curious'];
let vt = null;
/* move between pages: slide along the tabs, or step into the object that was tapped */
function swap(fn, to, el) {
  const R = document.documentElement;
  if (calm.matches || !document.startViewTransition || document.hidden) {
    fn();
    enter();
    return;
  }
  const r = el?.getBoundingClientRect();
  R.dataset.vt = r ? 'zoom' : 'slide';
  R.style.setProperty('--dir', ORD.indexOf(to) < ORD.indexOf(view) ? -1 : 1);
  if (r) {
    R.style.setProperty('--ox', r.left + r.width / 2 + 'px');
    R.style.setProperty('--oy', r.top + r.height / 2 + 'px');
  }
  vt?.skipTransition?.();
  const v = (vt = document.startViewTransition(() => {
    fn();
    enter();
  }));
  v.ready.catch(() => {});
  v.finished
    .catch(() => {})
    .finally(() => {
      if (vt === v) vt = null;
    });
}
/* ---------- dates: a day runs from 4 am to 4 am, because nights end around 2 ---------- */
const pad = (n) => String(n).padStart(2, '0'),
  key = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
const dt = (k) => {
    const [y, m, d] = k.split('-').map(Number);
    return new Date(y, m - 1, d);
  },
  add = (k, n) => {
    const d = dt(k);
    d.setDate(d.getDate() + n);
    return key(d);
  };
const Y0 = '2027-01-01',
  Y1 = '2027-12-31',
  real = () => key(new Date(Date.now() - 4 * 36e5)),
  today = () => {
    const k = real();
    return k < Y0 ? Y0 : k;
  },
  clampY = (k) => (k < Y0 ? Y0 : k > Y1 ? Y1 : k),
  diff = (a, b) => Math.round((dt(b) - dt(a)) / 864e5);
const nowMin = () => {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes() + (d.getHours() < 4 ? 1440 : 0);
};
const nice = (k, o = { day: 'numeric', month: 'short' }) => (k ? dt(k).toLocaleDateString('en-IN', o) : ''),
  long = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
const clock = (m) => {
  m = ((m % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60);
  return (h % 12 || 12) + ':' + pad(m % 60) + (h < 12 ? ' am' : ' pm');
};
const dur = (m) =>
    m < 60 ? m + ' min' : m % 60 ? Math.floor(m / 60) + ' h ' + (m % 60) + ' min' : m / 60 + ' h',
  monday = (k) => add(k, -((dt(k).getDay() + 6) % 7));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
