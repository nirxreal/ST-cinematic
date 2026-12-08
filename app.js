import { activities, chapters, countries, questionBank, originalNotes } from './data.js';
import { renderTheory, renderTheoryIndex } from './theory.js';
import { renderWorldMap, getCountry } from './map.js';
import { loadProgress, saveProgress, clearProgress } from './progress.js';
import { buildActivity, gradeAnswer, renderQuestion, escapeHtml } from './quiz.js';
import { bindState, recordLearning, biasSort, adaptiveLevel, renderRecommendations } from './learning.js';

const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const app = $('#app-content');
let state = loadProgress();
bindState(state);
let view = 'home';
let chapterId = 'sources';
let currentActivity = null;
let activityIndex = 0;
let activityAnswers = [];
let activityStarted = 0;
let timerInterval = null;
let activityResult = null;
let quizLength = 10;
let quizDifficulty = 'standard';
let mapMode = 'identify';
let mapIndex = 0;
let mapFound = [];
let mapSelected = [];
let mapScore = 0;
let mapFeedback = '';
let mapFinished = false;
let mapResolved = false;
let flashIndex = 0;
let flashRevealed = false;
let searchResults = [];

const allDefinitions = chapters.flatMap(ch=>ch.sections.flatMap(s=>(s.cards||[]).map(([term,definition])=>({term,definition,chapter:ch.title,chapterId:ch.id}))));
const normalize = s=>String(s??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[’']/g,' ').replace(/[^a-z0-9\s-]/g,' ').replace(/\s+/g,' ').trim();
const randomize = arr=>[...arr].sort(()=>Math.random()-.5);
const chapterById = id=>chapters.find(c=>c.id===id);
const activityById = id=>activities.find(a=>a.id===id);
const fmtTime = secs=>`${String(Math.floor(secs/60)).padStart(2,'0')}:${String(secs%60).padStart(2,'0')}`;

function persist() { bindState(state); saveProgress(state); updateGlobalProgress(); }
function toast(message, type='info') {
  const node=document.createElement('div'); node.className=`toast toast-${type}`; node.textContent=message;
  $('#toast-region').append(node); setTimeout(()=>node.remove(),3200);
}
function updateGlobalProgress() {
  const done=chapters.filter(c=>state.completed?.[c.id]).length;
  const pct=Math.round(done/chapters.length*100);
  $('#sidebar-progress-value').textContent=`${pct}%`;
  $('#sidebar-progress-bar').style.width=`${pct}%`;
  $('#sidebar-progress-caption').textContent=`${done} chapitre${done>1?'s':''} sur ${chapters.length} étudié${done>1?'s':''}`;
  $('#top-progress-value').textContent=`${pct}%`;
  $('#resume-button').disabled=!state.lastActivity;
}

function setView(next, options={}) {
  view=next;
  if (options.chapter) chapterId=options.chapter;
  $$('.nav-item[data-view]').forEach(el=>el.classList.toggle('active',el.dataset.view===next || (next==='chapter'&&el.dataset.view==='theory')));
  const names={home:'Vue d’ensemble',theory:'Étude / Théorie',chapter:'Étude / Théorie',practice:'Pratique / Quiz',map:'Cartes géographiques',flashcards:'Fiches de révision',results:'Mes résultats',settings:'Paramètres',session:'Activité en cours',review:'Correction détaillée',preSubmit:'Vérification avant envoi'};
  $('#topbar-section').textContent=names[next]||'ÉNERGIA';
  $('#sidebar').classList.remove('mobile-open');
  render();
  app.focus({preventScroll:true});
}

function render() {
  updateGlobalProgress();
  if(timerInterval){clearInterval(timerInterval);timerInterval=null;}
  if(view==='home') app.innerHTML=renderHome();
  else if(view==='theory') app.innerHTML=renderTheoryIndex(state);
  else if(view==='chapter') app.innerHTML=renderTheory(chapterId,state);
  else if(view==='practice') app.innerHTML=renderPractice();
  else if(view==='map') app.innerHTML=renderMapPage();
  else if(view==='flashcards') app.innerHTML=renderFlashcards();
  else if(view==='results') app.innerHTML=renderResults();
  else if(view==='settings') app.innerHTML=renderSettings();
  else if(view==='session') { app.innerHTML=renderSession(); startTimerDisplay(); }
  else if(view==='review') app.innerHTML=renderReview();
  else if(view==='preSubmit') app.innerHTML=renderPreSubmit();
  if(view==='chapter'&&chapterId==='autonomie') mountTheoryMap();
  if(view==='map') updateMapDom();
  if(view==='session') enableDragDrop();
  if(state.settings.reducedMotion) document.documentElement.classList.add('reduce-motion'); else document.documentElement.classList.remove('reduce-motion');
  activateMachineInteractions();
}

function renderHome() {
  const done=chapters.filter(c=>state.completed?.[c.id]).length;
  const attempts=state.results.length;
  const avg=attempts?Math.round(state.results.reduce((sum,r)=>sum+r.percent,0)/attempts):0;
  const recent=state.results.slice(-3).reverse();
  const next=chapters.find(c=>!state.completed?.[c.id])||chapters[chapters.length-1];
  return `<section class="hero-panel"><div class="hero-copy"><span class="hero-eyebrow"><i></i> PLATEFORME D’APPRENTISSAGE · ÉNERGIE</span><h1>Comprendre.<br><em>Relier.</em> Maîtriser.</h1><p>Explore les notions énergétiques, visualise les processus et mesure ta compréhension grâce à des exercices interactifs.</p><div class="hero-actions"><button class="button button-primary" data-action="open-chapter" data-chapter="${next.id}">Reprendre l’étude <span>→</span></button><button class="button button-glass" data-action="start-activity" data-activity="exam">Lancer un mini-examen</button></div><div class="hero-meta"><span><b>08</b> chapitres</span><span><b>28</b> formats d’activité</span><span><b>01</b> carte interactive</span></div></div><div class="hero-visual" aria-hidden="true"><div class="energy-orbit orbit-one"></div><div class="energy-orbit orbit-two"></div><div class="energy-core"><span>✳</span></div><div class="orbit-label label-one">ÉNERGIE</div><div class="orbit-label label-two">RESSOURCES</div><div class="orbit-label label-three">TRANSFORMATION</div><div class="hero-glow"></div></div><div class="hero-gridlines"></div></section>
  <section class="dashboard-section"><div class="section-heading compact"><div><span class="section-kicker">VOTRE ESPACE</span><h2>Vue d’ensemble</h2></div><span class="live-indicator">SAUVEGARDE LOCALE ACTIVE</span></div><div class="metric-grid"><article class="metric-card"><span class="metric-icon cyan">◫</span><span class="metric-label">Chapitres étudiés</span><strong>${done}<small> / ${chapters.length}</small></strong><div class="metric-foot"><div class="progress-track"><i style="width:${done/chapters.length*100}%"></i></div><span>${Math.round(done/chapters.length*100)}%</span></div></article><article class="metric-card"><span class="metric-icon purple">◎</span><span class="metric-label">Activités terminées</span><strong>${attempts}</strong><div class="metric-note">Historique de tes évaluations</div></article><article class="metric-card"><span class="metric-icon green">↗</span><span class="metric-label">Réussite moyenne</span><strong>${avg}<small>%</small></strong><div class="metric-note">Sur l’ensemble des activités</div></article><article class="metric-card"><span class="metric-icon orange">☆</span><span class="metric-label">Notions favorites</span><strong>${state.favorites.length}</strong><div class="metric-note">Définitions enregistrées</div></article></div></section>
  <section class="dashboard-grid"><div class="dashboard-main"><div class="section-heading compact"><div><span class="section-kicker">PARCOURS PÉDAGOGIQUE</span><h2>Continuer à apprendre</h2></div><button class="text-link" data-view="theory">Tous les chapitres <span>→</span></button></div><div class="home-chapter-list">${chapters.slice(0,4).map(c=>`<button class="home-chapter-row" data-action="open-chapter" data-chapter="${c.id}"><span class="home-chapter-symbol">${c.icon}</span><span class="home-chapter-name"><b>${c.number} · ${c.title}</b><small>${c.subtitle}</small></span><span class="home-chapter-status ${state.completed?.[c.id]?'done':''}">${state.completed?.[c.id]?'✓ Étudié':'À voir'}</span><span class="row-arrow">→</span></button>`).join('')}</div></div><aside class="dashboard-aside"><div class="aside-card map-teaser"><span class="section-kicker">EXPLORATION</span><h3>Repères géographiques</h3><p>Retrouve les pays de la liste du cours directement sur une carte interactive.</p><div class="mini-world">${renderWorldMap({clickable:false})}</div><button class="text-link" data-view="map">Ouvrir la carte <span>→</span></button></div><div class="aside-card revision-teaser"><span class="section-kicker">RÉVISION</span><h3>${state.mistakes.length?'Des notions à retravailler':'Prêt à tester tes acquis ?'}</h3><p>${state.mistakes.length?`${state.mistakes.length} question(s) enregistrée(s) dans tes erreurs.`:'Lance une activité courte pour obtenir un premier bilan.'}</p><button class="button button-secondary" data-action="start-activity" data-activity="${state.mistakes.length?'mistakes':'qcm'}">${state.mistakes.length?'Réviser mes erreurs':'Commencer un quiz'} <span>→</span></button></div></aside></section>
  ${renderRecommendations(state)}<section class="dashboard-section"><div class="section-heading compact"><div><span class="section-kicker">DERNIÈRES ACTIVITÉS</span><h2>Historique récent</h2></div><button class="text-link" data-view="results">Voir les résultats <span>→</span></button></div>${recent.length?`<div class="recent-list">${recent.map(r=>`<div class="recent-row"><span class="recent-status ${r.percent>=70?'positive':'needs-work'}">${r.percent}%</span><div><b>${escapeHtml(r.title)}</b><small>${new Date(r.date).toLocaleDateString('fr-CA')} · ${r.correct}/${r.total} bonnes réponses</small></div><span class="recent-time">${r.time||'—'}</span></div>`).join('')}</div>`:'<div class="empty-state"><span>◷</span><b>Aucune activité terminée</b><p>Les résultats apparaîtront ici après ton premier exercice.</p></div>'}</section>`;
}

function renderPractice() {
  return `<div class="page-intro"><div><div class="breadcrumb">ENVIRONNEMENT D’ENTRAÎNEMENT</div><h1>Pratique / Quiz</h1><p>Choisis une mécanique pour tester tes connaissances sous différents angles.</p></div><div class="practice-counter"><strong>28</strong><span>mécaniques<br>d’apprentissage</span></div></div>
  <div class="practice-toolbar"><div><span class="section-kicker">ÉVALUATION COMPLÈTE</span><h2>Mini-examen</h2><p>Un mélange de notions de l’ensemble du cours.</p></div><div class="exam-controls"><label for="quiz-length-select">Nombre de questions</label><select id="quiz-length-select" class="select-field"><option value="5" ${quizLength===5?'selected':''}>5 questions</option><option value="10" ${quizLength===10?'selected':''}>10 questions</option><option value="15" ${quizLength===15?'selected':''}>15 questions</option><option value="20" ${quizLength===20?'selected':''}>20 questions</option></select><label for="quiz-difficulty-select">Difficulté</label><select id="quiz-difficulty-select" class="select-field"><option value="guided" ${quizDifficulty==='guided'?'selected':''}>Accompagné</option><option value="standard" ${quizDifficulty==='standard'?'selected':''}>Standard</option><option value="challenge" ${quizDifficulty==='challenge'?'selected':''}>Défi sans choix</option><option value="adaptive" ${quizDifficulty==='adaptive'?'selected':''}>Adaptatif · auto</option></select><button class="button button-primary" data-action="start-exam">Commencer <span>→</span></button></div></div>
  <div class="section-heading compact"><div><span class="section-kicker">BIBLIOTHÈQUE D’ACTIVITÉS</span><h2>Toutes les mécaniques</h2></div><span class="muted-small">Des formats variés, un objectif : comprendre.</span></div>
  <div class="activity-grid">${activities.map((a,i)=>`<button class="activity-card" data-action="start-activity" data-activity="${a.id}"><span class="activity-icon">${a.icon}</span><span class="activity-number">${String(i+1).padStart(2,'0')}</span><h3>${escapeHtml(a.title)}</h3><p>${escapeHtml(a.desc)}</p><span class="activity-open">Ouvrir l’activité <b>→</b></span></button>`).join('')}</div>`;
}

function startActivity(id, options={}) {
  if(timerInterval){clearInterval(timerInterval);timerInterval=null;}
  if(id==='map') { state.lastActivity=null; persist(); resetMap('identify'); setView('map'); return; }
  let activity=buildActivity(id,{chapter:options.chapter,state});
  if(!activity.questions.length) { toast('Aucune question à réviser pour le moment. Termine une activité pour enregistrer des notions à retravailler.'); setView('practice'); return; }
  if(id==='exam') {
    const diff=quizDifficulty==='adaptive'?adaptiveLevel(state).level:quizDifficulty;
    if(quizDifficulty==='adaptive') toast(`Difficulté adaptative : ${adaptiveLevel(state).label}.`);
    const candidatePool=diff==='guided'?questionBank.filter(q=>['qcm','vrai_faux'].includes(q.type)):questionBank;
    const pool=biasSort(randomize(candidatePool)).slice(0,quizLength);
    activity.questions=pool.map(q=>({...q,ui:q.type==='order'?'order':q.type==='written'?'text':q.type==='multi'?'multi':q.type==='association'?'matching':diff==='challenge'?'text':'choice'}));
  }
  currentActivity=activity; activityIndex=0; activityStarted=Date.now(); activityResult=null;
  activityAnswers=activity.questions.map(q=>q.ui==='order'?{answer:randomize(q.a)}:{});
  state.lastActivity={id:activity.id,title:activity.title,mode:activity.mode,chapter:activity.chapter||null,questions:activity.questions,answers:activityAnswers,index:0,started:activityStarted,timeLimit:activity.timeLimit||0};
  persist();
  setView('session');
}

function renderSession() {
  if(!currentActivity) return `<div class="empty-state"><b>Aucune activité en cours</b><button class="button button-primary" data-view="practice">Retour à la pratique</button></div>`;
  const q=currentActivity.questions[activityIndex];
  const elapsed=Math.floor((Date.now()-activityStarted)/1000);
  return `<div class="session-top"><button class="back-link" data-action="exit-session">← Quitter l’activité</button><div class="session-title"><span class="eyebrow">ACTIVITÉ EN COURS</span><h1>${escapeHtml(currentActivity.title)}</h1></div><div class="session-meta"><span class="session-time" id="session-time">◷ ${fmtTime(elapsed)}</span>${currentActivity.timeLimit?`<span class="time-limit">Limite ${fmtTime(currentActivity.timeLimit)}</span>`:''}</div></div>
  <div class="session-layout"><div class="session-main">${renderQuestion(q,activityIndex,currentActivity.questions.length,activityAnswers[activityIndex]||{})}${currentActivity.mode==='timed'?'<div class="timer-note">Réponds à chaque question avant la fin du temps.</div>':''}</div><aside class="session-aside"><div class="session-outline"><span class="eyebrow">VOTRE PARCOURS</span><strong>${String(activityIndex+1).padStart(2,'0')}<small> / ${String(currentActivity.questions.length).padStart(2,'0')}</small></strong><div class="progress-track"><i style="width:${(activityIndex/currentActivity.questions.length)*100}%"></i></div><div class="question-dots">${currentActivity.questions.map((_,i)=>`<span class="${i===activityIndex?'current':activityAnswers[i]?.submitted?'answered':''}">${i+1}</span>`).join('')}</div></div><div class="session-tip"><span>✦</span><b>À garder en tête</b><p>Appuie-toi sur les formulations et les associations présentes dans tes notes de cours.</p></div><button class="button button-quiet full-width" data-action="skip-question">Passer cette question →</button></aside></div>`;
}

function readCurrentAnswer() {
  const q=currentActivity.questions[activityIndex];
  if(q.ui==='text') return $('#written-answer')?.value||'';
  if(q.ui==='multi') return $$('input[name="multi-answer"]:checked').map(el=>el.value);
  if(q.ui==='matching') { const obj={}; $$('[data-match-key]').forEach(el=>obj[el.dataset.matchKey]=el.value); return obj; }
  if(q.ui==='categorize') { const obj={}; $$('[data-category-key]').forEach(el=>obj[el.dataset.categoryKey]=el.value); return obj; }
  if(q.ui==='order') return $$('.sortable-item').map(el=>el.querySelector('span:nth-child(2)').textContent);
  return $('input[name="answer"]:checked')?.value||'';
}

function submitCurrent() {
  const q=currentActivity.questions[activityIndex];
  const answer=readCurrentAnswer();
  activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer,submitted:true};
  activityAnswers[activityIndex].correct=gradeAnswer(q,answer);
  state.lastActivity={...state.lastActivity,answers:activityAnswers,index:activityIndex}; persist();
  if(state.settings.instantCorrection) {
    toast(activityAnswers[activityIndex].correct?'Bonne réponse.':'Réponse à revoir.',activityAnswers[activityIndex].correct?'success':'warning');
  }
  goNextQuestion();
}
function skipQuestion() {
  activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:null,submitted:true,correct:false,skipped:true};
  goNextQuestion();
}
function goNextQuestion() {
  if(activityIndex<currentActivity.questions.length-1) { activityIndex++; if(state.lastActivity) state.lastActivity.index=activityIndex; persist(); render(); }
  else if(currentActivity.id==='exam') { if(state.lastActivity) state.lastActivity.answers=activityAnswers; persist(); setView('preSubmit'); }
  else finishActivity();
}
function finishActivity() {
  const total=currentActivity.questions.length;
  const correct=currentActivity.questions.filter((q,i)=>gradeAnswer(q,activityAnswers[i]?.answer)).length;
  const answered=activityAnswers.filter(a=>a?.submitted&&!a.skipped).length;
  const unanswered=total-answered;
  const wrong=answered-correct;
  const percent=Math.round(correct/Math.max(1,total)*100);
  const elapsed=Math.floor((Date.now()-activityStarted)/1000);
  const result={id:`r-${Date.now()}`,title:currentActivity.title,activityId:currentActivity.id,chapter:currentActivity.chapter,date:new Date().toISOString(),total,correct,wrong,unanswered,percent,time:fmtTime(elapsed),seconds:elapsed,details:currentActivity.questions.map((q,i)=>({q,answer:activityAnswers[i]?.answer??null,correct:gradeAnswer(q,activityAnswers[i]?.answer),skipped:!!activityAnswers[i]?.skipped}))};
  state.results=[...(state.results||[]),result].slice(-80);
  recordLearning(state,result.details);
  currentActivity.questions.forEach((q,i)=>{
    const isCorrect=gradeAnswer(q,activityAnswers[i]?.answer);
    state.mistakeQuestions=state.mistakeQuestions||[];
    if(!isCorrect) {
      if(!state.mistakes.includes(q.id)) state.mistakes.push(q.id);
      state.mistakeQuestions=[...state.mistakeQuestions.filter(item=>item.id!==q.id),q];
    } else {
      state.mistakes=state.mistakes.filter(id=>id!==q.id);
      state.mistakeQuestions=state.mistakeQuestions.filter(item=>item.id!==q.id);
    }
  });
  if(currentActivity.chapter) {
    const prev=state.bestByChapter[currentActivity.chapter]||0;
    state.bestByChapter[currentActivity.chapter]=Math.max(prev,percent);
  }
  state.lastActivity=null; activityResult=result; currentActivity=null;
  persist(); view='review'; render();
}

