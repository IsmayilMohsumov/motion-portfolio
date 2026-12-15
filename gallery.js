// İş kartları. <div id="gallery" data-pick="id,id,..."> yalnız seçilənləri göstərir; #filters varsa filtrlər qurulur.
(() => {
  const box = document.getElementById('gallery');
  if (!box) return;
  const el = (tag, cls, attrs = {}) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, attrs);
  const pick = box.dataset.pick?.split(',');
  const list = pick ? pick.map((id) => WORKS.find((w) => w.id === id)) : WORKS;

  const cards = list.map((work) => {
    const card = el('article', 'card'), canvas = el('canvas'), meta = el('div', 'meta'), text = el('div');
    canvas.setAttribute('role', 'img');
    canvas.dataset.i18nAttr = `aria-label:w.${work.id}.alt`;
    const h3 = el('h3', '', { id: `t-${work.id}` }); h3.dataset.i18n = `w.${work.id}.title`;
    const p = el('p'); p.dataset.i18n = `type.${work.typeKey}`;
    const ask = el('a', 'ask', { href: `contact.html?ref=${work.id}` });
    ask.dataset.i18n = 'card.ask'; ask.setAttribute('aria-describedby', h3.id);
    text.append(h3, p); meta.append(text, ask); card.append(canvas, meta);
    card.dataset.type = work.typeKey;
    box.append(card); PLAYER.add(canvas, work);
    return card;
  });

  const filters = document.getElementById('filters');
  if (filters) {
    const studio = el('article', 'card studio');
    studio.innerHTML = `<p class="eyebrow" data-i18n="studio.eyebrow"></p><h3 data-i18n="studio.h3"></h3><p data-i18n="studio.p"></p>
      <a class="more" href="contact.html"><span data-i18n="studio.link"></span> <span aria-hidden="true">→</span></a>`;
    box.insertBefore(studio, cards[6]);
    const types = ['all', 'product', 'kinetic', 'data', 'character'];
    const buttons = types.map((type) => {
      const b = el('button', 'filter', { type: 'button' }), label = el('span');
      label.dataset.i18n = type === 'all' ? 'work.allf' : `type.${type}`;
      const count = type === 'all' ? WORKS.length : WORKS.filter((w) => w.typeKey === type).length;
      b.append(label, el('span', 'count', { textContent: count }));
      b.setAttribute('aria-pressed', type === 'all');
      b.addEventListener('click', () => {
        buttons.forEach((x) => x.setAttribute('aria-pressed', x === b));
        cards.forEach((c) => { c.hidden = type !== 'all' && c.dataset.type !== type; });
        studio.hidden = type !== 'all';
      });
      filters.append(b);
      return b;
    });
  }
})();
