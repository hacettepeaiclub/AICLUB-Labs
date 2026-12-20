import type en from "../en/diffusion";

/**
 * Türkçe metin: diffusion. Şekli `en/diffusion.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## diffusion), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır.
 */

/** Küçük paylarda daha çok basamak; sıfır sayılacak kadar küçükse hiç. */
const digits = (share: number) => (share < 0.00005 || share >= 0.1 ? 0 : share < 0.001 ? 2 : 1);

const copy: typeof en = {
  percent: (share: number) => `%${(share * 100).toFixed(digits(share)).replace(".", ",")}`,
  decimal: (n: number) => n.toFixed(0),
  shapes: ["Halka", "Artı", "Elmas", "Çubuklar"],
  shape: "Şekil",
  odds: "Her şeklin olasılığı",
  newNoise: "Yeni gürültü",
  noise: {
    title: "Bir şekle gürültü eklemek",
    question: "Bir şeklin tanınmaz olması için ne kadar gürültü gerekir?",
    lede: "Her adımda görüntünün bir kısmı yerini rastgele gürültüye bırakır. Kaydırıcıyı oynat ve şekli seçemediğin adımı bul. Model de aynı görüntüye bakıp kendi tahminini verir.",
    caption:
      "Model dört şekil bilir ve her birinin olasılığını hesaplar. Doğru şekle verdiği olasılık 50. adıma kadar ortalama %90'ın üstündedir; oysa şekli gözle seçmek daha önce zorlaşır. 60. adımda şekilden neredeyse hiçbir şey kalmaz ve dört şeklin olasılıkları birbirine yaklaşır.",
    clean: "Şekil",
    noisy: (step: number) => `Gürültü adımı: ${step}`,
    noisyLabel: (shape: string, step: number) =>
      `Gürültü eklenmiş şekil: ${shape}. Gürültü adımı: ${step}/60.`,
    step: "Gürültü adımı",
    signal: "Sinyal payı",
    signalHint: "gerisi gürültü",
    guess: "Modelin tahmini",
    guessHint: "en olası şekil",
    announce: (step: number, guess: string) => `Gürültü adımı: ${step}. Modelin tahmini: ${guess}.`,
  },
  steps: {
    kicker: "Neden bu kadar çok adım?",
    title: "Tek adım bulanık bir görüntü, çok adım bir şekil verir",
    lede: "Yalnızca gürültüyle başla; içinde gizli bir şekil yok. Önce tek adımda geri dön. Sonra adım sayısını artırıp yeniden dene.",
    caption:
      "Yalnızca gürültü varken dört şeklin olasılıkları birbirine yakındır. Bu yüzden tek adımda en iyi tahmin dördünün ortalamasıdır, yani bulanık bir görüntü. Adım sayısı artınca görüntü tahmine doğru her seferinde yalnızca biraz ilerler. Bir şeklin küçük üstünlüğü sonraki adımda büyür ve sonunda tek bir şekil kalır. Aynı gürültü ve aynı adım sayısı her zaman aynı sonucu verir. Bu yöntemin adı DDIM'dir.",
    start: "Yalnızca gürültü",
    sample: "Şu anki görüntü",
    result: "Sonuç",
    sampleLabel: (done: number, count: number) =>
      `Ters adımlardan sonraki görüntü. Atılan adım: ${done}/${count}.`,
    estimate: "Modelin tahmini",
    estimateLabel: (shape: string, percent: string) =>
      `Bilinen şekillerin olasılıklarıyla ağırlıklı ortalaması. En olası şekil: ${shape}, ${percent}.`,
    count: "Adım sayısı",
    run: "Bütün adımları at",
    one: "Bir adım at",
    again: "Gürültüye dön",
    left: "Kalan adım",
    likely: "En olası şekil",
    announce: (count: number, shape: string, percent: string) =>
      `Bitti. Adım sayısı: ${count}. Son adımda en olası şekil: ${shape}, ${percent}.`,
  },
  known: {
    kicker: "Yeni bir şey üretebilir mi?",
    title: "Model bilmediği şekli geri getiremez",
    lede: "Soldaki gürültülü görüntü bir halkadan yapıldı ve halka hâlâ kolayca seçiliyor. Halkayı modelin bildiği şekillerden çıkar ve sonuca bak.",
    caption:
      "Geri dönüşte yalnızca gürültülü görüntü ve modelin bildiği şekiller kullanılır; görüntünün hangi şekilden yapıldığı modele söylenmez. Halka bilinmiyorsa, gürültü 5 adım kadar az olsa da başka bir şekil gelir. Gürültü azken bu şekil, halkaya en yakın olan elmastır. Daha çok adım atmak işe yaramaz, çünkü eksik olan bilgidir.",
    known: "Modelin bildiği şekiller",
    source: "Görüntünün yapıldığı şekil",
    noisy: "Gürültülü görüntü",
    result: "Geri dönüşün sonucu",
    returned: "Gelen şekil",
    same: "görüntünün yapıldığı şekil",
    other: "görüntünün yapıldığı şekil değil",
    announce: (source: string, result: string) =>
      `Görüntünün yapıldığı şekil: ${source}. Gelen şekil: ${result}.`,
  },
  many: {
    kicker: "Çeşitlilik nereden gelir?",
    title: "Sonuçlar verideki oranları izler",
    lede: "Kırk farklı gürültü, her biri bir şekle dönüştürüldü. Halkaların verideki payını değiştir ve sonuçlardaki halkaları say.",
    caption:
      "Tek bir başlangıcın hangi şekle dönüşeceğini gürültü belirler. Kaç başlangıcın hangi şekle dönüşeceğini ise veri belirler: veride sık görülen şekil sonuçlarda da sık görülür. Bunun için yeterince adım gerekir. Paylar eşitken 2 adımda da şekiller nettir ama başlangıçların çoğu halkaya ya da elmasa gider; ortalamaya en yakın iki şekil bunlardır.",
    gridLabel: (count: number, summary: string) => `${count} sonuç. ${summary}.`,
    counts: "Her şekilden kaç sonuç çıktığı",
    share: "Halkaların verideki payı",
    rings: "Sonuçlardaki halka sayısı",
    expected: "Beklenen",
    expectedHint: "verideki pay × 40",
  },
  real: {
    title: "Eğitilmiş bir modelin farkı",
    body: "Burada yapay sinir ağı eğitilmez. Bilinen dört şekil varken en iyi gürültü giderici tam olarak hesaplanabilir ve yalnızca bu dört şekli geri verebilir. Görüntü üreten bir model gürültü gidericisini çok sayıda görüntüden öğrenir. Öğrendiği, hesaplanan en iyiyle aynı olmaz; bu yüzden verisinde bulunmayan görüntüler de üretebilir. Veri azsa eğitilmiş model de verisini kopyalamaya başlar.",
    link: "Öğrenmek mi, ezberlemek mi? Genelleme lab'ı",
  },
  sources: {
    title: "Kaynaklar",
    nonequilibrium: "Temel fikir: yapıyı adım adım bozmak, sonra geri dönüş yolunu öğrenmek.",
    ddpm: "Bugün görüntüler için kullanılan biçim; gürültüyü bir ağ tahmin eder.",
    ddim: "Buradaki adım: geri dönüşte yeni rastgelelik eklenmez, daha az adım kaliteden ödün vererek seçilebilir.",
    memorization:
      "Tam hesaplanan gürültü giderici yalnızca verisini yineler; veri azken eğitilmiş modeller de buna yaklaşır.",
  },
  recap: {
    lessons: [
      "Gürültü şekli yavaş yavaş siler. Göz şekli kaybettikten sonra da model onu bulabilir.",
      "Tek adım, olası görüntülerin ortalamasını verir. Çok sayıda küçük adım tek bir görüntüye varır.",
      "Geri dönüşte yalnızca modelin bildiği şeyler gelebilir.",
      "Çeşitliliği gürültü, oranları veri belirler.",
    ],
    footer:
      "Model eğitilmiş değildir, tam hesaplanır: 16 × 16 piksellik dört şekil ve Gauss gürültüsü için Bayes kuralı. Dört şekle verilen başlangıç olasılıklarına önsel dağılım, görüntüye bakınca hesaplananlara sonsal olasılık denir. Pikseller yalnızca ekranda kırpılır. 60. adımda sinyalin %0,01'i kalır; bu yüzden yalnızca gürültüyle başlamak çok yakın bir yaklaşıklıktır.",
  },
  tour: {
    intro: "Bir şekle gürültü ekle, sonra geri dönüş yolunu izle.",
    stages: {
      noise: {
        compare: "Solda şekil, sağda aynı şeklin gürültü eklenmiş hâli var.",
        more: "45. adım. Şekli seçmek zor ama model hâlâ neredeyse emin.",
        guess: "Modelin en olası bulduğu şekil ve ona verdiği olasılık burada yazar.",
      },
      steps: {
        noise: "Solda yalnızca gürültü var. Sağda modelin tahmini: dört şekil birden.",
        many: "Şimdi tek adım yerine 60 küçük adım.",
        run: "Tahmin her adımda bir şekle biraz daha yaklaşır.",
      },
      known: {
        ring: "Gürültülü görüntüde halka kolayca seçiliyor ve temiz olarak geri geliyor.",
        remove: "Model artık halkayı bilmiyor. Aynı gürültülü görüntüden başka bir şekil geldi.",
        result: "Gelen şekil burada yazar.",
      },
      many: {
        grid: "Kırk gürültü kırk şekle dönüştü. Renkli olanlar halkalar.",
        share: "Şimdi verinin çoğu halka. Gürültüler aynı ama daha çoğu halkaya dönüştü.",
        count: "Halka sayısı, verideki paya yakın kalır.",
      },
    },
  },
  study: {
    topics: {
      visual: "Görsel başlangıç",
      foundations: "Matematiksel temeller",
      practice: "Kur ve örnek üret",
    },
    notes: {
      "hf-ddim":
        "DDIM'in örnekleri gürültü giderme tahminlerinden nasıl güncellediğini anlatır; bu lab eğitilmiş bir ağ yerine dört şekilli analitik bir sonsal dağılım kullanır.",
      "welch-diffusion":
        "Görüntü üretiminin görsel bir anlatımıyla başla. Videodaki metin ve video modelleri bu lab'ın dört şekilli önsel dağılımının çok ötesine geçer.",
      "hf-diffusion-video":
        "Hugging Face kursunun bağlantı verdiği notebook anlatımını izle. Lab'daki gürültü ve ters adım kontrollerini eğitilmiş bir gürültü gidericiyle ilişkilendir.",
      "diffusion-tutorial":
        "İleri bozulmadan ters örneklemeye kadar denklemleri izle; lab'dan sonra daha derin bir matematiksel adım.",
      "ddpm-paper":
        "Sabit ileri süreci öğrenilen ters süreçten ayırmak için özgün DDPM formülasyonunu oku.",
      "ddim-paper":
        "Bu lab'ın ters güncellemesinin dayandığı deterministik örnekleme yapısını oku; buradaki gürültü giderici eğitilmiş bir ağ değil, analitiktir.",
      "hf-diffusion-course":
        "Gerçek bir diffusion modeli eğitmek için kurs notebook'larını izle; bu lab'dan farklı olarak bir Python ortamı gerektirir.",
      "annotated-diffusion":
        "PyTorch uygulamasını gürültü planından U-Net eğitimine ve örneklemeye kadar izle. Giriş kaynaklarından sonra okunması önerilir.",
      "udl-book":
        "Yazarın sitesindeki ücretsiz kitabı aç ve diffusion modelleri bölümünü bul. Matematik gerektirir; lab'ın analitik gürültü gidermesini eğitilmiş bir modelin gürültü tahminiyle karşılaştır.",
    },
  },
};
export default copy;
