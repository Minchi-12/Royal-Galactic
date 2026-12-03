/* Royal Galactic — kampanya levelleri (1–20)
 * Harita: her satır bir tahta satırı. Karakterler js/engine.js içindeki loadMap açıklamasında.
 *   .  taş   #  tahta dışı   s  toprak   1/2/3  Kargo Kutusu   U  Kraliyet Uydusu (2×2)
 *   T  Yıldız Postası Teleportu   e  Uzaylı Yumurtası   F  Yakıt Tankı   M  Nebula Mikseri (2×1)
 *   k  Kuvvet Alanı   v  Kozmik Sarmaşık   d  Astronot Köpek   a/h/y/B  Eclipse filosu
 * moves: botlarla hedef kazanma oranına göre kalibre edildi (docs/LEVELS.md).
 * refill: 'always' = akıllı dolum %100 (varsayılan), 'chain' = İlk PU sonrası (ödül leveli).
 */
(function (root) {
const LEVELS = [
  { id: 1, name: 'Kraliyet Üssü', planet: 'Taç Ay', board: '9×9 kare', diff: 'Normal', colors: 4, moves: 19,
    note: 'İki sıra kutu tahtayı üçe böler; 2 katlı orta sıra düşüşü keser.',
    map: ['.........', '.........', '111...111', '.........', '..22222..', '.........', '1.1.1.1.1', '.........', '.........'] },
  { id: 2, name: 'Ay Bahçesi', planet: 'Taç Ay', board: '9×9 sekizgen', diff: 'Normal', colors: 5, moves: 28,
    note: 'Açık tahta, 5 renk: toprak ucuz engel, zorluk renk sayısından gelir.',
    map: ['##.....##', '#.......#', '.........', '.........', '.........', 'sssssssss', 'sssssssss', '#sssssss#', '##sssss##'] },
  { id: 3, name: 'Fırlatma Rampası', planet: 'Taç Ay', board: '9×9 kum saati', diff: 'Normal', colors: 4, moves: 22,
    note: '3 karelik boğaz alt yarıyı besler; kaskadı boğazın altında kurmak gerekir.',
    map: ['1.......1', '.........', '#1.....1#', '##.....##', '###...###', '##sssss##', '#sssssss#', 'sssssssss', 'sssssssss'] },
  { id: 4, name: 'Yumurta Kuleleri', planet: 'Taç Ay', board: '9×9 çift kule', diff: 'Normal', colors: 4, moves: 22,
    note: 'Ortadaki boşluk tahtayı iki 4 genişlikli kuleye ayırır; yumurtalar düşerken yerini değiştirir.',
    map: ['....#....', 'e..e#e..e', '.e..#..e.', '....#....', 'e..e#e..e', '....#....', '2..2#2..2', '....#....', '....#....'] },
  { id: 5, name: 'Uydu Hattı', planet: 'Taç Ay', board: '9×9 kare', diff: 'Zor', colors: 4, moves: 20,
    note: 'Üç uydu, 24 panel. Uyduların altı yalnız çaprazdan dolar; power-up ve kombo şart.',
    map: ['.........', '.UU...UU.', '.UU...UU.', '.........', '.........', '...UU....', '...UU....', '.........', '.........'] },
  { id: 6, name: 'Yörünge Koridoru', planet: 'Taç Ay', board: 'Çift yatay 9×3', diff: 'Normal', colors: 3, moves: 22,
    note: 'Alt alta iki 9×3 tahta. Üst tahtadan düşen taşlar ve yumurtalar boşluğun üstünden atlayıp alttaki toprağa iner.',
    map: ['2.e...e.2', '.........', '..2...2..', '#########', 'sssssssss', 'sssssssss', 'sssssssss'] },
  { id: 7, name: 'Posta Halkası', planet: 'Taç Ay', board: '9×9 halka', diff: 'Normal', colors: 4, moves: 34, tele: 8,
    note: 'Ortası boş halka; iki teleport boşluğun ağzında. Taşlar boşluğun üstünden atlar.',
    map: ['1.......1', '.........', '....T....', '...###...', '...###...', '...###...', '....T....', '.........', '1.......1'] },
  { id: 8, name: 'Yakıt İstasyonu', planet: 'Taç Ay', board: '8×8 kare', diff: 'Normal', colors: 4, moves: 18,
    note: 'Dört tank, her biri dört renk ister. Renk seçimi kaskad planına bağlanır.',
    map: ['........', '........', '..F..F..', '........', '........', '..F..F..', '........', '11....11'] },
  { id: 9, name: 'Krater Tarlası', planet: 'Taç Ay', board: '9×9 sütunlu', diff: 'Zor', colors: 4, moves: 20,
    note: 'Delikli iki sıra öbekleri böler; altındaki toprağa yalnız dikey öbekler iner.',
    map: ['.........', '.........', '.#.#.#.#.', '.........', '22.....22', 's#s#s#s#s', 'sssssssss', 'sssssssss', 'sssssssss'] },
  { id: 10, name: 'Eclipse Savaşı: Öncü Filo', planet: 'Taç Ay', board: '9×9 kare', diff: 'Savaş', colors: 4, moves: 29, fighterHp: 2,
    note: 'Kalkan Gemisi iki Mayın Atıcı\'yı korur: önce kalkan. Avcılar her hamle bir kare kayar.',
    map: ['...yhy...', 'a.......a', '.........', '.........', '.........', '.........', '.........', '.........', '.........'] },
  { id: 11, name: 'Sera Kapısı', planet: 'Bahçe Gezegeni', board: '9×9 at nalı', diff: 'Normal', colors: 4, moves: 20,
    note: 'Ortadaki üç sütun 7. satırdan başlar ve kendi taşını üretir.',
    map: ['...###...', '...###...', 'e..###..e', '...###...', '.e.###.e.', '...###...', '.........', 'sssssssss', 'sssssssss'] },
  { id: 12, name: 'Nebula Laboratuvarı', planet: 'Bahçe Gezegeni', board: '9×9 kare', diff: 'Normal', colors: 5, moves: 31, mixer: { from: 4, to: 1 },
    note: 'Mikser patlayınca bütün kırmızılar maviye döner. Önce büyük mavi öbekler bırak, sonra mikseri kır.',
    map: ['.........', '.........', '.........', '33.....33', '...MM....', '33.....33', '.........', '.........', '.........'] },
  { id: 13, name: 'Uzay Asansörü', planet: 'Bahçe Gezegeni', board: 'Çift dikey 3×9', diff: 'Normal', colors: 3, moves: 19,
    note: 'Yan yana iki 3 sütunluk asansör. Yatay Roket ve Nova kurulamaz; yumurtalar kutulara takılır.',
    map: ['.e.#.e.', '...#...', '1.1#1.1', '.e.#.e.', '...#...', '2.2#2.2', '...#...', 'sss#sss', 'sss#sss'] },
  { id: 14, name: 'Kristal Haç', planet: 'Bahçe Gezegeni', board: '9×9 artı', diff: 'Zor', colors: 4, moves: 19,
    note: 'İki uydu yatay kolda; alt kolun toprağına yalnız orta sütunlar iner.',
    map: ['###...###', '###...###', '###...###', '.UU...UU.', '.UU...UU.', '.........', '###sss###', '###sss###', '###sss###'] },
  { id: 15, name: 'Kalkan Odası', planet: 'Bahçe Gezegeni', board: '7×7 kare', diff: 'Zor', colors: 4, moves: 30,
    note: 'Kuvvet Alanı yalnız power-up ya da booster ile kırılır; ortadaki 2 katlı kutular kaskadı kesiyor.',
    map: ['.......', '.k...k.', '..2.2..', '...2...', '..2.2..', '.k...k.', '.......'] },
  { id: 16, name: 'Kayıp Köpekler', planet: 'Bahçe Gezegeni', board: '9×9 elmas', diff: 'Normal', colors: 4, moves: 21,
    note: 'Dört astronot köpeği tahtanın dibine indir. 2 katlı V kutu dizisi düşüşü saptırır.',
    map: ['##.d.d.##', '#d.....d#', '.........', '.2.....2.', '..2...2..', '...2.2...', '.........', '#.......#', '##.....##'] },
  { id: 17, name: 'Sarmaşık Bahçesi', planet: 'Bahçe Gezegeni', board: '6×6 kare', diff: 'Zor', colors: 4, moves: 17,
    note: 'Bir hamlede hiç sarmaşık vurulmazsa sarmaşık bir kare yayılır.',
    map: ['......', '......', 'v....v', 'vv..vv', 'vvvvvv', 'vvvvvv'] },
  { id: 18, name: 'Çift Kubbe', planet: 'Bahçe Gezegeni', board: 'Çift 5×5', diff: 'Ödül', colors: 3, moves: 14, refill: 'chain',
    note: 'Ödül leveli: yan yana iki 5×5 kubbe, 3 renk ve İlk PU sonrası dolum; her hamlede bir sürpriz kaskad.',
    map: ['.e.e.#.e.e.', '.....#.....', 'sssss#sssss', 'sssss#sssss', 'sssss#sssss'] },
  { id: 19, name: 'Kraliyet Serası', planet: 'Bahçe Gezegeni', board: '9×9 halka', diff: 'Çok zor', colors: 4, moves: 32, tele: 8,
    note: 'Tank, teleport ve toprak bir arada. Teleportların yanında kurulan zincir birden çok mektup verir.',
    map: ['.........', '.F.....F.', '.........', '...###...', '.T.###.T.', '...###...', '.........', 'sssssssss', 'sssssssss'] },
  { id: 20, name: 'Eclipse Savaşı: Amiral Gemisi', planet: 'Bahçe Gezegeni', board: '9×9 kare', diff: 'Savaş', colors: 4, moves: 36, bossHp: 14, fighterHp: 2,
    note: 'İki Kalkan Gemisi Amiral\'i korur. Canı yarıya inince her 4 hamlede bir sütun kararır.',
    map: ['a..BBB..a', '..yBBBy..', '...h.h...', '.........', '.........', '.........', '.........', '.........', '.........'] }
];
if (typeof module !== 'undefined' && module.exports) module.exports = LEVELS; else root.RG_LEVELS = LEVELS;
})(typeof window !== 'undefined' ? window : globalThis);
