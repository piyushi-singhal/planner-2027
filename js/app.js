'use strict';
/* ---------- actions ---------- */
let undo = null,
  tt;
function toast(t, fn) {
  undo = fn;
  $('#toast').innerHTML = `<span>${esc(t)}</span>${fn ? '<button data-a="undo">Undo</button>' : ''}`;
  $('#toast').hidden = false;
  clearTimeout(tt);
  tt = setTimeout(() => ($('#toast').hidden = true), 6000);
}
const dUp = (p) => upd('day-' + cur, p),
  gUp = (id, p) => upd('goal-' + id, p),
  msUp = (g, id, p) => gUp(g, { ms: goal(g).ms.map((x) => (x.id === id ? { ...x, ...p } : x)) }),
  mine = (b) => b.map((x) => ({ ...x }));
function ask(html, done) {
  const d = $('#dlg');
  d.innerHTML = `<form>${html}<div class="row"><button class="main" value="ok">Save</button><button type="button" data-a="shut">Cancel</button></div></form>`;
  $('form', d).onsubmit = (e) => {
    e.preventDefault();
    done(new FormData(e.target));
    d.close();
    render();
  };
  d.showModal();
  d.scrollTop = 0;
}
const toT = (s) => pad(Math.floor(s / 60) % 24) + ':' + pad(s % 60),
  fromT = (v) => {
    const [h, n] = v.split(':').map(Number);
    return h * 60 + n + (h < 4 ? 1440 : 0);
  };
