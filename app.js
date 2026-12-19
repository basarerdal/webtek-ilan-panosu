// app.js: ilanlar.json dosyasını okur ve ilanları kart olarak sayfaya basar.
// Sayfayı Live Server ile açın. file:// ile açılan sayfada fetch çalışmaz.

const ADRES = "ilanlar.json";
const $ = (secici) => document.querySelector(secici);

const ALAN_ADI = { "on-yuz": "Ön yüz", "arka-uc": "Arka uç", veri: "Veri", sistem: "Sistem" };

let ilanlar = [];

// ---------- Başvuracaklarım listesi (localStorage) ----------
const ANAHTAR = "basvuracaklarim";

// localStorage yalnızca metin saklar. Diziyi JSON metnine çevirip yazıyor,
// okurken geri diziye çeviriyoruz. Kayıt yoksa ya da bozuksa boş dizi.
function listeyiOku() {
  try {
    const kayit = JSON.parse(localStorage.getItem(ANAHTAR));
    return Array.isArray(kayit) ? kayit.map(Number) : [];
  } catch {
    return [];
  }
}

let liste = listeyiOku(); // örnek: [2, 7]

function listeyiKaydet() {
  localStorage.setItem(ANAHTAR, JSON.stringify(liste));
  sayaciGuncelle();
}

function sayaciGuncelle() {
  $("#liste-sayisi").textContent = `Başvuracaklarım: ${liste.length}`;
}

// Düğmenin yazısını, ilanın listede olup olmamasına göre ayarlar.
function dugmeyiAyarla(dugme, listede) {
  dugme.textContent = listede ? "Listemden çıkar" : "Listeme ekle";
  dugme.setAttribute("aria-pressed", listede);
}

// Dört durum tek yerden yönetilir: yukleniyor, bos, hata, veri.
function durum(tur, mesaj) {
  $("#durum").dataset.durum = tur;
  $("#durum").textContent = mesaj;
}

// Bir ilan nesnesinden bir kart (<li>) üretir.
function kart(ilan) {
  const li = document.createElement("li");
  li.className = "kart";
  li.dataset.id = ilan.id;

  const baslik = document.createElement("h3");
  baslik.textContent = ilan.pozisyon;

  const firma = document.createElement("p");
  firma.textContent = `${ilan.firma} · ${ilan.sehir}`;

  const bilgi = document.createElement("p");
  bilgi.textContent = `${ALAN_ADI[ilan.alan] ?? ilan.alan} · ` +
    `${ilan.tur === "staj" ? "Staj" : "İş"} · son başvuru ${ilan.sonBasvuru}`;

  const aciklama = document.createElement("p");
  aciklama.textContent = ilan.aciklama;

  const dugme = document.createElement("button");
  dugme.type = "button";
  dugme.className = "basvur";
  dugmeyiAyarla(dugme, liste.includes(ilan.id));

  li.append(baslik, firma, bilgi, aciklama, dugme);
  return li;
}

// Verilen listeyi #ilanlar içine çizer ve durumu günceller.
function ciz(liste) {
  $("#ilanlar").replaceChildren(...liste.map(kart));
  if (liste.length === 0) durum("bos", "Gösterilecek ilan yok.");
  else durum("veri", `${liste.length} ilan`);
}

// Süzgeç ve aramayı birlikte uygular, sonucu çizer.
// İki koşul da sağlanırsa ilan listede kalır (filter → ciz).
function suz() {
  const secilenAlan = $("#alan").value;                         // "" ise tüm alanlar
  const aranan = $("#arama").value.trim().toLocaleLowerCase("tr");

  const sonuc = ilanlar.filter((ilan) => {
    const alanUyuyor = secilenAlan === "" || ilan.alan === secilenAlan;
    const metin = `${ilan.pozisyon} ${ilan.firma}`.toLocaleLowerCase("tr");
    const aramaUyuyor = metin.includes(aranan);                 // "" her metinde geçer
    return alanUyuyor && aramaUyuyor;
  });

  ciz(sonuc);
}

$("#alan").addEventListener("change", suz);
$("#arama").addEventListener("input", suz);

// Olay delegasyonu: her karta ayrı dinleyici yerine #ilanlar üzerinde tek dinleyici.
// Tıklama karttaki düğmeden kabarcıklanarak (bubbling) buraya ulaşır.
$("#ilanlar").addEventListener("click", (olay) => {
  const dugme = olay.target.closest(".basvur");
  if (!dugme) return; // düğme dışında bir yere tıklandı

  // dataset değeri her zaman metindir ("2"); listedeki sayılarla karşılaştırmak için Number.
  const id = Number(dugme.closest(".kart").dataset.id);

  if (liste.includes(id)) {
    liste = liste.filter((x) => x !== id); // listeden çıkar
  } else {
    liste.push(id);                         // listeye ekle
  }

  listeyiKaydet();
  dugmeyiAyarla(dugme, liste.includes(id));
});

async function baslat() {
  sayaciGuncelle();
  durum("yukleniyor", "İlanlar yükleniyor…");
  try {
    const yanit = await fetch(ADRES);

    // TAMAMLAYIN 1: Yanıt başarılı değilse (örneğin 404) bir hata fırlatın.
    // Hata mesajında yanıtın durum kodu yazsın.
    if (!yanit.ok) throw new Error("HTTP " + yanit.status);

    ilanlar = await yanit.json(); // TAMAMLAYIN 2: Yanıtın gövdesini JSON olarak okuyun.

    suz(); // ciz(ilanlar) yerine: süzgeç ve arama da hesaba katılsın
  } catch (hata) {
    durum("hata", "İlanlar yüklenemedi: " + hata.message);
  }
}

baslat();