function renderReview() {
  if(!activityResult) return `<div class="empty-state">Aucun résultat disponible.</div>`;
  const r=activityResult;
  const mastered=[...new Set(r.details.filter(x=>x.correct).map(x=>x.q.p))];
  const weak=[...new Set(r.details.filter(x=>!x.correct).map(x=>x.q.p))];
  return `<div class="review-header"><button class="back-link" data-view="results">← Mes résultats</button><div class="review-title"><span class="eyebrow">BILAN DE L’ACTIVITÉ</span><h1>${escapeHtml(r.title)}</h1><p>${new Date(r.date).toLocaleString('fr-CA')} · Temps utilisé : ${r.time}</p></div></div><section class="result-hero"><div class="result-score-ring" style="--score:${r.percent*3.6}deg"><div><strong>${r.percent}<small>%</small></strong><span>RÉUSSITE</span></div></div><div class="result-main"><span class="eyebrow">RÉSULTAT DE L’ÉVALUATION</span><h2>${r.percent>=80?'Bonne maîtrise des notions':r.percent>=60?'Compréhension en progression':'Des notions à retravailler'}</h2><p>${r.correct} bonne(s) réponse(s) sur ${r.total} question(s).</p><div class="result-stats"><div><b class="positive-text">${r.correct}</b><span>Correctes</span></div><div><b class="negative-text">${r.wrong}</b><span>Incorrectes</span></div><div><b>${r.unanswered}</b><span>Non répondues</span></div><div><b>${r.time}</b><span>Temps utilisé</span></div></div></div></section>
  <section class="review-concepts"><div class="concept-panel"><span class="eyebrow">NOTIONS RÉPONDUES CORRECTEMENT</span><div>${mastered.length?mastered.map(c=>`<span class="concept-pill good">✓ ${escapeHtml(c)}</span>`).join(''):'<p class="muted">Aucun chapitre entièrement validé dans cette activité.</p>'}</div></div><div class="concept-panel"><span class="eyebrow">NOTIONS À RETRAVAILLER</span><div>${weak.length?weak.map(c=>`<span class="concept-pill weak">↺ ${escapeHtml(c)}</span>`).join(''):'<p class="muted">Aucun concept à retravailler dans cette activité.</p>'}</div></div></section>
  <section class="correction-section"><div class="section-heading compact"><div><span class="section-kicker">CORRECTION QUESTION PAR QUESTION</span><h2>Comprendre ses réponses</h2></div><span class="muted-small">Toutes les réponses sont expliquées à partir des notes.</span></div><div class="correction-list">${r.details.map((d,i)=>renderCorrection(d,i)).join('')}</div></section>
  ${renderRecommendations(state,'APRÈS CETTE SESSION')}<div class="review-actions"><button class="button button-primary" data-action="retry-activity" data-activity="${r.activityId}">Recommencer l’activité <span>↻</span></button><button class="button button-secondary" data-view="practice">Autres activités</button></div>`;
}
function formatAnswer(q, answer) {
  if(answer===null||answer===undefined||answer==='') return 'Aucune réponse';
  if(Array.isArray(answer)) return answer.join(' · ');
  if(typeof answer==='object') return Object.entries(answer).map(([a,b])=>`${a} : ${b||'—'}`).join(' · ');
  return String(answer);
}
function renderCorrection(d,i) {
  const q=d.q; const correctValue=q.ui==='matching'?(q.pairs||[]).map(([a,b])=>`${a} : ${b}`).join(' · '):q.ui==='categorize'?(q.items||[]).map(([a,b])=>`${a} : ${b}`).join(' · '):Array.isArray(q.a)?q.a.join(' · '):typeof q.a==='object'?JSON.stringify(q.a):q.a;
  return `<article class="correction-card ${d.correct?'is-correct':'is-wrong'}"><div class="correction-head"><span class="correction-number">${String(i+1).padStart(2,'0')}</span><span class="correction-status">${d.correct?'✓ Bonne réponse':'× À retravailler'}</span><span class="correction-chapter">${escapeHtml(chapterById(q.ch)?.title||'Cours')}</span></div><h3>${escapeHtml(q.p)}</h3><div class="correction-answers"><div><span>TA RÉPONSE</span><p>${escapeHtml(formatAnswer(q,d.answer))}</p></div><div><span>RÉPONSE ATTENDUE</span><p>${escapeHtml(String(correctValue))}</p></div></div><div class="correction-explanation"><b>Pourquoi ?</b><p>${escapeHtml(q.e||'Consulte la définition correspondante dans les notes.')}</p></div><button class="text-link" data-action="retry-question" data-question="${escapeHtml(q.id)}">Réessayer cette question <span>↗</span></button></article>`;
}

