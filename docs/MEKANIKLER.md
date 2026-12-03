# Royal Galactic — Oynanış Mekanikleri

Royal Galactic bir tap-to-blast bulmaca oyunudur: aynı renkteki en az 2 bitişik iteme dokununca grubun tamamı patlar. Oyunu türün geri kalanından ayıran kural şudur:

> **Power-up'ın türünü grubun büyüklüğü değil şekli belirler; power-up'ı oyuncunun dokunuşu değil kaskad üretir.**

Royal Match'in şekil mantığı, Toon Blast'ın dokunma rahatlığıyla birleşir. Oyuncunun becerisi düşüşü okuyup kaskadı kendi hamlesiyle kurmaktır.

Kuralların kodu: [`js/engine.js`](../js/engine.js).

## 1. Dokunuş

Her dokunuş 1 hamle harcar ve üç şeyden birini yapar:

1. 2 ya da daha fazla aynı renk taştan oluşan bir öbeği patlatır,
2. tahtadaki bir power-up'ı ateşler,
3. yan yana iki power-up'ı birleştirir (kombo).

Dokunuş hiçbir zaman power-up üretmez.

## 2. Kaskad

Taşlar düşüp yerine oturduğunda, içinde şekil olan her öbek kendiliğinden o şeklin power-up'ına döner. Zincir tahtada şekil kalmayana kadar sürer.

| Öncelik | Öbeğin içerdiği şekil | Min. taş | Power-up |
|---|---|---|---|
| 1 | Düz 5+ sıra | 5 | Nova Çekirdeği |
| 2 | L ya da T (3+3) | 5 | Kara Delik |
| 3 | 2×2 kare | 4 | Kraliyet UFO'su |
| 4 | Düz 4'lü sıra | 4 | Kuyruklu Yıldız Roketi |
| – | Hiçbiri | 2+ | Power-up yok; kendiliğinden patlamaz |

Kurallar:

- **Öbeğin tamamı gider.** Dönüşen öbekte parça kalmaz; 5'i L şeklinde olan 6'lı öbekte 6. taş da gider. Yalnız şekli kuran taşların gitmesi denendi; power-up'ı %10–20 azalttı ve dönüşümlerin %70'inde anlamsız 1–2 taşlık kuyruk bıraktı.
- **Şekil yoksa power-up yok.** 8 taşlık zikzak bir öbek kendiliğinden patlamaz; oyuncu dokunursa normal patlar.
- **Her dönüşüm tek power-up verir.** Öbek birden fazla şekil içeriyorsa tablodaki en yüksek öncelik kazanır. Kaskadda doğan power-up'lar hamle harcamaz.
- **Doğum yeri:** Power-up, şekli tamamlayan ve en son yerine oturan taşın karesinde doğar; oyuncu düşüşü izlerken nereye bakıyorsa orada belirir.
- **Önizleme yok, parlama var.** Kaskadın bulduğu öbek kısa bir süre parlar, sonra döner.
- **Girdi kilidi yok.** Her taş yerine oturduğu an kontrol edilir; zincir sürerken oyuncu oturmuş taşlara dokunabilir.
- **Roket yönü** oluştuğu 4'lü çizginin yönüdür: yatay çizgi satırı, dikey çizgi sütunu temizler.

## 3. Akıllı dolum

Yukarıdan gelen yeni taşlar kaskadı şansla beslerse zincir oyuncunun kararı olmaktan çıkar. Dolum kapalıyken power-up'ların %70'inin şeklinde yeni düşmüş bir taş var.

- **Her zaman %100 (varsayılan):** Yeni gelen taş bir şekli tamamlayacaksa rengi şekil kurmayan bir renge çevrilir. Şans payı %12'ye iner; planlı oyuncu rahat oyuncudan 2,8 kat fazla power-up alır.
- **İlk PU sonrası:** Hamlenin ilk power-up'ından sonra dolum serbest kalır. Ödül levelinde ve cömert dolumda kullanılır.

## 4. Başlangıç ve karıştırma

