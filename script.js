const $=s=>document.querySelector(s);
// salju
const cv=$('#snow'),cx=cv.getContext('2d');let W,H,fl=[];
function resz(){W=cv.width=innerWidth;H=cv.height=innerHeight}
resz();addEventListener('resize',resz);
for(let i=0;i<(innerWidth<600?60:120);i++)fl.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*2.8+.8,v:Math.random()*.9+.35,s:Math.random()*6});
(function f(){cx.clearRect(0,0,W,H);cx.fillStyle='rgba(255,255,255,.88)';for(const o of fl){o.y+=o.v;o.s+=.015;o.x+=Math.sin(o.s)*.6;if(o.y>H+5){o.y=-5;o.x=Math.random()*W}cx.beginPath();cx.arc(o.x,o.y,o.r,0,7);cx.fill()}requestAnimationFrame(f)})();
// musik
const audio=$('#bgm');let mute=false;
$('#mu').onclick=()=>{mute=!mute;audio.muted=mute;document.body.classList.toggle('mute',mute)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)audio.pause();else if($('#gate').classList.contains('gone'))audio.play().catch(()=>{})});
$('#open').onclick=()=>{$('#gate').classList.add('gone');audio.volume=.5;audio.play().catch(()=>{});onOpen()};
function burst(x,y,ch='✦'){for(let k=0;k<9;k++){const s=document.createElement('span');s.className='bt';s.textContent=ch;s.style.left=x+'px';s.style.top=y+'px';const a=Math.random()*6.28,r=40+Math.random()*55;s.style.setProperty('--x',Math.cos(a)*r+'px');s.style.setProperty('--y',Math.sin(a)*r+'px');document.body.append(s);setTimeout(()=>s.remove(),900)}}
// jam
const hm=()=>new Date().toLocaleTimeString('id-ID',{hour:'2-digit',minute:'2-digit'}).replace('.',':');
$('#tm').textContent=hm();
$('#dt').textContent=new Date().toLocaleDateString('id-ID',{weekday:'long',day:'numeric',month:'long'});
// chat
const M=$('#msgs'),C=$('#chips'),sleep=ms=>new Promise(r=>setTimeout(r,ms));
function el(c,h){const d=document.createElement('div');d.className=c;d.innerHTML=h;return d}
const down=()=>M.scrollTo({top:M.scrollHeight,behavior:'smooth'});
async function say(h,o={}){const t=el('b ty','<i></i><i></i><i></i>');M.append(t);down();$('#stt').textContent='sedang mengetik…';
 await sleep((o.wait||500)+Math.min(h.length*9,1300));t.remove();$('#stt').textContent='online';
 M.append(el('b '+(o.cls||''),h+(o.cls=='st'?'':`<span class="tm2">${hm()}</span>`)));down()}
function me(t){M.append(el('me',t));down()}
function chips(l){C.innerHTML='';l.forEach(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=async()=>{C.innerHTML='';me(t);await f()};C.append(b)});down()}
const tree=lit=>`<svg viewBox="0 0 200 240" width="${lit?190:130}"><g fill="#2f8a4e" stroke="#1d5c34" stroke-width="3" stroke-linejoin="round"><path d="M100 24 L146 98 L54 98Z"/><path d="M100 62 L160 150 L40 150Z"/><path d="M100 110 L176 210 L24 210Z"/></g><rect x="88" y="210" width="24" height="24" rx="3" fill="#8a5a34"/><path d="M100 2l5 13 13 1-10 8 4 13-12-7-12 7 4-13-10-8 13-1z" fill="#f2c14e"/>${[[100,76],[78,126],[124,130],[62,180],[108,174],[146,188],[86,92],[134,160]].map(p=>`<circle class="bulb" cx="${p[0]}" cy="${p[1]}" r="7"/>`).join('')}</svg>`;
const done={l:0,g:0,t:0};
async function onOpen(){await sleep(500);await say('Halo cantik.! 👋');await say('Natal tahun ini aku gabisa kasih hadiah yang besar');
 await say('Jadi aku bikinin ini aja ya. semoga kamu suka');await say(tree(0),{cls:'st'});menu()}
