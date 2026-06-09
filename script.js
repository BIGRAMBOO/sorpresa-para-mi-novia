
const cookie=document.getElementById('cookie');

cookie.addEventListener('click',()=>{
 cookie.classList.add('break');

 setTimeout(()=>{
   document.getElementById('welcome').classList.add('hidden');
   document.getElementById('voucher').classList.remove('hidden');
 },800);
},{once:true});

function showFinal(){
 document.getElementById('voucher').classList.add('hidden');
 document.getElementById('final').classList.remove('hidden');
}
