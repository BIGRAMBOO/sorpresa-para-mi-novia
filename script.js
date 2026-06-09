const cookie=document.getElementById('cookie');
cookie.addEventListener('click',()=>{
 cookie.style.opacity='0';
 setTimeout(()=>{
   document.getElementById('voucher').classList.remove('hidden');
 },400);
},{once:true});

function showFinal(){
 document.getElementById('final').classList.remove('hidden');
}
