/* ADAC Church · comportamento compartilhado
   idiomas (PT padrão, ES, EN), menu, transições entre páginas, rolagem suave, animações, formulários e gaveta de contato */
(function(){
const R=document.documentElement;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FX=!!(window.gsap&&window.ScrollTrigger&&!RM);
if(FX)R.classList.add('fx');
const A=window.ADAC=window.ADAC||{};
const $=(s,r)=>(r||document).querySelector(s),$$=(s,r)=>[...(r||document).querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[c]);
const store={get(k,s){try{return(s?sessionStorage:localStorage).getItem(k)}catch(e){return null}},set(k,v,s){try{(s?sessionStorage:localStorage).setItem(k,v)}catch(e){}}};
Object.assign(A,{$,$$,esc,store,FX});

/* ---------- textos compartilhados (o PT vem do próprio HTML) ---------- */
const SHARED={
es:{mn:"Menú",cta:"Encontrar célula",nav1:"Inicio",nav2:"Células",nav3:"Todas las células",nav4:"Quiénes somos",nav5:"Liderazgo",nav6:"Ministerios",nav7:"Red Servir",nav8:"Agenda",nav9:"Blog",mvis:"Visítanos",msun:"Domingo 18h50 · Oración 9h",mfol:"Síguenos",
 f_pages:"Páginas",f_church:"La iglesia",f_visit:"Visítanos",f_times:"Domingo: oración a las 9h y culto a las 18h50. Miércoles: Culto de Líderes a las 19h30. Células de lunes a sábado.",f_social:"Redes",f_rights:"© 2026 ADAC Church · Caraguatatuba, SP",f_media:"Fotos y videos: espacios reservados para el material de la iglesia.",f_by:"Sitio: ShadOwn Studio",
 fo_name:"Nombre",fo_wa:"WhatsApp",fo_int:"Quiero",fo_send:"Enviar",fo_legal:"Al enviar, aceptas que el equipo de ADAC te contacte.",fo_job:"Qué haces",fo_jobph:"Ej.: electricista, tortas, clases de inglés",fo_min:"Ministerio",
 i1:"Participar de una célula",i2:"Conocer la iglesia",i3:"Pedido de oración",i4:"Abrir una célula en mi casa",i5:"Otro tema",
 dr_close:"Cerrar",dr_k:"Quiero participar",dr_note:"El líder recibe tu contacto y te escribe por WhatsApp antes del primer encuentro.",
 err_n:"Escribe tu nombre para continuar.",err_w:"Deja un WhatsApp para que podamos responderte."},
en:{mn:"Menu",cta:"Find a cell group",nav1:"Home",nav2:"Cell groups",nav3:"All cell groups",nav4:"About us",nav5:"Leadership",nav6:"Ministries",nav7:"Serve Network",nav8:"Schedule",nav9:"Blog",mvis:"Visit us",msun:"Sunday 6:50 pm · Prayer 9 am",mfol:"Follow us",
 f_pages:"Pages",f_church:"The church",f_visit:"Visit us",f_times:"Sunday: prayer at 9 am and service at 6:50 pm. Wednesday: leaders' service at 7:30 pm. Cell groups Monday to Saturday.",f_social:"Social",f_rights:"© 2026 ADAC Church · Caraguatatuba, SP",f_media:"Photos and videos: placeholders for the church's own material.",f_by:"Website: ShadOwn Studio",
 fo_name:"Name",fo_wa:"WhatsApp",fo_int:"I want to",fo_send:"Send",fo_legal:"By sending, you agree to be contacted by the ADAC team.",fo_job:"What you do",fo_jobph:"e.g. electrician, cakes, English lessons",fo_min:"Ministry",
 i1:"Join a cell group",i2:"Visit the church",i3:"Prayer request",i4:"Host a cell group at home",i5:"Something else",
 dr_close:"Close",dr_k:"I want to join",dr_note:"The leader gets your details and messages you on WhatsApp before the first meeting.",
 err_n:"Please write your name so we can continue.",err_w:"Leave a WhatsApp number so we can reply."}};
const PAGE=window.PAGE_I18N||{};
const PT={};
$$('[data-i]').forEach(e=>{if(!(e.dataset.i in PT))PT[e.dataset.i]=e.innerHTML});
$$('[data-ip]').forEach(e=>PT['ip:'+e.dataset.ip]=e.placeholder);
PT._title=document.title;
const metaD=$('meta[name=description]');if(metaD)PT._desc=metaD.content;
const DICT={pt:PT,es:Object.assign({},SHARED.es,PAGE.es||{}),en:Object.assign({},SHARED.en,PAGE.en||{})};
A.t=k=>{const d=DICT[A.lang];return d&&d[k]!=null?d[k]:PT[k]};
A.lang='pt';
const saved=store.get('adac-lang');if(saved&&DICT[saved])A.lang=saved;
const subs=[];A.on=fn=>{subs.push(fn);fn(A.lang)};
function applyLang(){
 const D=DICT[A.lang];R.lang=A.lang==='pt'?'pt-BR':A.lang;
 $$('[data-i]').forEach(e=>{const v=D[e.dataset.i]!=null?D[e.dataset.i]:PT[e.dataset.i];if(v!=null&&e.innerHTML!==v)e.innerHTML=v});
 $$('[data-ip]').forEach(e=>e.placeholder=D['ip:'+e.dataset.ip]||PT['ip:'+e.dataset.ip]);
 document.title=D._title||PT._title;
 $$('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===A.lang));
 splitWords();
}
function setLang(l){A.lang=l;store.set('adac-lang',l);applyLang();subs.forEach(fn=>fn(l));tagMedia();fitGiant();if(FX)ScrollTrigger.refresh()}
$$('.lang button').forEach(b=>b.addEventListener('click',()=>setLang(b.dataset.l)));

/* ---------- media slot labels ---------- */
const camI='<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><rect x="1.5" y="3.5" width="13" height="10" rx="2"/><circle cx="8" cy="8.5" r="2.6"/></svg>';
function tagMedia(){$$('.media[data-label]').forEach(m=>{if(m.querySelector('img,video'))return;let t=m.querySelector('.tagm');if(!t){m.insertAdjacentHTML('beforeend',`<span class="tagm">${camI}<span></span></span>`);t=m.querySelector('.tagm')}t.lastChild.textContent=m.dataset.label})}
A.tagMedia=tagMedia;

/* ---------- words for scrubbed paragraphs ---------- */
function splitWords(){$$('.scrub').forEach(p=>{if(p.querySelector('.w'))return;p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<span class="w">${esc(w)}</span>`).join(' ');paintScrub(p,p._prog||0)})}
function paintScrub(p,pr){p._prog=pr;const ws=p.querySelectorAll('.w'),n=ws.length;ws.forEach((w,i)=>{const o=FX?Math.min(1,Math.max(.14,.14+(pr*n*1.15-i)*.86)):1;w.style.opacity=o})}

/* ---------- smooth scroll ---------- */
let lenis=null;
if(FX&&window.Lenis){try{lenis=new Lenis({lerp:.09});lenis.on('scroll',()=>ScrollTrigger.update());gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0)}catch(e){lenis=null}}
A.lenis=lenis;
A.go=(target,off)=>{const el=typeof target==='string'?$(target):target;if(!el)return;if(lenis)lenis.scrollTo(el,{duration:1.4,offset:off||0});else el.scrollIntoView({behavior:FX?'smooth':'auto'})};

/* ---------- menu ---------- */
const menu=$('#menu'),mb=$('#mb');
const setMenu=o=>{if(!menu)return;menu.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.querySelector('[data-i]').innerHTML=o?(A.lang==='en'?'Close':A.lang==='es'?'Cerrar':'Fechar'):A.t('mn');if(lenis)o?lenis.stop():lenis.start();if(o)setTimeout(()=>menu.querySelector('a').focus({preventScroll:true}),400)};
if(mb)mb.addEventListener('click',()=>setMenu(!menu.classList.contains('open')));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){setMenu(false);closeDrawer()}});
const mprev=$('.mprev .ph');
$$('#menu li a').forEach((a,i)=>a.addEventListener('mouseenter',()=>{if(mprev){mprev.style.setProperty('--x1',(15+i*9)+'%');mprev.style.setProperty('--y1',(25+(i%3)*20)+'%');mprev.style.setProperty('--x2',(85-i*7)+'%')}const m=a.closest('.menu').querySelector('.mprev');if(m)m.dataset.label=a.dataset.ph||'';tagMedia()}));

/* ---------- header hide on scroll ---------- */
const top=$('.top');let lastY=0;
const onScroll=y=>{if(!top)return;const dn=y>lastY&&y>200;top.classList.toggle('hide',dn&&!menu.classList.contains('open'));lastY=y};
if(lenis)lenis.on('scroll',e=>onScroll(e.scroll));else addEventListener('scroll',()=>onScroll(scrollY),{passive:true});

/* ---------- page transitions ---------- */
const curtain=$('.curtain');
const PN={pt:{"index.html":"<b>ADAC</b> Church","celulas.html":"<b>Células</b>","todas-as-celulas.html":"<b>Todas</b> as células","quem-somos.html":"<b>Quem</b> somos","lideranca.html":"<b>Liderança</b>","ministerios.html":"<b>Ministérios</b>","servir.html":"<b>Rede</b> Servir","agenda.html":"<b>Agenda</b>","blog.html":"<b>Blog</b>","artigo.html":"<b>Blog</b>"},
 es:{"index.html":"<b>ADAC</b> Church","celulas.html":"<b>Células</b>","todas-as-celulas.html":"<b>Todas</b> las células","quem-somos.html":"<b>Quiénes</b> somos","lideranca.html":"<b>Liderazgo</b>","ministerios.html":"<b>Ministerios</b>","servir.html":"<b>Red</b> Servir","agenda.html":"<b>Agenda</b>","blog.html":"<b>Blog</b>","artigo.html":"<b>Blog</b>"},
 en:{"index.html":"<b>ADAC</b> Church","celulas.html":"<b>Cell</b> groups","todas-as-celulas.html":"<b>All</b> cell groups","quem-somos.html":"<b>About</b> us","lideranca.html":"<b>Leadership</b>","ministerios.html":"<b>Ministries</b>","servir.html":"<b>Serve</b> Network","agenda.html":"<b>Schedule</b>","blog.html":"<b>Blog</b>","artigo.html":"<b>Blog</b>"}};
document.addEventListener('click',e=>{
 const a=e.target.closest('a[href]');if(!a||e.defaultPrevented||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||a.target==='_blank')return;
 const href=a.getAttribute('href');
 if(href.startsWith('#')){if(href.length>1&&$(href)){e.preventDefault();setMenu(false);A.go(href)}return}
 if(!/^[\w-]+\.html(#[\w-]+)?$/.test(href))return;
 const file=href.split('#')[0],here=(location.pathname.split('/').pop()||'index.html');
 if(file===here&&href.includes('#')){e.preventDefault();setMenu(false);A.go('#'+href.split('#')[1]);return}
 if(!FX||!curtain)return;
 e.preventDefault();
 curtain.querySelector('span').innerHTML=PN[A.lang][file]||'';
 gsap.fromTo(curtain,{yPercent:100},{yPercent:0,duration:.7,ease:'expo.inOut',onComplete:()=>{location.href=href}});
 gsap.fromTo(curtain.querySelector('span'),{yPercent:60,opacity:0},{yPercent:0,opacity:1,duration:.6,delay:.25,ease:'expo.out'});
});
addEventListener('pageshow',e=>{if(e.persisted&&curtain)gsap.set(curtain,{yPercent:-100})});

/* ---------- drawer (join / contact) ---------- */
const drawer=$('#drawer'),scrim=$('#scrim');let lastFocus=null;
function closeDrawer(){if(!drawer||!drawer.classList.contains('on'))return;drawer.classList.remove('on');scrim.classList.remove('on');drawer.setAttribute('aria-hidden','true');if(lenis)lenis.start();if(lastFocus)lastFocus.focus({preventScroll:true})}
A.join=o=>{
 if(!drawer)return;lastFocus=document.activeElement;
 $('#drT').innerHTML=o.title;
 $('#drL').innerHTML=o.rows.map(r=>`<dt>${esc(r[0])}</dt><dd>${esc(r[1])}</dd>`).join('');
 const f=$('#drF');f.dataset.ctx=o.ctx||'';$('.ok',f).hidden=true;
 drawer.classList.add('on');scrim.classList.add('on');drawer.setAttribute('aria-hidden','false');if(lenis)lenis.stop();
 setTimeout(()=>$('#dr-n').focus({preventScroll:true}),500);
};
if(drawer){$('.x',drawer).addEventListener('click',closeDrawer);scrim.addEventListener('click',closeDrawer)}

/* ---------- forms: no destination yet, show an honest confirmation ---------- */
$$('form.cform').forEach(f=>f.addEventListener('submit',e=>{
 e.preventDefault();const ok=$('.ok',f),n=$('input[data-r=name]',f),w=$('input[data-r=wa]',f);ok.hidden=false;
 if(!n.value.trim()){ok.textContent=A.t('err_n');n.focus();return}
 if(w&&w.value.replace(/\D/g,'').length<10){ok.textContent=A.t('err_w');w.focus();return}
 const nm=n.value.trim().split(' ')[0];
 const msg={pt:`Obrigado, ${nm}. `,es:`Gracias, ${nm}. `,en:`Thank you, ${nm}. `}[A.lang]+A.L[A.lang].demo;
 ok.textContent=msg;$$('input,textarea',f).forEach(i=>i.value='');
}));
A.prefill=(sel,idx)=>{const s=$(sel);if(s)s.selectedIndex=idx};

/* ---------- cursor + floating preview ---------- */
const cur=$('.cur'),fl=$('#float');
if(FX&&matchMedia('(hover:hover) and (pointer:fine)').matches&&cur){
 const cx=gsap.quickTo(cur,'x',{duration:.25}),cy=gsap.quickTo(cur,'y',{duration:.25});
 const fx=fl?gsap.quickTo(fl,'x',{duration:.6,ease:'power3'}):null,fy=fl?gsap.quickTo(fl,'y',{duration:.6,ease:'power3'}):null;
 addEventListener('mousemove',e=>{cur.classList.add('on');cx(e.clientX);cy(e.clientY);if(fx){fx(e.clientX+170);fy(e.clientY)}});
 document.addEventListener('mouseover',e=>{cur.classList.toggle('big',!!e.target.closest('a,button,summary,.cell,.sp,.ai,.ar-row,.dot,select,label'));if(fl){const r=e.target.closest('[data-float]');fl.classList.toggle('on',!!r);if(r){gsap.to(fl,{scale:1,duration:.5});fl.querySelector('.ph').style.setProperty('--x1',(20+(+r.dataset.float%5)*15)+'%')}else gsap.to(fl,{scale:.6,duration:.4})}});
}

/* ---------- giant type always fits its column ---------- */
function fitGiant(){$$('.giant').forEach(g=>{g.style.fontSize='';const w=g.clientWidth;if(!w)return;let m=0;$$('.ln>span',g).forEach(s=>m=Math.max(m,s.offsetWidth));if(m>w){const fs=parseFloat(getComputedStyle(g).fontSize);g.style.fontSize=(fs*w/m*.98).toFixed(1)+'px'}})}
A.fitGiant=fitGiant;let fgT;addEventListener('resize',()=>{clearTimeout(fgT);fgT=setTimeout(()=>{fitGiant();if(FX)ScrollTrigger.refresh()},150)});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{fitGiant();if(FX)ScrollTrigger.refresh()});

/* ---------- odometer helper ---------- */
A.odo=(el,start)=>{el.innerHTML=String(start).split('').map(()=>`<span class="col">${[0,1,2,3,4,5,6,7,8,9].map(n=>`<span>${n}</span>`).join('')}</span>`).join('');const set=y=>{el.setAttribute('aria-label',y);String(y).split('').forEach((d,i)=>el.children[i].style.transform=`translateY(${-d}em)`)};set(start);return set};

/* ---------- motion ---------- */
const builders=[];A.fx=fn=>builders.push(fn);
function buildFX(){
 gsap.registerPlugin(ScrollTrigger);
 gsap.to('.prog',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
 const ph=$('.phero[data-shrink]');
 if(ph)gsap.timeline({scrollTrigger:{trigger:ph,start:'top top',end:'bottom top',scrub:true}}).fromTo($('.phero>.media',ph),{clipPath:'inset(0% 0% 0% 0% round 0px)'},{clipPath:'inset(8% 5% 8% 5% round 28px)',ease:'none'},0).to($('.in',ph),{yPercent:-25,opacity:0,ease:'none'},0);
 $$('.scrub').forEach(p=>ScrollTrigger.create({trigger:p,start:'top 82%',end:'bottom 45%',onUpdate:s=>paintScrub(p,s.progress)}));
 $$('.media[data-par] .ph').forEach(ph=>gsap.fromTo(ph,{yPercent:-8},{yPercent:8,ease:'none',scrollTrigger:{trigger:ph.parentNode,start:'top bottom',end:'bottom top',scrub:true}}));
 $$('[data-rv]').forEach(el=>gsap.to(el,{opacity:1,y:0,duration:1.2,ease:'expo.out',scrollTrigger:{trigger:el,start:'top 88%'}}));
 $$('.giant:not([data-in])').forEach(g=>gsap.to($$('.ln>span',g),{y:0,duration:1.4,stagger:.12,ease:'expo.out',scrollTrigger:{trigger:g,start:'top 88%'}}));
 $$('[data-count]').forEach(el=>{const o={v:0},to=+el.dataset.count;ScrollTrigger.create({trigger:el,start:'top 88%',once:true,onEnter:()=>gsap.to(o,{v:to,duration:1.8,ease:'power3.out',onUpdate:()=>el.textContent=Math.round(o.v)})})});
 const ps=$$('.panel');ps.forEach((p,i)=>{if(i<ps.length-1)gsap.to(p,{scale:.94,ease:'none',scrollTrigger:{trigger:ps[i+1],start:'top 70%',end:'top 15%',scrub:true}})});
 $$('[data-drift]').forEach(r=>{const d=+r.dataset.drift;gsap.fromTo(r,{xPercent:d<0?0:-25},{xPercent:d<0?-25:0,ease:'none',scrollTrigger:{trigger:r.parentNode,start:'top bottom',end:'bottom top',scrub:true}})});
 builders.forEach(fn=>fn());
}
function intro(){
 const tl=gsap.timeline();
 const ld=$('.loader');
 if(ld&&!store.get('adac-seen',1)){
  store.set('adac-seen','1',1);if(lenis)lenis.stop();
  const c={v:0};
  tl.to(c,{v:230,duration:1.3,ease:'power2.inOut',onUpdate:()=>$('#ldc').textContent=String(Math.round(c.v)).padStart(3,'0')})
    .to(ld,{yPercent:-100,duration:1,ease:'expo.inOut',onComplete:()=>{ld.remove();if(lenis)lenis.start()}},'+=.15');
  if(curtain)gsap.set(curtain,{yPercent:-100});
 }else{
  if(ld)ld.remove();
  if(curtain){const here=location.pathname.split('/').pop()||'index.html';curtain.querySelector('span').innerHTML=PN[A.lang][here]||'';tl.to(curtain.querySelector('span'),{yPercent:-40,opacity:0,duration:.5,ease:'power2.in'}).to(curtain,{yPercent:-100,duration:.9,ease:'expo.inOut'},'-=.2')}
 }
 const hm=$('.phero>.media .ph, .hero>.media .ph');
 if(hm)tl.from(hm,{scale:1.35,duration:1.8,ease:'expo.out'},'-=.6');
 const g=$$('.giant[data-in] .ln>span');
 if(g.length)tl.to(g,{y:0,duration:1.3,stagger:.12,ease:'expo.out'},'-=1.5');
 const hr=$$('.phero .hrow, .phero .crumb');
 if(hr.length)tl.from(hr,{opacity:0,y:30,duration:1,stagger:.08,ease:'expo.out'},'-=1');
}
function start(){
 applyLang();tagMedia();fitGiant();
 if(FX){buildFX();intro();ScrollTrigger.refresh();addEventListener('load',()=>ScrollTrigger.refresh());if('ResizeObserver' in window){let lh=0,rT;new ResizeObserver(()=>{clearTimeout(rT);rT=setTimeout(()=>{const h=document.documentElement.scrollHeight;if(Math.abs(h-lh)>2){ScrollTrigger.refresh();lh=document.documentElement.scrollHeight}},180)}).observe(document.body)}}
 else{$$('.loader,.curtain').forEach(e=>e.remove());$$('.scrub').forEach(p=>paintScrub(p,1))}
}
A.start=start;
document.addEventListener('DOMContentLoaded',start);
})();
