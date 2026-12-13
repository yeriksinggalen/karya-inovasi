import {mkdirSync,writeFileSync} from 'node:fs';
const root='https://yeriksinggalen.github.io/karya-inovasi/';
const git='https://github.com/yeriksinggalen/';
const apps=[
 ['NusantaraXR','ar-vr','AR & VR','Jelajahi destinasi lewat tur virtual 360°, model 3D, dan tiket digital.','Pilih destinasi dan hitung harga tiket','Wisatawan melihat objek wisata melalui titik informasi pada panorama. Setelah memilih destinasi, wisatawan memesan tiket dengan kode QR yang diperiksa petugas loket.','Tur virtual Candi Borobudur','VR 360°|Model 3D|E-tiket QR','#dfccfc'],
 ['GeoTour','geotour','WebGIS','Nilai kesesuaian lahan dan rencanakan pengembangan destinasi wisata.','Bandingkan lokasi wisata','Perencana menggabungkan peta jalan, fasilitas, dan kawasan konservasi. Hasil analisis AHP membantu pengambil keputusan meninjau usulan dan memantau rencana yang disetujui.','Peta tematik destinasi','WebGIS|AHP|Tata ruang','#c2f9d4'],
 ['TourCom','tourcom','Pemasaran','Rancang kampanye digital dan ukur kinerja promosi destinasi.','Ukur kinerja kampanye','Tim pemasaran memilih audiens, membagi anggaran ke kanal promosi, dan menjadwalkan konten. Setelah publikasi, tim membandingkan hasil dengan target kampanye.','Beranda TourCom','PESO|Kalender konten|CTR','#fed2ca'],
 ['TourDev','tourdev','Produk Wisata','Susun paket wisata dan hitung kelayakan biaya sebelum peluncuran.','Hitung titik impas paket wisata','Perancang produk mempelajari segmen pasar, menyusun jadwal perjalanan, dan menghitung biaya. Hasil uji pasar menjadi bahan evaluasi sebelum paket diluncurkan.','Simulasi keuangan produk wisata','Itinerari|Biaya|BEP','#feedb6'],
 ['TourLink','tourlink','Kemitraan','Petakan jaringan mitra dan nilai kesiapan program kolaborasi.','Pilih mitra program wisata','Pengelola destinasi menghubungkan pelaku usaha, kelompok masyarakat, dan pemerintah. Mereka mengusulkan kemitraan dan menilai hasil program dari sisi ekonomi, sosial, dan lingkungan.','Peta jaringan pemangku kepentingan','Jejaring|TBL|WSM','#ade2fd'],
 ['Tourism360','tourism360','Smart Tourism','Kelola reservasi dan kapasitas kunjungan melalui studi kasus wisata.','Atur kuota kunjungan','Wisatawan memilih destinasi dari katalog dwibahasa. Pengelola memantau reservasi dan kedatangan. Di Learning Lab, mahasiswa menguji keputusan pengelola melalui studi kasus.','Katalog destinasi wisata','Reservasi|Kapasitas|Learning Lab','#a9f5fc'],
 ['UrbanCap','urbancap','Analitik Kota','Amati pola keramaian dan tentukan waktu berkunjung ke Kota Tua Jakarta.','Cari waktu kunjungan yang lebih sepi','UrbanCap memadukan perkiraan keramaian dari kamera CCTV, informasi cuaca BMKG, serta pilihan transportasi. Pengunjung dapat mempertimbangkan kondisi kawasan sebelum berangkat.','Portal Kota Tua Jakarta','CCTV|AI|Mobilitas','#c9d2fd'],
 ['SmartTourism IoT','smart-tourism-iot','Internet of Things','Pantau sensor kawasan wisata dan uji aturan otomatis di Cisco Packet Tracer.','Uji aturan otomatis kawasan wisata','Sensor kepadatan, CO2, serta suhu dan kelembapan mengirim data lewat Wi-Fi ke Server IoT Wisata. Server menjalankan aturan JIKA MAKA untuk lampu, kipas, sirene, dan gerbang tiket RFID. Pengelola memantau semuanya dari portal web dan tablet petugas.','Portal web kawasan wisata di Packet Tracer','IoT|Sensor|RFID|Packet Tracer','#d3f6c0',{id:'smart-tourism-iot',full:'Simulasi lengkap'}],
 ['Kantor Destinasi','kantor-destinasi-network','Jaringan','Pisahkan jaringan kantor destinasi dengan VLAN dan batasi akses melalui ACL.','Periksa izin akses antar-VLAN','Setiap unit kerja berada di VLAN sendiri dan memperoleh alamat dari DHCP router. Router-on-a-stick menghubungkan antar-VLAN, sedangkan ACL menjaga komputer loket tiket dan Wi-Fi tamu agar tidak menjangkau jaringan administrasi.','Topologi kantor destinasi di Packet Tracer','VLAN|DHCP|ACL|Packet Tracer|Keamanan','#f6cde8',{id:'kantor-destinasi',full:'Simulasi lengkap'}],
 ['SIM Praktik Wisata','sim-praktik-wisata','Praktik SIM','Latih SQL reservasi, enkripsi data, dasbor KPI, dan alur ERP bertema wisata.','Ikuti pesanan sampai faktur','Empat modul memakai data fiktif bertema pariwisata: kueri SQL reservasi di tiga DBMS, hash kata sandi dan enkripsi data pribadi, dasbor KPI dengan OLAP, serta alur penawaran sampai pembayaran di Odoo 18.','Dasbor KPI kunjungan wisata','SQL|Database|Enkripsi|Dasbor|OLAP|ERP|Odoo|Faktur','#ffddb8',{id:'sim-praktik-wisata',full:'Modul lengkap',guide:['Panduan modul','sim-praktik-wisata#readme'],extra:['Dasbor KPI dan OLAP','dasbor/','grid']}]
].map(([name,repo,tag,desc,task,flow,screen,keywords,color,more={}],i)=>({name,repo,tag,desc,task,flow,screen,keywords,color,n:i+1,id:name.toLowerCase(),full:'Aplikasi lengkap',guide:['Alur sistem',repo+'/blob/main/docs/ALUR-SISTEM.md'],...more}));

