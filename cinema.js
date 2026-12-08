// ÉNERGIA — couche cinématique : mouvement ambiant, caméra, menu déroulant, particules, télémétrie.
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const still=()=>matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.classList.contains('reduce-motion');
const AMB='.nav-item,.brand,.metric-card,.hero-meta span,.hero-actions .button,.chapter-tile,.definition-card,.activity-card,.aside-card,.home-chapter-row,.recent-row,.results-panel,.process-node,.world-map-card,.map-quiz-panel,.question-card,.answer-option,.map-mode-tab,.mode-chip,.country-option,.country-select-chip,.question-dots span,.session-outline,.session-tip,.activity-progress,.practice-toolbar,.practice-counter,.sidebar-progress,.sidebar-user,.top-progress,.resume-button,.drag-chip,.sortable-item,.match-row,.drop-zone,.visual-prompt,.empty-state,.helper-banner,.section-heading,.page-intro,.dashboard-section,.reco-card,.reco-panel .section-heading,.correction-card,.concept-pill,.concept-panel,.result-hero,.chapter-score-row,.results-overview article,.pre-submit-row,.review-header,.mistake-list>*,.metric-icon,.energy-orbit,.hero-copy h1';
const CALM='.correction-card,.chapter-score-row,.question-card,.answer-option,.match-row,.sortable-item,.visual-prompt,.helper-banner,.activity-progress';
function ambient(root){
  $$(AMB,root).forEach((el,i)=>{
    if(el.classList.contains('cx'))return;
    const calm=el.matches(CALM),s=el.style;
    el.classList.add('cx','m'+(1+(i*5+el.className.length)%4));
    el.dataset.in='lrbtz'[(i+el.className.length)%5];
    s.setProperty('--a',(calm?1.5:2.5+Math.random()*4).toFixed(1)+'px');
    s.setProperty('--s',(calm?10+Math.random()*6:6+Math.random()*8).toFixed(1)+'s');
    s.setProperty('--d',(-Math.random()*9).toFixed(1)+'s');
    s.setProperty('--e',(Math.min(i,16)*.055).toFixed(2)+'s');
  });
}
function countUp(root){
  if(still())return;
  $$('.metric-card strong,.practice-counter strong,.hero-meta b,.session-outline strong,.result-score-ring strong,.results-average strong,.results-overview b,.pre-submit-summary strong',root).forEach(el=>{
    const n=el.firstChild;if(!n||n.nodeType!==3)return;
    const m=n.textContent.match(/^(\d+)(.*)$/s);if(!m)return;
    const to=+m[1],len=m[1].length,t0=performance.now(),dur=900+Math.random()*500;
    const tick=t=>{const k=Math.min(1,(t-t0)/dur),v=Math.round(to*(1-Math.pow(1-k,3)));n.textContent=String(v).padStart(len,'0')+m[2];if(k<1)requestAnimationFrame(tick)};
    requestAnimationFrame(tick);
  });
}
// Transition de vue : mouvement de caméra différent selon la section + balayage lumineux
const wipe=document.body.appendChild(Object.assign(document.createElement('div'),{className:'cx-wipe'}));
wipe.innerHTML='<i></i>';wipe.setAttribute('aria-hidden','true');
const app=$('#app-content');let last='';
function onView(){
  const key=$('#topbar-section')?.textContent||'',k='cam'+(1+[...key].reduce((a,c)=>a+c.charCodeAt(0),0)%4);
  app.classList.remove('cam1','cam2','cam3','cam4');
  if(!still()){void app.offsetWidth;app.classList.add(k);wipe.classList.remove('go');void wipe.offsetWidth;wipe.classList.add('go');}
  ambient(app);countUp(app);hot();
  if(key!==last){last=key;}
}
new MutationObserver(()=>{enhanceSelects();onView();}).observe(app,{childList:true});
// Menu déroulant premium (souris, tactile, clavier)
let closeOpen=null;
function enhanceSelects(){$$('select.select-field',app).forEach(build)}
function build(sel){
  if(sel.dataset.csel)return;sel.dataset.csel='1';
  const id=(sel.id||'csel'+Math.random().toString(36).slice(2,6))+'-list',w=document.createElement('div');w.className='csel';
  const btn=document.createElement('button');btn.type='button';btn.className='csel-btn';
  btn.setAttribute('role','combobox');btn.setAttribute('aria-haspopup','listbox');btn.setAttribute('aria-expanded','false');btn.setAttribute('aria-controls',id);
  const lab=sel.id&&$(`label[for="${sel.id}"]`);if(lab){lab.id=lab.id||id+'-lab';btn.setAttribute('aria-labelledby',lab.id)}
  btn.innerHTML='<span class="csel-val"></span><i class="csel-chev"></i>';
  const ul=document.createElement('ul');ul.id=id;ul.className='csel-list';ul.setAttribute('role','listbox');
  ul.innerHTML=[...sel.options].map((o,i)=>`<li role="option" id="${id}-${i}" style="--i:${i}">${o.textContent}</li>`).join('');
  sel.before(w);w.append(sel,btn,ul);sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
  const lis=[...ul.children];let act=0;
  const sync=()=>{btn.firstChild.textContent=sel.selectedOptions[0]?.textContent||'';lis.forEach((li,i)=>li.setAttribute('aria-selected',i===sel.selectedIndex))};
  const mark=i=>{act=Math.max(0,Math.min(lis.length-1,i));lis.forEach((li,j)=>li.classList.toggle('is-active',j===act));btn.setAttribute('aria-activedescendant',lis[act].id);lis[act].scrollIntoView({block:'nearest'})};
  const close=()=>{w.classList.remove('open');btn.setAttribute('aria-expanded','false');if(closeOpen===close)closeOpen=null};
  const open=()=>{closeOpen&&closeOpen();const r=btn.getBoundingClientRect();w.classList.toggle('up',innerHeight-r.bottom<260&&r.top>innerHeight-r.bottom);w.classList.add('open');btn.setAttribute('aria-expanded','true');mark(sel.selectedIndex);closeOpen=close};
  const pick=i=>{sel.selectedIndex=i;sel.dispatchEvent(new Event('change',{bubbles:true}));sync();close();btn.focus()};
  btn.addEventListener('click',()=>w.classList.contains('open')?close():open());
  btn.addEventListener('keydown',e=>{const o=w.classList.contains('open'),k=e.key;
    if(k==='ArrowDown'||k==='ArrowUp'){e.preventDefault();o?mark(act+(k==='ArrowDown'?1:-1)):open()}
    else if(k==='Home'||k==='End'){if(o){e.preventDefault();mark(k==='Home'?0:lis.length)}}
    else if(k==='Enter'||k===' '){e.preventDefault();o?pick(act):open()}
    else if(k==='Escape'&&o){e.preventDefault();e.stopPropagation();close()}
    else if(k==='Tab')close();
    else if(k.length===1){const j=lis.findIndex((li,i)=>i>act&&li.textContent.toLowerCase().startsWith(k.toLowerCase()));if(j>-1){o?mark(j):pick(j)}}});
  lis.forEach((li,i)=>{li.addEventListener('pointerdown',e=>e.preventDefault());li.addEventListener('click',()=>pick(i));li.addEventListener('pointermove',()=>act!==i&&mark(i))});
  sel.addEventListener('focus',()=>btn.focus());sync();
}
document.addEventListener('pointerdown',e=>{if(closeOpen&&!e.target.closest('.csel'))closeOpen()});
// Réticule, parallaxe, télémétrie, particules
const tele=Object.assign(document.createElement('div'),{className:'cx-telemetry'});tele.setAttribute('aria-hidden','true');document.body.append(tele);
const ret=Object.assign(document.createElement('div'),{className:'cx-reticle'});ret.setAttribute('aria-hidden','true');document.body.append(ret);
let mx=innerWidth/2,my=innerHeight/2,rx=mx,ry=my,raf=0;
function hot(){}
addEventListener('pointermove',e=>{
  mx=e.clientX;my=e.clientY;
  if(still())return;
  if(e.pointerType==='mouse'){ret.classList.add('on');ret.classList.toggle('hot',!!e.target.closest('button,a,label,.csel-list li,[data-action]'))}
  document.documentElement.style.setProperty('--px',(mx/innerWidth-.5).toFixed(3));document.documentElement.style.setProperty('--py',(my/innerHeight-.5).toFixed(3));
  if(!raf)raf=requestAnimationFrame(loop);
},{passive:true});
function loop(){raf=0;rx+=(mx-rx)*.2;ry+=(my-ry)*.2;ret.style.transform=`translate(${rx.toFixed(1)}px,${ry.toFixed(1)}px)`;
  tele.innerHTML=`X ${String(Math.round(mx)).padStart(4,'0')} · Y ${String(Math.round(my)).padStart(4,'0')}<br>PROFONDEUR ${Math.round(scrollY)}<br>SYNC ${new Date().toLocaleTimeString('fr-CA')}`;
  if(Math.abs(mx-rx)>.5||Math.abs(my-ry)>.5)raf=requestAnimationFrame(loop)}
