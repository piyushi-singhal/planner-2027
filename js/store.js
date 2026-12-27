'use strict';
/* ---------- saving: in this browser, or in an account when a synced store is available ---------- */
const LS = 'night-planner-v1';
let D = {},
  P = {},
  F = {},
  S = {},
  col = null,
  ready = false,
  fails = 0,
  timer,
  assets = null,
  stale = false;
try {
  const j = JSON.parse(localStorage.getItem(LS) || '{}');
  D = j.D || {};
  P = j.P || {};
} catch {}
const keep = () => {
    try {
      localStorage.setItem(LS, JSON.stringify({ D, P }));
    } catch {}
  },
  say = (t) => ($('#save').textContent = t);
const doc = (id) => D[id] || {};
function upd(id, patch) {
  D[id] = { ...doc(id), ...patch };
  P[id] = { ...(P[id] || {}), ...patch };
  keep();
  if (ready) say('Saving…');
  clearTimeout(timer);
  timer = setTimeout(flush, 600);
}
async function flush() {
  if (!ready) return;
  for (const id of Object.keys(P)) {
    if (F[id]) continue;
    const p = (F[id] = P[id]);
    delete P[id];
    const body = { ...(S[id] || {}), ...p };
    try {
      await col.doc(id).set(body);
      S[id] = body;
      fails = 0;
    } catch (e) {
      P[id] = { ...p, ...(P[id] || {}) };
      fails++;
    }
    delete F[id];
  }
  keep();
  if (!Object.keys(P).length) say('Saved.');
  else if (fails && fails < 4) timer = setTimeout(flush, 4000);
  else if (fails) say("Couldn't save to your account. Your changes are kept on this device.");
  else timer = setTimeout(flush, 300);
}
function take(snap) {
  const before = JSON.stringify(D);
  const n = {};
  for (const d of snap.docs) {
    S[d.id] = d.data();
    n[d.id] = S[d.id];
  }
  for (const id of new Set([...Object.keys(F), ...Object.keys(P)]))
    n[id] = { ...(n[id] || {}), ...(F[id] || {}), ...(P[id] || {}) };
  if (snap.metadata.fromCache && !ready && !snap.docs.length) return;
  D = n;
  keep();
  if (!snap.metadata.fromCache && !ready) {
    ready = true;
    $('#main').inert = false;
    flush();
  }
  if (before !== JSON.stringify(D)) soft();
}
const editing = () =>
  /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName) ||
  $('#dlg').open ||
  $('#orb').open ||
  opening ||
  flipping ||
  drag;
function soft() {
  if (editing()) stale = true;
  else {
    stale = false;
    render();
  }
}
addEventListener('focusout', () =>
  setTimeout(() => {
    if (stale && !editing()) soft();
  }, 50),
);
/* photos stay in this browser (IndexedDB) */
const PIC = {},
  blob = (id) => PIC[id] || '/_blob/' + id;
function localPhotos() {
  try {
    const q = indexedDB.open('planner-photos', 1);
    q.onupgradeneeded = () => q.result.createObjectStore('p');
    q.onsuccess = () => {
      const db = q.result,
        cur = db.transaction('p').objectStore('p').openCursor();
      cur.onsuccess = () => {
        const c = cur.result;
        if (c) {
          PIC[c.key] = URL.createObjectURL(c.value);
          c.continue();
          return;
        }
        assets = {
          upload: (b) =>
            new Promise((ok, no) => {
              const id = 'photo-' + uid(),
                t = db.transaction('p', 'readwrite');
              t.objectStore('p').put(b, id);
              t.oncomplete = () => {
                PIC[id] = URL.createObjectURL(b);
                ok({ id });
              };
              t.onerror = no;
            }),
        };
        if (view !== 'today') soft();
      };
    };
  } catch {}
}
async function connect() {
  const c = window.claude;
  if (!c?.use) {
    say('Saved in this browser, on this device only.');
    localPhotos();
    return;
  }
  $('#main').inert = true;
  const slow = setTimeout(() => {
    $('#main').inert = false;
    if (!ready) say('Still connecting. Changes are kept on this device until then.');
  }, 9000);
  const off = () => {
    clearTimeout(slow);
    $('#main').inert = false;
    say('Saved on this device only. Sign in to sync your devices.');
  };
  try {
    const [db, user] = await Promise.all([c.use('db'), c.use('user')]);
    const id = await user?.id();
    if (!db || !id) return off();
    col = db.collection('data/users/' + id);
    col.onSnapshot(
      (s) => {
        take(s);
        if (ready) clearTimeout(slow);
      },
      () => {
        ready = false;
        off();
      },
    );
    c.use('assets').then((x) => {
      assets = x;
      if (view === 'book' || view === 'board') soft();
    });
  } catch {
    off();
  }
}
addEventListener('visibilitychange', () => {
  if (document.hidden) flush();
});

/* ---------- derived ---------- */
const goals = () =>
  [
    ...GOALS.map((g) => ({ ...g, ...doc('goal-' + g.id) })),
    ...Object.keys(D)
      .filter((k) => k.startsWith('goal-') && D[k].own)
      .sort()
      .map((k) => D[k]),
  ].filter((g) => !g.gone);
const goal = (id) => goals().find((g) => g.id === id),
  pct = (g) => (g.ms.length ? Math.round((100 * g.ms.filter((x) => x.done).length) / g.ms.length) : 0);
