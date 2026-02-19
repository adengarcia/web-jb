let currentTab = "terbaru";
let currentKategori = "all";

function showTab(tab) {
    currentTab = tab;
    updateProduk();
    setActiveTab(tab);
}

function filterKategori(kategori) {
    currentKategori = kategori;
    updateProduk();
    setActiveKategori(kategori);
}

function updateProduk() {
    let cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        let cocokTab = card.classList.contains(currentTab);
        let cocokKategori = 
            currentKategori === "all" || 
            card.classList.contains(currentKategori);

        if (cocokTab && cocokKategori) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
}

function setActiveTab(tab) {
    document.querySelectorAll('.tab-menu button')
        .forEach(btn => btn.classList.remove('active'));

    document.querySelector(`.tab-menu button[onclick="showTab('${tab}')"]`)
        .classList.add('active');
}

function setActiveKategori(kategori) {
    document.querySelectorAll('.kategori button')
        .forEach(btn => btn.classList.remove('active'));

    document.querySelector(`.kategori button[onclick="filterKategori('${kategori}')"]`)
        .classList.add('active');
}

window.onload = function() {
    updateProduk();
};

function openCheckout(nama, harga) {
    document.getElementById("checkoutProduk").innerText = nama;
    document.getElementById("checkoutHarga").innerText = harga;
    document.getElementById("checkoutModal").style.display = "flex";
}

function closeCheckout() {
    document.getElementById("checkoutModal").style.display = "none";
}

function kirimWA() {
    let produk = document.getElementById("checkoutProduk").innerText;
    let harga = document.getElementById("checkoutHarga").innerText;
    let nama = document.getElementById("nama").value;
    let nomor = document.getElementById("nomor").value;

    let pesan = `Halo Denn Store,
Saya ingin membeli:

Produk: ${produk}
Harga: Rp ${harga}

Nama: ${nama}
No WA: ${nomor}`;

    let url = "https://wa.me/6289525532115" + encodeURIComponent(pesan);
    window.open(url, "_blank");
}
