const params=new URLSearchParams(location.search);
const guest=params.get('to');
if(guest){document.getElementById('guest-cover').textContent=guest;}
const cover=document.getElementById('cover'), invitation=document.getElementById('invitation');
const audio=document.getElementById('bg-music'), musicButton=document.getElementById('music-toggle');
document.getElementById('open-invitation').addEventListener('click',()=>{
  cover.classList.add('hidden');invitation.classList.remove('hidden');musicButton.classList.remove('hidden');
  audio.play().catch(()=>{});
});
musicButton.addEventListener('click',()=>{if(audio.paused){audio.play().catch(()=>{});musicButton.textContent='♫';}else{audio.pause();musicButton.textContent='Ⅱ';}});
const target=new Date('2026-12-21T08:00:00+07:00').getTime();
function tick(){let diff=Math.max(0,target-Date.now());const vals={days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};for(const [id,val] of Object.entries(vals))document.getElementById(id).textContent=val;}
tick();setInterval(tick,1000);
document.getElementById('rsvp-form').addEventListener('submit',e=>{e.preventDefault();alert('Formulir tampilan sudah berjalan, tetapi penyimpanan RSVP belum dihubungkan. Hubungkan ke Google Forms atau database agar data tersimpan.');});
