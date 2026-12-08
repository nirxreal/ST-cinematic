export const originalNotes = `Source énergétique = Tout ce qui permet de produire de l'énergie.

Rénouvable = ça ne s'épuisent pas ou de ressources qui se renouvellent naturellement.

Non renouvable = Elle s'épuise ou qui se renouvellent moins rapidement que la vitesse à laquelle sont consommées

Source énergie renouvable = Éolienne = vent

Hydraulique= eau

solaire = soleil

biomasse = combustion de matière organiques

géothermique = chaleur du sous sol terrestre

Source énergie non renouvable = Nucléaire = division des atomes d'uranium

Fossile = combustion des hydrocarbures

Type d'hydrocarbure = Gaz naturel, Pétrole et charbon.

Gaz à effet de serre = gaz qui retient dans l'atmosphère une patie de la chaleur émise par la surface terrestre

Pays en autonomie énergétique = canada, états-unis, brésil, iran, arabie saoudite, inde, iran, russie, chine, indonésie, australie. (For this, I want you to take a map and ask me to place them or name them then place them or anything else. just make sure there is a map, good looking map)

Dépendance énergétique = Besoin d'énergie de d'autre. Donc ils consomme plus qu'il produisent.

Infrastructure d'exploitation;

extraire = Forage = gaz naturel

Mine de charbon = charbon

Capter = Barrage = eau

Éolienne = vent

Infrastructures de transformation; (produit de l'électricité ou carburant)

- Raffinerie = produire produit pétrolier comme carburant
- Éolienne = vent
- Panneaux solaire = soleil
- Centrale Géothermique = Chaleur sous sol terrestre
- Centrale Hydroélectrique = Eau
- Centrale thermique = Biomasse
- Centrale Nucléaire = division atome d'uranium

Infrastructure de transport;

Pétrole =

1. Il est extrait du sous-sol terrestre
2. il est ensuite acheminé par pipeline, bateau ou train jusqu'à une raffinerie
3. La raffinerie transforme le pétrole brut en différent produit, dont le carburant
4. Le transport du carburant jusqu'aux stations se fait par camion citerne
5. Le carburant est distribué dans les stations server

Sable bitumineux = Lourd, trop épaix pour être pompé donc il doit être chauffé avant d'être traité (solide)

Pétrole conventionelle = Liquide

Infrastructure d'exploitation en Alberta pour hydrocarbures = gazoduc = tuyeau de gros diamètre qui sert au transport du gaz naturel sur de grande distance

Infrastructure d'exploitation en Alberta pour Pétrole (sable bitumineux) = Trop épaix donc on doit expédié par oléoduc aux raffineire

Oléoduc = tuyeau de gros diamètre qui sert au transport du pétrole sur de grande distance

Exploitation du sable bitumineux (moin de 75m) =

1. Retire les sables bitumineux à l'aide d'énorme pelles mécaniques, puis on les charge sur des camions
2. On transporte les sables bitumineux vers des concasseur
3. Durant le processus de concassage, on ajoute de l'eau chaude afin que les sables puissent être pompés par oléoduc vers une usine de traitement
4. À l'usine de traitement, on sépare le bitume des autres compsants des sables bitumineux

Exploitation du sable bitumineux (plus de 75m) =

1. On creuse deux puits dans le sol
2. Pour liquéfier le bitume, on injecte de la chaleur sous forme de vapeur pour produite à l'aide de gaz naturel
3. On pompe le bitume ;a ka surface

Transport

Oléoduc = plus effiace et moin $

Train = 2-3x plus $ que oléoduc

Avantage et désavantage des biocarburants

Avantage
- Ils émettent moins de GES que les carburants à base de pétrole comme l'essence

Désavantage
- La nourriture utilisé pour produire ces carburants pourraient servir à nourrir des populations
- Les déversement accidentels de pétrole posent des risques pour les millieux naturel`;

