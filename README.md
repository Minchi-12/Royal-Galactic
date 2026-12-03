# Royal Galactic

**Kaskadla power-up üreten bir tap-to-blast bulmaca oyunu: oynanabilir prototip, 20 level ve bot tabanlı test tezgâhı.**

Tasarım ve geliştirme: **İsmail Hakkı Bakır**

---

### English summary

Royal Galactic is a tap-to-blast mobile puzzle game concept with a playable browser prototype. Its core twist: **a power-up's type is set by the shape of a cluster, not its size, and power-ups are created only by cascades, never by the player's tap.** After tiles fall, any settled cluster that contains a 4-line, 2×2 square, L/T or 5-line shape turns into a Rocket, UFO, Black Hole or Nova. A "smart refill" rule stops new tiles from completing shapes by luck, so cascades reward players who read the fall.

The repo contains:

- a playable game with **20 levels** across two planets, 10 obstacle types and two boss battles,
- a **test bench** that plays the same engine with three bots (planning, goal-focused, random) to measure power-ups per move, luck share, shuffles and win rates,
- design docs (story, items, obstacles, mechanics, level data) in Turkish.

Plain HTML, CSS and JavaScript; no build step and no libraries. The only external file is the Google Fonts stylesheet (Cinzel, Nunito); offline the game falls back to system fonts.

---

## Oyna

Depoyu indirip `index.html` dosyasını tarayıcıda açın. Test tezgâhı için `lab.html`.

GitHub Pages açıksa oyun doğrudan şu adreste oynanır: https://minchi-12.github.io/Royal-Galactic/

Tek dış bağlantı Google Fonts (Cinzel, Nunito); internet yoksa oyun sistem fontlarıyla çalışır.

## Dokümanlar

| Dosya | İçerik |
|---|---|
| [docs/OYUN-TASARIMI.md](docs/OYUN-TASARIMI.md) | Hikâye, karakterler, match itemları, power-up'lar, kombolar, boosterlar, engeller |
| [docs/MEKANIKLER.md](docs/MEKANIKLER.md) | Oynanış mekanikleri: kaskad, şekil önceliği, akıllı dolum, engel hasarı, zorluk kolları |
| [docs/LEVELS.md](docs/LEVELS.md) | 20 levelin tablosu, harita kodları, bot ölçümleri, hamle kalibrasyonu |

## Öne çıkanlar

- **Şekil → power-up:** Düz 4'lü Roket, 2×2 UFO, L/T Kara Delik, düz 5'li Nova. Şekilsiz öbek ne kadar büyük olursa olsun power-up vermez.
- **Power-up'ı yalnız kaskad üretir:** Dokunuş öbek patlatır, power-up ateşler ya da kombo yapar.
- **Akıllı dolum:** Yeni gelen taşın şansla şekil kurması engellenir; şans payı %70'ten %12'ye iner, planlı oyuncu rahat oyuncudan 2,8 kat fazla power-up alır.
- **Veriye dayalı level tasarımı:** Her level üç botla 200'er kez oynatıldı; hamle sayıları hedef kazanma oranlarına göre kalibre edildi.
- **10 engel + Eclipse filosu:** Kargo Kutusu, Terraform Toprağı, Kraliyet Uydusu, Yıldız Postası Teleportu, Uzaylı Yumurtası, Yakıt Tankı, Nebula Mikseri, Kuvvet Alanı, Kozmik Sarmaşık, Kayıp Astronot Köpek; Avcı, Kalkan, Mayın Atıcı ve Amiral Gemisi.
- **Farklı tahta şekilleri:** kare, sekizgen, kum saati, halka, at nalı, artı, elmas, sütunlu ve ikili tahtalar (iki 9×3, iki 3×9, iki 5×5).

## Proje yapısı

```
index.html        Oyun: level haritası, tahta, boosterlar
lab.html          Test tezgâhı: botlar, ölçümler, tohumlu rastgelelik
css/style.css     Arayüz stilleri
js/engine.js      Oyun motoru: kaskad, şekil tespiti, akıllı dolum, power-up, kombo, engeller, botlar
js/levels.js      20 levelin verisi (harita, renk, hamle)
js/sprites.js     Itemlar, power-up'lar ve engellerin çizimleri
js/board.js       Tahta çizimi ve animasyonlar
docs/             Tasarım dokümanları
```

## Not

Royal Galactic, bir oyun tasarımı vaka çalışması (game design case study) için hazırlanmış kişisel bir konsept projedir. Dream Games ya da başka bir şirketle bağlantılı değildir; hikâyedeki karakter göndermeleri konseptin hayalî kurgusuna aittir.
