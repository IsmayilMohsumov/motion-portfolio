// Canvas-ları oynadır: PLAYER.add(canvas, work) ilə istənilən canvas-a iş bağlanır.
// Yalnız ekranda görünənlər çəkilir; reduced-motion-da hər iş sabit kadrda qalır.
(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const items = new Map();
  let ready = false, frozen = null;

  function draw(item, t) {
    const { work, canvas, ctx } = item;
    const W = 1000, H = 1000 / work.ratio, s = canvas.width / W;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    ctx.globalAlpha = 1;
    ctx.save();
    work.draw(ctx, t % work.dur, W, H);
    ctx.restore();
  }
  const now = () => (frozen ?? (still.matches ? null : performance.now() / 1000));
  function fit(item, force) {
    if (!ready) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(item.canvas.clientWidth * dpr), h = Math.round(w / item.work.ratio);
    if (w && (force || item.canvas.width !== w || item.canvas.height !== h)) {
      item.canvas.width = w; item.canvas.height = h;
      draw(item, now() ?? item.work.still);
    }
  }
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(items.get(e.target))));
  const io = new IntersectionObserver((es) => es.forEach((e) => { items.get(e.target).visible = e.isIntersecting; }), { rootMargin: '80px' });

  function add(canvas, work) {
    let item = items.get(canvas);
    if (!item) {
      item = { canvas, ctx: canvas.getContext('2d'), visible: false };
      items.set(canvas, item); ro.observe(canvas); io.observe(canvas);
    }
    item.work = work;
    canvas.style.aspectRatio = work.ratio;
    if (canvas.getAttribute('role') === 'img') canvas.setAttribute('aria-label', work.alt);
    fit(item, true);
  }

  // Yazılar canvas-a çəkildiyi üçün şrift əvvəlcə yüklənməlidir.
  Promise.race([
    Promise.allSettled(['500', '600', '700', '800', '900', '800 expanded', '900 expanded'].map((w) => document.fonts.load(`${w} 40px Archivo`, 'HAMBURG°,1'))),
    new Promise((r) => setTimeout(r, 3000)),
  ]).then(() => { ready = true; items.forEach((i) => fit(i, true)); });

  window.PLAYER = {
    add,
    freeze: (t) => { frozen = t; items.forEach((i) => draw(i, t)); }, // yoxlama üçün
    play: () => { frozen = null; },
  };
  (function tick() {
    const t = now();
    if (ready && t !== null && frozen === null) for (const i of items.values()) if (i.visible) draw(i, t);
    requestAnimationFrame(tick);
  })();
})();
