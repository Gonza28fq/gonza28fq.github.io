import {
  EN, ES_JS, ITCH_URL, WORK_CASES, STAGES, WORK_MORE, CARDS, GAME_GALLERY, AUTOMATIONS, OTHERS,
  DOCS, PRINCIPLES, BADGES, DEGREES, STACK, MCP_GROUPS, MCP_ASKS, CLASSES,
} from './content.js';
import { REAL_TRACE } from './trace-data.js';
import { initNarrator } from './narrator.js';
import { initField } from './field.js';

const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ── Idioma ─────────────────────────────────────────────────────────
const ES = { ...ES_JS };
$$('[data-i18n]').forEach((el) => { ES[el.dataset.i18n] = el.textContent; });
$$('[data-i18n-html]').forEach((el) => { ES[el.dataset.i18nHtml] = el.innerHTML; });

let lang = (() => {
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'es' || q === 'en') return q;
  try { const saved = localStorage.getItem('lang'); if (saved === 'es' || saved === 'en') return saved; } catch (e) { /* sin storage */ }
  return navigator.language?.toLowerCase().startsWith('en') ? 'en' : 'es';
})();
const L = (v) => (v && typeof v === 'object' && !Array.isArray(v) ? (v[lang] ?? v.es) : v);
const t = (key) => (lang === 'en' ? EN[key] : ES[key]) ?? ES[key] ?? key;

function applyLang() {
  document.documentElement.lang = lang;
  $$('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$('[data-i18n-html]').forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$('[data-cv]').forEach((a) => { a.href = lang === 'en' ? 'Gonzalo_Iv%C3%A1n_Pedraza_Resume.pdf' : 'Gonzalo_Pedraza_Developer.pdf'; });
  $$('[data-doc-img]').forEach((img) => { img.src = L(DOCS.find((d) => d.id === img.dataset.docImg).img); });
  renderAll();
  relatoLang?.();
}
let relatoLang = null;
$('.lang').addEventListener('click', () => {
  lang = lang === 'es' ? 'en' : 'es';
  try { localStorage.setItem('lang', lang); } catch (e) { /* sin storage */ }
  applyLang();
});

// ── Navegación ─────────────────────────────────────────────────────
const nav = $('[data-nav]');
const onScroll = () => nav.classList.toggle('is-scrolled', scrollY > 20);
addEventListener('scroll', onScroll, { passive: true });
onScroll();
const navLinks = $$('.nav__links a');
const sectionObs = new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) navLinks.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${e.target.id}`));
  }
}, { rootMargin: '-45% 0px -50% 0px' });
$$('main > section[id]').forEach((s) => sectionObs.observe(s));

// ── Aparición ──────────────────────────────────────────────────────
const revealObs = new IntersectionObserver((entries) => {
  for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); revealObs.unobserve(e.target); }
}, { rootMargin: '0px 0px -8% 0px' });
const watchReveal = (root = document) => $$('.reveal:not(.is-in)', root).forEach((el) => revealObs.observe(el));

/** Corre fn cuando el elemento entra en pantalla (una vez). */
function whenVisible(el, fn, threshold = 0.35) {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { io.disconnect(); fn(); }
  }, { threshold });
  io.observe(el);
}

// ── Traza en vivo (hero) ───────────────────────────────────────────
const traceEl = $('.trace');
const traceRows = $('.trace__rows');
let traceTimer = 0;
function playTrace() {
  clearTimeout(traceTimer);
  traceEl.classList.remove('is-done');
  traceRows.innerHTML = '';
  const tx = $('.trace__tx');
  tx.href = `https://preprod.cardanoscan.io/transaction/${REAL_TRACE.txHash}`;
  tx.textContent = `tx ${REAL_TRACE.txHash.slice(0, 10)}… ↗`;
  const ev = REAL_TRACE.events;
  let i = 0;
  const next = () => {
    if (i >= ev.length) { traceEl.classList.add('is-done'); return; }
    const e = ev[i];
    const li = document.createElement('li');
    const cls = e.step.startsWith('ai_') ? 'ai' : (e.step === 'decision' || e.step === 'submit') ? 'fin' : '';
    li.innerHTML = `<span class="seq">${String(i).padStart(2, '0')}</span><span class="step ${cls}">${esc(e.step)}</span><span class="hash">${e.prev.slice(0, 4)}→<b>${e.hash}</b></span>`;
    traceRows.append(li);
    while (traceRows.children.length > 16) traceRows.firstElementChild.remove();
    const gap = i + 1 < ev.length ? ev[i + 1].t - e.t : 0;
    i += 1;
    traceTimer = setTimeout(next, REDUCED ? 0 : Math.min(650, Math.max(110, gap)));
  };
  next();
}
$('.trace__replay').addEventListener('click', playTrace);
playTrace();

