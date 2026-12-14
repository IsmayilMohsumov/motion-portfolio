// Hər iş üçün canvas yaradır və yalnız ekranda görünənləri oynadır.
(() => {
  const gallery = document.getElementById('gallery');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const items = WORKS.map((work, n) => {
    const figure = document.createElement('figure');
    const canvas = document.createElement('canvas');
    const caption = document.createElement('figcaption');
    canvas.setAttribute('role', 'img');
    canvas.setAttribute('aria-label', work.alt);
    canvas.style.aspectRatio = work.ratio;
    const ask = document.createElement('button');
    ask.type = 'button'; ask.className = 'ask'; ask.dataset.work = n;
    ask.textContent = 'Request similar';
    ask.setAttribute('aria-label', `Request something similar to ${work.title}`);
    caption.append(work.title, ask);
    figure.append(canvas, caption);
    gallery.append(figure);
    return { work, canvas, ctx: canvas.getContext('2d'), visible: false };
  });

  // Yazılar canvas-a çəkildiyi üçün şrift əvvəlcədən yüklənməlidir.
  const sample = 'ƏəİışğçöüHAMBURG';
  let ready = false;
  Promise.race([
    Promise.allSettled(['500', '600', '700', '800', '900', '800 expanded', '900 expanded'].map((w) => document.fonts.load(`${w} 40px Archivo`, sample))),
    new Promise((r) => setTimeout(r, 3000)),
  ]).then(() => { ready = true; items.forEach((i) => fit(i, true)); });

  function draw(item, t) {
    const { work, canvas, ctx } = item;
    const W = 1000, H = 1000 / work.ratio, s = canvas.width / W;
    ctx.setTransform(s, 0, 0, s, 0, 0);
    ctx.globalAlpha = 1;
    ctx.save();
    work.draw(ctx, t % work.dur, W, H);
    ctx.restore();
  }
  function fit(item, force) {
    if (!ready) return;
    const dpr = Math.min(devicePixelRatio || 1, 2);
    const w = Math.round(item.canvas.clientWidth * dpr);
    const h = Math.round(w / item.work.ratio);
    if (w && (force || item.canvas.width !== w || item.canvas.height !== h)) {
      item.canvas.width = w; item.canvas.height = h;
      draw(item, still.matches ? item.work.still : performance.now() / 1000);
    }
  }
  const byCanvas = new Map(items.map((i) => [i.canvas, i]));
  const ro = new ResizeObserver((es) => es.forEach((e) => fit(byCanvas.get(e.target))));
  const io = new IntersectionObserver((es) => es.forEach((e) => { byCanvas.get(e.target).visible = e.isIntersecting; }), { rootMargin: '80px' });
  items.forEach((i) => { fit(i); ro.observe(i.canvas); io.observe(i.canvas); });

  // Formadakı nümunə pəncərəsi: eyni canvas-da seçilmiş işi oynadır.
  function show(canvas, work) {
    let item = byCanvas.get(canvas);
    if (!item) {
      item = { canvas, ctx: canvas.getContext('2d'), visible: false };
      items.push(item); byCanvas.set(canvas, item); item.work = work;
      ro.observe(canvas); io.observe(canvas);
    }
    item.work = work;
    canvas.style.aspectRatio = work.ratio;
    canvas.setAttribute('aria-label', work.alt);
    fit(item, true);
  }

  let frozen = null; // yoxlama üçün: PLAYER.freeze(saniyə)
  window.PLAYER = { freeze: (t) => { frozen = t; items.forEach((i) => draw(i, t)); }, play: () => { frozen = null; }, items, draw, show };
  (function tick(now) {
    if (ready && frozen === null && !still.matches) for (const i of items) if (i.visible) draw(i, now / 1000);
    requestAnimationFrame(tick);
  })(performance.now());
})();
