let namaToko = "Sweet Corner";
const namaPemilik = "Nabila Hanifah";
let jumlahProduk = "9";
let statusToko = true;
const hargaContoh = 40000;
let statusTersedia = true;
console.log(namaToko, namaPemilik, jumlahProduk, statusToko, hargaContoh, statusTersedia);

const daftarProduk = [
    { id: 1, nama: "Chocolate cake", harga: 35000, kategori: "Cake", stok: 10, diskon: 0, gambar: "FOTO/Chocolate Cake.jpg" },
    { id: 2, nama: "Chesee Cake", harga: 40000, kategori: "Cake", stok: 6, diskon: 10, gambar: "FOTO/Cheesecake.jpg" },
    { id: 3, nama: "Matcha cake", harga: 35000, kategori: "Cake", stok: 12, diskon: 0, gambar: "FOTO/Matcha Cake.jpg" },
    { id: 4, nama: "Cromboloni", harga: 35000, kategori: "Dessert", stok: 15, diskon: 5, gambar: "FOTO/Cromboloni.jpg" },
    { id: 5, nama: "Croissant", harga: 30000, kategori: "Dessert", stok: 20, diskon: 0, gambar: "FOTO/Croissant.jpg" },
    { id: 6, nama: "Panna Cotta", harga: 30000, kategori: "Dessert", stok: 5, diskon: 0, gambar: "FOTO/Panna Cotta.jpg" },
    { id: 7, nama: "Cookies", harga: 25000, kategori: "Snack", stok: 10, diskon: 5, gambar: "FOTO/Cookies.jpg" },
    { id: 8, nama: "Donat", harga: 25000, kategori: "Snack", stok: 13, diskon: 0, gambar: "FOTO/Donat.jpg" },
    { id: 9, nama: "Mochi", harga: 25000, kategori: "Snack", stok: 5, diskon: 0, gambar: "FOTO/Mochi.jpg" },
];

let keranjang = [];
const wadahProduk = document.getElementById("daftar-produk");
const inputCari = document.getElementById("input-cari");
const filterKategori = document.getElementById("filter-kategori");
const formCheckout = document.getElementById("form-checkout");

function formatRupiah(harga) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(harga);
}

function hitungDiskon(harga, diskon) {
    return harga - (harga * diskon / 100);
}

function tampilkanProduk(data = daftarProduk) {
    wadahProduk.innerHTML = "";
    if (data.length === 0) {
        wadahProduk.innerHTML = "<p>Produk tidak ditemukan.</p>";
        return;
    }
    data.forEach(function (item) {
        wadahProduk.innerHTML += `
        <div class="produk">
            <img src="${item.gambar}" alt="${item.nama}">
            <h3>${item.nama}</h3>
            <p class="kategori-label">${item.kategori}</p>
            <p>${formatRupiah(item.harga)}</p>
            <p>Stok: ${item.stok}</p>
            <p>Diskon: ${item.diskon}%</p>
            <p>Harga diskon: ${formatRupiah(hitungDiskon(item.harga, item.diskon))}</p>
            <button onclick="lihatProduk(${item.id})">Lihat Produk</button>
            <button onclick="tambahKeranjang(${item.id})">Tambah ke Keranjang</button>
        </div>`;
    });
}

function cariProduk(id) {
    return daftarProduk.find(function (item) { return item.id === id; });
}

function lihatProduk(id) {
    const produk = cariProduk(id);
    alert("Nama Produk: " + produk.nama + "\nHarga: " + formatRupiah(produk.harga));
}

function filterProduk() {
    const kataKunci = inputCari.value.toLowerCase();
    const kategori = filterKategori.value;
    tampilkanProduk(daftarProduk.filter(function (produk) {
        return produk.nama.toLowerCase().includes(kataKunci) &&
            (kategori === "semua" || produk.kategori === kategori);
    }));
}

function tambahKeranjang(id) {
    const ada = keranjang.find(function (item) { return item.id === id; });
    if (ada) {
        ada.jumlah++;
    } else {
        const produk = cariProduk(id);
        // harga keranjang memakai harga setelah diskon
        keranjang.push({ id: id, nama: produk.nama, harga: hitungDiskon(produk.harga, produk.diskon), jumlah: 1 });
    }
    tampilkanKeranjang();
}