function renderPreSubmit() {
  if(!currentActivity) return `<div class="empty-state">Aucune évaluation à vérifier.</div>`;
  const answered=activityAnswers.filter(a=>a?.submitted&&!a.skipped).length;
  const skipped=currentActivity.questions.length-answered;
  return `<div class="review-header"><button class="back-link" data-view="practice">← Quitter l’examen</button><div class="review-title"><span class="eyebrow">DERNIÈRE VÉRIFICATION</span><h1>Vérifier avant de soumettre</h1><p>Relis tes réponses et retourne à une question au besoin. Le résultat ne sera calculé qu’après l’envoi.</p></div></div><section class="pre-submit-summary"><div><span class="eyebrow">RÉPONSES SAISIES</span><strong>${answered} / ${currentActivity.questions.length}</strong></div><div><span class="eyebrow">QUESTIONS À COMPLÉTER</span><strong>${skipped}</strong></div><p>Tu peux modifier une réponse avant de soumettre ton mini-examen.</p></section><div class="pre-submit-list">${currentActivity.questions.map((q,i)=>`<button class="pre-submit-row" data-action="edit-exam-question" data-index="${i}"><span class="pre-submit-number">${String(i+1).padStart(2,'0')}</span><span><b>${escapeHtml(q.p)}</b><small>${escapeHtml(formatAnswer(q,activityAnswers[i]?.answer??null))}</small></span><em>${activityAnswers[i]?.submitted&&!activityAnswers[i]?.skipped?'Réponse saisie':'À compléter'}</em><i>→</i></button>`).join('')}</div><div class="review-actions"><button class="button button-primary" data-action="submit-exam">Soumettre l’examen <span>✓</span></button><button class="button button-quiet" data-action="edit-exam-question" data-index="${currentActivity.questions.length-1}">Retourner à la dernière question</button></div>`;
}

