# mcagency

mcagency: canvas ilə çəkilmiş 15 animasiyalıq portfolio və sifariş forması. Forma hələ demodur, heç yerə göndərmir.

Yerli baxış: `python3 -m http.server 4188`, sonra http://localhost:4188

Səhifələr: `index.html` (ana), `work.html` (işlər), `services.html` (xidmətlər), `contact.html` (demo forma).

- `works.js`: animasiyalar (hər biri `draw(c, t, W, H)`) və onların siyahısı
- `i18n.js`: AZ/EN mətnləri
- `layout.js`: bütün səhifələrdə ortaq menyu və footer
- `stats.js`: hero-dakı sayılan rəqəmlər (TikTok/Instagram rəqəmləri hələ nümunədir)
- `reels.js` + `media/`: kanallardan (AvropadaSən, BenAvrupadayım) qısa, səssiz xəritə klipləri
- `gallery.js`, `contact.js`, `hero.js`, `player.js`, `style.css`

Fayl dəyişəndə HTML-dəki `?v=` nömrəsini yeniləyin, yoxsa brauzer köhnə faylı keşdən götürə bilər.
