// ÉNERGIA — intelligence d’apprentissage : mémoire par notion, pas de répétition (34), difficulté adaptative (26),
// détection de l’oubli (27) et recommandations personnalisées (24). Données stockées dans la progression locale.
import { chapters, questionBank } from './data.js';
let S=null;const DAY=864e5;
export const bindState=s=>{S=s};
const chOf=id=>questionBank.find(q=>q.id===id)?.ch;
const chTitle=id=>chapters.find(c=>c.id===id)?.title||'Cours';
// 27 — mémoire par question : une notion maîtrisée (2 bonnes réponses d’affilée) puis ratée est « oubliée »
export function recordLearning(state,details){
  state.memory=state.memory||{};state.forgotten=state.forgotten||[];const now=Date.now();
  details.forEach(({q,correct})=>{
    if(!q?.id)return;
    const m=state.memory[q.id]||{seen:0,right:0,wrong:0,streak:0};m.seen++;m.last=now;
    if(correct){m.right++;m.streak++;m.lastRight=now;if(m.streak>=2)m.mastered=true;state.forgotten=state.forgotten.filter(id=>id!==q.id)}
    else{if(m.mastered&&!state.forgotten.includes(q.id))state.forgotten.push(q.id);m.wrong++;m.streak=0;m.mastered=false}
    state.memory[q.id]=m;
  });
}
// 34 — ordre de priorité : notions à retravailler et jamais vues d’abord, bonnes réponses récentes (< 2 jours) en dernier
const weight=q=>{const m=S?.memory?.[q.id];if(!m)return 0;
  if(m.streak>0&&Date.now()-(m.lastRight||0)<2*DAY)return 5+m.streak;
  return m.streak===0?-1:2};
export function biasSort(list){
  if(!S||!list.length||typeof list[0]!=='object'||!list[0]?.id)return list;
  return list.map(q=>[q,weight(q)+Math.random()*1.4]).sort((a,b)=>a[1]-b[1]).map(x=>x[0]);
}
// 26 — niveau choisi d’après les 5 dernières évaluations
export function adaptiveLevel(state){
  const r=(state.results||[]).filter(x=>x.activityId!=='map').slice(-5);if(!r.length)return{level:'standard',label:'Standard'};
  const avg=r.reduce((a,x)=>a+x.percent,0)/r.length;
  return avg>=85?{level:'challenge',label:'Défi sans choix'}:avg<60?{level:'guided',label:'Accompagné'}:{level:'standard',label:'Standard'};
}
// 24 — prochaine étape recommandée
export function recommend(state){
  const out=[],f=(state.forgotten||[]).filter(id=>chOf(id)),mist=state.mistakes||[];
  if(f.length){const names=[...new Set(f.map(id=>chTitle(chOf(id))))].slice(0,3).join(', ');
    out.push({k:'OUBLI DÉTECTÉ',t:`${f.length} notion${f.length>1?'s':''} oubliée${f.length>1?'s':''}`,w:`Déjà maîtrisée${f.length>1?'s':''}, mais ratée${f.length>1?'s':''} depuis : ${names}.`,a:'start-activity',d:{activity:'mistakes'},cta:'Réviser maintenant'})}
  const score={};mist.forEach(id=>{const c=chOf(id);if(c)score[c]=(score[c]||0)+1});
  const weak=Object.entries(score).sort((a,b)=>b[1]-a[1])[0];
  if(weak)out.push({k:'POINT FAIBLE',t:chTitle(weak[0]),w:`${weak[1]} question${weak[1]>1?'s':''} à retravailler dans ce chapitre.`,a:'start-chapter-quiz',d:{chapter:weak[0]},cta:'Faire un quiz ciblé'});
  const next=chapters.find(c=>!state.completed?.[c.id]);
  if(next)out.push({k:'À ÉTUDIER',t:next.title,w:'Prochain chapitre non étudié du parcours.',a:'open-chapter',d:{chapter:next.id},cta:'Ouvrir le chapitre'});
  if(out.length<3)out.push({k:'ÉVALUATION',t:'Mini-examen adaptatif',w:'Choisis la difficulté « Adaptatif » pour que le système ajuste le niveau.',a:'start-activity',d:{activity:'exam'},cta:'Lancer le mini-examen'});
  return out.slice(0,3);
}
export function renderRecommendations(state,kicker='PROCHAINE ÉTAPE'){
  return `<section class="reco-panel"><div class="section-heading compact"><div><span class="section-kicker">${kicker}</span><h2>Recommandations du système</h2></div><span class="live-indicator">ANALYSE EN DIRECT</span></div><div class="reco-grid">${recommend(state).map(x=>`<article class="reco-card"><span class="eyebrow">${x.k}</span><h3>${x.t}</h3><p>${x.w}</p><button class="button button-primary" data-action="${x.a}" ${Object.entries(x.d).map(([k,v])=>`data-${k}="${v}"`).join(' ')}>${x.cta} <span>→</span></button></article>`).join('')}</div></section>`;
}
