# Karya Inovasi · Sistem Informasi Pariwisata

[Buka portal](https://yeriksinggalen.github.io/karya-inovasi/) · [QR PNG](docs/assets/qr-karya-inovasi.png) · [QR SVG](docs/assets/qr-karya-inovasi.svg)

Tujuh aplikasi web dan tiga simulasi praktik karya Yerik Afrianto Singgalen menjadi bahan studi kasus interaktif. Pengunjung bisa mencoba simulasi tanpa masuk ke akun, melihat tangkapan layar aplikasi asli dan membuka panduan proyek.

| Halaman publik | Latihan | Proyek |
|---|---|---|
| [NusantaraXR](https://yeriksinggalen.github.io/karya-inovasi/nusantaraxr/) | Memilih destinasi dan menghitung biaya kunjungan | [ar-vr](https://github.com/yeriksinggalen/ar-vr) |
| [GeoTour](https://yeriksinggalen.github.io/karya-inovasi/geotour/) | Membandingkan lokasi dengan pembobotan sederhana | [geotour](https://github.com/yeriksinggalen/geotour) |
| [TourCom](https://yeriksinggalen.github.io/karya-inovasi/tourcom/) | Menghitung rasio klik dan biaya per klik | [tourcom](https://github.com/yeriksinggalen/tourcom) |
| [TourDev](https://yeriksinggalen.github.io/karya-inovasi/tourdev/) | Menghitung titik impas paket wisata | [tourdev](https://github.com/yeriksinggalen/tourdev) |
| [TourLink](https://yeriksinggalen.github.io/karya-inovasi/tourlink/) | Menilai mitra menggunakan jumlah tertimbang | [tourlink](https://github.com/yeriksinggalen/tourlink) |
| [Tourism360](https://yeriksinggalen.github.io/karya-inovasi/tourism360/) | Memeriksa kuota rombongan | [tourism360](https://github.com/yeriksinggalen/tourism360) |
| [UrbanCap](https://yeriksinggalen.github.io/karya-inovasi/urbancap/) | Membandingkan keramaian berdasarkan jam | [urbancap](https://github.com/yeriksinggalen/urbancap) |
| [SmartTourism IoT](https://yeriksinggalen.github.io/karya-inovasi/smart-tourism-iot/) | Menguji aturan otomatis sensor, lampu, kipas, sirene, dan gerbang RFID | [smart-tourism-iot](https://github.com/yeriksinggalen/smart-tourism-iot) |
| [Kantor Destinasi](https://yeriksinggalen.github.io/karya-inovasi/kantor-destinasi/) | Membaca ACL untuk izin akses antar-VLAN | [kantor-destinasi-network](https://github.com/yeriksinggalen/kantor-destinasi-network) |
| [SIM Praktik Wisata](https://yeriksinggalen.github.io/karya-inovasi/sim-praktik-wisata/) | Mengikuti pesanan sampai faktur dan membuka [dasbor KPI dan OLAP](https://yeriksinggalen.github.io/karya-inovasi/sim-praktik-wisata/dasbor/) | [sim-praktik-wisata](https://github.com/yeriksinggalen/sim-praktik-wisata) |

## Cakupan

Angka, harga, dan kondisi pada simulasi merupakan contoh untuk latihan. GitHub Pages menyajikan HTML, CSS, dan JavaScript. Portal tidak menjalankan backend Laravel, berkas Cisco Packet Tracer, basis data, atau Odoo, tidak menerima transaksi, dan tidak mengakses kamera atau layanan AI. Latihan SmartTourism IoT dan Kantor Destinasi meniru aturan dari berkas simulasi, sedangkan dasbor KPI dan OLAP disalin apa adanya dari repositori SIM Praktik Wisata dengan data sintetis. Setiap proyek memiliki petunjuk instalasi sendiri. Penanda dan pilihan tampilan disimpan di peramban.

## Pemeliharaan

Jalankan `node build.mjs` untuk menghasilkan ulang sebelas halaman HTML dan sitemap setelah mengubah isi templat. Ubah perilaku direktori di `docs/portal.js`, latihan di `docs/sim.js` dan gaya di `docs/style.css`. Untuk uji lokal, jalankan `python3 -m http.server 8080 --directory docs --bind 127.0.0.1` dan buka http://127.0.0.1:8080/ dengan JavaScript aktif.

GitHub Pages menerbitkan folder `docs` dari cabang `main`. Periksa isi folder tersebut sebelum mengirim perubahan.

Tangkapan layar berasal dari dokumentasi masing-masing aplikasi. Foto destinasi berasal dari NusantaraXR. Ilustrasi sampul dan ikon kartu tujuh aplikasi web dibuat dengan ImageGen, sedangkan ikon kartu tiga simulasi praktik digambar dengan Python. Plus Jakarta Sans disertakan dengan [lisensi OFL](docs/assets/Plus-Jakarta-Sans-OFL.txt).
