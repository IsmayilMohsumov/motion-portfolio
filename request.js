// Demo forma: heç nə göndərmir. Qoşmaq üçün submit hissəsində `data` real ünvana göndərilməlidir.
(() => {
  const $ = (id) => document.getElementById(id);
  const form = $('form'), similar = $('similar'), result = $('result'), reference = $('reference');
  WORKS.forEach((w) => similar.add(new Option(w.title, w.title)));

  function showReference() {
    const work = WORKS.find((w) => w.title === similar.value);
    reference.hidden = !work;
    if (!work) return;
    reference.querySelector('figcaption').textContent = `Your reference: ${work.title}`;
    PLAYER.show(reference.querySelector('canvas'), work);
  }
  similar.addEventListener('change', showReference);

  $('gallery').addEventListener('click', (e) => {
    const ask = e.target.closest('.ask');
    if (!ask) return;
    const work = WORKS[ask.dataset.work];
    openForm();
    similar.value = work.title;
    form.elements.Type.value = work.type;
    showReference();
    $('request').scrollIntoView();
    // Telefonda mətn sahəsinə fokus klaviaturanı açıb səhifəni sürüşdürər.
    const target = matchMedia('(pointer: coarse)').matches ? $('request-title') : form.elements.Idea;
    target.focus({ preventScroll: true });
  });

  function openForm() { form.hidden = false; result.hidden = true; }
  $('edit').addEventListener('click', () => { openForm(); form.elements.Idea.focus(); });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = [...new FormData(form)].filter(([, v]) => v.trim());
    result.querySelector('dl').replaceChildren(...data.map(([k, v]) => {
      const row = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd');
      dt.textContent = k; dd.textContent = v; row.append(dt, dd);
      return row;
    }));
    form.hidden = true; result.hidden = false;
    $('request').scrollIntoView();
    result.focus({ preventScroll: true });
  });
})();
