import { chapters, originalNotes } from './data.js';

const esc = (s='') => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));


function illustration(kind) {
  const common = 'fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"';
  const drawings = {
    forage: `<path ${common} d="M25 94H135M45 94L82 16L117 94M63 58H103M73 38H94M82 16V101M75 101H90"/><path ${common} d="M82 101V116M77 116H87"/><path d="M20 96H140V120H20Z" fill="rgba(84,217,232,.12)"/>`,
    mine: `<path ${common} d="M18 90L46 49L68 70L91 30L140 90"/><path ${common} d="M51 91V69Q79 39 106 69V91M45 92H113"/><path ${common} d="M67 91V78H91V91M31 105H129"/>`,
    dam: `<path ${common} d="M18 50H56L78 105H36Z M78 105H142"/><path ${common} d="M20 62C32 56 43 69 55 62M16 76C30 70 42 83 58 76M20 90C32 84 44 96 62 90"/><path ${common} d="M89 105V81H112V105M96 81V64"/>`,
    wind: `<path ${common} d="M80 55V117M80 55L45 29M80 55L116 31M80 55L83 12"/><circle cx="80" cy="55" r="5" fill="currentColor"/><path ${common} d="M65 117H95"/>`,
    refinery: `<path ${common} d="M24 108V74L53 58V74L80 55V108M88 108V82H133V108M35 74V37H46V74M104 82V24H116V82M101 24H119"/><path ${common} d="M51 36C45 27 59 23 53 14M112 15C105 8 119 5 114 0"/>`,
    solar: `<circle cx="119" cy="24" r="11" fill="rgba(242,181,108,.24)" stroke="currentColor" stroke-width="2"/><path ${common} d="M119 5V0M119 48V43M100 24H94M144 24H138M106 11L102 7M136 41L132 37"/><path ${common} d="M20 67L104 67L127 110H43Z M34 80H111M41 94H119M61 68L77 110M84 68L98 110"/>`,
    geo: `<path ${common} d="M22 105H138M48 105V63H112V105M63 63V36H96V63M79 36V13M72 13H86"/><path ${common} d="M73 28C62 20 76 13 69 5M91 26C102 17 88 10 97 2"/><path ${common} d="M29 113C42 105 53 120 66 113S91 120 104 113S127 120 140 113"/>`,
    hydro: `<path ${common} d="M25 43H47L74 110H48Z M74 110H142M23 31H52"/><path ${common} d="M86 110V82H123V110M95 82V66M114 82V66"/><path ${common} d="M16 63C27 57 37 70 49 63M13 79C24 73 34 86 47 79"/>`,
    thermal: `<path ${common} d="M25 109V66H77V109M77 109V49H116V109M89 49V18H102V49"/><path ${common} d="M95 18C86 10 103 7 96 0M107 21C120 12 106 7 116 1"/><path ${common} d="M32 58C39 43 55 43 62 58C49 66 40 65 32 58Z M47 48V63"/>`,
    nuclear: `<path ${common} d="M30 109Q47 88 48 50Q58 32 76 50Q78 88 94 109M88 109Q105 89 106 50Q116 32 134 50Q136 88 151 109M21 109H160"/><path ${common} d="M55 34C46 25 60 21 54 13M113 34C104 25 118 21 112 13"/>`
  };
  return `<svg viewBox="0 0 180 130" aria-hidden="true" class="infrastructure-svg">${drawings[kind]||drawings.wind}</svg>`;
}

