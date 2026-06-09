
const cookie=document.getElementById('cookie');
cookie.addEventListener('click',()=>{
 cookie.classList.add('broken');
 setTimeout(()=>{
   document.getElementById('card').classList.remove('hidden');
 },1500);
},{once:true});

function showFinal(){
 document.getElementById('final').classList.remove('hidden');
}