// ── Producción: expedientes ────────────────────────────────────────
function rowsTable(rows) {
  return `<table class="ba"><thead><tr><th></th><th>${t('work.before')}</th><th>${t('work.after')}</th><th></th></tr></thead><tbody>${
    rows.map((r) => `<tr><td>${esc(L(r.label))}</td><td class="before">${esc(L(r.before))}</td><td class="after">${esc(L(r.after))}</td><td class="delta">${esc(L(r.delta) ?? '')}</td></tr>`).join('')
  }</tbody></table>`;
}

function pieceHTML(c) {
  if (c.piece === 'stages') {
    return `<div class="stages" data-stages>
      <div class="stages__tabs" role="tablist">${STAGES.map((s, i) => `<button role="tab" type="button" aria-selected="${i === 2}" data-stage="${i}">${esc(L(s.when))}<b>${esc(L(s.title))}</b></button>`).join('')}</div>
      <div class="stages__panel" role="tabpanel"></div></div>`;
  }
  if (c.piece === 'diagram') {
    const d = DOCS.find((x) => x.id === c.doc);
    return `<button class="docthumb" type="button" data-open-doc="${d.id}"><img src="${L(d.img)}" alt="" loading="lazy"><span>${t('diagram.open')}</span></button>`;
  }
  if (c.piece === 'ratelimit') {
    return `<div class="rl" data-rl>
      ${['burst', 'spaced'].map((k) => `<div class="rl__lane" data-lane="${k}"><div class="rl__label"><b>${t(`rl.${k}`)}</b><span class="rl__count"><span class="ok">0</span> ${t('rl.ok')} · <span class="bad">0</span> ${t('rl.blocked')}</span></div><div class="rl__track"></div></div>`).join('')}
      <p class="rl__note">${t('rl.note')}</p></div>`;
  }
  if (c.piece === 'bars') {
    return `<div class="bars" data-bars>
      <div class="bars__row"><span><b>${t('work.before')}</b><b>9,1</b></span><div class="bars__track"><div class="bars__fill" data-w="100"></div></div></div>
      <div class="bars__row"><span><b>${t('work.after')}</b><b>2,7</b></span><div class="bars__track"><div class="bars__fill now" data-w="29.7"></div></div></div>
      <div class="bars__msgs">${Array.from({ length: 9 }, (_, i) => `<i class="${i < 3 ? 'kept' : ''}"></i>`).join('')}</div></div>`;
  }
  return '';
}

function renderCases() {
  const root = $('[data-cases]');
  root.innerHTML = WORK_CASES.map((c, i) => `
    <article class="case reveal" id="case-${c.id}">
      <aside class="case__meta">
        <span class="case__num">0${i + 1}</span>
        <span class="stamp stamp--${c.status.kind}">${esc(L(c.status))}</span>
        <span class="case__area">${esc(L(c.area))}</span>
        <span class="case__period">${esc(L(c.period))}</span>
        <ul class="chips">${c.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
      </aside>
      <div class="case__main">
        <div>
          <h3 class="case__title">${esc(L(c.title))}</h3>
          <p class="case__summary">${esc(L(c.summary))}</p>
          ${rowsTable(c.rows)}
          ${c.note ? `<p class="case__note">* ${esc(L(c.note))}</p>` : ''}
          ${c.details ? `<details class="case__more"><summary>${t('work.details')}</summary><ul>${L(c.details).map((d) => `<li>${esc(d)}</li>`).join('')}</ul></details>` : ''}
        </div>
        <div class="case__piece">${pieceHTML(c)}</div>
      </div>
    </article>`).join('');
  initStages();
  initRateLimit();
  initBars();
}

