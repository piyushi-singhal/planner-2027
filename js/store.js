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
  EMPTY = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7',
  blob = (id) => PIC[id] || (id.startsWith('photo-') ? EMPTY : '/_blob/' + id);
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
        soft();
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
    ...Object.keys(D)
      .filter((k) => k.startsWith('goal-') && D[k].own)
      .sort()
      .map((k) => D[k]),
  ]
    .filter((g) => !g.gone)
    .sort((x, y) => (x.o ?? 1e9) - (y.o ?? 1e9));
const skills = () =>
  Object.keys(D)
    .filter((k) => k.startsWith('skill-') && D[k].own && !D[k].gone)
    .sort()
    .map((k, i) => ({ ...D[k], id: k.slice(6), i }));
const goal = (id) => goals().find((g) => g.id === id),
  pct = (g) => (g.ms.length ? Math.round((100 * g.ms.filter((x) => x.done).length) / g.ms.length) : 0);
const bigs = () =>
  goals()
    .flatMap((g) => g.ms.filter((x) => x.t && x.d).map((x) => ({ ...x, g: g.id })))
    .sort((x, y) => (x.d < y.d ? -1 : 1));
const dayN = (k) => Math.abs(diff('2026-12-01', k)),
  at = (arr, n) => arr[n % arr.length],
  day = (k) => doc('day-' + k),
  set = () => doc('settings');
/* main tasks come from the small actions of each goal. The goal with the nearest step goes first */
function pool(k, slot) {
  const next = (g) => g.ms.filter((x) => !x.done && x.d >= k).reduce((m, x) => (x.d < m ? x.d : m), '9999'),
    L = goals()
      .map((g) => ({ g, acts: g.acts.filter((x) => x.t) }))
      .filter((x) => x.acts.length)
      .sort((x, y) => (next(x.g) < next(y.g) ? -1 : 1));
  if (!L.length || (slot && L.reduce((n, x) => n + x.acts.length, 0) <= slot)) return [];
  const from = L.length > slot ? [L[slot]] : L;
  return from.flatMap(({ g, acts }) => acts.map((x) => ({ g: g.id, t: x.t, m: x.m, s: x.s || x.t })));
}
function tops(k) {
  const auto = (s) => {
    const p = pool(k, s);
    return p.length
      ? { ...at(p, dayN(k) + s), i: dayN(k) + s, k: 't' + s }
      : { g: '', t: '', m: 30, s: '', i: 0, k: 't' + s };
  };
  const saved = day(k).top;
  return [0, 1, 2].map((s) => (saved?.[s]?.t ? saved[s] : auto(s)));
}
const low = (k) => (day(k).energy ?? 70) < 40,
  usual = () => set().tl || DAY,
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
    skills().filter((s) => (s.log || []).some((l) => l.d === k)).length +
    Object.keys(D).filter((i) => i.startsWith('topic-') && D[i].done === k).length
  );
};
const habits = () => set().hab || [],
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
