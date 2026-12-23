// ════════════════════════════════════════════════════════════════
// El relator: un agente que cuenta el sitio mientras se recorre.
// Cada línea resume lo que ya dice la sección (no agrega datos).
// La voz es opcional: audio pregenerado con Piper (Daniela en
// español, LJSpeech en inglés), guardado en assets/audio/relato.
// ════════════════════════════════════════════════════════════════

export const RELATO = {
  top: {
    es: 'Registro abierto. Esto es lo que construyó Gonzalo: sistemas que dejan evidencia.',
    en: 'Log open. This is what Gonzalo has built: systems that leave evidence.',
  },
  produccion: {
    es: 'Cuatro sistemas funcionan hoy en producción. Cada número sale de una medición.',
    en: 'Four systems are running in production today. Every number comes from a measurement.',
  },
  proyectos: {
    es: 'Lo que hizo por su cuenta se puede abrir, jugar o verificar.',
    en: 'What he built on his own can be opened, played or verified.',
  },
  diagramas: {
    es: 'Antes del código, carriles: quién hace qué, qué dato nace y dónde están los límites.',
    en: 'Before the code, swimlanes: who does what, which data is created and where the limits are.',
  },
  clases: {
    es: 'En su tiempo libre enseña inteligencia artificial con escenas que se recorren.',
    en: 'In his free time he teaches artificial intelligence with scenes you can walk through.',
  },
  'sobre-mi': {
    es: 'El software termina recién cuando quien lo usa deja de pensar en él.',
    en: 'Software is only finished when the person using it stops thinking about it.',
  },
  aprendizaje: {
    es: 'Aprendizaje que se puede verificar.',
    en: 'Learning you can verify.',
  },
  contacto: {
    es: 'Fin del registro. La conversación queda abierta.',
    en: 'End of log. The conversation stays open.',
  },
};

const ORDER = Object.keys(RELATO);
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function initNarrator(getLang) {
  const box = document.createElement('aside');
  box.className = 'narrator';
  box.setAttribute('aria-label', 'Relato');
  box.innerHTML = `
    <div class="narrator__head">
      <span class="narrator__orb" aria-hidden="true"><i></i><i></i><i></i></span>
      <b class="narrator__who"></b>
      <span class="narrator__idx"></span>
      <button type="button" class="narrator__voice" aria-pressed="false"></button>
      <button type="button" class="narrator__fold" aria-expanded="true"></button>
    </div>
    <p class="narrator__line" aria-live="polite"><span></span><i class="narrator__caret" aria-hidden="true"></i></p>`;
  document.body.append(box);

  const line = box.querySelector('.narrator__line span');
  const idx = box.querySelector('.narrator__idx');
  const who = box.querySelector('.narrator__who');
  const voiceBtn = box.querySelector('.narrator__voice');
  const foldBtn = box.querySelector('.narrator__fold');
  const audio = new Audio();
  audio.preload = 'none';

  let current = 'top';
  let typing = 0;
  let idle = 0;
  let voice = false;
  try {
    voice = localStorage.getItem('relato-voz') === '1';
    if (localStorage.getItem('relato-plegado') === '1') box.classList.add('is-folded');
  } catch (e) { /* sin storage */ }

  const labels = () => (getLang() === 'en'
    ? { who: 'narrator', on: 'voice on', off: 'listen', fold: 'hide', open: 'narrator' }
    : { who: 'relator', on: 'voz activa', off: 'escuchar', fold: 'ocultar', open: 'relator' });

  function paintControls() {
    const l = labels();
    who.textContent = l.who;
    voiceBtn.textContent = voice ? l.on : l.off;
    voiceBtn.setAttribute('aria-pressed', String(voice));
    const folded = box.classList.contains('is-folded');
    foldBtn.textContent = folded ? l.open : l.fold;
    foldBtn.setAttribute('aria-expanded', String(!folded));
  }

  function play(id) {
    if (!voice) return;
    audio.src = `assets/audio/relato/${getLang()}-${id}.mp3`;
    audio.currentTime = 0;
    audio.play().catch(() => { /* el navegador puede pedir un gesto antes */ });
  }

  function say(id, { speak = true } = {}) {
    const text = RELATO[id]?.[getLang()];
    if (!text) return;
    current = id;
    idx.textContent = `${String(ORDER.indexOf(id) + 1).padStart(2, '0')} / ${String(ORDER.length).padStart(2, '0')}`;
    clearInterval(typing);
    clearTimeout(idle);
    box.classList.remove('is-idle');
    box.classList.add('is-typing');
    if (REDUCED) { line.textContent = text; box.classList.remove('is-typing'); idle = setTimeout(() => box.classList.add('is-idle'), 5000); }
    else {
      let i = 0;
      line.textContent = '';
      typing = setInterval(() => {
        i += 1;
        line.textContent = text.slice(0, i);
        if (i >= text.length) { clearInterval(typing); box.classList.remove('is-typing'); idle = setTimeout(() => box.classList.add('is-idle'), 5000); }
      }, 26);
    }
    if (speak) play(id);
  }

  voiceBtn.addEventListener('click', () => {
    voice = !voice;
    try { localStorage.setItem('relato-voz', voice ? '1' : '0'); } catch (e) { /* sin storage */ }
    paintControls();
    if (voice) play(current); else audio.pause();
  });
  foldBtn.addEventListener('click', () => {
    box.classList.toggle('is-folded');
    try { localStorage.setItem('relato-plegado', box.classList.contains('is-folded') ? '1' : '0'); } catch (e) { /* sin storage */ }
    paintControls();
  });

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting && e.target.id !== current) say(e.target.id);
  }, { rootMargin: '-40% 0px -55% 0px' });
  ORDER.forEach((id) => { const s = document.getElementById(id); if (s) io.observe(s); });

  paintControls();
  setTimeout(() => say(current, { speak: false }), 900);

  // al cambiar de idioma: rehace etiquetas y la línea actual
  return () => { paintControls(); say(current, { speak: false }); };
}
