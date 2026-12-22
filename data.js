// Scheda e alimenti: presi da athletic_hypertrophy_tracker.html
const QUICK_PROTEINS = [
  { name: 'Yogurt Greco', grams: 20 },
  { name: 'Uova + Albumi', grams: 28 },
  { name: 'Carne / Pesce', grams: 35 },
  { name: 'Bresaola', grams: 25 },
  { name: 'Fiocchi di latte', grams: 22 },
  { name: 'Kefir Bianco', grams: 19 },
  { name: 'Proteine Whey', grams: 25 },
  { name: 'Noci', grams: 5 }
];

const DEFAULT_SCHEDULE = [
  {
    day: 1,
    title: 'Schiena + Tricipiti',
    optional: false,
    exercises: [
      { id: 'd1_e1', name: 'Rematore alla Multipower', sets: 2, minReps: 6, maxReps: 10, restSec: 150, defaultWeight: 25, is_isometric: false, notes: '2 avvicinamento + 2 allenanti pesanti. Scapole basse.' },
      { id: 'd1_e2', name: 'Lat Machine presa neutra stretta', sets: 3, minReps: 8, maxReps: 10, restSec: 120, defaultWeight: 65, is_isometric: false, notes: 'Petto aperto, gomiti verso i fianchi.' },
      { id: 'd1_e3', name: 'Pulley basso', sets: 3, minReps: 8, maxReps: 12, restSec: 120, defaultWeight: 50, is_isometric: false, notes: 'Verso pancia per dorsale, verso sterno a 45° per romboidi/spessore.' },
      { id: 'd1_e4', name: 'Back Extension + Isometria', sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultWeight: 20, is_isometric: false, notes: 'Addome in bracing. Ultima rep isometria 5s su / 5s rest / 5s giù.' },
      { id: 'd1_e5', name: 'Pushdown al cavo (corda o barra V)', sets: 3, minReps: 8, maxReps: 12, restSec: 90, defaultWeight: 25, is_isometric: false, notes: 'Gomiti bloccati ai fianchi, fermo 1s in contrazione.' },
      { id: 'd1_e6', name: 'Estensioni sopra la testa al cavo (corda)', sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultWeight: 20, is_isometric: false, notes: 'Carrucola altezza bacino/ombelico. Zero rischi al cedimento.' }
    ]
  },
  {
    day: 2,
    title: 'Gambe (Knee-Friendly & Glutei) + Core',
    optional: false,
    exercises: [
      { id: 'd2_e1', name: 'Isometria Leg Extension a 60°', sets: 3, minReps: 40, maxReps: 40, restSec: 90, defaultWeight: 50, is_isometric: true, notes: 'Ferma a 60° (metà corsa) per rinforzare il tendine rotuleo in sicurezza.' },
      { id: 'd2_e2', name: 'Stacco rumeno (RDL)', sets: 3, minReps: 8, maxReps: 10, restSec: 150, defaultWeight: 60, is_isometric: false, notes: 'Catena posteriore, schiena neutra, bracing attivo.' },
      { id: 'd2_e3', name: 'Hip Thrust / Ponte Glutei', sets: 3, minReps: 8, maxReps: 12, restSec: 120, defaultWeight: 60, is_isometric: false, notes: 'Contrazione di picco 1s in alto.' },
      { id: 'd2_e4', name: 'Leg Curl', sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultWeight: 45, is_isometric: false, notes: 'Eccentrica controllata 2-3s.' },
      { id: 'd2_e5', name: 'Leg Extension controllata', sets: 2, minReps: 10, maxReps: 12, restSec: 90, defaultWeight: 90, is_isometric: false, notes: 'Movimento controllato senza iperestendere di scatto.' },
      { id: 'd2_e6', name: 'Leg Raise (arrotolando il bacino) + Dead Bug', sets: 3, minReps: 10, maxReps: 15, restSec: 60, defaultWeight: 0, is_isometric: false, notes: 'Retroversione del bacino in alto; Dead Bug espirando forte per chiudere le costole.' }
    ]
  },
  {
    day: 3,
    title: 'Petto + Bicipiti',
    optional: false,
    exercises: [
      { id: 'd3_e1', name: 'Inclinata manubri o Machine 30°', sets: 3, minReps: 8, maxReps: 10, restSec: 150, defaultWeight: 18, is_isometric: false, notes: 'Priorità petto alto. Gomiti a 45°.' },
      { id: 'd3_e2', name: 'Panca piana o Chest Press a 45°', sets: 3, minReps: 8, maxReps: 10, restSec: 150, defaultWeight: 27.5, is_isometric: false, notes: 'Presa/gomiti a 45° nel piano scapolare.' },
      { id: 'd3_e3', name: 'Croci ai cavi dall\'alto verso il basso (o Dips)', sets: 3, minReps: 10, maxReps: 12, restSec: 90, defaultWeight: 15, is_isometric: false, notes: 'Focus bordo inferiore petto basso.' },
      { id: 'd3_e4', name: 'Hammer Curl (manubri o corda)', sets: 3, minReps: 8, maxReps: 12, restSec: 90, defaultWeight: 12, is_isometric: false, notes: 'Focus brachiale per spessore frontale del braccio.' },
      { id: 'd3_e5', name: 'Panca Scott', sets: 3, minReps: 8, maxReps: 10, restSec: 90, defaultWeight: 25, is_isometric: false, notes: 'Allungamento controllato.' }
    ]
  },
  {
    day: 4,
    title: 'Spalle (Focus Totale & Postura) + Addome',
    optional: false,
    exercises: [
      { id: 'd4_e1', name: 'Shoulder Press macchina presa 45°', sets: 3, minReps: 8, maxReps: 10, restSec: 150, defaultWeight: 40, is_isometric: false, notes: 'Piano scapolare a 45°, spinta sicura senza fastidi.' },
      { id: 'd4_e2', name: 'Alzate laterali ai cavi', sets: 3, minReps: 12, maxReps: 15, restSec: 75, defaultWeight: 7.5, is_isometric: false, notes: 'Spalle basse, zero slancio, tensione costante.' },
      { id: 'd4_e3', name: 'Alzate laterali manubri o macchina', sets: 2, minReps: 10, maxReps: 12, restSec: 75, defaultWeight: 10, is_isometric: false, notes: 'Non alzare i trapezi verso le orecchie.' },
      { id: 'd4_e4', name: 'Face Pull ai cavi', sets: 3, minReps: 12, maxReps: 15, restSec: 75, defaultWeight: 20, is_isometric: false, notes: 'Tira verso la fronte aprendo bene le scapole.' },
      { id: 'd4_e5', name: 'Alzate a Y (Y-Raises) cavo basso o inclinata', sets: 3, minReps: 12, maxReps: 15, restSec: 75, defaultWeight: 5, is_isometric: false, notes: 'Focus trapezi bassi e romboidi. Fermo 1s in alto.' },
      { id: 'd4_e6', name: 'Aperture posteriori 90° / Reverse Pec Deck', sets: 2, minReps: 12, maxReps: 15, restSec: 75, defaultWeight: 30, is_isometric: false, notes: 'Deltoide posteriore.' },
      { id: 'd4_e7', name: 'Crunch ai cavi', sets: 3, minReps: 10, maxReps: 15, restSec: 60, defaultWeight: 35, is_isometric: false, notes: 'Flessione spinale controllata, no tirata di braccia.' }
    ]
  },
  {
    day: 5,
    title: 'Atleticità + Richiamo Braccia/Spalle',
    optional: true,
    exercises: [
      { id: 'd5_e1', name: 'Alzate laterali ai cavi', sets: 3, minReps: 12, maxReps: 15, restSec: 60, defaultWeight: 7.5, is_isometric: false, notes: 'Richiamo deltoide laterale.' },
      { id: 'd5_e2', name: 'Reverse Curl (EZ o cavo)', sets: 3, minReps: 10, maxReps: 12, restSec: 75, defaultWeight: 20, is_isometric: false, notes: 'Avambraccio alto e larghezza frontale del braccio.' },
      { id: 'd5_e3', name: 'Estensioni sopra la testa al cavo', sets: 2, minReps: 10, maxReps: 12, restSec: 75, defaultWeight: 20, is_isometric: false, notes: 'Richiamo capo lungo tricipite.' },
      { id: 'd5_e4', name: 'Plank con retroversione / Dead Bug', sets: 3, minReps: 45, maxReps: 45, restSec: 60, defaultWeight: 0, is_isometric: true, notes: 'Bracing massimo e costole chiuse.' },
      { id: 'd5_e5', name: 'Conditioning: Sprint / Vogatore / Corsa intervallata', sets: 6, minReps: 30, maxReps: 30, restSec: 60, defaultWeight: 0, is_isometric: true, notes: '30s forte / 60s recupero attivo.' }
    ]
  }
];

