'use strict';
/* ---------- pictures ---------- */
const slot = (t = 'Add an image') => `<span class="pic slot"><i aria-hidden="true"></i><em>${t}</em></span>`,
  hasPic = (x) => /^[\w-]{8,}$/.test(x.pic || ''),
  img = (x) => `<img class="pic" src="${blob(x.pic)}" alt="" draggable="false">`,
  pic = (x, t) => (hasPic(x) ? img(x) : slot(t));
/* a file button that puts a picture on any saved item */
const addImg = (id, has, t = 'Add an image') =>
  assets
    ? `<label class="addimg ${has ? 'has' : ''}">${has ? 'Change image' : t}<input type="file" id="im-${id}" accept="image/png,image/jpeg,image/webp" data-c="img" data-g="${id}" class="sr"></label>`
    : '';
function moon(k) {
  const t = dt(k).getTime() + 72e6,
    p = ((((t - Date.UTC(2000, 0, 6, 18, 14)) / 864e5 / 29.530588853) % 1) + 1) % 1,
    w = p > 0.5,
    q = w ? 1 - p : p,
    rx = 50 * Math.abs(Math.cos(2 * Math.PI * q)),
    n = tops(k).filter((x) => x.done).length,
    z = low(k),
    night = nightNow(),
    I = 'stroke="var(--ink)" stroke-width="3" stroke-linecap="round"';
  const body = night
    ? `<circle r="50" fill="var(--tan)"/><g ${w ? 'transform="scale(-1 1)"' : ''}><path fill="var(--card)" d="M0-50A50 50 0 0 1 0 50A${rx} 50 0 0 ${q < 0.25 ? 0 : 1} 0-50"/></g><circle r="50" fill="none" ${I}/>`
    : `<circle r="70" fill="#fffaf2" opacity=".28"/><circle r="60" fill="#fffaf2" opacity=".4"/><circle r="50" fill="#f3e3c4"/>`;
  const eyes = z
    ? `<path d="M-26-5q8 8 16 0M10-5q8 8 16 0" fill="none" ${I}/>`
    : '<g class="eye" fill="var(--ink)"><circle cx="-18" cy="-6" r="6"/><circle cx="18" cy="-6" r="6"/><circle cx="-16" cy="-8" r="2" fill="var(--card)"/><circle cx="20" cy="-8" r="2" fill="var(--card)"/></g>';
  const mouth =
    n === 3
      ? `<path d="M-17 10h34q-3 20-17 20T-17 10z" fill="var(--pop)" ${I} stroke-linejoin="round"/>`
      : z
        ? `<path d="M-7 15q7-5 14 0" fill="none" ${I}/>`
        : `<path d="M-${11 + n * 2} 11q${11 + n * 2} ${12 + n * 4} ${22 + n * 4} 0" fill="none" ${I}/>`;
  $('#pal').innerHTML =
    `<svg viewBox="-72 -72 144 144" aria-hidden="true">${body}<ellipse cx="-31" cy="9" rx="8" ry="5" fill="var(--tan)"/><ellipse cx="31" cy="9" rx="8" ry="5" fill="var(--tan)"/>${eyes}${mouth}</svg>`;
  return night
    ? (q < 0.03
        ? 'New moon'
        : q > 0.47
          ? 'Full moon'
          : (w ? 'Waning ' : 'Waxing ') + (q < 0.22 ? 'crescent' : q < 0.28 ? 'half moon' : 'gibbous')) +
        ' tonight. '
    : '';
}
const nightNow = () => {
  const h = new Date().getHours();
  return h < 4 || h >= 19;
};
function sky() {
  const ids = starIds();
  $('#nstars').textContent = ids.length;
  let h = '';
  if (nightNow())
    for (let i = 0; i < 50; i++)
      h += `<circle cx="${hash('bx' + i) % 100}%" cy="${hash('by' + i) % 58}%" r="${i % 3 ? 1 : 1.7}" fill="var(--card)" opacity=".7"/>`;
  const dy = $('#hero').classList.contains('d'),
    cs = dy ? ['#6d1f2f', '#6d1f2f', '#86664a', '#1f2d4d'] : ['#fffaf2', '#fffaf2', '#e8d3a8', '#d8c5a6'];
  for (const id of ids.slice(-160)) {
    const [x, y] = spot(id),
      v = hash(id);
    h += `<svg x="${x}%" y="${y}%" width="1" height="1" overflow="visible"><path transform="translate(-10 -10) rotate(${(v % 50) - 25} 12 12) scale(1.15)" d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" fill="${cs[v % 4]}" stroke="none"/><circle r="11" fill="${cs[v % 4]}" opacity=".13"/></svg>`;
  }
  $('#stars').innerHTML = h;
}
function fly(from, id) {
  if (calm.matches || !from) return;
  const r = from.getBoundingClientRect(),
    h = $('#hero').getBoundingClientRect(),
    up = !$('#hero').hidden && h.bottom > 140,
    [x, y] = spot(id),
    c = $('#count').getBoundingClientRect();
  const tx = up ? h.left + (h.width * x) / 100 : c.left + 9,
    ty = up ? Math.max(60, h.top + (h.height * y) / 100) : c.top + 12,
    e = document.createElement('div');
  e.innerHTML = STAR;
  const s = e.firstChild;
  s.setAttribute('class', 'fly');
  s.style.left = r.left + r.width / 2 - 13 + 'px';
  s.style.top = r.top + r.height / 2 - 13 + 'px';
  document.body.append(s);
  const dx = tx - r.left - r.width / 2,
    dy = ty - r.top - r.height / 2;
  for (let i = 0; i < 7; i++) {
    const n = i ? s.cloneNode(true) : s;
    if (i) {
      n.style.opacity = 0.5 - i * 0.065;
      n.style.stroke = 'none';
      document.body.append(n);
    }
    const k = [];
    for (let j = 0; j <= 24; j++) {
      const q = j / 24,
        m = sm(q),
        X = dx * m,
        Y = dy * (1 - Math.pow(1 - q, 2.2)) - Math.sin(q * Math.PI) * Math.min(90, 40 + Math.abs(dx) * 0.12);
      k.push({
        transform: `translate(${X}px,${Y}px) scale(${(i ? 0.75 - i * 0.07 : 1) * (q < 0.18 ? 0.6 + q * 6 : 1.68 - q)}) rotate(${q * 380}deg)`,
      });
    }
    n.animate(k, { duration: 1250, delay: i * 34, fill: 'both' }).onfinish = () => {
      n.remove();
      if (!i) {
        const b = $('#count');
        b.animate([{ scale: 1 }, { scale: 1.16 }, { scale: 1 }], { duration: 420, easing: OUT });
      }
    };
  }
}

/* ---------- views ---------- */
const look = () => (['navy', 'olive', 'black'].includes(set().look) ? set().look : 'wine');
let view = 'today',
  cur = today(),
  wk = monday(cur),
  sp = 0,
  half = 0,
  flipping = false,
  pulled = null,
  yes = add(cur, 1);
const tick = (on, act, v, label) =>
  `<button class="tick" aria-pressed="${!!on}" data-a="${act}" data-v="${esc(v)}" aria-label="${esc(label)}">${STAR}</button>`;
let sceneT = '';
function room(cl) {
  const H = $('#hero'),
    T = /nite|eve/.test(cl) ? 'n' : 'd';
  H.className = cl;
  $('.flame').hidden = !day(cur).diya;
  if (T === sceneT) return;
  sceneT = T;
  $('#mt').src = `img/room/mount_${T}.webp`;
  $('#rb').src = `img/room/base_${T}.webp`;
  for (const b of document.querySelectorAll('.ob'))
    b.firstElementChild.src = `img/room/${b.dataset.n}_${T}.webp`;
}
{
  const S = $('#scene');
  let on = false,
    last = 0,
    tx = 0,
    ty = 0,
    mx = 0,
    my = 0,
    cw = 0,
    ch = 0;
  const c = $('#snow'),
    x = c.getContext('2d'),
    F = [...Array(110)].map(() => [
      Math.random(),
      Math.random(),
      0.4 + Math.random() * 1.7,
      Math.random() * 6,
    ]);
  $('#hero').addEventListener('pointermove', (e) => {
    if (e.pointerType === 'mouse' && !calm.matches) {
      tx = (e.clientX / innerWidth - 0.5) * 2;
      ty = (e.clientY / innerHeight - 0.5) * 2;
    }
  });
  $('#hero').addEventListener('pointerleave', () => (tx = ty = 0));
  new ResizeObserver(() => {
    const q = Math.min(1.5, devicePixelRatio || 1);
    cw = c.width = Math.round(c.clientWidth * q);
    ch = c.height = Math.round(c.clientHeight * q);
  }).observe(c);
  const go = (t) => {
    if (!on || view !== 'today' || document.hidden) {
      on = false;
      return;
    }
    requestAnimationFrame(go);
    const k = Math.min(0.05, (t - (last || t)) / 1000);
    last = t;
    const e = 1 - Math.exp(-k * 5);
    if (Math.abs(tx - mx) + Math.abs(ty - my) > 0.0008) {
      mx += (tx - mx) * e;
      my += (ty - my) * e;
      S.style.setProperty('--mx', mx.toFixed(4));
      S.style.setProperty('--my', my.toFixed(4));
    }
    if (scrollY > S.clientHeight) return;
    x.clearRect(0, 0, cw, ch);
    x.fillStyle = $('#hero').classList.contains('d') ? '#fffdf8' : '#e9e6e4';
    for (const f of F) {
      f[1] += k * (0.019 + f[2] * 0.022);
      f[0] += k * Math.sin(t / 1900 + f[3]) * 0.01;
      if (f[1] > 0.86) {
        f[1] = -0.02;
        f[0] = Math.random();
      }
      x.globalAlpha = 0.25 + f[2] * 0.3;
      x.beginPath();
      x.arc((f[0] - mx * 0.0035 * f[2]) * cw, f[1] * ch, (f[2] * cw) / 1300, 0, 7);
      x.fill();
    }
  };
  window.__snow = () => {
    if (!on && !calm.matches) {
      on = true;
      last = 0;
      requestAnimationFrame(go);
    }
  };
  document.addEventListener('visibilitychange', () => window.__snow());
  setTimeout(() => {
    const p = $('#pan');
    p.scrollLeft = (p.scrollWidth - p.clientWidth) * 0.36;
  }, 60);
  setTimeout(() => document.querySelectorAll('.ob.in').forEach((b) => b.classList.remove('in')), 2600);
}
const who = () => set().name || '';
function hero() {
  const own = who() ? who() + "'s 2027" : 'My 2027';
  $('#brand').textContent = own;
  document.title = own + ' planner';
  document.documentElement.dataset.look = look();
  const now = today(),
    h = new Date().getHours(),
    g = h < 4 ? 'Still up' : h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening',
    ph = moon(cur),
    t = tops(cur).filter((x) => x.done).length;
  room(nightNow() ? 'nite' : h < 11 ? 'am d' : h >= 17 ? 'eve' : 'day d');
  $('#hi').textContent =
    cur === now
      ? g + (who() ? ', ' + who() : '')
      : nice(cur, { weekday: 'long', day: 'numeric', month: 'long' });
  $('#sub').textContent =
    (cur === now ? nice(cur, long) + '. ' : '') +
    (cur === real() ? ph : '') +
    (real() < Y0 && cur === Y0
      ? `Your year starts in ${diff(real(), Y0)} ${diff(real(), Y0) === 1 ? 'day' : 'days'}. `
      : '') +
    (t === 3
      ? 'All three done. Go play!'
      : t
        ? `${3 - t} of 3 main tasks left.`
        : tops(cur).some((x) => x.t)
          ? 'Turn your main tasks into stars.'
          : 'Pick three things to turn into stars.');
  $('#dates').innerHTML =
    bigs()
      .filter((x) => !x.done && x.d >= now)
      .slice(0, 4)
      .map((x, i) => {
        const n = diff(real(), x.d);
        return `<div style="--n:${i}"><strong>${n ? n + (n === 1 ? ' day' : ' days') : 'Today'}</strong><span>${esc(x.t)}<br>${nice(x.d)}${x.ok ? '' : ', to confirm'}</span></div>`;
      })
      .join('') ||
    '<div style="--n:0"><strong>Your dates</strong><span>Goal steps with a date hang here</span></div>';
  sky();
}
function vToday() {
  const k = cur,
    d = day(k),
    T = tops(k),
    L = low(k),
    n = nowMin(),
    is = k === real(),
    B = blocks(k)
      .filter((b) => b.slot == null || T[b.slot].t)
      .sort((x, y) => x.s - y.s),
    e = d.energy ?? 70;
  return `<div class="sec"><div class="row"><button data-a="day" data-v="-1" aria-label="Previous day">‹</button><input id="pick" type="date" min="2027-01-01" max="2027-12-31" value="${k}" data-c="pick" aria-label="Choose a day" style="width:160px"><button data-a="day" data-v="1" aria-label="Next day">›</button>${k === today() ? '' : '<button data-a="day" data-v="0">Back to today</button>'}</div><div id="looks"><span class="sm">Accent</span>${[
    ['wine', '#6d1f2f', 'Burgundy'],
    ['navy', '#1f2d4d', 'Navy blue'],
    ['olive', '#565b30', 'Olive green'],
    ['black', '#2a221d', 'Black and grey'],
  ]
    .map(
      ([v, c, n]) =>
        `<button data-a="look" data-v="${v}" aria-label="${n}" title="${n}" aria-pressed="${look() === v}" style="background:${c}"></button>`,
    )
    .join('')}</div></div>
<div class="two"><div class="stack"><section class="p"><img class="peek" src="img/hourglass.webp" alt=""><div class="sec"><h2>Three main tasks</h2></div>${T.map((t, i) => (!t.t ? `<button class="slotrow" data-a="edtop" data-v="${i}"><i aria-hidden="true"></i>Add main task ${i + 1}</button>` : `<div class="task ${t.done ? 'done' : ''}">${tick(t.done, 'top', i, 'Done: ' + t.t)}<div class="grow"><strong>${esc(L ? t.s : t.t)}</strong><span class="dim sm">${esc(goal(t.g)?.t || 'My own')}, ${dur(L ? Math.max(10, Math.round(t.m / 20) * 5) : t.m)}</span></div>${t.done ? '' : `<button class="bare sm" data-a="swap" data-v="${i}">Swap</button><button class="bare sm" data-a="edtop" data-v="${i}">Edit</button>`}</div>`)).join('')}</section>
<section class="p" id="enr"><div class="sec"><h2>How much energy today?</h2><strong id="ev">${e}%</strong></div><input id="energy" type="range" min="0" max="100" step="5" value="${e}" data-c="energy" aria-label="Energy today"><p class="dim" id="em">${energyText(e)}</p></section>
${vWater(k)}<section class="p" id="habs"><img class="peek" src="img/plant.webp" alt=""><h2>Habits</h2><div style="margin-top:10px">${
    habits()
      .map(
        (h) =>
          `<div class="li" style="padding:2px 0">${tick(d.hab?.[h.id], 'hab', k + '|' + h.id, h.t)}<span>${esc(h.t)}</span></div>`,
      )
      .join('') || '<p class="dim">What do you want to do most days?</p>'
  }</div><form data-f="hab" class="row" style="margin-top:12px"><input name="t" class="grow" placeholder="Add a habit" aria-label="New habit" required maxlength="40" style="flex:1 1 150px"><button>Add</button></form></section>
<section class="p"><img class="peek" src="img/jar.webp" alt=""><h2>One moment with family</h2><p class="dim sm" style="margin:6px 0 12px">Drops into the memory jar.</p>${memForm()}${(d.mem || []).map((x) => `<p class="msg">${esc(x.t)} <span class="dim">${esc(x.w)}</span></p>`).join('')}</section>
${(() => {
  const l = cards().filter((c) => !c.won);
  if (!l.length) return '';
  const c = at(l, dayN(k));
  return `<section class="p"><h2 style="margin-bottom:14px">From your board</h2><div class="bod">${cpic(c)}<div><p style="font:400 23px/1.2 var(--hand)">${esc(c.t)}</p><button class="bare sm" style="padding-left:0" data-a="go" data-v="board">See the board</button></div></div></section>`;
})()}<section class="p"><img class="peek" src="img/room/machine_d.webp" alt="" style="width:88px;top:-46px"><h2>Bored?</h2><p style="margin:8px 0 12px">Today's curious topic is <b>${esc(ofDay(k).t)}</b>, from ${esc(ofDay(k).c.toLowerCase())}.</p><button class="main" data-a="topic" data-v="${ofDay(k).id}">Look into it</button></section></div>
<section class="p"><div class="sec"><h2>Your day</h2><div class="row">${is ? '<button data-a="late">Running late</button>' : ''}<button data-a="addb">Add</button></div></div><div id="tl">${
    B.map((b) => {
      const t = b.slot != null ? T[b.slot] : null,
        l = len(b, k),
        on = t ? t.done : d.td?.[b.id],
        nowOn = is && !b.off && n >= b.s && n < b.s + l;
      return `<div class="blk ${b.fix ? 'fix' : t ? 'tsk' : ''} ${nowOn ? 'now' : ''} ${b.off ? 'off' : ''} ${on ? 'done' : ''}"><time>${b.off ? 'Later' : clock(b.s)}</time><i></i><button class="b" style="min-height:${Math.min(104, 44 + l * 0.32)}px" data-a="edb" data-v="${esc(b.id)}">${esc(t ? (L ? t.s : t.t) : b.t)}<br><span class="dim sm">${l ? dur(l) : ''}${b.fix ? (l ? ', ' : '') + 'fixed' : ', flexible'}${b.off ? ', did not fit' : ''}</span></button>${l ? tick(on, t ? 'top' : 'td', t ? b.slot : b.id, 'Done: ' + (t ? t.t : b.t)) : '<span></span>'}</div>`;
    }).join('') ||
    '<button class="slotrow" data-a="addb"><i aria-hidden="true"></i>Plan the first part of your day</button>'
  }</div>
<div class="row" style="margin-top:8px">${B.length ? '<button class="bare sm" data-a="usual">Make this my usual day</button>' : ''}${d.tl ? '<button class="bare sm" data-a="reset">Reset this day</button>' : ''}</div></section></div>`;
}
const energyText = (e) =>
  e < 40
    ? 'Low day. Every task switches to its smallest version and flexible blocks shrink. Fixed blocks stay.'
    : e < 70
      ? 'Steady. Do the first task early, then coast.'
      : 'Good fuel. Start with the hardest thing.';
