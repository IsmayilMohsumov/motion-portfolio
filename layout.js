// Bütün səhifələrdə eyni menyu və footer. <body data-page="home|work|services|contact">
(() => {
  const page = document.body.dataset.page;
  const link = (href, key, id) => `<a href="${href}" data-i18n="${key}"${id === page ? ' aria-current="page"' : ''}></a>`;
  const lang = `<div class="lang" role="group" data-i18n-attr="aria-label:nav.lang">
      <button type="button" data-lang="az" lang="az">AZ</button><button type="button" data-lang="en" lang="en">EN</button></div>`;

  document.body.insertAdjacentHTML('afterbegin', `
<a class="skip" href="#content" data-i18n="skip"></a>
<nav class="${page === 'home' ? '' : 'solid'}" data-i18n-attr="aria-label:nav.label">
  <div class="wrap bar">
    <a class="logo" href="index.html" data-i18n-attr="aria-label:nav.home"><span class="mark" aria-hidden="true">mc</span>mcagency</a>
    <div class="links">${link('work.html', 'nav.work', 'work')}${link('services.html', 'nav.services', 'services')}<a class="free-link" href="skill.html" data-i18n="nav.free"${page === 'skill' ? ' aria-current="page"' : ''} data-i18n-attr="data-badge:nav.freeBadge"></a></div>
    ${lang}
    <a class="btn light" href="contact.html" data-i18n="nav.contact"${page === 'contact' ? ' aria-current="page"' : ''}></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" data-i18n-attr="aria-label:nav.menu"><span></span><span></span></button>
  </div>
  <div class="menu" id="menu" hidden>
    <div class="wrap">${link('work.html', 'nav.work', 'work')}${link('services.html', 'nav.services', 'services')}<a class="free-link" href="skill.html" data-i18n="nav.free"${page === 'skill' ? ' aria-current="page"' : ''} data-i18n-attr="data-badge:nav.freeBadge"></a>${lang}</div>
  </div>
</nav>`);
  document.body.insertAdjacentHTML('beforeend', `
<footer class="wrap">
  <a class="logo" href="index.html" data-i18n-attr="aria-label:nav.home"><span class="mark" aria-hidden="true">mc</span>mcagency</a>
  <div class="foot-links">${link('work.html', 'nav.work', 'work')}${link('services.html', 'nav.services', 'services')}${link('skill.html', 'nav.free', 'skill')}${link('contact.html', 'nav.contact', 'contact')}</div>
  <span data-i18n="footer.line"></span>
</footer>`);

  const nav = document.querySelector('nav'), btn = nav.querySelector('.menu-btn'), menu = nav.querySelector('.menu');
  const syncLang = () => nav.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === I18N.lang));
  nav.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) I18N.set(b.dataset.lang); });
  I18N.onChange(syncLang); syncLang();

  const toggle = (open) => { btn.setAttribute('aria-expanded', open); menu.hidden = !open; nav.classList.toggle('open', open); };
  btn.addEventListener('click', () => toggle(menu.hidden));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) { toggle(false); btn.focus(); } });
  matchMedia('(min-width: 721px)').addEventListener('change', () => toggle(false));

  const hero = document.querySelector('.hero');
  if (hero) new IntersectionObserver(([e]) => nav.classList.toggle('solid', !e.isIntersecting), { rootMargin: '-80px 0px 0px' }).observe(hero);
})();
