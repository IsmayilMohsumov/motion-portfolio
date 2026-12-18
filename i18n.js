// İki dil: EN və AZ. Mətnlər HTML-də data-i18n="açar" ilə, atributlar data-i18n-attr="atribut:açar" ilə bağlanır.
// Dil seçimi yaddaşda saxlanır; ?lang=az linki də işləyir.
const I18N = (() => {
  const D = {
    en: {
      'nav.label': 'Main', 'nav.home': 'mcagency, home', 'nav.work': 'Our work', 'nav.services': 'Services', 'nav.contact': 'Contact',
      'nav.free': 'AI skill', 'nav.freeBadge': 'FREE',
      'skill.title': 'Free AI skill · mcagency', 'skill.teaser': 'Skill + step-by-step PDF guide, both free.', 'skill.more': 'See the skill',
      'skill.free': 'Free', 'skill.eyebrow': 'AI skill', 'skill.h2': 'Take our AI skill. It’s on us.',
      'skill.lead': 'A free AI skill, plus a step-by-step PDF guide that shows you how to use it.', 'skill.stripLabel': 'Example videos',
      'skill.included': 'Included', 'skill.inc1': 'Skill + PDF guide.', 'skill.inc2': 'Both free.',
      'skill.nameLabel': 'Skill', 'skill.name': 'Instagram skill, in Azerbaijani', 'skill.desc': 'Turns Claude into an Instagram assistant that works entirely in Azerbaijani. Write a plain sentence, like “write a reel about pricing”, and it drafts in your own way of speaking:',
      'skill.f1': 'Reel scripts: hooks from 26 formulas, the script, on-screen text and a second-by-second shot plan', 'skill.f2': 'Captions, carousels, stories and a weekly content plan', 'skill.f3': 'Engagement: comments, replies to comments and DMs', 'skill.f4': 'Profile: a 100-point score and a rewritten bio', 'skill.f5': 'Insights: reads your stats and says which posts worked and why',
      'skill.check': 'Best part: it checks your text before you post. It scores the hook and catches weak openings (“Hi everyone” scores 1 out of 100), and strips AI tells such as template phrases.',
      'skill.pdfLabel': 'PDF guide', 'skill.pdfTitle': 'How to use it', 'skill.pdfDesc': 'Every step, from installing the skill to your first reel. 10 pages, in Azerbaijani.',
      'skill.s1t': 'Download', 'skill.s1p': 'Get the skill as a ZIP and the PDF guide, both free.',
      'skill.s2t': 'Follow the guide', 'skill.s2p': 'The PDF shows how to add the skill, step by step.',
      'skill.s3t': 'Use it', 'skill.s3p': 'Describe what you need and the skill does the work.',
      'skill.pdfFile': 'Istifade-Beledcisi.pdf', 'skill.btn': 'Download for free', 'skill.guideBtn': 'Open the PDF guide',
      'skill.price': '€0 · Free', 'skill.soon': 'The download opens very soon.',
      'nav.menu': 'Menu', 'nav.lang': 'Language', 'skip': 'Skip to content',
      'footer.line': 'Motion design studio · © 2026',

      'home.title': 'mcagency · Motion design studio',
      'hero.eyebrow': 'Taking new projects', 'hero.h1a': 'Motion your audience', 'hero.h1b': 'can’t scroll past', 'hero.h1c': '',
      'hero.lead': 'mcagency makes animations, custom designs and video edits for apps, brands and social media. Pick a style from our work and we’ll make your version.',
      'hero.cta1': 'Start a project', 'hero.cta2': 'See our work',
      'stats.label': 'Our numbers', 'stats.tiktok': 'TikTok views', 'stats.instagram': 'Instagram views', 'stats.pieces': 'Pieces in the portfolio',
      'tick.1': 'Kinetic type', 'tick.2': 'Product UI', 'tick.3': 'Data & maps', 'tick.4': 'Characters', 'tick.5': 'Patterns', 'tick.6': 'Social loops', 'tick.7': 'Video montaj',
      'home.eyebrow': 'Selected work', 'home.h2': 'The work, at a glance', 'home.all': 'See all our work',
      'reels.eyebrow': 'Real projects', 'reels.h2': 'Map animations from our channels', 'reels.lead': 'Made for the AvropadaSən and BenAvrupadayım channels: maps, routes and numbers that tell the story.',
      'cta.h2': 'Have an idea for a loop?', 'cta.p': 'Tell us about it and we’ll prepare a quote for your brief.', 'cta.btn': 'Contact us',

      'work.title': 'Our work · mcagency', 'work.eyebrow': '27 pieces in the portfolio', 'work.h1': 'Our work',
      'work.lead': 'Videos from our own channels and short loops made in code. Every piece can be made again in your brand’s colours and words.',
      'loops.eyebrow': 'Loops', 'loops.h2': 'Motion made in code',
      'work.filters': 'Filter the work', 'work.allf': 'All', 'card.ask': 'Request',
      'studio.eyebrow': 'The studio', 'studio.h3': 'Have something else in mind?', 'studio.p': 'Tell us the idea. We’ll make a piece that’s only yours.', 'studio.link': 'Start a project',

      'services.title': 'Services · mcagency', 'services.eyebrow': 'Services', 'services.h1': 'What you can order',
      'services.lead': 'Every piece is a short loop that works on a website, in an app or in a social feed.',
      'svc.1.dd': 'Your app or website in action: taps, typing, notifications and results, without a screen recording.',
      'svc.2.dd': 'A headline, quote or launch line where the words do the moving.',
      'svc.3.dd': 'Charts that count up, routes that draw themselves, numbers people remember.',
      'svc.4.dd': 'A mascot with a personality, or a graphic loop built from your brand’s shapes and colours.',
      'svc.5.dd': 'Visuals made only for your company: brand graphics, social media templates, covers and presentation slides.',
      'svc.6.dd': 'Your footage cut into Reels, TikToks and YouTube videos, with captions, music, maps and motion graphics.',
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
      'form.sending': 'Sending…', 'form.lang': 'Site language', 'form.error': 'The request didn’t go through. Check your connection and try again.',
      'result.h3': 'Thank you, your request was sent', 'result.p': 'We’ll reply to your email soon. This is what you sent:', 'result.back': 'Send another request',

      'type.product': 'Product demo', 'type.kinetic': 'Kinetic type', 'type.data': 'Data or map', 'type.character': 'Character or pattern', 'type.design': 'Custom design for companies', 'type.video': 'Video editing', 'type.other': 'Something else',
      'r.kettle-descaling-3d': 'Descaling a kettle in 3D', 'r.free-skill-promo': 'Free skill promo', 'r.hook-score': 'Hook score', 'r.street-animation': 'Street animation', 'r.isometric-delivery': 'Isometric delivery', 'r.language-guides': 'Language guides promo', 'r.who-uses-the-euro': 'Who uses the euro', 'r.zabka-map': 'Żabka and BİM on the map', 'r.german-place-names': 'German place names', 'r.minimum-wage-map': 'Minimum wage across Europe', 'r.ford-1963-route': 'Ford’s 1963 route', 'r.five-signs-map': 'Turks across Europe', 'r.where-brands-come-from': 'Where brands come from', 'r.what-100-euros-buys': 'What 100 euros buys', 'r.find-the-city': 'Find the city quiz',
    },
    az: {
      'nav.label': 'Əsas menyu', 'nav.home': 'mcagency, ana səhifə', 'nav.work': 'İşlərimiz', 'nav.services': 'Xidmətlər', 'nav.contact': 'Əlaqə',
      'nav.free': 'AI skill', 'nav.freeBadge': 'PULSUZ',
      'skill.title': 'Pulsuz AI skill · mcagency', 'skill.teaser': 'Skill + addım-addım PDF bələdçi, ikisi də pulsuz.', 'skill.more': 'Skill-ə bax',
      'skill.free': 'Pulsuz', 'skill.eyebrow': 'AI skill', 'skill.h2': 'AI skill-imizi pulsuz əldə edin',
      'skill.lead': 'Pulsuz AI skill və onu necə istifadə edəcəyinizi addım-addım göstərən PDF bələdçi.', 'skill.stripLabel': 'Nümunə videolar',
      'skill.included': 'Daxildir', 'skill.inc1': 'Skill + PDF bələdçi.', 'skill.inc2': 'İkisi də pulsuz.',
      'skill.nameLabel': 'Skill', 'skill.name': 'Instagram skilli, Azərbaycan dilində', 'skill.desc': 'Claude-u Instagram köməkçisinə çevirir və tam Azərbaycan dilində işləyir. Adi cümlə ilə yazırsan, məsələn “qiymət haqqında reel yaz”, o da sənin danışıq tərzinlə hazırlayır:',
      'skill.f1': 'Reel ssenarisi: 26 formuldan hook, mətn, ekran yazısı və saniyəli kadr planı', 'skill.f2': 'Caption, karusel, story və həftəlik kontent planı', 'skill.f3': 'Ünsiyyət: şərhlər, şərhlərə cavablar və DM-lər', 'skill.f4': 'Profil: 100 ballıq qiymət və bio-nun yenidən yazılması', 'skill.f5': 'Statistika: təhlil edir, hansı postun işlədiyini və niyə işlədiyini deyir',
      'skill.check': 'Ən faydalı tərəfi: yazdığını paylaşmazdan əvvəl yoxlayır. Hooka bal verir, zəif başlanğıcı tutur (“Salam dostlar” 100-dən 1 bal alır). Mətndən AI izlərini də təmizləyir (“həyata keçirmək”, “mühüm rol oynayır” kimi şablon sözləri).',
      'skill.pdfLabel': 'PDF bələdçi', 'skill.pdfTitle': 'Necə istifadə etməli', 'skill.pdfDesc': 'Skill-i quraşdırmaqdan ilk reelə qədər hər addım. 10 səhifə, Azərbaycan dilində.',
      'skill.s1t': 'Yüklə', 'skill.s1p': 'Skill-i ZIP faylı kimi və PDF bələdçini pulsuz götürün.',
      'skill.s2t': 'Bələdçiyə bax', 'skill.s2p': 'PDF skill-i necə əlavə etməyi addım-addım göstərir.',
      'skill.s3t': 'İstifadə et', 'skill.s3p': 'Nə lazım olduğunu yazın, qalanını skill edir.',
      'skill.pdfFile': 'Istifade-Beledcisi.pdf', 'skill.btn': 'Pulsuz yüklə', 'skill.guideBtn': 'PDF bələdçini aç',
      'skill.price': '0 € · Pulsuz', 'skill.soon': 'Yükləmə çox tezliklə açılacaq.',
      'nav.menu': 'Menyu', 'nav.lang': 'Dil', 'skip': 'Məzmuna keç',
      'footer.line': 'Motion dizayn studiyası · © 2026',

      'home.title': 'mcagency · Motion dizayn studiyası',
      'hero.eyebrow': 'Yeni layihələr qəbul edirik', 'hero.h1a': 'Baxış və satış gətirən', 'hero.h1b': 'animasiyalar', 'hero.h1c': '',
      'hero.lead': 'mcagency tətbiqlər, brendlər və sosial media üçün göz oxşayan animasiyalar, fərdi dizayn və video montaj hazırlayır. İşlərimizdən bəyəndiyiniz üslubu seçin, sizin versiyanızı biz hazırlayaq.',
      'hero.cta1': 'Layihəyə başlayaq', 'hero.cta2': 'İşlərimizə baxın',
      'stats.label': 'Rəqəmlərimiz', 'stats.tiktok': 'TikTok izlənməsi', 'stats.instagram': 'Instagram izlənməsi', 'stats.pieces': 'Portfoliodakı iş',
      'tick.1': 'Kinetik yazı', 'tick.2': 'Məhsul interfeysi', 'tick.3': 'Data və xəritələr', 'tick.4': 'Personajlar', 'tick.5': 'Naxışlar', 'tick.6': 'Sosial media', 'tick.7': 'Təqdimat videoları',
      'home.eyebrow': 'Seçilmiş işlər', 'home.h2': 'İşlərimizə qısa baxış', 'home.all': 'Bütün işlərə baxın',
      'reels.eyebrow': 'Real layihələr', 'reels.h2': 'Kanallarımızdan xəritə animasiyaları', 'reels.lead': 'AvropadaSən və BenAvrupadayım kanalları üçün hazırladıqlarımız: hekayəni danışan xəritələr, marşrutlar və rəqəmlər.',
      'cta.h2': 'Animasiya ideyanız var?', 'cta.p': 'Bizə yazın, briefinizə uyğun qiymət təklifi hazırlayaq.', 'cta.btn': 'Bizimlə əlaqə',

      'work.title': 'İşlərimiz · mcagency', 'work.eyebrow': 'Portfolioda 27 iş', 'work.h1': 'İşlərimiz',
      'work.lead': 'Öz kanallarımız üçün hazırladığımız videolar və kodla qurulmuş qısa animasiyalar. Hər birini brendinizin rəng və sözləri ilə yenidən hazırlaya bilərik.',
      'loops.eyebrow': 'Animasiyalar', 'loops.h2': 'Kodla hazırlanmış motion',
      'work.filters': 'İşləri süzgəcdən keçir', 'work.allf': 'Hamısı', 'card.ask': 'Sifariş et',
      'studio.eyebrow': 'Studiya', 'studio.h3': 'Başqa bir ideyanız var?', 'studio.p': 'İdeyanızı yazın, yalnız sizə məxsus bir iş hazırlayaq.', 'studio.link': 'Layihəyə başlayaq',

      'services.title': 'Xidmətlər · mcagency', 'services.eyebrow': 'Xidmətlər', 'services.h1': 'Nə sifariş edə bilərsiniz',
      'services.lead': 'Hər iş sayt, tətbiq və ya sosial media lentində işləyən qısa, təkrarlanan animasiyadır.',
      'svc.1.dd': 'Tətbiqiniz və ya saytınız hərəkətdə: toxunuşlar, yazı, bildirişlər və nəticələr, ekran yazısı olmadan.',
      'svc.2.dd': 'Sözlərin özünün hərəkət etdiyi başlıq, sitat və ya təqdimat cümləsi.',
      'svc.3.dd': 'Sayaraq böyüyən qrafiklər, özü çəkilən marşrutlar, yadda qalan rəqəmlər.',
      'svc.4.dd': 'Xarakterli maskot və ya brendinizin forma və rənglərindən qurulmuş qrafik animasiya.',
      'svc.5.dd': 'Yalnız şirkətiniz üçün hazırlanan vizuallar: brend qrafikası, sosial media şablonları, üz qabıqları və təqdimat slaydları.',
      'svc.6.dd': 'Çəkilişlərinizi Reels, TikTok və YouTube videolarına çeviririk: altyazı, musiqi, xəritə və motion qrafika ilə.',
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
      'form.sending': 'Göndərilir…', 'form.lang': 'Saytın dili', 'form.error': 'Sorğu göndərilmədi. İnterneti yoxlayıb yenidən cəhd edin.',
      'result.h3': 'Təşəkkürlər, sorğunuz göndərildi', 'result.p': 'Tezliklə emailinizə cavab yazacağıq. Göndərdiyiniz sorğu:', 'result.back': 'Yeni sorğu göndər',

      'type.design': 'Şirkətlər üçün fərdi dizayn', 'type.video': 'Video montaj',
      'r.kettle-descaling-3d': 'Çaydanın təmizlənməsi (3D)', 'r.free-skill-promo': 'Pulsuz skill reklamı', 'r.hook-score': 'Hook balı', 'r.street-animation': 'Küçə animasiyası', 'r.isometric-delivery': 'İzometrik çatdırılma', 'r.language-guides': 'Dil bələdçiləri reklamı', 'r.who-uses-the-euro': 'Avronu kimlər istifadə edir', 'r.zabka-map': 'Xəritədə Żabka və BİM', 'r.german-place-names': 'Alman yer adları', 'r.minimum-wage-map': 'Avropada minimum maaş', 'r.ford-1963-route': 'Ford və 1963-cü il', 'r.five-signs-map': 'Avropadakı türklər', 'r.where-brands-come-from': 'Brendlər haradandır', 'r.what-100-euros-buys': '100 avroya nə alınır', 'r.find-the-city': 'Şəhəri tap viktorinası',
      'type.product': 'Məhsul demosu', 'type.kinetic': 'Kinetik yazı', 'type.data': 'Data və ya xəritə', 'type.character': 'Personaj və ya naxış', 'type.other': 'Başqa bir şey',

      'w.make-frames-move.title': 'Kadrları hərəkətə gətir', 'w.make-frames-move.alt': '“Make frames move, repeat” sözləri bir-bir ekrana çırpılır',
      'w.notifications.title': 'Bildirişlər', 'w.notifications.alt': 'Kilid ekranında telefon bildirişləri üst-üstə yığılır',
      'w.elastic-type.title': 'Elastik şrift', 'w.elastic-type.alt': '“Europe” sözünün hərfləri dartılıb sıxılır',
      'w.halftone-liquid.title': 'Nöqtəli maye', 'w.halftone-liquid.alt': 'Nöqtələrdən yaranan damlalar birləşib ayrılır',
      'w.growing-chart.title': 'Böyüyən qrafik', 'w.growing-chart.alt': 'Sütunlu qrafik böyüyür, sayğac artır',
      'w.open-server.title': 'Açıq server', 'w.open-server.alt': 'Dünyanın hər yerindən serverə giriş cəhdləri uçur, sonra firewall qalxanı portu bağlayır',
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