// Etapas del agente
let stagesTimer = 0;
function initStages() {
  const box = $('[data-stages]');
  if (!box) return;
  const panel = $('.stages__panel', box);
  const families = lang === 'en' ? ['Case', 'Services', 'Process', 'Signature', 'Code'] : ['Trámite', 'Terceros', 'Proceso', 'Firma', 'Código'];
  const show = (i) => {
    $$('[data-stage]', box).forEach((b) => b.setAttribute('aria-selected', String(Number(b.dataset.stage) === i)));
    const s = STAGES[i];
    panel.innerHTML = `<p>${esc(L(s.text))}</p><ul class="chips">${s.chips.map((c) => `<li>${esc(c)}</li>`).join('')}</ul>${
      i === 2 ? `<div class="tools-viz">${families.map((f) => `<span>${f}</span>`).join('')}</div>` : ''}`;
    clearInterval(stagesTimer);
    if (i === 2 && !REDUCED) {
      const spans = $$('.tools-viz span', panel);
      stagesTimer = setInterval(() => {
        spans.forEach((sp) => sp.classList.toggle('on', Math.random() < 0.45));
      }, 900);
    }
  };
  box.addEventListener('click', (e) => { const b = e.target.closest('[data-stage]'); if (b) show(Number(b.dataset.stage)); });
  show(2);
}

// Simulación: ráfaga vs. espaciado de 250 ms
let rlStop = null;
function initRateLimit() {
  if (rlStop) rlStop();
  const box = $('[data-rl]');
  if (!box) return;
  const lanes = ['burst', 'spaced'].map((k) => {
    const el = $(`[data-lane="${k}"]`, box);
    return { k, track: $('.rl__track', el), ok: $('.ok', el), bad: $('.bad', el), dots: [], queue: [], last: -1e9, nOk: 0, nBad: 0, lastRelease: -1e9 };
  });
  const TRAVEL = 1300, GAP = 250, WAVE = 2000, PER_WAVE = 6;
  let raf = 0, running = false, lastWave = -1e9;
  const spawn = (lane, now) => {
    const dot = document.createElement('i');
    dot.className = 'rl__dot';
    lane.track.append(dot);
    lane.dots.push({ el: dot, born: now, state: 'fly' });
  };
  const frame = (now) => {
    if (now - lastWave > WAVE) {
      lastWave = now;
      for (let i = 0; i < PER_WAVE; i++) setTimeout(() => spawn(lanes[0], performance.now()), i * 25);
      lanes[1].queue.push(...Array(PER_WAVE).fill(0));
    }
    const sp = lanes[1];
    if (sp.queue.length && now - sp.lastRelease >= GAP) { sp.queue.shift(); sp.lastRelease = now; spawn(sp, now); }
    for (const lane of lanes) {
      const w = lane.track.clientWidth - 54 - 10;
      for (const d of lane.dots) {
        const p = Math.min(1, (now - d.born) / TRAVEL);
        d.el.style.transform = `translateX(${p * w}px)`;
        if (p >= 1 && d.state === 'fly') {
          // El BCRA ve la separación con la que salieron las consultas.
          const allowed = d.born - lane.last >= GAP * 0.8;
          if (allowed) { lane.last = d.born; lane.nOk += 1; d.state = 'ok'; d.el.classList.add('ok'); } else { lane.nBad += 1; d.state = 'bad'; d.el.classList.add('bad'); }
          d.done = now;
          lane.ok.textContent = lane.nOk; lane.bad.textContent = lane.nBad;
        }
        if (d.done && now - d.done > 500) { d.el.style.opacity = String(Math.max(0, 1 - (now - d.done - 500) / 300)); }
      }
      lane.dots = lane.dots.filter((d) => { if (d.done && now - d.done > 800) { d.el.remove(); return false; } return true; });
    }
    if (running) raf = requestAnimationFrame(frame);
  };
  const io = new IntersectionObserver((entries) => {
    const vis = entries.some((e) => e.isIntersecting);
    if (vis && !running && !REDUCED) { running = true; raf = requestAnimationFrame(frame); }
    if (!vis && running) { running = false; cancelAnimationFrame(raf); }
  }, { threshold: 0.2 });
  io.observe(box);
  rlStop = () => { running = false; cancelAnimationFrame(raf); io.disconnect(); };
}