const memForm = () =>
  `<form data-f="mem" class="row"><input id="memt" class="grow" name="t" placeholder="Mom laughed at…" aria-label="A moment" maxlength="240" required style="flex:1 1 180px"><select id="memw" name="w" aria-label="With" style="width:auto"><option>with Mom</option><option>with Dad</option><option>with everyone</option></select><button class="main">Keep it</button></form>`;

/* the book */
const VIS = 1,
  yearAt = () => 2 + goals().length;
function spreads() {
  const G = goals(),
    W = monday(today()),
    wd = [0, 1, 2, 3, 4, 5, 6].map((i) => add(W, i)),
    rv = doc('week-' + W),
    done = wd.reduce((n, k) => n + (day(k).top || []).filter((t) => t.done).length, 0);
  const dl = (id, f, v, ph) =>
    `<textarea id="${id}" data-c="${f}" placeholder="${ph}" rows="4">${esc(v || '')}</textarea>`;
  return [
    ['', null],
    [
      `<img class="press" src="img/sprig.webp" alt="" style="right:-8px;top:-14px;rotate:38deg"><p class="hand">${esc(set().bookT || 'my 2027 vision')}</p><div class="coll">${G.slice(
        0,
        9,
      )
        .map(
          (g, i) =>
            `<button data-a="page" data-v="${i + 2}" aria-label="Open ${esc(g.t || 'goal')}">${pic(g, esc(g.t) || 'Your goal')}</button>`,
        )
        .join(
          '',
        )}${[...Array(Math.max(0, 9 - G.length))].map(() => `<button data-a="newgoal" aria-label="Add a goal">${slot('Add a goal')}</button>`).join('')}</div><p class="dim">Each picture is one goal. Tap an empty one to start.</p>`,
      `<div class="sec"><h2>${esc(set().bookH || 'What this year is for')}</h2><button class="sm" data-a="bookedit">Edit book</button></div><div style="margin-top:12px">${G.map((g, i) => `<button class="gl" data-a="page" data-v="${i + 2}"><span>${esc(g.t || 'Untitled goal')}</span><span class="dim sm" style="white-space:nowrap">${pct(g)}%, ${nice(g.by)}</span></button>`).join('') || '<p class="dim">Nothing here yet. Add the first thing you want from this year.</p>'}</div><button class="main" data-a="newgoal" style="margin-top:16px">Add a goal</button>`,
    ],
    ...G.map((g) => [
      `<textarea id="gt-${g.id}" class="ttl" rows="1" data-c="gf" data-g="${g.id}" data-k="t" aria-label="Goal" placeholder="Name this goal">${esc(g.t)}</textarea><div class="big">${pic(g, assets ? '' : 'Your image')}${addImg('goal-' + g.id, hasPic(g))}</div>
  <label class="dim sm" for="gw-${g.id}">Why it matters</label><textarea id="gw-${g.id}" data-c="gf" data-g="${g.id}" data-k="why" rows="2" placeholder="Because…">${esc(g.why)}</textarea><div class="row" style="margin:14px 0 10px"><label class="grow" for="gb-${g.id}">Finish by</label><input id="gb-${g.id}" type="date" value="${esc(g.by)}" data-c="gf" data-g="${g.id}" data-k="by"></div><div class="pr"><i style="width:${pct(g)}%"></i></div><p class="dim sm" style="margin-top:6px">${g.ms.filter((x) => x.done).length} of ${g.ms.length} steps done</p><button class="bare sm" data-a="delgoal" data-v="${g.id}">Remove goal</button>`,
      `<h2>One step, then the next</h2><div style="margin-top:12px">${g.ms.map((x) => `<div class="ms">${tick(x.done, 'ms', g.id + '|' + x.id, 'Done: ' + x.t)}<textarea id="ms-${g.id}-${x.id}" rows="1" data-c="mst" data-g="${g.id}" data-k="${x.id}" aria-label="Step" placeholder="A small step">${esc(x.t)}</textarea><input id="md-${g.id}-${x.id}" type="date" value="${esc(x.d)}" data-c="msd" data-g="${g.id}" data-k="${x.id}" aria-label="Date"><button class="bare x" data-a="delms" data-v="${g.id}|${x.id}" aria-label="Remove step">×</button></div>`).join('')}</div><button class="bare" data-a="addms" data-v="${g.id}">Add a step</button>
  <h3 style="margin:18px 0 4px">Small actions that feed your day</h3>${g.acts.map((x, i) => `<div class="ms"><textarea id="ac-${g.id}-${i}" rows="1" data-c="act" data-g="${g.id}" data-k="${i}" aria-label="Action" placeholder="Something you can do in a day">${esc(x.t)}</textarea><span class="dim sm" style="white-space:nowrap">${dur(x.m)}</span><button class="bare x" data-a="delact" data-v="${g.id}|${i}" aria-label="Remove action">×</button></div>`).join('')}<button class="bare" data-a="addact" data-v="${g.id}">Add an action</button>`,
    ]),
    [
      `<p class="hand">twelve months</p><div class="yr">${[...Array(12)]
        .map((_, i) => {
          const q = '2027-' + pad(i + 1);
          return `<div><b>${new Date(2027, i, 1).toLocaleDateString('en', { month: 'long' })}</b>${G.flatMap(
            (g) => g.ms,
          )
            .filter((x) => x.d.startsWith(q))
            .sort((x, y) => (x.d < y.d ? -1 : 1))
            .map(
              (x) =>
                `<p style="${x.done ? 'text-decoration:line-through' : x.big ? 'font-weight:600' : ''}">${+x.d.slice(8)} ${esc(x.t)}</p>`,
            )
            .join('')}</div>`;
        })
        .join('')}</div>`,
      `<h2>Dates to lock in</h2><p class="dim" style="margin:8px 0">Every step you add to a goal shows up here. Fill the star once it is booked or confirmed.</p>${bigs()
        .map(
          (x) =>
            `<div class="ms">${tick(x.ok, 'ok', x.g + '|' + x.id, 'Confirmed: ' + x.t)}<span class="grow">${esc(x.t)}</span><input id="kd-${x.g}-${x.id}" type="date" value="${esc(x.d)}" data-c="msd" data-g="${x.g}" data-k="${x.id}" aria-label="${esc(x.t)} date"></div>`,
        )
        .join('')}`,
    ],
    [
      `<img class="press" src="img/daisy.webp" alt="" style="right:18px;top:14px;width:84px"><p class="hand">sunday review</p><p class="dim">Week of ${nice(W < Y0 ? Y0 : W)}. ${done} main tasks done, ${wd.filter((k) => score(k)).length} days shown up.</p><label for="r1" style="display:block;margin-top:14px">What actually moved?</label>${dl('r1', 'rv1', rv.a, 'Write here')}<label for="r2" style="display:block;margin-top:14px">What got stuck, and why?</label>${dl('r2', 'rv2', rv.b, 'Write here')}<label for="r3" style="display:block;margin-top:14px">One change for next week</label>${dl('r3', 'rv3', rv.c, 'Write here')}`,
      `<img class="press" src="img/rose.webp" alt="" style="right:22px;top:18px;width:92px"><p class="hand">dear me,</p><p class="dim">on Friday 31 December 2027. What do you want to be able to say that night?</p><textarea id="letter" data-c="letter" rows="14" placeholder="This was the year I…">${esc(doc('letter').t || '')}</textarea>`,
    ],
  ];
}
/* the owner's name is written on the cover, so the same book works for everyone */
const cover = () => {
  const t = who() ? who() + "'s" : 'My';
  return `<div class="pg cover" data-a="flip" data-v="1" role="button" tabindex="0" aria-label="Open the vision book"><span class="own" style="--k:${Math.min(1, 11 / t.length).toFixed(2)}">${esc(t)}</span></div>`;
};
const one = () => innerWidth < 760,
  page = (h, x = '') =>
    h === null ? cover() : h === '' ? '<div class="pg none"></div>' : `<div class="pg ${x}">${h}</div>`;