function renderMapPage() {
  const current=countries[mapIndex % countries.length]?.name || 'Canada';
  const modeTitle={identify:'Identification',placement:'Placement',reverse:'Nommer le pays',missing:'Pays manquants',select:'Sélection du cours'}[mapMode];
  const highlight=mapResolved||mapMode==='identify'||mapMode==='reverse'?current:'';
  const selected=mapMode==='missing'?mapFound:mapMode==='select'?mapSelected:'';
  const countrySvg=renderWorldMap({highlight,selected});
  const countriesGrid=mapMode==='identify'?(mapResolved?`<p class="muted">Réponse vérifiée. Le bon pays est mis en évidence sur la carte.</p><button class="button button-primary" data-action="map-next">Question suivante <span>→</span></button>`:randomize(countries.map(c=>c.name)).map(n=>`<button class="country-option" data-action="map-answer" data-country-name="${n}">${n}</button>`).join('')):
    mapMode==='placement'?(mapResolved?`<p class="muted">Le pays attendu est mis en évidence sur la carte.</p><span class="map-target-tag">${current}</span><button class="button button-primary" data-action="map-next">Question suivante <span>→</span></button>`:`<p class="muted">Clique directement sur le pays demandé dans la carte.</p><span class="map-target-tag">Cible : ${current}</span>`):
    mapMode==='reverse'?(mapResolved?`<p class="muted">Réponse vérifiée. Le bon pays est mis en évidence sur la carte.</p><button class="button button-primary" data-action="map-next">Question suivante <span>→</span></button>`:`<label for="map-reverse-input" class="field-label">Nom du pays</label><input id="map-reverse-input" class="text-field" placeholder="Nom du pays…"><button class="button button-primary" data-action="map-reverse-submit">Valider <span>→</span></button>`):
    mapMode==='missing'?`<p class="muted">Clique sur les zones mises en évidence pour les ajouter à la liste.</p><div class="map-picked-count">${mapFound.length} / 10 pays repérés</div><div class="map-picked-list">${countries.map(c=>`<span class="picked-country ${mapFound.includes(c.name)?'found':''}">${mapFound.includes(c.name)?'✓':'○'} ${c.name}</span>`).join('')}</div><button class="button button-primary" data-action="map-check-missing">Vérifier la liste</button>`:
    `<p class="muted">Sélectionne uniquement les pays présents dans les notes.</p><div class="country-select-grid">${[...countries.map(c=>c.name),'France','Japon','Mexique'].map(n=>`<button class="country-select-chip ${mapSelected.includes(n)?'selected':''}" data-action="map-toggle-country" data-country-name="${n}">${n}</button>`).join('')}</div><button class="button button-primary" data-action="map-submit-selection">Valider la sélection <span>→</span></button>`;
  return `<div class="page-intro map-page-intro"><div><div class="breadcrumb">ATLAS ÉNERGÉTIQUE</div><h1>Cartes géographiques</h1><p>Entraîne-toi à identifier et localiser les pays mentionnés dans la liste d’autonomie énergétique.</p></div><div class="map-best"><span class="eyebrow">MEILLEUR SCORE</span><strong>${state.mapBest||0}<small>%</small></strong></div></div>
  <div class="map-mode-tabs">${[['identify','01 · Identification'],['placement','02 · Placement'],['reverse','03 · Nommer'],['missing','04 · Pays manquants'],['select','05 · Sélection']].map(([m,l])=>`<button class="map-mode-tab ${mapMode===m?'active':''}" data-action="map-mode" data-mode="${m}">${l}</button>`).join('')}</div>
  <section class="world-map-card"><div class="map-card-head"><div><span class="section-kicker">MODE ${modeTitle.toUpperCase()}</span><h2>${mapMode==='placement'?`Localise : ${current}`:mapMode==='identify'||mapMode==='reverse'?'Quel pays est mis en évidence ?':mapMode==='missing'?'Retrouve tous les pays':'Quels pays figurent dans tes notes ?'}</h2></div><div class="map-progress-indicator"><b>${mapMode==='missing'?mapFound.length:mapIndex+1}</b><span>/ ${mapMode==='missing'?10:10}</span></div></div><div class="map-main-grid"><div class="map-canvas large-map">${countrySvg}</div><aside class="map-task-side"><span class="eyebrow">TA MISSION</span><div class="map-task-content">${countriesGrid}</div><div class="map-feedback ${mapFeedback?'visible':''}" id="map-feedback">${escapeHtml(mapFeedback)}</div><div class="map-score-line"><span>Réponses correctes</span><b>${mapScore}</b></div><button class="button button-quiet full-width" data-action="map-reset">Recommencer le mode</button></aside></div><div class="map-legend"><span><i class="legend-target"></i> Pays de la liste des notes</span><span><i class="legend-selected"></i> Pays sélectionné</span><span>Iran est affiché une seule fois sur la carte.</span></div></section>
  <div class="map-course-note"><span>i</span><p>La liste écrite dans les notes contient Iran deux fois. La carte le représente une seule fois, comme demandé.</p></div>`;
}