function initBars() {
  const box = $('[data-bars]');
  if (!box) return;
  whenVisible(box, () => $$('.bars__fill', box).forEach((f) => { f.style.width = `${f.dataset.w}%`; }));
}

function renderMore() {
  const root = $('[data-more]');
  root.innerHTML = WORK_MORE.map((w) => `
    <li class="ledger__item reveal">
      <button class="ledger__row" type="button" aria-expanded="false">
        <span class="stamp stamp--${w.status.kind}">${esc(L(w.status))}</span>
        <span class="ledger__title">${esc(L(w.title))}</span>
        <span class="ledger__metric">${esc(w.metric)}</span>
        <span class="ledger__icon" aria-hidden="true">+</span>
      </button>
      <div class="ledger__body"><div><p>${esc(L(w.text))}</p><ul class="chips">${w.tags.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div></div>
    </li>`).join('');
  root.onclick = (e) => {
    const b = e.target.closest('.ledger__row');
    if (!b) return;
    const item = b.parentElement;
    const open = !item.classList.contains('is-open');
    item.classList.toggle('is-open', open);
    b.setAttribute('aria-expanded', String(open));
  };
}

// ── Dos Llaves: revisión real ──────────────────────────────────────
function renderReview() {
  const R = REAL_TRACE;
  const body = $('[data-review] .review__body');
  const turns = R.agent.filter((s) => s.kind === 'turn');
  const results = Object.fromEntries(R.agent.filter((s) => s.kind === 'result').map((s) => [s.name, s.output]));
  const calls = R.agent.filter((s) => s.kind === 'call');
  const summary = (name) => {
    const o = results[name] || {};
    if (name === 'owner_history') return `count ${o.count} · last: ${o.last}`;
    if (name === 'destination_profile') return `on-chain ${Math.round(o.onChain?.ada ?? 0)} ADA · allowlisted ${o.allowlisted}`;
    if (name === 'owner_policy') return `limit ${o.dailyLimitAda} ADA · used ${o.usedLast24hAda}`;
    return '';
  };
  const turnBox = (tn) => `<div class="flow__box turn" data-seq>${t('dl.turn')} ${tn.turn} · <b>${tn.stop}</b> · in ${tn.in} · out ${tn.out}${tn.cache ? ` · cache ${tn.cache}` : ''}</div>`;
  const seconds = (R.durationMs / 1000).toFixed(1).replace('.', lang === 'es' ? ',' : '.');
  body.innerHTML = `
    <p class="review__reason"><small>${t('dl.reason')}</small>“${esc(R.reason)}” · ${R.ada} ADA</p>
    <div class="flow">
      <span class="flow__t">T1</span>${turnBox(turns[0])}
      <span class="flow__t">∥</span>
      <div><div class="flow__tools">${calls.map((c) => `<div class="flow__tool" data-seq><b>${esc(c.name)}</b><span>${esc(summary(c.name))}</span></div>`).join('')}</div></div>
      <span class="flow__t">T2</span>${turnBox(turns[1])}
    </div>
    <div class="verdict" data-seq>
      <div class="verdict__top"><b>✓ ${t('dl.approved')}</b><span class="stamp stamp--test">risk: ${esc(R.risk)}</span></div>
      <p>${esc(R.rationale)}</p>
      <small class="fine">${t('dl.signals')}:</small>
      <ul>${R.signals.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
      <div class="verdict__meta">
        <span>${esc(R.model)}</span><span>${R.turns} turns · ${R.toolCalls} ${t('dl.parallel')}</span><span>${seconds} s</span><span>${t('dl.cost')}</span>
        <span>${R.events.length} events · hash chain ✓</span>
        <a href="https://preprod.cardanoscan.io/transaction/${R.txHash}" target="_blank" rel="noopener">tx ${R.txHash.slice(0, 10)}… ↗</a>
      </div>
    </div>`;
  const seq = $$('[data-seq]', body);
  if (REDUCED) { seq.forEach((s) => s.classList.add('on')); return; }
  whenVisible(body, () => seq.forEach((s, i) => setTimeout(() => s.classList.add('on'), 250 + i * 420)), 0.3);
}