function menu(){const o=[];if(!done.l)o.push(['Hadiah apa?',letter]);if(!done.g)o.push(['Main game 🎁',game]);if(!done.t)o.push(['Nyalain lampu pohon ✨',lights]);o.length?chips(o):finale()}
async function letter(){done.l=1;await say('Oke, ini ya…');
 await say(`<p>Cantikkk,</p>
<p>Makasih ya udah bertahan sama aku sejauhhhh ini. Thank you for staying by my side all this time, dari Christmas tahun lalu sampai akhirnya kita bisa celebrate Christmas and New Year together again this year.</p>
<p>Janji ya, stay healthy and happy terus sama aku, biar kita masih bisa celebrate Christmas berikutnya bareng-bareng. Semoga di Christmas tahun ini dan menyambut New Year yang baru, cantikku selalu dilimpahi rezeki, endless happiness, dan segala hal baik yang selama ini kamu harapkan.</p>
<p>May life always be kind to you, and may we have many more Christmases to celebrate together.</p>
<p>Merry Christmas, my pretty girl!<br>— Mahen</p>`,{cls:'hw',wait:900});
 await say('habis ini aku punya game dan juga nyalain lampu pohon natal');menu()}
const IT=[['🎁',1],['🎁',1],['🔔',2],['⭐',3]];
function play(){return new Promise(res=>{const d=el('b gm',`<div class="hd"><span>Tangkap hadiahnya!</span><span><b id="tl">20</b>s · <b id="sk">0</b> poin</span></div><div id="field"></div><button class="go">Mulai</button>`);M.append(d);down();
 const f=d.querySelector('#field'),go=d.querySelector('.go');let sc=0,tl=20,t1,t2;
 const drop=()=>{const[e,p]=IT[Math.floor(Math.random()*IT.length)],b=document.createElement('button');b.className='g';b.textContent=e;b.style.left=Math.random()*Math.max(10,f.clientWidth-54)+'px';b.style.setProperty('--h',f.clientHeight+60+'px');b.style.animationDuration=(2+Math.random()*1.8)+'s';
  b.onpointerdown=ev=>{sc+=p;d.querySelector('#sk').textContent=sc;burst(ev.clientX,ev.clientY,'+'+p);b.remove()};b.onanimationend=()=>b.remove();f.append(b)};
 go.onclick=()=>{go.style.display='none';t1=setInterval(()=>{d.querySelector('#tl').textContent=--tl;if(tl<=0){clearInterval(t1);clearInterval(t2);f.innerHTML='';res(sc)}},1000);t2=setInterval(drop,550);drop()}})}
async function game(){done.g=1;await say('Siap? Ketuk hadiah yang jatuh, waktunya 20 detik!');const s=await play();
 await say(s>=30?`${s} poin!! gila sih kamu jago banget 🎉`:s>=15?`${s} poin, mantap! 🎉`:`${s} poin. hehe, nggak apa-apa, yang penting seru`);menu()}
async function lights(){done.t=1;await say('Pohonnya masih gelap nih. Bantuin nyalain dong, coba pencetin bola-bolanya');
 await new Promise(res=>{const d=el('b st',tree(1));M.append(d);down();let n=0;d.querySelectorAll('.bulb').forEach(b=>b.onclick=ev=>{if(b.classList.contains('on'))return;b.classList.add('on');burst(ev.clientX,ev.clientY);if(++n==8)setTimeout(res,500)})});
 await say('Nyala semuaa ✨ cantik ya');menu()}
async function finale(){await say('Udah kebuka semua ya…');await say('sekali lagi: Selamat Natal, Shayla ❤️');await say('makasih udah jadi anak baik. sampai ketemu tahun depan!');
 chips([['Makasih jugaa gantenggg! 🥰',async()=>{await say('hehe sama-sama cantikkk')}]])}
