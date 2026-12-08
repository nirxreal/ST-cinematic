const KEY = 'atelier-energie-progress-v1';
const fresh = () => ({
  completed: {}, favorites: [], revision: [], results: [], history: [], mistakes: [], mistakeQuestions: [],
  lastActivity: null, bestByChapter: {}, mapBest: 0, settings: {reducedMotion:false, instantCorrection:false}
});

export function loadProgress() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return fresh();
    const saved = JSON.parse(raw);
    return {...fresh(), ...saved, settings:{...fresh().settings,...saved.settings}};
  } catch (error) {
    console.warn('La sauvegarde locale n’a pas pu être lue.', error);
    return fresh();
  }
}

export function saveProgress(state) {
  try { localStorage.setItem(KEY, JSON.stringify(state)); return true; }
  catch (error) { console.warn('La sauvegarde locale a échoué.', error); return false; }
}

export function clearProgress() {
  try { localStorage.removeItem(KEY); return true; }
  catch { return false; }
}