function resetMap(mode='identify') { mapMode=mode; mapIndex=0; mapFound=[]; mapSelected=[]; mapScore=0; mapFeedback=''; mapFinished=false; mapResolved=false; }
function updateMapDom() { /* Carte rendue avec la vue; la délégation d’événements gère les clics. */ }
function mapAnswer(name) {
  if(mapResolved) return;
  const target=countries[mapIndex % countries.length].name;
  if(name===target) { mapScore++; mapFeedback=`Correct : ${name}.`; }
  else mapFeedback=`Pas tout à fait. Le pays attendu était ${target}.`;
  mapResolved=true; render();
}
function finishMap() {
  mapFinished=true; const percent=Math.round(mapScore/10*100); state.mapBest=Math.max(state.mapBest||0,percent);
  state.results.push({id:`map-${Date.now()}`,title:`Carte · ${mapMode}`,activityId:'map',date:new Date().toISOString(),total:10,correct:mapScore,wrong:10-mapScore,unanswered:0,percent,time:'—',seconds:0,details:[]});
  persist(); mapFeedback=`Mode terminé : ${mapScore} / 10 (${percent} %).`; toast(mapFeedback,percent>=70?'success':'warning'); setTimeout(()=>{if(view==='map')render();},250);
}

function renderFlashcards() {
  const deck=state.favorites.length?state.favorites:allDefinitions;
  const card=deck[flashIndex%Math.max(deck.length,1)];
  return `<div class="page-intro"><div><div class="breadcrumb">MÉMORISATION ACTIVE</div><h1>Fiches de révision</h1><p>Retourne une fiche pour afficher la définition. Les favoris sont utilisés en premier lorsqu’il y en a.</p></div><div class="flashcard-count"><strong>${deck.length}</strong><span>${state.favorites.length?'favoris':'notions disponibles'}</span></div></div><div class="flashcard-workspace">${card?`<div class="flashcard-scene"><button class="flashcard ${flashRevealed?'revealed':''}" data-action="flip-card"><span class="flashcard-top"><span>ÉNERGIA · FICHE ${String(flashIndex+1).padStart(2,'0')}</span><span>${flashRevealed?'DÉFINITION':'NOTION'}</span></span><span class="flashcard-content">${flashRevealed?escapeHtml(card.definition):escapeHtml(card.term)}</span><span class="flashcard-bottom">${flashRevealed?escapeHtml(card.chapter):'Cliquer pour révéler'} <i>↻</i></span></button></div><div class="flashcard-controls"><button class="button button-secondary" data-action="flash-prev">← Précédente</button><span>${(flashIndex%deck.length)+1} / ${deck.length}</span><button class="button button-primary" data-action="flash-next">Suivante →</button></div>`:`<div class="empty-state"><span>▤</span><b>Aucune fiche disponible</b><p>Les définitions du cours apparaîtront ici.</p></div>`}</div><div class="flashcard-note"><span>CONSEIL</span><p>Essaie de retrouver la définition avant de retourner la fiche. Enregistre une notion comme favorite depuis un chapitre pour créer un paquet de révision personnalisé.</p></div>`;
}

