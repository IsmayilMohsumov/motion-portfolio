// İş kartları: animasiyalar (WORKS) və videolar (REELS). data-pick="id,..." yalnız seçilənləri göstərir; #filters varsa filtrlər qurulur.
(() => {
  const box = document.getElementById('gallery');
  if (!box) return;
  const el = (tag, cls, attrs = {}) => Object.assign(document.createElement(tag), cls ? { className: cls } : {}, attrs);
  // Videolar və animasiyalar növbə ilə düzülür.
  const all = [];
  for (let i = 0; i < Math.max(REELS.length, WORKS.length); i++) all.push(REELS[i], WORKS[i]);
  const items = all.filter(Boolean);
  const pick = box.dataset.pick?.split(',');
  const list = pick ? pick.map((id) => items.find((w) => w.id === id)).filter(Boolean) : items;

  const cards = list.map((work) => {
    const card = el('article', 'card'), meta = el('div', 'meta'), text = el('div');
    const key = work.video ? `r.${work.id}` : `w.${work.id}.title`;
    const h3 = el('h3', '', { id: `t-${work.id}` }); h3.dataset.i18n = key;
    const p = el('p'), type = el('span'); type.dataset.i18n = `type.${work.typeKey}`;
    if (work.video) p.append(`${work.channel} · `);
    p.append(type);
    const ask = el('a', 'ask', { href: work.video ? `contact.html?type=${work.typeKey}` : `contact.html?ref=${work.id}` });
    ask.dataset.i18n = 'card.ask'; ask.setAttribute('aria-describedby', h3.id);
    text.append(h3, p); meta.append(text, ask);
    card.dataset.type = work.typeKey;
    if (work.video) card.append(REEL_VIDEO(work), meta);
    else {
      const canvas = el('canvas'); canvas.setAttribute('role', 'img');
      canvas.dataset.i18nAttr = `aria-label:w.${work.id}.alt`;
      card.append(canvas, meta); PLAYER.add(canvas, work);
    }
    box.append(card);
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
      const count = type === 'all' ? list.length : list.filter((w) => w.typeKey === type).length;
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