function vBook() {
  const s = spreads();
  sp = Math.min(sp, s.length - 1);
  const [l, r] = s[sp],
    o = one();
  return `<div id="stage"><div class="book ${o ? 'one' : ''} ${sp === 0 ? 'shut' : ''}">${o ? page(sp === 0 ? null : s[sp][half]) : page(l) + page(r)}${sp === 0 || o ? '' : '<i class="rib"></i>'}</div></div><div id="bnav"><button data-a="flip" data-v="-1" aria-label="Previous page">‹</button><button data-a="page" data-v="0">Cover</button><button data-a="page" data-v="1">Vision</button><button data-a="${goals().length ? 'page' : 'newgoal'}" data-v="2">Goals</button><button data-a="page" data-v="${yearAt()}">Year</button><button data-a="page" data-v="${yearAt() + 1}">Review</button><button data-a="flip" data-v="1" aria-label="Next page">›</button><button class="main" data-a="bookedit">Edit book</button></div>`;
}
async function turn(to, th = 0) {
  const s = spreads(),
    o = one();
  if (!o) th = 0;
  if (flipping || to < 0 || to >= s.length) return;
  if (to === sp && (!o || th === half)) return;
  document.activeElement?.blur?.();
  if (calm.matches || !$('#stage .book')) {
    sp = to;
    half = th;
    $('#main').innerHTML = vBook();
    return;
  }
  flipping = true;
  const l = leafUp(to, th);
  await run(0, 1, 1150, l.set);
  l.end(true);
}
const step = (n) => {
  const t = tgt(n);
  if (t) turn(...t);
};

function vProgress() {
  const T = today(),
    ids = starIds(),
    days = Object.keys(D)
      .filter((k) => k.startsWith('day-') && score(k.slice(4)))
      .map((k) => k.slice(4));
  let st = 0,
    k = score(T) ? T : add(T, -1);
  while (score(k)) {
    st++;
    k = add(k, -1);
  }
  const fam = Object.keys(D).filter(
      (k) => k.startsWith('day-') && k >= 'day-2027' && D[k].mem?.length,
    ).length,
    W = [0, 1, 2, 3, 4, 5, 6].map((i) => add(wk, i)),
    E = [...Array(14)].map((_, i) => add(T, i - 13)).filter((k) => k >= Y0);
  return `<h1 style="font-size:38px;margin-bottom:22px">Your progress</h1><div class="fig"><div><strong>${ids.length}</strong><span class="dim">${ids.length === 1 ? 'star' : 'stars'} collected</span></div><div><strong>${days.length}</strong><span class="dim">${days.length === 1 ? 'day' : 'days'} shown up</span></div><div><strong>${st}</strong><span class="dim">${st === 1 ? 'day' : 'days'} in a row</span></div><div><strong>${fam}</strong><span class="dim">${fam === 1 ? 'day' : 'days'} with a memory kept</span></div></div>
<div class="stack"><div class="two"><section class="p"><div class="sec"><h2>Habits this week</h2><div class="row"><button data-a="wk" data-v="-7" aria-label="Previous week">‹</button><span class="sm">${nice(wk < Y0 ? Y0 : wk)} to ${nice(W[6])}</span><button data-a="wk" data-v="7" aria-label="Next week">›</button></div></div><div class="hab dim sm" style="border:0"><span></span>${W.map((k) => (k < Y0 ? '<span></span>' : `<span style="${k === T ? 'color:var(--ink);font-weight:800' : ''}">${'SMTWTFS'[dt(k).getDay()]}<br>${dt(k).getDate()}</span>`)).join('')}</div>${habits()
    .map(
      (h) =>
        `<div class="hab"><span>${esc(h.t)} <button class="bare x" data-a="delhab" data-v="${esc(h.id)}" style="min-height:30px;width:28px" aria-label="Remove ${esc(h.t)}">×</button></span>${W.map((k) => (k < Y0 ? '<span></span>' : tick(day(k).hab?.[h.id], 'hab', k + '|' + h.id, h.t + ', ' + nice(k)))).join('')}</div>`,
    )
    .join(
      '',
    )}<form data-f="hab" class="row" style="margin-top:12px"><input id="nhab" name="t" class="grow" placeholder="Add a habit" aria-label="New habit" required maxlength="40" style="flex:1 1 150px"><button>Add</button></form></section>
<section class="p"><h2>Goals</h2><div style="margin-top:12px">${
    goals()
      .map(
        (g) =>
          `<div class="gb"><span>${esc(g.t || 'Untitled goal')}</span><div class="pr"><i style="width:${pct(g)}%"></i></div><span class="sm">${pct(g)}%</span></div>`,
      )
      .join('') ||
    '<p class="dim" style="margin-bottom:12px">Goals you add in the vision book show their progress here.</p><button data-a="go" data-v="book">Open the vision book</button>'
  }</div></section></div>
<section class="p"><div class="sec"><h2>365 days</h2><span class="dim sm">Beige means you showed up, dark means a big day. Tap one to open it.</span></div><div class="ygrid">${[
    ...Array(12),
  ]
    .map(
      (_, i) =>
        `<div><span class="dim">${new Date(2027, i, 1).toLocaleDateString('en', { month: 'short' })}</span>${[
          ...Array(new Date(2027, i + 1, 0).getDate()),
        ]
          .map((_, j) => {
            const k = `2027-${pad(i + 1)}-${pad(j + 1)}`,
              c = score(k);
            return `<button class="${c > 4 ? 'l2' : c ? 'l1' : ''} ${k === T ? 't' : ''}" data-a="open" data-v="${k}" aria-label="${nice(k)}, ${c} done"></button>`;
          })
          .join('')}</div>`,
    )
    .join('')}</div></section>
<section class="p"><h2>Energy, last 14 days</h2>${E.some((k) => day(k).energy != null) ? `<div class="en" style="margin-top:14px">${E.map((k) => `<div><i style="height:${(day(k).energy ?? 0) * 0.95}px"></i>${dt(k).getDate()}</div>`).join('')}</div>` : '<p class="dim" style="margin-top:8px">Move the energy slider on Today and your pattern shows up here.</p>'}</section></div>`;
}
function vSkills() {
  const W = monday(today());
  return `<h1 style="font-size:38px">Skill trails</h1><p class="dim" style="margin:8px 0 22px;max-width:65ch">Each star is one step. Practise, collect it, and move along the trail.</p><form data-f="skill" class="row" style="max-width:520px;margin-bottom:30px"><input name="t" class="grow" placeholder="A skill you want to grow" aria-label="New skill" required maxlength="40" style="flex:1 1 200px"><button class="main">Add a skill</button></form><div class="sky">${
    skills()
      .map(({ id, t: name, i }) => {
        const steps = ['', '', '', '', ''],
          pts = TRAILS[i % TRAILS.length];
        const d = doc('skill-' + id),
          l = d.lvl || 0,
          S2 = d.steps || steps,
          log = d.log || [],
          wkN = log.filter((x) => x.d >= W).length,
          tot = log.reduce((n, x) => n + x.m, 0),
          P2 = (n) => pts[n].join(' ');
        const lines = [
          [0, 1],
          [1, 2],
          [2, 3],
          [3, 4],
        ];
        return `<section class="p"><div class="skh"><h2>${esc(name)}</h2><div class="skp">${pic(d, '')}${addImg('skill-' + id, hasPic(d))}</div></div><svg class="c" viewBox="0 0 300 140" role="img" aria-label="${esc(name)}: ${l} of 5 stars lit">${lines.map(([p, q]) => `<path d="M${P2(p)}L${P2(q)}" stroke="var(--ink)" stroke-width="${q < l ? 3.5 : 2}" stroke-linecap="round" ${q < l ? '' : 'stroke-dasharray="1 7"'}/>`).join('')}${pts.map((p, i) => (i < l ? `<path transform="translate(${p[0] - 15} ${p[1] - 15}) scale(1.25)" d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z" fill="var(--pop)" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>` : `<circle cx="${p[0]}" cy="${p[1]}" r="${i === l ? 10 : 7}" fill="${i === l ? 'var(--tan)' : 'var(--card)'}" stroke="var(--ink)" stroke-width="2.5"/>`)).join('')}</svg>
<p class="dim sm" style="margin:4px 0 10px">${wkN} ${wkN === 1 ? 'session' : 'sessions'} this week${tot ? ', ' + dur(tot) + ' in total' : ''}</p>${l < 5 ? `<label class="sm dim" for="sk-${id}">Next star</label><input id="sk-${id}" value="${esc(S2[l])}" placeholder="The next small step" data-c="skill" data-g="${id}" data-k="${l}">` : '<p>Trail complete. You did it!</p>'}<div class="row" style="margin-top:12px"><button data-a="log" data-v="${id}|15" class="sm">+15 min</button><button data-a="log" data-v="${id}|30" class="sm">+30 min</button>${l < 5 ? `<button class="main sm" data-a="lvl" data-v="${id}|1">Got it!</button>` : ''}${l ? `<button class="bare sm" data-a="lvl" data-v="${id}|-1">Undo star</button>` : ''}<button class="bare sm" data-a="delskill" data-v="${id}">Remove</button></div></section>`;
      })
      .join('') || '<p class="dim">No trails yet. Add a skill and its five stars appear.</p>'
  }</div>`;
}
const friends = () =>
  Object.keys(D)
    .filter((k) => k.startsWith('friend-') && !D[k].gone)
    .sort()
    .map((k) => ({ id: k, ...D[k] }));
const memories = () =>
  Object.keys(D)
    .filter((k) => k.startsWith('day-') && k >= 'day-2027')
    .sort()
    .flatMap((k) => (D[k].mem || []).map((x) => ({ ...x, d: k.slice(4) })));
function meets(k) {
  const w = monday(k),
    e = add(w, 6);
  return new Set(
    friends().flatMap((f) => [f.last, f.next].filter((x) => x && x >= w && x <= e).map((x) => f.id + x)),
  ).size;
}
function verdict(k) {
  if (k < today()) return 'That day has already passed.';
  const lim = set().lim || 3,
    e = bigs().find((x) => !x.done && x.d >= k && diff(k, x.d) <= 2),
    b = blocks(k).find((x) => x.id === 'fr'),
    n = meets(k);
  if (e)
    return `Say no this time. ${e.t} is ${diff(k, e.d) ? `${diff(k, e.d)} ${diff(k, e.d) === 1 ? 'day' : 'days'} later` : 'that day'}. Offer ${nice(add(e.d, 1), { weekday: 'long', day: 'numeric', month: 'long' })} instead.`;
  if (n >= lim) return `You already have ${n} of ${lim} meetups that week. Offer the week after.`;
  return `Yes, if you want to. ${b ? `${clock(b.s)} to ${clock(b.s + b.m)} is open` : 'Your day has room'}, and that week has ${lim - n} of ${lim} meetups left.`;
}
function vPeople() {
  const M = memories(),
    no = doc('nos').l || [],
    lim = set().lim || 3,
    F2 = friends(),
    pd = nice(add(today(), 7), { weekday: 'long' });
  return `<h1 style="font-size:38px;margin-bottom:22px">Your people</h1><div class="two"><div class="stack"><section class="p"><h2 style="margin-bottom:16px">Memory jar</h2><div class="jar"><img src="img/jar.webp" alt="Jar with ${M.length} memories">
<div><p class="dim" style="margin-bottom:12px">${M.length ? `${M.length} ${M.length === 1 ? 'moment' : 'moments'} kept.` : 'Empty for now. Tonight could be the first.'}</p>${memForm()}${M.length ? '<button data-a="pull" style="margin-top:10px">Pull one out</button>' : ''}${pulled ? `<p class="msg" style="font-size:19px">${esc(pulled.t)}<br><span class="dim sm">${esc(pulled.w)}, ${nice(pulled.d, long)}</span></p>` : ''}</div></div></section>
<section class="p"><img class="peek" src="img/camera.webp" alt="" style="top:-62px;right:8px;width:92px"><div class="sec"><h2>Friends</h2><label class="row sm" for="lim">Meetups a week <input id="lim" type="number" min="0" max="14" value="${lim}" data-c="lim" style="width:70px"></label></div><p class="dim">${meets(today())} of ${lim} this week.</p>${F2.map((f) => `<div class="li" style="flex-wrap:wrap"><div style="flex:1 1 130px"><h3>${esc(f.n)}</h3><span class="dim sm">${f.last ? 'Last met ' + nice(f.last) : 'Not met yet this year'}</span></div><input id="nx-${f.id}" type="date" value="${esc(f.next || '')}" data-c="next" data-g="${f.id}" aria-label="Next plan with ${esc(f.n)}" style="width:150px"><button class="sm" data-a="met" data-v="${f.id}">Met today</button><button class="bare x" data-a="delf" data-v="${f.id}" aria-label="Remove ${esc(f.n)}">×</button></div>`).join('')}<form data-f="friend" class="row" style="margin-top:14px"><input id="nfr" name="t" placeholder="Friend or group name" aria-label="Friend or group" required maxlength="60" style="flex:1 1 160px"><button>Add</button></form></section></div>
<div class="stack"><section class="p"><h2>Before you say yes</h2><div class="row" style="margin-top:12px"><label for="yes">They want to meet on</label><input id="yes" type="date" min="2027-01-01" value="${yes}" data-c="yes" style="width:160px"></div><p class="msg" id="verdict" style="font-size:18px">${esc(verdict(yes))}</p></section>
<section class="p"><img class="peek" src="img/envelope.webp?v=2" alt=""><h2>Kind ways to say no</h2>${SIDE.map(([t, x], i) => `<div class="li"><div class="grow"><span class="dim sm">${t}</span><br>${esc(x.replace('{day}', pd))}</div><button class="sm" data-a="copy" data-v="${i}">Copy</button></div>`).join('')}</section>
<section class="p"><h2>Not in 2027</h2><p class="dim" style="margin:6px 0 10px">Things you are done giving time to.</p>${no.map((x, i) => `<div class="li"><span class="grow">${esc(x)}</span><button class="bare x" data-a="delno" data-v="${i}" aria-label="Remove">×</button></div>`).join('')}<form data-f="no" class="row"><input id="nno" name="t" placeholder="I'm saying no to…" aria-label="Saying no to" required maxlength="100" style="flex:1 1 160px"><button>Add</button></form></section></div></div>`;
}
let topic = null,
  endAt = 0;