function renderResults() {
  const list=[...(state.results||[])].reverse();
  const avg=list.length?Math.round(list.reduce((a,r)=>a+r.percent,0)/list.length):0;
  const byChapter=chapters.map(c=>({name:c.title,value:state.bestByChapter[c.id]||0}));
  return `<div class="page-intro"><div><div class="breadcrumb">ANALYSE DE PROGRESSION</div><h1>Mes résultats</h1><p>Consulte tes évaluations, repère les notions à revoir et suis ton évolution.</p></div><div class="results-average"><span class="eyebrow">MOYENNE HISTORIQUE</span><strong>${avg}<small>%</small></strong></div></div><div class="results-overview"><article><span>Activités terminées</span><b>${list.length}</b></article><article><span>Réussite moyenne</span><b>${avg}%</b></article><article><span>Questions à retravailler</span><b>${state.mistakes.length}</b></article><article><span>Favoris enregistrés</span><b>${state.favorites.length}</b></article></div>${renderRecommendations(state,'ANALYSE DU SYSTÈME')}<div class="results-grid"><section class="results-panel"><div class="section-heading compact"><div><span class="section-kicker">MEILLEURS SCORES</span><h2>Progression par chapitre</h2></div></div><div class="chapter-score-list">${byChapter.map(c=>`<div class="chapter-score-row"><span>${escapeHtml(c.name)}</span><div class="progress-track"><i style="width:${c.value}%"></i></div><b>${c.value?`${c.value}%`:'—'}</b></div>`).join('')}</div></section><section class="results-panel"><div class="section-heading compact"><div><span class="section-kicker">RÉVISION ADAPTATIVE</span><h2>Notions à retravailler</h2></div></div>${state.mistakes.length?`<div class="mistake-list">${(state.mistakeQuestions?.length?state.mistakeQuestions:state.mistakes.map(id=>questionBank.find(q=>q.id===id)).filter(Boolean)).map(q=>`<div><span>↺</span><p>${escapeHtml(q.p)}</p></div>`).join('')}</div><button class="button button-secondary" data-action="start-activity" data-activity="mistakes">Lancer la révision des erreurs <span>→</span></button>`:'<div class="empty-inline"><b>Aucune erreur enregistrée</b><p>Les questions manquées seront proposées ici pour une révision ciblée.</p></div>'}</section></div><section class="results-panel history-panel"><div class="section-heading compact"><div><span class="section-kicker">JOURNAL D’APPRENTISSAGE</span><h2>Historique des activités</h2></div><button class="button button-secondary" data-action="export-report">Exporter mon rapport ↓</button></div>${list.length?`<div class="history-table"><div class="history-head"><span>ACTIVITÉ</span><span>DATE</span><span>RÉSULTAT</span><span>SCORE</span></div>${list.map(r=>`<div class="history-row"><b>${escapeHtml(r.title)}</b><span>${new Date(r.date).toLocaleDateString('fr-CA')}</span><span>${r.correct}/${r.total}</span><strong class="${r.percent>=70?'positive-text':'negative-text'}">${r.percent}%</strong></div>`).join('')}</div>`:'<div class="empty-state"><span>▥</span><b>Aucun résultat pour le moment</b><p>Termine une activité pour commencer ton historique.</p></div>'}</section>`;
}

function renderSettings() {
  return `<div class="page-intro"><div><div class="breadcrumb">PERSONNALISATION</div><h1>Paramètres</h1><p>Gère les préférences d’étude et les données enregistrées sur cet appareil.</p></div></div><section class="settings-section"><div class="settings-row"><div><b>Correction immédiate</b><p>Afficher un retour bref après chaque réponse, en plus de la correction détaillée finale.</p></div><button class="toggle ${state.settings.instantCorrection?'on':''}" data-action="toggle-setting" data-setting="instantCorrection" aria-pressed="${state.settings.instantCorrection}"><i></i></button></div><div class="settings-row"><div><b>Réduire les animations</b><p>Diminuer les mouvements de l’interface.</p></div><button class="toggle ${state.settings.reducedMotion?'on':''}" data-action="toggle-setting" data-setting="reducedMotion" aria-pressed="${state.settings.reducedMotion}"><i></i></button></div><div class="settings-row"><div><b>Favoris et liste de révision</b><p>${state.favorites.length} favoris · ${state.mistakes.length} questions enregistrées dans les erreurs.</p></div><button class="button button-secondary" data-view="flashcards">Ouvrir les fiches</button></div><div class="settings-row danger-row"><div><b>Effacer la progression locale</b><p>Supprime les résultats, favoris, chapitres étudiés et activités enregistrées dans ce navigateur.</p></div><button class="button button-danger" data-action="confirm-clear">Effacer mes données</button></div></section><div class="privacy-note"><span>⌑</span><p>Les données sont sauvegardées avec localStorage dans ton navigateur. Aucun compte ni serveur n’est requis. Effacer les données du navigateur peut également supprimer cette progression.</p></div>`;
}

function mountTheoryMap() {
  const host=$('#theory-map'); if(!host)return;
  host.innerHTML=renderWorldMap();
}
function startTimerDisplay() {
  if(!currentActivity)return;
  const node=$('#session-time'); if(!node)return;
  timerInterval=setInterval(()=>{
    const elapsed=Math.floor((Date.now()-activityStarted)/1000);
    node.textContent=`◷ ${fmtTime(elapsed)}`;
    if(currentActivity?.timeLimit&&elapsed>=currentActivity.timeLimit) {
      clearInterval(timerInterval); timerInterval=null;
      while(activityIndex<currentActivity.questions.length) { activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),submitted:true,skipped:true,answer:null,correct:false}; if(activityIndex<currentActivity.questions.length-1)activityIndex++; else break; }
      finishActivity();
    }
  },1000);
}
function enableDragDrop() {
  $$('.drag-chip').forEach(chip=>chip.addEventListener('dragstart',e=>{e.dataTransfer.setData('text/plain',chip.dataset.dragItem);}));
  $$('.drop-zone').forEach(zone=>{
    zone.addEventListener('dragover',e=>{e.preventDefault();zone.classList.add('drag-over');});
    zone.addEventListener('dragleave',()=>zone.classList.remove('drag-over'));
    zone.addEventListener('drop',e=>{e.preventDefault();zone.classList.remove('drag-over');const item=e.dataTransfer.getData('text/plain');const target=zone.dataset.dropCategory;const select=$(`[data-category-key="${CSS.escape(item)}"]`);if(select){select.value=target;select.dispatchEvent(new Event('change',{bubbles:true}));updateDragChips();}});
  });
  $$('[data-category-key]').forEach(s=>s.addEventListener('change',updateDragChips));
}
function updateDragChips() {
  const selects=$$('[data-category-key]');
  selects.forEach(s=>{const chip=$(`[data-drag-item="${CSS.escape(s.dataset.categoryKey)}"]`);if(chip)chip.classList.toggle('is-placed',!!s.value);});
  $$('.drop-zone').forEach(zone=>{const cat=zone.dataset.dropCategory;zone.querySelector('.drop-zone-items').innerHTML=selects.filter(s=>s.value===cat).map(s=>`<span class="placed-chip">${escapeHtml(s.dataset.categoryKey)}</span>`).join('');});
}

function startRetryQuestion(id) {
  const q=questionBank.find(q=>q.id===id)||state.mistakeQuestions?.find(q=>q.id===id); if(!q){toast('Cette question n’est plus disponible.','warning');return;}
  const qUi=q.ui||(q.type==='order'?'order':q.type==='written'?'text':q.type==='multi'?'multi':q.type==='association'?'matching':'choice');
  currentActivity={id:'single-retry',title:'Révision ciblée',mode:'retry',questions:[{...q,ui:qUi}],timeLimit:0};
  activityIndex=0;activityStarted=Date.now();activityAnswers=[currentActivity.questions[0].ui==='order'?{answer:randomize(q.a)}:{}];activityResult=null;setView('session');
}