export const countries = [
  { name: 'Canada', shape: 'canada', region: 'Amérique du Nord' },
  { name: 'États-Unis', shape: 'usa', region: 'Amérique du Nord' },
  { name: 'Brésil', shape: 'brazil', region: 'Amérique du Sud' },
  { name: 'Iran', shape: 'iran', region: 'Asie occidentale' },
  { name: 'Arabie saoudite', shape: 'saudi', region: 'Asie occidentale' },
  { name: 'Inde', shape: 'india', region: 'Asie du Sud' },
  { name: 'Russie', shape: 'russia', region: 'Europe et Asie' },
  { name: 'Chine', shape: 'china', region: 'Asie de l’Est' },
  { name: 'Indonésie', shape: 'indonesia', region: 'Asie du Sud-Est' },
  { name: 'Australie', shape: 'australia', region: 'Océanie' }
];

export const chapters = [
  {
    id: 'sources', number: '01', title: 'Sources énergétiques', subtitle: 'Distinguer les sources et leurs formes.', icon: '◈',
    intro: 'Les notes regroupent les sources en deux familles, puis associent chaque forme à son origine ou à son procédé.',
    sections: [
      { title: 'Définitions essentielles', cards: [
        ['Source énergétique', "Tout ce qui permet de produire de l'énergie."],
        ['Rénouvable', "ça ne s'épuisent pas ou de ressources qui se renouvellent naturellement."],
        ['Non renouvable', "Elle s'épuise ou qui se renouvellent moins rapidement que la vitesse à laquelle sont consommées"],
        ['Gaz à effet de serre', "gaz qui retient dans l'atmosphère une patie de la chaleur émise par la surface terrestre"]
      ]},
      { title: 'Sources énergie renouvable', cards: [
        ['Éolienne', 'vent'], ['Hydraulique', 'eau'], ['solaire', 'soleil'], ['biomasse', 'combustion de matière organiques'], ['géothermique', 'chaleur du sous sol terrestre']
      ]},
      { title: 'Sources énergie non renouvable', cards: [
        ['Nucléaire', "division des atomes d'uranium"], ['Fossile', 'combustion des hydrocarbures'], ['Type dhydrocarbure', 'Gaz naturel, Pétrole et charbon.']
      ]}
    ],
    remember: ['Source énergétique = Tout ce qui permet de produire de l’énergie.', 'Les notes associent cinq sources à la famille renouvable et deux formes à la famille non renouvable.', 'Type d’hydrocarbure = Gaz naturel, Pétrole et charbon.']
  },
  {
    id: 'autonomie', number: '02', title: 'Autonomie et dépendance énergétique', subtitle: 'Comprendre les deux notions et repérer les pays de la liste.', icon: '◎',
    intro: 'La section présente une définition de la dépendance énergétique et une liste de pays en autonomie énergétique.',
    sections: [
      { title: 'Les deux notions', cards: [
        ['Pays en autonomie énergétique', 'canada, états-unis, brésil, iran, arabie saoudite, inde, iran, russie, chine, indonésie, australie.'],
        ['Dépendance énergétique', "Besoin d'énergie de d'autre. Donc ils consomme plus qu'il produisent."]
      ]}
    ], remember: ['La liste originale contient Iran deux fois.', 'Dépendance énergétique = Besoin d’énergie de d’autre. Donc ils consomme plus qu’il produisent.']
  },
  {
    id: 'exploitation', number: '03', title: "Infrastructures d'exploitation", subtitle: 'Repérer ce qui sert à extraire ou capter une ressource.', icon: '⌁',
    intro: "Les notes associent chaque installation d'exploitation à une ressource ou à une action.",
    sections: [
      { title: 'Extraire et capter', cards: [
        ['extraire = Forage', 'gaz naturel'], ['Mine de charbon', 'charbon'], ['Capter = Barrage', 'eau'], ['Éolienne', 'vent']
      ]}
    ], remember: ['Forage = gaz naturel.', 'Mine de charbon = charbon.', 'Barrage = eau.', 'Éolienne = vent.']
  },
  {
    id: 'transformation', number: '04', title: 'Infrastructures de transformation', subtitle: 'Associer une installation à sa production ou à sa source.', icon: '▤',
    intro: "Les notes précisent que ces infrastructures produisent de l'électricité ou du carburant.",
    sections: [
      { title: 'Installations et associations', cards: [
        ['Raffinerie', 'produire produit pétrolier comme carburant'], ['Éolienne', 'vent'], ['Panneaux solaire', 'soleil'], ['Centrale Géothermique', 'Chaleur sous sol terrestre'], ['Centrale Hydroélectrique', 'Eau'], ['Centrale thermique', 'Biomasse'], ['Centrale Nucléaire', "division atome d'uranium"]
      ]}
    ], remember: ["Infrastructures de transformation; (produit de l'électricité ou carburant)", 'Raffinerie = produire produit pétrolier comme carburant.', 'Centrale thermique = Biomasse.']
  },
  {
    id: 'petrole', number: '05', title: 'Le pétrole', subtitle: 'Suivre le parcours du pétrole jusqu’aux stations.', icon: '↗',
    intro: 'Le parcours est présenté en cinq étapes, de l’extraction du sous-sol à la distribution.',
    sections: [
      { title: 'Le processus', cards: [
        ['1 · Extraction', 'Il est extrait du sous-sol terrestre'],
        ['2 · Acheminement', 'il est ensuite acheminé par pipeline, bateau ou train jusqu’à une raffinerie'],
        ['3 · Raffinage', 'La raffinerie transforme le pétrole brut en différent produit, dont le carburant'],
        ['4 · Transport du carburant', 'Le transport du carburant jusqu’aux stations se fait par camion citerne'],
        ['5 · Distribution', 'Le carburant est distribué dans les stations server']
      ]}
    ], remember: ['Extraction → acheminement vers une raffinerie → transformation → camion-citerne → distribution dans les stations.']
  },
  {
    id: 'sables', number: '06', title: 'Les sables bitumineux', subtitle: 'Comparer les caractéristiques et les deux méthodes d’exploitation.', icon: '▦',
    intro: 'Les notes opposent le sable bitumineux au pétrole conventionnel, puis décrivent deux méthodes selon la profondeur.',
    sections: [
      { title: 'Caractéristiques et transport', cards: [
        ['Sable bitumineux', 'Lourd, trop épaix pour être pompé donc il doit être chauffé avant d’être traité (solide)'],
        ['Pétrole conventionelle', 'Liquide'],
        ['Gazoduc', 'tuyeau de gros diamètre qui sert au transport du gaz naturel sur de grande distance'],
        ['Infrastructure d’exploitation en Alberta pour Pétrole (sable bitumineux)', 'Trop épaix donc on doit expédié par oléoduc aux raffineire'],
        ['Oléoduc', 'tuyeau de gros diamètre qui sert au transport du pétrole sur de grande distance']
      ]},
      { title: 'Exploitation du sable bitumineux (moin de 75m)', steps: [
        "Retire les sables bitumineux à l'aide d'énorme pelles mécaniques, puis on les charge sur des camions",
        'On transporte les sables bitumineux vers des concasseur',
        "Durant le processus de concassage, on ajoute de l'eau chaude afin que les sables puissent être pompés par oléoduc vers une usine de traitement",
        'À l’usine de traitement, on sépare le bitume des autres compsants des sables bitumineux'
      ]},
      { title: 'Exploitation du sable bitumineux (plus de 75m)', steps: [
        'On creuse deux puits dans le sol',
        "Pour liquéfier le bitume, on injecte de la chaleur sous forme de vapeur pour produite à l'aide de gaz naturel",
        'On pompe le bitume ;a ka surface'
      ]}
    ], remember: ['Sable bitumineux = (solide) et doit être chauffé avant d’être traité.', 'Pétrole conventionelle = Liquide.', 'Les notes distinguent exploitation moin de 75m et plus de 75m.']
  },
  {
    id: 'transport', number: '07', title: 'Le transport des hydrocarbures', subtitle: 'Comparer l’oléoduc et le train selon les notes.', icon: '⇢',
    intro: 'La comparaison fournie porte sur l’efficacité et le coût du transport.',
    sections: [
      { title: 'Comparaison', cards: [
        ['Oléoduc', 'plus effiace et moin $'],
        ['Train', '2-3x plus $ que oléoduc']
      ]}
    ], remember: ['Oléoduc = plus effiace et moin $.', 'Train = 2-3x plus $ que oléoduc.']
  },
  {
    id: 'biocarburants', number: '08', title: 'Les biocarburants', subtitle: 'Connaître l’avantage et les désavantages présentés.', icon: '✳',
    intro: 'Les notes donnent un avantage et deux désavantages liés aux biocarburants.',
    sections: [
      { title: 'Avantage et désavantage des biocarburants', cards: [
        ['Avantage', 'Ils émettent moins de GES que les carburants à base de pétrole comme l’essence'],
        ['Désavantage', 'La nourriture utilisé pour produire ces carburants pourraient servir à nourrir des populations'],
        ['Désavantage', 'Les déversement accidentels de pétrole posent des risques pour les millieux naturel']
      ]}
    ], remember: ['Ils émettent moins de GES que les carburants à base de pétrole comme l’essence.', 'Les deux désavantages sont la nourriture utilisée et les déversements accidentels de pétrole.']
  }
];

