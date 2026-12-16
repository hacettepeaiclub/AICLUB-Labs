import type en from "../en/language-model";

/**
 * Türkçe metin: language-model. Şekli `en/language-model.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## language-model), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır. Model Türkçe bir metin okur
 * (labs/language-model/texts.ts); kelimeler oradan gelir.
 */

const copy: typeof en = {
  sources: {
    title: "Kaynaklar",
    shannon:
      "Her kelimeyi, önceki kelimelerden sonra gelenlerin sıklığına göre çekerek metin yazma yönteminin kaynağıdır.",
    katz: "Uzun kelime dizisi metinde hiç geçmediğinde daha az kelimeye bakma yönteminin kaynağıdır. Lab, makaledeki indirim (discounting) adımını uygulamaz.",
    neuralLm:
      "Bir yapay sinir ağının, hiç görmediği kelime dizilerine de olasılık verebildiğini gösterir. Bu lab'daki model yalnızca sayar.",
    degeneration:
      "Sıcaklıkla örneklemenin ve hep en olası kelimeyi seçmenin neden kendini tekrar eden metinler verdiğinin kaynağıdır.",
  },

  honesty: (sentences: number) =>
    `Bu model ${sentences} kısa cümle okudu ve olasılıkları sayarak buluyor. Büyük dil modelleri saymaz: olasılıkları, çok büyük metinlerle eğitilmiş bir yapay sinir ağı hesaplar ve kelime yerine token kullanır. Döngü ise aynıdır.`,

  bars: {
    stop: ". (nokta)",
    times: (n: number) => `${n} kez`,
    underOne: "<%1",
    rest: (n: number, share: string) => `ve ${n} kelime daha, toplam ${share}`,
  },

  write: {
    title: "Cümleyi kelime kelime yaz",
    question:
      "Bir dil modeli cümleyi tek seferde yazmaz. Sıradaki kelimeyi seçer, cümleye ekler ve yeniden bakar.",
    lede: "Bu kez seçimi sen yapacaksın. Model, sırada gelebilecek her kelimeye bir olasılık veriyor. İstediğin kelimeye bas ya da seçimi modele bırak.",
    sentenceLabel: "Şu ana kadarki cümle",
    optionsLabel: (n: number) =>
      n === 1 ? "Sırada gelebilecek tek kelime var:" : `Sırada gelebilecek ${n} kelime var:`,
    listLabel: "Sıradaki kelimenin adayları. Eklemek için birine bas.",
    draw: "Modele seçtir",
    undo: "Geri al",
    restart: "Yeni cümle",
    candidates: "Aday sayısı",
    mostLikely: "En olası",
    copied: "Cümle bitti. Modelin okuduğu metinde birebir geçiyor.",
    original:
      "Cümle bitti. Modelin okuduğu metinde böyle bir cümle yok: model, farklı cümlelerde okuduğu parçaları birleştirdi.",
    announceAdded: (word: string, n: number) =>
      `“${word}” eklendi. Sıradaki kelime için ${n} aday var.`,
    announceDone: (sentence: string, copied: boolean) =>
      `Cümle bitti: ${sentence} ${copied ? "Modelin metninde geçiyor." : "Modelin metninde geçmiyor."}`,
    announceUndone: "Son kelime silindi.",
    announceRestart: "Yeni cümleye başlandı.",
  },

  count: {
    kicker: "Yüzdeler nereden geliyor?",
    title: "Son kelimeleri metinde bul, ardından geleni say",
    lede: "Aşağıda modelin okuduğu metnin tamamı (derlem) var. Cümlenin son kelimelerinin geçtiği yerler vurgulu, hemen ardından gelen kelime altı çizili. Modelin kaç kelimeye baktığını değiştir.",
    textLabel: "Modelin okuduğu metnin tamamı",
    listLabel: "Ardından gelen kelimeler ve kaç kez geçtikleri",
    orderLabel: "Modelin baktığı kelimeler",
    last: (n: string) => `son ${n}`,
    promptLabel: "Cümlenin başı",
    looking: (used: number) =>
      used === 1 ? "Model yalnızca son kelimeye bakıyor." : `Model son ${used} kelimeye bakıyor.`,
    backedOff: (asked: number, used: number) =>
      `Bu ${asked} kelime metinde hiç yan yana geçmiyor, sayılacak bir şey yok. Model bu yüzden son ${used} kelimeye bakıyor.`,
    found: "Bulunan yer",
    foundHint: "metinde",
    different: "Farklı aday",
    samplesLabel: (n: number) => `${n} kelimeye bakarak yazılan dört cümle:`,
    copied: "(metinde var)",
    original: "(yeni)",
    caption:
      "Model az kelimeye bakınca cümle daha kolay dağılır. Çok kelimeye bakınca okuduğu metni daha sık birebir tekrarlar.",
    announce: (context: string, places: number, words: number) =>
      `“${context}” metinde ${places} yerde bulundu; ardından ${words} farklı kelime geliyor.`,
  },

  temperature: {
    kicker: "Hep en olası kelime mi?",
    title: "Sıcaklık sayıları değil, seçimi değiştirir",
    lede: "Aynı model sekiz cümle yazıyor. Sıcaklığı (temperature) düşürdükçe olasılık en olası kelimelerde toplanır; yükselttikçe olasılıklar birbirine yaklaşır.",
    barsLabel: "Modelin ilk seçimi için adaylar:",
    listLabel: "Bu sıcaklıkta ilk seçimin adayları",
    tick: "Çubuk: bu sıcaklıktaki olasılık. Çentik: sayımdan gelen olasılık (sıcaklık 1).",
    sentencesLabel: "Bu sıcaklıkta yazılan sekiz cümle:",
    slider: "Sıcaklık",
    cold: "1'in altında: olası kelimeler daha da olası hâle gelir.",
    neutral: "1'de: olasılıklar sayımın aynısıdır.",
    hot: "1'in üstünde: seyrek kelimeler daha sık seçilir.",
    again: "Sekiz cümle daha yaz",
    different: "Farklı cümle",
    top: "En yüksek olasılık",
    caption:
      "Kaydırıcıyı oynatırken her cümlenin rastgele çekilişleri aynı kalır. Bir cümle değişiyorsa nedeni sıcaklıktır.",
    announce: (temperature: string, word: string, share: string, n: number, total: number) =>
      `Sıcaklık ${temperature}: “${word}” olasılığı ${share}; ${total} cümlenin ${n} tanesi farklı.`,
  },

  recap: {
    lessons: [
      "Bir dil modeli tek bir işlemi tekrarlar: sırada gelebilecek her kelimeye bir olasılık verir, birini seçer ve metne ekler.",
      "Bu modelde olasılıklar sayımdan gelir: her kelimenin, son birkaç kelimenin ardından kaç kez geldiği sayılır.",
      "Daha çok kelimeye bakınca sıradaki kelime cümleye daha iyi uyar. Ama uzun diziler metinde az geçer ve model metni kopyalamaya başlar.",
      "Sıcaklık, seçimden önce olasılıkları değiştirir. Düşükken hep aynı birkaç cümle çıkar, yüksekken cümleler çeşitlenir.",
    ],
    footer:
      "Olasılık, hangi kelimenin gelebileceğini söyler; cümlenin doğru olup olmadığını söylemez. Sayım, hiç yan yana gelmemiş kelimelerde de işe yaramaz. Büyük modeller bu sorunu yapay sinir ağı, embedding ve attention ile aşar.",
  },

  tour: {
    intro:
      "Bir dil modeli sıradaki kelimeyi seçerek yazar ve bunu tekrarlar. Önce kelimeyi kendin seç, sonra yüzdelerin nereden geldiğine bak.",
    stages: {
      write: {
        options: "Şu ana kadarki cümle ve sırada gelebilecek kelimeler, olasılıklarıyla birlikte.",
        pick: "Eklemek için bir kelimeye bas. Liste, uzayan cümle için yeniden hesaplanır.",
        draw: "Burada model seçer: olası kelimeler daha sık çıkar, ama her zaman değil.",
      },
      count: {
        text: "Modelin okuduğu metnin tamamı. Sayımın yapıldığı yerler vurgulu.",
        order:
          "Tur, sayıyı üç kelimeye çıkardı. Artık sayılacak yer de gelebilecek kelime de daha az.",
        samples: "Bu ayarla yazılan cümleler ve her birinin metinde geçip geçmediği.",
      },
      temperature: {
        bars: "İlk seçimin adayları. Çentik, sayımdan gelen olasılığı gösterir.",
        cool: "Tur sıcaklığı düşürdü. En olası kelime olasılığın neredeyse tamamını aldı.",
        again: "Bu düğme yeni rastgele sayılar çeker; sıcaklık aynı kalır, cümleler değişir.",
      },
    },
  },

  study: {
    topics: {
      loop: "Bir kelime, sonra bir kelime daha",
      counting: "Sayımdan gelen olasılıklar",
      sampling: "Kelime seçimi ve sıcaklık",
    },
    notes: {
      "3b1b-llm": "Büyük bir dil modelinin yanıt yazarken ne yaptığı, sekiz dakikada.",
      "karpathy-gpt": "Aynı döngü; bu kez sayımın yerinde küçük bir yapay sinir ağı var.",
      "karpathy-makemore":
        "Buna benzer bir modelin kodla yazılışı. Kelime yerine harf kullanır: önce sayarak, sonra yapay sinir ağıyla.",
      "slp-ngrams":
        "Sayıma dayalı dil modellerini ve hiç görülmemiş kelime dizilerinde ne yapıldığını anlatan ders kitabı bölümü.",
      "3b1b-transformers":
        "Son bölümü, bir Transformer'ın puanlarının nasıl olasılığa çevrildiğini ve sıcaklığın etkisini anlatır.",
      "holtzman-degeneration":
        "En olası metnin neden tekdüze olduğunu ve örnekleme yönteminin bunu nasıl değiştirdiğini inceleyen makale.",
    },
  },
};

export default copy;
