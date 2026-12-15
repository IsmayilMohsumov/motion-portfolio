// Qalereya, filtrlər, hero-dakı kiçik önizləmələr və demo sifariş forması.
(() => {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; return e; };
  const form = $('form'), similar = $('similar'), result = $('result'), reference = $('reference');

  // Hero-dakı üç dairəvi önizləmə (kvadrat işlərdən).
  ['Flight map', 'Geometry', 'The fly'].forEach((title) => {
    const c = el('canvas'); $('thumbs').append(c); PLAYER.add(c, WORKS.find((w) => w.title === title));
  });

  // Qalereya kartları
  const cards = WORKS.map((work, n) => {
    const card = el('article', 'card'), canvas = el('canvas'), meta = el('div', 'meta'), text = el('div');
    canvas.setAttribute('role', 'img');
    text.append(el('h3', '', work.title), el('p', '', work.type));
    const ask = el('button', 'ask', 'Request');
    ask.type = 'button'; ask.dataset.work = n;
    ask.setAttribute('aria-label', `Request something like ${work.title}`);
    meta.append(text, ask); card.append(canvas, meta); card.dataset.type = work.type;
    $('gallery').append(card); PLAYER.add(canvas, work);
    return card;
  });
  const studio = el('article', 'card studio');
  studio.innerHTML = '<p class="eyebrow">The studio</p><h3>Have something else in mind?</h3><p>Tell us the idea. We’ll make a piece that’s only yours.</p><a class="more" href="#request">Start a project <span aria-hidden="true">→</span></a>';
  $('gallery').insertBefore(studio, cards[6]);

  // Filtrlər
  const types = ['All', 'Product demo', 'Kinetic type', 'Data or map', 'Character or pattern'];
  const buttons = types.map((type) => {
    const count = type === 'All' ? WORKS.length : WORKS.filter((w) => w.type === type).length;
    const b = el('button', 'filter'); b.type = 'button';
    b.append(type, el('span', 'count', String(count)));
    b.setAttribute('aria-pressed', type === 'All');
    b.addEventListener('click', () => {
      buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
      cards.forEach((c) => { c.hidden = type !== 'All' && c.dataset.type !== type; });
      studio.hidden = type !== 'All';
    });
    $('filters').append(b);
    return b;
  });

  // Forma
  WORKS.forEach((w) => similar.add(new Option(w.title, w.title)));
  function showReference() {
    const work = WORKS.find((w) => w.title === similar.value);
    reference.hidden = !work;
    if (!work) return;
    reference.querySelector('figcaption').textContent = `Your reference: ${work.title}`;
    PLAYER.add(reference.querySelector('canvas'), work);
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
      const row = el('div'); row.append(el('dt', '', k), el('dd', '', v));
      return row;
    }));
    form.hidden = true; result.hidden = false;
    $('request').scrollIntoView();
    result.focus({ preventScroll: true });
  });
})();

// Menyu hero-dan sonra tünd fon alır.
(() => {
  const nav = document.querySelector('nav'), hero = document.querySelector('.hero');
  new IntersectionObserver(([e]) => nav.classList.toggle('solid', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe(hero);
})();
