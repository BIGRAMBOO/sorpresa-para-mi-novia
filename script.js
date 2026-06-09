
document.getElementById('cookie').addEventListener('click',()=>{
 document.getElementById('cookie').classList.add('broken');
 setTimeout(()=>document.getElementById('voucher').classList.remove('hidden'),1200);
},{once:true});

function showFinal(){
 document.getElementById('final').classList.remove('hidden');
}
