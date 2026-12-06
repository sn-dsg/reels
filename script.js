/* result — пиши только реальные цифры, которые можешь подтвердить (или оставь пустым).
   ====== КЕЙСЫ: чтобы добавить новый, скопируй один объект и вставь в начало списка ======
   video: "videos/name.mp4" (локальный файл) ИЛИ ссылка (mp4 / YouTube / Vimeo). Пусто = заглушка.
   poster: "videos/name.jpg" (необязательно, иначе градиент a→b). */
const CASES = [
 {title:"фитнес-эксперт: ролик с врезками",niche:"фитнес",tags:["монтаж","субтитры","врезки","анимированный текст"],video:"videos/case5.mp4",poster:"videos/case5.jpg",dur:"0:58",result:"",a:"#6d4cff",b:"#1a1040"},
 {title:"фитнес-эксперт: рилс 04",niche:"фитнес",tags:["монтаж","субтитры"],video:"videos/case4.mp4",poster:"videos/case4.jpg",dur:"0:49",result:"",a:"#a855f7",b:"#2e1065"},
 {title:"фитнес-эксперт: рилс 03",niche:"фитнес",tags:["монтаж","субтитры"],video:"videos/case3.mp4",poster:"videos/case3.jpg",dur:"0:44",result:"",a:"#4f46e5",b:"#0d0722"},
 {title:"фитнес-эксперт: рилс 02",niche:"фитнес",tags:["монтаж","субтитры"],video:"videos/case2.mp4",poster:"videos/case2.jpg",dur:"0:25",result:"",a:"#7c3aed",b:"#150b30"},
 {title:"фитнес-эксперт: рилс 01",niche:"фитнес",tags:["монтаж","субтитры"],video:"videos/case1.mp4",poster:"videos/case1.jpg",dur:"0:37",result:"",a:"#8b5cf6",b:"#1e1b4b"}
];

const $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const isMp4=v=>v&&/\.(mp4|webm)(\?|$)/i.test(v);
let filter="все";

function embed(v){
  let m=v.match(/(?:youtu\.be\/|v=|shorts\/)([\w-]{11})/); if(m) return `https://www.youtube.com/embed/${m[1]}?autoplay=1&rel=0`;
  m=v.match(/vimeo\.com\/(\d+)/); if(m) return `https://player.vimeo.com/video/${m[1]}?autoplay=1`;
  return null;
}
function renderTrack(){
  $("#track").innerHTML=CASES.map((c,i)=>({c,i})).filter(o=>filter==="все"||o.c.niche===filter).map(({c,i},j)=>{
    const bg=c.poster?`style="--a:${c.a};--b:${c.b};background-image:url('${esc(c.poster)}')"`:`style="--a:${c.a};--b:${c.b}"`;
    return `<button class="clip" data-i="${i}" style="animation-delay:${j*70}ms" aria-label="${esc(c.title)}">
    <div class="poster" ${bg}>${isMp4(c.video)?`<video muted loop playsinline preload="none" data-src="${esc(c.video)}"></video>`:""}<div class="play">▶</div><span class="dur">${esc(c.dur)}</span></div>
    <h3>${esc(c.title)}</h3><p>${esc(c.niche)} · ${esc(c.tags.join(", "))}</p>${c.result?`<div class="res">↗ ${esc(c.result)}</div>`:""}</button>`}).join("");
}
function renderRuler(){
  const w=Math.max($("#track").scrollWidth,$("#tl").clientWidth);let h="";
  for(let x=0;x<w;x+=160){const s=Math.round(x/160*2);h+=`<span style="left:${x+6}px">00:${String(s).padStart(2,"0")}</span>`}
  $("#ruler").style.width=w+"px";$("#ruler").innerHTML=h;
}
$("#track").addEventListener("scroll",()=>{$("#ruler").style.transform=`translateX(${-$("#track").scrollLeft}px)`});
/* hover-превью: видео грузится только при наведении */
$("#track").addEventListener("pointerover",e=>{
  const v=e.target.closest(".clip")?.querySelector("video"); if(!v) return;
  if(!v.src) v.src=v.dataset.src; v.classList.add("on"); v.play().catch(()=>{});
});
$("#track").addEventListener("pointerout",e=>{
  const v=e.target.closest(".clip")?.querySelector("video"); if(v){v.pause();v.classList.remove("on")}
});
$("#track").addEventListener("click",e=>{const b=e.target.closest(".clip");if(b)openCase(+b.dataset.i)});
/* модальное окно */
function openCase(i){
  const c=CASES[i],p=$("#player");p.style.setProperty("--a",c.a);p.style.setProperty("--b",c.b);
  const em=c.video&&embed(c.video);
  p.innerHTML=em?`<iframe src="${em}" allow="autoplay; fullscreen" allowfullscreen></iframe>`
    :c.video?`<video src="${esc(c.video)}" poster="${esc(c.poster||"")}" controls autoplay playsinline loop></video>`
    :"видео добавится,<br>когда укажешь video<br>в script.js";
  $("#mn").textContent=c.niche;$("#mt").textContent=c.title;$("#mr").textContent=c.result||"";
  $("#mg").innerHTML=c.tags.map(t=>`<span>${esc(t)}</span>`).join("");
  $("#modal").showModal();
}
const closeM=()=>{$("#modal").close();$("#player").innerHTML=""};
$("#close").onclick=closeM;$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")closeM()});
$("#modal").addEventListener("close",()=>{$("#player").innerHTML=""});
/* параллакс свечения за курсором */
if(!matchMedia("(prefers-reduced-motion:reduce)").matches)
  addEventListener("pointermove",e=>{$("#glow").style.transform=`translate(${e.clientX}px,${e.clientY}px)`});
renderTrack();renderRuler();addEventListener("resize",renderRuler);
