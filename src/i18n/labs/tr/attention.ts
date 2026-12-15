import type en from "../en/attention";

/**
 * Türkçe metin: attention. Şekli `en/attention.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## attention), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır. Cümle İngilizcedir; kelimeler tırnak
 * içinde özgün hâliyle anılır.
 */

const copy: typeof en = {
  sources: {
    title: "Kaynaklar",
    transformer:
      "Bu lab'daki ölçeklenmiş nokta çarpımı attention'ının kaynağıdır. Lab tek bir attention kafası (head) kullanır; makaledeki mimarinin tamamını uygulamaz.",
  },

  hero: {
    title: "Bu kelime nereye bakıyor?",
    question:
      "Attention (dikkat), her kelime için cümledeki bütün kelimelere bir pay verir. Bir kelime seç ve payların nasıl dağıldığına bak.",
  },

  sentenceLabel: "Cümle. Nereye baktığını görmek için bir kelime seç.",
  sentenceHint:
    "Kelimeler arasında gezinmek için sol ve sağ ok tuşlarını, iki uca atlamak için Home ve End tuşlarını kullan.",
  tokenLabel: (word: string, share: number, position: number, total: number) =>
    `${word}, yüzde ${share}, ${total} kelimenin ${position}. kelimesi`,
  percent: (share: number) => `%${share}`,
  pair: (word: string, share: number) => `${word} yüzde ${share}`,
  announce: (word: string, targets: string) => `“${word}” en çok şunlara bakıyor: ${targets}.`,
  mostlyLookingAt: (word: string) => `“${word}” en çok şunlara bakıyor:`,
  nearTie:
    "En büyük iki pay birbirine çok yakın. Bu küçük model dil bilgisi kurallarını bilmez; seçtiğin kelimenin hangisiyle ilişkili olduğunu ayırt edemez.",

  swapLabel: "Bir kelimeyi değiştir",
  swapHint:
    "“it” seçiliyken “ball” yerine “dog” koy: “cat” değişmediği hâlde payı düşer. “mirror” koyarsan paylar değişmez, çünkü bu modelde “ball” ile aynı özellikleri taşır.",
  dogNote:
    "Cümlede artık iki hayvan var. “it” seçiliyken attention ikisi arasında neredeyse eşit bölünür; model hangisinin yorgun olduğunu ayırt edemez.",

  reveal: {
    kicker: "Nasıl karar verdi?",
    title: "Bir puan nasıl hesaplanır?",
    lede: "Bu bölüm yukarıda seçtiğin kelimeyi kullanır. Başka bir kelime seçersen buradaki sorgu, anahtar ve puan da değişir.",
  },

  trace: {
    step2: "Aranan özellikler",
    step2Title: (word: string) => `“${word}” kelimesinin sorgusu (query)`,
    step2Note:
      "Sorguda sağa uzanan çubuk, diğer kelimede bulunursa puanı artıran özelliği; sola uzanan, puanı düşüren özelliği gösterir. Bu modelde özellikler okunabilsin diye elle adlandırıldı; gerçek bir modelin sorgu bileşenleri böyle okunamaz. Burada yalnızca adlandırılmış üç bileşen gösterilir; eşleşme hesabına bütün bileşenler girer.",

    step3: "Sunulan özellikler",
    step3Title: (word: string) => `“${word}” kelimesinin anahtarı (key)`,
    step3Note:
      "Sorgu ve anahtar iki ayrı izdüşümle hesaplanır, çünkü bir kelimenin aradığı özellikler kendi özellikleriyle aynı olmayabilir. Bu yüzden puan, iki kelimenin ne kadar benzediğini göstermez.",

    colToken: "Kelime",
    colScore: "Puan",
    colShare: "Pay",

    step6Title: (word: string) => `“${word}” için ağırlıklı toplam`,
    step6Note:
      "Attention önce payları hesaplar, sonra değer (value) vektörlerini bu paylarla toplar. Gerçek bir Transformer'da bu sonuç, sonraki işlemlerin girdisi olur.",

    axes: {
      nounness: "ad",
      animacy: "canlı",
      verbness: "eylem",
    },
  },

  honesty:
    "Bu, öğretim amaçlı küçük bir self-attention (özdikkat) modelidir. Yedi özelliği ve üç izdüşüm matrisi bu deney için elle yazıldı; metinden öğrenilmedi. Gerçek bir model, yüzlerce boyutlu temsilleri metinden öğrenir ve bu boyutların hazır adları yoktur. Hesap adımları ise aynıdır: karşılaştırma, ölçekleme, softmax ve ağırlıklı toplam.",

  recap: {
    lessons: [
      "Attention her kelimeye bir pay verir ve payların toplamı %100'dür. Hiçbir kelime tümüyle seçilmez ya da elenmez.",
      "Bir kelimenin puanı değişince diğer kelimelerin payları da değişir, çünkü hepsi aynı %100'ü bölüşür.",
      "Attention, büyük bir modelin parçalarından yalnızca biridir. Hangi kelimenin ne kadar katkı yapacağını belirler; tek başına cümleyi anlamaz.",
    ],
    footer:
      "Kelimelere elle yazılmış yedi özellik verildi; bu yüzden model “cat” ile “ball” kelimelerini ayırt edebilir, “ball” ile “mirror” kelimelerini edemez. Gerçek Transformer'lar çok sayıda kafa ve katman kullanır; bu lab onları kapsamaz.",
  },
  pickLabel: "Kelime",
  mixLabel: "Paylar ve değer vektörleri",

  figures: {
    selected: "Seçili",
    biggestShare: "En büyük pay",
    sharesTotal: "Payların toplamı",
    matchedWith: "En çok baktığı",
    rawMatch: "Ham eşleşme",
    score: "Puan",
    divisor: "Bölen",
    peakWith: "En büyük pay",
  },

  scale: {
    kicker: "Neden bölüyoruz?",
    title: "Böleni kaldırınca paylar nasıl değişir?",
    lede: "Eşleşmeler, sorgu ve anahtar vektörlerinin boyutunun kareköküne (√d) bölünür. Böleni kaydırıcıyla değiştir: 1'e indirince bölme kalkar, modelin değerini aşınca paylar birbirine yaklaşır.",
    collapse:
      "Bölme yapılmayınca puanlar arasındaki farklar büyür ve pay, en büyük eşleşmelerde toplanır. Eşleşmeler zaten birbirine yakınsa paylar pek değişmez.",
    note: "Çubuklar, aynı eşleşmelerden seçtiğin bölenle hesaplanan payları gösterir. Sayfanın diğer bölümleri modelin kendi bölenini kullanır.",
    legend: "Çubuk: seçtiğin bölendeki pay. Çentik: modelin ÷√d ile verdiği pay.",
    divisorLabel: "Bölen",
    divisorValue: (value: string) => `÷${value}`,
    noneMark: "÷1, bölme yok",
    modelMark: (root: string) => `÷${root}, modelin böleni`,
    atModel: "Modelin kullandığı bölen bu: √d. Diğer bölümlerdeki paylar da bununla hesaplanır.",
    sharper:
      "Bölen küçüldükçe puanlar arasındaki farklar büyür: en büyük pay artar, küçük paylar azalır.",
    flatter: "Bölen büyüdükçe puanlar birbirine yaklaşır ve paylar eşitlenmeye başlar.",
    peakNowHint: "seçtiğin bölende",
    peakModelLabel: "Modelin en büyük payı",
    peakModelHint: "÷√d iken",
    announce: (divisor: string, peak: string) => `${divisor} ile bölününce en büyük pay ${peak}.`,
    tableCaption:
      "En büyük paylı birkaç kelime için: eşleşme, modelin verdiği pay ve seçtiğin bölendeki pay.",
    colRaw: "Ham eşleşme",
    colWith: "Modelin payı",
    colNow: "Seçtiğin bölende",
  },

  softmax: {
    kicker: "Puanlardan paylara",
    title: "On puan, toplamı %100 olan paylara dönüşür",
    lede: "Softmax, puanları toplamı %100 olan paylara çevirir. Her kelime bir pay alır; birinin payı büyürse diğerlerinin toplam payı küçülür. Puanları sürükleyerek değiştir.",
    caption:
      "Bir puanı değiştirdiğinde bütün paylar modelin kullandığı softmax ile yeniden hesaplanır. Çentikler modelin kendi değerlerinde kalır.",
    dragHint: "Bir kelimenin puanını sürükleyerek yükselt ve diğer bütün payların düştüğüne bak.",
    reset: "Modelin puanlarına dön",
    legend: "Çentikler modelin kendi puanını ve payını gösterir.",
    pickAnother: "Başka bir kelime seç",
    scoreHandle: (word: string) => `“${word}” için puan`,
    scoreValue: (value: string) => `puan ${value}`,
    touchedLabel: "Elle değiştirilen",
    touchedHint: "puan sayısı",
    announce: (word: string, share: string) =>
      `En büyük pay artık “${word}” kelimesinde: ${share}.`,
  },

  mix: {
    kicker: "Paylar ne işe yarar?",
    title: "Paylar, ağırlıklı toplamın katsayılarıdır",
    lede: "Her kelimenin değer (value) vektörü payıyla çarpılır ve sonuçlar toplanır. Bu toplam, seçili kelimenin attention çıktısıdır. Gerçek bir Transformer'da bu sonuç, sonraki işlemlerin girdisi olur.",
    tableCaption:
      "En büyük paylı üç kelime için pay ve değer vektörü. Toplama bütün kelimeler katılır; tabloda yalnızca bu üçü gösterilir.",
    outputLabel: "Karışımın sonucu: bütün kelimelerin katkısıyla hesaplanır, gösterilen üç eksende",
  },

  tour: {
    intro:
      "Önce bir kelime seç: sayfa, attention'ın kelimelere nasıl dağıldığını gösterir. Sonra cümlenin bir kelimesini değiştirebilirsin.",
    stages: {
      sentence: {
        sentence:
          "Cümle bu. Bir kelime seçili; diğer her kelimenin altında, seçili kelimenin attention'ından aldığı pay yazıyor.",
        pick: "Başka bir kelime seç; paylar bu kez o kelime için yeniden hesaplanır.",
        swap: "Burada cümlenin bir kelimesini değiştirebilirsin. “it” seçiliyken “ball” yerine “dog” koyarsan “cat” kelimesinin payı düşer.",
      },
      compare: {
        bars: "Solda seçili kelimenin sorgusu, sağda en iyi eşleştiği kelimenin anahtarı. Yalnızca üç bileşen çizili; hesaba bütün bileşenler girer.",
        pick: "Buradan başka bir kelime seç; iki taraf da onun için yeniden hesaplanır.",
        match:
          "İki vektörü bütün bileşenleriyle çarpıp topla: ham eşleşme budur (yalnızca üç bileşen çizili). √d'ye bölündüğünde puan olur.",
      },
      scale: {
        shares: "Aynı ham eşleşmeler, aşağıdaki bölenle paylara çevrilmiş hâlde.",
        divisor:
          "Tur böleni kaldırdı. Puanlar arasındaki farklar büyüdü ve pay, en büyük eşleşmelerde toplandı.",
        model:
          "Bu, modelin kullandığı böleni geri koyar: sorgu ve anahtar vektörlerinin boyutunun karekökü, √d.",
      },
      softmax: {
        rows: "Her satır bir kelimenin puanı ve payı. Payların toplamı her zaman %100.",
        drag: "Bir puanı sürükle ya da seçip ok tuşlarını kullan. Tur ilkini yükseltti; diğer bütün paylar düştü.",
        reset: "Bu düğme modelin kendi puanlarını geri getirir.",
      },
      mix: {
        table:
          "Her kelime değer vektörünü payı oranında katar; alttaki çubuklar bunların toplamıdır.",
        pick: "Başka bir kelime seç; karışım onun paylarıyla yeniden hesaplanır.",
        out: "Seçili kelimenin attention çıktısı, eksen eksen. Gerçek bir Transformer'da bu sonuç, sonraki işlemlerin girdisi olur.",
      },
    },
  },

  study: {
    topics: {
      qkv: "Sorgu, anahtar ve puan",
      softmax: "Softmax: tek bir %100",
      transformer: "Attention'ın modeldeki yeri",
    },
    notes: {
      "3b1b-attention":
        "Mekanizmanın tamamı adım adım: bir kelimenin ne aradığı, diğerlerinin ne sunduğu ve nasıl karşılaştırıldıkları.",
      "sq-attention": "Aynı fikir, elle izlenebilecek küçük sayılarla.",
      "d2l-attention": "Ölçeklenmiş nokta çarpımının ve böleninin formülleri.",
      "sq-softmax": "Softmax'ın puanları neden toplamı 1 olan paylara çevirdiği.",
      "3b1b-transformers":
        "Attention'ı çevreleyen Transformer: attention'dan önce ve sonra ne olduğu.",
      "karpathy-gpt": "Attention kafası dahil, sıfırdan yazılmış küçük bir GPT.",
      "alammar-transformer": "Mimarinin açıklamalı çizimlerle anlatımı.",
    },
  },
};

export default copy;
