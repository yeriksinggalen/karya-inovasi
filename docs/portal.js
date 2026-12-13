const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const menu = $('#menu');
function setMenu(open){
  menu.setAttribute('aria-expanded',open);
  $('#nav').classList.toggle('open',open);
}
menu.onclick=()=>setMenu(menu.getAttribute('aria-expanded')!=='true');
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape') setMenu(false)});
all('[data-open]').forEach(el=>el.onclick=()=>document.getElementById(el.dataset.open).showModal());
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.onclick=e=>{if(e.target===d || e.target.closest('a')) d.close()};
});
const prefix='karya-inovasi:v1:';
function read(key){try{return localStorage.getItem(prefix+key)}catch{return null}}
function write(key,value){
  try{localStorage.setItem(prefix+key,value)}
  catch{notify('Penyimpanan dibatasi. Pilihan hanya berlaku di halaman ini.')}
}
let timer;
function notify(message){
  $('#notice').textContent=message;
  clearTimeout(timer);
  timer=setTimeout(()=>$('#notice').textContent='',2800);
}
const saved=new Set((read('saved')||'').split(',').filter(Boolean));
const catalog=$('#aplikasi'), search=$('input[type="search"]');
const favorites=()=>location.hash==='#tersimpan';
function refresh(){
  const badge=$('.saved b');
  badge.textContent=saved.size;
  badge.hidden=!saved.size;
  all('.save').forEach(button=>{
    const chosen=saved.has(button.dataset.id);
    button.setAttribute('aria-pressed',chosen);
    const name=button.parentNode.querySelector('h3,h1').textContent;
    button.title=(chosen?'Hapus dari tersimpan · ':'Simpan ')+name;
    button.setAttribute('aria-label',button.title);
  });
  if(!catalog) return;
  const only=favorites(), terms=search.value.toLowerCase().trim().split(/\s+/);
  $('#heading').textContent=only?'Tersimpan':'Direktori Aplikasi';
  $('.saved').classList.toggle('active',only);
  $('.saved').href=only?'#aplikasi':'#tersimpan';
  let count=0;
  all('article').forEach(card=>{
    const text=(card.textContent+' '+card.dataset.key).toLowerCase();
    card.hidden=(only&&!saved.has(card.querySelector('.save').dataset.id))||!terms.every(t=>text.includes(t));
    if(!card.hidden) count++;
  });
  $('.toolbar output').textContent=count;
  $('#empty').hidden=!!count;
  const noSaved=only&&!saved.size;
  $('#empty h3').textContent=noSaved?'Belum ada aplikasi tersimpan':'Aplikasi tidak ditemukan';
  $('#empty p').textContent=noSaved?'Tekan ikon penanda pada kartu aplikasi yang ingin disimpan.':'Coba kata lain atau lihat semua aplikasi.';
  all('nav a').forEach((el,i)=>el.classList.toggle('active',!only && i===Number(location.hash==='#aplikasi')));
}
all('.save').forEach(button=>button.onclick=()=>{
  const id=button.dataset.id;
  if(saved.delete(id)) notify('Dihapus dari daftar tersimpan');
  else{saved.add(id);notify('Aplikasi disimpan')}
  write('saved',[...saved].join(','));
  refresh();
});
if(catalog){
  function view(mode){
    $('#cards').classList.toggle('list',mode==='list');
    all('[data-view]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.view===mode));
  }
  view(read('view')||'grid');
  all('[data-view]').forEach(btn=>btn.onclick=()=>{
    view(btn.dataset.view);write('view',btn.dataset.view);
  });
  search.oninput=refresh;
  $('#empty a').onclick=()=>{search.value='';refresh()};
  function route(){
    search.value='';refresh();
    if(favorites()||location.hash==='#aplikasi') catalog.scrollIntoView();
  }
  window.addEventListener('hashchange',route);
  if(favorites()) route();
}
function restore(){
  saved.clear();
  (read('saved')||'').split(',').filter(Boolean).forEach(id=>saved.add(id));
  refresh();
}
window.addEventListener('storage',restore);
window.addEventListener('pageshow',e=>{if(e.persisted)restore()});
refresh();