function infrastructureGallery(chapter) {
  const sets = chapter.id==='exploitation' ? [
    ['Forage','gaz naturel','forage','EXTRAIRE'],['Mine de charbon','charbon','mine','EXTRAIRE'],['Barrage','eau','dam','CAPTER'],['Éolienne','vent','wind','CAPTER']
  ] : [
    ['Raffinerie','produire produit pétrolier comme carburant','refinery','PRODUIRE'],['Éolienne','vent','wind','VENT'],['Panneaux solaire','soleil','solar','SOLEIL'],['Centrale Géothermique','Chaleur sous sol terrestre','geo','CHALEUR'],['Centrale Hydroélectrique','Eau','hydro','EAU'],['Centrale thermique','Biomasse','thermal','BIOMASSE'],['Centrale Nucléaire',"division atome d'uranium",'nuclear','URANIUM']
  ];
  return `<div class="illustration-grid">${sets.map(([name,detail,kind,tag])=>`<article class="illustration-card"><div class="illustration-art">${illustration(kind)}</div><span class="eyebrow">${tag}</span><h3>${esc(name)}</h3><p>${esc(detail)}</p></article>`).join('')}</div>`;
}

function sectionCards(section, state={}) {
  if (section.cards) return `<div class="definition-grid">${section.cards.map(([term, definition], i) => `
    <article class="definition-card" style="--delay:${i * 45}ms">
      <span class="definition-mark">DÉFINITION</span><h3>${esc(term)}</h3><p>${esc(definition)}</p>
      <button class="icon-button speak-definition" data-action="speak-definition" data-term="${esc(term)}" data-definition="${esc(definition)}" aria-label="Écouter la définition">◖))</button>
      <button class="icon-button favorite-toggle ${state.favorites?.some(f=>f.term===term)?'is-favorite':''}" data-action="favorite" data-term="${esc(term)}" data-definition="${esc(definition)}" aria-label="Ajouter aux favoris">${state.favorites?.some(f=>f.term===term)?'★':'☆'}</button>
    </article>`).join('')}</div>`;
  if (section.steps) return `<div class="step-list">${section.steps.map((step, i) => `<div class="step-card"><span class="step-index">${String(i+1).padStart(2,'0')}</span><p>${esc(step)}</p></div>`).join('')}</div>`;
  return '';
}