Level tahtası şekilsiz dağıtılır; yoksa oyun ilk hamleden önce power-up üretirdi. Tahtada ne ikili grup ne power-up kalırsa taşlar karıştırılır ve tahta yine şekilsiz hâle getirilir. Karıştırma grup çıkaramazsa bir ikili garanti edilir.

## 5. Kombolar ve zincirleme

Yan yana iki power-up'tan birine dokununca ikisi birleşir (1 hamle). Üç ya da daha fazla power-up bitişikse dokunulan ile en yakını birleşir. Bir power-up'ın patlamasının değdiği başka bir power-up zincirleme ateşlenir. Kombo listesi: [OYUN-TASARIMI.md](OYUN-TASARIMI.md#kombolar).

## 6. Engel hasarı

Engeller üç yoldan 1 kat hasar alır: yanında grup patlatılınca, yanında bir öbek kaskadda dönünce, ya da power-up değince. Kaskad da hasar verdiği için oyuncunun hedefi kaskadı engelin yanında kurmaktır. İstisnalar: Terraform Toprağı yalnız doğrudan üstündeki patlamayla, Kuvvet Alanı yalnız power-up ya da booster ile temizlenir; Yakıt Tankı hücreleri renge bağlıdır.

## 7. Zorluk kolları

| Kol | Etkisi |
|---|---|
| **Renk sayısı** | Kaskad yoğunluğunu en çok değiştiren düğme. Engelsiz 9×9'da 100 hamlede 3 renkte 337, 4 renkte 142, 5 renkte 81 power-up. |
| **Tahta şekli** | Kare (9×9–6×6), sekizgen, kum saati, halka, at nalı, artı, elmas, sütunlu; ikili tahtalar (iki 9×3, iki 3×9, iki 5×5). Dar tahtada dikey Roket/Nova kurulamaz. |
| **Engel türü ve sayısı** | Engel tahtayı küçültür ve beslemeyi keser. Kraliyet Uydusu power-up'ı %42, Terraform Toprağı yalnız %6 azaltır. |
| **Hamle sayısı** | Botlarla kalibre edilir ([LEVELS.md](LEVELS.md)). |

Renk kuralları: 4 renk engelli normal levellerin ana ayarı; 5 renk yalnız hafif engelli açık tahtada (6×6'dan küçük tahtada hiç); 3 renk yalnız dar ikili tahtalarda ve ödül levelinde. Normal levelin hedef bandı hamle başına 0,5–0,9 power-up.

## 8. İkili ve boşluklu tahtalar

Her sütunun en üstteki gerçek karesi taş üretir. Boşlukların (`#`) üstünde kalan taşlar boşluğun üstünden atlayıp alttaki kareye geçer; ikili tahtalarda üstteki tahtanın taşları ve yumurtaları bu yolla alttakine iner.

## 9. Oyun içi kurallar

- **Boosterlar:** başlangıçta level başı boosterlardan 3'er, Lazer Asası'ndan 3, diğer level içi boosterlardan 2'şer. Her galibiyet rastgele +1 booster verir.
- **Ek hamle:** kaybedince bir kez +5 hamle.
- **Cömert dolum:** aynı levelde 3 kayıp üst üste gelince bir sonraki deneme "İlk PU sonrası" dolumla oynanır; galibiyet sayacı sıfırlar.
- **Yıldız:** her level 1 yıldız; gezegen ışığı tamamlanan level sayısıyla artar.
- **Test modu:** bütün leveller açık, boosterlar sınırsız.

## 10. Test tezgâhı

[`lab.html`](../lab.html) aynı motoru botlarla oynatır. Üç bot vardır:

- **Akıllı:** kaskadı öngörür (planlı oyuncu),
- **Orta:** kaskadı öngörmez ama hedefe çalışır (insana en yakın),
- **Rahat:** rastgele oynar.

Rastgelelik tohumludur; ölçümler tekrarlanabilir. Tezgâh hamle başına power-up, kaskad şans payı, karıştırma sıklığı ve kazanma oranını gösterir.
