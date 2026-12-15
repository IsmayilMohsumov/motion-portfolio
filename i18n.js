// İki dil: EN və AZ. Mətnlər HTML-də data-i18n="açar" ilə, atributlar data-i18n-attr="atribut:açar" ilə bağlanır.
// Dil seçimi yaddaşda saxlanır; ?lang=az linki də işləyir.
const I18N = (() => {
  const D = {
    en: {
      'nav.label': 'Main', 'nav.home': 'mcagency, home', 'nav.work': 'Our work', 'nav.services': 'Services', 'nav.contact': 'Contact',
      'nav.menu': 'Menu', 'nav.lang': 'Language', 'skip': 'Skip to content',
      'footer.line': 'Motion design studio · © 2026',

      'home.title': 'mcagency · Motion design studio',
      'hero.eyebrow': 'Taking new projects', 'hero.h1a': 'Motion your audience', 'hero.h1b': 'can’t scroll past.', 'hero.h1c': '',
      'hero.lead': 'mcagency designs short looping animations for apps, brands and social video. Pick a style from our work and we’ll make your version.',
      'hero.cta1': 'Start a project', 'hero.cta2': 'See our work',
      'stats.label': 'Our numbers', 'stats.tiktok': 'TikTok views', 'stats.instagram': 'Instagram views', 'stats.pieces': 'Pieces in the portfolio',
      'tick.1': 'Kinetic type', 'tick.2': 'Product UI', 'tick.3': 'Data & maps', 'tick.4': 'Characters', 'tick.5': 'Patterns', 'tick.6': 'Social loops', 'tick.7': 'Launch videos',
      'home.eyebrow': 'Selected work', 'home.h2': 'The work, at a glance', 'home.all': 'See all 15 pieces',
      'cta.h2': 'Have an idea for a loop?', 'cta.p': 'Tell us about it and we’ll prepare a quote for your brief.', 'cta.btn': 'Contact us',

      'work.title': 'Our work · mcagency', 'work.eyebrow': '15 pieces in the portfolio', 'work.h1': 'Our work',
      'work.lead': 'Short loops made in code: product demos, kinetic type, data and characters. Every piece can be made again in your brand’s colours and words.',
      'work.filters': 'Filter the work', 'work.allf': 'All', 'card.ask': 'Request',
      'studio.eyebrow': 'The studio', 'studio.h3': 'Have something else in mind?', 'studio.p': 'Tell us the idea. We’ll make a piece that’s only yours.', 'studio.link': 'Start a project',

      'services.title': 'Services · mcagency', 'services.eyebrow': 'Services', 'services.h1': 'What you can order',
      'services.lead': 'Every piece is a short loop that works on a website, in an app or in a social feed.',
      'svc.1.dd': 'Your app or website in action: taps, typing, notifications and results, without a screen recording.',
      'svc.2.dd': 'A headline, quote or launch line where the words do the moving.',
      'svc.3.dd': 'Charts that count up, routes that draw themselves, numbers people remember.',
      'svc.4.dd': 'A mascot with a personality, or a graphic loop built from your brand’s shapes and colours.',
      'how.eyebrow': 'Process', 'how.h2': 'How it works',
      'how.1.h': 'Send the idea', 'how.1.p': 'A few sentences and, if you have one, a piece from our work that you like.',
      'how.2.h': 'Get a quote', 'how.2.p': 'The price depends on your brief, not on a fixed list.',
      'how.3.h': 'Receive your loop', 'how.3.p': 'In the format you need, ready for your site, app or feed.',

      'contact.title': 'Contact · mcagency', 'contact.eyebrow': 'Contact', 'contact.h1': 'Start a project',
      'contact.lead': 'Describe the idea in a few sentences. The quote depends on your brief.',
      'form.type': 'What do you need?', 'form.similar': 'Similar to', 'form.none': 'No reference, it’s a new idea',
      'form.idea': 'Your idea', 'form.idea.ph': 'What should it show, and where will you use it?',
      'form.name': 'Name', 'form.email': 'Email', 'form.deadline': 'Deadline (optional)', 'form.deadline.ph': 'e.g. end of March',
      'form.budget': 'Budget (optional)', 'form.budget.ph': 'A rough range is fine', 'form.send': 'Send request',
      'form.ref': 'Your reference: {title}',
      'result.h3': 'Demo form: nothing was sent', 'result.p': 'This form isn’t connected to an inbox yet. This is the request it would send:', 'result.back': 'Back to the form',

      'type.product': 'Product demo', 'type.kinetic': 'Kinetic type', 'type.data': 'Data or map', 'type.character': 'Character or pattern', 'type.other': 'Something else',
    },
    az: {
      'nav.label': 'Əsas menyu', 'nav.home': 'mcagency, ana səhifə', 'nav.work': 'İşlərimiz', 'nav.services': 'Xidmətlər', 'nav.contact': 'Əlaqə',
      'nav.menu': 'Menyu', 'nav.lang': 'Dil', 'skip': 'Məzmuna keç',
      'footer.line': 'Motion dizayn studiyası · © 2026',

      'home.title': 'mcagency · Motion dizayn studiyası',
      'hero.eyebrow': 'Yeni layihələr qəbul edirik', 'hero.h1a': 'Auditoriyanın', 'hero.h1b': 'ötüb keçə bilmədiyi', 'hero.h1c': 'animasiyalar.',
      'hero.lead': 'mcagency tətbiqlər, brendlər və sosial media videoları üçün qısa, təkrarlanan animasiyalar hazırlayır. İşlərimizdən bəyəndiyiniz üslubu seçin, sizin versiyanızı biz hazırlayaq.',
      'hero.cta1': 'Layihəyə başlayaq', 'hero.cta2': 'İşlərimizə baxın',
      'stats.label': 'Rəqəmlərimiz', 'stats.tiktok': 'TikTok izlənməsi', 'stats.instagram': 'Instagram izlənməsi', 'stats.pieces': 'Portfoliodakı iş',
      'tick.1': 'Kinetik yazı', 'tick.2': 'Məhsul interfeysi', 'tick.3': 'Data və xəritələr', 'tick.4': 'Personajlar', 'tick.5': 'Naxışlar', 'tick.6': 'Sosial media', 'tick.7': 'Təqdimat videoları',
      'home.eyebrow': 'Seçilmiş işlər', 'home.h2': 'İşlərimizə qısa baxış', 'home.all': 'Bütün 15 işə baxın',
      'cta.h2': 'Animasiya ideyanız var?', 'cta.p': 'Bizə yazın, briefinizə uyğun qiymət təklifi hazırlayaq.', 'cta.btn': 'Bizimlə əlaqə',

      'work.title': 'İşlərimiz · mcagency', 'work.eyebrow': 'Portfolioda 15 iş', 'work.h1': 'İşlərimiz',
      'work.lead': 'Kodla hazırlanmış qısa animasiyalar: məhsul demoları, kinetik yazı, data və personajlar. Hər işi sizin brendin rəngləri və sözləri ilə yenidən hazırlaya bilərik.',
      'work.filters': 'İşləri süzgəcdən keçir', 'work.allf': 'Hamısı', 'card.ask': 'Sifariş et',
      'studio.eyebrow': 'Studiya', 'studio.h3': 'Başqa bir ideyanız var?', 'studio.p': 'İdeyanızı yazın, yalnız sizə məxsus bir iş hazırlayaq.', 'studio.link': 'Layihəyə başlayaq',

      'services.title': 'Xidmətlər · mcagency', 'services.eyebrow': 'Xidmətlər', 'services.h1': 'Nə sifariş edə bilərsiniz',
      'services.lead': 'Hər iş sayt, tətbiq və ya sosial media lentində işləyən qısa, təkrarlanan animasiyadır.',
      'svc.1.dd': 'Tətbiqiniz və ya saytınız hərəkətdə: toxunuşlar, yazı, bildirişlər və nəticələr, ekran yazısı olmadan.',
      'svc.2.dd': 'Sözlərin özünün hərəkət etdiyi başlıq, sitat və ya təqdimat cümləsi.',
      'svc.3.dd': 'Sayaraq böyüyən qrafiklər, özü çəkilən marşrutlar, yadda qalan rəqəmlər.',
      'svc.4.dd': 'Xarakterli maskot və ya brendinizin forma və rənglərindən qurulmuş qrafik animasiya.',
      'how.eyebrow': 'Proses', 'how.h2': 'Necə işləyirik',
      'how.1.h': 'İdeyanı göndərin', 'how.1.p': 'Bir neçə cümlə və istəsəniz, işlərimizdən bəyəndiyiniz bir nümunə.',
      'how.2.h': 'Qiymət təklifi alın', 'how.2.p': 'Qiymət sabit siyahıdan yox, sizin briefinizdən asılıdır.',
      'how.3.h': 'Animasiyanızı alın', 'how.3.p': 'Lazım olan formatda: sayt, tətbiq və ya sosial media üçün hazır.',

      'contact.title': 'Əlaqə · mcagency', 'contact.eyebrow': 'Əlaqə', 'contact.h1': 'Layihəyə başlayaq',
      'contact.lead': 'İdeyanızı bir neçə cümlə ilə təsvir edin. Qiymət briefinizdən asılıdır.',
      'form.type': 'Nəyə ehtiyacınız var?', 'form.similar': 'Buna bənzər', 'form.none': 'Nümunə yoxdur, yeni ideyadır',
      'form.idea': 'İdeyanız', 'form.idea.ph': 'Nə göstərməlidir və harada istifadə edəcəksiniz?',
      'form.name': 'Ad', 'form.email': 'Email', 'form.deadline': 'Son tarix (istəyə görə)', 'form.deadline.ph': 'məs. mart ayının sonu',
      'form.budget': 'Büdcə (istəyə görə)', 'form.budget.ph': 'Təxmini aralıq kifayətdir', 'form.send': 'Sorğunu göndər',
      'form.ref': 'Nümunəniz: {title}',
      'result.h3': 'Demo forma: heç nə göndərilmədi', 'result.p': 'Bu forma hələ heç bir poçt qutusuna qoşulmayıb. Göndəriləcək sorğu belədir:', 'result.back': 'Formaya qayıt',

      'type.product': 'Məhsul demosu', 'type.kinetic': 'Kinetik yazı', 'type.data': 'Data və ya xəritə', 'type.character': 'Personaj və ya naxış', 'type.other': 'Başqa bir şey',

      'w.make-frames-move.title': 'Kadrları hərəkətə gətir', 'w.make-frames-move.alt': '“Make frames move, repeat” sözləri bir-bir ekrana çırpılır',
      'w.notifications.title': 'Bildirişlər', 'w.notifications.alt': 'Kilid ekranında telefon bildirişləri üst-üstə yığılır',
      'w.elastic-type.title': 'Elastik şrift', 'w.elastic-type.alt': '“Europe” sözünün hərfləri dartılıb sıxılır',
      'w.halftone-liquid.title': 'Nöqtəli maye', 'w.halftone-liquid.alt': 'Nöqtələrdən yaranan damlalar birləşib ayrılır',
      'w.growing-chart.title': 'Böyüyən qrafik', 'w.growing-chart.alt': 'Sütunlu qrafik böyüyür, sayğac artır',
      'w.flight-map.title': 'Uçuş xəritəsi', 'w.flight-map.alt': 'Qlobusda Bakıdan Avropa şəhərlərinə marşrutlar çəkilir',
      'w.endless-stairs.title': 'Sonsuz pilləkən', 'w.endless-stairs.alt': 'Top bitməyən pilləkənlə aşağı tullanır',
      'w.woven-carpet.title': 'Toxunan xalça', 'w.woven-carpet.alt': 'Xalça naxışı mərkəzdən kənara toxunur',
      'w.search.title': 'Axtarış', 'w.search.alt': 'Axtarış sətrinə sual yazılır və nəticələr açılır',
      'w.travel-app.title': 'Səyahət tətbiqi', 'w.travel-app.alt': 'Telefonda səfər kartları sürüşür və bəyənilir',
      'w.send-button.title': 'Göndər düyməsi', 'w.send-button.alt': 'Düymə kliklənir, yüklənir və təsdiq işarəsinə çevrilir',
      'w.hello-world.title': 'Salam, dünya', 'w.hello-world.alt': 'Hissəciklər müxtəlif dillərdə salam sözlərini yaradır',
      'w.block-wave.title': 'Blok dalğası', 'w.block-wave.alt': 'İzometrik sütunlar dalğa kimi qalxıb enir',
      'w.the-fly.title': 'Milçək', 'w.the-fly.alt': 'Mavi personaj gözləri ilə milçəyi izləyir',
      'w.geometry.title': 'Həndəsə', 'w.geometry.alt': 'Rəngli həndəsi kafellər fırlanıb yeni naxış yaradır',
    },
  };
  const TYPES = { 'Product demo': 'product', 'Kinetic type': 'kinetic', 'Data or map': 'data', 'Character or pattern': 'character' };
  if (typeof WORKS !== 'undefined') WORKS.forEach((w) => {
    w.id = w.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    w.typeKey = TYPES[w.type];
    D.en[`w.${w.id}.title`] = w.title; D.en[`w.${w.id}.alt`] = w.alt;
  });

  const pick = (l) => (l === 'az' || l === 'en' ? l : null);
  let lang = pick(new URLSearchParams(location.search).get('lang'));
  try { lang ||= pick(localStorage.getItem('lang')); } catch {}
  lang ||= (navigator.language || '').toLowerCase().startsWith('az') ? 'az' : 'en';
  const listeners = [];

  const t = (key, vars = {}) => (D[lang][key] ?? D.en[key] ?? key).replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
  function apply(root = document) {
    document.documentElement.lang = lang;
    root.querySelectorAll('[data-i18n]').forEach((e) => { e.textContent = t(e.dataset.i18n); });
    root.querySelectorAll('[data-i18n-attr]').forEach((e) => e.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':'); e.setAttribute(attr, t(key));
    }));
  }
  function set(l) {
    lang = pick(l) || 'en';
    try { localStorage.setItem('lang', lang); } catch {}
    apply(); listeners.forEach((f) => f(lang));
  }
  return { t, apply, set, get lang() { return lang; }, onChange: (f) => listeners.push(f) };
})();
