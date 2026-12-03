# Royal Galactic — Hikâye ve Oyun Öğeleri

Bu dosya oyunun hikâyesini ve tahtadaki bütün öğelerin kısa tanımlarını içerir: match itemları, power-up'lar, kombolar, boosterlar ve engeller. Kuralların nasıl işlediği [MEKANIKLER.md](MEKANIKLER.md), levellerin listesi [LEVELS.md](LEVELS.md) dosyasındadır.

## Hikâye

Yeryüzünde yenilen Dark King uzaya kaçmış ve gezegenlerin ışığını çalıyor. Kaptan Bella, kraliyet ailesiyle birlikte Royal Starship'e binip söndürülen gezegenleri tek tek yeniden inşa ediyor.

1. **Düşen Yıldız:** Şato bahçesine bir göktaşı düşer; bu bir Yıldız Tacı parçasıdır. Wizard sırrı çözer: tacın mücevherleri bir zamanlar galaksinin yıldızlarıymış ve Dark King onları tek tek söndürüyor.
2. **Yolculuk:** Builder ilk uzay gemisini inşa eder. Her gezegen karanlık ve harap açılır. Gezegen inşa edildikçe ışığı geri gelir ve bir taç parçası kazanılır.
3. **Final:** Taç tamamlanınca ekip Karanlık Yıldız'a gider ve Dark King'le son savaşı yapar (Eclipse Savaşları).

| Karakter | Rolü |
|---|---|
| Kaptan Bella | Royal Starship'in kaptanı, oyuncunun rehberi |
| Wizard | Navigatör; yıldız haritasını okur |
| Builder | Uzay mimarı; gezegen görevlerini verir |
| Butler | Komik figür; sıfır yerçekiminde tepsisi hep uçar |
| King Robert ve King Richard | Hologram konuklar; Robert her gezegene kendi heykelini dikmeye çalışır |
| Dark King | Kötü karakter; kara delik zırhlısıyla gezegenlerin ışığını emer |

**Meta döngü:** Level kazanılır, 1 yıldız alınır. Yıldızlarla gezegen görevleri tamamlanır. Gezegenin 10. levelinde Öncü Filo'ya, 20. levelinde Amiral Gemisi'ne karşı Eclipse Savaşı yapılır. Gezegen aydınlanınca yıldız haritasında bir sonrakine uçulur. Bu repodaki 20 level ilk iki gezegeni (Taç Ay, Bahçe Gezegeni) kapsar.

## Match itemları

Beş temel item var. Her biri tek bir şekil ve tek bir renkten oluşur; renk körü oyuncu da itemları yalnız siluetinden ayırt edebilir. Bir levelde kaç renk kullanılacağı (3, 4 ya da 5) zorluğu ayarlayan bir koldur.

| Renk | Item | Silueti |
|---|---|---|
| Sarı | Yıldız | Beş köşeli, fasetli yıldız |
| Mavi | Hilal ay | Kalın, yuvarlak uçlu hilal |
| Mor | Halkalı gezegen | Daire ve tek çapraz halka |
| Yeşil | Kristal | Altıgen kesimli kristal |
| Kırmızı | Taç | Üç uçlu basit taç |

## Power-up'lar

Power-up'ı grubun büyüklüğü değil şekli belirler ve power-up'ı oyuncunun dokunuşu değil kaskad üretir (ayrıntı [MEKANIKLER.md](MEKANIKLER.md)).

| Şekil | Power-up | Etki |
|---|---|---|
| Düz 5'li sıra | Nova Çekirdeği | Tahtada en çok bulunan rengin bütün itemlarını temizler |
| L ya da T | Kara Delik | Kendini merkez alan 5×5 alanı temizler |
| 2×2 kare | Kraliyet UFO'su | Kendi karesini ve + komşularını temizler, sonra uçup hedefe en çok katkı sağlayacak kareye çarpar |
| Düz 4'lü sıra | Kuyruklu Yıldız Roketi | Şeklin yönünde satırı ya da sütunu temizler |

## Kombolar