const wheel = () => {
  const P = (a, q) => [Math.cos(a) * q, Math.sin(a) * q].map((n) => n.toFixed(1)).join(' '),
    R = Math.PI / 180;
  return `<svg id="whl" viewBox="-345 -345 690 690" role="group" aria-label="All 100 topics">${[86, 130, 174, 218, 262].map((q) => `<circle class="ring" r="${q}"/>`).join('')}${TOPICS.map(
    (g, i) => {
      const c = i * 36 - 90,
        lo = c > 0 && c < 180,
        a = (c - 17) * R,
        b = (c + 17) * R,
        q = lo ? 318 : 306;
      return `<path id="wa${i}" fill="none" d="${lo ? `M${P(b, q)}A${q} ${q} 0 0 0 ${P(a, q)}` : `M${P(a, q)}A${q} ${q} 0 0 1 ${P(b, q)}`}"/><text font-size="${g.c.length > 16 ? 14.5 : 18}" text-anchor="middle"><textPath href="#wa${i}" startOffset="50%">${esc(g.c)}</textPath></text>${g.l
        .map((t, j) => {
          const an = (c + (j % 2 ? 8.5 : -8.5) + (j % 4 < 2 ? 1.5 : -1.5)) * R,
            q = 100 + Math.floor(j / 2) * 44 + (j % 2) * 13,
            x = Math.cos(an) * q,
            y = Math.sin(an) * q,
            dn = tdoc(t.id).done;
          return `<g class="cp" role="button" tabindex="0" data-a="topic" data-v="${t.id}" data-t="${esc(t.t)}" aria-label="${esc(t.t)}${dn ? ', explored' : ''}"><circle cx="${x}" cy="${y}" r="16" fill="transparent"/><image href="img/${dn ? 'seal.webp?v=2' : 'cap' + i + '.webp'}" x="${x - 12}" y="${y - 12}" width="24" height="24"/></g>`;
        })
        .join('')}`;
    },
  ).join('')}<text id="whn" text-anchor="middle" y="4">Pick any capsule</text></svg>`;
};
function vCurious() {
  const L = allT(),
    x = L.find((t) => t.id === topic) || ofDay(today()),
    d = tdoc(x.id),
    got = L.filter((t) => tdoc(t.id).done).length,
    q = encodeURIComponent(x.t),
    ci = TOPICS.findIndex((g) => g.c === x.c);
  topic = x.id;
  const chip = (t) =>
    `<button class="${tdoc(t.id).done ? 'got' : ''}" data-a="topic" data-v="${esc(t.id)}">${esc(t.t)}</button>`;
  return `<h1 style="font-size:44px">Bored? Turn the handle</h1><p style="margin:8px 0 20px;max-width:60ch">One capsule, one idea worth fifteen minutes. ${got ? `You have opened ${got} of ${L.length}.` : `${L.length} are waiting inside.`}</p>
<div id="cur"><div id="mac"><canvas aria-hidden="true"></canvas><img class="m" src="img/machine.webp" alt="" draggable="false"><button id="crank" class="${busy ? '' : 'idle'}" data-a="draw" aria-label="Turn the handle for a new topic"><img src="img/crank.webp" alt="" draggable="false"></button></div>
<div id="out"><div class="halves"><img src="img/bot${Math.max(0, ci)}.webp" alt=""><img class="tp" src="img/top.webp" alt=""></div><article id="slip"><span class="dim">${esc(x.c)}</span><h2>${esc(x.t)}</h2><div class="row"><a class="btn" target="_blank" rel="noopener" href="https://en.wikipedia.org/w/index.php?search=${q}">Wikipedia</a><a class="btn" target="_blank" rel="noopener" href="https://www.youtube.com/results?search_query=${q}">YouTube</a><button data-a="timer" id="clock">${endAt ? left() : 'Start 15 minutes'}</button></div><label for="tn1">One thing I learnt</label><textarea id="tn1" rows="2" data-c="tnote" data-g="${esc(x.id)}" data-k="n" placeholder="In my own words…">${esc(d.n || '')}</textarea><label for="tn2">What could be wrong with it, or where I can use it</label><textarea id="tn2" rows="1" data-c="tnote" data-g="${esc(x.id)}" data-k="u" placeholder="At work, in a conversation, with friends…">${esc(d.u || '')}</textarea><div class="row" style="margin-top:16px"><button class="main" data-a="explored" data-v="${esc(x.id)}">${d.done ? 'Explored. Undo' : 'I explored this'}</button>${d.own ? `<button class="bare sm" data-a="delt" data-v="${esc(x.id)}">Remove topic</button>` : ''}</div></article></div></div>
<h2 style="text-align:center;margin:64px 0 4px;font-size:34px">Everything in the machine</h2><p style="text-align:center">Explored ones are sealed in wax.</p>${wheel()}
<details class="all"><summary>Show them as a list, or add my own</summary><div class="chips">${TOPICS.map((g) => `<h3>${esc(g.c)}</h3>${g.l.map(chip).join('')}`).join('')}<h3>My own ideas</h3>${own().map(chip).join('')}</div><form data-f="topic" class="row" style="margin-top:14px"><input id="ntop" name="t" placeholder="Something I wonder about" aria-label="New topic" required maxlength="80" style="flex:1 1 170px"><button>Add</button></form></details><p class="sm dim" style="margin-top:18px;text-align:center">The 100 topics come from a post by @afflatusvision.</p>`;
}
/* the machine: real falling capsules */
let busy = false,
  balls = null,
  shake = 0;
const CI = [...Array(10)].map((_, i) => {
  const m = new Image();
  m.src = `img/cap${i}.webp`;
  return m;
});
function mach() {
  const c = $('#mac canvas');
  if (!c || c._on) return;
  c._on = 1;
  const x = c.getContext('2d'),
    R = 0.253,
    r = 0.0415,
    X0 = 0.3125,
    Y0 = 0.36,
    FL = 0.548;
  if (!balls)
    balls = [...Array(46)].map((_, i) => ({
      k: i % 10,
      x: X0 + (Math.random() - 0.5) * 0.26,
      y: 0.2 + Math.random() * 0.25,
      vx: 0,
      vy: 0,
      a: Math.random() * 6,
      w: 0,
    }));
  let last = 0,
    q = 0;
  let acc = 0;
  const phys = () => {
    for (const b of balls) {
      b.px = b.x;
      b.py = b.y;
      b.pa = b.a;
      if (shake > 0) {
        const dx = b.x - X0,
          dy = b.y - Y0;
        b.vx += -dy * 0.05 + (Math.random() - 0.5) * 0.011;
        b.vy += dx * 0.05 - Math.random() * 0.0085;
      }
      b.vy += 0.00062;
      b.vx *= 0.992;
      b.vy *= 0.992;
      b.x += b.vx;
      b.y += b.vy;
      b.a += b.w;
      b.w = b.w * 0.97 + b.vx * 0.9;
    }
    for (let n = 0; n < 5; n++) {
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j],
            dx = b.x - a.x,
            dy = b.y - a.y,
            d2 = dx * dx + dy * dy;
          if (d2 < 4 * r * r && d2 > 1e-9) {
            const d = Math.sqrt(d2),
              o = (2 * r - d) / 2 / d,
              vx = b.vx - a.vx,
              vy = b.vy - a.vy,
              vn = (vx * dx + vy * dy) / d2;
            a.x -= dx * o;
            a.y -= dy * o;
            b.x += dx * o;
            b.y += dy * o;
            if (vn < 0) {
              a.vx += dx * vn * 0.55;
              a.vy += dy * vn * 0.55;
              b.vx -= dx * vn * 0.55;
              b.vy -= dy * vn * 0.55;
            }
          }
        }
        const dx = a.x - X0,
          dy = a.y - Y0,
          d = Math.hypot(dx, dy);
        if (d > R - r) {
          const nx = dx / d,
            ny = dy / d,
            vn = a.vx * nx + a.vy * ny;
          a.x = X0 + nx * (R - r);
          a.y = Y0 + ny * (R - r);
          if (vn > 0) {
            a.vx -= 1.35 * vn * nx;
            a.vy -= 1.35 * vn * ny;
          }
        }
        if (a.y > FL - r) {
          a.y = FL - r;
          if (a.vy > 0) a.vy *= -0.25;
          a.vx *= 0.93;
        }
      }
    }
    if (shake > 0) shake--;
  };
  const draw = (t) => {
    if (!c.isConnected) return;
    requestAnimationFrame(draw);
    if (document.hidden) {
      last = 0;
      return;
    }
    acc += Math.min(50, t - (last || t));
    last = t;
    const e = balls.reduce((s, b) => s + Math.abs(b.vx) + Math.abs(b.vy), 0);
    if (shake <= 0 && e < 0.02 && ++q > 50 && c.dataset.ok) return;
    if (shake > 0 || e >= 0.02) q = 0;
    while (acc >= 16.667) {
      phys();
      acc -= 16.667;
    }
    const f = acc / 16.667;
    const D3 = Math.min(2, devicePixelRatio || 1),
      H = c.clientHeight;
    if (c.height !== Math.round(H * D3)) {
      c.height = Math.round(H * D3);
      c.width = Math.round(c.clientWidth * D3);
    }
    const S = c.height;
    x.clearRect(0, 0, c.width, S);
    for (const b of balls) {
      const m = CI[b.k];
      if (!m.naturalWidth) continue;
      x.save();
      x.translate(lerp(b.px ?? b.x, b.x, f) * S, lerp(b.py ?? b.y, b.y, f) * S);
      x.rotate(lerp(b.pa ?? b.a, b.a, f));
      x.drawImage(m, -r * S * 1.04, -r * S * 1.04, r * S * 2.08, r * S * 2.08);
      x.restore();
    }
    if (CI.every((m) => m.naturalWidth)) c.dataset.ok = 1;
  };
  if (calm.matches) for (let i = 0; i < 500; i++) phys();
  requestAnimationFrame(draw);
}
async function crankIt() {
  if (busy) return;
  const L = allT().filter((t) => t.id !== topic),
    fresh = L.filter((t) => !tdoc(t.id).done),
    from = fresh.length ? fresh : L,
    nx = from[Math.floor(Math.random() * from.length)],
    k = Math.max(
      0,
      TOPICS.findIndex((g) => g.c === nx.c),
    );
  if (calm.matches) {
    topic = nx.id;
    return render();
  }
  document.activeElement?.blur?.();
  busy = flipping = true;
  const M = $('#mac'),
    cr = $('#crank');
  cr.classList.remove('idle');
  M.classList.add('shake');
  shake = 54;
  anim(
    $('#out'),
    [
      { opacity: 1, transform: 'none' },
      { opacity: 0, transform: 'translateY(16px)' },
    ],
    350,
  );
  await anim(
    cr.firstChild,
    [
      { transform: 'rotate(0)' },
      { transform: 'rotate(190deg)', offset: 0.45 },
      { transform: 'rotate(170deg)', offset: 0.55 },
      { transform: 'rotate(360deg)' },
    ],
    1000,
  );
  M.classList.remove('shake');
  let b = balls.filter((b) => b.k === k).sort((a, b) => b.y - a.y)[0];
  if (b) {
    balls.splice(balls.indexOf(b), 1);
  }
  const e = document.createElement('img');
  e.className = 'drop';
  e.src = `img/cap${k}.webp`;
  e.alt = '';
  M.append(e);
  await anim(
    e,
    [
      { transform: 'translateY(-26%) scale(.5)', opacity: 0 },
      { transform: 'translateY(0) scale(.9)', opacity: 1, offset: 0.25 },
      { transform: 'translateY(72%) rotate(60deg)', offset: 0.5, easing: 'ease-out' },
      { transform: 'translate(16%,44%) rotate(100deg)', offset: 0.65, easing: 'ease-in' },
      { transform: 'translate(34%,78%) rotate(150deg)', offset: 0.8 },
      { transform: 'translate(64%,78%) rotate(200deg)' },
    ],
    900,
    { easing: 'ease-in' },
  );
  await anim(e, [{ rotate: '0deg' }, { rotate: '14deg' }, { rotate: '-14deg' }, { rotate: '0deg' }], 240);
  balls.push({ k, x: X(), y: 0.14, vx: 0, vy: 0, a: 0, w: 0 });
  topic = nx.id;
  busy = flipping = false;
  if (view !== 'curious') return;
  for (const e of document.querySelectorAll('#out,#crank img')) e.getAnimations().forEach((a) => a.cancel());
  $('.drop')?.remove();
  render();
  const s2 = $('#slip'),
    h = $('.halves');
  s2.animate(
    [
      { clipPath: 'inset(0 0 100% 0)', transform: 'translateY(-14px) rotate(-1.5deg)' },
      { clipPath: 'inset(0 0 0 0)', transform: 'none' },
    ],
    { duration: 760, easing: 'cubic-bezier(.3,.8,.3,1)' },
  );
  h.animate(
    [
      { transform: 'translate(-190px,120px) scale(.6)' },
      { transform: 'translate(-60px,-50px) scale(1.1)', offset: 0.6 },
      { transform: 'none' },
    ],
    { duration: 620, easing: 'ease-out' },
  );
  h.lastChild.animate(
    [
      { transform: 'none' },
      { transform: 'none', offset: 0.45 },
      { transform: 'translate(60px,-90px) rotate(150deg)', offset: 0.7 },
      { transform: 'translate(34px,-26px) rotate(38deg)' },
    ],
    { duration: 900, easing: 'ease-out' },
  );
  if (innerWidth < 760) s2.scrollIntoView({ block: 'center', behavior: 'smooth' });
}
const X = () => 0.3125 + (Math.random() - 0.5) * 0.1;
document.addEventListener('pointerover', (e) => {
  const g = e.target.closest?.('.cp');
  if (g) $('#whn').textContent = g.dataset.t;
});
document.addEventListener('focusin', (e) => {
  const g = e.target.closest?.('.cp');
  if (g) $('#whn').textContent = g.dataset.t;
});
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches?.('.cp')) {
    e.preventDefault();
    A.topic(e.target.dataset.v);
  }
});
const left = () => {
  const s = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
  return Math.floor(s / 60) + ':' + pad(s % 60) + ' left. Stop';
};
setInterval(() => {
  if (!endAt) return;
  if (Date.now() >= endAt) {
    endAt = 0;
    toast('15 minutes done. Write down one thing you learnt');
    const c = $('#clock');
    if (c) c.textContent = 'Start 15 minutes';
  } else {
    const c = $('#clock');
    if (c) c.textContent = left();
  }
}, 500);
/* vision board */
const cards = () =>
  [
    ...Object.keys(D)
      .filter((k) => k.startsWith('card-') && D[k].own)
      .sort()
      .map((k) => D[k]),
  ].filter((c) => !c.gone);