const A = {
  ob(v, el) {
    if (v === 'diya') {
      const on = !day(cur).diya;
      upd('day-' + cur, { diya: on ? 1 : 0 });
      $('.flame').hidden = !on;
      toast(on ? 'Diya lit' : 'Diya resting');
      return;
    }
    if (v === 'chai' || v === 'plant') {
      $(v === 'chai' ? '#enr' : '#habs')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    A.go(v, el);
  },
  wheel() {
    pageWheel();
  },
  name() {
    ask(
      `<h2>Whose year is this?</h2><label>Name<input name="n" value="${esc(who())}" maxlength="24" placeholder="Your name"></label>`,
      (f) => upd('settings', { name: f.get('n').trim() }),
    );
  },
  orbx() {
    wheelOut();
  },
  orbgo(v, el) {
    wheelOut(el);
    setTimeout(() => {
      if (v !== view) A.go(v);
    }, 260);
  },
  async orbin() {
    await wheelOut();
    if (view !== 'today') {
      view = 'today';
      history.replaceState(null, '', '#today');
      render();
    }
    scrollTo(0, 0);
    open27();
  },
  wat(v) {
    const o = wat(cur),
      n = clamp(o + +v, 0, 8);
    if (n === o) {
      if (+v > 0) toast('All eight done today');
      return;
    }
    dUp({ water: n });
    render();
    if (calm.matches) return;
    const u = +v > 0;
    $('#wn').animate(
      [
        { transform: `translateY(${u ? 70 : -70}%)`, opacity: 0 },
        { transform: 'none', opacity: 1 },
      ],
      { duration: 560, easing: OUT },
    );
    if (u) {
      $('#gls>em').animate(
        [
          { transform: 'translateY(-26px) scale(.5)', opacity: 0 },
          { opacity: 1, offset: 0.25 },
          { transform: `translateY(${150 - n * 13}px)`, opacity: 1, offset: 0.98 },
          { transform: `translateY(${150 - n * 13}px) scale(1.8,.2)`, opacity: 0 },
        ],
        { duration: 420, easing: 'cubic-bezier(.5,0,1,.6)' },
      );
      $('#gls').animate(
        [
          { transform: 'none' },
          { transform: 'rotate(-3.5deg)' },
          { transform: 'rotate(2.4deg)' },
          { transform: 'rotate(-1.2deg)' },
          { transform: 'none' },
        ],
        { duration: 760, delay: 330, easing: 'ease-in-out' },
      );
    }
  },
  seal() {
    sealIt();
  },
  unseal() {
    openIt();
  },
  arr() {
    arr = !arr;
    sel = null;
    render();
    toast(arr ? 'Drag, resize and tilt. Press Done when it looks right' : 'Saved');
  },
  tidy() {
    const old = doc('board').pos;
    upd('board', { pos: {} });
    sel = null;
    render();
    toast('Back to neat rows', () => upd('board', { pos: old }));
  },
  stk(v) {
    addSt({ k: v, ...(v.startsWith('tape') ? { w: 34 } : v === 'note' ? { w: 44, z: 1 } : {}) });
  },
  word() {
    ask('<h2>Add words</h2><label>What should it say?<input name="t" maxlength="80" required></label>', (f) =>
      setTimeout(() => addSt({ k: 'word', t: f.get('t'), w: 44 }), 0),
    );
  },
  tl(v) {
    const e = itEl(sel);
    if (!e) return;
    if (v === 'del') {
      const id = sel;
      sel = null;
      if (view === 'board') return A.cdel(id.slice(2));
      const old = stGet(),
        t = jtab,
        k = jd;
      stSet(old.filter((x) => x.id !== id));
      render();
      toast('Removed', () => (t === 'today' ? upd('day-' + k, { st: old }) : upd('deco', { [t]: old })));
      return;
    }
    const p = readIt(e);
    if (v === 'big' || v === 'small') {
      const w = Math.max(5, Math.min(80, p.w * (v === 'big' ? 1.15 : 1 / 1.15)));
      e.style.width = w + 'cqw';
      e.style.left = Math.max(0, p.x - (w - p.w) / 2) + 'cqw';
    }
    if (v === 'left' || v === 'right') e.style.rotate = p.r + (v === 'left' ? -6 : 6) + 'deg';
    if (v === 'back')
      e.style.zIndex = Math.max(
        1,
        Math.min(...[...e.parentNode.querySelectorAll('.it')].map((x) => +x.style.zIndex || 1)) - 1,
      );
    setTimeout(() => {
      if (e.isConnected) saveIt(e);
    }, 0);
  },
  more() {
    const n = $('#nav').classList.toggle('open');
    $('#more').setAttribute('aria-expanded', n);
  },
  cflip(v) {
    const c = $('#cut-' + v),
      t = c.classList.toggle('turned'),
      p = c.closest('.it'),
      W = p.parentNode.clientWidth;
    if (t) {
      p.dataset.was = p.getAttribute('style');
      const w = Math.max(p.offsetWidth, Math.min(250, W));
      p.style.left = (Math.min(p.offsetLeft, W - w - 4) / W) * 100 + 'cqw';
      p.style.width = (w / W) * 100 + 'cqw';
      p.style.rotate = '0deg';
      p.style.zIndex = 9998;
    } else p.setAttribute('style', p.dataset.was);
    setTimeout(fit, 320);
    (c.classList.contains('turned') ? $('.k button', c) : $('.f', c)).focus({ preventScroll: true });
  },
  cadd(v) {
    cardForm({ a: v || 'travel' }, (o) => {
      const id = uid();
      upd('card-' + id, { id, own: 1, ...o });
      return id;
    });
  },
  cedit(v) {
    const c = cards().find((x) => x.id === v);
    cardForm(c, (o) => {
      upd('card-' + v, o);
      return v;
    });
  },
  cdel(v) {
    $('#dlg').close();
    upd('card-' + v, { gone: 1 });
    render();
    toast('Picture removed', () => upd('card-' + v, { gone: 0 }));
  },
  cwon(v, el) {
    const c = cards().find((x) => x.id === v),
      on = !c.won;
    if (on) fly(el, 'card-' + v);
    upd('card-' + v, { won: on ? today() : '' });
    render();
  },
  cgoal(v) {
    const c = cards().find((x) => x.id === v);
    let g = c.g;
    if (!goal(g)) {
      g = uid();
      upd('goal-' + g, {
        id: g,
        own: 1,
        o: goals().length,
        t: c.t,
        why: c.w || '',
        by: c.d || '2027-12-31',
        ms: [],
        acts: [],
        ...(c.pic ? { pic: c.pic } : {}),
      });
      upd('card-' + v, { g });
      toast('Added to your vision book');
    }
    sp = 2 + goals().findIndex((x) => x.id === g);
    half = 0;
    swap(() => {
      view = 'book';
      history.replaceState(null, '', '#book');
      render();
      scrollTo(0, 0);
    }, 'book');
  },
  cfind() {
    const t = $('#dlg [name=t]').value.trim(),
      l = $('#cl');
    l.hidden = false;
    if (!t) {
      l.textContent = 'Write what you want first.';
      return;
    }
    l.innerHTML = `<a target="_blank" rel="noopener" href="https://www.pinterest.com/search/pins/?q=${encodeURIComponent(t)}">Open Pinterest results</a>. Save a picture you like, then add it above.`;
  },
  cprompt() {
    const g = (n) => $(`#dlg [name=${n}]`).value.trim(),
      l = $('#cl');
    l.hidden = false;
    if (!g('t')) {
      l.textContent = 'Write what you want first.';
      return;
    }
    const x = `A realistic, natural photo of this moment: ${g('t')}.${g('sc') ? ' ' + g('sc') + '.' : ''}${g('w') ? ' The feeling behind it: ' + g('w') + '.' : ''} Warm daylight, muted cream, beige and brown tones, candid and believable, no text.`;
    navigator.clipboard.writeText(x).then(
      () => (l.textContent = 'Copied. Paste it into any image maker.'),
      () => (l.textContent = x),
    );
  },
  full() {
    const b = $('#board');
    if (document.fullscreenElement) document.exitFullscreen();
    else
      (b.requestFullscreen?.() ?? Promise.reject()).catch(() => toast('Full screen is not available here'));
  },
  jt(v) {
    if (v !== jtab && !flipping) jturn(() => (jtab = v));
  },
  jday(v) {
    const k = add(jd, +v);
    if (k <= today() && k >= Y0) jturn(() => (jd = k));
  },
  jopen(v) {
    jturn(() => {
      jd = v;
      jtab = 'today';
    });
  },
  jmon(v) {
    jm = v;
    render();
  },
  mood(v) {
    upd('day-' + jd, { mood: day(jd).mood === +v ? null : +v });
    render();
  },
  lt(v) {
    const x = { ...(day(jd).lt || {}) };
    x[v] = x[v] ? 0 : 1;
    upd('day-' + jd, { lt: x });
    render();
    if (x[v] && !calm.matches) {
      const f = [...document.querySelectorAll('.bq .fl')].pop();
      f?.animate(
        [
          { transform: 'translateY(-190px) rotate(-50deg)', opacity: 0 },
          { opacity: 1, offset: 0.25 },
          { transform: 'translateY(6px) rotate(6deg)', offset: 0.8 },
          { transform: 'none' },
        ],
        { duration: 850, easing: 'cubic-bezier(.4,0,.5,1)' },
      );
    }
  },
  words() {
    const L = little(),
      ph = [
        'drank enough water',
        'read a few pages',
        'went outside',
        'called a friend',
        'cooked something',
        'early to bed',
      ];
    ask(
      `<h2>Little things for me</h2>${ph.map((x, i) => `<label>${i + 1}<input name="w${i}" value="${esc(L[i]?.t || '')}" placeholder="${x}" maxlength="40"></label>`).join('')}<p class="sm dim">Leave a line empty to drop it.</p>`,
      (f) =>
        upd('settings', {
          little: ph
            .map((_, i) => ({ id: L[i]?.id || uid() + i, t: f.get('w' + i).trim() }))
            .filter((x) => x.t),
        }),
    );
  },
  bookedit() {
    const G = goals(),
      row = (g) =>
        `<div class="bkrow" data-id="${g?.id || ''}"><textarea rows="1" maxlength="90" aria-label="Goal" placeholder="A new goal">${esc(g?.t || '')}</textarea><button type="button" data-a="bkup" aria-label="Move up">↑</button><button type="button" data-a="bkdown" aria-label="Move down">↓</button><button type="button" class="bare x" data-a="bkdel" aria-label="Remove">×</button></div>`;
    ask(
      `<h2>Edit your vision book</h2><label>Title of the vision page<input name="bookT" maxlength="40" value="${esc(set().bookT || 'my 2027 vision')}"></label><label>Heading above your goals<input name="bookH" maxlength="50" value="${esc(set().bookH || 'What this year is for')}"></label><h3 style="margin-top:8px">Goals</h3><div id="bkl">${G.map(row).join('') || row()}</div><button type="button" class="bare" data-a="bkadd">Add another goal</button>`,
      (f) => {
        upd('settings', { bookT: f.get('bookT').trim(), bookH: f.get('bookH').trim() });
        const keep = new Set();
        [...document.querySelectorAll('#bkl .bkrow')].forEach((e, o) => {
          const t = $('textarea', e).value.trim();
          let id = e.dataset.id;
          if (id) {
            keep.add(id);
            gUp(id, { o, ...(t ? { t } : {}) });
          } else if (t) {
            id = uid() + o;
            upd('goal-' + id, { id, own: 1, o, t, why: '', by: '2027-12-31', ms: [], acts: [] });
          }
        });
        const out = G.filter((g) => !keep.has(g.id));
        out.forEach((g) => gUp(g.id, { gone: 1 }));
        sp = Math.max(1, Math.min(sp, 1 + goals().length));
        half = one() ? 1 : 0;
        if (out.length)
          toast(out.length === 1 ? 'Goal removed' : out.length + ' goals removed', () =>
            out.forEach((g) => gUp(g.id, { gone: 0 })),
          );
      },
    );
  },
  bkadd() {
    const l = $('#bkl'),
      n = l.lastElementChild?.cloneNode(true);
    n.dataset.id = '';
    $('textarea', n).value = '';
    l.append(n);
    $('textarea', n).focus();
  },
  bkup(v, el) {
    const e = el.closest('.bkrow');
    e.previousElementSibling?.before(e);
    el.focus();
  },
  bkdown(v, el) {
    const e = el.closest('.bkrow');
    e.nextElementSibling?.after(e);
    el.focus();
  },
  bkdel(v, el) {
    const e = el.closest('.bkrow');
    if (e.parentNode.children.length > 1) return e.remove();
    e.dataset.id = '';
    $('textarea', e).value = '';
  },
  delskill(v) {
    upd('skill-' + v, { gone: 1 });
    render();
    toast('Skill removed', () => upd('skill-' + v, { gone: 0 }));
  },
  sl(v) {
    upd('day-' + jd, { sl: Math.max(0, Math.min(16, (day(jd).sl ?? 7) + +v)) });
    render();
  },
  rdone(v, el) {
    fly(el, v);
    upd(v, { done: today() });
    render();
  },
  rundo(v) {
    upd(v, { done: '' });
    render();
  },
  rdel(v) {
    upd(v, { gone: 1 });
    render();
    toast('Removed', () => upd(v, { gone: 0 }));
  },
  fdel(v) {
    const old = doc('fund').log;
    upd('fund', { log: old.filter((_, i) => i != v) });
    render();
    toast('Removed', () => upd('fund', { log: old }));
  },
  look(v) {
    upd('settings', { look: v });
    render();
  },
  pal() {
    const T = tops(cur).filter((x) => x.t),
      t = T.find((x) => !x.done);
    toast(
      !T.length
        ? 'Add your first main task below'
        : t
          ? 'Next: ' + (low(cur) ? t.s : t.t)
          : 'All three done. Go play!',
    );
  },
  topic(v) {
    topic = v;
    if (view === 'curious') {
      render();
      $('#cur').scrollIntoView({ behavior: calm.matches ? 'auto' : 'smooth', block: 'start' });
    } else A.go('curious');
  },
  timer() {
    endAt = endAt ? 0 : Date.now() + 9e5;
    $('#clock').textContent = endAt ? left() : 'Start 15 minutes';
  },
  draw() {
    crankIt();
  },
  explored(v, el) {
    const on = !tdoc(v).done;
    upd('topic-' + v, { done: on ? today() : '' });
    if (on) fly(el, 'topic-' + v);
    render();
  },
  delt(v) {
    upd('topic-' + v, { gone: 1 });
    topic = null;
    render();
    toast('Topic removed', () => upd('topic-' + v, { gone: 0 }));
  },
  go(v, el) {
    sel = null;
    arr = false;
    $('#nav').classList.remove('open');
    $('#more').setAttribute('aria-expanded', false);
    $('#toast').hidden = true;
    if (v === view) {
      render();
      scrollTo({ top: 0, behavior: calm.matches ? 'auto' : 'smooth' });
      return;
    }
    swap(
      () => {
        if (v === 'journal') jd = today();
        view = v;
        history.replaceState(null, '', '#' + v);
        render();
        scrollTo(0, 0);
      },
      v,
      el?.closest?.('.ob'),
    );
  },
  day(v) {
    cur = clampY(+v ? add(cur, +v) : today());
    render();
    if (!calm.matches)
      $('#main .two')?.animate(
        [
          { opacity: 0.15, translate: `${+v < 0 ? -44 : 44}px 0` },
          { opacity: 1, translate: '0 0' },
        ],
        { duration: 620, easing: OUT },
      );
  },
  open(v) {
    cur = v;
    A.go('today');
  },
  wk(v) {
    wk = add(wk, +v);
    if (add(wk, 6) < Y0 || wk > Y1) wk = add(wk, -v);
    render();
  },
  top(v, el) {
    const T = mine(tops(cur)),
      t = T[v];
    t.done = t.done ? 0 : 1;
    if (t.done) fly(el, 'day-' + cur + t.k);
    dUp({ top: T });
    render();
  },
  td(v, el) {
    const td = { ...(day(cur).td || {}) };
    td[v] = td[v] ? 0 : 1;
    if (td[v]) fly(el, 'day-' + cur + v);
    dUp({ td });
    render();
  },
  hab(v) {
    const [k, h] = v.split('|'),
      x = { ...(day(k).hab || {}) };
    x[h] = x[h] ? 0 : 1;
    upd('day-' + k, { hab: x });
    render();
  },
  swap(v) {
    const T = mine(tops(cur)),
      p = pool(cur, +v),
      t = T[v];
    if (!p.length) return;
    let i = (t.i || 0) + 1;
    if (p.length > 1 && at(p, i).t === t.t) i++;
    T[v] = { ...at(p, i), i, k: t.k };
    dUp({ top: T });
    render();
  },
  edtop(v) {
    const t = tops(cur)[v];
    ask(
      `<h2>${t.t ? 'Edit task' : 'Add a main task'}</h2><label>Task<input name="t" value="${esc(t.t)}" required></label><label>Smallest version, for low days<input name="s" value="${esc(t.s)}"></label><label>Minutes<input name="m" type="number" min="5" max="600" value="${t.m}"></label>`,
      (f) => {
        const T = mine(tops(cur));
        T[v] = { ...T[v], t: f.get('t'), s: f.get('s') || f.get('t'), m: +f.get('m') || 30 };
        dUp({ top: T });
      },
    );
  },
  edb(v) {
    const b = blocks(cur).find((x) => x.id === v),
      sl = b.slot != null;
    ask(
      `<h2>${sl ? 'Main task block' : 'Edit block'}</h2>${sl ? '' : `<label>What<input name="t" value="${esc(b.t)}" required></label>`}<label>Starts<input name="s" type="time" value="${toT(b.s)}" required></label>${sl ? '' : `<label>Minutes<input name="m" type="number" min="0" max="600" value="${b.m}"></label>`}<label class="row" style="display:flex"><input name="fix" type="checkbox" ${b.fix ? 'checked' : ''} style="width:22px;min-height:22px"> Fixed, never moved</label><button type="button" class="bare" data-a="delb" data-v="${esc(v)}">Remove from this day</button>`,
      (f) =>
        dUp({
          tl: mine(blocks(cur)).map((x) =>
            x.id === v
              ? {
                  ...x,
                  ...(sl ? {} : { t: f.get('t'), m: +f.get('m') || 0 }),
                  s: fromT(f.get('s')),
                  fix: f.get('fix') ? 1 : 0,
                  off: 0,
                }
              : x,
          ),
        }),
    );
  },
  delb(v) {
    $('#dlg').close();
    const old = blocks(cur);
    dUp({ tl: old.filter((x) => x.id !== v) });
    render();
    toast('Removed', () => dUp({ tl: old }));
  },
  addb() {
    ask(
      '<h2>Add to your day</h2><label>What<input name="t" required></label><label>Starts<input name="s" type="time" value="17:00" required></label><label>Minutes<input name="m" type="number" min="5" max="600" value="45"></label><label class="row" style="display:flex"><input name="fix" type="checkbox" style="width:22px;min-height:22px"> Fixed, never moved</label>',
      (f) =>
        dUp({
          tl: [
            ...mine(blocks(cur)),
            {
              id: 'b' + uid(),
              t: f.get('t'),
              s: fromT(f.get('s')),
              m: +f.get('m') || 30,
              fix: f.get('fix') ? 1 : 0,
            },
          ],
        }),
    );
  },
  late() {
    const old = blocks(cur),
      d = day(cur),
      T = tops(cur),
      B = mine(old).sort((x, y) => x.s - y.s),
      fin = (b) => (b.slot != null ? T[b.slot].done : d.td?.[b.id]),
      n = Math.ceil(nowMin() / 5) * 5,
      fx = B.filter((b) => b.fix);
    let c = n;
    const mv = B.filter((b) => !b.fix && !fin(b) && (b.s + len(b, cur) > n || b.s < n));
    mv.sort((x, y) => (x.slot == null) - (y.slot == null) || x.s - y.s);
    for (const b of mv) {
      const l = len(b, cur);
      let s = c;
      for (const f of fx) if (s < f.s + Math.max(f.m, 1) && s + l > f.s) s = f.s + f.m;
      if (s + l > 1560 || fx.some((f) => !f.m && s >= f.s)) {
        b.off = 1;
      } else {
        b.s = s;
        b.off = 0;
        c = s + l + 5;
      }
    }
    dUp({ tl: B });
    render();
    const off = mv.filter((b) => b.off).length;
    toast('Day rebuilt from ' + clock(n) + (off ? `. ${off} did not fit` : ''), () => dUp({ tl: old }));
  },
  usual() {
    const old = set().tl || null;
    upd('settings', { tl: mine(blocks(cur)).map((b) => ({ ...b, off: 0 })) });
    toast('Saved as your usual day', () => upd('settings', { tl: old }));
  },
  reset() {
    const old = day(cur).tl;
    dUp({ tl: null });
    render();
    toast('Back to your usual day', () => dUp({ tl: old }));
  },
  flip(v) {
    step(+v);
  },
  page(v) {
    turn(+v, 0);
  },
  ms(v, el) {
    const [g, i] = v.split('|'),
      x = goal(g).ms.find((y) => y.id === i);
    msUp(g, i, { done: x.done ? 0 : 1 });
    if (!x.done) fly(el, g + i);
    render();
  },
  ok(v) {
    const [g, i] = v.split('|');
    msUp(g, i, { ok: goal(g).ms.find((y) => y.id === i).ok ? 0 : 1 });
    render();
  },
  addms(v) {
    const G = goal(v);
    gUp(v, { ms: [...G.ms, { id: uid(), t: '', d: G.by }] });
    render();
  },
  delms(v) {
    const [g, i] = v.split('|'),
      old = goal(g).ms;
    gUp(g, { ms: old.filter((x) => x.id !== i) });
    render();
    toast('Step removed', () => gUp(g, { ms: old }));
  },
  addact(v) {
    gUp(v, { acts: [...goal(v).acts, { t: '', m: 30, s: '' }] });
    render();
  },
  delact(v) {
    const [g, i] = v.split('|'),
      old = goal(g).acts;
    gUp(g, { acts: old.filter((_, j) => j != i) });
    render();
    toast('Action removed', () => gUp(g, { acts: old }));
  },
  newgoal() {
    const id = uid();
    upd('goal-' + id, { id, own: 1, o: goals().length, t: '', why: '', by: '2027-12-31', ms: [], acts: [] });
    turn(1 + goals().length, 0);
  },
  delgoal(v) {
    gUp(v, { gone: 1 });
    sp = 1;
    half = 0;
    render();
    toast('Goal removed', () => gUp(v, { gone: 0 }));
  },
  delhab(v) {
    const old = habits();
    upd('settings', { hab: old.filter((h) => h.id !== v) });
    render();
    toast('Habit removed', () => upd('settings', { hab: old }));
  },
  log(v) {
    const [s, n] = v.split('|'),
      old = doc('skill-' + s).log || [];
    upd('skill-' + s, { log: [...old, { d: today(), m: +n }] });
    render();
    toast(n + ' minutes logged', () => upd('skill-' + s, { log: old }));
  },
  lvl(v, el) {
    const [s, n] = v.split('|');
    if (+n > 0) fly(el, s + n);
    upd('skill-' + s, { lvl: Math.max(0, Math.min(5, (doc('skill-' + s).lvl || 0) + +n)) });
    render();
  },
  pull() {
    const M = memories();
    let x;
    do x = M[Math.floor(Math.random() * M.length)];
    while (M.length > 1 && x.t === pulled?.t && x.d === pulled?.d);
    pulled = x;
    render();
  },
  met(v) {
    const o = doc(v),
      old = { last: o.last || '', next: o.next || '' };
    upd(v, { last: today(), ...(o.next && o.next <= today() ? { next: '' } : {}) });
    render();
    toast('Marked as met', () => upd(v, old));
  },
  delf(v) {
    upd(v, { gone: 1 });
    render();
    toast('Removed', () => upd(v, { gone: 0 }));
  },
  delno(v) {
    const old = doc('nos').l || [];
    upd('nos', { l: old.filter((_, i) => i != v) });
    render();
    toast('Removed', () => upd('nos', { l: old }));
  },
  copy(v) {
    navigator.clipboard
      .writeText(SIDE[v][1].replace('{day}', nice(add(today(), 7), { weekday: 'long' })))
      .then(
        () => toast('Copied'),
        () => toast('Copy was blocked. Select the text instead'),
      );
  },
  undo() {
    undo?.();
    undo = null;
    $('#toast').hidden = true;
    render();
  },
  shut() {
    $('#dlg').close();
  },
};
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-a]');
  if (b && !flipping) A[b.dataset.a](b.dataset.v, b);
});
const C = {
  async jphoto(e) {
    const f = e.files[0];
    if (!f) return;
    const t = jtab,
      k = jd;
    toast('Adding your photo…');
    try {
      const p = await shrink(f);
      if (view !== 'journal' || t !== jtab || k !== jd)
        return toast('You left that page, so the photo was not added');
      addSt({ k: 'photo', p, w: 36 });
      toast('Photo added. Drag it where you like');
    } catch {
      toast('That photo could not be added. Try a JPG or PNG');
    }
  },
  async mephoto(e) {
    const f = e.files[0];
    if (!f) return;
    toast('Adding your photo…');
    try {
      upd('board', { me: await shrink(f) });
      render();
      toast('There you are');
    } catch {
      toast('That photo could not be added. Try a JPG or PNG');
    }
  },
  fgoal(e) {
    upd('fund', { goal: Math.max(0, +e.value || 0) });
    setTimeout(() => {
      const a = document.activeElement?.id;
      const v = ['fda', 'fdw'].map((i) => $('#' + i)?.value);
      render();
      ['fda', 'fdw'].forEach((i, n) => {
        if ($('#' + i) && v[n]) $('#' + i).value = v[n];
      });
      if (a) document.getElementById(a)?.focus();
    }, 0);
  },
  pick(e) {
    if (e.value) {
      cur = clampY(e.value);
      render();
    }
  },
  yes(e) {
    if (e.value) {
      yes = e.value;
      $('#verdict').textContent = verdict(yes);
    }
  },
  lim(e) {
    upd('settings', { lim: Math.max(0, +e.value || 0) });
    render();
  },
  next(e) {
    upd(e.dataset.g, { next: e.value });
    render();
  },
  msd(e) {
    if (e.value) {
      msUp(e.dataset.g, e.dataset.k, { d: e.value });
      render();
    }
  },
  async img(e) {
    const f = e.files[0],
      id = e.dataset.g;
    if (!f || !assets) return;
    toast('Adding your picture…');
    try {
      const old = doc(id).pic || '';
      upd(id, { pic: await shrink(f) });
      render();
      toast('Picture added', () => upd(id, { pic: old }));
    } catch {
      toast('That picture could not be added. Try a JPG or PNG');
    }
  },
};
const I = {
  bd(e) {
    upd('board', { [e.dataset.k]: e.value });
    if (e.dataset.k === 'line') {
      let l = $('#board .ln');
      if (!l) {
        l = document.createElement('p');
        l.className = 'ln';
        $('#board>.hand').after(l);
      }
      l.textContent = e.value;
    }
  },
  jf(e) {
    upd('day-' + jd, { [e.dataset.k]: e.value });
  },
  fund(e) {
    upd('fund', { t: e.value });
  },
  jq(e) {
    const q = e.value.trim().toLowerCase(),
      l = q
        ? jdays().filter((k) => [day(k).j, day(k).good, day(k).let].join(' ').toLowerCase().includes(q))
        : jdays(jm || today().slice(0, 7));
    $('#jres').innerHTML = l.map(entry).join('') || '<p class="dim">Nothing found.</p>';
  },
  tnote(e) {
    upd('topic-' + e.dataset.g, { [e.dataset.k]: e.value });
  },
  energy(e) {
    $('#ev').textContent = e.value + '%';
    $('#em').textContent = energyText(+e.value);
  },
  gf(e) {
    if (e.value || e.dataset.k === 'why') gUp(e.dataset.g, { [e.dataset.k]: e.value });
  },
  mst(e) {
    msUp(e.dataset.g, e.dataset.k, { t: e.value });
  },
  act(e) {
    gUp(e.dataset.g, {
      acts: goal(e.dataset.g).acts.map((x, i) => (i == e.dataset.k ? { ...x, t: e.value, s: '' } : x)),
    });
  },
  skill(e) {
    const st = [...(doc('skill-' + e.dataset.g).steps || ['', '', '', '', ''])];
    st[e.dataset.k] = e.value;
    upd('skill-' + e.dataset.g, { steps: st });
  },
  rv1(e) {
    upd('week-' + monday(today()), { a: e.value });
  },
  rv2(e) {
    upd('week-' + monday(today()), { b: e.value });
  },
  rv3(e) {
    upd('week-' + monday(today()), { c: e.value });
  },
  letter(e) {
    upd('letter', { t: e.value });
  },
};
C.energy = (e) => {
  dUp({ energy: +e.value });
  render();
  $('#energy').focus();
};
document.addEventListener('input', (e) => I[e.target.dataset?.c]?.(e.target));
document.addEventListener('change', (e) => C[e.target.dataset?.c]?.(e.target));
document.addEventListener('submit', (e) => {
  const f = e.target.dataset.f;
  if (!f) return;
  e.preventDefault();
  const t = e.target.t.value.trim();
  if (!t) return;
  if (f === 'mem') {
    const k = view === 'today' ? cur : today();
    upd('day-' + k, { mem: [...(day(k).mem || []), { t, w: e.target.w.value }] });
    fly($('button', e.target), 'mem' + t);
  }
  if (f === 'hab') upd('settings', { hab: [...habits(), { id: uid(), t }] });
  if (f === 'skill') upd('skill-' + uid(), { own: 1, t, lvl: 0 });
  if (f === 'read') upd('read-' + uid(), { t });
  if (f === 'fund') {
    const n = +e.target.a.value;
    if (!(n > 0)) return;
    upd('fund', {
      log: [...(doc('fund').log || []), { d: today(), a: e.submitter?.value === 'out' ? -n : n, w: t }],
    });
  }
  if (f === 'topic') {
    const id = uid();
    upd('topic-' + id, { own: 1, t });
    topic = id;
  }
  if (f === 'friend') upd('friend-' + uid(), { n: t });
  if (f === 'no') upd('nos', { l: [...(doc('nos').l || []), t] });
  e.target.reset();
  render();
});
document.addEventListener('keydown', (e) => {
  if (!sel || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || $('#dlg').open) return;
  const el = itEl(sel),
    d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
  if (d) {
    e.preventDefault();
    el.style.left = parseFloat(el.style.left) + d[0] + 'cqw';
    el.style.top = Math.max(0, parseFloat(el.style.top) + d[1]) + 'cqw';
    saveIt(el);
  } else if (e.key === 'Escape') pick(null);
  else if ((e.key === 'Delete' || e.key === 'Backspace') && !$('#tdel').hidden) A.tl('del');
});
document.addEventListener('keydown', (e) => {
  if (view !== 'book' || /INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || $('#dlg').open) return;
  if (e.key === 'ArrowRight') step(1);
  if (e.key === 'ArrowLeft') step(-1);
  if (e.key === 'Enter' && e.target.classList.contains('cover')) step(1);
});
let wasOne = one();
addEventListener('resize', () => {
  if (one() !== wasOne) {
    wasOne = one();
    half = 0;
    if (view === 'book' || view === 'journal') soft();
  }
  pilX = null;
  pill();
});
document.fonts?.ready.then(() => {
  pilX = null;
  pill();
});
const route = () => {
  const h = location.hash.slice(1);
  if (V[h] && h !== view)
    swap(() => {
      view = h;
      render();
    }, h);
};
addEventListener('hashchange', route);
let last = today();
setInterval(() => {
  const t = today();
  if (t !== last) {
    if (cur === last) cur = t;
    last = t;
    soft();
  } else if (view === 'today') hero();
}, 60000);
if (V[location.hash.slice(1)]) view = location.hash.slice(1);
render();
connect();
{
  let k = '';
  try {
    k = localStorage.getItem('np-open');
  } catch {}
  if (view === 'today' && k !== real() && !document.hidden) {
    try {
      localStorage.setItem('np-open', real());
    } catch {}
    open27();
  } else enter();
}