function processDiagram() {
  const stages = [
    ['Extraction','Il est extrait du sous-sol terrestre'],
    ['Acheminement','il est ensuite acheminé par pipeline, bateau ou train jusqu’à une raffinerie'],
    ['Raffinage','La raffinerie transforme le pétrole brut en différent produit, dont le carburant'],
    ['Transport','Le transport du carburant jusqu’aux stations se fait par camion citerne'],
    ['Distribution','Le carburant est distribué dans les stations server']
  ];
  const art = [
    `<svg viewBox="0 0 140 76" aria-hidden="true"><path d="M8 55H132" stroke="#597987" stroke-width="2"/><path d="M34 55L70 8L106 55M48 37H92M56 26H84M70 8V64M62 64H78" fill="none" stroke="#69d4dd" stroke-width="2.2" stroke-linecap="round"/><path d="M70 55V70M64 70H76" stroke="#e5b979" stroke-width="2.3"/><path d="M18 61C30 56 42 66 54 61S78 66 90 61S114 66 126 61" fill="none" stroke="#b98b5d" stroke-width="2"/></svg>`,
    `<svg viewBox="0 0 140 76" aria-hidden="true"><path d="M8 51H65V42H116" fill="none" stroke="#69d4dd" stroke-width="3" stroke-linecap="round"/><path d="M8 57H65V48H116" fill="none" stroke="#69d4dd" stroke-width="1" stroke-dasharray="3 4"/><path d="M20 30H48L43 44H24Z M17 30L22 25H43L48 30" fill="rgba(84,217,232,.12)" stroke="#69d4dd" stroke-width="1.5"/><path d="M82 43H119L113 55H91Z M89 43V35H108V43M94 35V29H103V35" fill="none" stroke="#e4bd83" stroke-width="1.8"/><circle cx="96" cy="57" r="3" fill="#0d1c29" stroke="#e4bd83"/><circle cx="111" cy="57" r="3" fill="#0d1c29" stroke="#e4bd83"/></svg>`,
    `<svg viewBox="0 0 140 76" aria-hidden="true"><path d="M12 60H128" stroke="#597987" stroke-width="2"/><path d="M22 60V37H47V60M54 60V26H77V60M84 60V40H116V60" fill="rgba(84,217,232,.08)" stroke="#69d4dd" stroke-width="1.8"/><path d="M28 37V17H40V37M60 26V8H71V26M91 40V23H101V40" fill="none" stroke="#e4bd83" stroke-width="1.8"/><path d="M28 16H40M60 8H71M91 23H101" stroke="#e4bd83" stroke-width="2"/><path d="M14 60H126" stroke="#69d4dd" stroke-width="2"/></svg>`,
    `<svg viewBox="0 0 140 76" aria-hidden="true"><path d="M14 50H102L119 60H20Z" fill="rgba(84,217,232,.1)" stroke="#69d4dd" stroke-width="1.8"/><rect x="34" y="31" width="51" height="19" rx="9" fill="rgba(84,217,232,.12)" stroke="#69d4dd" stroke-width="1.8"/><path d="M85 39H105L117 50H85Z" fill="rgba(84,217,232,.08)" stroke="#69d4dd" stroke-width="1.8"/><circle cx="37" cy="59" r="6" fill="#0d1c29" stroke="#e4bd83" stroke-width="2"/><circle cx="99" cy="59" r="6" fill="#0d1c29" stroke="#e4bd83" stroke-width="2"/><path d="M106 29V17H122V50M119 18H126" fill="none" stroke="#e4bd83" stroke-width="1.8"/></svg>`,
    `<svg viewBox="0 0 140 76" aria-hidden="true"><path d="M18 60H122M26 60V31H115V60M20 31H121L113 23H28Z" fill="rgba(84,217,232,.08)" stroke="#69d4dd" stroke-width="1.8"/><path d="M42 31V18H58V31M48 18V12H54V18" fill="none" stroke="#e4bd83" stroke-width="1.8"/><rect x="39" y="39" width="21" height="16" rx="3" fill="rgba(84,217,232,.13)" stroke="#69d4dd"/><path d="M60 42H66V55H60M87 39H103V55H87Z" fill="none" stroke="#69d4dd" stroke-width="1.8"/><path d="M95 39V33H102V39" fill="none" stroke="#e4bd83" stroke-width="1.5"/></svg>`
  ];
  return `<div class="process-wrap"><div class="process-track">${stages.map((s,i)=>`<button class="process-node ${i===0?'is-selected':''}" data-action="process-stage" data-index="${i}" aria-label="Afficher l’étape ${i+1} : ${s[0]}"><span class="process-art">${art[i]}</span><b>${String(i+1).padStart(2,'0')}</b><strong>${s[0]}</strong></button>${i<4?'<span class="process-arrow">→</span>':''}`).join('')}</div><div class="process-detail" id="process-detail"><span class="eyebrow">ÉTAPE 01</span><h3>Extraction</h3><p>Il est extrait du sous-sol terrestre</p></div></div>`;
}

