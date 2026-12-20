# Türkçe terim sözlüğü

Bu sözlük bir kelime listesi değildir. Her madde bir **kavramı** kaydeder: ne
olduğunu, bu projede hangi adla anıldığını, hangi bağlamda başka bir adın
doğru olduğunu ve neyle karıştırılmaması gerektiğini. Yazmadan önce kavramı
belirle (metnin bağlı olduğu kontrol, grafik ve hesaplama kodu birlikte
okunur), sonra buradan terimini al. Anlatım kuralları
[tr-style.md](tr-style.md) dosyasındadır.

## Bir terim nasıl eklenir

1. Kavramı koddan ve grafikten belirle. Kelime eşleştirmesiyle toplu
   değiştirme yapma: aynı İngilizce kelime iki ayrı kavramı anlatabilir.
2. Türkçe kaynaklara bak. Öncelik sırası: üniversitelerin Türkçe ders notları
   ve açık dersleri; Türkçe ders kitapları ve alan uzmanlarının anlatımları;
   kaynak gösteren terim sözlükleri.
3. Bulduğun karşılığı tanımı, kullanım bağlamı ve cümle içindeki doğallığıyla
   birlikte değerlendir. Bir sözlükte geçmesi onu proje standardı yapmaz.
4. Kaynaklar farklı terim kullanıyorsa seçenekleri ve tercih nedenini yaz.
5. Yalnızca gerçekten incelediğin kaynağı bağla. İnceleyemediğini
   "incelenemedi" diye belirt.
6. Yeni tercih proje sahibinin onayıyla bu dosyaya girer.

## Kaynak kısaltmaları

