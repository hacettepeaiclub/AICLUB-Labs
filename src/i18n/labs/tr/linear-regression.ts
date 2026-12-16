import type en from "../en/linear-regression";

/**
 * Türkçe metin: linear-regression. Şekli `en/linear-regression.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## linear-regression), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır.
 */

const copy: typeof en = {
  sources: {
    title: "Kaynaklar",
    statisticalInference:
      "Basit doğrusal regresyon 11.3 numaralı kesimdedir (s. 539 ve sonrası). Kitap en küçük kareleri önce matematiksel bir çözüm olarak, ardından istatistiksel bir model altında ele alır; lab da bu ikisini aynı biçimde ayırır.",
    openIntro:
      "8. bölüm (8.1–8.4): artıklar, en küçük kareler doğrusu, R², doğruyu çeken noktalar ve bulunan eğimin neden bir tahmin olduğu.",
    anscombe: "Üçüncü bölümdeki dört veri kümesinin kaynağıdır.",
  },

  hours: "çalışma saati",
  score: "not",
  intercept: "Kesim noktası (a)",
  slope: "Eğim (b)",
  equation: (a: string, sign: string, b: string) => `not = ${a} ${sign} ${b} × saat`,

  fit: {
    title: "Doğruyu elle uydur",
    question: "Hiçbir doğru dokuz noktanın hepsinden geçmez. O hâlde en iyisi hangisi?",
    lede: "Her nokta bir öğrenci: haftalık çalışma saati ve sınav notu (veriler uydurma). Gerçek not ile doğrunun verdiği not arasındaki farka artık denir. Grafikte her artığın karesi çizili. Doğruyu, karelerin toplamı olabildiğince küçük olacak şekilde ayarla.",
    plotLabel: (equation: string, error: string) =>
      `Dokuz öğrenci ve doğru: ${equation}. Artıkların kareleri toplamı ${error}.`,
    legend: "Dik çizgiler: artıklar. Kutular: artıkların kareleri.",
    bestLine: (equation: string) => `Kesikli çizgi, en küçük kareler doğrusu: ${equation}`,
    reveal: "En iyi doğruyu göster",
    hide: "En iyi doğruyu gizle",
    error: "Kareler toplamı",
    lowest: "Senin en düşüğün",
    smallest: "Olabilecek en küçük",
    caption:
      "Kare alınca tek bir büyük sapma, birkaç küçük sapmadan daha çok sayılır. Artık iki katına çıkarsa karesi dört katına çıkar.",
    announce: (equation: string, error: string) =>
      `En küçük kareler doğrusu: ${equation}. Kareler toplamı ${error}.`,
  },

  pull: {
    kicker: "Tek bir nokta doğruyu ne kadar çeker?",
    title: "Kenardaki nokta doğruyu döndürür, ortadaki döndüremez",
    lede: "Bir öğrenci seç ve notunu değiştir. Doğru her adımda yeniden hesaplanır. Aynı değişikliği önce 5 saat, sonra 9 saat çalışan öğrencide dene.",
    plotLabel: (equation: string) =>
      `Dokuz öğrenci; birinin notu değiştirildi. Yeni doğru: ${equation}.`,
    mean: "ortalama",
    legend:
      "Kesikli çizgi: değişiklikten önceki doğru. Halkalı nokta: notunu değiştirdiğin öğrenci.",
    who: "Öğrenci",
    student: (hours: string) => `${hours} saat`,
    slider: "Öğrencinin notu",
    undo: "Notu geri al",
    turned: "Eğimdeki değişim",
    turnedHint: (before: string, now: string) => `${before} → ${now}`,
    lifted: "Yükseklikteki değişim",
    liftedHint: "ortalama saatte",
    caption:
      "Bir nokta, saatlerin ortalamasından ne kadar uzaksa doğruyu o kadar çok döndürür. Böyle bir noktayı silmeden önce neden orada olduğunu araştır.",
    announce: (hours: string, score: string, turned: string) =>
      `${hours} saat çalışan öğrencinin notu ${score}. Eğimdeki değişim: ${turned}.`,
  },

  quartet: {
    kicker: "Sayılara bakmak yeter mi?",
    title: "Dört veri kümesi, tek doğru",
    lede: "Francis Anscombe bu dört kümeyi 1973'te hazırladı. Eğim, kesim noktası ve R² değerleri iki basamağa kadar aynı. Kümeler arasında geçiş yap; önce sayılara, sonra noktalara bak.",
    plotLabel: (id: string, view: string, note: string) => `${id}. küme, ${view}. ${note}`,
    set: "Veri kümesi",
    view: "Grafik",
    views: { data: "noktalar", residuals: "artıklar" },
    residualAxis: "artık",
    notes: {
      I: "Noktalar doğrunun iki yanına dengeli dağılmış. Burada doğru iyi bir özet.",
      II: "Noktalar bir eğriyi izliyor. Ne kadar iyi uydurulursa uydurulsun, doğru buraya uygun değil.",
      III: "On nokta neredeyse başka bir doğrunun üzerinde. Tek bir aykırı değer, sonucu oradan uzaklaştırıyor.",
      IV: "On noktanın x değeri aynı. Eğimi tek bir nokta belirliyor.",
    },
    slope: "Eğim",
    intercept: "Kesim noktası",
    r2Hint: "açıklanan değişim payı",
    caption:
      "R², y değerlerindeki değişimin ne kadarını doğrunun açıkladığını söyler. Verinin doğrusal olup olmadığını söylemez; bunun için artıklara bak. Doğru uygunsa artıklarda bir düzen kalmaz.",
    announce: (id: string, note: string) => `${id}. küme. ${note}`,
  },

  sample: {
    kicker: "Başka öğrencilere sorsaydık?",
    title: "Her örneklem başka bir doğru verir",
    lede: "Bu kez gerçek kuralı biliyoruz, çünkü biz uydurduk: not = 30 + 4 × saat, artı rastgelelik. Her örneklem, aynı saatlerde çalışan yeni bir öğrenci grubu. Her gruba bir doğru uydur ve eğimleri karşılaştır.",
    plotLabel: (n: number, slope: string) =>
      `${n} öğrencilik son örneklem. Bulunan eğim ${slope}, gerçek eğim 4.`,
    legend:
      "Kesikli çizgi: gerçek kural. Kalın çizgi: bu örneklem. İnce çizgiler: önceki örneklemler.",
    histogram: (n: number) => (n === 1 ? "1 örneklemin eğimi" : `${n} örneklemin eğimleri`),
    histogramLabel: (n: number) => `${n} örneklemin eğimlerinin gerçek eğim etrafındaki dağılımı.`,
    slopeAxis: "eğim",
    one: "Yeni örneklem",
    many: "100 tane daha",
    size: "Örneklemdeki öğrenci sayısı",
    noise: "Notlardaki rastgelelik (σ)",
    slope: "Bu eğim",
    slopeHint: (truth: string) => `gerçek eğim ${truth}`,
    found: "Eğimlerin yayılımı",
    foundHint: "standart sapma",
    formula: "Formülden",
    caption:
      "Gerçek veride tek bir örneklemin olur, kesikli çizgiyi ise bilmezsin. Formül, eğimin ne kadar sapabileceğini söyler. Üç varsayımı var: ilişki doğrusal, hatalar birbirinden bağımsız ve yayılımları her yerde aynı.",
    announce: (samples: number, slope: string, spread: string) =>
      `${samples} örneklem. Son eğim ${slope}. Eğimlerin yayılımı: ${spread}.`,
  },

  map: {
    kicker: "En iyi doğru nasıl bulunur?",
    title: "Her doğru, hata haritasında bir noktadır",
    lede: "Bir doğruyu iki sayı belirler: eğim ve kesim noktası. Bu yüzden her doğru, aşağıdaki haritada bir noktadır. Yeşil noktayı sürükle ya da kaydırıcıları kullan. Aynı halkadaki noktaların kareler toplamı aynıdır.",
    mapLabel: (equation: string, error: string) =>
      `Bütün doğruların eğime ve kesim noktasına göre haritası; halkalar eşit hatayı gösterir. Bulunduğun yer: ${equation}. Kareler toplamı ${error}.`,
    plotLabel: (equation: string) => `Aynı doğru, dokuz öğrencinin arasında: ${equation}.`,
    slopeAxis: "eğim (b)",
    interceptAxis: "kesim noktası (a)",
    legend:
      "Artı işareti, kareler toplamının en küçük olduğu yer. Haritada tek bir en alçak nokta var.",
    lowest: "En alçak noktaya git",
    caption:
      "Doğru için en alçak noktayı bir formül doğrudan verir. Yapay sinir ağlarında böyle bir formül yoktur; alçak bir nokta adım adım aranır. Bu yöntemin adı gradient descent.",
  },

  recap: {
    lessons: [
      "Artık, gözlenen değer ile doğrunun verdiği değer arasındaki farktır. En küçük kareler doğrusu, artıkların kareleri toplamını olabilecek en küçük değere indirir.",
      "x ortalamasından uzak bir nokta doğruyu tek başına döndürebilir. Ortalamadaki bir nokta doğruyu yalnızca yukarı ya da aşağı kaydırır.",
      "Çok farklı veriler aynı eğimi ve aynı R² değerini verebilir. Sayılara güvenmeden önce noktaları ve artıkları çiz.",
      "Bulunan eğim bir tahmindir. Başka bir örneklem başka bir eğim verir; veri arttıkça ve rastgelelik azaldıkça bu eğimler birbirine yaklaşır.",
      "Her doğru, tek bir en alçak noktası olan bir hata haritasında bir noktadır. En iyi doğruyu bulmak, o noktayı bulmaktır.",
    ],
    footer:
      "Doğru, elindeki veride iki şeyin birlikte nasıl değiştiğini anlatır. Birinin diğerine neden olduğunu göstermez. Ölçtüğün aralığın dışında da güvenilir değildir.",
  },

  tour: {
    intro:
      "Doğru uydurmak, bir eğim ve bir kesim noktası seçmektir. Önce elle dene, sonra en iyi seçimi neyin belirlediğine bak.",
    stages: {
      fit: {
        squares: "Dokuz öğrenci ve senin doğrun. Her kutu, bir artığın karesi.",
        tilt: "Tur eğimi artırdı. Kareler küçüldü, toplamları da azaldı.",
        reveal: "Bu düğme, kareler toplamı en küçük olan doğruyu gösterir.",
      },
      pull: {
        points: "Aynı öğrenciler. Kesikli çizgi, başlangıçtaki doğruyu gösterir.",
        edge: "Tur 9 saat çalışan öğrenciyi seçti; ortalamadan en uzaktaki öğrencilerden biri.",
        move: "Notu artık çok düşük ve bütün doğru ona doğru döndü.",
      },
      quartet: {
        numbers: "Eğim, kesim noktası ve R². Veriler değişirken gözün bunlarda olsun.",
        fourth: "Bu dördüncü küme. Sayılar aynı, görüntü bambaşka.",
        residuals: "Bu grafik, doğrunun her noktada açıkta bıraktığı farkı gösterir.",
      },
      sample: {
        one: "Yeni bir öğrenci grubu ve yeni bir doğru.",
        many: "Yüz örneklem daha. Çubuklar, her eğimin kaç kez çıktığını gösterir.",
        spread: "Ölçülen yayılım, formülün verdiği yayılımın yanında.",
      },
      map: {
        map: "Bu haritadaki her nokta bir doğru. Yeşil nokta senin doğrun.",
        tilt: "Tur eğimi değiştirdi. Nokta haritada ilerledi, doğru da döndü.",
        lowest: "Burası en alçak nokta: kareler toplamının en küçük olduğu yer.",
      },
    },
  },

  study: {
    topics: {
      leastSquares: "Artıklar ve en küçük kareler",
      checking: "R², aykırı değerler ve artık grafikleri",
      inference: "Bir tahmin olarak eğim",
    },
    notes: {
      "sq-fit-line":
        "Artıkların karelerinin neden toplandığı ve en iyi doğrunun nasıl bulunduğu. Dokuz dakika.",
      "seeing-regression":
        "Aynı dört veri kümesi, sürükleyebileceğin noktalarla. Regresyon tablosu da yanında.",
      "sq-r2": "R² değerinin neyi ölçtüğü, adım adım.",
      "openintro-regression":
        "Bu lab'daki konuların tamamını alıştırmalarla anlatan ücretsiz ders kitabı bölümü. Aykırı değerler 8.3'te.",
      "sq-linreg":
        "En küçük kareler, R² ve ardından bir p-değeri: bulunan doğru şans eseri olabilir mi? Bu lab'dan sonraki adım.",
    },
  },
};

export default copy;
