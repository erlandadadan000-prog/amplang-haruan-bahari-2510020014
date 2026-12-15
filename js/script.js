// ===== 1. Menu hamburger (semua halaman) =====
const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("menu");

if (hamburger && menu) {
    hamburger.addEventListener("click", function () {
        menu.classList.toggle("tampil");
    });
}

// ===== 2. Fungsi format Rupiah =====
function formatRupiah(angka) {
    return "Rp" + angka.toLocaleString("id-ID");
}

// ===== 3. Hitung total & ongkir otomatis (pesan.html) =====
const formPesan = document.getElementById("formPesan");
const NOMOR_WA_TOKO = "6285752843343";

if (formPesan) {
    const produk = document.getElementById("produk");
    const jumlah = document.getElementById("jumlah");
    const total = document.getElementById("total");

    function hitungRincian() {
        const harga = parseInt(produk.value, 10) || 0;
        const qty = parseInt(jumlah.value, 10) || 0;
        const subtotal = harga * qty;
        const ongkir = subtotal > 0 && subtotal < 100000 ? 10000 : 0;
        const grandTotal = subtotal + ongkir;

        if (subtotal === 0) {
            total.textContent = "Rp0";
        } else if (ongkir > 0) {
            total.textContent =
                formatRupiah(grandTotal) +
                " (" +
                formatRupiah(subtotal) +
                " + ongkir " +
                formatRupiah(ongkir) +
                ")";
        } else {
            total.textContent = formatRupiah(grandTotal) + " (Gratis ongkir)";
        }

        return { subtotal, ongkir, grandTotal };
    }

    produk.addEventListener("change", hitungRincian);
    jumlah.addEventListener("input", hitungRincian);
    hitungRincian();

    // ===== 4. Validasi, ringkasan & kirim ke WhatsApp =====
    formPesan.addEventListener("submit", function (event) {
        event.preventDefault();

        const nama = document.getElementById("nama").value.trim();
        const email = document.getElementById("email") ? document.getElementById("email").value.trim() : "";
        const wa = document.getElementById("wa").value.trim();
        const alamat = document.getElementById("alamat") ? document.getElementById("alamat").value.trim() : "";
        const tanggalInput = document.getElementById("tanggal").value;
        const bayarEl = document.querySelector('input[name="bayar"]:checked');
        const metodeBayar = bayarEl ? bayarEl.value.toUpperCase() : "COD";
        const pakaiKartu = document.getElementById("kartu") && document.getElementById("kartu").checked ? "Ya (Gratis)" : "Tidak";
        const error = document.getElementById("pesanError");

        if (nama.length < 3) {
            error.textContent = "Nama minimal 3 huruf.";
            return;
        }

        if (!/^08[0-9]{8,11}$/.test(wa)) {
            error.textContent = "Nomor WhatsApp harus diawali 08 dan berisi 10-13 angka.";
            return;
        }

        if (!tanggalInput) {
            error.textContent = "Silakan pilih tanggal antar.";
            return;
        }

        const [tahun, bulan, hari] = tanggalInput.split("-").map(Number);
        const tanggalDipilih = new Date(tahun, bulan - 1, hari);
        const sekarang = new Date();
        const besok = new Date(sekarang.getFullYear(), sekarang.getMonth(), sekarang.getDate() + 1);

        if (tanggalDipilih < besok) {
            error.textContent = "Tanggal antar minimal besok.";
            return;
        }

        error.textContent = "";

        const namaProduk = produk.options[produk.selectedIndex].text.split(" - ")[0];
        const rincian = hitungRincian();
        const ringkasan = document.getElementById("ringkasan");

        const teksWA =
            "Halo *Amplang Haruan Bahari*, saya ingin memesan:\n" +
            "- Nama: " + nama + "\n" +
            "- No. WA: " + wa + "\n" +
            (email ? "- Email: " + email + "\n" : "") +
            (alamat ? "- Alamat: " + alamat + "\n" : "") +
            "- Produk: " + jumlah.value + "x " + namaProduk + "\n" +
            "- Tanggal Antar: " + tanggalInput + "\n" +
            "- Pembayaran: " + metodeBayar + "\n" +
            "- Kartu Ucapan: " + pakaiKartu + "\n" +
            "- Subtotal: " + formatRupiah(rincian.subtotal) + "\n" +
            "- Ongkir: " + formatRupiah(rincian.ongkir) + "\n" +
            "- *Total Bayar: " + formatRupiah(rincian.grandTotal) + "*";

        const urlWA = "https://wa.me/" + NOMOR_WA_TOKO + "?text=" + encodeURIComponent(teksWA);

        ringkasan.innerHTML =
            "<h3>Terima kasih, " + nama + "!</h3>" +
            "<p>Pesanan: " + jumlah.value + "x " + namaProduk + "</p>" +
            "<p>Subtotal: " + formatRupiah(rincian.subtotal) + " | Ongkir: " + formatRupiah(rincian.ongkir) + "</p>" +
            "<p>Total bayar: <strong>" + formatRupiah(rincian.grandTotal) + "</strong></p>" +
            "<p>Konfirmasi akan dikirim ke WhatsApp " + wa + ".</p>" +
            '<p style="margin-top:12px;"><a href="' + urlWA + '" target="_blank" rel="noopener noreferrer" class="tombol">Lanjut Kirim ke WhatsApp</a></p>';
        ringkasan.style.display = "block";

        window.open(urlWA, "_blank", "noopener,noreferrer");
    });

    formPesan.addEventListener("reset", function () {
        document.getElementById("pesanError").textContent = "";
        document.getElementById("ringkasan").style.display = "none";
        setTimeout(hitungRincian, 0);
    });
}

// ===== 5. Validasi formulir kritik & saran (kontak.html) =====
const formKontak = document.getElementById("formKontak");

if (formKontak) {
    formKontak.addEventListener("submit", function (event) {
        event.preventDefault();

        const namaKontak = document.getElementById("namaKontak").value.trim();
        const saran = document.getElementById("saran").value.trim();
        const errorKontak = document.getElementById("pesanKontakError");
        const ringkasanKontak = document.getElementById("ringkasanKontak");

        if (namaKontak.length < 3) {
            errorKontak.textContent = "Nama minimal 3 huruf.";
            return;
        }

        if (saran.length < 10) {
            errorKontak.textContent = "Kritik dan saran minimal 10 karakter.";
            return;
        }

        errorKontak.textContent = "";
        ringkasanKontak.innerHTML =
            "<h3>Masukan Terkirim</h3>" +
            "<p>Terima kasih, <strong>" + namaKontak + "</strong>, atas kritik dan saran Anda untuk Amplang Haruan Bahari.</p>";
        ringkasanKontak.style.display = "block";
    });
}

// ===== 6. Tombol "Ke Atas" saat scroll > 300px =====
const keAtas = document.getElementById("keAtas");

if (keAtas) {
    window.addEventListener("scroll", function () {
        if (window.scrollY > 300) {
            keAtas.classList.add("tampil");
        } else {
            keAtas.classList.remove("tampil");
        }
    });

    keAtas.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}