# Karya Inovasi · Sistem Informasi Pariwisata

[Buka portal](https://yeriksinggalen.github.io/karya-inovasi/) · [QR PNG](docs/assets/qr-karya-inovasi.png) · [QR SVG](docs/assets/qr-karya-inovasi.svg)

Tujuh aplikasi web karya Yerik Afrianto Singgalen menjadi bahan studi kasus interaktif. Pengunjung bisa mencoba simulasi tanpa masuk ke akun, melihat tangkapan layar aplikasi asli dan membuka panduan proyek.

| Halaman publik | Latihan | Proyek Laravel |
|---|---|---|
| [NusantaraXR](https://yeriksinggalen.github.io/karya-inovasi/nusantaraxr/) | Memilih destinasi dan menghitung biaya kunjungan | [ar-vr](https://github.com/yeriksinggalen/ar-vr) |
| [GeoTour](https://yeriksinggalen.github.io/karya-inovasi/geotour/) | Membandingkan lokasi dengan pembobotan sederhana | [geotour](https://github.com/yeriksinggalen/geotour) |
| [TourCom](https://yeriksinggalen.github.io/karya-inovasi/tourcom/) | Menghitung rasio klik dan biaya per klik | [tourcom](https://github.com/yeriksinggalen/tourcom) |
| [TourDev](https://yeriksinggalen.github.io/karya-inovasi/tourdev/) | Menghitung titik impas paket wisata | [tourdev](https://github.com/yeriksinggalen/tourdev) |
| [TourLink](https://yeriksinggalen.github.io/karya-inovasi/tourlink/) | Menilai mitra menggunakan jumlah tertimbang | [tourlink](https://github.com/yeriksinggalen/tourlink) |
| [Tourism360](https://yeriksinggalen.github.io/karya-inovasi/tourism360/) | Memeriksa kuota rombongan | [tourism360](https://github.com/yeriksinggalen/tourism360) |
| [UrbanCap](https://yeriksinggalen.github.io/karya-inovasi/urbancap/) | Membandingkan keramaian berdasarkan jam | [urbancap](https://github.com/yeriksinggalen/urbancap) |

## Cakupan

Angka, harga, dan kondisi pada simulasi merupakan contoh untuk latihan. GitHub Pages menyajikan HTML, CSS, dan JavaScript. Portal tidak menjalankan backend Laravel, menerima transaksi, atau mengakses kamera dan layanan AI. Setiap proyek memiliki petunjuk instalasi sendiri. Penanda dan pilihan tampilan disimpan di peramban.

## Pemeliharaan

Jalankan `node build.mjs` untuk menghasilkan ulang delapan halaman HTML dan sitemap setelah mengubah isi templat. Ubah perilaku direktori di `docs/portal.js`, latihan di `docs/sim.js` dan gaya di `docs/style.css`. Untuk uji lokal, jalankan `python3 -m http.server 8080 --directory docs --bind 127.0.0.1` dan buka http://127.0.0.1:8080/ dengan JavaScript aktif.

GitHub Pages menerbitkan folder `docs` dari cabang `main`. Periksa isi folder tersebut sebelum mengirim perubahan.

Tangkapan layar berasal dari dokumentasi masing-masing aplikasi. Foto destinasi berasal dari NusantaraXR. Ilustrasi sampul dan ikon kartu dibuat dengan ImageGen. Plus Jakarta Sans disertakan dengan [lisensi OFL](docs/assets/Plus-Jakarta-Sans-OFL.txt).