// Toutes les formulations de correction ci-dessous sont limitées aux faits présents dans les notes.
export const questionBank = [
  {id:'q01',ch:'sources',type:'qcm',p:'Que désigne une source énergétique ?',a:"Tout ce qui permet de produire de l'énergie.",o:["Tout ce qui permet de produire de l'énergie.",'Un gaz qui retient la chaleur.','Un tuyau de gros diamètre.'],e:"Les notes définissent une source énergétique comme « Tout ce qui permet de produire de l'énergie »."},
  {id:'q02',ch:'sources',type:'vrai_faux',p:'Une ressource renouvable se renouvelle naturellement selon les notes.',a:'Vrai',o:['Vrai','Faux'],e:'Les notes indiquent : « ça ne s’épuisent pas ou de ressources qui se renouvellent naturellement ». '},
  {id:'q03',ch:'sources',type:'qcm',p:'Quelle association correspond à l’énergie éolienne ?',a:'vent',o:['vent','eau','soleil'],e:'Source énergie renouvable = Éolienne = vent.'},
  {id:'q04',ch:'sources',type:'association',p:'Associe chaque source renouvable à son origine ou procédé.',pairs:[['Hydraulique','eau'],['solaire','soleil'],['biomasse','combustion de matière organiques'],['géothermique','chaleur du sous sol terrestre'],['Éolienne','vent']],e:'Ces associations sont listées dans les notes sous « Source énergie renouvable ». '},
  {id:'q05',ch:'sources',type:'qcm',p:'La biomasse est associée à…',a:'combustion de matière organiques',o:['combustion de matière organiques','division des atomes d’uranium','chaleur du sous sol terrestre'],e:'Les notes donnent : biomasse = combustion de matière organiques.'},
  {id:'q06',ch:'sources',type:'qcm',p:'À quoi le nucléaire est-il associé dans les notes ?',a:"division des atomes d'uranium",o:["division des atomes d'uranium",'combustion des hydrocarbures','soleil'],e:"Source énergie non renouvable = Nucléaire = division des atomes d'uranium."},
  {id:'q07',ch:'sources',type:'multi',p:'Quels sont les types d’hydrocarbure indiqués ?',a:['Gaz naturel','Pétrole','charbon'],o:['Gaz naturel','Pétrole','charbon','biomasse'],e:'Les notes donnent trois types : Gaz naturel, Pétrole et charbon.'},
  {id:'q08',ch:'sources',type:'written',p:'Quel est le procédé associé à la source fossile ?',a:'combustion des hydrocarbures',e:'Les notes indiquent : Fossile = combustion des hydrocarbures.'},
  {id:'q09',ch:'sources',type:'written',p:'Que fait le gaz à effet de serre selon la définition des notes ?',a:"retient dans l'atmosphère une partie de la chaleur émise par la surface terrestre",alts:['retient dans l atmosphère une partie de la chaleur émise par la surface terrestre','retient la chaleur émise par la surface terrestre'],e:"La définition parle d’un gaz qui retient dans l’atmosphère une partie de la chaleur émise par la surface terrestre."},
  {id:'q10',ch:'autonomie',type:'multi',p:'Sélectionne les pays présents dans la liste du cours.',a:['Canada','États-Unis','Brésil','Iran','Arabie saoudite','Inde','Russie','Chine','Indonésie','Australie'],o:['Canada','États-Unis','Brésil','Iran','Arabie saoudite','Inde','Russie','Chine','Indonésie','Australie','Japon'],e:'La liste du cours contient Canada, États-Unis, Brésil, Iran, Arabie saoudite, Inde, Iran, Russie, Chine, Indonésie et Australie. Iran y apparaît deux fois.'},
  {id:'q11',ch:'autonomie',type:'written',p:'Comment les notes définissent-elles la dépendance énergétique ?',a:"Besoin d'énergie de d'autre. Donc ils consomme plus qu'il produisent.",alts:["besoin d énergie de d autre donc ils consomme plus qu ils produisent"],e:'La définition fournie est : « Besoin d’énergie de d’autre. Donc ils consomme plus qu’il produisent. »'},
  {id:'q12',ch:'exploitation',type:'association',p:'Associe les infrastructures d’exploitation aux ressources.',pairs:[['Forage','gaz naturel'],['Mine de charbon','charbon'],['Barrage','eau'],['Éolienne','vent']],e:'Les notes associent forage au gaz naturel, mine de charbon au charbon, barrage à l’eau et éolienne au vent.'},
  {id:'q13',ch:'transformation',type:'association',p:'Associe chaque installation de transformation à sa source ou production.',pairs:[['Raffinerie','produit pétrolier comme carburant'],['Panneaux solaire','soleil'],['Centrale Géothermique','Chaleur sous sol terrestre'],['Centrale Hydroélectrique','Eau'],['Centrale thermique','Biomasse'],['Centrale Nucléaire',"division atome d'uranium"],['Éolienne','vent']],e:'Les notes donnent ces associations dans la liste des infrastructures de transformation.'},
  {id:'q14',ch:'transformation',type:'qcm',p:'Selon les notes, une raffinerie sert à produire…',a:'produit pétrolier comme carburant',o:['produit pétrolier comme carburant','de l’eau','du vent'],e:'Raffinerie = produire produit pétrolier comme carburant.'},
  {id:'q15',ch:'petrole',type:'order',p:'Remets dans l’ordre le parcours du pétrole.',a:['Il est extrait du sous-sol terrestre','il est ensuite acheminé par pipeline, bateau ou train jusqu’à une raffinerie','La raffinerie transforme le pétrole brut en différent produit, dont le carburant','Le transport du carburant jusqu’aux stations se fait par camion citerne','Le carburant est distribué dans les stations server'],e:'Le parcours suit les cinq étapes dans cet ordre, de l’extraction à la distribution.'},
  {id:'q16',ch:'petrole',type:'qcm',p:'Quels moyens peuvent acheminer le pétrole jusqu’à une raffinerie ?',a:'pipeline, bateau ou train',o:['pipeline, bateau ou train','camion citerne uniquement','gazoduc uniquement'],e:'L’étape 2 mentionne pipeline, bateau ou train.'},
  {id:'q17',ch:'petrole',type:'qcm',p:'Que fait la raffinerie au pétrole brut ?',a:'Elle le transforme en différent produit, dont le carburant.',o:['Elle le transforme en différent produit, dont le carburant.','Elle le distribue directement dans les stations.','Elle creuse deux puits dans le sol.'],e:'L’étape 3 indique que la raffinerie transforme le pétrole brut en différents produits, dont le carburant.'},
  {id:'q18',ch:'sables',type:'compare',p:'Quelle caractéristique est associée au sable bitumineux ?',a:'Lourd, trop épaix pour être pompé; il doit être chauffé avant d’être traité (solide).',o:['Lourd, trop épaix pour être pompé; il doit être chauffé avant d’être traité (solide).','Liquide.'],e:'Les notes donnent au sable bitumineux une consistance solide, lourde et trop épaisse pour être pompée sans chauffage.'},
  {id:'q19',ch:'sables',type:'qcm',p:'Quelle caractéristique est associée au pétrole conventionelle ?',a:'Liquide',o:['Liquide','Solide','Doit être chauffé avant d’être traité'],e:'Les notes indiquent : Pétrole conventionelle = Liquide.'},
  {id:'q20',ch:'sables',type:'written',p:'Quel tuyau transporte le gaz naturel sur de grandes distances ?',a:'gazoduc',e:'Gazoduc = tuyau de gros diamètre qui sert au transport du gaz naturel sur de grandes distances.'},
  {id:'q21',ch:'sables',type:'written',p:'Quel tuyau transporte le pétrole sur de grandes distances ?',a:'oléoduc',alts:['oleoduc'],e:'Oléoduc = tuyau de gros diamètre qui sert au transport du pétrole sur de grandes distances.'},
  {id:'q22',ch:'sables',type:'order',p:'Remets dans l’ordre les étapes de l’exploitation à moins de 75 m.',a:["Retire les sables bitumineux à l'aide d'énorme pelles mécaniques, puis on les charge sur des camions",'On transporte les sables bitumineux vers des concasseur',"Durant le processus de concassage, on ajoute de l'eau chaude afin que les sables puissent être pompés par oléoduc vers une usine de traitement",'À l’usine de traitement, on sépare le bitume des autres compsants des sables bitumineux'],e:'La méthode à moins de 75 m comporte quatre étapes dans l’ordre présenté.'},
  {id:'q23',ch:'sables',type:'multi',p:'Quels éléments sont mentionnés dans la méthode d’exploitation à plus de 75 m ?',a:['Deux puits sont creusés dans le sol','De la chaleur sous forme de vapeur est injectée','La vapeur est produite à l’aide de gaz naturel','Le bitume est pompé à la surface'],o:['Deux puits sont creusés dans le sol','De la chaleur sous forme de vapeur est injectée','La vapeur est produite à l’aide de gaz naturel','Le bitume est pompé à la surface','Les sables sont chargés dans des camions'],e:'Les trois étapes décrites sont le creusement de deux puits, l’injection de vapeur produite à l’aide de gaz naturel et le pompage du bitume à la surface.'},
  {id:'q24',ch:'sables',type:'qcm',p:'Dans la méthode à moins de 75 m, que fait-on pendant le concassage ?',a:'On ajoute de l’eau chaude.',o:['On ajoute de l’eau chaude.','On injecte de la vapeur dans deux puits.','On distribue le carburant dans les stations.'],e:'L’étape 3 indique l’ajout d’eau chaude durant le concassage.'},
  {id:'q25',ch:'transport',type:'compare',p:'Quelle affirmation correspond à la comparaison de coûts et d’efficacité des notes ?',a:'Oléoduc : plus effiace et moin $. Train : 2-3x plus $ que oléoduc.',o:['Oléoduc : plus effiace et moin $. Train : 2-3x plus $ que oléoduc.','Train : plus efficace et moins cher que l’oléoduc.'],e:'Les notes disent : « Oléoduc = plus effiace et moin $ » et « Train = 2-3x plus $ que oléoduc ». '},
  {id:'q26',ch:'biocarburants',type:'qcm',p:'Quel avantage des biocarburants est indiqué ?',a:'Ils émettent moins de GES que les carburants à base de pétrole comme l’essence.',o:['Ils émettent moins de GES que les carburants à base de pétrole comme l’essence.','Ils ne nécessitent aucune nourriture.','Ils éliminent tous les risques pour les milieux naturels.'],e:'C’est l’avantage unique indiqué dans les notes.'},
  {id:'q27',ch:'biocarburants',type:'multi',p:'Quels désavantages des biocarburants sont indiqués dans les notes ?',a:['La nourriture utilisée pourrait servir à nourrir des populations','Les déversements accidentels de pétrole posent des risques pour les milieux naturels'],o:['La nourriture utilisée pourrait servir à nourrir des populations','Les déversements accidentels de pétrole posent des risques pour les milieux naturels','Le train coûte 2-3x plus cher que l’oléoduc'],e:'Les deux points sous « Désavantage » sont la nourriture utilisée et les déversements accidentels de pétrole.'},
  {id:'q28',ch:'sources',type:'trap',p:'Une source non renouvable se renouvelle toujours plus rapidement qu’elle est consommée.',a:'Faux',o:['Vrai','Faux'],e:'Les notes disent qu’elle s’épuise ou se renouvelle moins rapidement que la vitesse à laquelle elle est consommée.'},
  {id:'q29',ch:'sables',type:'error',p:'Trouve l’élément incorrect dans cette description de la méthode à plus de 75 m : « On creuse deux puits, on injecte de la vapeur et on pompe le bitume à la surface. »',a:'Aucun élément incorrect',o:['On creuse deux puits','On injecte de la vapeur','On pompe le bitume à la surface','Aucun élément incorrect'],e:'Les trois éléments correspondent aux étapes de la méthode à plus de 75 m.'},
  {id:'q30',ch:'exploitation',type:'visual',p:'Quelle infrastructure est associée à l’eau dans les notes d’exploitation ?',a:'Barrage',o:['Barrage','Mine de charbon','Forage'],e:'Capter = Barrage = eau.'}
];

