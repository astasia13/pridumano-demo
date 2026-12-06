if(document.querySelector("#first")){const mobileContent=document.querySelector("#first").cloneNode(true);mobileContent.removeAttribute("id");document.querySelector(".mobile-content").append(mobileContent);
const tabs=[...document.querySelectorAll('[role=tab]')];const colors=['var(--green)','var(--lav)','var(--blue)'];function select(i){tabs.forEach((t,j)=>{t.setAttribute('aria-selected',String(i===j));t.tabIndex=i===j?0:-1});document.querySelector('.projects').style.setProperty('--active',colors[i]);document.querySelector('#panel').setAttribute('aria-labelledby',tabs[i].id);document.querySelector('#first').hidden=i!==0;document.querySelector('#pending').hidden=i===0}tabs.forEach((t,i)=>{t.addEventListener('click',()=>select(i));t.addEventListener('keydown',e=>{let j=({ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2})[e.key];if(j!==undefined){e.preventDefault();select(j);tabs[j].focus()}})});}
const menu=document.querySelector('#menu'),nav=document.querySelector('#nav');menu.onclick=()=>{nav.hidden=!nav.hidden;menu.setAttribute('aria-expanded',String(!nav.hidden))};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!nav.hidden){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.focus()}});document.querySelectorAll('[data-dialog]').forEach(b=>b.onclick=()=>{document.querySelector('#dialog-title').textContent='Скоро здесь будет личный кабинет придумщика.';document.querySelector('dialog').showModal()});

document.querySelector("dialog .close").onclick=()=>document.querySelector("dialog").close();
if(document.querySelector(".pip video")){const mascot=document.querySelector('.pip video');const motion=matchMedia('(prefers-reduced-motion: reduce)');function syncMascot(){if(motion.matches){mascot.pause();mascot.parentElement.classList.remove('is-playing')}else{mascot.play().catch(()=>{})}}mascot.addEventListener('playing',()=>{if(!motion.matches)mascot.parentElement.classList.add('is-playing')});mascot.addEventListener('error',()=>mascot.parentElement.classList.remove('is-playing'));motion.addEventListener('change',syncMascot);syncMascot();}

