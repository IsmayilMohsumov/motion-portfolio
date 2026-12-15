// Hero-dakı rəqəmlər səhifə açılanda sıfırdan sayılaraq artır.
// DİQQƏT: TikTok və Instagram rəqəmləri hələlik NÜMUNƏDİR. Real rəqəmləri buraya yazın.
const STATS = { tiktok: 900000, instagram: 200000, pieces: 25 };

(() => {
  const nodes = [...document.querySelectorAll('[data-stat]')];
  if (!nodes.length) return;
  const units = { en: [[1e6, 'M'], [1e3, 'K']], az: [[1e6, ' mln'], [1e3, ' min']] };
  function format(value, final) {
    const [div, suffix] = units[I18N.lang].find(([d]) => final >= d) ?? [1, ''];
    const digits = div === 1 || final % div === 0 ? 0 : 1;
    let n = (value / div).toFixed(digits);
    if (I18N.lang === 'az') n = n.replace('.', ',');
    return n + (div === 1 ? '' : suffix) + (div === 1 ? '' : '+');
  }
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let start = null;
  const render = (p) => nodes.forEach((n) => {
    const final = STATS[n.dataset.stat];
    n.querySelector('.num').textContent = format(final * p, final);
    n.querySelector('.sr').textContent = format(final, final);
  });
  function frame(now) {
    start ??= now + 450; // hero yazıları görünəndən sonra başlasın
    const p = Math.min(1, Math.max(0, (now - start) / 2200));
    render(1 - (1 - p) ** 4);
    if (p < 1) requestAnimationFrame(frame);
  }
  if (still) render(1); else { render(0); requestAnimationFrame(frame); }
  I18N.onChange(() => render(1));
})();
