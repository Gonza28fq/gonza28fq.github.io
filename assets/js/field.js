// ════════════════════════════════════════════════════════════════
// Campo de pensamiento: puntos que derivan y se enlazan cuando se
// acercan, como ideas que se conectan. Algunas se nombran con
// palabras del propio sitio. Canvas 2D, liviano, se pausa fuera
// de pantalla y respeta prefers-reduced-motion.
// ════════════════════════════════════════════════════════════════

const WORDS = {
  es: ['evidencia', 'traza', 'agente', 'contexto', 'límite', 'firma', 'ARCA', 'BCRA', 'Cardano', 'relato', 'memoria', 'pregunta', 'error', 'regla'],
  en: ['evidence', 'trace', 'agent', 'context', 'limit', 'signature', 'ARCA', 'BCRA', 'Cardano', 'narrative', 'memory', 'question', 'error', 'rule'],
};

export function initField(canvas, getLang) {
  const ctx = canvas.getContext('2d');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let w = 0; let h = 0; let dpr = 1; let pts = []; let raf = 0; let visible = true;
  const mouse = { x: -1e4, y: -1e4 };

  function seed() {
    const n = Math.round(Math.min(110, (w * h) / 13000));
    pts = Array.from({ length: n }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.16,
      vy: (Math.random() - 0.5) * 0.16,
      r: Math.random() * 1.3 + 0.4,
      word: i < WORDS.es.length ? i : -1,
      phase: Math.random() * Math.PI * 2,
    }));
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(2, devicePixelRatio || 1);
    w = r.width; h = r.height;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    seed();
    if (reduced) draw(0);
  }

  function draw(t) {
    ctx.clearRect(0, 0, w, h);
    const words = WORDS[getLang()] || WORDS.es;
    const link = Math.min(150, w / 7);
    for (const p of pts) {
      if (!reduced) {
        p.x += p.vx; p.y += p.vy;
        const dx = mouse.x - p.x; const dy = mouse.y - p.y; const d2 = dx * dx + dy * dy;
        if (d2 < 32000) { p.x += dx * 0.004; p.y += dy * 0.004; }
        if (p.x < -20) p.x = w + 20; else if (p.x > w + 20) p.x = -20;
        if (p.y < -20) p.y = h + 20; else if (p.y > h + 20) p.y = -20;
      }
    }
    // enlaces
    for (let i = 0; i < pts.length; i++) {
      const a = pts[i];
      for (let j = i + 1; j < pts.length; j++) {
        const b = pts[j];
        const dx = a.x - b.x; const dy = a.y - b.y; const d = Math.hypot(dx, dy);
        if (d < link) {
          const near = Math.hypot(mouse.x - (a.x + b.x) / 2, mouse.y - (a.y + b.y) / 2) < 160;
          ctx.strokeStyle = near ? `rgba(139,233,255,${(1 - d / link) * 0.55})` : `rgba(200,205,230,${(1 - d / link) * 0.16})`;
          ctx.lineWidth = near ? 0.9 : 0.6;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
    }
    // puntos y palabras
    ctx.font = '500 11px "JetBrains Mono", ui-monospace, monospace';
    for (const p of pts) {
      const glow = 0.5 + 0.5 * Math.sin(t * 0.0006 + p.phase);
      ctx.fillStyle = p.word >= 0 ? `rgba(139,233,255,${0.45 + glow * 0.5})` : `rgba(225,228,240,${0.25 + glow * 0.35})`;
      ctx.beginPath(); ctx.arc(p.x, p.y, p.word >= 0 ? p.r + 1 : p.r, 0, Math.PI * 2); ctx.fill();
      if (p.word >= 0) {
        ctx.fillStyle = `rgba(190,225,240,${0.22 + glow * 0.45})`;
        ctx.fillText(words[p.word], p.x + 8, p.y + 4);
      }
    }
  }

  function loop(t) {
    if (visible) draw(t);
    raf = requestAnimationFrame(loop);
  }

  addEventListener('resize', resize, { passive: true });
  canvas.parentElement.addEventListener('pointermove', (e) => {
    const r = canvas.getBoundingClientRect(); mouse.x = e.clientX - r.left; mouse.y = e.clientY - r.top;
  }, { passive: true });
  canvas.parentElement.addEventListener('pointerleave', () => { mouse.x = -1e4; mouse.y = -1e4; });
  new IntersectionObserver((es) => { visible = es[0].isIntersecting; }).observe(canvas);

  resize();
  if (!reduced) raf = requestAnimationFrame(loop);
  return () => { if (reduced) draw(0); };
}