function updateSearch(query) {
  const node=$('#search-suggestions');
  if(!query.trim()){node.classList.remove('open');node.innerHTML='';return;}
  const n=normalize(query);
  searchResults=allDefinitions.filter(x=>normalize(`${x.term} ${x.definition} ${x.chapter}`).includes(n)).slice(0,6);
  const noteMatches=originalNotes.split('\n').filter(x=>normalize(x).includes(n)).slice(0,3);
  const items=[...searchResults.map(x=>`<button data-action="search-open" data-chapter="${x.chapterId}" data-term="${escapeHtml(x.term)}"><b>${escapeHtml(x.term)}</b><small>${escapeHtml(x.chapter)}</small></button>`),...noteMatches.map(x=>`<button data-action="search-raw"><b>${escapeHtml(x.split('=')[0]||x)}</b><small>Note originale</small></button>`)].join('');
  node.innerHTML=items||'<p>Aucun résultat pour cette recherche.</p>';node.classList.add('open');
}

// Navigation and interactions are delegated so all dynamically rendered controls stay active.
document.addEventListener('click', async e=>{
  const viewEl=e.target.closest('[data-view]');
  if(viewEl) { e.preventDefault(); setView(viewEl.dataset.view); return; }
  const actionEl=e.target.closest('[data-action]'); if(!actionEl)return;
  const {action,...data}=actionEl.dataset;
  if(action==='open-chapter') { setView('chapter',{chapter:data.chapter}); }
  else if(action==='favorite') {
    const item={term:data.term,definition:data.definition,chapter:chapterById(chapterId)?.title||'Cours'};
    const i=state.favorites.findIndex(x=>x.term===item.term);
    if(i>=0){state.favorites.splice(i,1);toast('Retiré des favoris.');}else{state.favorites.push(item);toast('Définition ajoutée aux favoris.','success');}
    persist();render();
  }
  else if(action==='process-stage') {
    const stages=[['Extraction','Il est extrait du sous-sol terrestre'],['Acheminement','il est ensuite acheminé par pipeline, bateau ou train jusqu’à une raffinerie'],['Raffinage','La raffinerie transforme le pétrole brut en différent produit, dont le carburant'],['Transport','Le transport du carburant jusqu’aux stations se fait par camion citerne'],['Distribution','Le carburant est distribué dans les stations server']];
    const i=Number(data.index);$$('.process-node').forEach(n=>n.classList.toggle('is-selected',Number(n.dataset.index)===i));$('#process-detail').innerHTML=`<span class="eyebrow">ÉTAPE ${String(i+1).padStart(2,'0')}</span><h3>${stages[i][0]}</h3><p>${escapeHtml(stages[i][1])}</p>`;
  }
  else if(action==='start-activity') startActivity(data.activity);
  else if(action==='start-chapter-quiz') startActivity('qcm',{chapter:data.chapter});
  else if(action==='mark-chapter') { state.completed[data.chapter]=!state.completed[data.chapter];persist();render();toast(state.completed[data.chapter]?'Chapitre marqué comme étudié.':'Chapitre remis à revoir.'); }
  else if(action==='open-map-quiz') { resetMap('identify');setView('map'); }
  else if(action==='resume') {
    const saved=state.lastActivity;
    if(!saved){toast('Aucune activité à reprendre.');return;}
    currentActivity={id:saved.id,title:saved.title,mode:saved.mode,chapter:saved.chapter,questions:saved.questions,timeLimit:saved.timeLimit||0};
    activityAnswers=saved.answers||currentActivity.questions.map(()=>({}));activityIndex=Math.min(saved.index||0,currentActivity.questions.length-1);activityStarted=saved.started||Date.now();setView('session');
  }
  else if(action==='submit-answer') submitCurrent();
  else if(action==='submit-exam') finishActivity();
  else if(action==='edit-exam-question') { activityIndex=Number(data.index)||0; if(state.lastActivity)state.lastActivity.index=activityIndex;setView('session'); }
  else if(action==='skip-question') skipQuestion();
  else if(action==='previous-question') { if(activityIndex>0){activityIndex--;render();} }
  else if(action==='exit-session') { if(confirm('Quitter cette activité ? La progression de la session restera disponible avec « Reprendre ».'))setView('practice'); }
  else if(action==='confidence') { activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),confidence:data.value};render(); }
  else if(action==='order-up'||action==='order-down') {
    const arr=$$('.sortable-item').map(el=>el.querySelector('span:nth-child(2)').textContent);const i=Number(data.index),j=action==='order-up'?i-1:i+1;
    if(j>=0&&j<arr.length){[arr[i],arr[j]]=[arr[j],arr[i]];activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:arr};render();}
  }
  else if(action==='retry-activity') startActivity(data.activity||'qcm');
  else if(action==='retry-question') startRetryQuestion(data.question);
  else if(action==='map-mode') { resetMap(data.mode);render(); }
  else if(action==='map-answer') mapAnswer(data.countryName);
  else if(action==='map-next') { if(mapIndex<9){mapIndex++;mapResolved=false;mapFeedback='';render();}else finishMap(); }
  else if(action==='map-reverse-submit') {
    const val=$('#map-reverse-input')?.value||'';const target=countries[mapIndex].name;
    if(normalize(val)===normalize(target)){mapScore++;mapFeedback=`Correct : ${target}.`;}else mapFeedback=`Réponse attendue : ${target}.`;
    mapResolved=true;render();
  }
  else if(action==='map-toggle-country') { const n=data.countryName;mapSelected=mapSelected.includes(n)?mapSelected.filter(x=>x!==n):[...mapSelected,n];render(); }
  else if(action==='map-submit-selection') {
    const expected=countries.map(c=>c.name);const correct=expected.filter(x=>mapSelected.includes(x)).length;const extra=mapSelected.filter(x=>!expected.includes(x)).length;mapScore=Math.max(0,correct-extra);mapFeedback=`${correct} pays correct(s) sélectionné(s)${extra?` · ${extra} intrus`:''}. La liste comprend ${expected.length} pays.`;finishMapSelection();
  }
  else if(action==='map-check-missing') {
    mapScore=mapFound.length;mapFeedback=`Tu as repéré ${mapFound.length} pays sur 10.`;finishMapSelection();
  }
  else if(action==='map-reset') {resetMap(mapMode);render();}
  else if(action==='flash-next') {flashIndex++;flashRevealed=false;render();}
  else if(action==='flash-prev') {flashIndex=Math.max(0,flashIndex-1);flashRevealed=false;render();}
  else if(action==='flip-card') {flashRevealed=!flashRevealed;const card=$('.flashcard');if(card)card.classList.toggle('revealed',flashRevealed);const text=$('.flashcard-content');const deck=state.favorites.length?state.favorites:allDefinitions;const x=deck[flashIndex%deck.length];if(text)text.textContent=flashRevealed?x.definition:x.term;$('.flashcard-bottom').innerHTML=`${flashRevealed?escapeHtml(x.chapter):'Cliquer pour révéler'} <i>↻</i>`;$('.flashcard-top span:last-child').textContent=flashRevealed?'DÉFINITION':'NOTION';}
  else if(action==='toggle-setting') { state.settings[data.setting]=!state.settings[data.setting];persist();render(); }
  else if(action==='confirm-clear') { if(confirm('Effacer toute la progression enregistrée dans ce navigateur ? Cette action est irréversible.')){clearProgress();state=loadProgress();currentActivity=null;activityResult=null;resetMap();persist();setView('home');toast('Progression effacée.');} }
  else if(action==='search-open') { $('#search-suggestions').classList.remove('open');$('#global-search').value=data.term;setView('chapter',{chapter:data.chapter}); }
  else if(action==='search-raw') { toast('Consulte les notes originales à la fin d’un chapitre.');$('#search-suggestions').classList.remove('open'); }
});