const cpic = (c) => pic(c);
function cutout(c) {
  return `<div class="cut ${c.won ? 'won' : ''}" id="cut-${esc(c.id)}"><div class="in"><button class="f" data-a="cflip" data-v="${esc(c.id)}" aria-label="${esc(c.t)}. Turn over">${cpic(c)}<span>${esc(c.t)}</span></button>${hasPic(c) ? '' : addImg('card-' + c.id, false)}<div class="k"><b>${esc(c.t)}</b><span>${c.d ? 'By ' + nice(c.d, { day: 'numeric', month: 'long', year: 'numeric' }) : 'No date yet'}</span><span><b>Why:</b> ${esc(c.w || 'Write this, it matters most')}</span><div class="row"><button data-a="cflip" data-v="${esc(c.id)}">Turn back</button><button data-a="cedit" data-v="${esc(c.id)}">Edit</button><button data-a="cwon" data-v="${esc(c.id)}">${c.won ? 'Not yet' : 'It happened'}</button><button data-a="cgoal" data-v="${esc(c.id)}">${goal(c.g) ? 'Open goal' : 'Make it a goal'}</button></div></div></div></div>`;
}
const put = (id, p, html, cls = '') =>
  `<div class="it ${cls}" data-it="${esc(id)}" style="left:${p.x}cqw;top:${p.y}cqw;width:${p.w}cqw;rotate:${p.r || 0}deg;z-index:${p.z || 1}">${html}</div>`;
let arr = false,
  drag = null,
  sel = null,
  mute = false;
function vItems(C2, me) {
  const P = doc('board').pos || {},
    out = [];
  AREAS.forEach(([id, name, q], i) => {
    const cx = 2.5 + (i % 3) * 32.6,
      y = 1 + Math.floor(i / 3) * 31.5,
      l = C2.filter((c) => c.a === id),
      n = l.length,
      mid = id === 'me';
    out.push(
      put(
        'L-' + id,
        P['L-' + id] || { x: cx, y, w: 28 },
        `<h3>${name}<button data-a="cadd" data-v="${id}" aria-label="Add to ${name}">+</button></h3>${n || mid ? '' : `<button class="blank" data-a="cadd" data-v="${id}">${slot()}<span>${q}</span></button>`}`,
      ),
    );
    if (mid) out.push(put('me', P.me || { x: cx, y: y + 5.5, w: 15.5, r: -2, z: 2 }, me));
    l.forEach((c, j) => {
      const t = (hash(c.id) % 50) / 10 - 2.5,
        d = mid
          ? { x: cx + 17 + (j % 2) * 2, y: y + 5.5 + j * 12, w: 12.5 }
          : n === 1
            ? { x: cx + 1.5, y: y + 5.5, w: 23 }
            : n === 2
              ? { x: cx + j * 14.8, y: y + 5.5 + j * 1.5, w: 13.8 }
              : { x: cx + (j % 3) * 10, y: y + 5.5 + Math.floor(j / 3) * 13, w: 9.4 };
      out.push(put('c:' + c.id, P['c:' + c.id] || { ...d, r: t, z: 2 }, cutout(c)));
    });
  });
  return out.join('');
}
function strings() {
  const L = $('#board .lay'),
    m = L?.querySelector('[data-it="me"]');
  if (!m) return;
  const at = (e) => {
      const h = drag?.go && drag.el === e;
      return [e.offsetLeft + e.offsetWidth / 2 + (h ? drag.x : 0), e.offsetTop - 3 + (h ? drag.y : 0)];
    },
    [a, b] = at(m);
  let v = L.querySelector('.str');
  if (!v) {
    L.insertAdjacentHTML('afterbegin', '<svg class="str" aria-hidden="true"></svg>');
    v = L.firstChild;
  }
  const C = [...L.querySelectorAll('[data-it^="c:"]')];
  while (v.children.length < C.length)
    v.append(document.createElementNS('http://www.w3.org/2000/svg', 'path'));
  while (v.children.length > C.length) v.lastChild.remove();
  const q = C.map(at);
  q.forEach(([x, y], i) => {
    const g = Math.hypot(x - a, y - b) * 0.09 + 8,
      d = `M${a} ${b}Q${(a + x) / 2} ${(b + y) / 2 + g} ${x} ${y}`,
      p = v.children[i];
    if (p.getAttribute('d') !== d) p.setAttribute('d', d);
  });
}
function fit() {
  const L = $('#board .lay');
  if (L)
    L.style.height =
      Math.max(...[...L.querySelectorAll('.it')].map((e) => e.offsetTop + e.offsetHeight)) + 44 + 'px';
  strings();
}
const readIt = (e) => ({
    x: parseFloat(e.style.left),
    y: parseFloat(e.style.top),
    w: parseFloat(e.style.width),
    r: parseFloat(e.style.rotate) || 0,
    z: +e.style.zIndex || 1,
  }),
  itEl = (id) => id && document.querySelector(`.it[data-it="${CSS.escape(id)}"]`);
function saveIt(e) {
  const id = e.dataset.it,
    p = readIt(e);
  for (const k of ['x', 'y', 'w']) p[k] = Math.round(p[k] * 100) / 100;
  if (view === 'board') {
    upd('board', { pos: { ...(doc('board').pos || {}), [id]: p } });
    fit();
  } else stSet(stGet().map((x) => (x.id === id ? { ...x, ...p } : x)));
}
function pick(id) {
  itEl(sel)?.classList.remove('sel');
  const e = itEl(id);
  sel = e ? id : null;
  $('#tool').hidden = !e;
  if (e) {
    e.classList.add('sel');
    $('#tdel').hidden = view === 'board' && !id.startsWith('c:');
  }
}
const topZ = (e) =>
  Math.max(1, ...[...e.parentNode.querySelectorAll('.it')].map((x) => +x.style.zIndex || 1)) + 1;
document.addEventListener('pointerdown', (e) => {
  const el = e.target.closest('.it');
  mute = false;
  if (!el) {
    if (!e.target.closest('#tool')) pick(null);
    return;
  }
  if (e.button || flipping) return;
  const bd = view === 'board';
  if (bd && ((e.pointerType !== 'mouse' && !arr) || el.querySelector('.turned'))) return;
  if (!arr && e.target.closest('.k,h3 button,.blank button')) return;
  drag = {
    el,
    L: el.parentNode,
    sx: e.clientX,
    sy: e.clientY,
    l: el.offsetLeft,
    t: el.offsetTop,
    on: false,
    pid: e.pointerId,
  };
});
document.addEventListener('pointermove', (e) => {
  const g = drag;
  if (!g || e.pointerId !== g.pid) return;
  const dx = e.clientX - g.sx,
    dy = e.clientY - g.sy;
  if (!g.on) {
    if (Math.hypot(dx, dy) < 6) return;
    g.on = true;
    g.el.setPointerCapture(g.pid);
    g.el.classList.add('held');
    if (view === 'journal') {
      $('.book.j').classList.add('moving');
      g.L.parentNode.classList.add('src');
    }
  }
  const W = g.L.clientWidth;
  g.tx = dx;
  g.ty = dy;
  if (view === 'board') {
    g.tx = Math.max(-g.l, Math.min(W - g.el.offsetWidth - g.l, dx));
    g.ty = Math.max(-g.t, dy);
  }
  g.cy = e.clientY;
  if (!g.go) {
    g.go = 1;
    g.x = g.y = g.s = 0;
    g.L.classList.add('mv');
    let last = 0;
    const f = (t) => {
      if (drag !== g) return;
      const k = Math.min(0.05, (t - (last || t)) / 1000),
        q = 1 - Math.exp(-k * 24),
        ox = g.x;
      last = t;
      g.x += (g.tx - g.x) * q;
      g.y += (g.ty - g.y) * q;
      const v = k ? (g.x - ox) / k : 0;
      g.s += (clamp(v / 110, -11, 11) - g.s) * (1 - Math.exp(-k * 9));
      g.el.style.translate = `${g.x}px ${g.y}px`;
      g.el.style.transform = `rotate(${g.s.toFixed(2)}deg)`;
      if (view === 'board') {
        strings();
        if (g.cy > innerHeight - 60) {
          const o = scrollY;
          scrollBy(0, k * 620);
          g.sy -= scrollY - o;
          g.ty += scrollY - o;
        }
      }
      requestAnimationFrame(f);
    };
    requestAnimationFrame(f);
  }
});
const drop = (e) => {
  const g = drag;
  if (!g || e.pointerId !== g.pid) return;
  drag = null;
  const el = g.el,
    id = el.dataset.it;
  if (!g.on) {
    if (view === 'journal' || arr) {
      mute = arr;
      pick(id);
    }
    return;
  }
  mute = true;
  setTimeout(() => (mute = false), 60);
  const sx = g.x - g.tx,
    sy = g.y - g.ty,
    sr = g.s,
    LW = g.L.clientWidth;
  g.L.classList.remove('mv');
  el.style.translate = el.style.transform = '';
  el.style.left = ((g.l + g.tx) / LW) * 100 + 'cqw';
  el.style.top = ((g.t + g.ty) / LW) * 100 + 'cqw';
  const settle = (n) => {
    if (n && !calm.matches)
      n.animate(
        [
          { translate: `${sx}px ${sy}px`, transform: `rotate(${sr}deg)`, scale: 1.05 },
          { translate: '0 0', transform: 'none', scale: 1 },
        ],
        { duration: 800, easing: SPR },
      );
  };
  el.classList.remove('held');
  el.style.zIndex = topZ(el);
  if (view === 'journal') {
    const b = el.getBoundingClientRect(),
      cx = b.left + b.width / 2,
      cy = b.top + b.height / 2,
      Ls = [...document.querySelectorAll('.j>.pg>.lay')],
      n = Ls.findIndex((L) => {
        const q = L.getBoundingClientRect();
        return cx >= q.left && cx <= q.right && cy >= q.top && cy <= q.bottom;
      }),
      pg = n < 0 ? +g.L.dataset.pg : n,
      q = Ls[pg].getBoundingClientRect(),
      p = readIt(el);
    if (n < 0) {
      p.x = Math.max(0, Math.min(100 - p.w, p.x));
      p.y = Math.max(0, Math.min((q.height / q.width) * 100 - 10, p.y));
    } else {
      p.x = ((cx - q.left - el.offsetWidth / 2) / q.width) * 100;
      p.y = ((cy - q.top - el.offsetHeight / 2) / q.width) * 100;
    }
    stSet(stGet().map((x) => (x.id === id ? { ...x, ...p, pg } : x)));
    render();
    pick(id);
    settle(itEl(id));
  } else {
    saveIt(el);
    pick(id);
    settle(el);
  }
};
document.addEventListener('pointerup', drop);
document.addEventListener('pointercancel', (e) => {
  if (drag && e.pointerId === drag.pid) {
    drag = null;
    render();
  }
});
document.addEventListener(
  'click',
  (e) => {
    if (mute && !e.target.closest('#tool')) {
      mute = false;
      e.preventDefault();
      e.stopPropagation();
    }
  },
  true,
);
document.addEventListener('dragstart', (e) => {
  if (e.target.closest?.('.it')) e.preventDefault();
});
new ResizeObserver(() => fit()).observe($('#main'));
function vBoard() {
  const B = doc('board'),
    C2 = cards(),
    won = C2.filter((c) => c.won).length,
    me = /^[\w-]{8,}$/.test(B.me || '');
  const Q = [
    ['q1', 'If all of this came true, what would an ordinary Tuesday look like?'],
    ['q2', 'Which one would you still want if nobody could ever know about it?'],
    ['q3', 'What would these let you stop worrying about?'],
  ];
  return `<div class="sec"><div><h1 style="font-size:38px">Vision board</h1><p style="margin-top:6px">${C2.length ? C2.length + (C2.length === 1 ? ' picture. ' : ' pictures. ') : 'Empty and ready. Add your first picture. '}${!C2.length ? '' : won ? won + ' already happened.' : matchMedia('(pointer:coarse)').matches ? 'Tap one to read the back. Press Arrange to move them anywhere.' : 'Drag them anywhere. Click one to read the back.'}</p></div><div class="row"><button class="main" data-a="cadd">Add a picture</button><button data-a="arr" aria-pressed="${arr}">${arr ? 'Done arranging' : 'Arrange'}</button><button data-a="full">Full screen</button>${B.pos && Object.keys(B.pos).length ? '<button class="bare" data-a="tidy">Tidy up</button>' : ''}</div></div>
<div id="board" class="${arr ? 'arr' : ''}"><p class="hand">this is my 2027</p>${B.line ? `<p class="ln">${esc(B.line)}</p>` : ''}<div class="lay">${vItems(C2, `<label id="me">${me ? `<img class="pic" src="${blob(B.me)}" alt="You">` : `<span class="ph"><svg viewBox="-60 -60 120 120" aria-hidden="true"><circle r="50" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><circle cx="-17" cy="-8" r="5" fill="var(--ink)"/><circle cx="17" cy="-8" r="5" fill="var(--ink)"/><path d="M-19 12q19 20 38 0" fill="none" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round"/></svg><b>${assets ? 'Add a happy photo of you' : 'Your photo goes here'}</b></span>`}${assets ? '<input type="file" id="mephoto" accept="image/png,image/jpeg,image/webp" data-c="mephoto" class="sr">' : ''}</label>`)}</div></div>
<div class="two" style="margin-top:28px"><section class="p"><h2>The why underneath</h2><p class="dim" style="margin:6px 0 4px">Three questions before you add more pictures.</p>${Q.map(([k, q]) => `<label for="bd-${k}" style="display:block;margin-top:14px"><b>${q}</b></label><textarea id="bd-${k}" rows="2" data-c="bd" data-k="${k}">${esc(B[k] || '')}</textarea>`).join('')}</section>
<section class="p" style="background:var(--tint)"><h2>What ties it all together?</h2><label for="bd-line" style="display:block;margin:10px 0 6px">One sentence. It appears at the top of your board.</label><textarea id="bd-line" rows="2" data-c="bd" data-k="line" maxlength="160" placeholder="The year I…">${esc(B.line || '')}</textarea><h3 style="margin:22px 0 8px">Make each picture count</h3><ol style="margin:0;padding-left:20px"><li>Write the wish before you look for a picture.</li><li>Be exact. Not "travel more", but the place, the month and who is with you.</li><li>Choose a picture as close to your real life as you can.</li><li>Write the why on the back.</li><li>Look at it every day. One picture also shows on Today.</li></ol></section></div>`;
}
/* journal */
let jtab = 'today',
  jd = today(),
  jm = null;
