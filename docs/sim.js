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