function finishMapSelection() {
  const percent=Math.round(mapScore/10*100);state.mapBest=Math.max(state.mapBest||0,percent);
  state.results.push({id:`map-${Date.now()}`,title:`Carte · ${mapMode}`,activityId:'map',date:new Date().toISOString(),total:10,correct:mapScore,wrong:10-mapScore,unanswered:0,percent,time:'—',seconds:0,details:[]});persist();toast(mapFeedback,percent>=70?'success':'warning');render();
}

document.addEventListener('click',e=>{
  const country=e.target.closest('[data-country]');
  if(!country)return;
  const name=country.dataset.country;
  if(view==='chapter'&&chapterId==='autonomie') {
    const info=getCountry(name);$('#map-selected-name').textContent=name;$('#map-selected-region').textContent=info?.region||'Pays de la liste';
    $$('#theory-map .map-country').forEach(el=>el.classList.toggle('is-selected',el.dataset.country===name));
  } else if(view==='map') {
    if(mapMode==='placement') mapAnswer(name);
    else if(mapMode==='missing') { if(!mapFound.includes(name))mapFound.push(name);render(); }
  }
});

document.addEventListener('change',e=>{
  if(e.target.id==='quiz-length-select') quizLength=Number(e.target.value)||10;
  if(e.target.id==='quiz-difficulty-select') quizDifficulty=e.target.value;
  if(view==='session'&&currentActivity&&e.target.closest('.question-card')) {
    const q=currentActivity.questions[activityIndex];
    if(q.ui==='choice'||q.ui==='visual'||q.ui==='confidence') { const picked=$('input[name="answer"]:checked'); if(picked) activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:picked.value}; }
    else if(q.ui==='multi') activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:$$('input[name="multi-answer"]:checked').map(x=>x.value)};
    else if(q.ui==='text'&&e.target.id==='written-answer') activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:e.target.value};
    else if(q.ui==='matching') { const obj={}; $$('[data-match-key]').forEach(x=>obj[x.dataset.matchKey]=x.value); activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:obj}; }
    else if(q.ui==='categorize') { const obj={}; $$('[data-category-key]').forEach(x=>obj[x.dataset.categoryKey]=x.value); activityAnswers[activityIndex]={...(activityAnswers[activityIndex]||{}),answer:obj}; }
    if(state.lastActivity) state.lastActivity.answers=activityAnswers;
  }
});
document.addEventListener('click',e=>{
  if(e.target.closest('[data-action="start-exam"]'))startActivity('exam');
});
document.addEventListener('input',e=>{if(e.target.id==='global-search')updateSearch(e.target.value);});
document.addEventListener('keydown',e=>{
  if(e.target.id==='global-search'&&e.key==='Enter'&&searchResults[0]) { const x=searchResults[0];setView('chapter',{chapter:x.chapterId});$('#search-suggestions').classList.remove('open'); }
  if(view==='session'&&e.key==='Enter'&&e.target.id==='written-answer') submitCurrent();
  if(view==='session'&&e.key.toLowerCase()==='n'&&e.target.tagName!=='INPUT'&&e.target.tagName!=='TEXTAREA')skipQuestion();
});
$('#mobile-menu').addEventListener('click',()=>$('#sidebar').classList.toggle('mobile-open'));
document.addEventListener('click',e=>{if(!e.target.closest('.search-wrap'))$('#search-suggestions').classList.remove('open');});

// First render
render();


// Robotic POV interaction layer: scroll reveals, gentle cursor parallax and keyboard helpers.
function activateMachineInteractions(){
  const nodes=app.querySelectorAll('.chapter-tile,.definition-card,.activity-card,.results-panel,.aside-card,.process-node,.world-map-card,.question-card');
  if('IntersectionObserver' in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('system-visible');io.unobserve(e.target)}}),{threshold:.08});nodes.forEach(n=>io.observe(n));}
  if(!window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.matchMedia('(pointer:fine)').matches){nodes.forEach(n=>{n.addEventListener('pointermove',e=>{const r=n.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;n.style.setProperty('--pointer-x',(x*5).toFixed(2)+'px');n.style.setProperty('--pointer-y',(y*4).toFixed(2)+'px')},{passive:true});n.addEventListener('pointerleave',()=>{n.style.removeProperty('--pointer-x');n.style.removeProperty('--pointer-y')},{passive:true});});}
}

document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();$('#global-search')?.focus();}if(view==='session'&&e.key==='Enter'&&!['INPUT','TEXTAREA','SELECT'].includes(document.activeElement?.tagName)){const submit=$('[data-action="submit-answer"]');if(submit&&!submit.disabled)submit.click();}});


// Outils d’apprentissage complémentaires : synthèse exportable et lecture vocale française.
document.addEventListener('click',e=>{
 const speak=e.target.closest('[data-action="speak-definition"]');
 if(speak){if(!('speechSynthesis' in window)){toast('La lecture vocale n’est pas disponible dans ce navigateur.','warning');return;}speechSynthesis.cancel();const utterance=new SpeechSynthesisUtterance(`${speak.dataset.term}. ${speak.dataset.definition}`);utterance.lang='fr-FR';utterance.rate=.92;speechSynthesis.speak(utterance);toast('Lecture de la définition en cours.');}
 const exportBtn=e.target.closest('[data-action="export-report"]');
 if(exportBtn){const rows=[['Activité','Date','Bonnes réponses','Questions','Réussite','Durée'],...(state.results||[]).map(r=>[r.title,new Date(r.date).toLocaleDateString('fr-CA'),r.correct,r.total,`${r.percent}%`,r.time||'—'])];const csv=rows.map(row=>row.map(v=>'"'+String(v??'').replaceAll('"','""')+'"').join(';')).join('\n');const blob=new Blob(['\ufeff'+csv],{type:'text/csv;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='energia-rapport.csv';a.click();URL.revokeObjectURL(url);toast('Rapport exporté au format CSV.','success');}
});

if('serviceWorker' in navigator && location.protocol.startsWith('http')) window.addEventListener('load',()=>navigator.serviceWorker.register('./service-worker.js').catch(()=>{}));
