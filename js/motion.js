'use strict';
/* a page that bends as it turns. p runs 0 to 1 and can follow a finger */
function leafUp(to, th) {
  const N = one() ? 7 : 10,
    s = spreads(),
    o = one(),
    fwd = to > sp || (to === sp && th > half),
    b = $('#stage .book'),
    A = s[sp],
    B = s[to],
    H = b.offsetHeight,
    W = o ? b.offsetWidth : b.offsetWidth / 2,
    w = W / N,
    L = (h) => page(h),
    R = (h) => '<i hidden></i>' + page(h);
  let f, k, base;
  if (o) {
    const now = page(sp === 0 ? null : A[half]),
      nxt = page(to === 0 ? null : B[th]);
    f = fwd ? now : nxt;
    k = '<div class="pg"></div>';
    base = fwd ? nxt : now;
  } else {
    f = R(fwd ? A[1] : B[1]);
    k = L(fwd ? B[0] : A[0]);
    base = fwd ? page(A[0]) + page(B[1]) : page(B[0]) + page(A[1]);
  }
  if (!o) b.classList.toggle('shut', to === 0);
  const t = document.createElement('template');
  t.innerHTML = base;
  b.style.minHeight = H + 'px';
  morph(b, document.importNode(t.content, true));
  const lw = document.createElement('div');
  lw.className = 'lw';
  lw.inert = true;
  let par = lw;
  const S = [];
  for (let i = 0; i < N; i++) {
    const e = document.createElement('div');
    e.className = 'st';
    e.style.cssText = `left:${i ? w + 'px' : o ? 0 : '50%'};width:${w}px`;
    e.innerHTML = `<div class="fc"><div style="width:${W}px;left:${-i * w}px">${f}</div><u></u><u></u></div><div class="fc bk"><div style="width:${W}px;left:${-(W - (i + 1) * w)}px">${k}</div><u></u><u></u></div>`;
    par.append(e);
    par = e;
    S.push(e);
  }
  const sl = document.createElement('div'),
    sr = document.createElement('div');
  sl.className = 'shd l';
  sr.className = 'shd r';
  b.append(sl, sr, lw);
  const U = S.map((e) => [...e.querySelectorAll(':scope>.fc>u')]);
  const set = (p) => {
    const tip = sm(p * 1.32),
      root = sm(p * 1.32 - 0.32),
      T = fwd ? tip : 1 - tip,
      Q = fwd ? root : 1 - root,
      d = (-180 * (T - Q)) / (N - 1);
    let g = -180 * Q;
    const sh = (a) => Math.sin((clamp(-a, 0, 180) * Math.PI) / 180);
    for (let i = 0; i < N; i++) {
      const a = i ? d : -180 * Q;
      if (i) g += a;
      S[i].style.transform = `rotateY(${a.toFixed(3)}deg)`;
      const n = sh(g - d / 2),
        m = sh(g + d / 2),
        u = U[i];
      u[0].style.opacity = n * 0.42;
      u[1].style.opacity = m * 0.42;
      u[2].style.opacity = m * 0.26;
      u[3].style.opacity = n * 0.26;
    }
    const h = Math.sin((Math.PI * (T + Q)) / 2);
    sr.style.opacity = (T + Q) / 2 < 0.5 ? h * 0.8 : h * 0.35;
    sl.style.opacity = (T + Q) / 2 > 0.5 ? h * 0.8 : h * 0.35;
  };
  set(0);
  return {
    set,
    fwd,
    W,
    end(ok) {
      if (ok) {
        sp = to;
        half = th;
      }
      flipping = false;
      if (view === 'book') put$(vBook());
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          lw.remove();
          sl.remove();
          sr.remove();
        }),
      );
    },
  };
}
const run = (from, to, ms, set, ease = (x) => x) =>
  new Promise((r) => {
    let t0;
    const f = (t) => {
      t0 ??= t;
      const q = clamp((t - t0) / ms);
      set(lerp(from, to, ease(q)));
      q < 1 ? requestAnimationFrame(f) : r();
    };
    requestAnimationFrame(f);
  });