const bigs = () =>
  goals()
    .flatMap((g) => g.ms.filter((x) => x.big).map((x) => ({ ...x, g: g.id })))
    .sort((x, y) => (x.d < y.d ? -1 : 1));
const dayN = (k) => Math.abs(diff('2026-12-01', k)),
  at = (arr, n) => arr[n % arr.length],
  day = (k) => doc('day-' + k),
  set = () => doc('settings');
const mk = (g, x, i = 0) => ({ g: g.id, t: x.t, m: x.m, s: x.s || x.t, i });
function pool(k, slot) {
  const n = dayN(k),
    G = goals(),
    get = (id) => G.find((g) => g.id === id),
    live = (g, id) => g && g.ms.some((x) => x.id === id && !x.done && x.d >= k);
  const all = (ids) =>
    ids
      .map(get)
      .filter(Boolean)
      .flatMap((g) => g.acts.map((x) => mk(g, x)));
  if (slot === 0) {
    const t = get('tests'),
      e = t?.ms.filter((x) => x.big && !x.done && x.d >= k).sort((x, y) => (x.d < y.d ? -1 : 1))[0];
    if (e) {
      if (e.d === k)
        return [
          mk(t, a(e.t + ' today. ID packed, leave early, breathe', 180, e.t + ' today. You are ready')),
        ];
      return (EXAM[e.id] || [a('Prepare for ' + e.t, 75, 'Ten minutes on ' + e.t)]).map((x) => mk(t, x));
    }
    return k <= PLAN.slot0Until ? all(['masters']) : all(['college', 'masters']);
  }
  if (slot === 1) {
    const er = live(get('masters'), PLAN.grant),
      pa = live(get('paper'), 'sub');
    if (er && n % 2)
      return [
        mk(get('masters'), a('Finish one part of the scholarship form', 60, 'Check what is still missing')),
        ...all(['masters']),
      ];
    if (pa) return all(['paper']);
    return all(['college', ...G.filter((g) => g.own).map((g) => g.id)]);
  }
  const w = dt(k).getDay();
  if (w === 0) return all(['shiva', 'art']);
  if (w === 2 || w === 4) return all(k >= PLAN.tripFrom && k <= PLAN.tripTo ? ['art', 'travel'] : ['art']);
  return all(['body']);
}
function tops(k) {
  const d = day(k);
  if (d.top) return d.top;
  return [0, 1, 2].map((s) => {
    const p = pool(k, s);
    return p.length
      ? { ...at(p, Math.floor(dayN(k) / (s === 2 ? 1 : 1)) + s), i: dayN(k) + s, k: 't' + s }
      : { g: '', t: 'Pick something that matters', m: 30, s: 'Pick one small thing', i: 0, k: 't' + s };
  });
}
const low = (k) => (day(k).energy ?? 70) < 40,
  usual = () => set().tl || TL,
  blocks = (k) => day(k).tl || usual();
const len = (b, k) => {
  const t = b.slot != null ? tops(k)[b.slot] : null,
    x = t ? t.m : b.m;
  return low(k) && !b.fix ? Math.max(15, Math.round(x / 10) * 5) : x;
};
const starIds = () => {
  const o = [];
  for (const id of Object.keys(D).sort())
    if (id.startsWith('day-')) {
      if (id < 'day-2027') continue;
      const d = D[id];
      (d.top || []).forEach((t) => t.done && o.push(id + t.k));
      for (const b in d.td || {}) if (d.td[b]) o.push(id + b);
    } else if (
      (id.startsWith('topic-') && D[id].done) ||
      (id.startsWith('card-') && D[id].won && !D[id].gone)
    )
      o.push(id);
  return o;
};
const score = (k) => {
  if (k < Y0) return 0;
  const d = day(k);
  return (
    (d.top || []).filter((t) => t.done).length +
    Object.values(d.td || {}).filter(Boolean).length +
    Object.values(d.hab || {}).filter(Boolean).length +
    Object.values(d.lt || {}).filter(Boolean).length +
    (d.j || d.good ? 1 : 0) +
    (d.mem?.length ? 1 : 0) +
    SK.filter((s) => (doc('skill-' + s[0]).log || []).some((l) => l.d === k)).length +
    Object.keys(D).filter((i) => i.startsWith('topic-') && D[i].done === k).length
  );
};
const habits = () => set().hab || HABITS,
  hash = (s) => {
    let h = 2166136261;
    for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
    h ^= h >>> 13;
    h = Math.imul(h, 1540483477);
    return (h ^ (h >>> 15)) >>> 0;
  };
const spot = (id) => [11 + (hash(id + 'x') % 7800) / 100, 2 + (hash(id + 'y') % 3000) / 100];
const own = () =>
    Object.keys(D)
      .filter((k) => k.startsWith('topic-') && D[k].own && !D[k].gone)
      .sort()
      .map((k) => ({ id: k.slice(6), t: D[k].t, c: 'My own ideas', col: 'var(--card)' })),
  allT = () => [...TOPICS.flatMap((x) => x.l), ...own()],
  tdoc = (id) => doc('topic-' + id);
const ofDay = (k) => {
  const L = TOPICS.flatMap((x) => x.l),
    left = L.filter((t) => {
      const d = tdoc(t.id).done;
      return !d || d === k;
    });
  return at(left.length ? left : L, hash('t' + k));
};