setInterval(()=>{if(!document.hidden&&!still())tele.innerHTML=tele.innerHTML.replace(/SYNC .*$/,'SYNC '+new Date().toLocaleTimeString('fr-CA'))},1000);
const cv=Object.assign(document.createElement('canvas'),{className:'cx-particles'});cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
const g=cv.getContext('2d');let P=[],W=0,H=0;
function size(){W=cv.width=innerWidth;H=cv.height=innerHeight;P=Array.from({length:Math.min(55,Math.round(W*H/26000))},()=>({x:Math.random()*W,y:Math.random()*H,r:.6+Math.random()*1.6,vx:(Math.random()-.5)*.18,vy:-.05-Math.random()*.22,p:Math.random()*6}))}
function draw(t){if(!document.hidden&&!still()){g.clearRect(0,0,W,H);for(const p of P){p.x+=p.vx+Math.sin(t/2600+p.p)*.12;p.y+=p.vy;if(p.y<-5){p.y=H+5;p.x=Math.random()*W}if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;g.globalAlpha=.25+.35*Math.abs(Math.sin(t/1700+p.p));g.fillStyle='#79efff';g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()}}requestAnimationFrame(draw)}
size();addEventListener('resize',size);requestAnimationFrame(draw);
ambient(document.body);enhanceSelects();countUp(app);
