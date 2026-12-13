const form=document.querySelector('#demo');
const num=n=>n.toLocaleString('id-ID',{maximumFractionDigits:2});
const rupiah=n=>'Rp'+num(n);
const field=(label,min,max,value,step=1,unit='')=>({label,min,max,value,step,unit});
const select=(label,options)=>({label,options});
const sites=[
  ['Candi Borobudur','candi-borobudur','Amati susunan stupa dan relief pada dinding candi.',50000],
  ['Gunung Bromo','gunung-bromo','Perhatikan bentuk kaldera dan lautan pasir di kaki gunung.',35000],
  ['Danau Toba','danau-toba-samosir','Amati perbukitan di sekitar danau dan Pulau Samosir.',20000]
];
function rank(rows,weight,label){
  const scores=rows.map(([name,x,y])=>[name,(x*weight+y*(100-weight))/100]).sort((a,b)=>b[1]-a[1]);
  const title=scores[0][1]===scores[1][1]?'Skor seimbang':scores[0][0];
  return [title,label+rows.map(([name,x,y])=>` ${name} (${x}, ${y})`).join(' dan')+'. Skor akhir merupakan jumlah nilai setiap kriteria dikalikan bobotnya.',
    scores.map(([name,val])=>`<div class="score">${name}<b>${num(val)} / 100</b></div><progress value="${val}" max="100" aria-label="${name}"></progress>`).join('')];
}
const demos={
  nusantaraxr:{
    intro:'Pilih objek wisata untuk melihat foto dan petunjuk pengamatan. Ubah jumlah pengunjung untuk menghitung biaya masuk.',
    fields:[select('Destinasi',sites.map(s=>s[0])),field('Pengunjung',1,12,2,1,' orang')],
    run(i,n){
      const [name,img,hint,price]=sites[i];
      return [rupiah(n*price),`${n} tiket × ${rupiah(price)}. Harga simulasi, tanpa pemesanan atau pembayaran.`,
        `<figure><img src="../assets/${img}.webp" alt="${name}"><figcaption>${hint}</figcaption></figure>`];
    }
  },
  geotour:{
    intro:'Dua lokasi memiliki akses jalan dan fasilitas yang berbeda. Ubah prioritas untuk melihat pengaruhnya terhadap peringkat. Latihan ini menyederhanakan tahap pembobotan pada analisis spasial.',
    fields:[field('Bobot akses jalan',0,100,60,5,'%')],
    run(w){return rank([['Bukit Asri',90,50],['Teluk Indah',60,80]],w,`Bobot fasilitas ${100-w}%. Nilai akses dan fasilitas masing-masing lokasi adalah`)}
  },
  tourcom:{
    intro:'Sebuah iklan paket wisata mengarahkan pengunjung ke halaman reservasi. Berapa persen tayangan yang menghasilkan klik?',
    fields:[field('Tayangan',1000,50000,12000,1000),field('Klik',0,1000,360,10),field('Biaya iklan',50000,2000000,450000,50000,'Rp')],
    run(v,c,cost){return [num(c/v*100)+'% CTR',`Rasio klik = ${num(c)} klik ÷ ${num(v)} tayangan × 100%. `+(c?'Biaya per klik sebesar '+rupiah(cost/c)+'.':'Biaya per klik belum bisa dihitung.')]}
  },
  tourdev:{
    intro:'Satu tur memiliki biaya tetap untuk kendaraan dan pemandu. Biaya makan dan tiket bertambah untuk setiap peserta. Berapa tiket yang perlu terjual agar tur tidak rugi?',
    fields:[field('Biaya tetap',500000,5000000,1500000,100000,'Rp'),field('Biaya per peserta',50000,300000,125000,5000,'Rp'),field('Harga jual per tiket',75000,600000,250000,5000,'Rp')],
    run(f,c,p){
      if(p<=c)return ['Belum bisa impas','Harga jual harus lebih tinggi dari biaya per peserta agar ada sisa untuk menutup biaya tetap.'];
      const n=Math.ceil(f/(p-c));
      return [n+' peserta',`Setiap tiket menyumbang ${rupiah(p-c)} untuk biaya tetap. Bagi ${rupiah(f)} dengan nilai ini lalu bulatkan ke atas. Dengan ${n} peserta, sisa setelah biaya adalah ${rupiah(n*(p-c)-f)}.`];
    }
  },
  tourlink:{
    intro:'Bandingkan dua calon mitra desa wisata dengan metode jumlah tertimbang (WSM). Tentukan seberapa penting pelibatan warga dibandingkan kesiapan operasional.',
    fields:[field('Bobot pelibatan warga',0,100,65,5,'%')],
    run(w){return rank([['Koperasi Desa',95,65],['Operator Tur',65,95]],w,`Bobot kesiapan operasional ${100-w}%. Skor pelibatan warga dan kesiapan mitra adalah`)}
  },
  tourism360:{
    intro:'Pengelola menerima permintaan kunjungan rombongan. Periksa apakah seluruh anggota bisa masuk pada sesi yang sama.',
    fields:[field('Kuota sesi',50,500,200,10),field('Tiket terpesan',0,500,165,5),field('Anggota rombongan',1,80,25)],
    run(cap,used,n){
      const left=cap-used,percent=(used+n)/cap*100;
      return [left<0?'Kuota sudah terlampaui':n<=left?'Rombongan bisa masuk':'Pilih sesi lain',left<0?`Pesanan awal melebihi kuota sebanyak ${-left} tiket. Sesuaikan kuota atau jadwal.`:`Tersedia ${left} tempat. `+(left>=n?`Setelah reservasi, tersisa ${left-n} tempat.`:`Rombongan memerlukan ${n-left} tempat tambahan.`),
        `<div class="score">Kapasitas yang dibutuhkan<b>${num(percent)}%</b></div><progress max="100" value="${Math.min(100,percent)}" aria-label="Kebutuhan kuota"></progress>`];
    }
  },
  urbancap:{
    intro:'Bandingkan perkiraan jumlah pengunjung pada empat jam pengamatan. Seluruh angka merupakan data latihan dan tidak terhubung ke kamera langsung.',
    fields:[select('Lokasi',['Taman Fatahillah','Museum Wayang','Kali Besar']),select('Hari',['Hari kerja','Akhir pekan'])],
    run(site,day){
      const values=[[[42,98,151,86],[106,232,287,172]],[[30,85,62,21],[84,130,150,71]],[[44,34,78,140],[89,103,119,209]]][site][day];
      const times=['09.00','11.00','13.00','15.00'];
      const low=Math.min(...values);
      return [times[values.indexOf(low)]+' WIB',`Pada jam ini jumlah pengunjung paling sedikit, yaitu ${low} orang. Bandingkan dengan jam tersibuk yang mencapai ${Math.max(...values)} orang.`,
        values.map((v,i)=>`<div class="score">${times[i]}<b>${v} orang</b></div><progress max="300" value="${v}" aria-label="${times[i]}"></progress>`).join('')];
    }
   },
  'smart-tourism-iot':{
    intro:'Ubah kondisi di kawasan wisata. Server IoT Wisata menjalankan enam aturan JIKA MAKA lalu mengubah status lampu, kipas, sirene, dan gerbang. Latihan ini memakai batas alarm CO2 1.000 ppm sebagai contoh.',
    fields:[select('Sensor Kepadatan',['Ada pengunjung','Sepi']),field('Kadar CO2',400,2000,650,50,' ppm'),select('Kartu tiket RFID',['Card ID 1001','Card ID 1002','Card ID 2026'])],
    run(crowd,co2,card){
      const busy=crowd===0,alarm=co2>=1000,valid=card===0,rules=[busy?1:2,alarm?3:4,valid?5:6];
      const tile=(name,state,on,rule)=>`<div class="${on?'on':''}">${name}<b>${state}</b>Aturan ${rule}</div>`;
      return [alarm?'Sirene peringatan berbunyi':valid?'Gerbang terbuka':'Gerbang tetap terkunci',
        `Aturan yang berjalan: ${rules.join(', ')}. `+(alarm?`Kadar CO2 ${num(co2)} ppm melewati batas alarm, jadi kipas dipercepat dan sirene berbunyi. `:`Kadar CO2 ${num(co2)} ppm masih di bawah batas alarm. `)+(valid?'Card ID 1001 terdaftar sebagai tiket valid.':'Card ID ini tidak terdaftar, jadi pembaca RFID menandainya tidak valid.'),
        `<div class="states">${tile('Lampu Pintar',busy?'Menyala penuh':'Redup',busy,rules[0])}${tile('Kipas Ventilasi',alarm?'Cepat':'Pelan',alarm,rules[1])}${tile('Sirene',alarm?'Berbunyi':'Mati',alarm,rules[1])}${tile('Gerbang Pintar',valid?'Terbuka':'Terkunci',valid,rules[2])}</div>`];
    }
  },
  'kantor-destinasi':{
    intro:'Router Kantor memeriksa paket yang masuk dari setiap VLAN. Pilih perangkat asal, tujuan, dan layanan. ACL dibaca dari atas ke bawah, dan baris pertama yang cocok menentukan hasilnya.',
    fields:[select('Dari',['PC Admin','PC Pemasaran','PC Loket Tiket','Tablet Tamu']),select('Ke',['PC Admin','PC Pemasaran','PC Loket Tiket','Tablet Tamu','Server Kantor','Internet']),select('Layanan',['Ping (ICMP)','Web portal (HTTP)','Nama domain (DNS)'])],
    run(from,to,svc){
      const hosts=[['PC Admin',10,'192.168.10.11'],['PC Pemasaran',20,'192.168.20.11'],['PC Loket Tiket',30,'192.168.30.11'],['Tablet Tamu',40,'192.168.40.11'],['Server Kantor',99,'192.168.99.10'],['Internet',0,'alamat publik']];
      const [src,sv,sip]=hosts[from],[dst,dv,dip]=hosts[to],server=to===4;
      if(from===to)return ['Pilih tujuan lain','Perangkat asal dan tujuan sama, sehingga paket tidak melewati router.'];
      if(svc&&!server&&!(svc===1&&dv===0))return ['Layanan tidak tersedia',svc===2?'Layanan DNS kantor ada di Server Kantor 192.168.99.10. Pilih Server Kantor sebagai tujuan.':'PC di kantor tidak menjalankan web server. Pilih Server Kantor atau Internet sebagai tujuan.'];
      const internal=v=>v>0;
      const acls={
        30:['LOKET-MASUK',(s,d)=>[['deny ip 192.168.30.0 0.0.0.255 192.168.10.0 0.0.0.255',d===10],['permit ip any any',true]]],
        40:['TAMU-MASUK',(s,d,p,toServer)=>[['permit udp any any eq bootps',false],['permit udp 192.168.40.0 0.0.0.255 host 192.168.99.10 eq domain',toServer&&p===2],['permit tcp 192.168.40.0 0.0.0.255 host 192.168.99.10 eq www',toServer&&p===1],['deny ip 192.168.40.0 0.0.0.255 192.168.0.0 0.0.255.255',internal(d)],['permit ip any any',true]]]
      };
      function check(s,d,p,toServer,label){
        if(!acls[s])return {ok:true,html:`<div class="table"><div>${label} · G0/0/0.${s||'internet'}<span>tanpa ACL</span></div><div>Router langsung meneruskan paket</div></div>`};
        const [name,make]=acls[s],lines=make(s,d,p,toServer),hit=lines.findIndex(l=>l[1]),ok=lines[hit][0].startsWith('permit');
        return {ok,name,line:hit+1,html:`<div class="table"><div>${label} · ${name}<span>G0/0/0.${s} arah masuk</span></div>`+lines.map(([text],i)=>`<div class="${i===hit?(ok?'hit':'deny'):i>hit?'skip':''}"><code>${text}</code><span>${i===hit?'cocok':i<hit?'tidak cocok':'tidak diperiksa'}</span></div>`).join('')+'</div>'};
      }
      const go=check(sv,dv,svc,server,'Permintaan');
      if(!go.ok)return ['Ditolak',`Paket dari ${src} (${sip}) ditolak saat masuk ke router, pada baris ${go.line} ACL ${go.name}. ${dst} tidak pernah menerima paket ini.`,go.html];
      const back=dv===0?{ok:true,html:''}:check(dv,sv,-1,false,'Balasan');
      if(!back.ok)return ['Balasan ditolak',`Permintaan sampai ke ${dst} (${dip}), tetapi balasannya ditolak ACL ${back.name} baris ${back.line}. Bagi ${src}, komunikasi tetap gagal karena balasan tidak pernah tiba.`,go.html+back.html];
      return ['Diizinkan',`${src} dapat berkomunikasi dengan ${dst} (${dip}). `+(acls[sv]?`Paket cocok dengan baris ${go.line} ACL ${go.name}.`:`Subinterface G0/0/0.${sv} tidak memasang ACL.`),go.html+back.html];
    }
  },
  'sim-praktik-wisata':{
    intro:'Biro perjalanan fiktif memesan layanan untuk rombongan. Ubah jumlah layanan dan pilih tahap dokumen di Odoo 18. Pajak memakai lokalisasi Indonesia, yaitu PPN 12% atas DPP nilai lain 11/12 sehingga tarif efektifnya 11%. Nilai awal sama dengan hasil uji pada modul ERP.',
    fields:[field('Snorkeling Bunaken · Rp350.000',0,30,12,1,' orang'),field('Diving bersertifikat · Rp900.000',0,10,4,1,' orang'),field('Transfer bandara · Rp250.000',0,6,2,1,' kali'),select('Tahap dokumen',['Penawaran','Pesanan penjualan','Faktur','Pembayaran'])],
    run(a,b,c,step){
      const lines=[['Snorkeling Bunaken',a*350000],['Diving bersertifikat',b*900000],['Transfer bandara',c*250000]].filter(l=>l[1]),dpp=lines.reduce((t,l)=>t+l[1],0);
      if(!dpp)return ['Belum ada layanan','Tambahkan minimal satu layanan untuk membuat penawaran.'];
      const ppn=Math.round(dpp*.11),total=dpp+ppn;
      const stages=[['Penawaran','S00001 berstatus draf dan dapat dikirim ke pelanggan.'],['Pesanan penjualan','Penawaran dikonfirmasi menjadi pesanan S00001 yang siap difakturkan.'],['Faktur','Faktur INV/2026/00001 diposting ke jurnal dan menunggu pembayaran.'],['Pembayaran','Pembayaran penuh dicatat. Faktur INV/2026/00001 lunas dengan sisa tagihan Rp0.']];
      const flow=`<div class="steps">${stages.map(([name],i)=>`<span class="${i<step?'done':i===step?'now':''}">${name}</span>`).join('')}</div>`;
      const journal=step<2?'':`<div class="table"><div>Jurnal faktur<span>debit · kredit</span></div><div>Piutang usaha<span>${rupiah(total)} · Rp0</span></div>`+lines.map(([name,v])=>`<div>Penjualan ${name}<span>Rp0 · ${rupiah(v)}</span></div>`).join('')+`<div>PPN keluaran<span>Rp0 · ${rupiah(ppn)}</span></div></div>`;
      return [rupiah(total),`${rupiah(dpp)} sebelum pajak ditambah PPN ${rupiah(ppn)}. ${stages[step][1]}`,flow+journal];
    }
  }
};
const sim=demos[form.dataset.sim];
form.innerHTML=`<p>${sim.intro}</p>`+sim.fields.map((f,i)=>`<label for="param${i}">${f.label}${f.options?'':'<span></span>'}</label>`+
 (f.options?`<select id="param${i}">${f.options.map((s,n)=>`<option value="${n}">${s}</option>`).join('')}</select>`:
 `<input id="param${i}" type="range" min="${f.min}" max="${f.max}" step="${f.step}" value="${f.value}">`)).join('')+
 '<div id="results" aria-live="polite"></div>';
function update(){
  const values=sim.fields.map((f,i)=>{
    const input=document.getElementById('param'+i),v=Number(input.value);
    if(!f.options){
      const text=f.unit==='Rp'?rupiah(v):num(v)+f.unit;
      input.previousElementSibling.querySelector('span').textContent=text;
      input.setAttribute('aria-valuetext',text);
    }
    return v;
  });
  const [title,desc,chart='']=sim.run(...values);
  document.getElementById('results').innerHTML=`<div class="result"><small>Hasil simulasi</small><h3>${title}</h3><p>${desc}</p></div>${chart}`;
}
form.oninput=update;
form.onreset=()=>requestAnimationFrame(update);
form.onsubmit=e=>e.preventDefault();
update();
