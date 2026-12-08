import { activities, chapters, questionBank } from './data.js';
import { biasSort } from './learning.js';

const byId = id => questionBank.find(q=>q.id===id);
const shuffled = list => biasSort([...list].sort(()=>Math.random()-.5));
const clone = x => JSON.parse(JSON.stringify(x));

const custom = {
  truefalse: [
    {id:'tf1',ch:'sources',p:'Hydraulique est associé à l’eau.',a:'Vrai',o:['Vrai','Faux'],e:'Hydraulique = eau.'},
    {id:'tf2',ch:'sources',p:'Le solaire est associé au vent.',a:'Faux',o:['Vrai','Faux'],e:'solaire = soleil.'},
    {id:'tf3',ch:'sables',p:'Le pétrole conventionelle est liquide.',a:'Vrai',o:['Vrai','Faux'],e:'Pétrole conventionelle = Liquide.'},
    {id:'tf4',ch:'transport',p:'Le train coûte 2-3x moins cher que l’oléoduc.',a:'Faux',o:['Vrai','Faux'],e:'Les notes disent : Train = 2-3x plus $ que oléoduc.'},
    {id:'tf5',ch:'biocarburants',p:'Les notes donnent comme avantage que les biocarburants émettent moins de GES que les carburants à base de pétrole comme l’essence.',a:'Vrai',o:['Vrai','Faux'],e:'C’est l’avantage indiqué dans les notes.'}
  ],
  fill: [
    {id:'f1',ch:'sources',p:'Source énergétique = Tout ce qui permet de produire de ___ .',a:'énergie',e:'La définition complète est « Tout ce qui permet de produire de l’énergie ». '},
    {id:'f2',ch:'sables',p:'Le tuyau qui transporte le pétrole sur de grandes distances est un ___ .',a:'oléoduc',alts:['oleoduc'],e:'Oléoduc = tuyau de gros diamètre qui sert au transport du pétrole sur de grande distance.'},
    {id:'f3',ch:'sables',p:'Le tuyau qui transporte le gaz naturel sur de grandes distances est un ___ .',a:'gazoduc',e:'Gazoduc = tuyau de gros diamètre qui sert au transport du gaz naturel sur de grande distance.'},
    {id:'f4',ch:'petrole',p:'Le carburant est transporté jusqu’aux stations par ___ .',a:'camion citerne',alts:['camion-citerne'],e:'Le transport du carburant jusqu’aux stations se fait par camion citerne.'}
  ],
  categorize: {
    id:'cat1',ch:'sources',p:'Classe les sources selon les deux catégories utilisées dans les notes.',categories:['Renouvable','Non renouvable'],items:[
      ['Éolienne','Renouvable'],['Hydraulique','Renouvable'],['solaire','Renouvable'],['biomasse','Renouvable'],['géothermique','Renouvable'],['Nucléaire','Non renouvable'],['Fossile','Non renouvable']
    ],e:'Les notes placent Éolienne, Hydraulique, solaire, biomasse et géothermique sous « renouvable », puis Nucléaire et Fossile sous « non renouvable ».'
  },
  odd: [
    {id:'od1',ch:'sources',p:'Quel élément ne fait pas partie des types d’hydrocarbure listés ?',a:'biomasse',o:['Gaz naturel','Pétrole','charbon','biomasse'],e:'Les types d’hydrocarbure sont Gaz naturel, Pétrole et charbon.'},
    {id:'od2',ch:'exploitation',p:'Quel élément n’est pas associé à une infrastructure d’exploitation dans la liste ?',a:'Raffinerie',o:['Forage','Mine de charbon','Barrage','Raffinerie'],e:'La raffinerie apparaît dans la liste des infrastructures de transformation.'},
    {id:'od3',ch:'transport',p:'Quel élément n’est pas indiqué comme moyen d’acheminement du pétrole vers une raffinerie ?',a:'Camion citerne',o:['pipeline','bateau','train','Camion citerne'],e:'Pipeline, bateau ou train sont indiqués pour l’acheminement vers une raffinerie. Le camion citerne transporte le carburant jusqu’aux stations.'}
  ],
  category: [
    {id:'ct1',ch:'sources',p:'Classe chaque source dans sa catégorie.',categories:['Renouvable','Non renouvable'],items:[['Éolienne','Renouvable'],['Nucléaire','Non renouvable']],e:'Les associations sont inscrites sous les deux catégories de source dans les notes.'}
  ],
  visual: [
    {id:'v1',ch:'exploitation',p:'Illustration : un barrage retient de l’eau. Quelle infrastructure est représentée ?',a:'Barrage',o:['Barrage','Forage','Mine de charbon'],visual:'▤',e:'Capter = Barrage = eau.'},
    {id:'v2',ch:'transformation',p:'Illustration : une installation associée au soleil. Quelle installation est nommée dans les notes ?',a:'Panneaux solaire',o:['Panneaux solaire','Centrale thermique','Raffinerie'],visual:'☼',e:'Panneaux solaire = soleil.'},
    {id:'v3',ch:'exploitation',p:'Illustration : une installation avec des pales associée au vent. Quelle infrastructure est représentée ?',a:'Éolienne',o:['Éolienne','Mine de charbon','Barrage'],visual:'✳',e:'Éolienne = vent.'}
  ],
  error: [
    {id:'er1',ch:'sources',p:'Trouve l’erreur : « Hydraulique = soleil. »',a:'Hydraulique = eau',o:['Hydraulique = eau','solaire = soleil','Aucune erreur'],e:'Hydraulique = eau; solaire = soleil.'},
    {id:'er2',ch:'sables',p:'Trouve l’erreur : « Un gazoduc transporte le pétrole sur de grandes distances. »',a:'Un oléoduc transporte le pétrole.',o:['Un oléoduc transporte le pétrole.','Un gazoduc transporte le gaz naturel.','Aucune erreur'],e:'Oléoduc = transport du pétrole; gazoduc = transport du gaz naturel.'},
    {id:'er3',ch:'petrole',p:'Trouve l’erreur : « Le carburant est transporté aux stations par train. »',a:'Le carburant est transporté par camion citerne.',o:['Le carburant est transporté par camion citerne.','Le pétrole peut être acheminé par train jusqu’à une raffinerie.','Aucune erreur'],e:'Le train peut acheminer le pétrole vers une raffinerie; le carburant va aux stations par camion citerne.'}
  ],
  imageMatch: [
    {id:'im1',ch:'exploitation',p:'Associe chaque illustration à la ressource correspondante dans les notes.',visualItems:['⚒','▤','▥','✳'],pairs:[['Forage','gaz naturel'],['Mine de charbon','charbon'],['Barrage','eau'],['Éolienne','vent']],e:'Les notes associent le forage au gaz naturel, la mine de charbon au charbon, le barrage à l’eau et l’éolienne au vent.'}
  ],
  inverse: [
    {id:'iv1',ch:'sources',p:'« division des atomes d’uranium » correspond à quelle source ?',a:'Nucléaire',e:"Source énergie non renouvable = Nucléaire = division des atomes d'uranium."},
    {id:'iv2',ch:'sources',p:'« combustion des hydrocarbures » correspond à quelle source ?',a:'Fossile',e:'Fossile = combustion des hydrocarbures.'},
    {id:'iv3',ch:'sables',p:'« tuyau de gros diamètre qui sert au transport du pétrole sur de grande distance » : quel est le terme ?',a:'Oléoduc',alts:['oléoduc'],e:'Oléoduc = tuyeau de gros diamètre qui sert au transport du pétrole sur de grande distance.'},
    {id:'iv4',ch:'sables',p:'« tuyau de gros diamètre qui sert au transport du gaz naturel sur de grande distance » : quel est le terme ?',a:'Gazoduc',e:'Gazoduc = tuyeau de gros diamètre qui sert au transport du gaz naturel sur de grande distance.'}
  ]
};