| Kısaltma | Kaynak | Not |
| --- | --- | --- |
| ÖZSOY-11 | Prof. Dr. Onur Özsoy, *İstatistik 1 Ders Notları, Bölüm 11: Hipotez Testleri*, Ankara Üniversitesi SBF. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=59940) | Boş hipotez, red bölgesi, I./II. tip hata, testin gücü, kritik değer |
| ÖZSOY-8 | Prof. Dr. Onur Özsoy, *İstatistik 1, Bölüm 8: Örnekleme ve Örnekleme Dağılımı*, Ankara Üniversitesi SBF. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=59937) | Örnekleme dağılımı, popülasyon |
| AÇIKGÖZ | Dr. İnci Açıkgöz, *AHE 306 Biyoistatistik Ders Notları, 10. Hafta*, Ankara Üniversitesi. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=43463) | Sıfır hipotezi, alternatif (seçenek) hipotez, tek/iki yönlü hipotez, anlamlılık düzeyi |
| BİYOMETRİ | *ZZT201 Biyometri Dersi, 8. Hafta Ders Notları* (kaynak kitap: Kocabaş, Özkan, Başpınar, *Temel Biyometri*, 2013), Ankara Üniversitesi Ziraat Fakültesi. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=103020) | "ret bölgesi (veya kritik bölge)", testin gücü, örnekleme dağılımı |
| AKT102 | *AKT102 İstatistik, Bölüm 6: Örneklem Dağılımları ve Merkezi Limit Teoremi*, Ankara Üniversitesi. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=106061) | Kitle, örneklem ortalaması, ortalamanın standart hatası |
| ÖD-2.5 | *2.5. Örnekleme Dağılımları*, Ankara Üniversitesi. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=73032) | Örnekleme dağılımı, örneklem büyüklüğü, kitle |
| ÜNİTE-7 | *İstatistiksel Analiz, Ünite 7: Dağılım Ölçüleri*, Ankara Üniversitesi. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=86320) | Standart hata, evren ortalaması |
| D2L-TR | d2l-tr çeviri terimleri. [TERMINOLOGY.md](https://github.com/d2l-ai/d2l-tr/blob/master/TERMINOLOGY.md) | Örneklem, anakütle; istatistik terimi az |
| DLT | Deep Learning Türkiye, *Türkçe yapay zekâ terimleri* (Alpaydın'ın *Yapay Öğrenme* sözlüğü temel alınmış). [Depo](https://github.com/deeplearningturkiye/turkce-yapay-zeka-terimleri) | denence, sıfır denencesi, güç işlevi, anlamlılık, gürültü |

İncelenemeyenler: OMÜ "Hipotez Testleri 2018" notu (bağlantı 404 verdi), TÜBA
terim sözlüğü (sertifika hatası), TÜİK istatistik terimleri sözlüğü
(bulunamadı). "Tek/çift kuyruklu test" kullanımı yalnızca arama sonucu
özetlerinde görüldü; belge açılmadığı için kaynak olarak gösterilmiyor.

---

## İstatistik ve hipotez testi

Bu bölümün maddeleri Hypothesis Testing lab'ında pilot olarak uygulandı ve
proje sahibi tarafından onaylandı.

### Evren

- **Tanım:** Hakkında sonuç çıkarılmak istenen bütün birimlerin kümesi.
  Lab'da σ onun standart sapması, μ onun ortalamasıdır.
- **Tercih:** evren
- **Bağlama bağlı alternatifler:** Yok. Kaynaklarda kitle (AKT102, ÖD-2.5),
  popülasyon (ÖZSOY-8, BİYOMETRİ), anakütle (D2L-TR) de geçer; proje
  tutarlılık için "evren"i seçti.
- **Karıştırılmaması gereken:** örneklem (evrenden çekilen gözlemler); nüfus
  (demografik anlam).
- **Örnek:** "σ: evren standart sapması"
- **Kaynak:** ÜNİTE-7 ("evren ortalaması"). Seçim proje kararıdır.

### Örneklem, gözlem, örneklem büyüklüğü

- **Tanım:** Örneklem, evrenden çekilen n gözlemin kümesidir. Gözlem,
  örneklemdeki tek bir ölçümdür. Örneklem büyüklüğü n, gözlem sayısıdır.
- **Tercih:** örneklem; gözlem; örneklem büyüklüğü (n)
- **Bağlama bağlı alternatifler:** Yok. "Örnek sayısı" kullanma: n'nin kaç
  örneklem olduğu sanılabilir. "Örnek genişliği" (BİYOMETRİ) eski kullanım.
- **Karıştırılmaması gereken:** örneklem büyüklüğü (n) ile örneklem sayısı.
- **Örnek:** "n: örneklem büyüklüğü", "Daha çok gözlem standart hatayı küçültür."
- **Kaynak:** ÖD-2.5, AKT102 ("örneklem büyüklüğü"). "Gözlem" için incelenmiş
  bir kaynak yok; proje kararıdır.

### Örneklem ortalaması (X̄)

- **Tanım:** Örneklemdeki n gözlemin ortalaması. Lab'da test istatistiğidir.
- **Tercih:** örneklem ortalaması
- **Karıştırılmaması gereken:** evren ortalaması μ.
- **Örnek:** "Test istatistiği X̄'tir."
- **Kaynak:** AKT102, ÖD-2.5

### Örnekleme dağılımı

- **Tanım:** Bir istatistiğin (burada X̄'in), aynı büyüklükte örneklemler
  tekrar tekrar çekilseydi alacağı değerlerin dağılımı. Lab'daki iki eğri budur.
- **Tercih:** örnekleme dağılımı
- **Bağlama bağlı alternatifler:** AKT102 "örneklem dağılımı" der; projede
  kullanma, çünkü örneklemdeki verinin dağılımıyla karışır.
- **Karıştırılmaması gereken:** verinin dağılımı; evrenin dağılımı.
- **Örnek:** "Her eğri X̄'in örnekleme dağılımıdır."
- **Kaynak:** ÖZSOY-8, ÖD-2.5, BİYOMETRİ

### Standart hata (SE)

- **Tanım:** Örneklem ortalamasının örnekleme dağılımının standart sapması;
  σ biliniyorsa σ/√n.
- **Tercih:** standart hata. Kısaltma olarak değer kutularında **SE** kalır;
  açıklamada "standart hata, σ/√n" yazılır.
- **Karıştırılmaması gereken:** evren standart sapması σ.
- **Örnek:** "n arttıkça standart hata SE = σ/√n küçülür."
- **Kaynak:** AKT102 ("ortalamanın standart hatası"), ÜNİTE-7. "SH"
  kısaltması için incelenmiş kaynak yok.

### Standart sapma, gürültü

- **Tanım:** Bir dağılımın ortalamaya göre yayılma ölçüsü.
- **Tercih:** Kontrol σ'yı değiştiriyorsa **standart sapma**. Bir görüntüye
  ya da sinyale rastgele bozulma ekleniyorsa **görüntü gürültüsü** /
  **gürültü**.
- **Karıştırılmaması gereken:** Gürültü sözcüğü yasak değildir; yalnızca σ'yı
  anlatmak için kullanılmaz.
- **Örnek:** "Büyük standart sapma" (σ = 3 görevinin başlığı)
- **Kaynak:** Proje kararı. DLT "noise: gürültü".

### Sıfır hipotezi (H₀), alternatif hipotez (H₁)

- **Tanım:** H₀, test edilen iddia (lab'da μ = μ₀). H₁, H₀ reddedilirse
  benimsenen iddia; yönü testin yönünü belirler.
- **Tercih:** sıfır hipotezi (H₀); alternatif hipotez (H₁)
- **Bağlama bağlı alternatifler:** boş hipotez (ÖZSOY-11), kontrol hipotezi
  (BİYOMETRİ), seçenek hipotez (AÇIKGÖZ), sıfır denencesi (DLT). Projede
  kullanma.
- **Örnek:** "Hangi sonuçlarda sıfır hipotezini reddederiz?"
- **Kaynak:** AÇIKGÖZ

### Test kararı: reddedilir / reddedilemez

- **Tanım:** X̄ ret bölgesindeyse H₀ reddedilir; değilse H₀ reddedilemez.
- **Tercih:** "H₀ reddedilir", "H₀ reddedilemez"
- **Yasak:** "H₀ kabul edilir" ve "H₀ doğrudur". Reddedilememek H₀'ın doğru
  olduğunu göstermez. Sadeleştirirken bu anlamı bozma.
- **Örnek:** "X̄ buraya düşerse H₀ reddedilemez."
- **Kaynak:** ÖZSOY-11 ("boş hipotez reddedilmez"). AÇIKGÖZ "kabul edilir"
  der; proje bilimsel anlamı korumak için onu kullanmaz.

### Ret bölgesi, kritik değer

- **Tanım:** Ret bölgesi, H₀'ın reddedilmesine yol açan test istatistiği
  değerleri. Kritik değer bu bölgenin başladığı nokta.
- **Tercih:** ret bölgesi; kritik değer. İlk geçtiği yerde "kritik bölge de
  denir" eklenebilir.
- **Bağlama bağlı alternatifler:** kritik bölge (BİYOMETRİ, Casella & Berger).
  "Red bölgesi" (ÖZSOY-11, AÇIKGÖZ) yazımı kullanma; "reddetme bölgesi"
  kullanma.
- **Karıştırılmaması gereken:** I. tip hata (bir olay) ve α (bir olasılık).
  Ret bölgesi bir değer aralığıdır, hata değildir.
- **Örnek:** "Taralı kuyruk ret bölgesidir: X̄ buraya düşerse H₀ reddedilir."
- **Kaynak:** BİYOMETRİ ("ret bölgesi (veya kritik bölge)"), ÖZSOY-11 ("kritik değer")

### I. tip hata ve anlamlılık düzeyi (α)

- **Tanım:** I. tip hata, H₀ doğruyken onu reddetmektir (bir olay). α, bu
  olayın olasılığıdır; lab'da μ = μ₀ iken X̄'in ret bölgesine düşme
  olasılığı. Veriden önce seçilir.
- **Tercih:** I. tip hata; anlamlılık düzeyi α; "I. tip hata olasılığı"
- **Bağlama bağlı alternatifler:** önemlilik düzeyi, yanılma olasılığı
  (AÇIKGÖZ). Projede kullanma.
- **Yasak:** "yanlış alarm" (İngilizce "false alarm" benzetmesi); "I. tip hata
  oranı" (α'yı olayla karıştırır).
- **Örnek:** "α: anlamlılık düzeyi", "H₀ doğruyken onu reddetmek I. tip
  hatadır; α bu hatanın olasılığıdır."
- **Kaynak:** ÖZSOY-11, AÇIKGÖZ

### II. tip hata ve β

- **Tanım:** II. tip hata, H₀ yanlışken onu reddedememektir. β, gerçek
  ortalama μ₁ iken X̄'in ret bölgesi dışına düşme olasılığıdır.
- **Tercih:** II. tip hata; II. tip hata olasılığı (β)
- **Bağlama bağlı:** μ₁ alternatif yönde değilse (ters yön ya da μ₁ = μ₀) bu
  sayı II. tip hata olasılığı değildir; "H₀'ı reddetmeme olasılığı" de.
  Grafik etiketi bu yüzden "Ret bölgesi dışı".
- **Yasak:** "kaçırılan etki", "kimsenin saymadığı hata" gibi benzetmeler
  kavramın adının yerine geçmez.
- **Örnek:** "Eğriler örtüştükçe II. tip hata olasılığının (β) nasıl
  değiştiğine bak."
- **Kaynak:** ÖZSOY-11, AÇIKGÖZ

### Testin gücü (1 − β)

- **Tanım:** H₀ yanlışken onu reddetme olasılığı; μ₁ alternatif yöndeyse
  1 − β.
- **Tercih:** testin gücü; kısa etiketlerde "Güç"
- **Bağlama bağlı:** μ₁ alternatif yönde değilse "H₀'ı reddetme olasılığı".
- **Karıştırılmaması gereken:** güç fonksiyonu (μ'ye göre değişen eğri;
  Casella & Berger β(θ) ile gösterir).
- **Örnek:** "α sabitken, μ₁ alternatif yöndeyse testin gücü artar."
- **Kaynak:** ÖZSOY-11, BİYOMETRİ

### Tek yönlü / iki yönlü test, kuyruk

- **Tanım:** H₁ μ > μ₀ ya da μ < μ₀ ise test tek yönlüdür ve ret bölgesi tek
  kuyruktadır; H₁ μ ≠ μ₀ ise iki yönlüdür ve α iki kuyruğa bölünür.
- **Tercih:** Metinde "tek yönlü test", "iki yönlü test". Yön düğmelerinde
  H₁'in kendisi ve kuyruğu: "μ > μ₀ (sağ kuyruk)", "μ < μ₀ (sol kuyruk)",
  "μ ≠ μ₀ (iki kuyruk)".
- **Kullanma:** "çift kuyruk", "çift yönlü".
- **Örnek:** "İki yönlü test α'yı iki kuyruğa böler."
- **Kaynak:** AÇIKGÖZ ("tek yönlü / iki yönlü hipotez")

### Gerçek ortalama (μ₁)

- **Tanım:** Lab'da β ve gücün hesaplandığı, varsayılan gerçek evren
  ortalaması. Alternatif hipotezin içinde olmak zorunda değildir.
- **Tercih:** "μ₁ (gerçek ortalama)"; kontrol etiketi "μ₁: gerçek ortalama"
- **Kullanma:** "seçili gerçek ortalama", "alternatif ortalama",
  "alternatifteki ortalama" (aynı kavrama üç ad).
- **Karıştırılmaması gereken:** H₁ (bir iddia), μ₀ (H₀'daki ortalama).
- **Kaynak:** Proje kararı (engine.ts: β, μ₁ ile hesaplanır).

### İki ortalama arasındaki uzaklık

- **Tanım:** |μ₁ − μ₀| / SE, yani iki ortalamanın standart hata cinsinden
  uzaklığı.
- **Tercih:** uzaklık (standart hata cinsinden)
- **Kullanma:** "aralık": güven aralığıyla karışır.
- **Kaynak:** Proje kararı.

---

## Sitenin diğer terimleri

Bu tablo önceki editoryal geçişten (`docs/EDITORIAL.md`) gelir ve hızlı
başvuru içindir. Terimlerin ayrıntıları aşağıdaki lab bölümlerindedir; tablo
ile bir bölüm ayrışırsa o lab için bölüm geçerlidir. "Kayıp" ve "ağırlık"
terimlerinin henüz kendi maddesi yok. Kaynak olarak yalnızca bu tabloyu
gösteren maddelerin (örneğin derlem) Türkçe kaynak incelemesi de henüz
yapılmadı.

| Kavram | Terim | Not |
| --- | --- | --- |
| hash, digest, collision | hash, özet, çakışma | "çarpışma" kullanma (testle korunur) |
| token, tokenizer, BPE | token, tokenizer, BPE | Sayıdan sonra çoğul yok: "5 token" |
| gradient descent, gradient | gradient descent, gradyan | |
| learning rate / step size | adım boyu | Hesaplamanın ayırdığı yerde ikisini ayrı tut |
| loss, weight | kayıp, ağırlık | |
| backpropagation | geri yayılım | |
| neural network, neuron | yapay sinir ağı, nöron | "nöral ağ" kullanma (testle korunur) |
| convolution, kernel | evrişim, çekirdek | |
| hash table, bucket, slot | hash tablosu, kova, yuva | |
| race condition, thread | yarış durumu, iş parçacığı | |
| cache locality | önbellek yerelliği | |
| floating point | kayan nokta | |
| reinforcement learning | pekiştirmeli öğrenme | |
| attention, word embedding | attention, word embedding | |
| corpus, epoch | derlem, epok | "korpus" kullanma (testle korunur) |

---

## probability

### Koşullu olasılık ve tümleyen

- **Tanım:** Koşullu olasılık, bir olay gerçekleştiğinde başka bir olayın
  olasılığıdır. İki çocuk deneyinde dört eşit olasılıklı sonuçtan ipucuna
  uyanları say. Monty Hall deneyinde sunucunun kapıyı hangi kuralla açtığını
  hesaba kat. Doğum günü deneyinde, en az iki kişinin aynı gün doğması
  olayının tümleyeni, bütün doğum günlerinin farklı olmasıdır.
- **Tercih:** koşullu olasılık, tümleyen.
- **Kaynak:** İstanbul Sabahattin Zaim Üniversitesi,
  [Olasılık Teorisi, örnekler 1.9, 1.12 ve 1.13](https://w3.izu.edu.tr/sites/default/files/2026-10/112-olasilikteorisi.pdf).

### Simpson paradoksu

- **Tanım:** Her alt grupta aynı yönde olan karşılaştırmanın, gruplar
  birleştirildiğinde tersine dönebilmesi. Bu deneyde her tedavinin toplam
  başarı oranı, grup oranlarının hasta sayılarıyla ağırlıklandırılmış
  ortalamasıdır.
- **Tercih:** Simpson paradoksu. Toplam ve grup oranlarını ayrı adlandır.
- **Kaynak:** Jale Girmen, Çukurova Üniversitesi,
  [İstatistik Öğretiminde Çarpıcı Görsel Uygulamalar, s. 152–153](https://libratez.cu.edu.tr/tezler/5791.pdf).

### Binom dağılımı, binom katsayısı ve Galton tahtası

- **Tanım:** İdeal tahtada her sırada birbirinden bağımsız ve eşit olasılıklı
  sağ veya sol adım atılır. Sağ adım sayısının dağılımı binom dağılımıdır.
  Bir göze ulaşan sağ-sol dizilerinin sayısı binom katsayısıdır. Fizik
  simülasyonundaki oranlar, gözlerde durduğu gözlenen bilyelerden hesaplanır.
- **Tercih:** binom dağılımı, binom katsayısı, Galton tahtası.
- **Kaynak:** Çukurova Üniversitesi,
  [İstatistik I, Binom Dağılımı](https://abs.cu.edu.tr/Dokumanlar/2016/BY%20211/358475825_istatistik_i.pdf)
  ve Ege Üniversitesi, [Galton Dizileri, §6.1](https://acikerisim.ege.edu.tr/bitstreams/25c44dd4-5804-46a7-94be-e5f1296e56da/download).

### Büyük sayılar yasası ve gözlenen oran

- **Tanım:** Bağımsız ve aynı dağılımlı sağ-sol denemelerinde sağa gidenlerin
  gözlenen oranı, deneme sayısı arttıkça teorik olasılığa yaklaşır. Gözlenen
  oran ile teorik olasılık arasındaki mutlak fark, her denemede azalmak
  zorunda değildir.
- **Tercih:** büyük sayılar yasası, gözlenen oran, teorik olasılık.
- **Bağlama bağlı alternatif:** büyük sayılar kanunu. Bu deneyde kaynakla ve
  başlıkla tutarlı olarak “yasa” kullanılır.
- **Kaynak:** İstanbul Sabahattin Zaim Üniversitesi,
  [Olasılık Teorisi, §7.4](https://w3.izu.edu.tr/sites/default/files/2026-10/112-olasilikteorisi.pdf).

### Bağımsızlık ve simülasyon

- **Tanım:** Bağımsız denemelerde önceki sonuçlar, sonraki sonucun
  olasılığını değiştirmez. Doğum günü modelinde tarihler kişiler arasında
  bağımsız çekilir. Galton tahtasının ideal modelinde sağ-sol adımları
  bağımsızdır. Fizik simülasyonu ise bilyelerin hareketini hesaplar ve
  bilyelerin durduğu gözleri sayar.
- **Tercih:** bağımsızlık, simülasyon. Örnek: “Simülasyondaki oranı
  hesaplanan olasılıkla karşılaştır.”
- **Bağlama bağlı alternatif:** benzetim. Arayüzde “simülasyon” kullanılır.
- **Kaynak:** İstanbul Sabahattin Zaim Üniversitesi,
  [Olasılık Teorisi, §1.8 ve §7.4](https://w3.izu.edu.tr/sites/default/files/2026-10/112-olasilikteorisi.pdf).

---

## gradient-descent

### Gradient descent, gradyan ve adım boyu

- **Tanım:** Momentumsuz gradient descent, konumu −η∇f kadar değiştirir.
  Negatif gradyan, fonksiyonun bulunduğun noktada en hızlı azaldığı yönü
  gösterir. Bu yönde gidilen mesafe η·|∇f| kadardır.
- **Tercih:** gradient descent, gradyan, adım boyu (η). Eğitim kaynaklarında
  η için öğrenme oranı da kullanılır. Deneydeki kontrolde adım boyu yazılır.
- **Kaynak:** Afyon Kocatepe Üniversitesi,
  [Görüntü Sınıflandırma İçin Derin Öğrenme, s. 18–19](https://acikerisim.aku.edu.tr/server/api/core/bitstreams/e975eb1d-13e9-45f8-a16c-23fb196f63e2/content).

---

## reinforcement-learning

### Pekiştirmeli öğrenme, ödül ve Q-değeri

- **Tanım:** Ajan bir hamle seçer, yeni duruma geçer ve o hamlenin ödülünü
  alır. Q tablosu, her durum ve hamle çifti için indirgenmiş getiriye
  ilişkin bir tahmin tutar. Bu deneyde politika, her karede en yüksek
  Q-değerine sahip hamleyi seçer.
- **Tercih:** pekiştirmeli öğrenme, hamle, ödül, Q-değeri ve politika.
  Hareketin gerçekleşmediği duvar denemeleri de birer hamledir. Ödül tek
  hamlede alınır, getiri ise birden çok ödülü hesaba katar.
- **Kaynak:** İstanbul Teknik Üniversitesi,
  [Pekiştirmeli Öğrenme ders notu, s. 9–10](https://web.itu.edu.tr/ayhant/dersler/ysa/dn/ysa_ders12.pdf),
  politika için “yaklaşım”, hamle için “davranış” kullanır.
  [Çukurova Üniversitesi, Pekiştirmeli Öğrenme ders planı](https://eobs.cu.edu.tr/Ders/GenelBilgi/694126)
  “politika” ve “Q-learning” terimlerini kullanır.

- **Ajan ve hamle:** İTÜ notunda aracı ve davranış, Özyeğin Üniversitesi
  konferans bildirisinde robot ve aksiyon kullanılır. Bu deneyde karar
  veren öğe ajan, seçtiği yön hamledir. Hamle, duvara yöneldiğinde konum
  değişmese de sayılır.
- **Tur:** Başlangıç karesinden kapıya ya da hamle sınırına kadar süren
  hamle dizisi. Eğitim birden çok turdan oluşur. Tur, deneydeki mevcut
  sayaç adıdır.
- **İndirim katsayısı (γ), keşif oranı (ε):** γ, ilerideki ödüllerin
  ağırlığını belirleyen çarpandır. ε, rastgele hamle seçme olasılığıdır.
  [5. Türkiye Robotbilim Konferansı Bildirileri, s. 86](https://tork2019.ozyegin.edu.tr/sites/default/files/tork2019_r1.pdf)
  γ için “indirim oranı” der ve keşif ile deneyimden yararlanmayı ayırır.
  Deneyde γ için katsayı denir çünkü sonraki değeri doğrudan çarpar.

---

## floating-point

### Kayan nokta, işaret, üs ve kesir

- **Tanım:** Kayan noktalı gösterim, değeri işaret, üs ve kesir alanlarıyla
  kodlar. Üs, normal değerlerde ikinin hangi kuvvetiyle ölçeklendiğini
  belirler. Kesir alanı, anlamlı kısmın ikili noktanın sağındaki bitlerini
  tutar. Alt normal sayılarda baştaki örtük bit sıfırdır.
- **Tercih:** kayan nokta, işaret biti, üs alanı, kesir alanı. float32,
  float64 ve bfloat16 biçim adlarıdır.
- **Kaynak:** Hacettepe Üniversitesi, BİL220,
  [Ara Sınav 1 çözümleri, soru 2](https://web.cs.hacettepe.edu.tr/~bil220/mt1sol.pdf).
  Aynı işaret, üs ve kesir ayrımını 8 bitlik bir örnekte kullanır.

### Temsil, yuvarlama ve komşu değer

- **Tanım:** Girilen sayı biçimde tam olarak temsil edilemiyorsa en yakın
  temsil edilebilir değer kullanılır. Tam ortada düşük anlamlı biti 0 olan
  komşu seçilir. Sayı doğrusu, deneydeki küçük biçimin sonlu pozitif
  değerlerini ve sıfırı gösterir.
- **Tercih:** temsil edilebilir değer, yuvarlama, komşu değer. Sayı
  basamakları yerelleştirilir. JavaScript çıktısı olduğu belirtilen
  örnekler, konsolda göründükleri biçimde yazılır.
- **Kaynak:** Deneydeki IEEE 754 yuvarlama uygulaması ve BİL220, soru 2.

### Alt normal sayı ve duyarlık

- **Tanım:** Üs alanı sıfır ve kesir alanı sıfırdan farklıysa değer alt
  normaldir. Bu değerler sıfır ile mutlak değerce en küçük normal sayı
  arasını doldurur. Duyarlık, anlamlı basamakların sayısıyla ilgilidir.
- **Tercih:** alt normal sayı, duyarlık. Grafiklerde iki komşu değer
  arasındaki uzaklık, biçimin değer aralığından ayrı bir büyüklüktür.
- **Alternatifler:** BİL220 notu “normalize olmayan” der. İngilizce
  subnormal ve denormal aynı sınıfı anlatır. Gündelik dilde hassasiyet
  denebilir, bu lab'da duyarlık kullanılır.
- **Kaynak:** [IBM Türkçe sayı türleri başvurusu](https://www.ibm.com/docs/tr/db2/11.5.x?topic=list-numbers)
  kayan nokta için “duyarlık”, ondalık kayan nokta için “alt normal”
  terimlerini kullanır. [Hacettepe Üniversitesi BİL220, soru 2](https://web.cs.hacettepe.edu.tr/~bil220/mt1sol.pdf)
  ikili alanların sıfır olup olmamasına göre aynı sınıfı gösterir.

---

## hash-tables

### Kova, yuva, çakışma ve doğrusal yoklama

- **Tanım:** Hash tablosu anahtardan bir başlangıç konumu hesaplar. Aynı
  konuma birden fazla anahtar eşlendiğinde çakışma olur. Zincirlemede
  kova bir anahtar listesi tutar. Açık adreslemede yuva tek bir anahtar
  alır. Bu deneyin doğrusal yoklaması sıradaki yuvaya geçer ve dizinin
  sonunda başa döner.
- **Tercih:** hash tablosu, kova, yuva, çakışma, zincirleme, açık adresleme,
  doğrusal yoklama.
- **Kaynak:** Çukurova Üniversitesi,
  [Veri Yapıları ders içeriği, 11. hafta](https://ebs.cu.edu.tr/Ders/GenelBilgi/691538).
  Kova, yuva ve yoklama sözcükleri deneydeki mevcut kullanımdır.

### Doluluk oranı ve amortize maliyet

- **Tanım:** Doluluk oranı α, anahtar sayısının kapasiteye oranıdır.
  Zincirlemede bir kova birden çok anahtar alabildiği için oran 1'i aşabilir.
  Amortize maliyet, bir ekleme dizisinin toplam işini ekleme sayısına böler.
- **Tercih:** doluluk oranı, amortize maliyet. Ekleme başına ortalama iş
  grafiği, kapasite artışında taşınan anahtarları da içerir.
- **Kaynak:** İstanbul Medipol Üniversitesi,
  [Algoritma Analizi, 13. hafta](https://sens.medipol.edu.tr/tr/subjects/IND3233890).
  Ders planı amortize analiz ile dinamik tabloları birlikte işler.

---

## search-trees

Kısaltmalar: **GAZİ-AĞAÇ** M. Ali Akcayol, Gazi Üniversitesi, *Dengelenmiş Ağaçlar*
([Ders sunumu](https://bigdata.gazi.edu.tr/akcayol/files/DSL7BTrees.pdf)).

### İkili arama ağacı, düğüm, kök

- **Tanım:** Her düğümünde bir sayı bulunan, düğümün solundaki sayıların ondan
  küçük, sağındakilerin ondan büyük olduğu ağaç. En üstteki düğüm köktür.
- **Tercih:** ikili arama ağacı; kısaca arama ağacı. Düğüm, kök. "Anahtar" yerine
  lab boyunca "sayı" denir; sonuç bölümü hash tablolarıyla bağ kurarken
  "anahtar" der.
- **Kaynak:** Ankara Üniversitesi ders metinleri düğüm ve kök der (bkz.
  backpropagation, hesaplama çizgesi); "ikili arama ağacı" için proje kararı.

### Yükseklik

- **Tanım:** Kökten aşağı en uzun yoldaki düğüm sayısı. Bir aramanın yapabileceği
  en çok karşılaştırmaya eşittir.
- **Tercih:** yükseklik. "Derinlik" kullanılmaz.
- **Karıştırılmaması gereken:** Bazı kaynaklar düğümleri değil bağları sayar;
  onlarda aynı ağacın yüksekliği bir eksiktir.
- **Kaynak:** GAZİ-AĞAÇ ("yükseklik farkı en fazla bir olabilir").

### Döndürme, dengeli ağaç, AVL ağacı

- **Tanım:** Döndürme, bir düğümü üstündekinin yerine çıkaran ve soldan sağa
  sırayı bozmayan değişikliktir. AVL ağacı, her düğümün iki yanındaki yükseklik
  farkını döndürmelerle en çok 1'de tutar.
- **Tercih:** döndürme ("rotasyon" değil); dengeli ağaç; AVL ağacı. Dengesi
  korunmayan ağaca "düz ağaç" denir. Çift döndürme iki döndürme sayılır.
- **Kaynak:** GAZİ-AĞAÇ ("Sağa Döndürme", "Çift Döndürme", "Dengelenmiş Ağaçlar").

---

## sorting

### Seçmeli sıralama, eklemeli sıralama ve terslik

- **Tanım:** Seçmeli sıralama her turda sıralanmamış bölümün en küçük
  elemanını seçer. Eklemeli sıralama sıradaki elemanı sıralı bölümdeki
  yerine ekler. Başta daha büyük olan eleman daha küçük olandan önceyse
  bu ikili bir tersliktir. Eşit değerler terslik oluşturmaz.
- **Tercih:** seçmeli sıralama, eklemeli sıralama, terslik. Bu deneyde bir
  yer değiştirme bir taşıma sayılır. Eklemeli sıralamada sağa kaydırma
  bir taşıma, eldeki değer başka yere yazılırsa son yazma da bir taşıma
  sayılır. Sayaç doğrudan bellek yazma sayısını ölçmez.
- **Kaynak:** İstanbul Okan Üniversitesi,
  [Veri Yapıları ve Algoritmalar, 11. hafta](https://ois.okan.edu.tr/bilgipaketi/eobsakts/ders/ders_id/1917/program_kodu/0202002/s/3/st/M/ln/tr/print/1/pdf/1).
  Çukurova Üniversitesi [Veri Yapıları ders içeriği](https://eobs.cu.edu.tr/Ders/GenelBilgi/624729)
  “araya eklemeli sıralama” der. Sayaç ve terslik tanımları deneyin
  sıralama motorunda belirtilir.

---

## graph-search

### Çizge, genişlik öncelikli arama ve yol maliyeti

- **Tanım:** Izgaradaki her geçilebilir hücre çizgenin bir düğümüdür.
  Genişlik öncelikli arama (BFS) en az adımlı yolu bulur. Dijkstra,
  negatif olmayan geçiş maliyetlerinde en düşük maliyetli yolu bulur.
  Burada başlangıç hücresi ödenmez. Girilen hücrelerin maliyetleri
  toplamı yol maliyetidir.
- **Tercih:** çizgede arama, genişlik öncelikli arama (BFS), yol uzunluğu,
  yol maliyeti. Izgarada düğüm yerine hücre denir. İşlenen hücre, sıradan
  alınmış hücredir. Sırada bekleyen hücre grafikte halkayla gösterilir.
- **Kaynak:** Savaş Öztürk, Marmara Üniversitesi,
  [Uzman Sistem Tabanlı Müzayede ile Çoklu Robot Görev Paylaşımı, s. 58–60](https://katalog.marmara.edu.tr/veriler/yordambt/cokluortam/3D/60F9D9CF-170F-0445-A56D-84D1D45B42C5.pdf).

- **Sırada bekleyen hücre:** Aramaya eklenen ve henüz işlenmemiş hücre.
  BFS bunları ilk giren ilk çıkar kuyruğunda, Dijkstra ve A* ise öncelik
  kuyruğunda tutar. [Sakarya Üniversitesi tezi, bölüm 4.2.2](https://acikerisim.sakarya.edu.tr/bitstream/20.500.12619/80982/1/T04049.pdf)
  A* için “açık liste” terimini kullanır.

### A* ve Manhattan uzaklığı

- **Tanım:** A*, birikmiş maliyete hedefe kalan maliyetin tahminini ekler.
  Bu deneyde tahmin, yatay ve düşey adım farklarının mutlak değerlerinin
  toplamıdır. Her geçiş en az 1 birim olduğu için tahmin kalan maliyeti
  aşmaz.
- **Tercih:** A*, Manhattan uzaklığı, kalan maliyet tahmini.
- **Kaynak:** Sakarya Üniversitesi,
  [Manhattan uzaklığı, bölüm 4.2.2.3](https://acikerisim.sakarya.edu.tr/bitstream/20.500.12619/80982/1/T04049.pdf).

---

## cryptographic-hashing

### Kriptografik hash, özet ve çakışma

- **Tanım:** SHA-256 bir bayt dizisinden 256 bitlik özet hesaplar. Bu lab
  özeti 64 on altılık basamakla gösterir. Farklı girdilerin bütün özetleri
  eşleşirse çakışma olur. Ortak ön ek yalnızca baştan itibaren eşleşen
  basamakları sayar.
- **Tercih:** kriptografik hash fonksiyonu, özet, çakışma, ortak ön ek.
  Hash, fonksiyonun adında, özet ise çıktıyı adlandırmak için kullanılır.
  Eşit özet uzunluğu çakışma ölçütü değildir.
- **Kaynak:** Atatürk Üniversitesi,
  [Lojistik Bilgi Sistemleri, 11. hafta ders notu](https://adm.atauni.edu.tr/pluginfile.php/4606/mod_resource/content/1/Lojistik%20Bilgi%20Sistemleri%2011.%20Hafta%20Ders%20Notu.pdf).
  Atılım Üniversitesi [Kriptografik Algoritmalar ders planı, 5. hafta](https://www.atilim.edu.tr/tr/ects/site-courses/222/10621/detail)
  “kriptografik özet fonksiyonları” ve “çakışma direnci” terimlerini kullanır.

### Çığ etkisi

- **Tanım:** Girdideki küçük bir değişiklik, özetin birçok bitini
  değiştirebilir. Tek bir karşılaştırmada tam 128 bit değişmesi gerekmez.
  Ekrandaki sayaç iki gerçek özette farklı olan bitleri sayar.
- **Tercih:** çığ etkisi, değişen bit sayısı. Bir on altılık basamak
  dört biti gösterdiği için değişen basamak ve bit sayıları ayrıdır.
- **Kaynak:** Bu lab'da gösterilen davranış, Web Crypto ile hesaplanan
  özetler üzerinden ölçülür. [Marmara Üniversitesi, Şekil 8](https://katalog.marmara.edu.tr/veriler/yordambt/cokluortam/3E/18D7BE0D-34CF-034D-83E4-0D3F9FE97E6D.pdf)
  tek boşluk farkı olan iki mesajla aynı kavramı gösterir. [NIST FIPS 180-4](https://csrc.nist.gov/pubs/fips/180-4/upd1/final)
  SHA-256 hesabını tanımlar.

---

## cache-locality

### Önbellek bloğu, isabet ve ıska

- **Tanım:** Önbellek bloğu, birlikte getirilen komşu adresler grubudur.
  Modelde bir blok 64 bayt ve sekiz sayı içerir. Aranan adresin bloğu
  önbellekteyse isabet olur. Blok önbellekte yoksa ıska olur ve blok
  bellekten getirilir. Kapasite doluysa en uzun süredir kullanılmayan
  blok çıkarılır.
- **Tercih:** önbellek, önbellek bloğu, isabet, ıska. Bazı kaynaklar
  “önbellek satırı” der. Bu deneyde satır, matris satırını gösterir.
- **Kaynak:** Davut Akçiçek, Çanakkale Onsekiz Mart Üniversitesi,
  *Ölü Bloklara Dayalı Veri Önbelleği Güvenirliğinin Arttırılması*,
  YÖK tez no. 177847, s. 12–13. Önbellek bloğu, isabet ve ıska
  kullanımlarını içerir.

### Uzamsal ve zamansal yerellik

- **Tanım:** Uzamsal yerellikte birbirine yakın adreslere erişilir.
  Zamansal yerellikte kısa süre önce kullanılan adrese tekrar erişilir.
  Satır boyunca ardışık okuma, aynı bloktaki komşu sayıları kullanır.
- **Tercih:** uzamsal yerellik, zamansal yerellik. Okuma başına ıska,
  modelin hesapladığı orandır. Okuma başına süre cihazda ölçülür.
- **Kaynak:** İstinye Üniversitesi [Bilgisayar Mimarisi ders içeriği](https://ois.istinye.edu.tr/bilgipaketi/eobsakts/ders/ders_id/8064/program_kodu/0402001/s/6/st/M/ln/tr/print/1/)
  “uzamsal yerellik” terimini kullanır. Hacettepe Üniversitesi BİL220
  [final çözümleri, soru 4](https://web.cs.hacettepe.edu.tr/~bil220/finalsol.pdf)
  aynı kavramı bir önbellek örneğinde “Uzlamsal (spatial)” olarak yazar.
  İnönü Üniversitesi [Bilgisayar Sistemlerine Giriş](https://akademi.inonu.edu.tr/mucahit/menu/65/bilgisayar-sistemlerine-giris)
  “önbellek yerelliği” terimini kullanır.

### Erişim adımı ve yineleme

- **Tanım:** Erişim adımı (stride), ardışık iki okuma arasındaki eleman
  uzaklığıdır. Matris çarpımı modelinde bir yineleme, en içteki döngünün
  gövdesinin bir kez çalışmasıdır. Model, her yinelemede üç okuma yapar.
- **Tercih:** erişim adımı (kontrollerde “adım”), iç döngü yinelemesi.
- **Kaynak:** Deneydeki erişim dizileri ve matris çarpımı modeli.
  Ankara Üniversitesi [Döngüler ders notu](https://oys.ankara.edu.tr/pluginfile.php/426200/mod_resource/content/2/7.%20B%C3%96L%C3%9CM.pdf)
  döngüler için “yineleme” terimini kullanır.

---

## race-condition

### Yarış durumu, iş parçacığı ve kayıp güncelleme

- **Tanım:** Bir yarış durumunda sonuç, paylaşılan veriye erişen
  işlemlerin sırasına bağlıdır. Burada iki iş parçacığı aynı sayaç
  değerini yazarak bir artırmayı kaybettirebilir. Yazmaç, iş
  parçacığının geçici okuma ve hesaplama değerini tutar.
- **Tercih:** yarış durumu, iş parçacığı, yazmaç, kayıp güncelleme.
  Lab'daki sayaç örneğinde kayıp güncelleme, tamamlandığı hâlde
  son sayaç değerine yansımayan artırmadır.
- **Kaynak:** İTÜ,
  [İşletim Sistemleri, Prosesler Arası Haberleşme, s. 122–123](https://web.itu.edu.tr/bkurt/Courses/os/lecture4_6spp.pdf).
  [İnönü Üniversitesi, Bilgisayar Sistemlerine Giriş](https://akademi.inonu.edu.tr/mucahit/menu/65/bilgisayar-sistemlerine-giris)
  “iş parçacığı” terimini kullanır. [Başkent Üniversitesi, Veri Tipleri, §1.10](https://mail.baskent.edu.tr/~tkaracay/etudio/ders/prg/c/dataTypes.pdf)
  register için “yazmaç” der.

### Kritik bölge, kilit ve atomik adım

- **Tanım:** Kritik bölge, paylaşılan veri üzerindeki işlemleri içeren
  kod bölümüdür. Aynı kilidi kullanan iş parçacıklarından biri kritik
  bölgedeyken diğeri bekler. Atomik adım tek işlem olarak tamamlanır.
  Bakiye deneyinde kontrol ve çekme ayrı ayrı atomik olsa da iki adım
  arasındaki erişimi önlemek için ikisi aynı kilitle korunur.
- **Tercih:** kritik bölge, kilit, atomik adım, atomik ekleme.
- **Kaynak:** İTÜ,
  [İşletim Sistemleri, Karşılıklı Dışlama, s. 118–119](https://web.itu.edu.tr/bkurt/Courses/os/lecture4_6spp.pdf).
  Atomik eklemenin sınırı deneyin işlem modelinde gösterilir.

---

## pca

Kaynaklar (bu bölümde kısaltmalarıyla anılır):

| Kısaltma | Kaynak | Not |
| --- | --- | --- |
| MAT114 | Prof. Dr. F. Nejat Ekmekci, Prof. Dr. Yusuf Yaylı, Doç. Dr. İsmail Gök, *MAT114 Lineer Cebir, Hafta 13: Özdeğerler ve Özvektörler*, Ankara Üniversitesi, 2017-2018. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=62128) | "özdeğer (karakteristik değer)", "özvektör"; "karakteristik vektör bir lineer dönüşüm altında doğrultusu değişmeyen vektör demektir" |
| SIRMATEL | Dr. Öğr. Üyesi Işık İlber Sırmatel, *Özdeğerler ve Özvektörler* ders notu, Trakya Üniversitesi Elektrik-Elektronik Müh. [PDF](https://sirmatel.github.io/assets/files/linear_algebra/ozdegerler-ve-ozvektorler.pdf) | "A gerçel olsa da özdeğerleri ve özvektörleri karmaşık olabilir", köşegenleştirme |
| VİKİ-KOV | Vikipedi, *Kovaryans matrisi*. [Sayfa](https://tr.wikipedia.org/wiki/Kovaryans_matrisi) | "kovaryans matrisi (veya varyans-kovaryans matrisi)", "temel bileşenler analizi" |
| DLT | Yukarıdaki tabloda. | projection: izdüşüm; eigenvector: özyöney; variance: değişinti; covariance: eşdeğişinti |

İncelenemeyenler: Ankara Üniversitesi açık ders "Temel Bileşenler Analizi"
notu (resource id=51326; PDF açıldı ama metni okunamadı, yazı tipi
gömülü), OMÜ AVYS çok değişkenli istatistik notları (alan adı çözülemedi),
Vikipedi "Temel bileşenler analizi" ve "Özdeğer ve özvektör" sayfaları (404).

### Temel bileşenler analizi (PCA)

- **Tanım:** Verinin kovaryans matrisinin özvektörlerini özdeğere göre büyükten
  küçüğe sıralayıp veriyi bu yönler boyunca yeniden yazan yöntem.
- **Tercih:** temel bileşenler analizi; metinde kısaltma olarak **PCA**.
  İlk geçtiği yerde "temel bileşenler analizi (PCA)".
- **Bağlama bağlı alternatifler:** "temel bileşen analizi" de yaygındır;
  istatistik kaynakları çoğul biçimi kullanır (VİKİ-KOV). "TBA" kısaltmasını
  kullanma: ML okurunun aradığı ad PCA'dır.
- **Karıştırılmaması gereken:** temel bileşen (tek bir yön/eksen) ile analizin kendisi.
- **Örnek:** "Bulut ve birinci temel bileşen."
- **Kaynak:** VİKİ-KOV. Ankara Üniversitesi notunun metni okunamadığı için
  kaynak gösterilmiyor.

### Özvektör, özdeğer

- **Tanım:** Au = λu eşitliğini sağlayan sıfırdan farklı u bir özvektördür:
  matris u'yu yalnızca λ sayısıyla çarpar. λ > 1 ise uzatır, 0 < λ < 1 ise
  kısaltır, λ < 0 ise yönünü ters çevirir; λ = 0 ise u'yu sıfır vektörüne
  götürür. λ özdeğerdir. Sezgisel tanımda "uzatır" yazma; "bir sayıyla
  çarpar" ya da "doğrultusunu değiştirmez" de.
- **Tercih:** özvektör; özdeğer. Sezgisel tanımda "doğrultusu değişmeyen vektör".
- **Bağlama bağlı alternatifler:** karakteristik vektör/değer (MAT114, eşdeğer
  ad); özyöney (DLT). Projede kullanma.
- **Karıştırılmaması gereken:** yön ile doğrultu: λ negatifse u'nun yönü
  döner ama doğrultusu aynı kalır; bu yüzden tanımda "doğrultu" kullan.
  Lab'daki açı göstergesi de iki doğrultu arasındaki dar açıyı (0° ile 90°)
  ölçer (engine.ts `between3`). Simetrik bir matrisin birbirine dik
  özvektörleri her zaman seçilebilir; tekrarlı özdeğerde her özvektör çifti
  dik olmak zorunda değildir.
- **Örnek:** "Bu yön bir özvektördür, 1,62 de onun özdeğeridir."
- **Kaynak:** MAT114, SIRMATEL

### İzdüşüm

- **Tanım:** Bir noktanın bir doğruya dik olarak düşürülmesiyle doğru üzerinde
  elde edilen nokta. Lab'daki "gölge".
- **Tercih:** izdüşüm (dik izdüşüm). Lab "gölge" benzetmesini başlıkta
  kullanır; metinde ilk geçtiği yerde "izdüşüm, noktanın doğru üzerindeki
  gölgesidir" diye bağlanır, sonra "izdüşüm" kullanılır.
- **Karıştırılmaması gereken:** "çizgi" (gündelik); geometrik nesne **doğru**dur.
- **Kaynak:** DLT ("projection: izdüşüm")

### Kovaryans matrisi, varyans

- **Tanım:** Değişkenlerin varyanslarını köşegende, kovaryanslarını köşegen
  dışında tutan simetrik matris.
- **Tercih:** kovaryans matrisi; varyans; kısaltmalar Var(·), Kov.
- **Bağlama bağlı alternatifler:** varyans-kovaryans matrisi (VİKİ-KOV, istatistik
  derslerinde yaygın). değişinti / eşdeğişinti (DLT, D2L-TR): projede kullanma,
  istatistik derslerinde yerleşik değil.
- **Örnek:** "İzdüşümlerin varyansı", "Korunan varyans"
- **Kaynak:** VİKİ-KOV

### Kayma matrisi (shear)

- **Tanım:** Bir ekseni sabit tutup diğer koordinatları ona orantılı kaydıran
  dönüşümün matrisi. Lab'daki "Kayma" hazır ayarı x yönündeki kaymayı z
  boyunca 1,5 kat ölçeklemeyle birleştirir (engine.ts `shear`).
- **Tercih:** kayma (düğmede "Kayma"; metinde ilk geçtiği yerde "kayma
  (shear) matrisi", sonra "kayma matrisi")
- **Bağlama bağlı alternatifler:** kesme dönüşümü. İkisi için de okunabilen
  bir Türkçe ders kaynağı bulunamadı.
- **Karıştırılmaması gereken:** öteleme (translation).
- **Kaynak:** İncelenen kaynak yok. Proje sahibinin kararı (2026-12-15).

---

## generalization

Bu bölümdeki terimler için okunabilen Türkçe ders notu bulunamadı: İTÜ
"Veri Madenciliği" slaytları (web.itu.edu.tr/~sgunduz, d4.pdf) ve Ankara
Üniversitesi açık ders Python ile makine öğrenmesi sunumu (resource
id=174038) indirildi ama metinleri çıkarılamadı. Aşağıdaki seçimler DLT ve
D2L-TR sözlüklerine (bkz. ilk tablo) ve sitenin önceki kullanımına dayanır.

### Genelleme

- **Tanım:** Modelin eğitimde görmediği örneklerde de doğru tahmin yapması.
- **Tercih:** genelleme
- **Karıştırılmaması gereken:** ezberleme (eğitim örneklerine tam uyum).
- **Örnek:** "Tanıdık örnekleri ezberlemeyi yeni örneklere genellemeden ayırt et."
- **Kaynak:** DLT ("generalization: genelleme")

### Eğitim, doğrulama ve test kümesi

- **Tanım:** Eğitim kümesi modelin parametrelerini belirler (k-NN'de
  ezberlenen noktalar). Doğrulama kümesi model seçiminde (k) kullanılır.
  Test kümesi yalnızca son değerlendirmede, bir kez kullanılır.
- **Tercih:** eğitim kümesi; doğrulama kümesi; test kümesi. Gösterge
  etiketlerinde "Eğitim doğruluğu", "Doğrulama doğruluğu", "Son test doğruluğu".
- **Bağlama bağlı alternatifler:** geçerleme kümesi (D2L-TR), doğrulama seti
  (DLT), sınama kümesi (DLT "test: sınama"). Projede "doğrulama" ve "test"
  kullanılır; "set" yerine "küme".
- **Karıştırılmaması gereken:** doğrulama (validation) ile doğruluk (accuracy).
- **Kaynak:** DLT, D2L-TR

### Doğruluk (accuracy)

- **Tanım:** Doğru sınıflandırılan örneklerin oranı (engine.ts `accuracy`).
- **Tercih:** doğruluk. "Skor" kullanma; ölçülen nicelik doğruluktur.
- **Kaynak:** Proje kararı.

### k-en yakın komşu (k-NN)

- **Tanım:** Bir noktayı, ona en yakın k eğitim noktasının çoğunluk oyuyla
  sınıflandıran yöntem.
- **Tercih:** k-en yakın komşu (k-NN); "oy veren komşu sayısı (k)".
- **Kaynak:** İstanbul Üniversitesi doktora tezi
  ([PDF](https://nek.istanbul.edu.tr/ekos/TEZ/61102.pdf), §2.6.2, s. 24–25):
  "k-en yakın komşu" ve çoğunluk oylaması. Tezi Codex-TR okudu; Claude-TR'nin
  indirdiği kopyadan metin çıkarılamadı.

### Karar sınırı, karar bölgesi

- **Tanım:** Sınıflandırıcının tahmininin bir sınıftan diğerine geçtiği
  sınır; bölgeler bu sınırın ayırdığı alanlardır.
- **Tercih:** karar sınırı; karar bölgesi
- **Kaynak:** Proje kararı.

### Etiket gürültüsü

- **Tanım:** Etiketlerin seçilen olasılıkla ters çevrilmesi (engine.ts
  `dataset`, `noise`).
- **Tercih:** etiket gürültüsü; kontrol etiketi "Etiketin ters çevrilme olasılığı".
- **Karıştırılmaması gereken:** standart sapma (bkz. "Standart sapma, gürültü").
- **Kaynak:** DLT ("noise: gürültü")

### Aşırı uyum, yetersiz uyum

- **Tanım:** Modelin eğitim verisindeki gürültüye de uyması; modelin verideki
  düzeni yakalayamayacak kadar kaba kalması.
- **Tercih:** aşırı uyum; yetersiz uyum
- **Bağlama bağlı alternatifler:** aşırı öğrenme, ezberleme. Lab "ezber"
  benzetmesini kullanır, terim olarak "aşırı uyum" der.
- **Kaynak:** KÜRE Ansiklopedi, "K-En Yakın Komşu Algoritması"
  ([Sayfa](https://kureansiklopedi.com/detay/k-en-yakin-komsu-algoritmasi-c20eb)):
  "aşırı uyum (overfitting)". "Yetersiz uyum" için incelenen kaynak yok.

### Çapraz doğrulama

- **Tanım:** Veriyi eşit parçalara bölüp her parçayı sırayla ayırarak modeli
  ötekilerle eğitmek ve ayrılan parçada denemek (engine.ts `crossValidate`).
- **Tercih:** çapraz doğrulama; "5 katlı çapraz doğrulama". Parçaların her
  birine arayüzde "parça" denir; "kat" yalnızca yöntemin adında geçer.
- **Kaynak:** KÜRE Ansiklopedi, aynı madde ("çapraz doğrulama"). "k katlı"
  kullanımı yalnızca arama sonucu özetlerinde görüldü.

### Kapasite

- **Tanım:** Modelin uyabileceği fonksiyonların esnekliği.
- **Tercih:** kapasite
- **Bağlama bağlı alternatifler:** sığım (DLT). Projede kullanma; ML
  derslerinde "kapasite" daha anlaşılırdır.
- **Kaynak:** DLT ("capacity: sığım"). Proje sahibinin kararı (2026-12-15).

---

## backpropagation

Kaynak: D2L-TR bölüm metinleri (okundu): *İleri Yayma, Geri Yayma ve
Hesaplamalı Çizge* ([backprop.md](https://github.com/d2l-ai/d2l-tr/blob/master/chapter_multilayer-perceptrons/backprop.md)),
*Sayısal Kararlılık ve İlkleme* ([numerical-stability-and-init.md](https://github.com/d2l-ai/d2l-tr/blob/master/chapter_multilayer-perceptrons/numerical-stability-and-init.md)),
*Çok Katmanlı Algılayıcılar* ([mlp.md](https://github.com/d2l-ai/d2l-tr/blob/master/chapter_multilayer-perceptrons/mlp.md)).
Aşağıda "D2L-TR-BÖLÜM" diye anılır.

### Geri yayılım, ileri ve geri geçiş

- **Tanım:** Geri yayılım, kaybın her parametreye göre gradyanını zincir
  kuralıyla, kayıptan girdiye doğru hesaplayan yöntem. İleri geçiş ağın bir
  kez çalıştırılıp ara değerlerin hesaplanması; geri geçiş, gradyanların bir
  kez geriye doğru hesaplanması.
- **Tercih:** geri yayılım; ileri geçiş; geri geçiş. Sayılırken "1 ileri ve 1
  geri geçiş", "${n} ileri geçiş".
- **Bağlama bağlı alternatifler:** geri yayma, ileri yayma (D2L-TR-BÖLÜM);
  geri yayılım (DLT). "Geçiş", tek bir çalıştırmayı (pass) yöntemin adından
  (propagation) ayırmak için kullanılır.
- **Kaynak:** DLT, D2L-TR-BÖLÜM. Proje sahibinin kararı (2026-12-15).

### Hesaplama çizgesi, düğüm

- **Tanım:** Bir ifadenin işlemlerini düğüm, veri akışını kenar olarak
  gösteren çizge.
- **Tercih:** hesaplama çizgesi; düğüm. Graph Search lab'ıyla ortak karar:
  çizge, düğüm, kenar.
- **Kullanma:** "grafik" (bir veri grafiği, chart demektir); "graf" yerine "çizge".
- **Kaynak:** D2L-TR-BÖLÜM ("hesaplamalı çizge"); Codex-TR'nin okuduğu
  Ankara Üniversitesi ders metni (Bölüm 10, çizge/düğüm/kenar).

### Zincir kuralı, yerel türev

- **Tercih:** zincir kuralı; yerel türev (bir düğümün çıktısının girdisine göre türevi).
- **Kaynak:** D2L-TR-BÖLÜM ("zincir kuralına göre")

### Kaybolan ve patlayan gradyan

- **Tercih:** kaybolan gradyan; patlayan gradyan. Fiil olarak "gradyan
  kaybolur / söner", "gradyan patlar".
- **Kaynak:** D2L-TR-BÖLÜM ("Kaybolan Gradyanlar", "patlayan gradyan problemi")

### Aktivasyon fonksiyonu

- **Tercih:** aktivasyon fonksiyonu. Fonksiyon adları özgün kalır: sigmoid,
  tanh, ReLU.
- **Bağlama bağlı alternatifler:** etkinleştirme fonksiyonu (D2L-TR-BÖLÜM,
  "etkinleştirme (aktivasyon) fonksiyonu"); etkilenim fonksiyonu (DLT).
  Projede kullanma: ders anlatımlarında yerleşik olan "aktivasyon"dur ve
  D2L-TR de onu parantez içinde verir.
- **Kaynak:** D2L-TR-BÖLÜM, DLT. Proje sahibinin kararı (2026-12-15).

### Gradyan kontrolü, sayısal türev, merkezi fark

- **Tanım:** Gradyan kontrolü, geri yayılımın bulduğu gradyanı parametreyi
  biraz değiştirip kaybı ölçerek bulunan sayısal türevle karşılaştırmaktır.
  Lab merkezi fark kullanır: (L(w + h) − L(w − h)) / 2h.
- **Tercih:** gradyan kontrolü; sayısal türev; merkezi fark. "Dürtmek"
  (nudge) kullanma; "biraz değiştirmek" de.
- **Kaynak:** Proje kararı.

### Ceza terimi

- **Tanım:** Kayba eklenen ve ağırlığı küçük tutan 0,1·w² terimi.
- **Tercih:** ceza terimi. Kavram adı gerekirse düzenlileştirme terimi.
- **Kaynak:** D2L-TR-BÖLÜM ("düzenlileştirme terimi"); DLT ("regularization: düzenlileştirme")

---

## multilayer-perceptrons

Kaynaklar: D2L-TR-BÖLÜM (bkz. ## backpropagation; özellikle *Çok Katmanlı
Algılayıcılar*), DLT.

### Çok katmanlı algılayıcı (MLP), gizli katman, nöron

- **Tercih:** çok katmanlı algılayıcı (kart terimi); gizli katman; nöron;
  gizli nöron. Metinde genel ad olarak "yapay sinir ağı".
- **Bağlama bağlı alternatifler:** saklı katman (DLT); gizli birim
  (D2L-TR-BÖLÜM, "nöron" ile birlikte kullanılır). Projede kullanma.
- **Kaynak:** D2L-TR-BÖLÜM ("çok katmanlı algılayıcı", "gizli katman",
  "nöron"), DLT ("çok katmanlı algılayıcı")

### Bias

- **Tanım:** Nöronun ağırlıklı toplamına eklenen sabit terim; karar
  sınırını döndürmeden kaydırır.
- **Tercih:** bias (özgün adıyla).
- **Bağlama bağlı alternatifler:** ek girdi (DLT, D2L-TR). İki sözlükte de
  geçer, ama sabit terimi bir girdi gibi anlattığı için lab'ın "doğruyu
  kaydırır" anlatımıyla uyuşmaz.
- **Karıştırılmaması gereken:** yanlılık (istatistikte bias; DLT
  "yanlılık"), önyargı.
- **Kaynak:** DLT, D2L-TR-BÖLÜM. Proje sahibinin kararı (2026-12-15).

### Öğrenme oranı

- **Tanım:** Gradyanı ölçekleyen η katsayısı (engine.ts `applyGradients`;
  bu lab ayrıca bir L2 terimi uygular).
- **Tercih:** öğrenme oranı (kontrol etiketi ve metin). "Öğrenme oranı
  gradyanı ölçekleyerek adımın büyüklüğünü etkiler"; "adımın büyüklüğüdür"
  deme. Gradient Descent lab'ı aynı η için algoritma bağlamında "adım boyu"
  kullanır (Codex-TR ile ortak karar).
- **Kaynak:** Proje kararı.

### Gradient descent

- **Tercih:** gradient descent (sözlük tablosundaki gibi özgün adıyla).
- **Bağlama bağlı alternatifler:** gradyan inişi (eski site metni).
- **Kaynak:** Sözlük tablosu.

### Öznitelik, sıkıştırma

- **Tercih:** öznitelik (feature); aktivasyon fonksiyonunun etkisi için
  "sıkıştırma" (squash).
- **Kaynak:** D2L-TR ("feature: öznitelik"; "sıkıştırma işlevi")

### Epok

- **Tercih:** epok (sözlük tablosu). D2L-TR "dönem" der; projede kullanma.

---

## convolution

Kaynaklar: DLT ve D2L-TR sözlükleri (bkz. ilk tablo); D2L-TR-BÖLÜM
(bkz. backpropagation bölümü). D2L-TR'nin evrişim bölümü bu çalışmada
okunmadı.

### Evrişim, çekirdek

- **Tanım:** Küçük bir ağırlık penceresinin (çekirdek) girdi üzerinde
  kaydırılması; her çıktı, pencerenin altındaki piksellerin ağırlıklı toplamıdır.
- **Tercih:** evrişim; çekirdek. "Filtre" ve "kernel" kullanma: aynı kavrama
  üç ad olur. Hazır çekirdekler "Bulanıklaştır", "Keskinleştir", "Dikey
  kenarlar", "Dış hat" gibi işlevleriyle adlandırılır.
- **Bağlama bağlı alternatifler:** süzgeç (DLT "filter"). Projede kullanma.
- **Kaynak:** DLT ("convolution: evrişim", "kernel: çekirdek"), D2L-TR ("kernel: çekirdek"); sözlük tablosu.

### Çapraz korelasyon

- **Tanım:** Çekirdeği ters çevirmeden uygulanan kayan toplam; evrişim
  katmanlarının gerçekte yaptığı işlem. Matematikteki evrişim çekirdeği çevirir.
- **Tercih:** çapraz korelasyon
- **Kaynak:** D2L-TR §6.2.5 ([conv-layer](https://tr.d2l.ai/chapter_convolutional-neural-networks/conv-layer.html)),
  Codex-TR'nin okuduğu: çapraz korelasyon ile çekirdeği çevrilmiş evrişim
  ayrımı.

### Dolgu, adım kaydırma (stride)

- **Tanım:** Dolgu, girdinin çevresine eklenen sıfır hücreler (p). Adım
  kaydırma, pencerenin her seferinde kaç hücre sıçradığı (s).
- **Tercih:** dolgu; adım kaydırma, ilk geçtiği yerde "adım kaydırma (stride)".
  Kaydırıcı etiketi "Adım kaydırma s".
- **Bağlama bağlı alternatifler:** dolgulama (DLT); uzun adım (D2L-TR).
  Yalın "adım" kullanma: aynı lab'daki öğrenme bölümünde "adım" bir gradient
  descent adımıdır.
- **Kaynak:** DLT ("stride: adım kaydırma", "padding: dolgulama"), D2L-TR ("padding: dolgu", "stride: uzun adım")

### Alıcı alan

- **Tanım:** Üstteki bir hücrenin değerini etkileyen girdi hücrelerinin bölgesi.
- **Tercih:** alıcı alan
- **Bağlama bağlı alternatifler:** alım alanı (D2L-TR). Fizyolojideki
  (Hubel ve Wiesel) "receptive field" karşılığı olarak "alıcı alan"
  tercih edildi.
- **Kaynak:** D2L-TR ("receptive field: alım alanı"). Proje sahibinin kararı (2026-12-15).

### Kenar dedektörü

- **Tercih:** kenar dedektörü ("kenar bulucu", "kenar filtresi" kullanma).
- **Kaynak:** Proje kararı.

---

## attention

Kaynak: D2L-TR dikkat bölümleri (okundu): *Dikkat İşaretleri*, *Dikkat
Puanlama Fonksiyonları*, *Özdikkat ve Konumsal Kodlama*, *Çoklu-Kafalı
Dikkat* ([chapter_attention-mechanisms](https://github.com/d2l-ai/d2l-tr/tree/master/chapter_attention-mechanisms)).
Aşağıda D2L-TR-DİKKAT diye anılır.

### Attention

- **Tercih:** attention (tr-style.md "Zorla Türkçeleştirme" kuralındaki örnek).
  "attention payı" bir kelimenin softmax sonrası ağırlığıdır. Lab'da ilk
  geçtiği yerde Türkçe kaynaklardaki adı eklenir: "attention (dikkat)".
- **Bağlama bağlı alternatifler:** dikkat, dikkat mekanizması, dikkat
  ağırlıkları (D2L-TR-DİKKAT).
- **Kaynak:** tr-style.md; D2L-TR-DİKKAT. Proje sahibinin kararı (2026-12-15).

### Sorgu, anahtar, değer (query, key, value)

- **Tercih:** sorgu (query), anahtar (key), değer (value); ilk geçtiği yerde
  İngilizcesi parantezde. Vektörler: sorgu vektörü, anahtar vektörü, değer vektörü.
- **Karıştırılmaması gereken:** "değer" sözcüğünün sayısal değer anlamı;
  karışabilecek yerde "değer vektörü" yaz.
- **Kaynak:** D2L-TR-DİKKAT ("Sorgular, Anahtarlar ve Değerler"); DLT ("query: sorgu")

### Eşleşme, puan, pay

- **Tanım:** Eşleşme, sorgu ile anahtarın nokta çarpımı (ham). Puan, √d'ye
  bölünmüş eşleşme. Pay, softmax sonrası ağırlık (toplamı %100).
- **Tercih:** eşleşme; puan ("skor" kullanma); pay.
- **Kaynak:** D2L-TR-DİKKAT ("dikkat puanlama fonksiyonu"). Ayrım proje kararıdır.

### Ölçeklenmiş nokta çarpımı, softmax, kafa, self-attention

- **Tercih:** ölçeklenmiş nokta çarpımı attention'ı; softmax (özgün adıyla);
  attention kafası (head); self-attention; Transformer.
- **Bağlama bağlı alternatifler:** ölçeklendirilmiş nokta çarpımı dikkati,
  softmaks, özdikkat, kafa (D2L-TR-DİKKAT). "attention" İngilizce kaldığı için
  "self-attention" da İngilizce kalır; ilk geçtiği yerde "self-attention
  (özdikkat)" yazılır.
- **Kaynak:** D2L-TR-DİKKAT. Proje sahibinin kararı (2026-12-15).

### İzdüşüm matrisi

- **Tercih:** izdüşüm (projection); bkz. ## pca.

---

## tokenization

### Token, tokenizer, BPE

- **Tercih:** token, tokenizer, BPE (sözlük tablosu). "token" Türkçe yazımına
  göre ek alır: tokenler, tokene, tokendir. "tokenizer" kesme işaretiyle ek
  alır: tokenizer'ın. Sayıdan sonra çoğul yok: "5 token".
- **Bağlama bağlı alternatifler:** jeton (DLT), andıç/belirteç (D2L-TR).
  Projede kullanma; "jeton" i18n.test.ts ile yasak.
- **Kaynak:** sözlük tablosu; DLT, D2L-TR

### Bayt çifti kodlaması (BPE), birleştirme, alt kelime

- **Tanım:** En sık yan yana gelen çifti tek parçaya birleştirip sayımı
  yineleyen yöntem. Her adım bir birleştirmedir (merge); sonunda elde edilen
  parçalar sözlüktür.
- **Tercih:** bayt çifti kodlaması (BPE); birleştirme; alt kelime
  bölütleme (subword segmentation). Lablar "kelime" dediği için "alt sözcük"
  kullanma.
- **Kullanma:** "birleşim", "kaynaştırma" (aynı işleme ikinci ad).
- **Kaynak:** İncelenmiş Türkçe kaynak yok. Proje sahibinin kararı (2026-12-15).

### Derlem, sözlük

- **Tercih:** derlem (corpus; "eğitim metni" ve "külliyat" kullanma);
  sözlük (vocabulary; i18n.test.ts ile korunur).
- **Kaynak:** sözlük tablosu.

### Kesim

- **Tanım:** Tokenizer'ın metni ayırdığı yer (lab'daki "cut").
- **Tercih:** kesim ("kesik", "sınır" kullanma).
- **Kaynak:** Proje kararı.

---

## linear-regression

Kısaltmalar: **REG-1** Ankara Üniversitesi, *Bölüm 1: Basit Doğrusal Regresyon*
([Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=10932));
**REG-13** Ankara Üniversitesi, *Bölüm 13: Regresyon*
([Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=149575));
**BİYOMETRİ-4** *ZZT201 Biyometri, 4. Hafta* (kaynak kitap: *Temel Biyometri*, 2013)
([Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=102812)).

### Doğrusal regresyon, eğim, kesim noktası

- **Tanım:** y değerini a + b·x ile veren doğruyu veriden bulmak. Eğim (b), x
  bir birim artınca doğrunun ne kadar yükseldiği; kesim noktası (a), doğrunun
  x = 0'daki değeridir.
- **Tercih:** doğrusal regresyon, eğim, kesim noktası.
- **Kaynak:** REG-1 ("kesim noktası", "eğim"); REG-13 doğrunun "y eksenini
  kestiği nokta" der.

### Artık

- **Tanım:** Gözlenen değer eksi doğrunun verdiği değer: e = y − ŷ. Doğrunun
  üstündeki noktada artıdır.
- **Tercih:** artık; grafiği "artık grafiği".
- **Karıştırılmaması gereken:** hata terimi (ε), modelin görülmeyen rastgele
  parçasıdır; artık, uydurulan doğrudan hesaplanır. REG-13 ikisine de "hata
  terimi" der, REG-1 ayırır.
- **Kaynak:** REG-1.

### En küçük kareler, kareler toplamı

- **Tanım:** Artıkların kareleri toplamını en küçük yapan doğruyu seçme yöntemi.
- **Tercih:** en küçük kareler; kareler toplamı.
- **Kaynak:** REG-1, REG-13.

### R²

- **Tanım:** y değerlerindeki değişimin doğrunun açıkladığı payı.
- **Tercih:** R². Adı (determinasyon katsayısı) lab metninde kullanılmaz.
- **Kaynak:** REG-13; BİYOMETRİ-4 "doğruluk derecesi" der.

### Aykırı değer, doğruyu döndürmek

- **Tanım:** Aykırı değer, noktaların genel gidişinden uzak düşen gözlemdir.
  Bir noktanın eğime etkisi, x ortalamasına uzaklığıyla orantılıdır (leverage).
- **Tercih:** aykırı değer. "Leverage" için terim kullanılmaz; ne yaptığı
  söylenir: nokta doğruyu döndürür ya da kaydırır.
- **Kaynak:** Proje kararı; İncelenmiş Türkçe kaynak yok.

---

## language-model

### Dil modeli, sıradaki kelime, aday

- **Tanım:** Şu ana kadarki metne bakıp sırada gelebilecek her kelimeye bir
  olasılık veren model. Bu lab'da olasılıklar sayımdan gelir (n-gram modeli).
- **Tercih:** dil modeli; sıradaki kelime; aday (olası sıradaki kelime).
  "n-gram" lab metninde geçmez, yalnızca kaynak adında kalır.
- **Kullanma:** "tahmin eder" yerine ne yaptığını söyle: olasılık verir, seçer.
- **Kaynak:** Proje kararı; İncelenmiş Türkçe kaynak yok.

### Sıcaklık

- **Tanım:** Seçimden önce olasılıkların ne kadar belirginleştirileceğini
  belirleyen sayı (temperature). Her olasılığın 1/T kuvveti alınıp toplama
  bölünür.
- **Tercih:** sıcaklık; ilk geçtiği yerde "sıcaklığı (temperature)".
- **Kaynak:** Proje kararı; İncelenmiş Türkçe kaynak yok.

### Derlem

- **Tercih:** Lab, derlemi "modelin okuduğu metin" diye anlatır; terim ilk
  geçtiği yerde parantez içinde verilir.

---

## word-embeddings

### Embedding, word embedding

- **Tercih:** embedding / word embedding (sözlük tablosu; özgün adıyla).
  "embedding uzayı". Kelime vektörü de kullanılabilir.
  Lab'da ilk geçtiği yerde Türkçe kaynaklardaki adı eklenir: "embedding
  (gömme)".
- **Bağlama bağlı alternatifler:** gömme, kelime gömme (DLT). Bu parantez
  dışında kullanma.
- **Kaynak:** sözlük tablosu; DLT ("embedding: gömme"). Proje sahibinin kararı (2026-12-15).

### Kosinüs benzerliği

- **Tanım:** İki vektör arasındaki açının kosinüsü; lab'da vektörler birim
  uzunlukta olduğu için nokta çarpımına eşittir.
- **Tercih:** kosinüs benzerliği; tablo ve göstergelerde kısaca "benzerlik".
- **Kaynak:** Proje kararı.

### İzdüşüm, açıklanan varyans, uzaklık uyumu

- **Tercih:** izdüşüm (bkz. ## pca; "projeksiyon" kullanma); açıklanan varyans;
  uzaklık uyumu (Spearman sıra korelasyonu; "mesafe" yerine "uzaklık").
- **Kaynak:** bkz. ## pca.

---

## word-embeddings-3d

Yeni kavram yok; terimler ## word-embeddings ve ## pca bölümlerindedir.
"Ödünleşim" (trade-off) proje önerisidir; incelenmiş bir kaynak yok.

---

## diffusion

Kaynak: İhsan Karabulut, *IST304 İstatistik Karar Kuramı ve Yöntemleri,
Hafta XI, Ders 1: Sonsal Dağılım ve Beklenen Sonsal Kayıp*, Ankara
Üniversitesi. [Açık ders](https://acikders.ankara.edu.tr/mod/resource/view.php?id=118936)
(okundu: "sonsal (posterior) dağılım", "önsel dağılım"). Aşağıda IST304.

### Önsel dağılım, sonsal olasılık, sonsal ortalama

- **Tanım:** Önsel dağılım, gözlemden önce şekillere verilen olasılıklar
  (lab'da izin verilen şekiller üzerinde düzgün dağılım: varsayılan dört, kaynak şekil çıkarılırsa üç). Sonsal olasılık, gürültülü
  örnek görüldükten sonra Bayes kuralıyla güncellenen olasılık. Sonsal
  ortalama E[x₀|xₜ], temiz örnek tahminidir (engine.ts `estimate`).
- **Tercih:** önsel dağılım; sonsal olasılık (posterior); sonsal ortalama.
  İlk geçtiği yerde İngilizcesi parantezde. Bölüm metinleri bunların yerine
  "modelin bildiği şekiller" ve "olasılık" der; terimler özetin altındaki
  notta bir kez adlandırılır.
- **Kullanma:** "önbilgi", "başlangıç olasılığı", "seçenekler" (aynı kavrama başka adlar).
- **Kaynak:** IST304

### İleri süreç, ters süreç, gürültü giderme

- **Tercih:** ileri süreç; ters süreç; ters adım; gürültü giderme (denoising);
  gürültü giderici (denoiser). "diffusion modeli" özgün adıyla kalır.
- **Bağlama bağlı alternatifler:** gürültü arındırma (D2L-TR).
- **Kaynak:** D2L-TR ("denoising: gürültü arındırma"). Proje sahibinin kararı (2026-12-15).

### Tohum (seed), sinyal payı ᾱ

- **Tercih:** rastgele tohum; düğmede "Yeni gürültü" (ziyaretçi için değişen, tohum değil gürültüdür); ᾱ için "sinyal payı".
- **Kaynak:** Proje kararı.

---

## jepa

### Kodlayıcı, hedef kodlayıcı, tahminci

- **Tercih:** kodlayıcı (encoder); hedef kodlayıcı; bağlam kodlayıcısı;
  tahminci (predictor).
- **Bağlama bağlı alternatifler:** gizyazar (DLT). Projede kullanma.
- **Kaynak:** D2L-TR ("encoder: kodlayıcı"); DLT. "Tahminci" proje kararıdır.

### Ara katman (bu lab'da)

- **Tercih:** Bu lab'da ağların iç katmanı "ara katman", nöronu "ara
  katmandaki nöron". "Gizli" sözcüğü gizlenen parçaya ayrılmıştır; diğer
  lab'larda "gizli katman" kullanılır (bkz. ## multilayer-perceptrons).
- **Kaynak:** Proje kararı.

### Parça, temsil, çöküş

- **Tercih:** parça (patch); temsil (representation; DLT "gösterim");
  çöküş (collapse: temsillerin tek noktaya yaklaşması).
- **Kaynak:** Proje kararı; DLT ("representation: gösterim") projede kullanılmaz.

### EMA, stop-gradient, JEPA

- **Tercih:** EMA (üstel hareketli ortalama), stop-gradient ve
  joint-embedding predictive architecture (JEPA) özgün adlarıyla kalır;
  kart terimi "öz denetimli öğrenme" (self-supervised learning).
- **Kaynak:** Yazım için TDK [Güncel Türkçe Sözlük](https://sozluk.gov.tr/),
  "öz denetim" maddesi (ayrı yazılır). Terimin kendisi için incelenmiş Türkçe
  kaynak yok. Proje sahibinin kararı (2026-12-15).

### k en yakın komşu

- **Tercih:** "5 en yakın komşu (k = 5)"; bkz. ## generalization.
