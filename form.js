// form.js: başvuru formunun gönderilmesini yönetir.
// Sunucumuz olmadığı için başvuru bir yere gönderilmez; yalnızca ileti gösterilir.

const form = document.querySelector("#basvuru");
const ileti = document.querySelector("#basvuru-ileti");

form.addEventListener("submit", (olay) => {
  // Tarayıcının varsayılan davranışı sayfayı yenilemektir; onu durduruyoruz.
  olay.preventDefault();

  ileti.textContent = "Başvurunuz alındı.";
  form.reset();
});

// Kullanıcı formu yeniden doldurmaya başlayınca eski iletiyi temizle.
form.addEventListener("input", () => {
  ileti.textContent = "";
});