const selectIds = {
  qcm:['q01','q03','q05','q06','q14','q16','q17','q19','q24','q26'],
  matching:['q04','q12','q13'],
  order:['q15','q22'],
  written:['q08','q09','q11','q20','q21'],
  multi:['q07','q10','q23','q27'],
  compare:['q18','q19','q25'],
  infrastructure:['q12','q13','q30'],
  exam:questionBank.map(q=>q.id),
  statements:['q07','q10','q23','q27'],
  inverse:['q08','q20','q21','q01'],
  noHints:['q08','q11','q20','q21'],
  revision:questionBank.map(q=>q.id),
  confidence:['q01','q03','q06','q14','q19','q26'],
  timed:['q01','q03','q05','q06','q14','q16','q17','q19','q24','q26'],
  trap:['q28','q29','q18','q19','q25'],
  diagram:['q15','q22','q12','q13'],
  sequence:['q15','q22']
};

function setUi(q, ui) { return {...clone(q), ui}; }
function questionUi(q) { return q.type==='order'?'order':q.type==='written'?'text':q.type==='multi'?'multi':q.type==='association'?'matching':q.type==='vrai_faux'?'choice':'choice'; }

export function buildActivity(activityId, options={}) {
  const meta = activities.find(a=>a.id===activityId) || activities[0];
  const mode = meta.mode;
  let list=[];
  if (mode==='map') return {id:activityId,title:meta.title,mode,questions:[],timeLimit:0};
  if (options.chapter) {
    list=questionBank.filter(q=>q.ch===options.chapter).map(q=>setUi(q,questionUi(q)));
    if (!list.length) list=questionBank.slice(0,3).map(q=>setUi(q,questionUi(q)));
    return {id:activityId,title:meta.title,mode,questions:shuffled(list).slice(0,5),timeLimit:0,chapter:options.chapter};
  }
  if (mode==='truefalse') list=custom.truefalse.map(q=>setUi(q,'choice'));
  else if (mode==='fill') list=custom.fill.map(q=>setUi(q,'text'));
  else if (mode==='categorisation'||mode==='classement') list=[setUi(custom.categorize,'categorize')];
  else if (mode==='category_type') list=custom.category.map(q=>setUi(q,'categorize'));
  else if (mode==='odd') list=custom.odd.map(q=>setUi(q,'choice'));
  else if (mode==='visual') list=custom.visual.map(q=>setUi(q,'visual'));
  else if (mode==='error') list=[...custom.error.map(q=>setUi(q,'choice')),setUi(byId('q29'),'choice')];
  else if (mode==='image_match') list=custom.imageMatch.map(q=>setUi(q,'matching'));
  else if (mode==='inverse') list=custom.inverse.map(q=>setUi(q,'text'));
  else if (mode==='infrastructure') list=[...custom.visual.map(q=>setUi(q,'visual')),setUi(byId('q30'),'choice')];
  else if (mode==='diagram') list=[setUi({id:'d1',ch:'petrole',p:'EXTRACTION → acheminement → [________] → transport par camion citerne → distribution. Quelle installation transforme le pétrole brut ?',a:'raffinerie',e:'La raffinerie transforme le pétrole brut en différent produit, dont le carburant.'},'text'),setUi({id:'d2',ch:'transformation',p:'Panneaux solaire = soleil ; Centrale thermique = [________].',a:'biomasse',e:'Les notes indiquent : Centrale thermique = Biomasse.'},'text'),setUi({id:'d3',ch:'sables',p:'À moins de 75 m, le bitume est pompé par oléoduc vers une [________].',a:'usine de traitement',e:'Les notes indiquent que les sables sont pompés par oléoduc vers une usine de traitement.'},'text')]
  else {
    const ids=selectIds[mode] || selectIds.qcm;
    list=ids.map(id=>byId(id)).filter(Boolean).map(q=>{
      const ui = mode==='written'||mode==='inverse'||mode==='no_hints'?'text':mode==='order'||mode==='sequence'?'order':mode==='matching'?'matching':mode==='multi'||mode==='statements'?'multi':mode==='compare'||mode==='confidence'||mode==='trap'||mode==='timed'?'choice':questionUi(q);
      return setUi(q,ui);
    });
  }
  if (options.chapter) list=list.filter(q=>q.ch===options.chapter || q.ch===chapters.find(c=>c.id===options.chapter)?.id);
  if (mode==='revision') {
    const bad=new Set(options.state?.mistakes || []);
    const missed=options.state?.mistakeQuestions?.length?options.state.mistakeQuestions:questionBank.filter(q=>bad.has(q.id));
    list=missed.map(q=>setUi(q,q.ui||questionUi(q)));
  }
  if (mode==='retry') {
    const bad=new Set(options.state?.mistakes || []);
    const missed=options.state?.mistakeQuestions?.length?options.state.mistakeQuestions:questionBank.filter(q=>bad.has(q.id));
    list=missed.map(q=>setUi(q,q.ui||questionUi(q)));
    // Une révision des erreurs reste vide tant qu’aucune réponse n’a été manquée.
  }
  if (mode==='exam') list=shuffled(list);
  if (mode==='timed') list=shuffled(list).slice(0,5);
  if (['qcm','confidence'].includes(mode)) list=shuffled(list).slice(0,5);
  if (['matching','order','written','multi','compare','infrastructure','inverse','no_hints','trap','diagram','sequence','statements'].includes(mode)) list=shuffled(list).slice(0,5);
  if (!list.length && !['revision','retry'].includes(mode)) list=questionBank.slice(0,3).map(q=>setUi(q,'choice'));
  return {id:activityId,title:meta.title,mode,questions:list,timeLimit:mode==='timed'?90:0,chapter:options.chapter||null};
}