const JT = [
  ['today', 'Today'],
  ['sleep', 'Sleep'],
  ['books', 'Books'],
  ['save', 'Saving for'],
  ['year', 'My year'],
];
const little = () => set().little || [],
  moods = ['Low', 'Meh', 'Okay', 'Good', 'Great'];
const face = (i) =>
  `<svg viewBox="-22 -22 44 44" aria-hidden="true"><circle r="19" fill="var(--tint)" stroke="var(--ink)" stroke-width="1.6"/><g stroke="var(--ink)" stroke-width="2.4" stroke-linecap="round" fill="none"><path d="M-7-5v.1M7-5v.1M-8 ${[9, 8, 7, 5, 4][i]}q8 ${[-7, -3, 0, 6, 11][i]} 16 0"/></g></svg>`;
const SLOT = [
  [100, 46],
  [64, 64],
  [137, 64],
  [84, 84],
  [118, 86],
  [44, 92],
  [156, 92],
  [100, 112],
  [66, 114],
  [134, 114],
];
const FL = ['rose', 'daisy', 'tulip'];
const bouquet = (n, bow) => {
  const k = Math.min(n, 10);
  return `<div class="bq" role="img" aria-label="Bouquet with ${n} flowers">${k ? '<img class="sp" src="img/sprig.webp" alt="" style="left:-4%;top:6%;rotate:-34deg"><img class="sp" src="img/sprig.webp" alt="" style="right:-6%;top:4%;rotate:30deg">' : ''}${SLOT.slice(
    0,
    k,
  )
    .map(
      ([x, y], i) =>
        `<img class="fl" src="img/${FL[i % 3]}.webp" alt="" style="left:${x / 2}%;top:${y / 2.36 + 3}%;rotate:${((i * 47) % 40) - 20}deg;z-index:${i + 2}">`,
    )
    .join(
      '',
    )}<img class="cn" src="img/cone.webp" alt="">${bow ? '<img class="bw" src="img/bow.webp" alt="">' : ''}</div>`;
};
const flowersIn = (q) =>
  Object.keys(D)
    .filter((k) => k.startsWith('day-' + q))
    .reduce((n, k) => n + Object.values(D[k].lt || {}).filter(Boolean).length, 0);
const jdays = (q) =>
  Object.keys(D)
    .filter(
      (k) =>
        k.startsWith('day-' + (q || '')) &&
        k >= 'day-2027' &&
        (D[k].st?.length || D[k].j || D[k].good || D[k].mood != null),
    )
    .sort()
    .reverse()
    .map((k) => k.slice(4));
const rupee = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
const entry = (k) => {
  const d = day(k);
  return `<div class="ent"><div class="sec" style="margin:0"><b>${nice(k, { weekday: 'long', day: 'numeric', month: 'long' })}${d.mood != null ? ', ' + moods[d.mood].toLowerCase() : ''}</b><button class="bare sm" data-a="jopen" data-v="${k}">Open</button></div>${d.j ? `<p>${esc(d.j)}</p>` : ''}${d.good ? `<p class="dim">Good bit: ${esc(d.good)}</p>` : ''}${
    (d.st || []).some((x) => x.k === 'photo')
      ? `<div class="thumbs">${d.st
          .filter((x) => x.k === 'photo' && /^[\w-]{8,}$/.test(x.p || ''))
          .slice(0, 4)
          .map((x) => `<img src="${blob(x.p)}" alt="">`)
          .join('')}</div>`
      : ''
  }</div>`;
};
const envH = (k, c = '') =>
  `<div class="env ${c}"><i class="bk"></i><i class="pk"></i><i class="fr"></i><i class="fp"></i><img class="sl" src="img/seal.webp?v=2" alt=""><b>${nice(k, { weekday: 'long', day: 'numeric', month: 'long' })}</b></div>`;
