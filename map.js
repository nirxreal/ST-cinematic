import { countries } from './data.js';
import { internationalBorders } from './map-borders.js';

const project = ([lon,lat]) => [((lon+180)/360*1000).toFixed(1), ((90-lat)/180*500).toFixed(1)];
const pathFrom = pts => pts.map((p,i)=>{const [x,y]=project(p);return `${i?'L':'M'}${x},${y}`}).join(' ')+' Z';

// Contours simplifiés pour une carte autonome : les dix zones interactives sont dessinées séparément.
const land = [
  [[-168,68],[-150,70],[-136,60],[-130,52],[-124,48],[-125,40],[-117,32],[-108,28],[-97,19],[-86,21],[-80,8],[-70,10],[-60,18],[-52,5],[-60,-5],[-70,-17],[-77,-30],[-72,-43],[-66,-55],[-75,-54],[-80,-34],[-74,-10],[-81,8],[-94,16],[-105,23],[-117,33],[-125,48],[-140,58],[-158,58]],
  [[-52,83],[-28,80],[-20,68],[-35,59],[-50,60],[-62,70]],
  [[-18,36],[-5,37],[10,35],[23,32],[34,22],[43,12],[50,-5],[42,-18],[31,-34],[18,-35],[9,-28],[-1,-12],[-12,6],[-17,23]],
  [[-10,58],[0,61],[15,58],[28,60],[40,54],[45,45],[36,35],[28,33],[22,37],[15,45],[4,50],[-7,50]],
  [[30,70],[55,73],[80,72],[105,75],[130,70],[155,60],[178,63],[170,50],[150,45],[135,35],[125,22],[110,8],[95,5],[80,10],[67,23],[55,25],[45,35],[35,45]],
  [[112,-11],[130,-10],[151,-17],[154,-28],[145,-39],[130,-43],[115,-34],[112,-22]],
  [[47,-13],[51,-16],[50,-25],[46,-25]],
  [[-180,-72],[-120,-70],[-60,-72],[0,-70],[60,-72],[120,-70],[180,-72],[180,-90],[-180,-90]]
];

const areas = {
  'Canada': [[-141,60],[-136,68],[-126,71],[-120,69],[-112,72],[-100,72],[-88,68],[-78,61],[-62,59],[-58,52],[-66,48],[-78,50],[-90,49],[-100,50],[-110,49],[-123,49],[-130,54],[-140,58]],
  'États-Unis': [[-124,49],[-124,42],[-120,39],[-117,33],[-111,31],[-106,31],[-103,29],[-97,26],[-90,29],[-82,25],[-80,30],[-75,35],[-71,41],[-67,45],[-72,47],[-82,45],[-90,46],[-101,49],[-111,49]],
  'Brésil': [[-70,5],[-62,10],[-51,5],[-45,-2],[-36,-10],[-39,-20],[-45,-25],[-50,-30],[-54,-34],[-60,-30],[-67,-20],[-72,-10]],
  'Iran': [[44,39],[48,39],[54,37],[60,35],[61,29],[57,25],[51,26],[45,29],[44,34]],
  'Arabie saoudite': [[35,31],[42,32],[49,29],[55,25],[51,17],[46,16],[40,17],[36,23]],
  'Inde': [[68,23],[72,29],[79,34],[87,31],[91,26],[88,21],[85,17],[82,9],[77,7],[73,14]],
  'Russie': [[28,60],[38,66],[55,68],[75,72],[95,72],[115,72],[135,70],[155,65],[180,66],[178,55],[160,52],[140,50],[120,50],[100,52],[80,50],[60,52],[45,55]],
  'Chine': [[74,39],[80,46],[90,49],[101,47],[110,45],[120,43],[128,40],[134,34],[128,26],[120,21],[111,19],[103,22],[96,22],[90,28],[82,30]],
  'Indonésie': [[95,5],[105,5],[114,0],[119,-4],[115,-8],[108,-7],[101,-3]],
  'Australie': [[113,-11],[124,-11],[136,-12],[146,-17],[153,-25],[151,-34],[143,-39],[130,-43],[117,-35],[113,-24]]
};

