import type en from "../en/convolution";

/**
 * Türkçe metin: convolution. Şekli `en/convolution.ts` ile birebir aynı olmak zorundadır.
 *
 * Terimler docs/language/tr-terminology.md (## convolution), anlatım kuralları
 * docs/language/tr-style.md dosyasındadır.
 */

const copy: typeof en = {
  sources: {
    title: "Kaynaklar",
    lecunZip:
      "Bu lab'ın konusu olan kısıtlı ağı tanıtır: ağırlıkları resmin her konumunda ortak kullanılan, geri yayılımla öğrenilen ve el yazısı rakamları okuyan küçük çekirdekler.",
    convArithmetic:
      "Girdi boyutunun, çekirdek boyutunun, dolgunun ve adım kaydırmanın (stride) çıktı boyutunu nasıl belirlediğini, pencerenin hiç ulaşamadığı hücreleri düşüren taban (aşağı yuvarlama) işlemiyle birlikte çıkarır. Dördüncü bölümdeki formül, bu genel durum için verdiği ilişkidir.",
    vgg: "3×3 katman yığınlarının kaynağıdır: iki katman 5×5, üç katman 7×7 bir bölgeyi görür ve bunu tek bir büyük çekirdekten daha az ağırlıkla yapar.",
    alexnet:
      "Derin bir ağın ilk katmanının fotoğraflardan kendi kendine öğrendiği çekirdekleri gösterir: çoğu belirli bir yöndeki kenarlara ya da renge yanıt verir.",
    hubelWiesel:
      "Görme korteksinde her biri görme alanının küçük bir bölgesine, çoğu da tek bir yöndeki bir kenara ya da çubuğa yanıt veren hücreleri anlatır. Alıcı alan terimi bu çalışmadan gelir.",
  },

  cellLabel: (row: number, column: number) => `Ağırlık, satır ${row}, sütun ${column}`,
  invalidWeight: "Her hücreye −99 ile 99 arasında bir sayı yaz: 1, -2, 0,5 ya da 1/9 gibi.",
  kernelWord: "Çekirdek",

  // 1 ----------------------------------------------------------------------
  slide: {
    title: "Kayan bir pencere",
    question: "Dokuz ağırlıklı bir pencere resmin üzerinde kayar. Her konumda ne hesaplar?",
    input: "Resim",
    kernel: "Çekirdek",
    output: "Çıktı",
    inputLabel:
      "T harfinin 9 × 9 piksellik resmi. Çerçeveli kare penceredir. Bir pikseli açıp kapatmak için ona tıkla.",
    kernelLabel: "Çekirdek: sol sütunda eksi 1, ortada 0, sağda artı 1.",
    outputLabel: (done: number, total: number) =>
      `Çıktı, ${total} hücreden ${done} tanesi hesaplandı. Pencereyi bir hücreye taşımak için tıkla ya da ok tuşlarını kullan.`,
    arithmetic: "Bu hücrenin hesabı",
    step: "Bir adım kaydır",
    fillRest: "Kalanını doldur",
    reset: "Baştan başla",
    caption:
      "Her çıktı hücresi dokuz çarpımın toplamıdır: her ağırlık, altındaki pikselle çarpılır. Ağırlıklar hiç değişmez; yalnızca pencere kayar. Bu çekirdek, resmin sağa doğru parlaklaştığı yerde pozitif, karardığı yerde negatif sonuç verir.",
    announce: (column: number, row: number, value: string) =>
      `Pencere sütun ${column}, satır ${row}. Çıktı ${value}.`,
    figures: {
      cell: "Bu hücre",
      computed: "Hesaplanan",
      weights: "Ağırlık",
      weightsHint: "her konumda aynı dokuz ağırlık",
    },
  },

  // 2 ----------------------------------------------------------------------
  kernels: {
    kicker: "Dokuz ağırlık",
    title: "Ağırlıklar değişince çıktı nasıl değişir?",
    lede: "Aynı hesap, bu kez daha büyük bir resimde. Hazır bir çekirdek seç ya da ağırlıkları kendin yaz. Resmin üzerine çizip çıktının nasıl değiştiğine de bakabilirsin.",
    input: "Resim",
    output: "Çıktı",
    inputLabel:
      "32 × 32 piksellik bir resim: bir disk, bir kare, eğik bir çubuk ve bir halka. Çizmek için üzerinde sürükle.",
    outputLabel: "Çekirdek uygulanmış resim. Kenarları sıfırla dolgulandığı için boyutu aynı.",
    drawHint: "Çizmek için sürükle.",
    editorLabel: "Çekirdek",
    presetLabel: "Başlangıç",
    presets: {
      identity: "Birim çekirdek",
      blur: "Bulanıklaştır",
      sharpen: "Keskinleştir",
      vertical: "Dikey kenarlar",
      horizontal: "Yatay kenarlar",
      outline: "Dış hat",
    },
    notes: {
      identity: "Ortadaki tek bir 1, altındaki pikseli kopyalar: çıktı resmin kendisidir.",
      blur: "Dokuz tane 1/9, her pikselin komşularıyla ortalamasını alır. Ağırlıkların toplamı 1 olduğu için düz alanlar parlaklığını korur.",
      sharpen:
        "Piksele, dört komşusuyla arasındaki farkları ekler. Ağırlıkların toplamı 1 olduğu için düz alanlar değişmez, kenarlar belirginleşir.",
      vertical:
        "Sağ sütundan sol sütunu çıkarır. Parlaklığın soldan sağa değiştiği yerlerde 0'dan farklı sonuç verir; karenin üst ve alt kenarlarında, köşeler dışında, sonuç 0'dır.",
      horizontal:
        "Alt satırdan üst satırı çıkarır. Dikey kenar dedektörünün çeyrek tur döndürülmüş hâlidir; bu kez sol ve sağ kenarlarda sonuç 0'dır.",
      outline:
        "Pikseli sekiz komşusuyla karşılaştırır. Ağırlıkların toplamı 0 olduğu için düz alanlar 0 olur, geriye dış hatlar kalır.",
      custom:
        "Kendi çekirdeğin. Ağırlıkların toplamına bak: düz bir alan tam olarak bu sayıyla çarpılır.",
    },
    restore: "Resmi geri getir",
    pictureLabel: "Resim",
    caption:
      "Düz bir parçada pencerenin altındaki her piksel aynıdır; bu yüzden çıktı, o parlaklık çarpı ağırlıkların toplamıdır. Kenar dedektörlerinin toplamı sıfırdır: düz alanların kaybolmasının nedeni budur.",
    legend: { positive: "pozitif", negative: "negatif" },
    figures: {
      sum: "Ağırlık toplamı",
      sumHint: "düz bir alanın çarpıldığı sayı",
      range: "Çıktı aralığı",
    },
    announce: (total: string, min: string, max: string) =>
      `Ağırlıkların toplamı ${total}. Çıktı ${min} ile ${max} arasında.`,
  },

  // 3 ----------------------------------------------------------------------
  shift: {
    kicker: "Aynı ağırlıklar, her konum",
    title: "Şekil taşınınca çıktı da taşınır",
    lede: "Bu çekirdek artı şeklini arar: şeklin üzerinde 1, çevresinde −1 ağırlıkları var. Artıyı taşı ve çıktıdaki en büyük değerin yerine bak.",
    input: "Resim",
    detector: "Çekirdek",
    output: "Çıktı",
    inputLabel: (x: number, y: number) =>
      `16 × 16 piksellik bir resim: bir X, bir blok, bir çubuk ve merkezi sütun ${x}, satır ${y} olan bir artı. Ok tuşları artıyı taşır; tıklamak onu oraya koyar.`,
    outputNote:
      "Daha parlak, daha iyi eşleşme demek. Sıfır ve altındaki değerler karanlık bırakıldı.",
    detectorLabel:
      "5 × 5 bir çekirdek: artı şeklinin üzerinde artı 1, geri kalan her yerde eksi 1.",
    outputLabel: (x: number, y: number, value: string) =>
      `Çıktı. En büyük değer sütun ${x}, satır ${y} konumunda: ${value}.`,
    keyboardHint: "Artıyı koymak için resme tıkla ya da resmi seçip ok tuşlarını kullan.",
    moveLabel: "Artıyı taşı",
    move: { left: "Sola taşı", up: "Yukarı taşı", down: "Aşağı taşı", right: "Sağa taşı" },
    caption:
      "Pencerede yalnızca artı varsa çıktı 9 olur; bu, olabilecek en yüksek değerdir. X, blok ve çubuk daha düşük değer verir. Her konumda aynı 25 ağırlık kullanıldığı için en büyük değer artıyla birlikte taşınır. Pencereye başka bir şeklin pikselleri girerse değer 9'un altına düşebilir.",
    figures: {
      peak: "En büyük yanıt",
      peakAt: (x: number, y: number) => `sütun ${x}, satır ${y}`,
      weights: "Kullanılan ağırlık",
      weightsHint: "256 konumun hepsinde ortak",
      dense: "Paylaşım olmasaydı",
      denseHint: "her piksel ve her çıktı hücresi için bir ağırlık",
    },
    announce: (x: number, y: number, value: string) =>
      `En büyük yanıt ${value}, sütun ${x}, satır ${y}.`,
  },

  // 4 ----------------------------------------------------------------------
  size: {
    kicker: "Çıktı boyutu",
    title: "Çıktı ne kadar büyük?",
    lede: "Çıktı boyutunu dört sayı belirler: girdi, çekirdek, kenarlara eklenen dolgu ve pencerenin her seferinde kaç hücre ilerlediğini gösteren adım kaydırma (stride). Bunları değiştir ve çıktının boyutuna bak.",
    input: "Girdi ve dolgu",
    output: "Çıktı",
    inputLabel: (n: number, p: number) =>
      `${n} × ${n} hücrelik bir girdi ve çevresinde ${p} hücrelik sıfır dolgusu. Çerçeveli kare, seçilen çıktı hücresinin penceresidir.`,
    outputLabel: (o: number, x: number, y: number) =>
      `Çıktı, ${o} × ${o}. Sütun ${x}, satır ${y} seçili. Bir hücreye tıkla ya da ok tuşlarını kullan.`,
    noFit: "Çekirdek, dolgulu girdiden büyük. Pencere sığmadığı için çıktı yok.",
    leftover: (n: number) =>
      n === 1
        ? "Adım tam bölünmüyor: dolgulu girdinin son satırı ve sütunu hiçbir zaman pencerenin altına girmiyor."
        : `Adım tam bölünmüyor: dolgulu girdinin son ${n} satırı ve sütunu hiçbir zaman pencerenin altına girmiyor.`,
    caption:
      "Kesikli hücreler sıfır dolgudur. Bir çıktı hücresine tıklayınca onu üreten pencereyi görürsün. Adım kaydırma tam bölünmezse kenarda kalan hücreler turuncu görünür ve okunmaz. Çekirdek adımdan küçükse pencerelerin arasındaki hücreler de okunmaz.",
    labels: { n: "Girdi n", k: "Çekirdek k", p: "Dolgu p", s: "Adım kaydırma s" },
    figures: {
      output: "Çıktı",
      windows: "Pencere",
      unreached: "Kenarda okunmayan",
      unreachedHint: "dolgulu girdinin hücresi",
    },
    announce: (o: number) => `Çıktı ${o} × ${o}.`,
  },

  // 5 ----------------------------------------------------------------------
  depth: {
    kicker: "Üst üste katmanlar",
    title: "Katman ekledikçe alıcı alan genişler",
    lede: "3×3 çekirdekli bir katmanın her hücresi, yan yana üç girdi hücresine bağlıdır. Üstüne bir katman daha koyunca bu sayı beşe çıkar. En üstten bir hücre seç ve hangi girdilere bağlı olduğuna bak.",
    inputName: "Girdi",
    layerName: (l: number) => `Katman ${l}`,
    diagramLabel: (count: number, chosen: number, top: number, size: number) =>
      `16 girdilik bir satırın üzerinde 3'e 3 çekirdekli ${count} katman. Tepedeki ${top} hücreden ${chosen}. hücre seçili; yan yana ${size} girdiye bağlı. Başka birini seçmek için sol ve sağ ok tuşlarını kullan.`,
    edgeNote:
      "Bu hücrenin alıcı alanının bir kısmı sıfır dolgusuna denk geliyor; bu yüzden işaretli girdi sayısı alanın genişliğinden az.",
    layersLabel: "Katman",
    stridesLabel: "Her katmanın adım kaydırması",
    strideButton: (l: number, s: number) => `Katman ${l}: adım kaydırma ${s}`,
    caption:
      "Her katman alıcı alanı iki hücre genişletir; alttaki katmanlarda adım kaydırma 2 ise bu artış katlanır. Adım kaydırma 1 iken iki 3×3 katman 18 ağırlıkla 5×5 bir alan görür; tek bir 5×5 çekirdek 25 ağırlık ister. Derin ağlarda küçük çekirdeklerin tercih edilmesinin bir nedeni budur.",
    figures: {
      field: "Alıcı alan",
      fieldHint: "en üstteki tek bir hücrenin",
      weights: "Ağırlık",
      weightsHint: (count: number) =>
        count === 1 ? "tek bir 3×3 çekirdek" : `${count} tane 3×3 çekirdek`,
      single: "Tek çekirdekle",
      singleHint: (size: number) => `aynı alan için ${size}×${size}`,
    },
    announce: (size: number) => `Alıcı alan ${size} × ${size}.`,
  },

  // 6 ----------------------------------------------------------------------
  learn: {
    kicker: "Eğitimle bulunan ağırlıklar",
    title: "Çekirdek örneklerden öğrenilir",
    lede: "Hedef, resme gizli bir çekirdek uygulanarak elde edildi. Dokuz rastgele ağırlıkla başla; gradient descent, çıktıyı hedefe yaklaştıracak biçimde ağırlıkları değiştirir.",
    input: "Resim",
    goal: "Hedef",
    current: "Şimdiki",
    inputLabel:
      "Bir disk, bir kare, eğik bir çubuk ve bir halkadan oluşan 24 × 24 piksellik dokulu bir resim.",
    goalLabel: "Gizli çekirdeğin resim üzerindeki çıktısı.",
    currentLabel: (lossValue: string) => `Şimdiki ağırlıkların çıktısı. Kayıp ${lossValue}.`,
    weightsLabel: "Ağırlıklar",
    weightsAria: (list: string) => `Şimdiki ağırlıklar, satır satır: ${list}.`,
    hiddenLabel: "Gizli",
    hiddenAria: (list: string) => `Gizli çekirdek, satır satır: ${list}.`,
    hiddenSecret: "Gizli çekirdek, henüz gösterilmedi.",
    curve: "Kayıp, log ölçek",
    curveLabel: "Her adımdan sonraki kayıp, logaritmik ölçekte.",
    found: (steps: number) =>
      `${steps} adımda bulundu. Ağırlıklar, gösterilen hassasiyette gizli çekirdekle aynı. Eğitimde çekirdeğin kendisi değil, yalnızca resim ve hedef çıktı kullanıldı.`,
    ready: "Dokuz rastgele ağırlık. “Eğit” düğmesine bas ve ağırlıkların nasıl değiştiğine bak.",
    searching: "Her adım, dokuz ağırlığın hepsini hatanın gradyanının tersi yönünde kaydırır.",
    train: "Eğit",
    pause: "Duraklat",
    resume: "Devam et",
    again: "Yeni rastgele başlangıç",
    targetLabel: "Gizli çekirdek",
    targets: { vertical: "Kenar dedektörü", blur: "Bulanıklaştır", outline: "Dış hat" },
    reveal: "Gizli çekirdeği şimdi göster",
    secondaryLabel: "Başka bir gizli çekirdek seç",
    caption:
      "Bu resimde kaybın tek bir minimumu vardır ve gizli çekirdek oradadır. Gradient descent bu yüzden farklı rastgele başlangıçlardan aynı çekirdeğe yaklaşır. Eğitim, kayıp 10⁻¹⁰'un altına inince ya da 3.000 adımda durur. Hesaptan önce resmin ortalama parlaklığı çıkarılır; bu, sonucu değil hızı değiştirir.",
    figures: { steps: "Adım", loss: "Kayıp" },
    announceDone: (steps: number) =>
      `${steps} adımda gizli çekirdeğe gösterilen hassasiyette ulaşıldı.`,
  },

  // 7 ----------------------------------------------------------------------
  challenge: {
    kicker: "Görevler",
    title: "Çekirdekle üç görev",
    lede: "Her görevde çıktının sağlaması gereken bir koşul var. Koşulu sağlayan her çekirdek kabul edilir.",
    pickLabel: "Görev",
    yours: "Çıktın",
    reset: "İlerlememi sıfırla",
    solvedLabel: "Çözülen",
    caption:
      "Çekirdeğin, gösterilen resimlere uygulanır ve çıktının koşulu sağlayıp sağlamadığına bakılır.",
    announce: (solved: number, total: number) => `${total} görevden ${solved} tanesi çözüldü.`,
    shift: {
      tab: "Kaydır",
      task: "Resmin tamamını bir hücre sağa kaydır.",
      hint: "Çıktı girdiyle aynı boyutta kalır: en sağdaki sütun resmin dışına çıkar ve soldan açılan sütun sıfırla dolar.",
      input: "Resim",
      goal: "Hedef",
      solved:
        "Çözüldü. Soldaki 1 sayesinde her çıktı hücresi, solundaki pikselin değerini alır; böylece resim sağa kayar.",
      notYet: "Henüz değil: çıktın hedefle eşleşmiyor.",
      mirrored:
        "Resim sola kaydı. Evrişim katmanı çekirdeği ters çevirmeden uygular (matematikte buna çapraz korelasyon denir). 1'i karşı tarafa yaz.",
    },
    flat: {
      tab: "Düz",
      task: "Düz alanlarda çıktı 0 olsun, karenin kenarında ise 0'dan farklı olsun.",
      hint: "Düz bir alanın hangi sayıyla çarpıldığını düşün.",
      input: "Resim",
      rules: {
        flatZero: "Pencerenin tek renk gördüğü her yerde 0",
        edgeSeen: "Kenarda bir yerde 0'dan farklı",
      },
      solved:
        "Çözüldü. Ağırlıkların toplamı sıfır; bu yüzden düz alanlarda çarpımlar birbirini götürür. Kenar dedektörlerinin ortak özelliği budur.",
      notYet: "Henüz değil: iki koşula bak.",
    },
    vertical: {
      tab: "Dikey",
      task: "Dikey çizgide çıktı 0'ın üstüne çıksın, yatay çizgide hiç çıkmasın.",
      hint: "Dikey çizgide bir yerde 0'ın üstünde, yatay çizgide hiçbir yerde 0'ın üstünde değil.",
      vertical: "Dikey çizgi",
      horizontal: "Yatay çizgi",
      verticalOut: "Dikey çizgideki çıktın.",
      horizontalOut: "Yatay çizgideki çıktın.",
      rules: {
        fires: "Dikey çizgide bir yerde 0'ın üstünde",
        silent: "Yatay çizgide hiçbir yerde 0'ın üstünde değil",
      },
      solved:
        "Çözüldü. Çekirdeğinin en az bir sütununun toplamı 0'dan büyük, hiçbir satırının toplamı 0'dan büyük değil. Sonuç bu iki resim için geçerlidir.",
      notYet: "Henüz değil: iki koşula bak.",
    },
  },

  recap: {
    lessons: [
      "Evrişim, küçük bir çekirdeği girdinin üzerinde kaydırır; her çıktı, pencerenin altındaki piksellerin ağırlıklı toplamıdır.",
      "Çıktıda neyin belireceğini ağırlıklar belirler: aynı hesap bulanıklaştırabilir, keskinleştirebilir ya da kenarları bulabilir.",
      "Düz bir alanda çıktı, parlaklık ile ağırlıkların toplamının çarpımıdır; bu yüzden kenar dedektörlerinin ağırlık toplamı sıfırdır.",
      "Her konumda aynı ağırlıklar kullanılır; bu sayede bir örüntü resmin neresinde olursa olsun az sayıda ağırlıkla bulunur.",
      "Çekirdek dolgulu girdiye sığıyorsa çıktı boyutu ⌊(n + 2p − k)/s⌋ + 1'dir: dolgu boyutu artırır, adım kaydırma küçültür.",
      "Katmanlar üst üste eklendikçe alıcı alan genişler.",
      "Evrişimli ağlarda çekirdekler elle yazılmaz, eğitim sırasında örneklerden öğrenilir.",
    ],
    footer:
      "1989'da el yazısı posta kodlarını okuyan ağdan bugünkü fotoğraf tanıma modellerine kadar evrişimli ağların temelinde bu hesap vardır. Gerçek ağlarda çok daha fazla kanal ve çekirdek, katmanların arasında da doğrusal olmayan işlemler bulunur.",
  },

  // The guided tours, one per experiment (components/lab/guide/tours.ts).
  tour: {
    intro:
      "Dokuz ağırlıklı bir pencere küçük bir resmin üzerinde kayar ve yeni bir resim üretir. Pencereyi birer hücre ilerletirsin.",
    stages: {
      slide: {
        picture:
          "Solda T harfinin 9×9'luk resmi ve 3×3'lük pencere, ortada dokuz ağırlık, sağda çıktı var.",
        step: "Her basışta pencere bir hücre kayar ve çıktının bir hücresi hesaplanır.",
        cell: "O hücre dokuz çarpımın toplamı: her ağırlık, altındaki pikselle çarpılır. Toplamın tamamı yukarıda yazıyor.",
        fill: "Kalanını tek seferde doldur. Sonra resimdeki piksellere tıklayıp açıp kapat; çıktı da onlarla değişir.",
      },
      kernels: {
        picture: "Soldaki resmin üzerine çiz; sağdaki çıktı da değişir.",
        preset: "Başka bir çekirdek seç; çıktı yeniden hesaplanır.",
        type: "Ya da çekirdeğe kendi ağırlıklarını yaz. Tur ilk hücreye 2 yazdı.",
        sum: "Ağırlıkların toplamı, düz bir bölgenin çarpıldığı sayıdır. Kenar dedektörlerinin toplamı sıfırdır.",
      },
      shift: {
        shapes: "Resimde bir artı ve üç başka şekil var. Çekirdek artıyı arar.",
        move: "Artıyı bu oklarla taşı. Tur onu bir hücre sağa taşıdı.",
        peak: "En büyük değer de artıyla birlikte bir hücre kaydı, çünkü her konumda aynı ağırlıklar kullanılıyor.",
      },
      size: {
        grid: "Kesikli dolgusuyla girdi ve çıktı. Bir çıktı hücresine tıklayınca onu üreten pencere görünür.",
        stride:
          "Dört kaydırıcı: girdi, çekirdek, dolgu ve adım kaydırma. Tur, adım kaydırmayı artırdı.",
        count:
          "Adım kaydırma artınca çıktı küçülür. Adım tam bölünmezse kenarda kalan hücreler turuncu görünür.",
      },
      depth: {
        stack:
          "Üst üste 3×3'lük katmanlar. En üstten bir hücre seç ve hangi girdilere bağlı olduğuna bak.",
        layers: "Bu kaydırıcıyla katman ekle. Tur hepsini ekledi.",
        field:
          "Katman ekledikçe alıcı alan genişler. Aynı alanı tek bir büyük çekirdekle görmek daha çok ağırlık ister.",
      },
      learn: {
        panels:
          "Hedef resmi gizli bir çekirdek üretti. Ağırlıklar rastgele başlıyor; eğri hatayı gösteriyor.",
        train: "Eğit: gradient descent dokuz ağırlığı adım adım gizli çekirdeğe doğru taşır.",
        loss: "Atılan adımlar ve kayıp. Kayıp çok küçüldüğünde ağırlıklar, gösterilen hassasiyette gizli çekirdekle aynı olur.",
      },
      challenge: {
        pick: "Üç görev var. Buradan birini seç.",
        type: "Çekirdeğe ağırlık yaz; her değişiklik resimler üzerinde denenir. Tur 1 yazdı.",
        solved: "Koşulu sağlayan her çekirdek kabul edilir.",
      },
    },
  },

  // The learning guide (src/labs/learning.ts): idea names, and why each resource is here.
  study: {
    topics: {
      window: "Kayan bir ağırlık penceresi",
      sharing: "Her yerde aynı ağırlıklar",
      size: "Dolgu, adım kaydırma ve çıktı boyutu",
    },
    notes: {
      "ng-edge": "3×3'lük bir kenar çekirdeğinin resim üzerinde adım adım uygulanması.",
      "sq-cnn": "Resim sınıflandıran bir ağda çekirdeklerin yeri.",
      "ng-why-conv": "Parametre paylaşımı ve ağırlık sayısını neden azalttığı.",
      "cs231n-conv": "Katmanın tamamı: paylaşım, alıcı alan, derinlik.",
      "ng-padding": "Dolgu ve lab'ın kullandığı çıktı boyutu formülü.",
      "ng-stride": "Adım kaydırma ve aşağı yuvarlama.",
      "d2l-padding": "Aynı formül, çözümlü örneklerle.",
      "d2l-convolution-book":
        "Kayan pencereyi küçük matrislerle hesapla. Bölüm, lab gibi çekirdeği çevirmeden uygulanan çapraz korelasyonla başlar ve bunu matematikteki evrişimden ayırır.",
    },
  },
};

export default copy;
