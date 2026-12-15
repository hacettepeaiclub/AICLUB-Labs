import type en from "../en/tokenization";

/**
 * Türkçe metin: tokenization. Şekli `en/tokenization.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## tokenization), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır. "token" Türkçe yazımına göre ek alır
 * (tokenler, tokene); "tokenizer" kesme işaretiyle (tokenizer'ın).
 */

const copy: typeof en = {
  sources: {
    title: "Kaynaklar",
    subwordBpe:
      "Bir alt kelime bölütleme yöntemi olan bayt çifti kodlamasının (BPE) kaynağıdır. Buradaki sözlük bu lab'ın kendi küçük derlemi üzerinde eğitildi; herhangi bir üretim modelinin tokenizer'ı değildir.",
  },
  honesty:
    "Bu, birkaç kilobaytlık metinle eğitilmiş küçük bir BPE tokenizer'dır; GPT modellerinin kullandığı tokenizer değildir.",
  nothingToTokenize: "Henüz tokenlere ayrılacak bir metin yok.",
  spoken: { space: "boşluk", newline: "yeni satır", tab: "sekme" },
  stripSummary: (label: string, count: number, list: string) => `${label}. ${count} token: ${list}`,

  guess: {
    sectionLabel: "Kesimleri tahmin et",
    heading: "Bu cümle sence nerelerden kesiliyor?",
    lede: "Dil modelleri metni genellikle harf harf ya da kelime kelime değil, parçalar hâlinde okur. Bu cümlenin nerelerden kesildiğini tahmin edip işaretle, sonra “Sonucu göster” düğmesine bas.",
    stripLabel: (sentence: string) =>
      `“${sentence}” cümlesi. Nerelerden kesildiğini düşünüyorsan işaretle. Hareket etmek için sol ve sağ ok tuşlarını, kesim koymak ya da kaldırmak için boşluk tuşunu kullan.`,
    cellLabel: (character: string, position: number) =>
      `${character} karakterinden önce kes, konum ${position}`,
    theSpace: "boşluk",
    hint: "Bir harfin önünden kesmek için ona dokun. Şerit seçiliyken",
    hintMove: "hareket ettirir,",
    hintPlace: "kesim koyar.",
    hintSpace: "boşluğu gösterir.",
    reveal: "Sonucu göster",
    preparing: "Hazırlanıyor…",
    cutEveryWord: "Her kelimeden kes",
    legendReal: "gerçek kesim",
    legendImagined: "işaretledin, ama burada kesim yok",
    legendMatched: "doğru bildin",
    resultOne: (matched: boolean) =>
      matched
        ? "1 kesim işaretledin ve bu gerçek kesimlerden biri."
        : "1 kesim işaretledin ve bu gerçek kesimlerden biri değil.",
    resultMany: (guessed: number, matched: number) =>
      guessed === 0
        ? "Hiç kesim işaretlemedin."
        : `${guessed} kesim işaretledin; bunlardan ${matched} tanesi gerçek.`,
    resultTail: (actual: number, tokens: number) =>
      `Tokenizer cümleyi ${actual} yerden kesti ve ${tokens} parçaya ayırdı.`,
    explain:
      "Parçalar kelimelerle aynı değil: “gardeners”, “garden” ve “ers” diye ikiye ayrıldı. Nokta ayrı bir parça oldu. Boşluklar ise kendilerinden sonraki kelimeye eklendi.",
    actualLabel: "Cümlenin gerçekte kesildiği parçalar",
    announceCleared: "Temizlendi. Kesimleri yeniden işaretle.",
    announceEveryWord: "Her kelimenin önüne bir kesim konuldu.",
    describe: (
      guessed: number,
      matched: number,
      imagined: number,
      missed: number,
      actual: number,
      tokens: number,
    ) =>
      guessed === 0
        ? `Hiç kesim işaretlemedin. Tokenizer ${actual} kesim yaptı ve cümleyi ${tokens} tokene ayırdı.`
        : `${guessed} kesim işaretledin. Bunlardan ${matched} tanesi gerçek, ${imagined} tanesi yanlış. ${missed} gerçek kesimi kaçırdın. Tokenizer toplam ${actual} kesim yaptı ve cümleyi ${tokens} tokene ayırdı.`,
    figures: {
      yourCuts: "İşaretlediğin",
      matched: "Doğru tahmin",
      actualCuts: "Gerçek kesimler",
      tokens: "Parça",
    },
  },

  train: {
    kicker: "Parçalar nasıl öğrenilir?",
    title: "Parçalar sayılarak bulunur",
    lede: "Aşağıda küçük bir derlem (corpus) var. “Adımla” düğmesine her basışında, derlemde en sık yan yana gelen çift tek parçaya birleşir ve sayım yeniden yapılır. Birleştirme kelime sınırını aşmaz.",
    corpusLabel: "Derlem",
    trainAll: "Sonuna kadar eğit",
    untouched: (base: number, tokens: number) =>
      `Şu anda her parça tek bir karakter. Derlemde ${base} farklı karakter ve toplam ${tokens} token var. En sık geçen çifti birleştirmek için “Adımla” düğmesine bas.`,
    merged: (
      index: number,
      left: string,
      right: string,
      frequency: number,
      token: string,
      vocabulary: number,
      tokens: number,
    ) =>
      `${index}. birleştirme: ${left} + ${right} çifti ${frequency} kez geçti ve tek bir token oldu: ${token}. Sözlükte ${vocabulary} parça, derlemde ${tokens} token var.`,
    exhausted: (merges: number, vocabulary: number) =>
      `Birden fazla geçen çift kalmadı, bu yüzden eğitim ${merges} birleştirmeden sonra durdu. Sözlükte ${vocabulary} parça var.`,
    explain:
      "Bu yönteme bayt çifti kodlaması (BPE) denir: yan yana gelen çiftleri say, en sık olanı birleştir, yeniden say. Elde edilen parçalar sözlüğü oluşturur. İlk dört birleştirme “·read” parçasını üretir; boşluk (·) daha ilk birleştirmede parçaya katılır. “·every” ise tek parça olmaz, çünkü derlemde yalnızca bir kez geçer.",
    announceFinished: "Eğitim tamamlandı. Birden fazla geçen çift kalmadı.",
    announceFinishedAfter: (merges: number) => `Eğitim ${merges} birleştirmeden sonra tamamlandı.`,
    announceReset: "Derlem sıfırlandı. Henüz birleştirme yapılmadı.",
    mergesLabel: "Birleştirme",
    vocabularyLabel: "Sözlük",
    corpusTokensLabel: "Derlemdeki token",
  },

  merge: {
    kicker: "Ne kadar öğrendi?",
    title: "Birleştirme arttıkça parçalar uzar",
    lede: "Bu tokenizer birkaç kilobaytlık Türkçe metinle eğitildi. Kaydırıcı, kaç birleştirmenin kullanılacağını belirler. Cümleyi de değiştirebilirsin; parçalar her değişiklikte yeniden hesaplanır.",
    sentenceLabel: "Cümlen",
    sentenceHint: "Türkçe ya da İngilizce bir cümle yazabilirsin.",
    mergesLearned: "Öğrenilen birleştirme",
    mergesValueText: (merges: number, max: number) => `${max} birleştirmenin ${merges} tanesi`,
    untrained: "Eğitilmemiş",
    full: "Tam",
    stripLabel: (merges: number) => `Cümlen, ${merges} birleştirmeyle`,
    trainingProgress: (done: number, total: number) =>
      `Tokenizer eğitiliyor… ${total} birleştirmenin ${done} tanesi tamam.`,
    ready: "Tokenizer'ın eğitimi bitti. Kaydırıcıyı kullanabilirsin.",
    explain:
      "Sıfır birleştirmede her karakter ayrı bir tokendir. Kaydırıcıyı sağa götür: “·ev · ler · imiz · den” önce “·ev · lerimiz · den”, sonra “·evlerimiz · den” olur. “ev” köktür; “ler”, “imiz” ve “den” Türkçe eklerdir. Algoritma kök ya da ek bilmez; bu parçaları derlemde sık yan yana geldikleri için birleştirir.",
    jumpTo: "Birleştirme sayısını seç",
  },

  compare: {
    kicker: "Hangi metinle eğitildi?",
    title: "Derlem değişince token sayısı da değişir",
    lede: "İki tokenizer aynı algoritmayla ve aynı sayıda birleştirmeyle eğitildi; yalnızca derlemleri farklı. İkisine aynı metni ver ve token sayılarını karşılaştır. Sonra iki sayının eşit çıktığı bir metin bulmayı dene.",
    textLabel: "Karşılaştırılacak metin",
    textHint:
      "Metni değiştirebilirsin. Bu iki tokenizer, eğitilmedikleri dildeki metni genellikle daha çok tokene böler.",
    trainedOnEnglish: "İngilizce metinle eğitildi",
    trainedOnTurkish: "Türkçe metinle eğitildi",
    englishCorpus: "birkaç kilobaytlık İngilizce düzyazı",
    turkishCorpus: "birkaç kilobaytlık Türkçe düzyazı",
    tokens: "token",
    cheaper: "Bu metin burada daha az token tutuyor.",
    ratio: (ratio: string) =>
      `Token sayıları arasında ${String(ratio).replace(".", ",")} kat fark var. Algoritma ve birleştirme sayısı aynı; fark derlemlerden geliyor.`,
    sampleLoaded: (label: string, words: number, characters: number) =>
      `${label} örneği yüklendi: ${words} kelime, ${characters} karakter.`,
    samples: {
      "tr-sea": "Türkçe",
      "tr-visit": "Türkçe 2",
      "en-room": "İngilizce",
      "en-bread": "İngilizce 2",
    },
    sampleLabel: "Metin",
  },

  metrics: {
    tokens: "Token",
    characters: "Karakter",
    words: "Kelime",
    merges: "Birleştirme",
  },

  challenge: {
    kicker: "Görev",
    title: "İki bulmaca, iki token bütçesi",
    lede: "İlk bulmacada tokenizer sabittir, cümleyi değiştirirsin. İkincisinde cümle sabittir, derlemi ve birleştirme sayısını seçersin.",
    budgetBadge: (budget: number) => `bütçe: ${budget} token`,
    rewriteLabel: "Yeniden yaz",
    rewriteHint:
      "Büyük harfleri, boşlukları, noktalamayı ve zorunlu olmayan kelimeleri değiştirebilirsin. Yalnızca zorunlu kelimelere ve token sayısına bakılır; dil bilgisi ve anlam denetlenmez.",
    rewriteStrip: "Yeniden yazdığın metin, tokenlere ayrılmış hâliyle",
    fixedLabel: "Cümle (değiştirilemez)",
    fixedStrip: "Cümle, tokenlere ayrılmış hâliyle",
    trainedOn: "Derlem",
    english: "İngilizce",
    turkish: "Türkçe",
    mergesLearned: "Öğrenilen birleştirme",
    unknownNote: (unknown: number) =>
      `${unknown} parça kesikli çerçeveli ve ? ile işaretli. Bu karakterler tokenizer'ın derleminde hiç geçmiyor; büyük harflerin çoğu böyle.`,
    englishCeiling:
      "Bu tokenizer bütün birleştirmeleri öğrendi, ama cümle hâlâ bütçeye sığmıyor. Sorun birleştirme sayısı değil.",
    puzzles: {
      "say-it-cheaper": {
        title: "Daha az tokenle yaz",
        brief: "Zorunlu kelimelerin hepsini koruyarak cümleyi bütçeye sığdır.",
        lesson:
          "Küçük harfe geçip fazla boşlukları silmek 67 tokeni 17'ye indirir, çünkü burada her büyük harf ve her fazla boşluk ayrı bir token tutar. Bütçeye sığmak için zorunlu olmayan kelimelerden de çıkarman gerekir.",
      },
      "feed-it-the-right-words": {
        title: "Doğru derlemi seç",
        brief:
          "Cümle değiştirilemez. Derlemi ve birleştirme sayısını seçerek cümleyi bütçeye sığdır.",
        lesson:
          "İngilizce derlemle eğitilen tokenizer, bütün birleştirmeleri öğrendiğinde bile bu cümleyi 29 tokene böler. Türkçe derlemle eğitilen ise bütçeye sığdırır. Bu cümlede belirleyici olan derlemdir.",
      },
    },
    verdict: {
      untouched: (tokens: number, budget: number) =>
        `Şu hâliyle ${tokens} token tutuyor. Bütçe: ${budget} token.`,
      missingWords: (words: readonly string[]) =>
        `Şunlar hâlâ eksik: ${words.map((w) => `“${w}”`).join(", ")}. Listelenen kelimelerin hepsi metinde geçmeli.`,
      overBudget: (tokens: number, budget: number) =>
        `${tokens} token: ${budget} tokenlik bütçeyi ${tokens - budget} token aşıyor.`,
      passed: (tokens: number, budget: number) =>
        `${tokens} token: ${budget} tokenlik bütçenin içinde.`,
      solvedAnnounce: (message: string) => `Çözüldü. ${message}`,
    },
    puzzleLabel: "Bulmaca",
    tokensLabel: "Token",
    budgetLabel: "Bütçe",
  },

  recap: {
    lessons: [
      "Tokenizer metni kelimelere değil, derlemde sık geçen parçalara ayırır.",
      "Bu parçalar sayılarak öğrenilir: en sık yan yana gelen çift birleştirilir, sonra sayım yeniden yapılır.",
      "Birleştirme arttıkça parçalar uzar ve token sayısı düşer; kazancın çoğu ilk birleştirmelerden gelir.",
      "Boşluk, kendisinden sonraki kelimenin parçasıdır. Fazladan boşluklar ve büyük harfler token sayısını artırabilir.",
      "Aynı cümle, tokenizer'ın derlemine göre çok farklı sayıda tokene bölünebilir.",
      "“ler”, “imiz” ve “den” ekleri Türkçe derlemle eğitilen tokenizer'da tek token oldu; İngilizce derlemle eğitilende daha küçük parçalara bölündü.",
    ],
    footer:
      "Bayt düzeyinde BPE kullanan gerçek modellerde de yöntem aynıdır; ama eğitim çok daha fazla metinle ve karakterler yerine baytlarla yapılır. Eğitim verisinde az yer alan dillerdeki metinler bu yüzden daha çok tokene bölünebilir.",
  },

  tour: {
    intro: "Önce bir cümlenin nerelerden kesildiğini tahmin et, sonra gerçek kesimlere bak.",
    stages: {
      guess: {
        strip: "Nerelerden kesildiğini düşünüyorsan oraları işaretle.",
        cut: "Bir harfe dokununca önüne kesim konur. Tur bir tane koydu.",
        reveal: "Diğer tahminlerini de işaretle; “Sonucu göster” gerçek kesimleri gösterir.",
      },
      train: {
        corpus: "Küçük bir derlem. Şu anda her parça tek bir karakter.",
        merge: "“Adımla”, en sık yan yana gelen çifti tek parçaya birleştirir.",
        figures: "Birleştirme sayısı, sözlüğün büyüklüğü ve derlemdeki token sayısı.",
        all: "“Sonuna kadar eğit”, birden fazla geçen çift kalmayana kadar sürer.",
      },
      merge: {
        sentence: "Cümleyi istediğin gibi değiştir. Tur bir kelime ekledi.",
        rewind:
          "Kaydırıcı, kullanılan birleştirme sayısını değiştirir. Birleştirme azalınca aynı cümle daha çok tokene bölünür.",
        cost: "Eğitimin bu noktasında parçalar ve token sayısı.",
      },
      compare: {
        text: "Biri İngilizce, biri Türkçe metinle eğitilmiş iki tokenizer. İkisine aynı metni ver; tur bir kelime ekledi.",
        samples: "Ya da buradan bir örnek seç.",
        bill: "Aynı metnin iki tokenizer'daki token sayısı. Dört örnekte de metnin dilinde eğitilen tokenizer daha az token kullanıyor.",
      },
      challenge: {
        puzzle: "İki bulmacanın bütçesi farklı. Bulmacayı yukarıdan seç.",
        verdict: "Sonuç sen çalıştıkça güncellenir: kullanılan token ve bütçe.",
        figures: "Token sayısı ve bu bulmacanın bütçesi.",
      },
    },
  },

  study: {
    topics: {
      bpe: "Sayılarak öğrenilen parçalar",
      quirks: "Token nedir, token sayısı neden değişir?",
    },
    notes: {
      "karpathy-tokenizer": "Birleştirmeleriyle birlikte sıfırdan kurulan bir BPE tokenizer.",
      "hf-bpe": "Çözümlü bir örnekle BPE eğitim döngüsü.",
      "cp-glitch": "Bir tokenizer'ın öğrendiği tuhaf tokenler ve bunların modele etkisi.",
      "petrov-unfair": "Aynı metin dillere göre çok farklı sayıda token tutar.",
      "slp-tokens":
        "Ücretsiz taslak bölüm Unicode'u, alt kelimeleri ve BPE'yi anlatır. Türkçe örneklerinden yararlanarak token ile kelimenin neden farklı olduğunu incele. PDF, İngilizce.",
    },
  },
};

export default copy;
