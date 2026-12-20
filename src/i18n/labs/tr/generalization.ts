import type en from "../en/generalization";

/**
 * Türkçe metin: generalization. Şekli `en/generalization.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## generalization), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır.
 */

const copy: typeof en = {
  percent: (n: number) => `%${n}`,
  decimal: (n: number) => n.toFixed(1).replace(".", ","),
  count: (n: number) => n.toLocaleString("tr-TR"),
  accuracy: "doğruluk",
  k: "k (komşu sayısı)",
  redraw: "Yeni noktalar üret",
  curve: {
    kicker: "Hangi k?",
    title: "k, eğitim doğruluğuna bakarak seçilmez",
    lede: "Aynı türden veri, bu kez 96 eğitim noktası. Grafik bütün k değerlerini bir arada gösterir. k'yı değiştir ve düz çizginin en yüksek yerini bul.",
    caption:
      "k küçükken model ters çevrilmiş etiketleri de öğrenir ve çevrelerinde adacıklar oluşur. Buna aşırı uyum denir. k çok büyükken uzak noktalar da oy verir ve daire kaybolur. Buna yetersiz uyum denir. Noktalı çizgi üst sınırdır: etiketlerin %15'i ters çevrildiği için yeni noktalarda hiçbir modelin doğruluğu %85'i geçemez.",
    chartLabel:
      "k değerine göre doğruluk. Eğitim çizgisi %100'den başlar ve düşer. Yeni noktaların çizgisi daha aşağıdan başlar, küçük bir k değerine kadar yükselir, sonra %60'a doğru düşer.",
    mapLabel: (k: number) => `k = ${k} için tahmin edilen sınıflar ve 96 eğitim noktası.`,
    xAxis: "k",
    training: "Eğitim doğruluğu",
    fresh: "Yeni noktalarda doğruluk",
    ceiling: "üst sınır (%85)",
    best: (percent: string, k: number) => `en yüksek: ${percent}, k = ${k}`,
    announce: (k: number, training: string, fresh: string) =>
      `k = ${k}. Eğitim doğruluğu ${training}, yeni noktalarda doğruluk ${fresh}.`,
  },
  data: {
    kicker: "Daha çok veri işe yarar mı?",
    title: "Daha çok veri k = 1'i kurtarmaz",
    lede: "Eğitim noktası sayısını 16'dan 1.024'e çıkar; önce k = 1, sonra k = 15 ile. Kesikli daire gerçek sınırdır.",
    caption:
      "k = 1 iken ters çevrilmiş her etiketin kendi adacığı olur; nokta sayısı bunu değiştirmez. Ortalama %74,5'e yaklaşır ve orada kalır: tahmin, ancak noktanın ve komşusunun etiketleri ikisi de doğruysa ya da ikisi de ters çevrilmişse tutar. k = 15 iken komşular ters çevrilmiş etiketi oylamada geçer; bunun için yakında yeterince nokta olması gerekir.",
    chartLabel:
      "Eğitim noktası sayısına göre yeni noktalardaki ortalama doğruluk. k = 1 çizgisi yavaşça %74,5'e yaklaşır. k = 15 çizgisi daha aşağıdan başlar, 64 ile 128 nokta arasında onu geçer ve %83'e ulaşır.",
    mapLabel: (count: string, k: string) =>
      `${count} eğitim noktasıyla, k = ${k} için tahmin edilen sınıflar. Kesikli daire gerçek sınırı gösterir.`,
    mapNote: "Eğitim noktaları burada çizilmez. Kesikli daire: gerçek sınır.",
    xAxis: "eğitim noktası sayısı (her adımda iki katı)",
    limit: "k = 1 için sınır (%74,5)",
    mean: (k: string) => `k = ${k}, ortalama`,
    size: "Eğitim noktası sayısı",
    here: "Bu örneklem",
    hereHint: "yeni noktalarda doğruluk",
    average: "Ortalama",
    averageHint: "bu büyüklükte çok sayıda örneklem",
    announce: (count: string, k: string, fresh: string) =>
      `${count} eğitim noktası, k = ${k}. Yeni noktalarda doğruluk ${fresh}.`,
  },
  folds: {
    kicker: "Yalnızca 40 nokta varsa?",
    title: "Her nokta bir kez doğrulamada kullanılır",
    lede: "Doğrulama için nokta ayırınca eğitime daha az nokta kalır. Bunun yerine 40 noktayı beş parçaya böl. Bir parçayı ayır, modeli öteki dördüyle eğit ve ayırdığın parçada dene. Sonra sıradaki parçaya geç.",
    caption:
      "Bu yöntemin adı 5 katlı çapraz doğrulamadır. Bir parçada yalnızca 8 nokta var; k = 5 iken tek parçanın sonucu modelin gerçek doğruluğundan ortalama 14 puan sapar, beş parçanın birlikte verdiği sonuç 8 puan. Bu da bir tahmindir: yeni noktalar üret ve karşılaştır.",
    mapLabel: (part: number, score: string) =>
      `Dört parçayla eğitilen modelin tahmin ettiği sınıflar. Ayrılan parça: ${part}. Doğru tahmin: ${score}.`,
    legend: "Parlak noktalar: ayrılan parça. Soluk noktalar: eğitimde kullanılan dört parça.",
    scores: "Her parçadaki doğru tahmin sayısı",
    part: (n: number) => `${n}. parça:`,
    next: "Sıradaki parçayı ayır",
    one: "Bu parça",
    oneHint: "8 nokta",
    all: "Beş parça birlikte",
    allHint: "beş parça da denenince",
    freshHint: "bütün kare üzerinde hesaplanır",
    announce: (part: number, score: string) => `Ayrılan parça: ${part}. Doğru tahmin: ${score}.`,
  },
  guess: {
    kicker: "Neden bir kez test?",
    title: "Çok sayıda tahminden en iyisi, bilgi gibi görünür",
    lede: "Bu modellerin hiçbiri veriye bakmaz. 20 doğrulama noktasının her biri için yazı tura atarlar. Model sayısını artır, sonra en iyisini yeni noktalarda test et.",
    caption:
      "Model sayısı arttıkça en iyi sonuç yükselir, oysa hiçbiri bir şey bilmez. Bir sonuca bakarak seçim yapmak, o sonucu olduğundan yüksek gösterir. Bu yüzden son test, seçimde kullanılmamış noktalarla ve yalnızca bir kez yapılır.",
    chartLabel: (count: string, best: number, total: number) =>
      `Rastgele tahmin eden ${count} modelin doğru tahmin sayıları. En iyisi ${total} noktada ${best} doğru yaptı.`,
    yAxis: "model sayısı",
    xAxis: "20 noktada doğru tahmin sayısı",
    best: "en iyi",
    count: "Rastgele tahmin eden model sayısı",
    test: "En iyisini 200 yeni noktada test et",
    again: "Yeni modeller üret",
    chosen: "En iyi model, doğrulama",
    chosenHint: (best: number, total: number, expected: string) =>
      `${best}/${total}; beklenen: yaklaşık ${expected}`,
    fresh: "Aynı model, yeni noktalar",
    announce: (count: string, best: number, total: number) =>
      `${count} model. En iyisi ${total} noktada ${best} doğru yaptı.`,
    announceTest: (score: string) => `Aynı modelin yeni noktalardaki doğruluğu: ${score}.`,
  },
  sources: {
    title: "Kaynaklar",
    islBook:
      "Eğitim hatası, yeni verideki hata ve k seçimi (2. bölüm); çapraz doğrulama (5. bölüm).",
    coverHart:
      "k = 1 için sınır: sonsuz veride hata, olabilecek en düşük hatanın en çok iki katıdır.",
    stone: "Model seçmek ve değerlendirmek için çapraz doğrulama.",
  },
  question: "k = 1 iken eğitim noktalarının hepsi doğru sınıflanır. Yeni noktalarda ne olur?",
  training: "Eğitim doğruluğu",
  validation: "Doğrulama doğruluğu",
  test: "Son test doğruluğu",
  map: "Sınıflandırıcının karar bölgeleri ve etiketli örnekler. Daire ya da üçgen, noktanın verideki etiketini gösterir; bu etiket ters çevrilmiş olabilir. Turuncu halkalar, tahminin bu etiketle uyuşmadığı noktalardır.",
  legend:
    "Daire / üçgen: verideki etiket. Zemin rengi: tahmin edilen sınıf. Turuncu halka: tahmin etiketle uyuşmuyor.",
  settings: "Model ayarları",
  neighbours: "Oy veren komşu sayısı (k)",
  kHint:
    "k = 1 iken her eğitim noktasının en yakın komşusu kendisidir ve kendi etiketine oy verir. Oylamaya daha çok komşu katmak için k'yı artır.",
  hide: "Eğitim noktalarını göster",
  show: "Görülmemiş örnekleri göster",
  lock: "Modeli kilitle ve bir kez test et",
  finalNote:
    "Bu doğruluk ayrı bir test kümesiyle hesaplandı. Ayarlar kilitlendi: bu sonuca bakarak ayar değiştirmek test kümesini bir doğrulama kümesine çevirir. Yeniden denemek için yeni veri kümesi oluştur.",
  revealed:
    "Yeni örnekler görünüyor. Bu örneklerdeki hataları eğitim kümesindeki sonuçla karşılaştır.",
  newData: "Yeni veri kümesi oluştur",
  dataSettings: "Örnek sayısı ve etiket gürültüsü",
  samples: "Eğitim örneği sayısı",
  noise: "Etiketin ters çevrilme olasılığı",
  dataHint:
    "Bu iki ayarı doğrulama noktalarını göstermeden önce seç. Gördüğün noktaları gizlemek onları görülmemiş yapmaz. Bu ayarları değiştirmek için yeni veri kümesi oluştur.",
  scope:
    "Bu lab, sentetik daire verisi üzerinde gerçek bir k-en yakın komşu (k-NN) sınıflandırıcısı çalıştırır. Eğitim, doğrulama ve test örneklemleri birbirinden bağımsız üretilir. Her etiket, seçilen olasılıkla ters çevrilebilir. Burada yapay sinir ağı eğitilmez. k büyüdüğünde karar bölgeleri genellikle daha az parçalı görünür; farkı görmek için haritayı farklı k değerlerinde karşılaştır. Sonuçlar örnekleme göre değişir ve daha çok yumuşatma her zaman daha iyi sonuç vermez.",
  bridgeTitle: "Aynı soru yapay sinir ağları için de sorulur.",
  bridge:
    "Esnek bir karar sınırı gürültüye de uyabilir. Buradaki model komşuları ezberler; yapay sinir ağı ise ağırlıklarını ayarlar. İkisi de, parametrelerinin seçiminde kullanılmamış örneklerde değerlendirilmelidir.",
  link: "Yapay sinir ağında kapasiteyi incele",
  recap: {
    lessons: [
      "Eğitim kümesindeki doğruluk, yeni verideki doğruluğun bir tahmini değildir.",
      "Modeli doğrulama örnekleriyle seç; son değerlendirme için ayrı bir test kümesi ayır.",
      "Kapasiteyi ya da yumuşatmayı artırmak bir şey kazandırırken başka bir şey kaybettirir; iyileşmeyi garanti etmez.",
      "Daha çok veri, gürültüyü oylamada geçebilen modele yarar; her etiketi olduğu gibi öğrenen modele yetmez.",
      "Veri azsa her noktayı bir kez doğrulamada kullan. Çok sayıda sonucun en iyisi, olduğundan yüksek görünür.",
    ],
    footer:
      "Veri sentetiktir: bir daire ve rastgele ters çevrilen etiketler. İlk bölümden sonra etiketin ters çevrilme olasılığı %15'tir. Yeni noktalardaki doğruluk ikinci bir örneklemle ölçülmez, bütün kareyi kaplayan bir ızgara üzerinde hesaplanır.",
  },
  tour: {
    intro: "Sınıflandırıcının hiç görmediği noktaları göster.",
    stages: {
      experiment: {
        map: "Zemin rengi komşuların oylamasıyla hesaplanır. k = 1 iken eğitim noktalarının hepsi doğru sınıflandırılır.",
        reveal:
          "Ayrı bir örneklemi göster. Turuncu halkalar, tahminin etiketle uyuşmadığı noktaları gösterir.",
        smooth:
          "k'yı artırarak daha çok komşunun oy vermesini sağla. Doğrulama doğruluğunu eğitim doğruluğuyla karşılaştır; ikisinin de yükselmesi garanti değildir.",
      },
      curve: {
        lines:
          "Kesikli çizgi: eğitim noktalarındaki doğruluk. Düz çizgi: yeni noktalardaki doğruluk. k = 1 iken araları çok açık.",
        large: "Şimdi k çok büyük. Daire kayboldu ve iki çizgi de aşağıda.",
        best: "Bu sayının altında, yeni noktalardaki en yüksek doğruluk ve onu veren k yazar.",
      },
      data: {
        islands:
          "32 eğitim noktası, k = 1. Ters çevrilmiş her etiket, çevresindeki tahmini de değiştirir.",
        more: "1.024 nokta. Sınır daireye yaklaştı ama ters çevrilmiş etiketler adacık olarak duruyor.",
        vote: "Şimdi k = 15. Komşular ters çevrilmiş etiketleri oylamada geçti ve adacıklar kayboldu.",
      },
      folds: {
        held: "Parlak noktalar ayrıldı; model onlarla eğitilmedi. Turuncu halkalar hatalı tahminlerdir.",
        next: "Sıradaki parça ayrıldı, ilk parça eğitim noktalarına geri döndü.",
        total: "Beş parçanın hepsi ayrılana kadar devam et. Sonuçlar burada toplanır.",
      },
      guess: {
        bars: "Her model 20 noktanın etiketini rastgele tahmin etti. Çoğu 10 dolayında doğru yaptı.",
        many: "1.000 model olunca en iyisi çok daha fazla doğru yapar. Yine de yalnızca tahmin ediyor.",
        test: "Aynı modelin doğruluğu 200 yeni noktada yarıya döner.",
      },
    },
  },
  study: {
    topics: {
      generalisation: "Genelleme ve model seçimi",
      choosing: "Komşular ve çapraz doğrulama",
    },
    notes: {
      "sq-knn": "En yakın komşu sınıflandırıcısında k'nın anlamı, altı dakikadan kısa.",
      "sq-cross-validation": "Verinin her parçasının sırayla test için kullanılması.",
      "sklearn-generalization":
        "Test verisini model seçimine sızdırmadan eğitim ve değerlendirme verisinin nasıl ayrılacağını anlatır.",
      "isl-courses":
        "İstatistiksel öğrenme ve yeniden örnekleme video dersleriyle başla. R ve Python seçenekleri var; edX'e erişim için hesap gerekebilir.",
      "isl-book":
        "Ücretsiz kitabın sınıflandırma ve yeniden örnekleme bölümlerini oku. k seçimini ve doğrulama verisini, son testin neden ayrı tutulması gerektiğiyle birlikte düşün.",
      "d2l-generalization":
        "Eğitim hatası ile yeni verideki hata arasındaki farkın matematiksel anlatımı. Lab'dan sonra oku; örnekler k-en yakın komşu yerine regresyon kullanır.",
    },
  },
};
export default copy;
