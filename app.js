{
const $=s=>document.querySelector(s), quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
const espera=ms=>new Promise(r=>setTimeout(r,quieto?0:ms));
const MATERIAL=['Cerámica','Acero','Oro'], TOTAL=ALBUM.length;
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
const ruta=c=>`img/c/${c.n}.webp`, frase=c=>c.t.join(' ');
const oscuro=(h,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(h.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const guarda=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}, lee=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}};

/* ---------- El cromo ---------- */
const cromo=c=>`<div class="cromo r${c.r}" style="--f:${c.f[1]};--ct:${c.tinta}" role="img" aria-label="${esc(frase(c)+'. '+c.d+' Idea de @'+c.u+'. '+MATERIAL[c.r]+'.')}"><img src="${ruta(c)}" alt="" decoding="async"><div class="tt">${c.t.map(esc).join('<br>')}</div><div class="dd">${esc(c.d)}</div><div class="pp"><span>Idea de @${esc(c.u)}</span><span>${c.n}/${TOTAL}</span></div></div><div class="brillo"></div><div class="barrido"></div>`;

/* ---------- Sonido, generado al momento ---------- */
let ac,ruido,suena=lee('s27-sonido',true);
function audio(){if(!suena)return;try{ac??=new AudioContext();ac.resume();if(!ruido){ruido=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=ruido.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*(Math.random()<.35?1:.25)}return ac}catch{}}
function soplo(f0,f1,dur,vol){const a=audio();if(!a)return;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime;s.buffer=ruido;f.type='bandpass';f.Q.value=.8;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+dur);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+dur*.2);g.gain.exponentialRampToValueAtTime(.0001,t+dur);s.connect(f).connect(g).connect(a.destination);s.start(t,Math.random()*.4);s.stop(t+dur)}
function nota(hz,en,dur,vol=.1,tipo='sine'){const a=audio();if(!a)return;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+en;o.type=tipo;o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+dur);o.connect(g).connect(a.destination);o.start(t);o.stop(t+dur)}
// cada material suena a lo que es: cerámica seca, acero que vibra, oro que se queda en el aire
const golpe=c=>{soplo(700,2600,.24,.22);if(c.r==0)[820,1870].forEach((h,i)=>nota(h,.30,.16-.05*i,.09));if(c.r==1)[1046,2830,5210].forEach((h,i)=>nota(h,.30,1.1-.25*i,.075/(i+1)));if(c.r==2)[523.3,784,1046.5,1568,2093].forEach((h,i)=>{nota(h,.28+i*.075,2.2,.07);nota(h*2.76,.28+i*.075,.7,.014)})};
function pintaSonido(){const b=$('#sonido');b.setAttribute('aria-pressed',suena);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/>${suena?'<path d="M15.5 9.2a4 4 0 0 1 0 5.6M18.2 6.6a7.7 7.7 0 0 1 0 10.8"/>':'<path d="M16 9.7l4.6 4.6M20.6 9.7L16 14.3"/>'}</svg>`}
$('#sonido').onclick=()=>{suena=!suena;guarda('s27-sonido',suena);pintaSonido();if(suena)nota(1046,0,.5)};pintaSonido();

/* ---------- Álbum. Se guarda por respuesta, así un cambio de número no lo rompe ---------- */
let tengo=lee('s27-coleccion',null);
if(!tengo){tengo={};const v=lee('s27-album',{});CROMOS.forEach((c,i)=>{const k=+v[(i*19)%48+1];if(k)tengo[c.id]=k});if(Object.keys(tengo).length)guarda('s27-coleccion',tengo)}
const veces=c=>+tengo[c.id]||0, cuantos=()=>ALBUM.filter(veces).length;
function pintaAlbum(){
  const n=cuantos(),q=TOTAL-n;$('#cuenta').textContent=`${n}/${TOTAL}`;
  $('#titulo-album').textContent=q==0?'Álbum completo':q==1?'Te falta 1':'Te faltan '+q;
  [...$('#materiales').children].forEach((f,r)=>{const t=ALBUM.filter(c=>c.r==r),k=t.filter(veces).length;f.querySelector('i').style.setProperty('--p',k/t.length*100+'%');f.querySelector('dd').textContent=`${k}/${t.length}`});
  $('#huecos').innerHTML=ALBUM.map((c,i)=>veces(c)?`<button type="button" class="hueco lleno r${c.r}" data-i="${i}" style="--f:${c.f[1]};--ct:${c.tinta};--x:${i%8/7*100}%;--y:${Math.floor(i/8)/5*100}%" aria-label="${esc(frase(c))}. ${MATERIAL[c.r]}${veces(c)>1?`, ${veces(c)} veces`:''}"><span>${c.t.map(esc).join('<br>')}</span>${veces(c)>1?`<em>x${veces(c)}</em>`:''}</button>`:`<div class="hueco r${c.r}"><span>${c.n}</span></div>`).join('');
}
$('#huecos').onclick=e=>{const b=e.target.closest('button');if(b)ficha(ALBUM[b.dataset.i])};
let seguro;$('#vaciar').onclick=e=>{const b=e.currentTarget;if(!seguro){b.textContent='¿Seguro? Pulsa otra vez para borrarlo todo';seguro=setTimeout(()=>{seguro=0;b.textContent='Vaciar el álbum'},4000);return}clearTimeout(seguro);seguro=0;b.textContent='Vaciar el álbum';tengo={};guarda('s27-coleccion',tengo);pintaAlbum()};

/* ---------- Ficha en grande ---------- */
function ficha(c,enlace){const d=$('#ficha');d.style.setProperty('--ct',c.tinta);c.f.forEach((h,i)=>d.style.setProperty('--b'+i,oscuro(h,.86)));
  d.querySelector('.caja').innerHTML=`<div class="inclina"><div class="cara">${cromo(c)}</div></div>`;
  const im=d.querySelector('img');im.decoding='sync';im.fetchPriority='high';
  d.querySelector('.fila').innerHTML=`${enlace?'<button class="boton" type="button">Abrir mi sobre</button>':''}<a class="boton claro" href="https://x.com/${encodeURIComponent(c.u)}/status/${encodeURIComponent(c.id)}" target="_blank" rel="noopener">Ver la respuesta original</a>${enlace?'':'<button class="boton" type="button">Cerrar</button>'}`;
  d.querySelector('button').onclick=()=>{d.close();if(enlace)$('#abrir').click()};d.showModal();if(!tecla)document.activeElement?.blur()}
$('#ficha').onclick=e=>{if(e.target.id=='ficha')e.target.close()};
$('#ficha').addEventListener('close',()=>{$('#ficha .caja').innerHTML=''});

function inclina(el,g=10){el.addEventListener('pointermove',e=>{if(e.pointerType=='touch'&&!e.pressure)return;const r=el.getBoundingClientRect(),x=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),y=Math.min(1,Math.max(0,(e.clientY-r.top)/r.height)),s=el.style;s.setProperty('--ry',(x-.5)*2*g+'deg');s.setProperty('--rx',(.5-y)*2*g+'deg');s.setProperty('--mx',x*100+'%');s.setProperty('--my',y*100+'%')});
  const fin=()=>{el.style.setProperty('--rx','0deg');el.style.setProperty('--ry','0deg')};el.addEventListener('pointerleave',fin);el.addEventListener('pointercancel',fin)}

/* ---------- El sobre: cuadros de una rotación real, para que los reflejos se muevan ---------- */
const est=$('#estudio'),paq=$('#sobre'),mesa=$('#mesa'),mandos=$('#mandos');
const fase=f=>f?est.dataset.fase=f:est.dataset.fase;
const REPOSO=8,A0=-10,PASO=2,NG=19,marcos=[];let lz,cx,ang=REPOSO,meta=REPOSO,vel=.10,girando=false,listo=false,tocado=false;
function pintaGiro(a){const k=Math.max(0,Math.min(NG-1,(a-A0)/PASO)),i=Math.floor(k),f=k-i;cx.globalAlpha=1;cx.clearRect(0,0,lz.width,lz.height);cx.drawImage(marcos[i],0,0,lz.width,lz.height);if(f>.02&&marcos[i+1]){cx.globalAlpha=f;cx.drawImage(marcos[i+1],0,0,lz.width,lz.height)}}
function para(){girando=false;ang=meta=REPOSO;paq.classList.remove('gira')}
function bucle(){if(!girando)return;if(meta===REPOSO&&Math.abs(meta-ang)<.05)return para();if(Math.abs(meta-ang)>.015){ang+=(meta-ang)*vel;pintaGiro(ang)}requestAnimationFrame(bucle)}
function hacia(a,v=.10){if(!listo||quieto||abierto)return;meta=Math.max(A0,Math.min(A0+PASO*(NG-1),a));vel=v;if(!girando){girando=true;pintaGiro(ang);paq.classList.add('gira');requestAnimationFrame(bucle)}}
async function cargaGiro(){
  if(quieto||navigator.connection?.saveData)return;
  const ims=await Promise.all(Array.from({length:NG},(_,i)=>{const m=new Image;m.src=`img/sobre/g${String(i*PASO).padStart(2,'0')}.webp`;return m.decode().then(()=>m)}));marcos.push(...ims);listo=true;
  if(fase()=='sobre'&&!tocado&&scrollY<innerHeight*.5)presenta()}
// una vuelta lenta al llegar; después el sobre se queda quieto hasta que lo muevas
async function presenta(entra){if(!listo||quieto||abierto)return;if(entra)ang=A0;else{hacia(24,.035);await espera(1000);if(tocado||x0!==null||abierto)return}hacia(REPOSO,.028)}
let ocio;function vaiven(){clearTimeout(ocio);if(!matchMedia('(hover:none)').matches)return;ocio=setTimeout(async()=>{if(fase()=='sobre'&&!abierto&&x0===null&&scrollY<innerHeight*.5&&!document.hidden){hacia(24,.03);await espera(1500);if(x0===null&&!abierto)hacia(REPOSO,.03)}vaiven()},7000)}
est.addEventListener('pointermove',e=>{if(e.pointerType=='touch'||fase()!='sobre'||x0!==null||p>0||abierto)return;const r=est.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;hacia(REPOSO+x*36);paq.style.setProperty('--rx',(-y*7).toFixed(2)+'deg')});
est.addEventListener('pointerleave',()=>{if(fase()=='sobre'&&x0===null){hacia(REPOSO);paq.style.setProperty('--rx','0deg')}});

/* ---------- Rasgar ---------- */
const CORTE=13.15,filo=x=>CORTE+x*.0035+(Math.sin(x*2.1)+Math.sin(x*.83+2)+Math.sin(x*4.7)*.5)*.16;
const tramo=(a,b)=>{const p=[`${a}% -2%`,`${b}% -2%`];for(let x=b;x>a;x-=1.6)p.push(`${x.toFixed(2)}% ${filo(x).toFixed(2)}%`);p.push(`${a}% ${filo(a).toFixed(2)}%`);return `polygon(${p.join()})`};
let p=0,lado=1,rasgando=false,abierto=false,cartas=[],turno=0,prox=[],x0=null,ult=0;
function montaSobre(){
  paq.innerHTML=`<div class="sombra"></div><div class="asoma"></div><div class="lam cuerpo"></div><div class="lam queda"></div><div class="lam suelta"></div><svg class="filo" viewBox="0 0 100 100" preserveAspectRatio="none"><path pathLength="100" stroke="rgba(10,12,18,.55)" stroke-width="2.6"/><path pathLength="100" stroke="#fff" stroke-width="1.6"/></svg><canvas width="720" height="1116"></canvas>`;
  lz=paq.querySelector('canvas');cx=lz.getContext('2d');const q=[];for(let x=0;x<=100;x+=1.6)q.push(`${x.toFixed(2)}% ${filo(x).toFixed(2)}%`);q.push(`100% ${filo(100).toFixed(2)}%`);paq.querySelector('.cuerpo').style.clipPath=`polygon(${q.join()},100% 101%,0% 101%)`;
  p=0;abierto=false;rasgando=false;x0=null;paq.getAnimations().forEach(a=>a.cancel());paq.style.visibility='';para();rasga();
  prox=sortea();prox.forEach(c=>{const m=new Image;m.src=ruta(c);c.lista=m.decode().catch(()=>{})});
}
function rasga(){
  const v=p*100,q=paq.querySelector('.queda'),s=paq.querySelector('.suelta'),d=lado>0;
  q.style.clipPath=d?tramo(v,100):tramo(0,100-v);q.style.visibility=p>=1?'hidden':'';
  s.style.clipPath=d?tramo(0,v):tramo(100-v,100);s.style.visibility=p<=0?'hidden':'';
  s.style.transformOrigin=`${d?v:100-v}% ${CORTE}%`;s.style.transform=`translateY(${-p*.9}%) rotate(${(d?1:-1)*Math.min(24,p*42)}deg)`;
  const L=[];for(let x=4.4;x<=95;x+=1.2)L.push([x,filo(x)]);if(!d)L.reverse();const c=Math.max(0,Math.min(100,(v-4.4)/90.6*100));
  paq.querySelectorAll('.filo path').forEach((h,i)=>{h.setAttribute('d','M'+L.map(([x,y])=>`${x.toFixed(1)} ${(y+(i?.10:.26)).toFixed(2)}`).join('L'));h.style.strokeDasharray=`${c} 200`;h.style.visibility=c>0?'':'hidden'});
}
paq.addEventListener('pointerdown',e=>{if(abierto||solando)return;tocado=true;x0=e.clientX;rasgando=false;audio();hacia(REPOSO,.4);paq.style.setProperty('--rx','0deg');try{paq.setPointerCapture(e.pointerId)}catch{}});
paq.addEventListener('pointermove',e=>{if(x0===null||abierto)return;const dx=e.clientX-x0;if(!rasgando){if(Math.abs(dx)<6)return;rasgando=true;lado=dx>0?1:-1;if(girando)para()}
  const n=Math.min(1,Math.max(p,dx*lado/(paq.offsetWidth*.84)));if(n>p+.01){if(performance.now()-ult>45){soplo(2600+n*2600,3400+n*3000,.09,.20);ult=performance.now()}p=n;rasga()}if(p>=.97)abre()});
const suelta=()=>{if(x0===null||abierto)return;x0=null;if(!rasgando||p>.42)solo();else vuelve()};
paq.addEventListener('pointerup',suelta);paq.addEventListener('pointercancel',()=>{if(x0!==null&&!abierto){x0=null;vuelve()}});
function anima(a,b,ms,f){return new Promise(r=>{if(quieto){f(b);return r()}const t0=performance.now();(function q(t){const k=Math.min(1,Math.max(0,(t-t0)/ms));f(a+(b-a)*(k<.5?2*k*k:1-(2-2*k)**2/2));k<1?requestAnimationFrame(q):r()})(t0)})}
const vuelve=()=>anima(p,0,240,v=>{if(!abierto){p=v;rasga()}});
let solando=false;
async function solo(){if(solando||abierto)return;solando=true;tocado=true;if(girando){hacia(REPOSO,.4);await espera(180);para()}soplo(2400,6200,.55,.24);await anima(p,1,560,v=>{p=v;rasga()});solando=false;abre()}
$('#abrir').onclick=()=>{audio();solo()};

/* ---------- Sorteo: dos comunes (a veces acero) y una tercera de acero u oro ---------- */
function sortea(){
  const de=(r,ya)=>{const l=CROMOS.filter(c=>c.r==r&&!ya.includes(c)),w=l.map(c=>veces(c)?1:3);let z=Math.random()*w.reduce((a,b)=>a+b);return l[w.findIndex(v=>(z-=v)<0)]||l[0]};
  const m=[];m.push(de(Math.random()<.15?1:0,m));m.push(de(Math.random()<.15?1:0,m));m.push(de(Math.random()<.2?2:1,m));return m;
}

/* ---------- Revelar: el estudio entero toma el color del cromo ---------- */
const tema=$('meta[name=theme-color]');
function luz(c){
  const viejos=[...est.querySelectorAll('.fondo')];
  if(!c){est.style.setProperty('--t','#0E0F12');tema.content='#E9EAED';viejos.forEach(v=>{v.style.opacity=0;setTimeout(()=>v.remove(),750)});return}
  const g=c.f.map((h,i)=>oscuro(h,c.k=='c'?[.92,.84,.80][i]:[.97,.93,.92][i])),o=document.createElement('div');o.className=c.r==2?'fondo oro':'fondo';o.style.background=`radial-gradient(58% 52% at 50% 46%,rgba(255,255,255,${c.k=='c'?.13:.20}),transparent),linear-gradient(${g[0]},${g[1]} 52%,${g[2]})`;if(viejos.length)viejos.at(-1).after(o);else est.prepend(o);o.offsetWidth;o.classList.add('si');
  est.style.setProperty('--t',c.tinta);tema.content=g[0];setTimeout(()=>viejos.forEach(v=>v.remove()),1200);
}
const pon=(el,x,y,r,s=1)=>el.style.transform=`translate(${x}px,${y}px) rotate(${r}deg) scale(${s})`;
let tecla=false;addEventListener('keydown',()=>tecla=true,true);addEventListener('pointerdown',()=>tecla=false,true);
const enfoca=b=>tecla&&b.focus({preventScroll:true});
async function abre(){
  if(abierto)return;abierto=true;x0=null;if(girando)para();p=1;rasga();fase('abriendo');navigator.vibrate?.(18);if(est.getBoundingClientRect().top<-20)scrollTo({top:0,behavior:quieto?'auto':'smooth'});
  const mano=prox;mano.forEach(c=>{c.nuevo=!veces(c);tengo[c.id]=veces(c)+1});guarda('s27-coleccion',tengo);
  const s=paq.querySelector('.suelta');if(!quieto)s.animate([{},{transform:`translate(${lado*64}%,-46%) rotate(${lado*96}deg)`,opacity:0}],{duration:620,easing:'cubic-bezier(.4,0,.9,.6)',fill:'forwards'});else s.style.visibility='hidden';
  soplo(1200,5200,.25,.3);
  mesa.innerHTML='';turno=0;
  cartas=mano.map((c,i)=>{const b=document.createElement('button');b.type='button';b.className='carta';b.setAttribute('aria-label',`Cromo ${i+1} de 3, boca abajo`);b.style.zIndex=9-i;b.c=c;
    b.innerHTML=`<div class="inclina"><div class="giro"><div class="cara">${cromo(c)}</div><div class="cara dorso"></div></div></div>`;b.onclick=()=>toca(i);inclina(b);mesa.append(b);return b});
  const r=paq.getBoundingClientRect(),k=est.getBoundingClientRect(),w=cartas[0].offsetWidth,ox=r.left+r.width/2-k.left-k.width/2,oy=r.top+r.height*.52-k.top-k.height*.46,e=paq.offsetWidth*.81/w;
  cartas.forEach(b=>{b.style.transition='none';b.style.opacity=0;pon(b,ox,oy,0,e)});
  await espera(320);
  paq.querySelector('.asoma').style.visibility='hidden';cartas.forEach(b=>b.style.opacity=1);
  if(!quieto)paq.animate([{},{translate:'0 135vh',rotate:'7deg'}],{duration:820,easing:'cubic-bezier(.55,-.08,.8,.5)',fill:'forwards'});else paq.style.visibility='hidden';
  cartas[0].offsetWidth;
  cartas.forEach((b,i)=>{b.style.transition='';b.style.transitionDelay=i*70+'ms';pon(b,0,i*-8,[0,2.2,-2.6][i])});
  await espera(720);cartas.forEach(b=>b.style.transitionDelay='');
  fase('cromo');mandos.innerHTML='<p>Toca el cromo para darle la vuelta</p>';enfoca(cartas[0]);
}
let ocupado=false;
async function toca(i){
  if(fase()=='mano')return ficha(cartas[i].c);
  if(fase()!='cromo'||i!=turno||ocupado)return;const b=cartas[i],c=b.c;
  if(!b.classList.contains('vista')){
    ocupado=true;await Promise.race([c.lista,espera(1500)]);ocupado=false;
    b.classList.add('vista');b.setAttribute('aria-label',frase(c)+'. '+c.d);pon(b,0,0,0,1);golpe(c);navigator.vibrate?.(c.r==2?[20,40,60]:12);luz(c);
    mandos.innerHTML=`<p><b>${MATERIAL[c.r]}${c.nuevo?'':', repetido'}.</b> ${c.r==2?'Solo hay seis así.<br>':''}${i<2?'Toca para ver el siguiente':'Toca para ver los tres juntos'}</p>`;return}
  soplo(600,1900,.18,.18);turno++;
  if(turno<3){pon(b,-est.offsetWidth*.5-b.offsetWidth,20,-14);pon(cartas[turno],0,0,0);enfoca(cartas[turno]);mandos.innerHTML='<p>Toca el cromo para darle la vuelta</p>'}
  else enMano();
}
function abanico(){
  const W=est.offsetWidth,H=est.offsetHeight,w=cartas[0].offsetWidth,movil=W<760&&H>520,an=movil?Math.min(W*.47,H*.30):Math.min(330,W*.25,H*(H>520?.42:.37)),s=an/w,g=movil?W*.238:an*1.07;
  cartas.forEach((b,i)=>{b.style.zIndex=movil?[1,3,2][i]:1;pon(b,(i-1)*g,(movil?-H*.055:-H*.03)+(i==1?-H*.018:H*.012),[-6,0,6][i]*(movil?1.1:.45),s)});
}
function enMano(){
  fase('mano');abanico();luz(null);pintaAlbum();
  const m=cartas.map(b=>b.c),mejor=[...m].sort((a,b)=>b.r-a.r||b.nuevo-a.nuevo)[0],nuevos=m.filter(c=>c.nuevo).length,q=TOTAL-cuantos();
  const t=mejor.r==2&&mejor.nuevo?'Te ha tocado oro':nuevos==0?'Tres repetidos. Ocurre.':`${['','Un cromo nuevo','Dos cromos nuevos','Tres cromos nuevos'][nuevos]}. ${q?`Te ${q==1?'falta':'faltan'} ${q}`:'Álbum completo'}`;
  const web=/claude|^$/.test(location.hostname)?'':`${location.origin}/c/${mejor.n}`;
  const txt=mejor.r==2?`Me ha tocado oro en mi sobre de consejos para 2027: «${frase(mejor)}».\n\n¿A ti qué te toca?`:`Me ha salido «${frase(mejor)}» en mi sobre de consejos para 2027.\n\n¿A ti qué te toca?`;
  mandos.innerHTML=`<h2>${t}</h2><div class="fila"><a class="boton" target="_blank" rel="noopener" href="https://x.com/intent/tweet?text=${encodeURIComponent(txt)}${web?'&url='+encodeURIComponent(web):''}&via=x100rolex">Publicar en X</a><button class="boton claro" type="button" id="imagen">Guardar imagen</button><button class="boton claro" type="button" id="otro">Abrir otro</button></div>`;
  $('#otro').onclick=()=>{otro();if(tecla)$('#abrir').focus()};if(tecla)mandos.querySelector('a').focus({preventScroll:true});$('#imagen').onclick=e=>imagen(m,mejor,e.currentTarget,web?txt+'\n\n'+web:txt);
}
function otro(){mesa.innerHTML='';cartas=[];mandos.innerHTML='';fase('sobre');lado=1;montaSobre();if(!quieto)paq.animate([{translate:'0 7vh',opacity:0},{translate:'0 0',opacity:1}],{duration:700,easing:'cubic-bezier(.2,.7,.2,1)'});presenta(true)}
addEventListener('resize',()=>{if(fase()=='mano')abanico()});

/* ---------- Imagen para compartir, 1600 x 900 ---------- */
const trae=src=>new Promise((r,x)=>{const m=new Image;m.onload=()=>r(m);m.onerror=x;m.src=src});
function parte(g,t,an){const r=[];let l='';for(const w of t.split(' ')){if(l&&g.measureText(l+' '+w).width>an){r.push(l);l=w}else l=l?l+' '+w:w}return [...r,l]}
function pintaCromo(g,c,im,W){
  const u=W/100,H=W*1.4,R=W*.044;g.save();g.beginPath();g.roundRect(0,0,W,H,R);g.shadowColor='rgba(10,12,20,.42)';g.shadowBlur=46;g.shadowOffsetY=24;g.fillStyle=c.f[1];g.fill();g.shadowColor='transparent';g.clip();g.drawImage(im,0,0,W,H);
  g.fillStyle=c.tinta;g.textBaseline='alphabetic';if('letterSpacing' in g)g.letterSpacing=(-.036*10.2*u).toFixed(2)+'px';g.font=`600 ${10.2*u}px "Sobres Ancha"`;c.t.forEach((l,i)=>g.fillText(l,6.8*u,(6.4+8.5+i*10.2)*u));
  if('letterSpacing' in g)g.letterSpacing='0px';g.font=`500 ${4.5*u}px Sobres`;const L=parte(g,c.d,86.8*u);L.forEach((l,i)=>g.fillText(l,6.8*u,H-(13.2+1.6)*u-(L.length-1-i)*5.76*u));
  g.font=`550 ${3.5*u}px Sobres`;g.fillText('Idea de @'+c.u,6.8*u,H-6.5*u);g.textAlign='right';g.fillText(`${c.n}/${TOTAL}`,W-6.8*u,H-6.5*u);g.textAlign='left';
  if(c.r){const k=g.createLinearGradient(0,0,W,H);(c.r==1?['#fff','#A2A8B3','#F3F4F6','#7E8590','#E6E8EC','#9399A4']:['#FFF3C4','#B8841F','#FFE79A','#8F6110','#FFDC78','#B27C1A']).forEach((h,i)=>k.addColorStop([0,.18,.36,.55,.74,1][i],h));g.strokeStyle=k;g.lineWidth=W*.021;g.beginPath();g.roundRect(0,0,W,H,R);g.stroke()}
  g.restore();
}
async function dibuja(m,mejor){
  await Promise.all([document.fonts.load('600 40px "Sobres Ancha"','Aá¿'),document.fonts.load('500 20px Sobres','añ@')]);
  const ims=await Promise.all(m.map(c=>trae(ruta(c)))),k=document.createElement('canvas');k.width=1600;k.height=900;const g=k.getContext('2d'),oro=mejor.r==2;
  const f=oro?g.createLinearGradient(0,0,0,900):g.createRadialGradient(800,380,60,800,430,1080);
  if(oro)[.92,.84,.80].forEach((q,i)=>f.addColorStop(i/2,oscuro(mejor.f[i],q)));else{f.addColorStop(0,'#FAFBFC');f.addColorStop(.5,'#E3E5E9');f.addColorStop(1,'#C3C7CE')}
  g.fillStyle=f;g.fillRect(0,0,1600,900);
  [0,2,1].forEach(i=>{const W=i==1?512:458;g.save();g.translate(800+(i-1)*500,i==1?412:430);g.rotate((i-1)*.035);g.translate(-W/2,-W*.7);pintaCromo(g,m[i],ims[i],W);g.restore()});
  g.fillStyle=oro?mejor.tinta:'#0E0F12';g.textAlign='center';if('letterSpacing' in g)g.letterSpacing='-1.1px';g.font='600 36px "Sobres Ancha"';g.fillText('¿Qué te toca a ti en 2027?',800,850);
  return k;
}
async function imagen(m,mejor,b,txt){
  const antes=b.textContent;b.disabled=true;b.textContent='Preparando…';
  try{
    const k=await dibuja(m,mejor),blob=await new Promise(r=>k.toBlob(r,'image/png')),nombre='mi-sobre-2027.png',f=new File([blob],nombre,{type:'image/png'});
    const dl=window.claude?.use?await claude.use('downloads'):null;
    if(dl)await dl.save({filename:nombre,data:blob});
    else if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]}))await navigator.share({files:[f],text:txt});
    else{const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=nombre;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}
    b.textContent=antes;
  }catch(e){b.textContent=e?.name=='AbortError'?antes:'No se pudo. Reintentar'}
  b.disabled=false;
}

/* ---------- Arranque ---------- */
inclina($('#ficha .caja'));montaSobre();pintaAlbum();vaiven();
if(document.readyState=='complete')cargaGiro().catch(()=>{});else addEventListener('load',()=>cargaGiro().catch(()=>{}));
// enlace compartido: /c/39 trae aquí con ?c=39 y enseña ese cromo
const pide=ALBUM[new URLSearchParams(location.search).get('c')-1];if(pide){history.replaceState(null,'',location.pathname);ficha(pide,true)}
document.documentElement.dataset.listo=1;
Object.assign(window,{S27:{cromo,dibuja,abre,frase,luz,ficha}});
}
