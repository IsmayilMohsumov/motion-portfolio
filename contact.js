// Sifariş forması: Web3Forms vasitəsilə emailə göndərir (açar açıqdır, ünvan saytda görünmür).
// ?ref=iş-id ilə gəlinəndə nümunə və növ özü seçilir.
(() => {
  const $ = (id) => document.getElementById(id);
  const form = $('form'), similar = $('similar'), result = $('result'), reference = $('reference');
  const { t } = I18N;

  WORKS.forEach((w) => { const o = new Option('', w.id); o.dataset.i18n = `w.${w.id}.title`; similar.add(o); });
  I18N.apply(similar);

  function showReference() {
    const work = WORKS.find((w) => w.id === similar.value);
    reference.hidden = !work;
    if (!work) return;
    reference.querySelector('figcaption').textContent = t('form.ref', { title: t(`w.${work.id}.title`) });
    const canvas = reference.querySelector('canvas');
    canvas.dataset.i18nAttr = `aria-label:w.${work.id}.alt`; I18N.apply(reference);
    PLAYER.add(canvas, work);
  }
  similar.addEventListener('change', showReference);
  I18N.onChange(() => { showReference(); if (!result.hidden) summarize(); });

  const ref = WORKS.find((w) => w.id === new URLSearchParams(location.search).get('ref'));
  if (ref) { similar.value = ref.id; form.elements.type.value = ref.typeKey; showReference(); }
  const askType = new URLSearchParams(location.search).get('type');
  if (!ref && askType && form.querySelector(`[name=type][value="${CSS.escape(askType)}"]`)) form.elements.type.value = askType;

  // Nəticə siyahısı: sahə adları və seçimlər seçilmiş dildə göstərilir.
  const LABEL = { type: 'form.type', similar: 'form.similar', idea: 'form.idea', name: 'form.name', email: 'form.email', deadline: 'form.deadline', budget: 'form.budget' };
  const VALUE = { type: (v) => t(`type.${v}`), similar: (v) => t(`w.${v}.title`) };
  function summarize() {
    const rows = [...new FormData(form)].filter(([, v]) => v.trim()).map(([k, v]) => {
      const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = t(LABEL[k]).replace(/\s*\(.*\)$/, ''); dd.textContent = VALUE[k] ? VALUE[k](v) : v;
      row.append(dt, dd); return row;
    });
    result.querySelector('dl').replaceChildren(...rows);
  }
  const ACCESS_KEY = 'eb9b61a9-f3a1-4ab9-9b23-55563ee31ed2';
  const send = form.querySelector('[type=submit]'), error = $('form-error');
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (form.elements.botcheck.checked) return;
    error.hidden = true; send.disabled = true; send.textContent = t('form.sending');
    const data = Object.fromEntries([...new FormData(form)].filter(([k, v]) => k !== 'botcheck' && v.trim())
      .map(([k, v]) => [t(LABEL[k]).replace(/\s*\(.*\)$/, ''), VALUE[k] ? VALUE[k](v) : v]));
    const typeName = t(`type.${form.elements.type.value}`);
    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY, subject: `mcagency: ${typeName} · ${form.elements.name.value.trim()}`,
          from_name: 'mcagency sayt', replyto: form.elements.email.value.trim(), [t('form.lang')]: I18N.lang.toUpperCase(), ...data,
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.success) throw new Error(json.message || res.status);
      summarize(); form.hidden = true; result.hidden = false; result.focus();
    } catch {
      error.hidden = false;
    } finally {
      send.disabled = false; send.textContent = t('form.send');
    }
  });
  $('edit').addEventListener('click', () => { form.reset(); showReference(); form.hidden = false; result.hidden = true; form.elements.idea.focus(); });
})();
