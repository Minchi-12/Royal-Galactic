# Royal Galactic — Leveller (1–20)

Level verisi: [`js/levels.js`](../js/levels.js). Her level bir harita (satır satır karakterler), renk sayısı ve hamle sayısından oluşur.

20 level ilk iki gezegeni kapsar: **Taç Ay** (1–10) ve **Bahçe Gezegeni** (11–20). Tanıtım leveli yoktur; her level oyuncunun mekanikleri bildiğini varsayar. İlk 50 levelin altı engeli 20 levele sıkıştırıldı, çeşitlilik için dört ileri engel (Nebula Mikseri, Kuvvet Alanı, Kozmik Sarmaşık, Astronot Köpek) erkene alındı. Her 10 levelde bir Eclipse Savaşı yapılır.

## Harita kodları

```
.  taş            #  tahta dışı (boşluk)     s  Terraform Toprağı
1 2 3  Kargo Kutusu (kat sayısı)             U  Kraliyet Uydusu (2×2)
T  Yıldız Postası Teleportu                  e  Uzaylı Yumurtası
F  Yakıt Tankı    M  Nebula Mikseri (2×1)    k  Kuvvet Alanı
v  Kozmik Sarmaşık                           d  Kayıp Astronot Köpek
a  Avcı   h  Kalkan   y  Mayın Atıcı   B  Amiral Gemisi
```

Örnek, Level 6 (alt alta iki 9×3 tahta):

```
2.e...e.2
.........
..2...2..
#########
sssssssss
sssssssss
sssssssss
```

## Level tablosu

Kazanma oranları gerçek hamle sınırıyla, her bot için 200 deneme. PU/hamle akıllı botun ölçümü; normal levelin hedef bandı 0,5–0,9.