Yan yana iki power-up'tan birine dokununca ikisi birleşir (1 hamle).

| Kombinasyon | Adı | Etki |
|---|---|---|
| Roket + Roket | Yıldız Haçı | Satır ve sütun birlikte temizlenir |
| Roket + Kara Delik | Kozmik Kanallar | 3 satır ve 3 sütun temizlenir |
| Roket / Kara Delik + UFO | Uydu Teslimatı | UFO öteki power-up'ı hedefe taşır, orada ateşlenir |
| UFO + UFO | Filo | 3 UFO üç ayrı hedefi vurur |
| Kara Delik + Kara Delik | Kuasar | 7×7 alan temizlenir |
| Nova + Roket / Kara Delik / UFO | Dönüşüm | En çok bulunan rengin itemları o power-up'a döner ve sırayla ateşlenir |
| Nova + Nova | Big Bang | Bütün tahta temizlenir |

## Boosterlar

Boosterlar hamle harcamaz ve kaskad kuralına uyar: açtıkları boşluğa düşen taşlar şekil kurarsa power-up doğar.

| Booster | Tür | Etki |
|---|---|---|
| Roket | Level başı | Tahtaya rastgele bir Roket yerleştirir |
| Kara Delik | Level başı | Tahtaya rastgele bir Kara Delik yerleştirir |
| Nova | Level başı | Tahtaya rastgele bir Nova Çekirdeği yerleştirir |
| Kraliyet Lazer Asası | Level içi | Seçilen tek kareyi temizler ya da bir engelden 1 kat alır |
| Starship Geçişi | Level içi | Seçilen satırı temizler |
| Yörünge Topu | Level içi | Seçilen sütunu temizler |
| Sıfır Yerçekimi | Level içi | Tahtayı karıştırır ve yine şekilsiz hâle getirir |

## Engeller

Aksi belirtilmedikçe engeller üç yoldan 1 kat hasar alır: yanında bir grup patlatılınca, yanında bir öbek kaskadda power-up'a dönünce ya da bir power-up değince.

| Engel | Harita kodu | Kural |
|---|---|---|
| Kargo Kutusu | `1` `2` `3` | Sabit; 1–3 kat. Altına taş düşmesini engeller |
| Terraform Toprağı | `s` | Taşın altındaki zemin. Yalnız üstündeki taş patlayınca temizlenir, kare çimene döner |
| Kraliyet Uydusu | `U` | 2×2, sabit, 8 panel; her hasar bir panel koparır |
| Yıldız Postası Teleportu | `T` | Üretici; her hasarda hedef sayacına bir yıldız mektubu gönderir |
| Uzaylı Yumurtası | `e` | 1 kat; taş gibi düşer, nereye ineceğini okumak gerekir |
| Yakıt Tankı | `F` | Dört renkli hücre; her hücre yalnız kendi rengindeki patlamayla dolar, power-up renksiz doldurur |
| Nebula Mikseri | `M` | 2×1, 5 vuruş. Patlayınca bir rengin bütün taşları başka renge döner |
| Kuvvet Alanı | `k` | Tek kare; yalnız power-up ya da booster kırar |
| Kozmik Sarmaşık | `v` | Bir hamlede hiçbir sarmaşık hasar almazsa komşu bir kareye yayılır |
| Kayıp Astronot Köpek | `d` | Taş gibi düşer, patlamaz; sütunun dibine inince kurtarılır |

### Eclipse filosu (savaş levelleri)

| Gemi | Harita kodu | Davranış |
|---|---|---|
| Avcı Gemisi | `a` | Her hamle sonunda bir kare yana kayar, duvara gelince döner |
| Kalkan Gemisi | `h` | Yanındaki gemileri korur; o düşmeden komşuları hasar almaz |
| Mayın Atıcı | `y` | 3 hamlede bir tahtaya 1 katlı asteroit bırakır |
| Amiral Gemisi | `B` | Boss (14 can). Canı yarıya inince 4 hamlede bir sütunu bir hamleliğine karartır |