export function renderWorldMap({selected='',highlight='',clickable=true}={}) {
  const base = land.map((pts,i)=>`<path class="map-land" d="${pathFrom(pts)}"/>`).join('');
  const countryPaths = countries.map(c=>{
    const name=c.name; const picked=Array.isArray(selected)?selected.includes(name):name===selected; const active=picked||name===highlight;
    const d=name==='Indonésie'
      ? `${pathFrom(areas[name])} M${project([120,-2]).join(',')} L${project([124,0]).join(',')} L${project([128,-3]).join(',')} L${project([125,-7]).join(',')} Z M${project([130,-2]).join(',')} L${project([136,-3]).join(',')} L${project([139,-7]).join(',')} L${project([133,-8]).join(',')} Z`
      : pathFrom(areas[name]);
    return `<path class="map-country ${active?'is-highlighted':''} ${picked?'is-selected':''}" d="${d}" data-country="${name}" tabindex="${clickable?0:-1}" role="button" aria-label="${name}"/>`;
  }).join('');
  const labels = [
    ['Canada',-105,60],['États-Unis',-99,38],['Brésil',-52,-13],['Russie',105,62],['Chine',105,34],['Inde',80,22],['Iran',53,32],['Arabie saoudite',45,22],['Indonésie',115,-5],['Australie',133,-28]
  ].map(([n,lon,lat])=>{const [x,y]=project([lon,lat]);return `<text class="map-label" x="${x}" y="${y}" text-anchor="middle">${n}</text>`}).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" class="world-map" viewBox="0 0 1000 500" role="img" aria-label="Carte du monde interactive avec les pays de la liste du cours"><defs><pattern id="map-grid" width="50" height="50" patternUnits="userSpaceOnUse"><path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(130,180,201,.08)" stroke-width="1"/></pattern><filter id="map-glow"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><rect width="1000" height="500" fill="#071521"/><rect width="1000" height="500" fill="url(#map-grid)"/><path d="M0 125H1000M0 250H1000M0 375H1000M250 0V500M500 0V500M750 0V500" stroke="rgba(91,190,210,.10)" stroke-dasharray="3 8"/>${base}${countryPaths}<path class="map-international-borders" d="${internationalBorders}"/>${labels}<path class="map-equator" d="M0 250H1000"/><path class="map-scanline" d="M0 0H1000"/><text class="map-caption" x="20" y="28">CARTOGRAPHIE // CIBLES DU COURS</text><text class="map-caption" x="980" y="478" text-anchor="end">LAT / LON · INTERACTIVE SCAN</text><circle cx="500" cy="250" r="218" fill="none" stroke="rgba(84,217,232,.08)" stroke-dasharray="2 9"/></svg>`;
}

export function renderMapQuiz(mode='identify', current='Canada') {
  const prompts = {
    identify: `Quel pays est mis en évidence sur la carte ?`,
    placement: `Clique sur la carte pour localiser : ${current}`,
    reverse: `Écris le nom du pays mis en évidence.`,
    missing: `Retrouve les pays de la liste en cliquant sur chacun d’eux.`,
    select: `Sélectionne les pays qui apparaissent dans les notes.`
  };
  return `<div class="map-quiz-panel"><div class="map-quiz-head"><div><span class="eyebrow">ACTIVITÉ CARTOGRAPHIQUE</span><h2>${prompts[mode]}</h2></div><span class="map-question-count" id="map-progress-label">0 / 10</span></div><div class="map-mode-row">${[['identify','Identification'],['placement','Placement'],['reverse','Nommer'],['missing','Pays manquants'],['select','Sélection']].map(([m,l])=>`<button class="mode-chip ${m===mode?'active':''}" data-action="map-mode" data-mode="${m}">${l}</button>`).join('')}</div><div class="map-quiz-grid"><div class="map-canvas" id="quiz-map">${renderWorldMap({highlight:mode==='identify'||mode==='reverse'?current:''})}</div><div class="map-answer-side"><div id="map-answer-content">${mode==='reverse'?`<label class="field-label" for="map-country-answer">Nom du pays</label><input class="text-field" id="map-country-answer" placeholder="Écris le nom du pays…" autocomplete="off"><button class="button button-primary" data-action="map-submit-typed">Valider la réponse</button>`:mode==='select'?`<p class="muted">Clique sur les pays du cours pour les sélectionner. Tu peux modifier tes choix avant la validation.</p><div id="map-picked-list" class="map-picked-list"></div><button class="button button-primary" data-action="map-submit-select">Valider la sélection</button>`:mode==='missing'?`<p class="muted">Clique sur les dix pays de la liste. Les pays trouvés seront cochés ici.</p><div id="map-picked-list" class="map-picked-list"></div><button class="button button-primary" data-action="map-next-missing">Vérifier la progression</button>`:`<p class="muted">${mode==='identify'?'Observe la zone mise en évidence, puis sélectionne son nom ci-dessous.':'Sélectionne la bonne zone sur la carte.'}</p><div class="map-country-options">${countries.map(c=>`<button class="country-option" data-action="map-choose" data-country-name="${c.name}">${c.name}</button>`).join('')}</div>`}</div><div id="map-feedback" class="map-feedback" aria-live="polite"></div></div></div></div>`;
}

export function getCountry(name) { return countries.find(c=>c.name===name); }
