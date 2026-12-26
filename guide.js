const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
function device(index){
 all('.tabs button').forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 all('#paths ol').forEach((o,i)=>o.hidden=i!==index)
}
all('.tabs button').forEach((b,i)=>b.onclick=()=>device(i));device(0);
all('.sample button').forEach(b=>b.onclick=async()=>{
 const p=b.previousElementSibling;
 try{await navigator.clipboard.writeText(p.innerText);b.textContent='복사 완료'}catch{window.getSelection().selectAllChildren(p);b.textContent='직접 복사하세요'}
 setTimeout(()=>b.textContent='문구 복사',2500)
});
const input=$('input'),out=$('#output'),result=$('#result'),canvas=$('canvas'),save=$('#output a');
function clearOutput(){out.hidden=true;canvas.width=0;save.removeAttribute('href');result.textContent=''}
input.oninput=clearOutput;
$('#output button').onclick=()=>{input.value='';clearOutput();input.focus()};
$('form').onsubmit=e=>{
 e.preventDefault();clearOutput();
 const m=input.value.trim().match(/^(?:https:\/\/)?t\.me\/(\+[\w-]{6,128}|joinchat\/[\w-]{6,128}|[a-zA-Z]\w{3,31})\/?$/i);
 if(!m||/^\+\d+$/.test(m[1])||/^(proxy|socks|share|login|joinchat|addstickers|confirmphone)$/i.test(m[1])){result.textContent='t.me/사용자명 또는 t.me/+초대코드 형식의 주소를 입력하세요.';return}
 const q=new QRCode(-1,0);q.addData('https://t.me/'+m[1]);q.make();
 const size=12;canvas.width=canvas.height=(q.modules.length+8)*size;
 const c=canvas.getContext('2d');c.fillStyle='white';c.fillRect(0,0,canvas.width,canvas.height);c.fillStyle='black';
 q.modules.forEach((row,y)=>row.forEach((on,x)=>{if(on)c.fillRect((x+4)*size,(y+4)*size,size,size)}));
 save.href=canvas.toDataURL();out.hidden=false;
 result.textContent=(/^(\+|joinchat\/)/i.test(m[1])?'초대 링크':'공개 사용자명')+' 형식입니다. 실제 대상과 가입 가능 여부는 텔레그램에서 확인하세요.'
};
function scrollState(){
 if(!$('#progress'))return;
 $('#progress').style.width=100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)+'%';
 const sections=all('article section'),index=Math.max(0,sections.filter(s=>s.getBoundingClientRect().top<170).length-1);
 for(const sel of ['nav a','.toc a'])all(sel).forEach((a,i)=>a.classList.toggle('current',i===index))
}
addEventListener('scroll',scrollState,{passive:true});scrollState()