const normalize = s => String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,' ').replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim();
function closeSpelling(a,b) {
  if(a===b) return true;
  if(!a||!b||Math.abs(a.length-b.length)>2) return false;
  let prev=Array.from({length:b.length+1},(_,i)=>i);
  for(let i=1;i<=a.length;i++){const cur=[i];for(let j=1;j<=b.length;j++)cur[j]=Math.min(cur[j-1]+1,prev[j]+1,prev[j-1]+(a[i-1]===b[j-1]?0:1));prev=cur;}
  return prev[b.length] <= (Math.max(a.length,b.length)>18?2:1);
}

export function gradeAnswer(q, answer) {
  if (answer===undefined || answer===null || (typeof answer==='string'&&!answer.trim()) || (Array.isArray(answer)&&!answer.length)) return false;
  if (q.ui==='order') return Array.isArray(answer)&&answer.length===q.a.length&&answer.every((v,i)=>normalize(v)===normalize(q.a[i]));
  if (q.ui==='multi') {
    const expected=Array.isArray(q.a)?q.a.map(normalize).sort():[];
    const actual=Array.isArray(answer)?answer.map(normalize).sort():[];
    return expected.length===actual.length&&expected.every((v,i)=>v===actual[i]);
  }
  if (q.ui==='matching') {
    if (!q.pairs || typeof answer!=='object') return false;
    return q.pairs.every(([k,v])=>normalize(answer[k])===normalize(v));
  }
  if (q.ui==='categorize') {
    if (!q.items || typeof answer!=='object') return false;
    return q.items.every(([k,v])=>normalize(answer[k])===normalize(v));
  }
  const valid=[q.a,...(q.alts||[])].map(normalize);
  const actual=normalize(answer);
  return valid.some(expected=>closeSpelling(actual,expected));
}