function kurangiJumlah(id) {
    const produk = keranjang.find(function (item) { return item.id === id; });
    produk.jumlah--;
    if (produk.jumlah <= 0) {
        hapusKeranjang(id);
    } else {
        tampilkanKeranjang();
    }
}

function hapusKeranjang(id) {
    keranjang = keranjang.filter(function (item) { return item.id !== id; });
    tampilkanKeranjang();
}

function hitungTotal() {
    let total = 0;
    keranjang.forEach(function (item) { total += item.harga * item.jumlah; });
    document.getElementById("total-belanja").textContent = formatRupiah(total);
    return total;
}

function tampilkanKeranjang() {
    const wadah = document.getElementById("daftar-keranjang");
    wadah.innerHTML = keranjang.length === 0 ? "Belum ada produk." : "";
    keranjang.forEach(function (item) {
        wadah.innerHTML += `
        <div class="item-keranjang">
            <p>${item.nama}</p>
            <p>${formatRupiah(item.harga)} x ${item.jumlah}</p>
            <p>Subtotal: ${formatRupiah(item.harga * item.jumlah)}</p>
            <button onclick="kurangiJumlah(${item.id})">-</button>
            <button onclick="tambahKeranjang(${item.id})">+</button>
            <button onclick="hapusKeranjang(${item.id})">Hapus</button>
        </div>
        <hr>`;
    });
    hitungTotal();
}

function tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan) {
    let daftarItem = "";
    keranjang.forEach(function (item) {
        daftarItem += `<p>${item.nama} (${item.jumlah} x ${formatRupiah(item.harga)}) = ${formatRupiah(item.harga * item.jumlah)}</p>`;
    });
    document.getElementById("isi-ringkasan").innerHTML = `
        <h3>Data Pembeli</h3>
        <p>Nama: ${nama}</p>
        <p>Telepon: ${telepon}</p>
        <p>Alamat: ${alamat}</p>
        <h3>Daftar Pesanan</h3>
        ${daftarItem}
        <h3>Total Pembayaran: ${formatRupiah(hitungTotal())}</h3>
        <p>Metode Pembayaran: ${pembayaran}</p>
        <p>Catatan: ${catatan || "-"}</p>
        <button onclick="konfirmasiPesanan()">Konfirmasi Pesanan</button>`;
    document.getElementById("ringkasan-pesanan").style.display = "block";
}

function konfirmasiPesanan() {
    if (keranjang.length === 0) {
        alert("Keranjang belanja kosong!");
        return;
    }
    alert("Terima kasih! Pesanan Anda berhasil dibuat.");
    keranjang = [];
    tampilkanKeranjang();
    document.getElementById("ringkasan-pesanan").style.display = "none";
    formCheckout.reset();
}

inputCari.addEventListener("input", filterProduk);
filterKategori.addEventListener("change", filterProduk);

formCheckout.addEventListener("submit", function (event) {
    event.preventDefault();
    const nama = document.getElementById("nama-pembeli").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const pembayaran = document.getElementById("pembayaran").value;
    const catatan = document.getElementById("catatan").value.trim();

    if (keranjang.length === 0) {
        alert("Keranjang belanja masih kosong!");
    } else if (nama === "") {
        alert("Nama lengkap harus diisi!");
    } else if (!/^[0-9]{10,15}$/.test(telepon)) {
        alert("Nomor telepon terdiri dari 10-15 angka!");
    } else if (alamat === "") {
        alert("Alamat pengiriman harus diisi!");
    } else if (pembayaran === "") {
        alert("Silakan pilih metode pembayaran!");
    } else {
        tampilkanRingkasan(nama, telepon, alamat, pembayaran, catatan);
    }
});

tampilkanProduk();
function pilihKategori(kategori) {
    filterKategori.value = kategori;
    filterProduk();
    document.getElementById("produk").scrollIntoView();
}