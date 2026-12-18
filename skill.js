// Pulsuz AI skill bölməsi. Skill hazır olanda yalnız bunları doldurun:
//   SKILL_URL               → yükləmə linki (skill + PDF, məs. ZIP)
//   GUIDE_URL               → istəyə görə: PDF bələdçinin ayrıca linki
//   i18n.js: 'skill.name'   → skill-in adı (EN və AZ)
//   i18n.js: 'skill.desc'   → qısa açıqlama (EN və AZ)
// Boş qalan sahələr səhifədə boz yer tutucu kimi görünür.
const SKILL_URL = 'downloads/instagram-az-skill.zip';
const GUIDE_URL = 'downloads/Istifade-Beledcisi.pdf';
// Lentdə oynayan nümunə videolar (media/<id>.mp4, şaquli).
const SKILL_REELS = ['free-skill-promo', 'hook-score', 'street-animation', 'isometric-delivery', 'kettle-descaling-3d'];

(() => {
  const btn = document.getElementById('skill-download');
  if (!btn) return;

  // Video lenti: siyahı iki dəfə düzülür ki, sonsuz dövr kəsilməsin.
  const track = document.getElementById('skill-track');
  const picked = SKILL_REELS.map((id) => REELS.find((r) => r.id === id)).filter(Boolean);
  // Qısa siyahı geniş ekranı doldurmur: lent boş qalmasın deyə təkrarlanır.
  const reels = picked.length < 8 ? [...picked, ...picked] : picked;
  [0, 1].forEach((copy) => reels.forEach((reel) => {
    const phone = document.createElement('div');
    phone.className = 'phone';
    if (copy) phone.setAttribute('aria-hidden', 'true');
    phone.append(REEL_VIDEO(reel));
    track.append(phone);
  }));

  const soon = document.getElementById('skill-soon'), guide = document.getElementById('guide-open');
  const sync = () => {
    document.querySelectorAll('[data-skill]').forEach((el) => el.closest('.skill-name, .skill-desc').classList.toggle('empty', !el.textContent.trim()));
    soon.hidden = !!SKILL_URL;
  };
  if (SKILL_URL) btn.href = SKILL_URL;
  else {
    btn.removeAttribute('href'); btn.removeAttribute('download');
    btn.setAttribute('aria-disabled', 'true'); btn.setAttribute('role', 'link');
  }
  if (GUIDE_URL) { guide.href = GUIDE_URL; guide.hidden = false; }
  // Mətnlər dil seçildikdən sonra yazılır, ona görə yoxlama bir kadr sonra gedir.
  const later = () => requestAnimationFrame(sync);
  I18N.onChange(later); later();
})();
