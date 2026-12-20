import type en from "../en/search-trees";

/**
 * Türkçe metin: search-trees. Şekli `en/search-trees.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## search-trees), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır.
 */

const copy: typeof en = {
  sources: {
    title: "Kaynaklar",
    hibbard:
      "Rastgele sırayla gelen sayılardan kurulan ağaçlar: üçüncü bölümde kullanılan ortalama karşılaştırma sayısı, 2(1 + 1/n)Hₙ − 3.",
    avl: "Beşinci bölümdeki kural: her düğümün iki yanındaki yükseklikler arasındaki fark en çok 1 olsun. 1. yardımcı teorem, böyle bir ağacın yüksekliğine üst sınır verir.",
  },

  height: "Yükseklik",
  rotations: "Döndürme",
  arrivals: "Geliş sırası",
  added: "Eklenen sayı",
  orders: {
    shuffled: "Karışık",
    sorted: "Küçükten büyüğe",
    middle: "Önce ortadaki",
  },

  find: {
    title: "Ağaçta ara",
    question: "Dokuz sayı arasında birini arıyorsun. Kaç tanesine bakman gerekir?",
    lede: "Bu ağaçta küçük sayılar solda, büyük sayılar sağdadır. Arama en üstteki düğümden, yani kökten başlar. Aradığın sayı düğümdekinden küçükse sola, büyükse sağa in. Kaydırıcıyı oynat ve yolun nasıl değiştiğine bak.",
    treeLabel: (n: number, path: string, result: string) =>
      `${n} sayılı bir arama ağacı. Aramanın geçtiği düğümler: ${path}. ${result}`,
    legend:
      "Satır başındaki sayı, oraya kaç karşılaştırmada inildiğini gösterir. Kesikli halka boş bir yerdir.",
    target: "Aranan sayı",
    left: (target: number, key: number) => `${target} < ${key}: sola in`,
    right: (target: number, key: number) => `${target} > ${key}: sağa in`,
    stop: (key: number) => `${key} = ${key}: bulundu`,
    nothing: (target: number, key: number) =>
      target < key ? `${target} < ${key}: solda düğüm yok` : `${target} > ${key}: sağda düğüm yok`,
    found: (target: number, n: number) => `${target} bulundu. Karşılaştırma: ${n}.`,
    missing: (target: number, n: number) => `${target} ağaçta yok. Karşılaştırma: ${n}.`,
    add: "Bu sayıyı ekle",
    present: "Zaten ağaçta",
    full: "Ağaç doldu",
    reset: "İlk ağaca dön",
    comparisons: "Karşılaştırma",
    heightHint: "bir aramada en çok",
    list: "Düz listede",
    listHint: "en çok, tek tek bakınca",
    caption:
      "Her karşılaştırma, düğümün bir yanındaki bütün sayıları eler. Arama boş bir yerde biterse sayı ağaçta yoktur; eklenirse de oraya eklenir.",
  },

  order: {
    kicker: "Aynı sayılar hep aynı ağacı mı verir?",
    title: "Ağacın biçimini geliş sırası belirler",
    lede: "Sayılar her seferinde aynı: 1'den 15'e kadar. Her sayı yerini bir aramayla bulur ve orada kalır. Geliş sırasını değiştir ve yüksekliğe bak.",
    treeLabel: (order: string, n: number, height: number) =>
      `15 sayıdan ${n} tanesini tutan bir arama ağacı. Geliş sırası: ${order}. Yükseklik: ${height}.`,
    legend: "Soldan sağa: sayıların geliş sırası.",
    again: "Yeniden karıştır",
    heightHint: (least: number) => `en az ${least} olabilirdi`,
    mean: "Ortalama arama",
    meanHint: "karşılaştırma, ağaçtaki bir sayı için",
    caption:
      "Sayılar sıralı gelince her yeni sayı en sağa eklenir. Ağaç bir listeye dönüşür ve aramanın tek tek bakmaktan farkı kalmaz.",
    announce: (n: number, height: number, mean: string) =>
      `${n} sayı. Yükseklik ${height}. Ortalama arama: ${mean} karşılaştırma.`,
  },

  growth: {
    kicker: "Sayılar çoğalınca ne olur?",
    title: "Bir milyon sayı arasında aramak",
    lede: "Rastgele sırayla kurulan bir ağaç tam dengeli olmaz ama dengeliden çok uzak da kalmaz. Sayı adedini artır ve üç durumdaki ortalama aramayı karşılaştır.",
    chartLabel:
      "Ortalama karşılaştırma sayısının ağaçtaki sayı adedine göre grafiği; yatay eksen her adımda iki katına çıkar. Rastgele gelişte ve en alçak ağaçta çizgiler düzgün yükselir, bir milyonda 26 ve 19 olur. Sıralı gelişte eğri 64 sayıdan önce grafiğin üstünden çıkar.",
    yAxis: "ortalama karşılaştırma",
    xAxis: "ağaçtaki sayı adedi (katlanan ölçek)",
    legend: {
      sorted: "sıralı geliş",
      random: "rastgele geliş, formülle",
      flattest: "olabilecek en alçak ağaç",
      dots: "her boyda rastgele bir ağaç",
    },
    size: "Ağaçtaki sayı adedi",
    again: "Yeni ağaçlar kur",
    sorted: "Sıralı geliş",
    random: "Rastgele geliş",
    flattest: "En alçak ağaç",
    meanHint: "karşılaştırma, ortalama",
    caption:
      "Rastgele gelişte ortalama 2(1 + 1/n)Hₙ − 3 olur; burada Hₙ = 1 + 1/2 + … + 1/n. Sayı adedi iki katına çıkınca aramaya yaklaşık 1,39 karşılaştırma eklenir. Sıralı gelişte ise arama da iki katına çıkar.",
    announce: (n: string, sorted: string, random: string, flattest: string) =>
      `${n} sayı. Ortalama karşılaştırma: rastgele gelişte ${random}, sıralı gelişte ${sorted}, en alçak ağaçta ${flattest}.`,
  },

  turn: {
    kicker: "Eğilmiş bir ağaç düzeltilebilir mi?",
    title: "Döndürme yüksekliği değiştirir, sırayı bozmaz",
    lede: "1'den 7'ye kadar sayılar sırayla geldi ve tek bir çizgi oluşturdu. Bir düğüme bas: üstündeki düğümün yerine çıkar, o düğüm de bir alt satıra iner. Yüksekliği 3'e indir.",
    treeLabel: (height: number) =>
      `1'den 7'ye kadar sayıları tutan bir arama ağacı. Yükseklik: ${height}.`,
    legend: "Kök dışında bir düğüme bas.",
    sorted: (keys: string) => `soldan sağa: ${keys}`,
    root: (key: number) => `${key}, kök`,
    lift: (key: number, parent: number) => `Yukarı çıkar: ${key}. Üstündeki düğüm: ${parent}`,
    turned: (key: number, height: number) => `Yukarı çıkan: ${key}. Yükseklik: ${height}.`,
    done: "Yükseklik 3. Yedi sayı daha alçak bir ağaca sığmaz.",
    shortest: "Daha az döndürmeyle de olmaz.",
    shorter: (n: number) => `Aynı sonuca ${n} döndürmeyle de ulaşılır.`,
    reset: "Baştan başla",
    goal: (n: number) => `hedef: ${n}`,
    caption:
      "Bir döndürme en çok üç bağı değiştirir, geri kalan her şey bağlı olduğu yerde kalır. Sayıların sütunu değişmez; bu yüzden soldan sağa sıra hep 1, 2, 3, 4, 5, 6, 7'dir.",
  },

  balance: {
    kicker: "Ağaç kendi kendini düzeltebilir mi?",
    title: "Her eklemeden sonra küçük bir düzeltme",
    lede: "İki ağaca da aynı sayılar aynı sırayla ekleniyor. AVL ağacı her eklemeden sonra, yol üstündeki düğümlerin iki yanındaki yükseklikleri karşılaştırır. Fark 2 olursa döndürme yapar.",
    avl: "AVL ağacı",
    plain: "Düz ağaç",
    treeLabel: (name: string, n: number, height: number) =>
      `${name}, ${n} sayı. Yükseklik: ${height}.`,
    add: "Sıradaki sayıyı ekle",
    all: "Hepsi eklendi",
    untouched: (key: number) => `Eklenen: ${key}. Döndürme gerekmedi.`,
    repaired: (key: number, at: number, rotations: number) =>
      `Eklenen: ${key}. Farkın 2 olduğu düğüm: ${at}. Döndürme: ${rotations}.`,
    avlHeight: "AVL yüksekliği",
    plainHeight: "Düz ağacın yüksekliği",
    rotationsHint: "toplam, AVL ağacında",
    caption:
      "Bu kuralı 1962'de Adelson-Velsky ve Landis yayımladı; ağaç adını onların baş harflerinden alır. Sayılar hangi sırayla gelirse gelsin, bir milyon sayılık AVL ağacının yüksekliği en çok 28 olur.",
  },

  recap: {
    lessons: [
      "İkili arama ağacında bir düğümün solundaki bütün sayılar ondan küçük, sağındakiler ondan büyüktür. Arama, kökten aşağı tek bir yol izler.",
      "En uzun arama, ağacın yüksekliği kadar karşılaştırma yapar. Yüksekliği de sayıların geliş sırası belirler.",
      "Sıralı gelen sayılar ağacı bir listeye dönüştürür. Rastgele sırada ise arama, sayı adedinin yalnızca logaritması kadar uzar.",
      "Döndürme ağacın biçimini değiştirir, soldan sağa sırayı olduğu gibi bırakır.",
      "AVL ağacı, bir ekleme dengesini bozunca döndürme yapar. Bu yüzden her geliş sırasında aramalar kısa kalır.",
    ],
    footer:
      "Hash tablosu bir anahtarı çoğu zaman daha az adımda bulur ama anahtarların sırasını tutmaz. Ağaç tutar: en küçük anahtarı, bir sonrakini ya da iki değer arasındakileri de verebilir.",
  },

  tour: {
    intro:
      "Arama ağacı her soruyu sola mı sağa mı sorusuna çevirir. Önce ağaçta ara, sonra aramayı neyin hızlandırıp yavaşlattığına bak.",
    stages: {
      find: {
        tree: "Dokuz sayı. Kalın çizgi, aramanın kökten aşağı izlediği yol.",
        slide:
          "Tur, aranan sayıyı değiştirdi. Yol, sayının artık öbür yanında kaldığı ilk düğümde yön değiştirdi.",
        cost: "Karşılaştırma sayısı, aramanın bittiği satırın numarasıdır.",
      },
      order: {
        shape: "Karışık sırayla gelmiş on beş sayı.",
        sorted: "Tur, küçükten büyüğe sırayı seçti. Her sayı bir öncekinin sağına gitti.",
        height: "Yükseklik artık 15, ortalama arama 8 karşılaştırma.",
      },
      growth: {
        lines: "Sağa doğru her adımda ağaçtaki sayı adedi iki katına çıkar.",
        million: "Tur en sağa, yaklaşık bir milyon sayıya gitti.",
        cost: "Rastgele gelişte yaklaşık 26 karşılaştırma yeter. Sıralı gelişte yarım milyon gerekir.",
      },
      turn: {
        line: "Sırayla gelmiş yedi sayı: hiç sola dönmeyen bir ağaç.",
        lift: "Tur 2'ye bastı. 2 kök oldu, 1 bir alt satıra indi.",
        height: "Yükseklik 7'den 6'ya indi. 3 olana kadar sürdür.",
      },
      balance: {
        pair: "İki ağaçta da aynı altı sayı var.",
        add: "Tur 7'yi ekledi. AVL ağacında 5'in iki yanındaki fark 2 oldu ve ağaç döndürme yaptı.",
        rotations: "AVL ağacının yüksekliği 3'te kaldı. Düz ağacınki 7 oldu.",
      },
    },
  },

  study: {
    topics: {
      searching: "Arama ve ekleme",
      balance: "Döndürme ve denge",
      practice: "Gerçek bir kütüphanede",
    },
    notes: {
      "mycodeschool-bst":
        "Arama ağacının ne olduğu ve neden listeden iyi olduğu; dizilerle ve bağlı listelerle karşılaştırmalı.",
      "algs4-bst":
        "Rastgele anahtarlar için ortalama maliyeti, en kötü durumu ve kodu veren ders kitabı sayfası.",
      "fiset-rotations": "Döndürme, bağ bağ çizilerek anlatılıyor. Dokuz dakika.",
      "mit-6006-avl":
        "Döndürmelerin yüksekliği nasıl logaritmik tuttuğunu anlatan tam bir üniversite dersi.",
      "visualgo-bst": "Kendi arama ağacını ya da AVL ağacını kur ve her işlemi adım adım izle.",
      "java-treemap":
        "Java'nın sıralı haritası. Kendini dengeleyen başka bir ağacı, kırmızı-siyah ağacı kullanır; sıradaki anahtarı ya da bir aralığı da verir.",
    },
  },
};

export default copy;