function sandComparison(chapter) {
  const short = chapter.sections.find(s => s.title.includes('moin de'));
  const deep = chapter.sections.find(s => s.title.includes('plus de'));
  const render = (section, icon, tag, cls) => {
    const scene = cls==='method-open'
      ? `<svg viewBox="0 0 300 105" class="method-scene-svg" aria-hidden="true"><path d="M0 47H300V105H0Z" fill="rgba(211,165,106,.10)"/><path d="M0 47H300M0 68C42 60 57 79 95 69S154 64 188 73S253 60 300 69" stroke="#b88d5d" stroke-width="1.5" fill="none"/><path d="M40 41L68 41L84 28L113 28L133 40L113 47L78 47L67 61L57 61L67 45L40 45Z" fill="rgba(242,181,108,.30)" stroke="#e0b77d" stroke-width="1.6"/><path d="M83 28L94 8L102 8L98 29M94 8L111 24M95 27L120 39" stroke="#e0b77d" stroke-width="2" fill="none" stroke-linecap="round"/><circle cx="61" cy="53" r="5" fill="#0e202d" stroke="#e0b77d"/><circle cx="119" cy="47" r="5" fill="#0e202d" stroke="#e0b77d"/><rect x="187" y="40" width="56" height="20" rx="4" fill="rgba(84,217,232,.13)" stroke="#67cbd5"/><path d="M198 40L208 25H239L245 40M205 60V67M231 60V67" stroke="#67cbd5" stroke-width="2" fill="none"/><circle cx="203" cy="68" r="5" fill="#0e202d" stroke="#67cbd5"/><circle cx="237" cy="68" r="5" fill="#0e202d" stroke="#67cbd5"/></svg>`
      : `<svg viewBox="0 0 300 105" class="method-scene-svg" aria-hidden="true"><path d="M0 39H300V105H0Z" fill="rgba(84,217,232,.08)"/><path d="M0 39H300" stroke="#66cdd7" stroke-width="1.5"/><path d="M92 39V94M205 39V94" stroke="#6ed5dd" stroke-width="3"/><path d="M81 39H103M194 39H216M82 94H102M194 94H216" stroke="#6ed5dd" stroke-width="2"/><path d="M92 15C82 8 99 3 90 -4M205 15C195 8 212 3 203 -4M144 21C134 14 151 9 142 2" stroke="#e0bd83" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M92 15L92 39H205V15" stroke="#6ed5dd" stroke-width="1.5" stroke-dasharray="4 4" fill="none"/><path d="M92 76H205M92 83H205" stroke="rgba(103,214,160,.5)" stroke-width="1" stroke-dasharray="3 5"/></svg>`;
    return `<article class="method-card ${cls}"><div class="method-head"><span class="method-icon">${icon}</span><div><span class="eyebrow">${tag}</span><h3>${esc(section.title)}</h3></div></div><div class="method-scene">${scene}</div><div class="method-steps">${section.steps.map((s,i)=>`<div class="method-step"><span>${i+1}</span><p>${esc(s)}</p></div>`).join('')}</div></article>`;
  };
  return `<div class="method-grid">${render(short,'▦','EXPLOITATION À CIEL OUVERT','method-open')}${render(deep,'⌁','EXPLOITATION EN PROFONDEUR','method-deep')}</div>`;
}

