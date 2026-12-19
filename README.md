# Staj ve İş İlanı Panosu

**Hazırlayan:** Başar Erdal
**Ders:** ISE-201 Web Teknolojileri · 2026-2027 Güz Dönem Ödevi
**Canlı site:** https://basarerdal.github.io/webtek-ilan-panosu/

Bölüme gelen staj ve iş ilanlarını tek sayfada toplayan, sunucusuz (yalnızca HTML, CSS ve JavaScript) bir site. İlanlar alana göre süzülebiliyor, aranabiliyor, beğenilen ilanlar bir listeye eklenebiliyor ve sayfadan başvuru bırakılabiliyor.

## Dosyalar

| Dosya | Görevi |
|---|---|
| `index.html` | Sayfanın anlamsal iskeleti ve başvuru formu |
| `stil.css` | Renk teması (CSS değişkenleri) ve duyarlı yerleşim |
| `form.js` | Formun sayfa yenilenmeden gönderilmesi |
| `app.js` | İlanları çizme, süzgeç/arama, Başvuracaklarım listesi (ES modülü) |
| `veri.js` | `ilanlar.json` dosyasını fetch ile getiren modül |
| `ilanlar.json` | 10 hayali ilan |

## Adımlar

**Adım 0 – Depo ve yayın:** GitHub'da `webtek-ilan-panosu` adlı herkese açık bir depo açtım, içine yalnızca başlık taşıyan bir `index.html` koydum ve GitHub Pages'i `main` dalının kök dizininden yayınlanacak şekilde ayarladım.

**Adım 1 – Anlamsal iskelet:** Sayfayı `header`, `nav`, `main`, `section` ve `footer` öğeleriyle kurdum. Menüdeki bağlantılar `#ilanlar-bolumu` ve `#basvuru-bolumu` id'leri sayesinde ilgili bölüme gidiyor.

**Adım 2 – Başvuru formu:** Her alanı `label for` ile bağladım. `required`, `type="email"`, `type="url"` ve telefon için `pattern="05[0-9]{9}"` ile tarayıcının kendi doğrulamasını kullandım. `title` özniteliği, kural bozulunca beklenen biçimi kullanıcıya gösteriyor. `form.js` içinde `preventDefault()` ile sayfa yenilenmesini engelleyip "Başvurunuz alındı." iletisini yazdırıyor ve formu temizliyorum.

**Adım 3 – Tema:** Öğrenci numaramdan gelen tonum **4**. `:root` üzerinde `--ton: 4` tanımladım ve `--ana: hsl(var(--ton) 60% 35%)` ile ana rengi bu tondan ürettim. Açık ve koyu tonlar da aynı `--ton` değişkenini kullandığı için tek sayıyı değiştirmek bütün sitenin rengini değiştiriyor.

**Adım 4 – Duyarlı ızgara:** `#ilanlar` listesine `grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr))` verdim. Böylece `@media` yazmadan 375 px'te tek sütun, 1200 px'te üç sütun oluşuyor.

**Adım 5 – İlanları veriden üretmek:** `app.js` içindeki boşlukları doldurdum: yanıt `ok` değilse durum koduyla birlikte hata fırlatılıyor, değilse gövde `await yanit.json()` ile okunuyor. `ilanlar.json` dosyasına 9 ve 10 numaralı iki hayali ilan ekledim.

**Adım 6 – Süzgeç ve arama:** `#alan` seçim kutusu ve `#arama` kutusu ekledim. `suz()` fonksiyonu iki koşulu `filter` ile birlikte uyguluyor; arama, pozisyon ve firma adında büyük/küçük harf farkı gözetmeden yapılıyor. Hiç ilan kalmazsa `#durum` "bos" durumuna geçiyor.

**Adım 7 – Başvuracaklarım:** Her karta `.basvur` düğmesi ekledim. Liste `localStorage`'da `basvuracaklarim` anahtarıyla id dizisi olarak (`[2,7]` gibi) saklanıyor. `dataset` değeri metin olduğu için `Number()` ile sayıya çeviriyorum. Bütün düğmeler için `#ilanlar` üzerinde tek bir dinleyici kullandım (olay delegasyonu). `#liste-sayisi` listedeki ilan sayısını gösteriyor.

**Adım 8 – Modüller:** Veriyi getiren kodu `veri.js` dosyasına taşıyıp `export` ettim. `app.js` bunu `import { ilanlariGetir } from "./veri.js"` ile alıyor ve sayfaya `<script type="module">` ile bağlanıyor.

## Yapay zekâ kullanımı

Bu ödevde Claude (Anthropic) yapay zekâ asistanını kullandım. Asistan kodu benimle birlikte yazdı, her adımı ayrı bir commit olarak hazırladı ve kodun ne yaptığını bana açıkladı. Kodu okuyup anladıktan sonra depoya ekledim. "Deneyin" kutularındaki denemeleri kendi tarayıcımda DevTools ile kendim yaptım.