function jp(t) {
  const [a, b] = jp0(t);
  if (t !== 'today') return [a, b];
  const nav = `<div class="row" style="justify-content:flex-end"><button data-a="jday" data-v="-1" aria-label="Day before">‹</button><button data-a="jday" data-v="1" aria-label="Day after" ${jd >= today() ? 'disabled style="opacity:.35"' : ''}>›</button></div>`;
  return day(jd).sealed
    ? [
        `${nav}<button class="env" data-a="unseal" aria-label="Open the letter from ${nice(jd, long)}" style="margin-top:54px">${envH(jd).replace(/^<div class="env ">|<\/div>$/g, '')}</button><p style="text-align:center" class="dim">Sealed. Tap the letter to read it again.</p>`,
        b,
      ]
    : [a + '<button class="main" data-a="seal" style="margin-top:6px">Fold and seal this letter</button>', b];
}
function rope() {
  const l = jdays().slice(0, 9);
  if (!l.includes(jd)) l.unshift(jd);
  return l
    .sort()
    .slice(-9)
    .map(
      (k, i) =>
        `<button class="peg" style="--n:${i}" data-a="jopen" data-v="${k}" aria-current="${k === jd && jtab === 'today'}" aria-label="Letter from ${nice(k, long)}"><b>${nice(k)}</b>${day(k).sealed ? '<img src="img/seal.webp?v=2" alt="">' : ''}</button>`,
    )
    .join('');
}
function jp0(t) {
  const d = day(jd),
    L = little(),
    n = L.filter((x) => d.lt?.[x.id]).length;
  if (t === 'today')
    return [
      `<div class="sec"><p class="hand">dear me,</p><div class="row"><button data-a="jday" data-v="-1" aria-label="Day before">‹</button><span>${nice(jd, { weekday: 'short', day: 'numeric', month: 'short' })}</span><button data-a="jday" data-v="1" aria-label="Day after" ${jd >= today() ? 'disabled style="opacity:.35"' : ''}>›</button></div></div><div class="moods">${moods.map((m, i) => `<button data-a="mood" data-v="${i}" aria-pressed="${d.mood === i}">${face(i)}${m}</button>`).join('')}</div><textarea id="jw" class="lined" rows="10" style="margin-top:16px" data-c="jf" data-k="j" aria-label="Journal" placeholder="Today I…">${esc(d.j || '')}</textarea><div class="torn"><label for="jg"><b>One good bit</b></label><textarea id="jg" rows="1" data-c="jf" data-k="good" placeholder="Small counts">${esc(d.good || '')}</textarea><label for="jl"><b>One thing to put down</b></label><textarea id="jl" rows="1" data-c="jf" data-k="let" placeholder="Not carrying this to bed">${esc(d.let || '')}</textarea></div>`,
      `<div class="sec"><p class="hand">little things for me</p><button class="bare sm" data-a="words">${L.length ? 'Change the words' : 'Add little things'}</button></div>${bouquet(n, L.length && n >= L.length)}<p style="text-align:center;margin:4px 0 16px" class="dim">${!L.length ? 'Name up to six little things. Each one you do drops a flower in.' : n === L.length ? 'A full bouquet. You looked after yourself today.' : n ? `${n} of ${L.length} flowers in.` : 'Do one little thing and a flower drops in.'}</p><div class="little">${L.map((x) => `<button data-a="lt" data-v="${esc(x.id)}" aria-pressed="${!!d.lt?.[x.id]}">${esc(x.t)}</button>`).join('')}</div>`,
    ];
  if (t === 'sleep') {
    const W = [...Array(7)].map((_, i) => add(jd, i - 6)).filter((k) => k >= Y0),
      v = W.map((k) => day(k).sl),
      has = v.filter((x) => x != null),
      X = (i) => 30 + i * 45,
      Y = (h) => 150 - Math.min(12, h) * 11,
      pts = v.map((x, i) => (x == null ? null : [X(i), Y(x)])).filter(Boolean),
      cur2 = d.sl ?? 7,
      best = W.filter((k) => day(k).sl != null);
    return [
      `<p class="hand">while I was sleeping</p><p class="dim">How long did you sleep before ${jd === today() ? 'today' : nice(jd)}?</p><div class="row" style="margin:18px 0;gap:16px"><button data-a="sl" data-v="-0.5" aria-label="Half an hour less">−</button><strong style="font:600 44px/1 var(--disp)">${cur2} h</strong><button data-a="sl" data-v="0.5" aria-label="Half an hour more">+</button>${d.sl == null ? '<button class="main" data-a="sl" data-v="0">Save</button>' : ''}</div><div class="torn">${has.length ? `<svg viewBox="0 0 330 190" style="width:100%;display:block" role="img" aria-label="Sleep over seven days"><path d="M20 ${Y(7)}H315" stroke="#cfc4b2" stroke-dasharray="2 6"/><text x="315" y="${Y(7) - 6}" text-anchor="end" font-size="13" fill="#cfc4b2">7 h, your goal</text><path d="M${pts.map((p) => p.join(' ')).join('L')}" fill="none" stroke="#e2d3b9" stroke-width="1.5"/>${v.map((x, i) => `<text x="${X(i)}" y="180" text-anchor="middle" font-size="14" fill="#f4ecdf">${'SMTWTFS'[dt(W[i]).getDay()]}</text>${x == null ? '' : `<circle cx="${X(i)}" cy="${Y(x)}" r="15" fill="#f4ecdf" opacity=".13"/><circle cx="${X(i)}" cy="${Y(x)}" r="${5 + x * 0.7}" fill="#f1e4cb"/><circle cx="${X(i) - 2}" cy="${Y(x) - 2}" r="2" fill="#cdbb9b"/><circle cx="${X(i) + 3}" cy="${Y(x) + 2}" r="1.5" fill="#cdbb9b"/><text x="${X(i)}" y="${Y(x) + 30}" text-anchor="middle" font-size="13" fill="#f4ecdf">${x}</text>`}`).join('')}</svg>` : '<p>Your week draws itself here once you save a night.</p>'}</div>`,
      `<h2>This week</h2><p style="font:400 27px/1.3 var(--hand);margin:16px 0">${has.length ? `about ${Math.round((has.reduce((a, b) => a + b, 0) / has.length) * 10) / 10} hours a night` : 'nothing written yet'}</p>${best.map((k) => `<div class="li"><span class="grow">${nice(k, { weekday: 'long', day: 'numeric', month: 'short' })}</span><span>${day(k).sl} h</span>${day(k).mood != null ? `<span class="dim">${moods[day(k).mood]}</span>` : ''}</div>`).join('')}<p class="dim" style="margin-top:14px">Mood sits next to sleep, so you can see for yourself if they move together.</p>`,
    ];
  }
  if (t === 'books') {
    const R = Object.keys(D)
        .filter((k) => k.startsWith('read-') && !D[k].gone)
        .sort()
        .map((k) => ({ id: k, ...D[k] })),
      done = R.filter((x) => x.done);
    return [
      `<p class="hand">reading</p>${
        R.filter((x) => !x.done)
          .map(
            (x) =>
              `<div class="li"><span class="grow" style="font:400 23px/1.2 var(--hand)">${esc(x.t)}</span><button class="sm" data-a="rdone" data-v="${x.id}">Finished</button><button class="bare x" data-a="rdel" data-v="${x.id}" aria-label="Remove ${esc(x.t)}">×</button></div>`,
          )
          .join('') || '<p class="dim" style="margin:12px 0">Which book is on your bedside table?</p>'
      }<form data-f="read" class="row" style="margin-top:16px"><input id="nread" name="t" placeholder="Book title" aria-label="Book title" maxlength="80" required style="flex:1 1 170px"><button>Add</button></form>`,
      `<p class="hand">my shelf</p><p class="dim" style="margin-bottom:14px">${done.length ? done.length + (done.length === 1 ? ' book' : ' books') + ' finished.' : 'Finish one and it stands here.'}</p><div class="shelf">${done
        .map((x, i) => {
          const h = hash(x.id);
          return `<div title="${esc(x.t)}" style="height:${150 + (h % 50)}px;background:${['var(--pop)', 'var(--brown)', 'var(--ink)', '#565b30'][i % 4]}">${esc(x.t)}</div>`;
        })
        .join(
          '',
        )}</div>${done.length ? `<button class="bare sm" data-a="rundo" data-v="${done[done.length - 1].id}">Put the last one back</button>` : ''}`,
    ];
  }
  if (t === 'save') {
    const f = doc('fund'),
      lg = f.log || [],
      tot = lg.reduce((a, x) => a + x.a, 0),
      g = f.goal || 0,
      p = g ? Math.max(0, Math.min(1, tot / g)) : 0;
    return [
      `<p class="hand">saving for</p><textarea id="fdt" class="ttl" rows="1" data-c="fund" data-k="t" aria-label="Saving for" placeholder="My first trip of 2027">${esc(f.t || '')}</textarea><div class="big">${hasPic(f) ? ['grayscale(1) opacity(.35)', 'none'].map((q, i) => `<span style="position:absolute;inset:0;${i ? `clip-path:inset(${100 - p * 100}% 0 0 0);transition:clip-path 1s` : ''}"><img class="pic" src="${blob(f.pic)}" alt="" style="filter:${q}"></span>`).join('') : slot(assets ? '' : 'Your image')}${addImg('fund', hasPic(f))}</div><p style="font:600 24px var(--disp)">${rupee(tot)}${g ? ' of ' + rupee(g) : ''}</p><p class="dim">${g ? (p >= 1 ? 'You did it. Go book it.' : 'The picture fills with colour as you save.') : 'Set an amount and the picture starts to fill.'}</p><label class="row" for="fdg" style="margin-top:14px">I need <input id="fdg" type="number" min="0" step="100" value="${g || ''}" data-c="fgoal" style="width:140px"></label>`,
      `<h2>In and out</h2><form data-f="fund" class="row" style="margin:14px 0"><input id="fda" name="a" type="number" min="1" step="1" placeholder="Amount" aria-label="Amount" required style="flex:1 1 90px"><input id="fdw" name="t" placeholder="From or for what" aria-label="From or for what" required maxlength="60" style="flex:2 1 140px"><button name="k" value="in" class="main">Saved it</button><button name="k" value="out">Spent it</button></form>${
        lg
          .slice(-12)
          .reverse()
          .map(
            (x, i) =>
              `<div class="li"><span class="dim sm">${nice(x.d)}</span><span class="grow">${esc(x.w)}</span><span>${x.a < 0 ? '−' : '+'}${rupee(Math.abs(x.a))}</span><button class="bare x" data-a="fdel" data-v="${lg.length - 1 - i}" aria-label="Remove">×</button></div>`,
          )
          .join('') || '<p class="dim">Nothing yet.</p>'
      }`,
    ];
  }
  const q = jm || today().slice(0, 7),
    E = jdays(q);
  return [
    `<p class="hand">my 2027</p><p class="dim" style="margin-bottom:12px">Every little thing you did for yourself is a flower in that month. Tap a month to read it.</p><div class="mon">${[
      ...Array(12),
    ]
      .map((_, i) => {
        const k = '2027-' + pad(i + 1),
          c = flowersIn(k);
        return `<button data-a="jmon" data-v="${k}" aria-pressed="${k === q}">${bouquet(c ? Math.max(1, Math.ceil(c / 12)) : 0, c >= 100)}<b>${new Date(2027, i, 1).toLocaleDateString('en', { month: 'long' })}</b><span class="dim sm">${c} ${c === 1 ? 'flower' : 'flowers'}</span></button>`;
      })
      .join('')}</div>`,
    `<h2>${new Date(+q.slice(0, 4), +q.slice(5) - 1, 1).toLocaleDateString('en', { month: 'long', year: 'numeric' })}</h2><input id="jq" type="search" data-c="jq" placeholder="Search all my pages" aria-label="Search journal" style="margin:12px 0"><div id="jres">${E.map(entry).join('') || '<p class="dim">No pages here yet.</p>'}</div>`,
  ];
}
const G = (x, vb = '0 0 48 48') =>
  `<svg viewBox="${vb}" aria-hidden="true"><g stroke="var(--ink)" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round" fill="var(--card)">${x}</g></svg>`;
const STK = {
  star: ['Star', G('<path fill="var(--pop)" d="M24 4l6 13 14 2-10 10 2 14-12-7-12 7 2-14L4 19l14-2z"/>')],
  heart: ['Heart', G('<path fill="var(--pop)" d="M24 42C4 28 4 8 16 8q6 0 8 7 2-7 8-7c12 0 12 20-8 34z"/>')],
  moon: [
    'Moon',
    G(
      '<path fill="var(--tint2)" d="M30 5a19 19 0 1 0 13 28A17 17 0 0 1 30 5z"/><path d="M20 24q2 2 4 0M20 33q4 3 8 0" fill="none"/>',
    ),
  ],
  sun: [
    'Sun',
    G(
      '<path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l4 4M35 35l4 4M39 9l-4 4M9 39l4-4"/><circle cx="24" cy="24" r="11" fill="var(--tan)"/><path d="M20 22v.1M28 22v.1M20 27q4 4 8 0" fill="none"/>',
    ),
  ],
  rose: [
    'Rose',
    G(
      '<path d="M24 24v20M24 36q-10 0-12-8 10 0 12 8" fill="#565b30"/><g fill="var(--pop)"><circle cx="24" cy="16" r="12"/><circle cx="24" cy="16" r="8"/><circle cx="24" cy="16" r="4"/></g>',
    ),
  ],
  daisy: [
    'Daisy',
    G(
      `<g transform="translate(24 24)">${[...Array(9)].map((_, i) => `<ellipse rx="4.5" ry="9" cy="-12" transform="rotate(${i * 40})"/>`).join('')}<circle r="6" fill="var(--brown)"/></g>`,
    ),
  ],
  leaf: [
    'Olive branch',
    G(
      '<path d="M8 42Q22 30 40 6" fill="none"/><path fill="#565b30" d="M14 36q-10-2-8-12 9 2 8 12zM22 27q-10-3-7-13 9 3 7 13zM18 33q8 6 16-1-8-7-16 1zM27 22q9 4 15-4-9-6-15 4zM32 15q-7-5-2-12 7 5 2 12z"/>',
    ),
  ],
  lotus: [
    'Lotus',
    G(
      '<path fill="var(--tan)" d="M24 40Q4 38 4 22q12 0 20 18Q32 22 44 22q0 16-20 18z"/><path fill="var(--tint2)" d="M24 40Q8 26 14 12q9 6 10 28 1-22 10-28 6 14-10 28z"/><path d="M24 40Q14 22 24 5q10 17 0 35z"/>',
    ),
  ],
  chai: [
    'Chai',
    G(
      '<path d="M12 16h22l-3 26H15z"/><path fill="var(--tan)" d="M13 21h20l-2.300 18H15.300z"/><path d="M33 22q9-1 8 6t-10 6M18 11q-3-3 0-6M25 11q-3-3 0-6" fill="none"/>',
    ),
  ],
  book: [
    'Book',
    G(
      '<path fill="var(--pop)" d="M3 11h42v29H3z"/><path d="M24 13q-8-6-18-3v27q10-3 18 3 8-6 18-3V10q-10-3-18 3zM24 13v27M10 17q5-1 10 1M10 23q5-1 10 1M28 18q5-2 10-1M28 24q5-2 10-1"/>',
    ),
  ],
  plane: [
    'Plane',
    G('<path d="M3 22L45 5 34 42 22 30z"/><path fill="var(--tint2)" d="M22 30L45 5 17 26v14z"/>'),
  ],
  camera: [
    'Camera',
    G(
      '<path fill="var(--brown)" d="M4 14h10l4-6h12l4 6h10v26H4z"/><circle cx="24" cy="27" r="9"/><circle cx="24" cy="27" r="5" fill="var(--ink)"/>',
    ),
  ],
  glove: [
    'Boxing glove',
    G(
      '<path fill="var(--pop)" d="M10 32V16Q10 5 22 5h6q13 0 13 13 0 9-7 14v3H12z"/><path d="M12 35h22v9H12zM10 18Q3 17 4 24t9 6 6-9" /><path fill="none" d="M20 20h11"/>',
    ),
  ],
  guitar: [
    'Guitar',
    G(
      '<path d="M34 3l5 3-14 22-5-3z" fill="var(--ink)"/><path fill="var(--brown)" d="M20 20q8-1 9 7 3 5-2 9-3 9-13 8T5 33q0-9 8-9 2-4 7-4z"/><circle cx="18" cy="32" r="4" fill="var(--ink)"/>',
    ),
  ],
  cloud: ['Cloud', G('<path d="M12 37Q3 37 4 28t11-7Q18 10 28 12t10 12q8 1 7 7t-9 6z"/>')],
  tape1: [
    'Plain tape',
    G(
      '<path fill="var(--tan)" stroke="none" opacity=".8" d="M2 2l96-1-2 6 2 6-2 8L1 22l2-7-2-6z"/>',
      '0 0 100 23',
    ),
  ],
  tape2: [
    'Striped tape',
    G(
      '<path fill="var(--tint2)" stroke="none" d="M2 2h96l-2 6 2 6-2 7H2l2-7-2-6z"/><path stroke="var(--pop)" stroke-width="4" stroke-linecap="butt" d="M14 2L8 21M30 2l-6 19M46 2l-6 19M62 2l-6 19M78 2l-6 19M94 2l-6 19"/>',
      '0 0 100 23',
    ),
  ],
  note: [
    'Paper note',
    G(
      '<path fill="var(--tint)" stroke="none" d="M2 3l24-2 30 2 42-2-1 24 1 28-20 2-34-2-42 2 1-26z"/>',
      '0 0 100 56',
    ),
  ],
};
const stGet = () => (jtab === 'today' ? day(jd).st || [] : doc('deco')[jtab] || []),
  stSet = (l) => (jtab === 'today' ? upd('day-' + jd, { st: l }) : upd('deco', { [jtab]: l }));
const lay = (n) =>
  `<div class="lay" data-pg="${n}">${stGet()
    .filter((x) => (x.pg || 0) === n)
    .map((x) =>
      put(
        x.id,
        x,
        x.k === 'photo'
          ? /^[\w-]{8,}$/.test(x.p || '')
            ? `<img src="${blob(x.p)}" alt="My photo">`
            : ''
          : x.k === 'word'
            ? esc(x.t)
            : stk(x.k)[1],
        x.k === 'photo' ? 'pho' : x.k === 'word' ? 'wrd' : 'stk',
      ),
    )
    .join('')}</div>`;
const jpp = (t) =>
  jp(t).map((h, n) =>
    n === 0 && t === 'today' && day(jd).sealed ? h + '<div class="lay" data-pg="0"></div>' : h + lay(n),
  );