// id della scheda originale -> [id nell'app, gruppo, attrezzo]. Stesso id = storico condiviso tra i giorni.
const SCHEDULE_MAP = {
  d1_e1: ['rematore-multipower', 'schiena', 'bar'],
  d1_e2: ['lat-machine-neutra-stretta', 'schiena', 'cable'],
  d1_e3: ['pulley-basso', 'schiena', 'cable'],
  d1_e4: ['back-extension', 'schiena', 'machine'],
  d1_e5: ['pushdown', 'tricipiti', 'cable'],
  d1_e6: ['estensioni-sopra-testa-cavo', 'tricipiti', 'cable'],
  d2_e1: ['isometria-leg-extension', 'quadricipiti', 'machine'],
  d2_e2: ['stacco-rumeno', 'femorali', 'bar'],
  d2_e3: ['hip-thrust', 'femorali', 'bar'],
  d2_e4: ['leg-curl', 'femorali', 'machine'],
  d2_e5: ['leg-extension', 'quadricipiti', 'machine'],
  d2_e6: ['leg-raise-dead-bug', 'addome', 'bw'],
  d3_e1: ['inclinata-30', 'petto', 'db'],
  d3_e2: ['panca-chest-press-45', 'petto', 'machine'],
  d3_e3: ['croci-cavi-alto-basso', 'petto', 'cable'],
  d3_e4: ['hammer-curl', 'bicipiti', 'db'],
  d3_e5: ['panca-scott', 'bicipiti', 'bar'],
  d4_e1: ['shoulder-press-45', 'spalle', 'machine'],
  d4_e2: ['alzate-laterali-cavi', 'spalle', 'cable'],
  d4_e3: ['alzate-laterali-manubri-macchina', 'spalle', 'db'],
  d4_e4: ['face-pull', 'spalle', 'cable'],
  d4_e5: ['y-raises', 'spalle', 'cable'],
  d4_e6: ['reverse-pec-deck', 'spalle', 'machine'],
  d4_e7: ['crunch-cavi', 'addome', 'cable'],
  d5_e1: ['alzate-laterali-cavi', 'spalle', 'cable'],
  d5_e2: ['reverse-curl', 'bicipiti', 'bar'],
  d5_e3: ['estensioni-sopra-testa-cavo', 'tricipiti', 'cable'],
  d5_e4: ['plank-dead-bug', 'addome', 'bw'],
  d5_e5: ['conditioning', 'cardio', 'bw'],
};

