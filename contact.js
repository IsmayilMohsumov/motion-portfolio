// Demo sifariş forması: heç nə göndərmir. ?ref=iş-id ilə gəlinəndə nümunə və növ özü seçilir.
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
  form.addEventListener('submit', (e) => {
    e.preventDefault(); summarize();
    form.hidden = true; result.hidden = false; result.focus();
  });
  $('edit').addEventListener('click', () => { form.hidden = false; result.hidden = true; form.elements.idea.focus(); });
})();