// Keep dropdown width and left edge aligned to the login button.
(()=>{const login=document.querySelector(".login"),nav=document.querySelector("#nav"),header=document.querySelector("header");function align(){const a=login.getBoundingClientRect(),h=header.getBoundingClientRect();nav.style.width=a.width+"px";nav.style.left=(a.left-h.left)+"px";nav.style.right="auto";}new ResizeObserver(align).observe(login);new ResizeObserver(align).observe(header);align();})();
for(const c of document.querySelectorAll('.carousel')){let i=0;const slides=[...c.querySelectorAll('.slide')],buttons=c.querySelectorAll('button');function show(j){i=(j+slides.length)%slides.length;slides.forEach((s,k)=>s.hidden=k!==i);c.querySelector('.carousel-controls span').textContent=String(i+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0')}buttons[0].onclick=()=>show(i-1);buttons[1].onclick=()=>show(i+1)}
const detail=document.querySelector('#detail');if(detail){
const body=detail.querySelector('.detail-body');let pages=[],index=0;
const nav=document.createElement('div');nav.className='detail-nav carousel-controls';nav.innerHTML='<span aria-live="polite"></span><button aria-label="Назад"><svg viewBox="0 0 32 32"><path d="M20 6L10 16L20 26"/></svg></button><button aria-label="Вперёд"><svg viewBox="0 0 32 32"><path d="M12 6L22 16L12 26"/></svg></button>';detail.append(nav);
const buttons=nav.querySelectorAll('button');const clone=n=>{const c=n.cloneNode(true);c.removeAttribute('hidden');return c};
function show(i){index=(i+pages.length)%pages.length;body.replaceChildren(pages[index]);nav.hidden=pages.length===1;nav.querySelector('span').textContent=String(index+1).padStart(2,'0')+' / '+String(pages.length).padStart(2,'0');fit();}
function fit(){if(!detail.open)return;const page=body.firstElementChild;if(!page)return;page.style.setProperty('--compact','1');for(let k=0;k<8&&page.scrollHeight>body.clientHeight;k++)page.style.setProperty('--compact',String(1-(k+1)*.025));}
function reveal(id){const src=document.getElementById(id);if(!src)return;const inner=src.querySelector('.inner');pages=[];detail.dataset.section=id;
function add(nodes,cls=''){const p=document.createElement('section');p.className='detail-page '+src.className+' '+cls;p.append(...nodes.map(clone));pages.push(p);}
const head=[...inner.children].filter(n=>n.matches('small,h2'));const tiles=inner.querySelector(':scope > .tiles');
if(id==='pain'){for(const col of inner.children)add([col]);}
else if(id==='why'||id==='research'){for(const slide of inner.querySelectorAll('.slide')){const groups=[...slide.querySelector('.tiles').children];const title=[...slide.children].filter(n=>n.matches('small,h2'));const end=[...slide.children].filter(n=>n.matches('.why-end'));if(id==='research'){for(const group of groups){const c=clone(slide);c.querySelector('.tiles').replaceChildren(clone(group));add([c]);}}else{for(let i=0;i<groups.length;i+=2){const c=clone(slide);c.querySelector('.tiles').replaceChildren(...groups.slice(i,i+2).map(clone));if(i+2<groups.length)c.querySelector('.why-end')?.remove();add([c]);}}}}
else if(id==='before'||id==='diff'){const rows=[...inner.querySelector('.comparison').children];for(let i=1;i<rows.length;i+=2){const table=document.createElement('div');table.className='comparison';table.append(clone(rows[0]),...rows.slice(i,i+2).map(clone));add([...head,table,...(i+2>=rows.length?[...inner.querySelectorAll(':scope > p')]:[])]);}}
else if(id==='result'){for(const strip of inner.querySelectorAll('.result-strip')){const c=clone(strip);c.querySelector('details').open=true;add([...head,c]);}}
else if(id==='audience'){for(const tile of tiles.children){const c=clone(tile);const d=c.querySelector('details');const front=d.querySelector('.aud-front');const back=d.querySelector('.aud-back');c.replaceChildren(clone(front),clone(back));add([c],'detail-audience');}}
else if(id==='values'){add([...head,tiles]);}
else if(tiles){for(const tile of tiles.children){const group=clone(tiles);group.replaceChildren(clone(tile));add([...head,...(id==='meta'?[...inner.querySelectorAll(':scope > p')]:[]),group,...(id==='format'?[...inner.querySelectorAll(':scope > p')]:[])]);}}
else add([...inner.children]);
if(!detail.open)detail.showModal();document.documentElement.classList.add('detail-open');show(0);document.fonts.ready.then(fit);}
buttons[0].onclick=()=>show(index-1);buttons[1].onclick=()=>show(index+1);detail.querySelector('.close').onclick=()=>detail.close();detail.addEventListener('close',()=>document.documentElement.classList.remove('detail-open'));let start;body.addEventListener('touchstart',e=>{start=e.changedTouches[0]},{passive:true});body.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],dx=t.clientX-start.clientX,dy=t.clientY-start.clientY;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5)show(index+(dx<0?1:-1));start=null},{passive:true});window.addEventListener('resize',fit);window.visualViewport?.addEventListener('resize',fit);document.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>reveal(b.dataset.section));if(matchMedia('(max-width:767px)').matches&&location.hash==='#team')reveal('team');window.addEventListener('hashchange',()=>{if(matchMedia('(max-width:767px)').matches&&location.hash==='#team')reveal('team')});}
// Course preview: tap to reveal chapter descriptions, tap again to return.
for(const b of document.querySelectorAll('.course-toggle')){b.addEventListener('click',()=>{const c=b.closest('.course');const open=c.classList.toggle('is-open');b.setAttribute('aria-expanded',String(open));b.setAttribute('aria-label',open?'Вернуться к обложке':'Показать главы курса')})}
// Swipe carousels, including cloned mobile details.
let swipeStart=null;document.addEventListener('touchstart',e=>{const c=e.target.closest('.carousel');swipeStart=c?{c,x:e.changedTouches[0].clientX,y:e.changedTouches[0].clientY}:null},{passive:true});document.addEventListener('touchend',e=>{if(!swipeStart)return;const t=e.changedTouches[0],dx=t.clientX-swipeStart.x,dy=t.clientY-swipeStart.y;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.5){const b=swipeStart.c.querySelectorAll('.carousel-controls button');b[dx<0?1:0]?.click()}swipeStart=null},{passive:true});

// Desktop result strips reveal on hover; touch retains native tap disclosure.
for(const strip of document.querySelectorAll('#result .result-strip')){
 const d=strip.querySelector('details');const hover=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine)');
 strip.addEventListener('mouseenter',()=>{if(hover.matches)d.open=true});
 strip.addEventListener('mouseleave',()=>{if(hover.matches&&!strip.contains(document.activeElement))d.open=false});
 strip.addEventListener('focusin',()=>{if(hover.matches)d.open=true});
 strip.addEventListener('focusout',e=>{if(hover.matches&&!strip.contains(e.relatedTarget)&&!strip.matches(':hover'))d.open=false});
 d.querySelector('summary').addEventListener('click',e=>{if(hover.matches)e.preventDefault()});
}

// v29: audience cards flip on pointer hover; keyboard and touch retain disclosure.
for(const card of document.querySelectorAll('#audience .aud-flip')){
 const hover=matchMedia('(min-width:768px) and (hover:hover) and (pointer:fine)');
 card.addEventListener('mouseenter',()=>{if(hover.matches)card.open=true});
 card.addEventListener('mouseleave',()=>{if(hover.matches)card.open=false});
 card.querySelector('summary').addEventListener('click',e=>{if(hover.matches&&e.detail>0)e.preventDefault()});
}
