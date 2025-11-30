const buttons = document.querySelectorAll(".btn-beli");
const pesan = document.getElementById("pesan");

buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    pesan.textContent = "Terima kasih! Buku berhasil ditambahkan ke keranjang.";
  });
});
