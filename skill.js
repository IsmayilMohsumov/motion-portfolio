// Pulsuz AI skill bölməsi. Skill hazır olanda yalnız bunları doldurun:
//   SKILL_URL                → yükləmə linki (məs. GitHub release ZIP)
//   i18n.js: 'skill.name'    → skill-in adı (EN və AZ)
//   i18n.js: 'skill.desc'    → qısa açıqlama (EN və AZ)
// Boş qalan sahələr səhifədə boz yer tutucu kimi görünür.
const SKILL_URL = '';

(() => {
  const btn = document.getElementById('skill-download');
  if (!btn) return;
  const soon = document.getElementById('skill-soon');
  const sync = () => {
    document.querySelectorAll('[data-skill]').forEach((el) => el.closest('.skill-name, .skill-desc').classList.toggle('empty', !el.textContent.trim()));
    soon.hidden = !!SKILL_URL;
  };
  if (SKILL_URL) btn.href = SKILL_URL;
  else {
    btn.removeAttribute('href'); btn.removeAttribute('download');
    btn.setAttribute('aria-disabled', 'true'); btn.setAttribute('role', 'link');
  }
  I18N.onChange(sync); sync();
})();