export function renderTheory(chapterId, state={}) {
  const ch = chapters.find(c=>c.id===chapterId) || chapters[0];
  const chapterIndex = chapters.findIndex(c=>c.id===ch.id);
  const sections = ch.sections.map(s=>`<section class="theory-section"><div class="section-heading"><span class="section-kicker">CONTENU DU CHAPITRE</span><h2>${esc(s.title)}</h2></div>${sectionCards(s,state)}</section>`).join('');
  const infraVisual = ch.id==='exploitation'||ch.id==='transformation' ? `<section class="theory-section"><div class="section-heading"><div><span class="section-kicker">APPRENTISSAGE VISUEL</span><h2>Reconnaître les installations</h2><p>Illustrations schématiques des infrastructures citées dans les notes.</p></div></div>${infrastructureGallery(ch)}</section>` : '';
  const process = ch.id==='petrole' ? `<section class="theory-section"><div class="section-heading"><span class="section-kicker">SCHÉMA INTERACTIF</span><h2>Le parcours du pétrole</h2><p>Clique sur chaque étape pour afficher son explication.</p></div>${processDiagram()}</section>` : '';
  const sand = ch.id==='sables' ? `<section class="theory-section"><div class="section-heading"><span class="section-kicker">COMPARAISON VISUELLE</span><h2>Deux méthodes d’exploitation</h2><p>Les étapes sont reprises des notes, sans ajout de procédure.</p></div>${sandComparison(ch)}</section>` : '';
  const map = ch.id==='autonomie' ? `<section class="theory-section"><div class="section-heading"><span class="section-kicker">CARTE INTERACTIVE</span><h2>Les pays de la liste</h2><p>Sélectionne un pays directement sur la carte pour afficher son nom.</p></div><div class="map-panel"><div id="theory-map" class="map-canvas"></div><div class="map-side"><span class="eyebrow">PAYS SÉLECTIONNÉ</span><strong id="map-selected-name">Aucun pays</strong><p id="map-selected-region">Clique sur une zone colorée de la carte.</p><button class="button button-secondary" data-action="open-map-quiz">Pratiquer sur la carte <span>↗</span></button></div></div></section>` : '';
  const retain = `<section class="remember-panel"><div><span class="section-kicker">SYNTHÈSE DU CHAPITRE</span><h2>À retenir</h2></div><ul>${ch.remember.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`;
  const raw = `<details class="source-accordion"><summary>Consulter les notes originales intégrales</summary><pre>${esc(originalNotes)}</pre></details>`;
  return `<div class="page-intro"><div><div class="breadcrumb">ÉTUDE <span>/</span> CHAPITRE ${ch.number}</div><div class="chapter-title-row"><span class="chapter-symbol">${ch.icon}</span><div><span class="eyebrow">CHAPITRE ${ch.number}</span><h1>${esc(ch.title)}</h1><p>${esc(ch.subtitle)}</p></div></div></div><div class="chapter-progress-card"><span class="eyebrow">VOTRE AVANCEMENT</span><strong>${state.completed?.[ch.id] ? 'Terminé' : 'À étudier'}</strong><div class="mini-progress"><i style="width:${state.completed?.[ch.id]?100:0}%"></i></div></div></div>
  <div class="chapter-lead"><div class="lead-orb">${ch.icon}</div><p>${esc(ch.intro)}</p><span class="lead-label">APERÇU DU CHAPITRE</span></div>
  ${sections}${infraVisual}${process}${sand}${map}${retain}
  <div class="chapter-footer"><button class="button button-primary" data-action="start-chapter-quiz" data-chapter="${ch.id}">Pratiquer ce chapitre <span>→</span></button><button class="button button-quiet" data-action="mark-chapter" data-chapter="${ch.id}">${state.completed?.[ch.id]?'Marquer comme à revoir':'Marquer comme étudié'}</button><div class="chapter-pager"><button data-action="open-chapter" data-chapter="${chapters[Math.max(0,chapterIndex-1)].id}" ${chapterIndex===0?'disabled':''}>← Précédent</button><button data-action="open-chapter" data-chapter="${chapters[Math.min(chapters.length-1,chapterIndex+1)].id}" ${chapterIndex===chapters.length-1?'disabled':''}>Suivant →</button></div></div>${raw}`;
}

export function renderTheoryIndex(state={}) {
  return `<div class="page-intro"><div><div class="breadcrumb">ESPACE D’ÉTUDE</div><h1>Étude / Théorie</h1><p>Parcours les notions, visualise les processus et révise les définitions.</p></div><div class="study-summary"><span class="eyebrow">CHAPITRES ÉTUDIÉS</span><strong>${chapters.filter(c=>state.completed?.[c.id]).length}<small> / ${chapters.length}</small></strong></div></div>
  <div class="chapter-grid">${chapters.map(c=>`<button class="chapter-tile" data-action="open-chapter" data-chapter="${c.id}"><div class="tile-top"><span class="tile-number">${c.number}</span><span class="tile-icon">${c.icon}</span></div><h2>${esc(c.title)}</h2><p>${esc(c.subtitle)}</p><div class="tile-bottom"><span>${state.completed?.[c.id]?'✓ Étudié':'Ouvrir le chapitre'}</span><span>→</span></div><div class="tile-line"><i style="width:${state.completed?.[c.id]?100:0}%"></i></div></button>`).join('')}</div>
  <section class="source-callout"><div class="source-icon">⌘</div><div><b>Notes originales préservées</b><p>Les notes complètes restent accessibles à la fin de chaque chapitre, dans leur formulation d’origine.</p></div></section>`;
}
