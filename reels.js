// Kanallardan real xəritə animasiyaları (media/*.mp4, səssiz, 8 saniyəyə qədər).
// <div id="reels" data-pick="id,..."> yalnız seçilənləri göstərir. Video yalnız ekranda görünəndə oynayır.
const REELS = [
  { id: 'who-uses-the-euro', channel: 'AvropadaSən' },
  { id: 'zabka-map', channel: 'BenAvrupadayım' },
  { id: 'german-place-names', channel: 'AvropadaSən' },
  { id: 'minimum-wage-map', channel: 'AvropadaSən' },
  { id: 'ford-1963-route', channel: 'AvropadaSən' },
  { id: 'five-signs-map', channel: 'BenAvrupadayım' },
  { id: 'where-brands-come-from', channel: 'AvropadaSən' },
  { id: 'what-100-euros-buys', channel: 'AvropadaSən' },
  { id: 'find-the-city', channel: 'AvropadaSən' },
];
(() => {
  const box = document.getElementById('reels');
  if (!box) return;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pick = box.dataset.pick?.split(',');
  const list = (pick ? pick.map((id) => REELS.find((r) => r.id === id)) : REELS).filter(Boolean);
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) { if (!target.src) target.src = target.dataset.src; target.play().catch(() => {}); }
    else target.pause();
  }), { rootMargin: '200px' });

  for (const reel of list) {
    const card = document.createElement('article'); card.className = 'reel';
    const video = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none', poster: `media/${reel.id}.jpg` });
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    video.dataset.src = `media/${reel.id}.mp4?v=1797346049`;
    video.dataset.i18nAttr = `aria-label:r.${reel.id}`;
    card.innerHTML = `<div class="meta"><div><h3 id="r-${reel.id}" data-i18n="r.${reel.id}"></h3><p>${reel.channel}</p></div>
      <a class="ask" href="contact.html?type=data" aria-describedby="r-${reel.id}" data-i18n="card.ask"></a></div>`;
    card.prepend(video); box.append(card);
    if (!still) seen.observe(video);
  }
})();