const icons={
 bookmark:'<path d="M6 4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17l-6-4-6 4Z"/>',
 arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>',
 down:'<path d="M12 4v16m-6-6 6 6 6-6"/>',
 search:'<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5 5"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1.3"/><rect x="14" y="3" width="7" height="7" rx="1.3"/><rect x="3" y="14" width="7" height="7" rx="1.3"/><rect x="14" y="14" width="7" height="7" rx="1.3"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
 book:'<path d="M12 6c-3-2-6-2.5-10-2v15c4-.5 7 0 10 2 3-2 6-2.5 10-2V4c-4-.5-7 0-10 2Zm0 0v15"/>',
 external:'<path d="M6 18 18 6M7 6h11v11"/>',
 close:'<path d="m5 5 14 14M5 19 19 5"/>',menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
 github:'<path stroke="none" fill="currentColor" d="M12 .75a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2.14c-3.21.7-3.89-1.35-3.89-1.35-.52-1.34-1.28-1.69-1.28-1.69-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.74.4-1.25.74-1.54-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11.1 11.1 0 0 1 5.78 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.59.24 2.76.12 3.05.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.7.42.36.79 1.06.79 2.14v3.14c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .75"/>'
};
const icon=k=>`<svg aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`;
const save=a=>`<button class="save" type="button" data-id="${a.id}" aria-label="Simpan ${a.name}" aria-pressed="false" title="Simpan ${a.name}">${icon('bookmark')}</button>`;
function page(a){
 const base=a?'../':'./',path=a?a.id+'/':'',title=a?a.name+' · Karya Inovasi':'Karya Inovasi · Sistem Informasi Pariwisata';
 const desc=a?a.desc:'Jelajahi tujuh aplikasi web dan tiga simulasi praktik karya Yerik Afrianto Singgalen, lalu coba simulasi pengelolaan destinasi wisata.';
 const brand=`<a class="brand" aria-label="Karya Inovasi" href="${base}"><img width="38" height="42" src="${base}assets/mark.svg" alt="">Karya<span>Inovasi</span></a>`;
 const body=`<!doctype html>
<html lang="id"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title><meta name="description" content="${desc}"><meta name="theme-color" content="#007f75">
<link rel="canonical" href="${root}${path}"><meta property="og:image" content="${root}assets/nusantara.webp"><meta property="og:title" content="${title}"><meta property="og:description" content="${desc}">
<link rel="icon" href="${base}assets/mark.svg"><link rel="stylesheet" href="${base}style.css">
<script src="${base}portal.js" defer></script>${a?'<script defer src="../sim.js"></script>':''}
</head><body id="beranda">
<header><div class="wrap bar">${brand}
<nav id="nav" aria-label="Utama">
<a href="${base}#beranda" class="${a?'':'active'}">Beranda</a>
<a href="${base}#aplikasi" class="${a?'active':''}">Aplikasi</a>
<button data-open="panduan">Panduan</button><button data-open="tentang">Tentang</button>
</nav>
<div class="tools"><a class="saved" aria-label="Tersimpan" href="${base}#tersimpan">${icon('bookmark')}<span>Tersimpan</span><b hidden>0</b></a>
<a class="git" href="${git}karya-inovasi" target="_blank" rel="noopener" aria-label="GitHub Karya Inovasi">${icon('github')} GitHub ${icon('external')}</a>
<button id="menu" aria-label="Menu navigasi" aria-controls="nav" aria-expanded="false">${icon('menu')}</button></div></div></header>
<main>${a?detail(a):home()}</main>
<footer><div class="wrap">${brand}<small>© 2026 Yerik Afrianto Singgalen</small><button data-open="panduan">Panduan</button><button data-open="tentang">Tentang</button></div></footer>
<dialog id="panduan" aria-labelledby="help"><button class="close" aria-label="Tutup">${icon('close')}</button>
<h2 id="help">Panduan penggunaan</h2><ol>
<li>Cari nama atau topik di <a href="${base}#aplikasi">Direktori Aplikasi</a>, misalnya “reservasi”.</li>
<li>Pilih aplikasi lalu ubah nilai dalam simulasi. Hasil berubah seketika dengan data contoh.</li>
<li>Buka <strong>Alur sistem</strong> untuk mempelajari proses. Kode sumber dan petunjuk instalasi versi lengkap tersedia di GitHub.</li>
<li>Tekan ikon penanda pada kartu untuk menyimpan aplikasi di peramban ini. Buka <strong>Tersimpan</strong> untuk melihatnya kembali.</li></ol>
<p id="storage-note">Simulasi tidak membuat transaksi atau mengirim data ke server aplikasi.</p></dialog>
<dialog id="tentang" aria-labelledby="about"><button class="close" aria-label="Tutup">${icon('close')}</button><h2 id="about">Tentang Karya Inovasi</h2>
<p><strong>Yerik Afrianto Singgalen</strong> mengembangkan tujuh aplikasi web dan tiga simulasi praktik ini sebagai studi kasus sistem informasi manajemen di bidang pariwisata.</p>
<p>Portal ini menyediakan simulasi sederhana untuk pembelajaran. Versi lengkap aplikasi web membutuhkan server Laravel dan basis data, simulasi jaringan memerlukan Cisco Packet Tracer 9.0, dan modul praktik dijalankan di komputer sendiri sesuai panduan setiap proyek.</p>
<div class="qr"><img src="${base}assets/qr-karya-inovasi.png" width="112" height="112" alt="Kode QR portal"><div>Bagikan portal ini<br><a href="${base}assets/qr-karya-inovasi.png" download>Unduh kode QR</a></div></div></dialog>
<div id="notice" role="status"></div></body></html>`;
 mkdirSync('docs/'+path,{recursive:true});writeFileSync('docs/'+path+'index.html',body);
}
function home(){return `<section class="hero"><div class="wrap">
<div class="eyebrow"><i></i> Portal Karya Inovasi</div>
<h1>Sistem Informasi<br><span>Pariwisata</span></h1>
<p>Jelajahi tujuh aplikasi web dan tiga simulasi praktik, lalu coba latihan interaktif untuk mempelajari pengelolaan destinasi wisata.</p>
<div class="actions"><a class="primary" href="#aplikasi">Jelajahi Aplikasi ${icon('down')}</a><button class="secondary" data-open="panduan">${icon('book')} Panduan</button></div></div></section>
<section class="wrap catalog" id="aplikasi">
<div class="toolbar"><h2><span id="heading">Direktori Aplikasi</span> <output aria-label="Jumlah aplikasi">${apps.length}</output></h2>
<label class="search">${icon('search')}<input type="search" placeholder="Cari aplikasi atau topik..." aria-label="Cari aplikasi atau topik" maxlength="100" autocomplete="off"></label>
<div class="switch"><button aria-label="Tampilan kisi" title="Tampilan kisi" data-view="grid" aria-pressed="true">${icon('grid')}</button><button aria-label="Tampilan daftar" title="Tampilan daftar" data-view="list" aria-pressed="false">${icon('list')}</button></div></div>
<div id="cards">${apps.map(a=>`<article style="--tone:${a.color}" data-key="${a.keywords} ${a.task} ${a.flow}">
<div class="art"><img src="assets/app-${a.n}.webp" alt=""></div>${save(a)}
<div class="info"><small>${a.tag}</small><h3><a href="${a.id}/">${a.name}</a></h3><p>${a.desc}</p><span class="go">Coba simulasi ${icon('arrow')}</span></div></article>`).join('\n')}</div>
<div id="empty" hidden><h3></h3><p></p><a class="primary" href="#aplikasi">Lihat semua aplikasi</a></div>
<noscript>Aktifkan JavaScript untuk mencari, menyimpan, dan mencoba simulasi.</noscript></section>`}
function detail(a){
 const next=apps[a.n%apps.length];
 return `<div class="wrap detail"><a class="back" href="../#aplikasi">← &nbsp; Direktori Aplikasi</a>
 <div class="summary" style="--tone:${a.color}"><div class="art"><img src="../assets/app-${a.n}.webp" alt=""></div><div><small>${a.tag}</small><h1>${a.name}</h1><p>${a.desc}</p></div>${save(a)}</div>
 <div class="columns"><section class="panel"><div class="eyebrow"><i></i>Simulasi interaktif</div><h2>${a.task}</h2>
 <form id="demo" data-sim="${a.id}"><noscript>Aktifkan JavaScript untuk mencoba simulasi.</noscript></form>
 <div class="end"><span>Data contoh untuk latihan</span><button type="reset" form="demo">Atur ulang</button></div></section>
 <aside class="panel"><h2>${a.full}</h2><p>${a.flow}</p>
 <a class="preview" target="_blank" rel="noopener" href="../assets/screen-${a.n}.webp"><img src="../assets/screen-${a.n}.webp" alt="${a.screen}"><span>Perbesar tampilan asli ${icon('external')}</span></a>
 <div class="resources">${a.extra?`<a href="${a.extra[1]}">${icon(a.extra[2])} ${a.extra[0]}</a>`:''}<a href="${git}${a.guide[1]}" target="_blank" rel="noopener">${icon('book')} ${a.guide[0]}</a><a href="${git}${a.repo}" target="_blank" rel="noopener">${icon('github')} Kode sumber</a></div></aside></div>
 <div class="next"><a href="../#aplikasi">Semua aplikasi</a><a href="../${next.id}/">Berikutnya · ${next.name} →</a></div></div>`
}
page();apps.forEach(page);
writeFileSync('docs/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+['',...apps.flatMap(a=>a.extra?[a.id+'/',a.id+'/'+a.extra[1]]:[a.id+'/'])].map(p=>'<url><loc>'+root+p+'</loc></url>').join('')+'</urlset>');