const GROUPS = [
  { id: 'petto', name: 'Petto' },
  { id: 'schiena', name: 'Schiena' },
  { id: 'spalle', name: 'Spalle' },
  { id: 'bicipiti', name: 'Bicipiti' },
  { id: 'tricipiti', name: 'Tricipiti' },
  { id: 'quadricipiti', name: 'Quadricipiti' },
  { id: 'femorali', name: 'Femorali e glutei' },
  { id: 'polpacci', name: 'Polpacci' },
  { id: 'addome', name: 'Addome e core' },
  { id: 'cardio', name: 'Condizionamento' },
  { id: 'altro', name: 'Altro' },
];

const BASE_EXERCISES = [
  ['petto', 'Panca piana bilanciere', 'bar'],
  ['petto', 'Panca inclinata bilanciere', 'bar'],
  ['petto', 'Panca piana manubri', 'db'],
  ['petto', 'Panca inclinata manubri', 'db'],
  ['petto', 'Chest press', 'machine'],
  ['petto', 'Pectoral machine', 'machine'],
  ['petto', 'Croci ai cavi', 'cable'],
  ['petto', 'Croci con manubri', 'db'],
  ['petto', 'Dip alle parallele', 'bw'],
  ['petto', 'Piegamenti', 'bw'],

  ['schiena', 'Stacco da terra', 'bar'],
  ['schiena', 'Trazioni alla sbarra', 'bw'],
  ['schiena', 'Lat machine avanti', 'cable'],
  ['schiena', 'Rematore con bilanciere', 'bar'],
  ['schiena', 'Rematore con manubrio', 'db'],
  ['schiena', 'T-bar row', 'bar'],
  ['schiena', 'Pullover ai cavi', 'cable'],
  ['schiena', 'Row machine', 'machine'],

  ['spalle', 'Military press bilanciere', 'bar'],
  ['spalle', 'Lento avanti manubri', 'db'],
  ['spalle', 'Alzate laterali manubri', 'db'],
  ['spalle', 'Alzate posteriori', 'db'],

  ['bicipiti', 'Curl con bilanciere', 'bar'],
  ['bicipiti', 'Curl con manubri', 'db'],
  ['bicipiti', 'Curl su panca inclinata', 'db'],
  ['bicipiti', 'Curl ai cavi', 'cable'],

  ['tricipiti', 'French press', 'bar'],
  ['tricipiti', 'Panca presa stretta', 'bar'],
  ['tricipiti', 'Dip machine', 'machine'],
  ['tricipiti', 'Kickback con manubrio', 'db'],

  ['quadricipiti', 'Squat con bilanciere', 'bar'],
  ['quadricipiti', 'Front squat', 'bar'],
  ['quadricipiti', 'Leg press', 'machine'],
  ['quadricipiti', 'Hack squat', 'machine'],
  ['quadricipiti', 'Affondi con manubri', 'db'],
  ['quadricipiti', 'Bulgarian split squat', 'db'],
  ['quadricipiti', 'Goblet squat', 'db'],

  ['femorali', 'Leg curl sdraiato', 'machine'],
  ['femorali', 'Leg curl seduto', 'machine'],
  ['femorali', 'Good morning', 'bar'],
  ['femorali', 'Abductor machine', 'machine'],
  ['femorali', 'Glute bridge', 'bw'],

  ['polpacci', 'Calf raise in piedi', 'machine'],
  ['polpacci', 'Calf seduto', 'machine'],
  ['polpacci', 'Calf alla leg press', 'machine'],

  ['addome', 'Crunch machine', 'machine'],
  ['addome', 'Leg raise alla sbarra', 'bw'],
  ['addome', 'Ab wheel', 'bw'],
];