export const activities = [
  ['qcm','QCM','Choisir la bonne réponse','◉','qcm'],
  ['truefalse','Vrai ou faux','Évaluer une affirmation','✓','truefalse'],
  ['matching','Associations','Relier les notions','⌁','matching'],
  ['drag','Glisser-déposer','Classer les éléments','↕','categorisation'],
  ['blanks','Remplir les blancs','Compléter une formulation','▤','fill'],
  ['written','Réponse écrite','Répondre sans choix proposés','⌨','written'],
  ['order','Remettre dans l’ordre','Reconstituer une séquence','⇢','order'],
  ['visual','Identification visuelle','Identifier un élément illustré','◈','visual'],
  ['map','Quiz cartographique','Identifier les pays sur la carte','◎','map'],
  ['error','Trouve l’erreur','Repérer un élément incorrect','⌕','error'],
  ['trap','Questions pièges','Vérifier les distinctions','⚑','trap'],
  ['compare','Comparaison','Distinguer deux notions','⇄','compare'],
  ['sorting','Classement','Répartir dans les catégories','▦','classement'],
  ['odd','Détection d’intrus','Trouver celui qui ne correspond pas','⊘','odd'],
  ['diagram','Compléter un schéma','Retrouver les libellés','⌗','diagram'],
  ['infra','Reconnaissance d’infrastructure','Identifier une installation','⌂','infrastructure'],
  ['multi','Questions à plusieurs réponses','Sélectionner toutes les bonnes réponses','☷','multi'],
  ['timed','Défis chronométrés','Répondre avec un temps limité','◷','timed'],
  ['exam','Mini-examens','Évaluation de plusieurs chapitres','▣','exam'],
  ['targeted','Révision ciblée','Revoir un chapitre choisi','◎','revision'],
  ['confidence','Niveau de certitude','Indiquer ton niveau de certitude','◌','confidence'],
  ['reverse','Question inversée','Partir de la définition pour trouver le terme','↶','inverse'],
  ['imageMatch','Image et définition','Associer une illustration à une notion','▧','image_match'],
  ['rebuild','Reconstruire un processus','Reconstituer les étapes','⟲','sequence'],
  ['statements','Affirmations correctes','Sélectionner les affirmations exactes','☑','statements'],
  ['noHints','Défi sans indices','Répondre sans propositions','◉','no_hints'],
  ['mistakes','Révision des erreurs','Reprendre les questions manquées','↺','retry'],
  ['category','Identifier la catégorie','Classer une source et préciser son type','◫','category_type']
].map(([id,title,desc,icon,mode])=>({id,title,desc,icon,mode}));