| L | Ad | Tahta | Engeller | Renk | Hamle | Akıllı | Orta | Rahat | PU/hamle |
|---|---|---|---|---|---|---|---|---|---|
| 1 | Kraliyet Üssü | 9×9 kare | Kargo Kutusu 1 ve 2 kat | 4 | 19 | 94% | 99% | 29% | 0,92 |
| 2 | Ay Bahçesi | 9×9 sekizgen | Terraform Toprağı (30) | 5 | 28 | 98% | 64% | 19% | 0,79 |
| 3 | Fırlatma Rampası | 9×9 kum saati | Kutu + Toprak | 4 | 22 | 90% | 72% | 25% | 0,97 |
| 4 | Yumurta Kuleleri | 9×9 çift kule | Uzaylı Yumurtası (10) + 2 katlı kutu | 4 | 22 | 90% | 96% | 30% | 0,68 |
| 5 | Uydu Hattı · Zor | 9×9 kare | Kraliyet Uydusu ×3 (24 panel) | 4 | 20 | 66% | 74% | 6% | 1,06 |
| 6 | Yörünge Koridoru | Çift yatay 9×3 | Üstte kutu + yumurta, altta toprak (27) | 3 | 22 | 93% | 97% | 42% | 1,05 |
| 7 | Posta Halkası | 9×9 halka | Teleport ×2 (8'er mektup) + kutu | 4 | 34 | 94% | 92% | 6% | 0,73 |
| 8 | Yakıt İstasyonu | 8×8 kare | Yakıt Tankı ×4 + kutu | 4 | 18 | 86% | 68% | 6% | 0,89 |
| 9 | Krater Tarlası · Zor | 9×9 sütunlu | Toprak + 2 katlı kutu, delikli sıralar | 4 | 20 | 82% | 37% | 4% | 0,93 |
| 10 | Eclipse Savaşı: Öncü Filo | 9×9 kare | Avcı ×2, Kalkan, Mayın Atıcı ×2 | 4 | 29 | 95% | 38% | 16% | 1,25 |
| 11 | Sera Kapısı | 9×9 at nalı | Yumurta + Toprak | 4 | 20 | 92% | 82% | 20% | 0,65 |
| 12 | Nebula Laboratuvarı | 9×9 kare | Nebula Mikseri (kırmızı→mavi) + 3 katlı kutu | 5 | 31 | 89% | 96% | 10% | 0,71 |
| 13 | Uzay Asansörü | Çift dikey 3×9 | Kutu 1-2 kat + yumurta + toprak | 3 | 19 | 90% | 97% | 44% | 0,80 |
| 14 | Kristal Haç · Zor | 9×9 artı | Uydu ×2 + Toprak | 4 | 19 | 88% | 60% | 10% | 0,57 |
| 15 | Kalkan Odası · Zor | 7×7 kare | Kuvvet Alanı ×4 + 2 katlı kutu ×5 | 4 | 30 | 98% | 46% | 35% | 0,55 |
| 16 | Kayıp Köpekler | 9×9 elmas | Astronot Köpek ×4 + 2 katlı V kutu dizisi | 4 | 21 | 92% | 68% | 14% | 0,94 |
| 17 | Sarmaşık Bahçesi · Zor | 6×6 kare | Kozmik Sarmaşık (18) | 4 | 17 | 80% | 71% | 8% | 0,35 |
| 18 | Çift Kubbe · Ödül | Çift 5×5 | Toprak (30) + yumurta, İlk PU sonrası dolum | 3 | 14 | 100% | 95% | 59% | 1,30 |
| 19 | Kraliyet Serası · Çok zor | 9×9 halka | Tank ×2 + Teleport ×2 + Toprak | 4 | 32 | 62% | 44% | 6% | 0,79 |
| 20 | Eclipse Savaşı: Amiral Gemisi | 9×9 kare | Amiral (14 can) + Kalkan ×2 + Avcı ×2 + Mayın ×2 | 4 | 36 | 56% | 96% | 4% | 1,07 |

**Zorluk dişlisi:** her 4–5 levelde bir zor level, 10 ve 20'de savaş, 18'de ödül nefesi, 19'da en zor normal level.

Okuma notları:

- Akıllı bot hedef yerine kaskad peşinde koştuğu için hedefin tek ve büyük olduğu levellerde (L5, L20) Orta bottan geride kalıyor. İnsan oyuncu bu levellerde muhtemelen Orta'ya daha yakın oynar.
- L10 ve L15'te Orta bot zorlanıyor: Kalkan'ı önce vurması, Kuvvet Alanı'nı power-up ile kırması gerektiğini "bilmiyor". Bu, iki levelin öğrettiği şeyin kendisi.
- Tek başına 9×3, 3×9 ya da 5×5 tahta kullanılmadı: bu kadar küçük bir alana sığan engel sayısı az, level süresi kısa kalıyordu. Bu tahtalar ikili olarak kuruldu.

## Hamle kalibrasyonu

Her level sınırsız hamleyle botlara oynatılır ve bitirmek için gereken hamle dağılımı çıkarılır. Önerilen hamle, iki yüzdeliğin büyüğüdür:

| Zorluk | Orta botun kazanma hedefi | Akıllı bot güvenlik payı |
|---|---|---|
| Normal | %65 | %90 |
| Zor | %40 | %75 |
| Çok zor | %30 | %65 |
| Savaş | %45 | %75 |
| Ödül | %95 | %99 |

L5, L9, L15 ve L20'nin hamleleri sonradan elle ayarlandı.

## Yeni level eklemek

`js/levels.js` içindeki `LEVELS` dizisine bir nesne ekleyin:

```js
{ id: 21, name: 'Yeni Level', planet: 'Halkalı Balo Gezegeni', board: '9×9 kare', diff: 'Normal',
  colors: 4, moves: 25, note: 'Kısa açıklama.',
  map: ['.........', '.........', '..2...2..', /* ... 9 satır ... */] }
```

İsteğe bağlı alanlar: `tele` (teleport başına mektup), `mixer: { from, to }` (renk indeksleri), `fighterHp`, `bossHp`, `refill: 'chain'` (İlk PU sonrası dolum). Hamle sayısını belirlemek için leveli test tezgâhında (`lab.html`) botlarla oynatın.