export function renderQuestion(q, index, total, answerState={}) {
  const ui=q.ui||'choice';
  const progress=`<div class="activity-progress"><div class="activity-progress-meta"><span><i class="scan-status-dot"></i> DÉFI ${String(index+1).padStart(2,'0')} / ${String(total).padStart(2,'0')}</span><span>ANALYSE ${(Math.round((index/total)*100))} %</span></div><div class="progress-track"><i style="width:${(index/total)*100}%"></i></div></div>`;
  let body='';
  if (ui==='choice'||ui==='confidence'||ui==='visual'||ui==='diagram') {
    const opts=shuffled(q.o||[q.a]);
    body=`${q.visual?`<div class="visual-prompt">${q.visual}</div>`:''}<div class="answer-options">${opts.map((o,i)=>`<label class="answer-option"><input type="radio" name="answer" value="${escapeAttr(o)}" ${answerState.answer===o?'checked':''}><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${escapeHtml(o)}</span></label>`).join('')}</div>`;
  } else if (ui==='text') {
    body=`<label class="field-label" for="written-answer">Ta réponse</label><input id="written-answer" class="text-field" value="${escapeAttr(answerState.answer||'')}" placeholder="Écris ta réponse…" autocomplete="off">`;
  } else if (ui==='multi') {
    body=`<div class="helper-banner">Plusieurs réponses sont possibles.</div><div class="answer-options">${(q.o||[]).map((o,i)=>`<label class="answer-option"><input type="checkbox" name="multi-answer" value="${escapeAttr(o)}" ${(answerState.answer||[]).includes(o)?'checked':''}><span class="option-letter">${String.fromCharCode(65+i)}</span><span>${escapeHtml(o)}</span></label>`).join('')}</div>`;
  } else if (ui==='order') {
    const arr=answerState.answer||shuffle(q.a);
    body=`<div class="helper-banner">Utilise les flèches pour remettre les étapes dans l’ordre.</div><div class="sortable-list">${arr.map((it,i)=>`<div class="sortable-item" draggable="true" data-order-index="${i}"><span class="drag-handle">⠿</span><span>${escapeHtml(it)}</span><div><button data-action="order-up" data-index="${i}" ${i===0?'disabled':''}>↑</button><button data-action="order-down" data-index="${i}" ${i===arr.length-1?'disabled':''}>↓</button></div></div>`).join('')}</div>`;
  } else if (ui==='matching') {
    body=`<div class="matching-list">${q.pairs.map(([left,right],i)=>`<label class="match-row"><span class="match-left">${q.visualItems?`<i>${escapeHtml(q.visualItems[i]||'◈')}</i>`:''}${escapeHtml(left)}</span><select data-match-key="${escapeAttr(left)}"><option value="">Choisir…</option>${shuffle(q.pairs.map(p=>p[1])).map(opt=>`<option ${answerState.answer?.[left]===opt?'selected':''} value="${escapeAttr(opt)}">${escapeHtml(opt)}</option>`).join('')}</select></label>`).join('')}</div>`;
  } else if (ui==='categorize') {
    const current=answerState.answer||{};
    body=`<div class="helper-banner">Glisse chaque élément vers une catégorie ou utilise le menu associé.</div><div class="drag-categorize"><div class="drag-bank"><span class="eyebrow">ÉLÉMENTS À CLASSER</span><div class="drag-items">${q.items.map(([item])=>`<button class="drag-chip ${current[item]?'is-placed':''}" draggable="true" data-drag-item="${escapeAttr(item)}">${escapeHtml(item)}</button>`).join('')}</div></div><div class="drop-columns">${q.categories.map(cat=>`<div class="drop-zone" data-drop-category="${escapeAttr(cat)}"><b>${escapeHtml(cat)}</b><div class="drop-zone-items">${q.items.filter(([it])=>current[it]===cat).map(([it])=>`<span class="placed-chip">${escapeHtml(it)}</span>`).join('')}</div></div>`).join('')}</div><div class="manual-sort">${q.items.map(([it])=>`<label>${escapeHtml(it)}<select data-category-key="${escapeAttr(it)}"><option value="">Choisir une catégorie…</option>${q.categories.map(c=>`<option value="${escapeAttr(c)}" ${current[it]===c?'selected':''}>${escapeHtml(c)}</option>`).join('')}</select></label>`).join('')}</div></div>`;
  }
  const confidence=ui==='confidence'?`<div class="confidence-row"><span>À quel point es-tu certain ?</span>${[['certain','Certain'],['unsure','Incertain'],['guess','Je devine']].map(([v,l])=>`<button data-action="confidence" data-value="${v}" class="confidence-chip ${answerState.confidence===v?'selected':''}">${l}</button>`).join('')}</div>`:'';
  return `<div class="challenge-shell"><div class="challenge-topline"><span><i class="scan-status-dot"></i> SYSTÈME D’ÉVALUATION</span><span>CANAL ${String(index+1).padStart(2,'0')} · ${escapeHtml((q.ch||'ÉNERGIA').toUpperCase())}</span></div>${progress}<div class="question-card"><div class="question-reticle reticle-tl"></div><div class="question-reticle reticle-tr"></div><div class="question-reticle reticle-bl"></div><div class="question-reticle reticle-br"></div><div class="question-tag"><span>IDENTIFICATION DE LA CIBLE</span><span>${ui==='multi'?'CHOIX MULTIPLES':ui==='order'?'ORDRE':ui==='text'?'RÉPONSE ÉCRITE':ui==='matching'?'CORRESPONDANCE':'QUESTION'}</span></div><div class="question-prompt-row"><span class="prompt-index">Q${String(index+1).padStart(2,'0')}</span><h2>${escapeHtml(q.p)}</h2></div>${body}${confidence}<div class="question-actions"><button class="button button-primary" data-action="submit-answer"><span class="button-scan">⌁</span> Valider ma réponse <span>→</span></button>${index>0?'<button class="button button-quiet" data-action="previous-question">← Précédent</button>':''}</div><div class="question-footline"><span>RÉPONSE EN ATTENTE</span><span>ENTRÉE UTILISATEUR // ACTIVE</span></div></div></div>`;
}

export function escapeHtml(s='') { return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
export function escapeAttr(s='') { return escapeHtml(s); }
function shuffle(a) { return [...a].sort(()=>Math.random()-.5); }