const tgt = (n) => {
  const s = spreads();
  let r;
  if (one()) {
    if (sp === 0) r = n > 0 ? [1, 0] : null;
    else {
      const x = half + n;
      r = x === 0 || x === 1 ? [sp, x] : [sp + n, n > 0 ? 0 : sp + n === 0 ? 0 : 1];
    }
  } else r = [sp + n, 0];
  return r && r[0] >= 0 && r[0] < s.length ? r : null;
};
{
  let g = null,
    eat = false;
  const lim = (e, b) => {
    const r = b.getBoundingClientRect();
    return (
      (e.clientX > r.right - 80 && e.clientX < r.right + 30) ||
      (e.clientX < r.left + 80 && e.clientX > r.left - 30)
    );
  };
  document.addEventListener('pointerdown', (e) => {
    g = null;
    eat = false;
    const s = e.target.closest?.('#stage');
    if (
      !s ||
      flipping ||
      e.button ||
      calm.matches ||
      /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) ||
      (e.pointerType === 'mouse' && !lim(e, $('#stage .book')))
    )
      return;
    g = { id: e.pointerId, x: e.clientX, y: e.clientY, s };
  });
  document.addEventListener('pointermove', (e) => {
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x,
      dy = e.clientY - g.y;
    if (!g.l) {
      if (Math.abs(dx) < 9) return;
      if (Math.abs(dy) > Math.abs(dx)) return void (g = null);
      const t = tgt(dx < 0 ? 1 : -1);
      if (!t) return void (g = null);
      document.activeElement?.blur?.();
      flipping = true;
      g.t = t;
      g.sg = dx < 0 ? -1 : 1;
      g.l = leafUp(...t);
      g.s.classList.add('drg');
      g.p = g.w = 0;
      g.v = 0;
      eat = true;
      const f = (t) => {
        if (!g?.l || g.up) return;
        const k = Math.min(0.05, (t - (g.lt || t)) / 1000);
        g.lt = t;
        const o = g.p;
        g.p += (g.w - g.p) * (1 - Math.exp(-k * 22));
        g.v = k ? (g.p - o) / k : 0;
        g.l.set(g.p);
        requestAnimationFrame(f);
      };
      requestAnimationFrame(f);
    }
    g.w = clamp((dx * g.sg) / (g.l.W * (one() ? 0.95 : 1.75)), 0, 0.97);
  });
  const up = (e) => {
    if (!g || e.pointerId !== g.id) return;
    const q = g;
    g = null;
    if (!q.l) return;
    q.up = true;
    q.s.classList.remove('drg');
    const ok = e.type === 'pointerup' && (q.w > 0.42 || q.v > 0.9);
    const d = ok ? 1 - q.p : q.p;
    run(q.p, ok ? 1 : 0, 260 + 720 * d, q.l.set, (x) => 1 - Math.pow(1 - x, 3)).then(() => q.l.end(ok));
    setTimeout(() => (eat = false), 80);
  };
  document.addEventListener('pointerup', up);
  document.addEventListener('pointercancel', up);
  document.addEventListener(
    'click',
    (e) => {
      if (eat) {
        eat = false;
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
}
/* wheel of pages */
const WH = [
  ['today', 'Today', 'house'],
  ['board', 'Vision board', 'room/board_d'],
  ['book', 'Vision book', 'room/book_d'],
  ['journal', 'Letters', 'envelope'],
  ['progress', 'Progress', 'hourglass'],
  ['skills', 'Skills', 'gloves'],
  ['people', 'People', 'jar'],
  ['curious', 'Curious', 'room/machine_d'],
];
function pageWheel() {
  const d = $('#orb'),
    w = innerWidth,
    h = innerHeight,
    z = clamp(Math.min(w, h) * 0.17, 74, 136),
    RX = Math.min(w * 0.5 - z * 0.62, h * 0.37, 370),
    RY = Math.min(h * 0.5 - z * 0.5 - 90, Math.max(RX, h * 0.33), 400);
  d.innerHTML = `<div id="obg"></div><div class="c"><svg class="rg" aria-hidden="true"><ellipse rx="${RX}" ry="${RY}" fill="none" stroke="#f4ecdf" stroke-opacity=".34" stroke-width="1.5" pathLength="1" stroke-dasharray="1"/>${WH.map(
    (_, i) => {
      const a = (i / 8) * 2 * Math.PI - Math.PI / 2;
      return `<path d="M${Math.cos(a) * 84} ${Math.sin(a) * 84}L${Math.cos(a) * (RX - z * 0.52)} ${Math.sin(a) * (RY - z * 0.52)}" stroke="#d8c5a6" stroke-opacity=".4" pathLength="1" stroke-dasharray="1"/>`;
    },
  ).join(
    '',
  )}</svg><button class="mo" data-a="orbx" aria-label="Close">2027</button>${WH.map(([v, t, g], i) => `<div class="sp"><button data-a="orbgo" data-v="${v}" data-n="${t}" style="width:${z}px;left:${-z / 2}px;top:${-z / 2 - 8}px"><img src="img/${g}.webp" alt="" draggable="false">${t}</button></div>`).join('')}</div><div class="ft"><button data-a="orbin">Play the opening</button><button data-a="orbx">Close</button></div>`;
  d.showModal();
  const P = [...d.querySelectorAll('.sp')];
  d._p = P.map((e, i) => {
    const a = (i / 8) * 2 * Math.PI - Math.PI / 2;
    return [Math.cos(a) * RX, Math.sin(a) * RY];
  });
  P.forEach((e, i) => {
    const [x, y] = d._p[i];
    e.style.transform = `translate(${x}px,${y}px)`;
  });
  if (calm.matches) return;
  $('#obg').animate([{ opacity: 0 }, { opacity: 1 }], { duration: 380, easing: 'ease-out' });
  d.querySelector('.mo').animate([{ transform: 'scale(0)' }, { transform: 'none' }], {
    duration: 850,
    easing: SPR,
  });
  d.querySelector('.ft').animate([{ opacity: 0 }, { opacity: 1 }], {
    duration: 500,
    delay: 600,
    fill: 'backwards',
  });
  P.forEach((e, i) => {
    const [x, y] = d._p[i],
      k = [];
    for (let j = 0; j <= 16; j++) {
      const q = j / 16,
        c = (1 - q) * -1.5,
        X = (x * Math.cos(c) - y * Math.sin(c)) * q,
        Y = (x * Math.sin(c) + y * Math.cos(c)) * q;
      k.push({
        transform: `translate(${X}px,${Y}px) scale(${0.15 + 0.85 * q})`,
        opacity: Math.min(1, q * 2.4),
      });
    }
    e.animate(k, {
      duration: 980,
      delay: 90 + i * 42,
      easing: SPR.startsWith('linear') ? SPR : OUT,
      fill: 'backwards',
    });
  });
  d.querySelectorAll('.rg>*').forEach((e, i) =>
    e.animate([{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
      duration: i ? 620 : 1200,
      delay: i ? 420 + i * 42 : 150,
      easing: OUT,
      fill: 'backwards',
    }),
  );
}
async function wheelOut(b) {
  const d = $('#orb');
  if (!d.open || d._b) return;
  d._b = 1;
  if (!calm.matches) {
    const o = { duration: 340, easing: 'cubic-bezier(.5,0,.8,.3)', fill: 'forwards' };
    [...d.querySelectorAll('.sp')].forEach((e, i) => {
      if (b && e.contains(b)) {
        const [x, y] = d._p[i];
        e.animate(
          [
            { transform: `translate(${x}px,${y}px)`, opacity: 1 },
            { transform: 'translate(0,0) scale(2.6)', opacity: 0 },
          ],
          { ...o, duration: 460, easing: 'cubic-bezier(.6,0,.3,1)' },
        );
      } else e.animate([{}, { transform: 'translate(0,0) scale(.2)', opacity: 0 }], { ...o, delay: i * 14 });
    });
    d.querySelector('.rg').animate([{ opacity: 0 }], { ...o, duration: 160 });
    d.querySelector('.ft').animate([{ opacity: 0 }], { ...o, duration: 160 });
    d.querySelector('.mo').animate([{}, { transform: b ? 'scale(0)' : 'scale(.4)', opacity: 0 }], {
      ...o,
      delay: 120,
    });
    await d
      .querySelector('#obg')
      .animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 360,
        delay: 200,
        fill: 'forwards',
        easing: 'ease-in',
      }).finished;
  }
  d.close();
  d._b = 0;
  d.innerHTML = '';
}
$('#orb').addEventListener('cancel', (e) => {
  e.preventDefault();
  wheelOut();
});
/* the opening: loose thoughts swirl into a ring, become the moon, and the moon goes to sit in the window */
let opening = false;
async function open27() {
  if (opening || calm.matches) return;
  opening = true;
  document.documentElement.classList.add('pre');
  const gc = getComputedStyle(document.documentElement);
  await Promise.race([
    Promise.all(
      ['--hand', '--disp'].map((v) => document.fonts.load('24px ' + gc.getPropertyValue(v)).catch(() => {})),
    ),
    new Promise((r) => setTimeout(r, 1500)),
  ]);
  const O = document.createElement('div');
  O.id = 'opn';
  O.innerHTML =
    '<div class="bg"></div><canvas></canvas><div id="omo"></div><div class="tx"><div>' +
    [...'Your 2027'].map((c) => `<span>${c === ' ' ? '&nbsp;' : c}</span>`).join('') +
    '</div><p>Everything on your mind, in one place</p></div><button class="sk">Skip</button>';
  document.body.append(O);
  document.documentElement.classList.remove('pre');
  $('#main').inert = true;
  const c = $('canvas', O),
    x = c.getContext('2d'),
    q = Math.min(1.5, devicePixelRatio || 1),
    W = innerWidth,
    H = innerHeight,
    cx = W / 2,
    cy = H * 0.46,
    R = Math.min(W * 0.25, H * 0.24),
    mo = $('#omo');
  c.width = W * q;
  c.height = H * q;
  const hand = getComputedStyle(document.documentElement).getPropertyValue('--hand');
  const COL = ['#fffaf2', '#e8d9bd', '#d8c5a6', '#c4a985'],
    words = [
      ...new Set([...goals().flatMap((g) => g.ms.map((m) => m.t)), ...habits().map((h) => h.t), ...DRIFT]),
    ]
      .filter((t) => t.length < 30)
      .slice(0, 44),
    fs = clamp(W / 52, 17, 26);
  const SP = words
    .sort(() => Math.random() - 0.5)
    .map((t, i) => {
      const k = document.createElement('canvas'),
        y = k.getContext('2d'),
        F = `${fs * q}px ${hand}`;
      y.font = F;
      k.width = y.measureText(t).width + 8;
      k.height = fs * q * 1.5;
      y.font = F;
      y.fillStyle = COL[i % 3];
      y.textBaseline = 'middle';
      y.fillText(t, 4, k.height / 2);
      return k;
    });
  const dot = COL.map((l) => {
    const k = document.createElement('canvas');
    k.width = k.height = 32;
    const y = k.getContext('2d'),
      g = y.createRadialGradient(16, 16, 0, 16, 16, 16);
    g.addColorStop(0, l);
    g.addColorStop(0.25, l + 'cc');
    g.addColorStop(1, l + '00');
    y.fillStyle = g;
    y.fillRect(0, 0, 32, 32);
    return k;
  });
  const rnd = Math.random,
    Wd = (() => {
      const L = [],
        rh = fs * 2.05;
      let i = 0;
      for (let Y = -cy + rh * 0.7; Y < H - cy; Y += rh) {
        let X = -W * 0.56 - rnd() * 90;
        while (X < W * 0.55) {
          const m = SP[i % SP.length],
            w = m.width / q;
          L.push({
            i: i % SP.length,
            X: X + w / 2,
            Y: Y + (rnd() - 0.5) * fs * 0.5,
            v: (L.row = Math.round(Y / rh)) % 2 ? 22 : -22,
            d: rnd() * 0.55,
            r: R * (0.86 + rnd() * 0.34),
            w: 3.2 + rnd() * 1.6,
            a: 0.35 + rnd() * 0.65,
          });
          X += w + fs * (1.4 + rnd() * 2.6);
          i++;
        }
      }
      return L;
    })(),
    Du = [...Array(W < 700 ? 420 : 820)].map(() => ({
      a: rnd() * 6.283,
      r0: R * (1.6 + rnd() * rnd() * 4),
      r: R * (0.9 + rnd() * rnd() * 0.42),
      d: rnd() * 0.8,
      w: 3 + rnd() * 2.6,
      s: 1.2 + rnd() * 3.4,
      b: 0.35 + rnd() * 1.7,
      c: (rnd() * 4) | 0,
      l: 0.4 + rnd() * 0.6,
    }));
  const SW = 1.05,
    BU = 3.05;
  let t0,
    pt = 0,
    cut = 0,
    gone = false;
  const ang = (u, w) => (u <= 0 ? 0 : w * ((u * u) / (u + 0.7)));
  const draw = (n) => {
    if (gone) return;
    requestAnimationFrame(draw);
    t0 ??= n;
    const t = (n - t0) / 1000 + cut,
      dt = t - pt;
    pt = t;
    x.setTransform(q, 0, 0, q, 0, 0);
    x.globalCompositeOperation = 'destination-out';
    x.globalAlpha = 1 - Math.pow(t < SW ? 0.0001 : 0.0025, dt * 2.2);
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = 'source-over';
    const B = t - BU,
      ex = B > 0 ? 1 - Math.exp(-2.1 * B) : 0;
    for (const p of Wd) {
      const u = t - SW - p.d,
        s = sm(u / 1.5);
      if (s >= 1) continue;
      const X0 = p.X + p.v * t,
        Y0 = p.Y,
        r = lerp(Math.hypot(X0, Y0), p.r, s),
        a = Math.atan2(Y0, X0) + ang(u, p.w),
        k = lerp(1, 0.3, s);
      x.globalAlpha = p.a * Math.min(1, t * 1.8 - p.d) * (1 - s * s * s);
      if (x.globalAlpha < 0.01 || t * 1.8 < p.d) continue;
      const rot =
          u > 0
            ? lerp(
                0,
                ((((a + Math.PI / 2 + Math.PI) % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI)) - Math.PI,
                sm(u / 0.7),
              )
            : 0,
        m = SP[p.i];
      x.save();
      x.translate(cx + Math.cos(a) * r, cy + Math.sin(a) * r);
      x.rotate(rot);
      x.scale(k / q, k / q);
      x.drawImage(m, -m.width / 2, -m.height / 2);
      x.restore();
    }
    x.globalCompositeOperation = 'lighter';
    for (const p of Du) {
      const u = t - SW - p.d * 0.8;
      if (u < 0) continue;
      const s = sm(u / 1.3);
      let r = lerp(p.r0, p.r + Math.sin(t * 3 + p.a * 5) * 3, s),
        a = p.a + ang(u, p.w),
        al = Math.min(1, u * 2) * p.l,
        z = p.s;
      if (B > 0) {
        r += ex * p.b * Math.max(W, H) * 0.62;
        al *= Math.max(0, 1 - B / 1.7);
        z *= 1 + ex * 1.6;
      }
      if (al <= 0.01) continue;
      x.globalAlpha = al;
      const S = z * 2.4;
      x.drawImage(dot[p.c], cx + Math.cos(a) * r - S / 2, cy + Math.sin(a) * r - S / 2, S, S);
    }
    if (!st && t > 2.35) moon();
    if (st < 2 && t > BU + 0.05) title();
    if (st < 3 && t > 5.0) land();
  };
  let st = 0,
    ma;
  const D = (2 * R * 0.86) / 200,
    moon = () => {
      st = 1;
      mo.style.opacity = 1;
      ma = mo.animate(
        [
          { transform: `translate(${cx}px,${cy}px) scale(0)` },
          { transform: `translate(${cx}px,${cy}px) scale(${D})` },
        ],
        { duration: 1150, easing: SPR, fill: 'forwards' },
      );
    },
    title = () => {
      if (!st) moon();
      st = 2;
      O.querySelectorAll('.tx span').forEach((e, i) =>
        e.animate(
          [
            { transform: 'translateY(105%) rotate(7deg)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 950, delay: i * 42, easing: OUT, fill: 'both' },
        ),
      );
      $('.tx p', O).animate(
        [
          { opacity: 0, transform: 'translateY(14px)' },
          { opacity: 1, transform: 'none' },
        ],
        { duration: 800, delay: 520, easing: OUT, fill: 'both' },
      );
    },
    land = () => {
      st = 3;
      const p = view === 'today' && $('#pal').getBoundingClientRect(),
        ok = p && p.width && p.right > 0 && p.left < W,
        m = ok
          ? `translate(${p.left + p.width / 2}px,${p.top + p.height / 2}px) scale(${(p.width * 100) / 144 / 200})`
          : `translate(${cx}px,${cy - H * 0.2}px) scale(${D * 0.3})`,
        E = { duration: 1250, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' };
      $('.sk', O).hidden = true;
      mo.animate([{ transform: `translate(${cx}px,${cy}px) scale(${D})` }, { transform: m }], E);
      mo.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 420, delay: 1230, fill: 'forwards' });
      $('.tx', O).animate(
        [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'translateY(-34px)' },
        ],
        { duration: 480, easing: 'ease-in', fill: 'forwards' },
      );
      $('.bg', O).animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: 1050,
        delay: 260,
        easing: 'ease-in-out',
        fill: 'forwards',
      });
      c.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: 'forwards' });
      if (ok) $('#pal').animate([{ opacity: 0 }, { opacity: 0, offset: 0.7 }, { opacity: 1 }], 1700);
      const s = $('#scene');
      s.animate([{ scale: 1.16 }, { scale: 1 }], { duration: 1900, easing: OUT });
      const L = [...document.querySelectorAll('.ob')];
      L.forEach((e) => {
        e.classList.remove('in');
        void e.offsetWidth;
        e.classList.add('in');
      });
      setTimeout(() => L.forEach((e) => e.classList.remove('in')), 2900);
      O.style.pointerEvents = 'none';
      $('#main').inert = !!window.claude?.use && !ready;
      setTimeout(enter, 500);
      setTimeout(() => {
        gone = true;
        opening = false;
        O.remove();
        if (stale && !editing()) soft();
      }, 1700);
    },
    skip = () => {
      if (st >= 3) return;
      if (!st) moon();
      land();
    };
  O.addEventListener('click', skip);
  const ky = (e) => {
    if (!O.isConnected) return removeEventListener('keydown', ky, true);
    if (st < 3) {
      e.preventDefault();
      e.stopPropagation();
      skip();
    }
  };
  addEventListener('keydown', ky, true);
  requestAnimationFrame(draw);
}
/* water */
const wat = (k) => clamp(day(k).water || 0, 0, 8),
  vWater = (k) => {
    const n = wat(k);
    return `<section class="p" id="wsec"><h2 style="margin-bottom:16px">Water</h2><div id="wat"><button id="gls" data-a="wat" data-v="1" aria-label="Drink a glass. ${n} of 8 so far"><em></em><i><span class="lv" style="transform:translateY(${97 - n * 10.6}%)"><span class="wv"></span><span class="wv"></span></span></i><b></b></button><div><p><span id="wn">${n}</span> of 8 glasses</p><p class="dim sm" style="margin:4px 0 12px">${n >= 8 ? 'All eight. Well done.' : 'Tap the glass each time you finish one.'}</p><button class="bare sm" style="padding-left:0" data-a="wat" data-v="-1" ${n ? '' : 'disabled'}>Take one back</button></div></div></section>`;
  };