// ── Juego ──────────────────────────────────────────────────────────
function renderGame() {
  const cta = $('[data-game-cta]');
  cta.innerHTML = ITCH_URL
    ? `<a class="btn btn--solid" href="${esc(ITCH_URL)}" target="_blank" rel="noopener">${t('game.play')} ↗</a>`
    : `<span class="btn btn--line" aria-disabled="true">${t('game.soon')}</span>`;
  $('[data-game-gallery]').innerHTML = GAME_GALLERY.map((g, i) => `<li><button type="button" data-shot="${i}" aria-label="${esc(L(g.label))}"><img src="${g.src.replace('.jpg', '-thumb.jpg')}" alt="" loading="lazy"><span>${esc(L(g.label))}</span></button></li>`).join('');
  $('[data-game-gallery]').onclick = (e) => {
    const b = e.target.closest('[data-shot]');
    if (b) openViewer({ src: GAME_GALLERY[b.dataset.shot].src, title: L(GAME_GALLERY[b.dataset.shot].label) });
  };
}


// ── MCP: explorador de tools y preguntas de ejemplo ────────────────
let mcpTab = 0;
function renderMcp() {
  const tabs = $('[data-mcp-tabs]');
  const list = $('[data-mcp-list]');
  tabs.innerHTML = MCP_GROUPS.map((g, i) => `<button type="button" role="tab" aria-selected="${i === mcpTab}" data-g="${i}">${esc(L(g.name))}<small>${g.tools.length}</small></button>`).join('');
  list.innerHTML = MCP_GROUPS[mcpTab].tools.map(([n, d], i) => `<li style="--i:${i}"><code>${esc(n)}</code><span>${esc(L(d))}</span></li>`).join('');
  tabs.onclick = (e) => { const b = e.target.closest('[data-g]'); if (b) { mcpTab = Number(b.dataset.g); renderMcp(); } };
}
let askTimer = 0;
function playAsks() {
  clearTimeout(askTimer);
  const el = $('.ask__text');
  const asks = MCP_ASKS[lang];
  let q = 0, c = 0, dir = 1;
  if (REDUCED) { el.textContent = asks[0]; return; }
  const tick = () => {
    const txt = asks[q];
    c += dir;
    el.textContent = txt.slice(0, c);
    let wait = dir > 0 ? 38 : 14;
    if (dir > 0 && c >= txt.length) { dir = -1; wait = 2200; }
    else if (dir < 0 && c <= 0) { dir = 1; q = (q + 1) % asks.length; wait = 350; }
    askTimer = setTimeout(tick, wait);
  };
  tick();
}
document.addEventListener('click', async (e) => {
  const b = e.target.closest('[data-copy-cmd]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copyCmd); } catch (err) { /* sin portapapeles */ }
  toast.textContent = t('mcp.copied');
  toast.classList.add('is-on');
  setTimeout(() => toast.classList.remove('is-on'), 1600);
});

// ── Clases interactivas ────────────────────────────────────────────
function renderClasses() {
  $('[data-classes]').innerHTML = CLASSES.map((c, i) => `
    <a class="class reveal" href="clases/${lang === 'en' ? 'en/' : ''}${c.file}.html" target="_blank" rel="noopener" style="--c:${c.color}">
      <span class="class__img"><img src="clases/img/${c.file}.jpg" alt="" loading="lazy" width="800" height="600"></span>
      <span class="class__body">
        <span class="class__meta"><span>${esc(L(c.tag))}</span><span>${c.steps} ${t('classes.steps')}</span></span>
        <b class="class__title">${esc(L(c.title))}</b>
        <span class="class__text">${esc(L(c.text))}</span>
        <span class="link">${t('classes.open')} ↗</span>
      </span>
    </a>`).join('');
}

// ── Tarjetas, automatizaciones, otros ──────────────────────────────
function renderCards() {
  $('[data-cards]').innerHTML = CARDS.map((c, ci) => `
    <article class="card reveal">
      <button class="card__img" type="button" data-card="${ci}" data-i="0" aria-label="${t('projects.zoom')}"><img src="${c.img}" alt="${esc(c.name)}" loading="lazy"></button>
      <div class="card__body">
        <span class="card__kind"><span>${esc(L(c.kind))}</span><span>${c.year}</span></span>
        <h3 class="card__name">${esc(c.name)}</h3>
        <p class="card__desc">${esc(L(c.desc))}</p>
        ${c.gallery ? `<div class="card__thumbs">${c.gallery.map((g, i) => `<button type="button" data-card="${ci}" data-i="${i}" aria-label="${esc(L(g.label))}"><img src="${g.thumb || g.src.replace('.jpg', '-thumb.jpg')}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
        ${c.note ? `<p class="fine">${esc(L(c.note))}</p>` : ''}
        <ul class="chips">${c.stack.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
        <div class="card__links">
          <a class="link" href="${c.live}" target="_blank" rel="noopener">${esc(L(c.liveLabel))} ↗</a>
          ${c.repo ? `<a class="link" href="${c.repo}" target="_blank" rel="noopener">GitHub ↗</a>` : ''}
        </div>
      </div>
    </article>`).join('');
  $('[data-cards]').onclick = (e) => {
    const b = e.target.closest('[data-card]');
    if (!b) return;
    const c = CARDS[b.dataset.card];
    const g = c.gallery?.[b.dataset.i];
    openViewer({ src: g ? g.src : c.img, title: g ? `${c.name} · ${L(g.label)}` : c.name });
  };

  $('[data-auto]').innerHTML = AUTOMATIONS.map((a) => `
    <article class="auto__item reveal">
      <h4>${esc(L(a.name))}</h4>
      <p>${esc(L(a.pitch))}</p>
      <div class="pipe">${a.flow.map((f) => `<span>${esc(f)}</span>`).join('<i>→</i>')}</div>
      <a class="link" href="${a.repo}" target="_blank" rel="noopener">GitHub ↗</a>
    </article>`).join('');

  $('[data-others]').innerHTML = OTHERS.map((o) => `
    <li class="reveal"><b>${esc(L(o.name))}</b><span class="y">${o.year}</span><span class="w">${esc(L(o.what))}</span><span class="s">${esc(o.stack)}</span>
      <span class="l"><a class="link" href="${o.href}" target="_blank" rel="noopener">GitHub ↗</a>${o.doc ? `<a class="link" href="${o.doc}" target="_blank" rel="noopener">PDF ↗</a>` : ''}</span></li>`).join('');
}

// ── Diagramas ──────────────────────────────────────────────────────
function renderDocs() {
  $('[data-docs]').innerHTML = DOCS.map((d) => `
    <article class="doc reveal">
      <button class="doc__view" type="button" data-open-doc="${d.id}" aria-label="${t('docs.open')}: ${esc(L(d.title))}">
        <img src="${L(d.img)}" alt="" loading="lazy"><span class="doc__lanes">${esc(d.tag)}</span>
      </button>
      <div class="doc__body">
        <h3>${esc(L(d.title))}</h3>
        <p>${esc(L(d.text))}</p>
        <div class="doc__actions">
          <button class="link" type="button" data-open-doc="${d.id}">${t('docs.open')} ↗</button>
          <a class="link" href="${d.file}" download>${t('docs.download')}</a>
        </div>
      </div>
    </article>`).join('');
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open-doc]');
  if (!b) return;
  const d = DOCS.find((x) => x.id === b.dataset.openDoc);
  if (d) openViewer({ src: L(d.img), title: L(d.title), file: d.file });
});
document.addEventListener('click', (e) => {
  const f = e.target.closest('[data-zoom]');
  if (f) openViewer({ src: f.dataset.zoom, title: 'Dos Llaves' });
});

// ── Sobre mí, aprendizaje ──────────────────────────────────────────
function renderAbout() {
  $('[data-principles]').innerHTML = PRINCIPLES.map((p) => `<li class="reveal"><b>${esc(L(p.title))}</b><p>${esc(L(p.text))}</p></li>`).join('');
  $('[data-badges]').innerHTML = BADGES.map((b) => `<li><a href="${b.verify}" target="_blank" rel="noopener"><img src="assets/img/badges/${b.slug}.png" alt="" loading="lazy"><span>${esc(b.title)}</span><small>${t('certs.verify')} ↗</small></a></li>`).join('');
  $('[data-degrees]').innerHTML = DEGREES.map((d, i) => `<li><span>${esc(L(d.title))}</span><button type="button" data-degree="${i}">${t('certs.qr')}</button></li>`).join('');
  $('[data-degrees]').onclick = (e) => { const b = e.target.closest('[data-degree]'); if (b) openViewer({ src: DEGREES[b.dataset.degree].qr, title: L(DEGREES[b.dataset.degree].title) }); };
  $('[data-stack]').innerHTML = STACK.map((s) => `<dt>${esc(L(s.group))}</dt><dd>${s.items.map(esc).join(' · ')}</dd>`).join('');
}

// ── Visor con zoom ─────────────────────────────────────────────────
const viewer = $('.viewer');
const stage = $('.viewer__stage');
const vimg = $('img', stage);
const view = { s: 1, x: 0, y: 0, fit: 1 };
let lastFocus = null;
const applyView = () => { vimg.style.transform = `translate(${view.x}px, ${view.y}px) scale(${view.s})`; };
let viewKind = 'doc';
function fitView() {
  const r = stage.getBoundingClientRect();
  const w = vimg.naturalWidth || 1, h = vimg.naturalHeight || 1;
  view.fit = Math.min(r.width / w, r.height / h) * 0.96;
  view.s = view.fit;
  // En un celular vertical una foto apaisada queda como una franja: la abrimos ocupando
  // buena parte del alto y se recorre arrastrando.
  if (viewKind === 'photo' && r.width / r.height < 0.8 && w / h > 1.1) view.s = (r.height * 0.62) / h;
  view.x = (r.width - w * view.s) / 2;
  view.y = (r.height - h * view.s) / 2;
  applyView();
}
function zoomAt(factor, cx, cy) {
  const ns = Math.min(Math.max(view.s * factor, view.fit * 0.6), Math.max(1.5, view.fit * 8));
  const k = ns / view.s;
  view.x = cx - (cx - view.x) * k;
  view.y = cy - (cy - view.y) * k;
  view.s = ns;
  applyView();
}
function openViewer({ src, title, file }) {
  lastFocus = document.activeElement;
  viewKind = file ? 'doc' : 'photo';
  $('.viewer__title').textContent = title || '';
  const dl = $('.viewer__dl');
  dl.hidden = !file;
  if (file) dl.href = file;
  vimg.onload = fitView;
  vimg.src = src;
  viewer.hidden = false;
  document.body.style.overflow = 'hidden';
  $('.viewer__close').focus();
  if (vimg.complete && vimg.naturalWidth) fitView();
}
function closeViewer() {
  viewer.hidden = true;
  document.body.style.overflow = '';
  vimg.removeAttribute('src');
  lastFocus?.focus();
}
$('.viewer__close').addEventListener('click', closeViewer);
viewer.addEventListener('click', (e) => {
  const z = e.target.closest('[data-z]');
  if (!z) return;
  const r = stage.getBoundingClientRect();
  if (z.dataset.z === 'fit') fitView(); else zoomAt(z.dataset.z === '+' ? 1.4 : 1 / 1.4, r.width / 2, r.height / 2);
});
stage.addEventListener('wheel', (e) => {
  e.preventDefault();
  const r = stage.getBoundingClientRect();
  zoomAt(Math.exp(-e.deltaY * 0.0015), e.clientX - r.left, e.clientY - r.top);
}, { passive: false });
const pointers = new Map();
let pinch = 0;
stage.addEventListener('pointerdown', (e) => { stage.setPointerCapture(e.pointerId); pointers.set(e.pointerId, { x: e.clientX, y: e.clientY }); stage.classList.add('is-dragging'); });
stage.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId)) return;
  const prev = pointers.get(e.pointerId);
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (pointers.size === 2) {
    const [a, b] = [...pointers.values()];
    const d = Math.hypot(a.x - b.x, a.y - b.y);
    const r = stage.getBoundingClientRect();
    if (pinch) zoomAt(d / pinch, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top);
    pinch = d;
    return;
  }
  view.x += e.clientX - prev.x;
  view.y += e.clientY - prev.y;
  applyView();
});
// Doble toque o doble clic: alterna entre la vista completa y un acercamiento en ese punto.
let lastTap = 0;
function toggleZoom(cx, cy) {
  if (view.s > view.fit * 1.3) fitView(); else zoomAt(Math.max(2.5, (view.fit * 2.5) / view.s), cx, cy);
}
stage.addEventListener('dblclick', (e) => { const r = stage.getBoundingClientRect(); toggleZoom(e.clientX - r.left, e.clientY - r.top); });
stage.addEventListener('pointerup', (e) => {
  if (e.pointerType !== 'touch') return;
  const now = performance.now();
  if (now - lastTap < 300) { const r = stage.getBoundingClientRect(); toggleZoom(e.clientX - r.left, e.clientY - r.top); lastTap = 0; } else lastTap = now;
});
const endPointer = (e) => { pointers.delete(e.pointerId); pinch = 0; if (!pointers.size) stage.classList.remove('is-dragging'); };
stage.addEventListener('pointerup', endPointer);
stage.addEventListener('pointercancel', endPointer);
addEventListener('keydown', (e) => {
  if (viewer.hidden) return;
  if (e.key === 'Escape') closeViewer();
  if (e.key === '+' || e.key === '=') zoomAt(1.3, stage.clientWidth / 2, stage.clientHeight / 2);
  if (e.key === '-') zoomAt(1 / 1.3, stage.clientWidth / 2, stage.clientHeight / 2);
});
addEventListener('resize', () => { if (!viewer.hidden) fitView(); });

// ── Copiar email ───────────────────────────────────────────────────
const toast = $('.toast');
$('[data-copy]').addEventListener('click', async (e) => {
  try { await navigator.clipboard.writeText(e.currentTarget.dataset.copy); } catch (err) { /* sin portapapeles */ }
  toast.textContent = t('contact.copied');
  toast.classList.add('is-on');
  setTimeout(() => toast.classList.remove('is-on'), 1600);
});

// ── Todo junto ─────────────────────────────────────────────────────
function renderAll() {
  renderCases();
  renderMore();
  renderReview();
  renderGame();
  renderMcp();
  playAsks();
  renderCards();
  renderClasses();
  renderDocs();
  renderAbout();
  $$('.reveal').forEach((el) => { if (el.getBoundingClientRect().top < innerHeight) el.classList.add('is-in'); });
  watchReveal();
}
applyLang();
relatoLang = initNarrator(() => lang);
initField($('.hero__field'), () => lang);
