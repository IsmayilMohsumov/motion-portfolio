// Kanallardan real videolar (media/*.mp4, səssiz, qısa). gallery.js onları animasiyalarla bir qalereyada göstərir.
// Video yalnız ekranda görünəndə yüklənir və oynayır.
const REELS = [
  { id: 'kettle-descaling-3d', channel: '3D', typeKey: 'product' },
  { id: 'free-skill-promo', channel: 'mcagency', typeKey: 'character' },
  { id: 'hook-score', channel: 'Motion', typeKey: 'kinetic' },
  { id: 'street-animation', channel: 'Motion', typeKey: 'character' },
  { id: 'isometric-delivery', channel: 'Motion', typeKey: 'product' },
  { id: 'language-guides', channel: 'AvropadaSən', typeKey: 'product', ratio: '16 / 9' },
  { id: 'who-uses-the-euro', channel: 'AvropadaSən', typeKey: 'data' },
  { id: 'zabka-map', channel: 'BenAvrupadayım', typeKey: 'data' },
  { id: 'german-place-names', channel: 'AvropadaSən', typeKey: 'data' },
  { id: 'minimum-wage-map', channel: 'AvropadaSən', typeKey: 'data' },
  { id: 'ford-1963-route', channel: 'AvropadaSən', typeKey: 'data' },
  { id: 'five-signs-map', channel: 'BenAvrupadayım', typeKey: 'data' },
  { id: 'where-brands-come-from', channel: 'AvropadaSən', typeKey: 'data' },
  { id: 'what-100-euros-buys', channel: 'AvropadaSən', typeKey: 'data' },
  { id: 'find-the-city', channel: 'AvropadaSən', typeKey: 'data' },
].map((r) => ({ ratio: '9 / 16', ...r, video: true }));

const REEL_VIDEO = (() => {
  const V = '1797610000';
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const seen = new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
    if (isIntersecting) { if (!target.src) target.src = target.dataset.src; target.play().catch(() => {}); }
    else target.pause();
  }), { rootMargin: '200px' });
  return (reel) => {
    const video = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'none', poster: `media/${reel.id}.jpg` });
    video.setAttribute('muted', ''); video.setAttribute('playsinline', '');
    video.style.aspectRatio = reel.ratio;
    video.dataset.src = `media/${reel.id}.mp4?v=${V}`;
    video.dataset.i18nAttr = `aria-label:r.${reel.id}`;
    if (!still) seen.observe(video);
    return video;
  };
})();