function slug(s) {
  return String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

// Converte il formato del vecchio tracker (scheda, storico, proteine) in quello dell'app.
// Serve sia per i dati iniziali sia per importare un JSON esportato dal vecchio HTML.
function fromTracker(src) {
  const exercises = [];
  const seen = new Set();
  const newId = (old) => (SCHEDULE_MAP[old] ? SCHEDULE_MAP[old][0] : slug(old));
  const addEx = (e, custom) => {
    const id = newId(e.id);
    if (seen.has(id)) return id;
    seen.add(id);
    const m = SCHEDULE_MAP[e.id];
    exercises.push({ id, name: String(e.name), group: m ? m[1] : 'altro', kind: m ? m[2] : 'machine', inc: null, start: e.defaultWeight == null ? null : Number(e.defaultWeight) || 0, iso: !!e.is_isometric, ...(custom && !m ? { custom: true } : {}) });
    return id;
  };
  const routines = src.schedule.map((d) => ({
    id: 'g' + Number(d.day), day: Number(d.day), optional: !!d.optional, name: String(d.title),
    items: d.exercises.map((e) => ({ exId: addEx(e, true), sets: Number(e.sets) || 3, min: Number(e.minReps) || 8, max: Number(e.maxReps) || 12, rest: Number(e.restSec) || 90, note: String(e.notes || '') })),
  }));
  const sessions = (src.history || []).map((s, i) => {
    const end = new Date(s.timestamp || s.date + 'T12:00:00').getTime();
    const rt = routines.find((r) => r.day === Number(s.day));
    return {
      id: 'imp' + end.toString(36) + i, routineId: rt ? rt.id : null, name: String(s.title), start: end - (Number(s.durationSec) || 0) * 1000, end,
      entries: s.exercises.map((e) => {
        const exId = addEx(e, true);
        const it = rt && rt.items.find((x) => x.exId === exId);
        return { exId, plan: it ? { ...it } : { sets: e.sets.length, min: 8, max: 12 }, sets: e.sets.filter((x) => x.done).map((x) => ({ w: Number(x.weight) || 0, r: Number(x.reps) || 0 })) };
      }).filter((e) => e.sets.length),
    };
  }).sort((a, b) => a.start - b.start);
  BASE_EXERCISES.forEach(([group, name, kind]) => {
    const id = slug(name);
    if (!seen.has(id)) { seen.add(id); exercises.push({ id, name, group, kind, inc: null, start: null, iso: false }); }
  });
  const food = {};
  Object.entries(src.proteinLogs || {}).forEach(([day, l]) => { food[day] = l.map((p, i) => ({ id: 'p' + i + slug(p.id || ''), name: String(p.name), g: Number(p.grams) || 0, t: String(p.time || '') })); });
  return { v: 1, exercises, routines, sessions, active: null, proteinTarget: Number(src.proteinTarget) || 130, food };
}

const seedDb = () => fromTracker({ schedule: DEFAULT_SCHEDULE });