const NM = {
    rose: 'Rose',
    daisy: 'Daisy',
    tulip: 'Tulip',
    sprig: 'Olive branch',
    leaf: 'Olive branch',
    chai: 'Chai',
    diya: 'Diya',

    guitar: 'Guitar',
    gloves: 'Boxing gloves',
    glove: 'Boxing gloves',
    kettle: 'Kettlebell',
    mic: 'Microphone',
    brushes: 'Paintbrushes',
    shuttle: 'Shuttlecock',
    camera: 'Camera',
    plane: 'Paper plane',
    globe: 'Globe',
    house: 'Home',
    suitcase: 'Suitcase',
    jar: 'Memory jar',
    openbook: 'Open book',
    book: 'Open book',
    cap: 'Graduation cap',
    hourglass: 'Hourglass',
    bow: 'Ribbon',
    seal: 'Wax seal',
  },
  AL = { leaf: 'sprig', glove: 'gloves', book: 'openbook' },
  stk = (k) =>
    NM[k]
      ? [NM[k], `<img src="img/st/${AL[k] || k}.webp?v=2" alt="" draggable="false">`]
      : STK[k] || ['', ''];
function addSt(o) {
  const id = 's' + uid(),
    l = stGet(),
    z = Math.max(1, ...l.map((x) => x.z || 1)) + 1;
  stSet([
    ...l,
    {
      id,
      pg: 0,
      x: 34 + ((l.length * 7) % 24),
      y: 62 + ((l.length * 5) % 22),
      w: 18,
      r: (hash(id) % 16) - 8,
      z,
      ...o,
    },
  ]);
  render();
  pick(id);
  const e = itEl(id);
  e.scrollIntoView({ block: 'center', behavior: calm.matches ? 'auto' : 'smooth' });
  if (!calm.matches)
    e.animate([{ scale: 0 }, { scale: 1.25, offset: 0.6 }, { scale: 1 }], {
      duration: 420,
      easing: 'ease-out',
    });
}
const jbook = (l, r2) =>
  `<div class="book j t-${jtab} ${jtab === 'today' && day(jd).sealed ? 'sld' : ''} ${one() ? 'one' : ''}"><div class="pg">${l}</div><div class="pg">${r2}</div></div>`;
function vJournal() {
  const tr = [
    'rose',
    'daisy',
    'tulip',
    'sprig',
    'chai',
    'diya',
    'guitar',
    'gloves',
    'kettle',
    'mic',
    'brushes',
    'shuttle',
    'camera',
    'plane',
    'globe',
    'house',
    'suitcase',
    'jar',
    'openbook',
    'cap',
    'hourglass',
    'bow',
    'seal',
    'tape1',
    'tape2',
    'note',
  ];
  return `<div id="desk"><div id="rope">${rope()}</div><div id="jt" role="tablist">${JT.map(([k, t]) => `<button role="tab" data-a="jt" data-v="${k}" aria-selected="${k === jtab}">${k === 'today' ? 'Letter' : t}</button>`).join('')}</div><img class="prop" src="img/chaitop.webp" alt="" style="width:170px;right:-30px;top:16px"><img class="prop" src="img/pen.webp" alt="" style="height:300px;left:4px;bottom:120px;rotate:14deg">${jbook(...jpp(jtab))}</div><section class="p" style="max-width:1120px;margin:auto"><div class="sec"><h2>Decorate this letter</h2><div class="row">${assets ? '<label class="btn">Add a photo<input type="file" id="jphoto" accept="image/png,image/jpeg,image/webp" data-c="jphoto" class="sr"></label>' : ''}<button data-a="word">Add words</button></div></div><div id="tray">${tr.map((k) => `<button data-a="stk" data-v="${k}" aria-label="${stk(k)[0]}" title="${stk(k)[0]}">${stk(k)[1]}</button>`).join('')}</div><p class="dim sm" style="margin-top:12px">Tap one to add it, then drag it anywhere. Tap it again to resize, tilt or remove it.</p></section>`;
}
function jturn(change) {
  document.activeElement?.blur?.();
  const P = [...document.querySelectorAll('.book.j>.pg')],
    back = P.length && !calm.matches && !flipping;
  const fin = () => {
    change();
    sel = null;
    $('#tool').hidden = true;
    flipping = false;
    render(1);
    if (!calm.matches)
      [...document.querySelectorAll('.book.j>.pg')].forEach((p, i) =>
        p.animate(
          [
            {
              transform: `translate(${i ? 90 : -70}px,-160px) rotate(${i ? 13 : -11}deg) scale(1.08)`,
              opacity: 0,
            },
            { opacity: 1, offset: 0.35 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 900, delay: i * 90, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'backwards' },
        ),
      );
  };
  if (!back) return fin();
  flipping = true;
  P.forEach((p, i) =>
    p.animate(
      [
        { transform: 'none', opacity: 1 },
        {
          transform: `translate(${i ? '70%' : '-80%'},${i ? -50 : 70}px) rotate(${i ? 16 : -19}deg)`,
          opacity: 0,
        },
      ],
      { duration: 380, delay: i * 40, easing: 'cubic-bezier(.5,0,.85,.4)', fill: 'forwards' },
    ),
  );
  setTimeout(fin, 400);
}
const wait = (n) => new Promise((r) => setTimeout(r, n)),
  anim = (e, k, d, o = {}) =>
    e
      .animate(k, { duration: d, easing: 'cubic-bezier(.45,.05,.3,1)', fill: 'forwards', ...o })
      .finished.catch(() => {});
async function sealIt() {
  const d = day(jd);
  if (!(d.j || d.good || d.let || d.mood != null || d.st?.length))
    return toast('Write a line first, then seal it');
  const save = () => {
    upd('day-' + jd, { sealed: 1 });
    flipping = false;
    sel = null;
    render(1);
  };
  const p = $('.book.j>.pg');
  if (calm.matches || !p) return save();
  document.activeElement?.blur?.();
  pick(null);
  flipping = true;
  const D2 = $('#desk'),
    B2 = $('.book.j'),
    w = p.offsetWidth,
    h = p.offsetHeight,
    x = p.offsetLeft + B2.offsetLeft,
    y = p.offsetTop + B2.offsetTop,
    F = document.createElement('div');
  F.id = 'fold';
  F.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px`;
  const cl = (n) => {
    const c = p.cloneNode(true);
    p.querySelectorAll('textarea').forEach((t, i) => (c.querySelectorAll('textarea')[i].value = t.value));
    c.querySelectorAll('[id]').forEach((e) => e.removeAttribute('id'));
    c.style.cssText = `position:absolute;left:0;top:${(-n * h) / 3}px;width:${w}px;height:${h}px;margin:0;rotate:0deg;box-shadow:none`;
    return c;
  };
  [0, 1, 2].forEach((n) => {
    const e = document.createElement('div');
    e.style.top = n * 33.33 + '%';
    e.style.zIndex = n === 1 ? 1 : n === 2 ? 2 : 3;
    const f = document.createElement('span');
    f.append(cl(n));
    e.append(f, document.createElement('span'));
    F.append(e);
  });
  F.inert = true;
  D2.append(F);
  p.style.visibility = 'hidden';
  F.scrollIntoView({ block: 'center', behavior: 'smooth' });
  const [a, , c] = F.children;
  c.style.transformOrigin = '50% 0';
  a.style.transformOrigin = '50% 100%';
  await anim(c, [{ transform: 'none' }, { transform: 'rotateX(179deg)' }], 620);
  await anim(a, [{ transform: 'none' }, { transform: 'rotateX(-179deg) translateZ(1px)' }], 620);
  const E = document.createElement('div');
  E.style.cssText = `position:absolute;z-index:29;width:${Math.min(430, w)}px;left:${x + w / 2 - Math.min(430, w) / 2}px;top:${y + h * 0.32}px`;
  E.innerHTML = envH(jd);
  D2.append(E);
  const v = E.firstChild;
  v.style.margin = '0';
  const [, pk, , fp] = v.children,
    sl = v.querySelector('.sl');
  sl.style.opacity = 0;
  fp.style.zIndex = 0;
  fp.style.transform = 'rotateX(180deg)';
  pk.style.transform = 'translateY(-78%)';
  anim(
    F,
    [
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(-6%) scale(.86)', opacity: 0 },
    ],
    420,
  );
  await anim(
    E,
    [
      { transform: 'translateY(180px)', opacity: 0 },
      { transform: 'none', opacity: 1 },
    ],
    520,
  );
  await anim(pk, [{ transform: 'translateY(-78%)' }, { transform: 'none' }], 620);
  await anim(fp, [{ transform: 'rotateX(180deg)' }, { transform: 'rotateX(90deg)' }], 230, {
    easing: 'ease-in',
  });
  fp.style.zIndex = 3;
  await anim(fp, [{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)' }], 260, {
    easing: 'ease-out',
  });
  await anim(
    sl,
    [
      { transform: 'translateY(-120px) scale(2.6)', opacity: 0 },
      { transform: 'scale(.92)', opacity: 1, offset: 0.75 },
      { transform: 'none', opacity: 1 },
    ],
    430,
    { easing: 'ease-in' },
  );
  anim(v, [{ translate: '0 0' }, { translate: '0 5px' }, { translate: '0 0' }], 160);
  await wait(420);
  save();
  $('.env')?.scrollIntoView({ block: 'center' });
}
async function openIt() {
  const v = $('.book.j .env'),
    go = () => {
      upd('day-' + jd, { sealed: 0 });
      flipping = false;
      render(1);
      if (!calm.matches)
        $('.book.j>.pg').animate(
          [
            { transform: 'translateY(60px) scale(.7)', opacity: 0 },
            { transform: 'none', opacity: 1 },
          ],
          { duration: 480, easing: 'cubic-bezier(.3,1.3,.5,1)' },
        );
    };
  if (!v || calm.matches) return go();
  flipping = true;
  const [, pk, , fp] = v.children,
    sl = v.querySelector('.sl');
  await anim(
    sl,
    [
      { transform: 'none', opacity: 1 },
      { transform: 'translateY(40px) rotate(50deg) scale(.8)', opacity: 0 },
    ],
    300,
  );
  await anim(fp, [{ transform: 'none' }, { transform: 'rotateX(90deg)' }], 220, { easing: 'ease-in' });
  fp.style.zIndex = 0;
  await anim(fp, [{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(180deg)' }], 220);
  await anim(pk, [{ transform: 'none' }, { transform: 'translateY(-80%)' }], 480);
  go();
}
async function shrink(f) {
  const b = await createImageBitmap(f),
    q = Math.min(1, 1100 / Math.max(b.width, b.height)),
    c = document.createElement('canvas');
  c.width = b.width * q;
  c.height = b.height * q;
  c.getContext('2d').drawImage(b, 0, 0, c.width, c.height);
  return (await assets.upload(await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.85)))).id;
}
function cardForm(c, save) {
  ask(
    `<h2>${c.id ? 'Edit this picture' : 'What do you want?'}</h2><label>Be exact: what, where, with whom<textarea name="t" rows="2" required maxlength="140" placeholder="A week in the mountains with my family">${esc(c.t || '')}</textarea></label><label>Part of life<select name="a">${AREAS.map(([k, n]) => `<option value="${k}" ${k === c.a ? 'selected' : ''}>${n}</option>`).join('')}</select></label><label>By when<input type="date" name="d" value="${esc(c.d || '')}"></label><label>Why it matters. This goes on the back<textarea name="w" rows="2" maxlength="240">${esc(c.w || '')}</textarea></label><label>Picture the moment: where are you, who is there, what do you feel?<textarea name="sc" rows="2" maxlength="300">${esc(c.sc || '')}</textarea></label>${assets ? '<label>Picture<input type="file" name="p" accept="image/png,image/jpeg,image/webp"></label>' : ''}<div class="row"><button type="button" class="sm" data-a="cfind">Find on Pinterest</button><button type="button" class="sm" data-a="cprompt">Copy picture prompt</button>${c.id ? `<button type="button" class="bare sm" data-a="cdel" data-v="${esc(c.id)}">Remove</button>` : ''}</div><p id="cl" class="sm" hidden></p>`,
    async (f) => {
      const o = {
          t: f.get('t').trim(),
          a: f.get('a'),
          d: f.get('d'),
          w: f.get('w').trim(),
          sc: f.get('sc').trim(),
        },
        p = f.get('p'),
        id = save(o);
      if (p?.size) {
        toast('Adding your picture…');
        try {
          upd('card-' + id, { pic: await shrink(p) });
          render();
          toast('Picture added');
        } catch {
          toast('That picture could not be added. Try a JPG or PNG');
        }
      }
    },
  );
}
const V = {
  board: vBoard,
  journal: vJournal,
  curious: vCurious,
  today: vToday,
  book: vBook,
  progress: vProgress,
  skills: vSkills,
  people: vPeople,
};
let shown = '';
function render(cut) {
  $('#hero').hidden = view !== 'today';
  for (const b of $('#nav').children)
    b.dataset.v === view ? b.setAttribute('aria-current', 'page') : b.removeAttribute('aria-current');
  hero();
  if (view === 'today') window.__snow?.();
  {
    const h = V[view]();
    if (cut || shown !== view) $('#main').innerHTML = h;
    else put$(h);
    shown = view;
  }
  pill();
  if (view === 'curious') mach();
  if (view === 'board') fit();
  pick(sel);
}
