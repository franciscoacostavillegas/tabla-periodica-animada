const ELEMENTS = [{"n":1,"symbol":"H","name":"Hidrogeno","period":1,"group":1,"file":"Cartas/01.-Hidrogeno.png"},{"n":2,"symbol":"He","name":"Helio","period":1,"group":18,"file":"Cartas/02.-Helio.png"},{"n":3,"symbol":"Li","name":"Litio","period":2,"group":1,"file":"Cartas/03.-Litio.png"},{"n":4,"symbol":"Be","name":"Berilio","period":2,"group":2,"file":"Cartas/04.-Berilio.png"},{"n":5,"symbol":"B","name":"Boro","period":2,"group":13,"file":"Cartas/05.-Boro.png"},{"n":6,"symbol":"C","name":"Carbono","period":2,"group":14,"file":"Cartas/06.-Carbono.png"},{"n":7,"symbol":"N","name":"Nitrogeno","period":2,"group":15,"file":"Cartas/07.-Nitrogeno.png"},{"n":8,"symbol":"O","name":"Oxigeno","period":2,"group":16,"file":"Cartas/08.-Oxigeno.png"},{"n":9,"symbol":"F","name":"Fluor","period":2,"group":17,"file":"Cartas/09.-Fluor.png"},{"n":10,"symbol":"Ne","name":"Neon","period":2,"group":18,"file":"Cartas/10.-Neon.png"},{"n":11,"symbol":"Na","name":"Sodio","period":3,"group":1,"file":"Cartas/11.-Sodio.png"},{"n":12,"symbol":"Mg","name":"Magnesio","period":3,"group":2,"file":"Cartas/12.-Magnesio.png"},{"n":13,"symbol":"Al","name":"Aluminio","period":3,"group":13,"file":"Cartas/13.-Aluminio.png"},{"n":14,"symbol":"Si","name":"Silicio","period":3,"group":14,"file":"Cartas/14.-Silicio.png"},{"n":15,"symbol":"P","name":"Fosforo","period":3,"group":15,"file":"Cartas/15.-Fosforo.png"},{"n":16,"symbol":"S","name":"Azufre","period":3,"group":16,"file":"Cartas/16.-Azufre.png"},{"n":17,"symbol":"Cl","name":"Cloro","period":3,"group":17,"file":"Cartas/17.-Cloro.png"},{"n":18,"symbol":"Ar","name":"Argon","period":3,"group":18,"file":"Cartas/18.-Argon.png"},{"n":19,"symbol":"K","name":"Potasio","period":4,"group":1,"file":"Cartas/19.-Potasio.png"},{"n":20,"symbol":"Ca","name":"Calcio","period":4,"group":2,"file":"Cartas/20.-Calcio.png"},{"n":21,"symbol":"Sc","name":"Escandio","period":4,"group":3,"file":"Cartas/21.-Escandio.png"},{"n":22,"symbol":"Ti","name":"Titanio","period":4,"group":4,"file":"Cartas/22.-Titanio.png"},{"n":23,"symbol":"V","name":"Vanadio","period":4,"group":5,"file":"Cartas/23.-Vanadio.png"},{"n":24,"symbol":"Cr","name":"Cromo","period":4,"group":6,"file":"Cartas/24.-Cromo.png"},{"n":25,"symbol":"Mn","name":"Manganeso","period":4,"group":7,"file":"Cartas/25.-Manganeso.png"},{"n":26,"symbol":"Fe","name":"Hierro","period":4,"group":8,"file":"Cartas/26.-Hierro.png"},{"n":27,"symbol":"Co","name":"Cobalto","period":4,"group":9,"file":"Cartas/27.-Cobalto.png"},{"n":28,"symbol":"Ni","name":"Niquel","period":4,"group":10,"file":"Cartas/28.-Niquel.png"},{"n":29,"symbol":"Cu","name":"Cobre","period":4,"group":11,"file":"Cartas/29.-Cobre.png"},{"n":30,"symbol":"Zn","name":"Zinc","period":4,"group":12,"file":"Cartas/30.-Zinc.png"},{"n":31,"symbol":"Ga","name":"Galio","period":4,"group":13,"file":"Cartas/31.-Galio.png"},{"n":32,"symbol":"Ge","name":"Germanio","period":4,"group":14,"file":"Cartas/32.-Germanio.png"},{"n":33,"symbol":"As","name":"Arsenico","period":4,"group":15,"file":"Cartas/33.-Arsenico.png"},{"n":34,"symbol":"Se","name":"Selenio","period":4,"group":16,"file":"Cartas/34.-Selenio.png"},{"n":35,"symbol":"Br","name":"Bromo","period":4,"group":17,"file":"Cartas/35.-Bromo.png"},{"n":36,"symbol":"Kr","name":"Kripton","period":4,"group":18,"file":"Cartas/36.-Kripton.png"},{"n":37,"symbol":"Rb","name":"Rubidio","period":5,"group":1,"file":"Cartas/37.-Rubidio.png"},{"n":38,"symbol":"Sr","name":"Estroncio","period":5,"group":2,"file":"Cartas/38.-Estroncio.png"},{"n":39,"symbol":"Y","name":"Ytrio","period":5,"group":3,"file":"Cartas/39.-Ytrio.png"},{"n":40,"symbol":"Zr","name":"Circonio","period":5,"group":4,"file":"Cartas/40.-Circonio.png"},{"n":41,"symbol":"Nb","name":"Niobio","period":5,"group":5,"file":"Cartas/41.-Niobio.png"},{"n":42,"symbol":"Mo","name":"Molibdeno","period":5,"group":6,"file":"Cartas/42.-Molibdeno.png"},{"n":43,"symbol":"Tc","name":"Tecnecio","period":5,"group":7,"file":"Cartas/43.-Tecnecio.png"},{"n":44,"symbol":"Ru","name":"Rutenio","period":5,"group":8,"file":"Cartas/44.-Rutenio.png"},{"n":45,"symbol":"Rh","name":"Rodio","period":5,"group":9,"file":"Cartas/45.-Rodio.png"},{"n":46,"symbol":"Pd","name":"Paladio","period":5,"group":10,"file":"Cartas/46.-Paladio.png"},{"n":47,"symbol":"Ag","name":"Plata","period":5,"group":11,"file":"Cartas/47.-Plata.png"},{"n":48,"symbol":"Cd","name":"Cadmio","period":5,"group":12,"file":"Cartas/48.-Cadmio.png"},{"n":49,"symbol":"In","name":"Indio","period":5,"group":13,"file":"Cartas/49.-Indio.png"},{"n":50,"symbol":"Sn","name":"Estaño","period":5,"group":14,"file":"Cartas/50.-Estaño.png"},{"n":51,"symbol":"Sb","name":"Antimonio","period":5,"group":15,"file":"Cartas/51.-Antimonio.png"},{"n":52,"symbol":"Te","name":"Telurio","period":5,"group":16,"file":"Cartas/52.-Telurio.png"},{"n":53,"symbol":"I","name":"Yodo","period":5,"group":17,"file":"Cartas/53.-Yodo.png"},{"n":54,"symbol":"Xe","name":"Xenon","period":5,"group":18,"file":"Cartas/54.-Xenon.png"},{"n":55,"symbol":"Cs","name":"Cesio","period":6,"group":1,"file":"Cartas/55.-Cesio.png"},{"n":56,"symbol":"Ba","name":"Bario","period":6,"group":2,"file":"Cartas/56.-Bario.png"},{"n":57,"symbol":"La","name":"Lantano","period":6,"group":3,"file":"Cartas/57.-Lantano.png"},{"n":58,"symbol":"Ce","name":"Cerio","period":6,"group":3,"file":"Cartas/58.-Cerio.png"},{"n":59,"symbol":"Pr","name":"Praseodimio","period":6,"group":3,"file":"Cartas/59.-Praseodimio.png"},{"n":60,"symbol":"Nd","name":"Neodimio","period":6,"group":3,"file":"Cartas/60.-Neodimio.png"},{"n":61,"symbol":"Pm","name":"Prometio","period":6,"group":3,"file":"Cartas/61.-Prometio.png"},{"n":62,"symbol":"Sm","name":"Samario","period":6,"group":3,"file":"Cartas/62.-Samario.png"},{"n":63,"symbol":"Eu","name":"Europio","period":6,"group":3,"file":"Cartas/63.-Europio.png"},{"n":64,"symbol":"Gd","name":"Gadolinio","period":6,"group":3,"file":"Cartas/64.-Gadolinio.png"},{"n":65,"symbol":"Tb","name":"Terbio","period":6,"group":3,"file":"Cartas/65.-Terbio.png"},{"n":66,"symbol":"Dy","name":"Disprosio","period":6,"group":3,"file":"Cartas/66.-Disprosio.png"},{"n":67,"symbol":"Ho","name":"Holmio","period":6,"group":3,"file":"Cartas/67.-Holmio.png"},{"n":68,"symbol":"Er","name":"Erbio","period":6,"group":3,"file":"Cartas/68.-Erbio.png"},{"n":69,"symbol":"Tm","name":"Tulio","period":6,"group":3,"file":"Cartas/69.-Tulio.png"},{"n":70,"symbol":"Yb","name":"Iterbio","period":6,"group":3,"file":"Cartas/70.-Iterbio.png"},{"n":71,"symbol":"Lu","name":"Lutecio","period":6,"group":3,"file":"Cartas/71.-Lutecio.png"},{"n":72,"symbol":"Hf","name":"Hafnio","period":6,"group":4,"file":"Cartas/72.-Hafnio.png"},{"n":73,"symbol":"Ta","name":"Tantalo","period":6,"group":5,"file":"Cartas/73.-Tantalo.png"},{"n":74,"symbol":"W","name":"Wolframio","period":6,"group":6,"file":"Cartas/74.-Wolframio.png"},{"n":75,"symbol":"Re","name":"Renio","period":6,"group":7,"file":"Cartas/75.-Renio.png"},{"n":76,"symbol":"Os","name":"Osmio","period":6,"group":8,"file":"Cartas/76.-Osmio.png"},{"n":77,"symbol":"Ir","name":"Iridio","period":6,"group":9,"file":"Cartas/77.-Iridio.png"},{"n":78,"symbol":"Pt","name":"Platino","period":6,"group":10,"file":"Cartas/78.-Platino.png"},{"n":79,"symbol":"Au","name":"Oro","period":6,"group":11,"file":"Cartas/79.-Oro.png"},{"n":80,"symbol":"Hg","name":"Mercurio","period":6,"group":12,"file":"Cartas/80.-Mercurio.png"},{"n":81,"symbol":"Tl","name":"Talio","period":6,"group":13,"file":"Cartas/81.-Talio.png"},{"n":82,"symbol":"Pb","name":"Plomo","period":6,"group":14,"file":"Cartas/82.-Plomo.png"},{"n":83,"symbol":"Bi","name":"Bismuto","period":6,"group":15,"file":"Cartas/83.-Bismuto.png"},{"n":84,"symbol":"Po","name":"Polonio","period":6,"group":16,"file":"Cartas/84.-Polonio.png"},{"n":85,"symbol":"At","name":"Astato","period":6,"group":17,"file":"Cartas/85.-Astato.png"},{"n":86,"symbol":"Rn","name":"Radon","period":6,"group":18,"file":"Cartas/86.-Radon.png"},{"n":87,"symbol":"Fr","name":"Francio","period":7,"group":1,"file":"Cartas/87.-Francio.png"},{"n":88,"symbol":"Ra","name":"Radio","period":7,"group":2,"file":"Cartas/88.-Radio.png"},{"n":89,"symbol":"Ac","name":"Actinio","period":7,"group":3,"file":"Cartas/89.-Actinio.png"},{"n":90,"symbol":"Th","name":"Torio","period":7,"group":3,"file":"Cartas/90.-Torio.png"},{"n":91,"symbol":"Pa","name":"Protactinio","period":7,"group":3,"file":"Cartas/91.-Protactinio.png"},{"n":92,"symbol":"U","name":"Uranio","period":7,"group":3,"file":"Cartas/92.-Uranio.png"},{"n":93,"symbol":"Np","name":"Neptunio","period":7,"group":3,"file":"Cartas/93.-Neptunio.png"},{"n":94,"symbol":"Pu","name":"Plutonio","period":7,"group":3,"file":"Cartas/94.-Plutonio.png"},{"n":95,"symbol":"Am","name":"Americio","period":7,"group":3,"file":"Cartas/95.-Americio.png"},{"n":96,"symbol":"Cm","name":"Curio","period":7,"group":3,"file":"Cartas/96.-Curio.png"},{"n":97,"symbol":"Bk","name":"Berkelio","period":7,"group":3,"file":"Cartas/97.-Berkelio.png"},{"n":98,"symbol":"Cf","name":"Californio","period":7,"group":3,"file":"Cartas/98.-Californio.png"},{"n":99,"symbol":"Es","name":"Einstenio","period":7,"group":3,"file":"Cartas/99.-Einstenio.png"},{"n":100,"symbol":"Fm","name":"Fermio","period":7,"group":3,"file":"Cartas/100.-Fermio.png"},{"n":101,"symbol":"Md","name":"Mendelevio","period":7,"group":3,"file":"Cartas/101.-Mendelevio.png"},{"n":102,"symbol":"No","name":"Nobelio","period":7,"group":3,"file":"Cartas/102.-Nobelio.png"},{"n":103,"symbol":"Lr","name":"Laurencio","period":7,"group":3,"file":"Cartas/103.-Laurencio.png"},{"n":104,"symbol":"Rf","name":"Rutherfordio","period":7,"group":4,"file":"Cartas/104.-Rutherfordio.png"},{"n":105,"symbol":"Db","name":"Dubnio","period":7,"group":5,"file":"Cartas/105.-Dubnio.png"},{"n":106,"symbol":"Sg","name":"Seaborgio","period":7,"group":6,"file":"Cartas/106.-Seaborgio.png"},{"n":107,"symbol":"Bh","name":"Bohrio","period":7,"group":7,"file":"Cartas/107.-Bohrio.png"},{"n":108,"symbol":"Hs","name":"Hasio","period":7,"group":8,"file":"Cartas/108.-Hasio.png"},{"n":109,"symbol":"Mt","name":"Meitnerio","period":7,"group":9,"file":"Cartas/109.-Meitnerio.png"},{"n":110,"symbol":"Ds","name":"Darmstadtio","period":7,"group":10,"file":"Cartas/110.-Darmstadtio.png"},{"n":111,"symbol":"Rg","name":"Roentgenio","period":7,"group":11,"file":"Cartas/111.-Roentgenio.png"},{"n":112,"symbol":"Cn","name":"Copernicio","period":7,"group":12,"file":"Cartas/112.-Copernicio.png"},{"n":113,"symbol":"Nh","name":"Nihonio","period":7,"group":13,"file":"Cartas/113.-Nihonio.png"},{"n":114,"symbol":"Fl","name":"Flerovio","period":7,"group":14,"file":"Cartas/114.-Flerovio.png"},{"n":115,"symbol":"Mc","name":"Moscovio","period":7,"group":15,"file":"Cartas/115.-Moscovio.png"},{"n":116,"symbol":"Lv","name":"Livermorio","period":7,"group":16,"file":"Cartas/116.-Livermorio.png"},{"n":117,"symbol":"Ts","name":"Teneso","period":7,"group":17,"file":"Cartas/117.-Teneso.png"},{"n":118,"symbol":"Og","name":"Oganeson","period":7,"group":18,"file":"Cartas/118.-Oganeson.png"}];

/* ============ STATE ============ */
const state = {
  mode: null,          // 'all' | 'column' | 'period'
  column: null,
  period: null,
  pool: [],
  pairCount: 12,
  deck: [],
  firstCard: null,
  secondCard: null,
  lock: false,
  moves: 0,
  matchedPairs: 0,
  timerId: null,
  seconds: 0,
  started: false,
};

/* ============ ELEMENT DATA HELPERS ============ */
const COMODIN = { n: 0, symbol: '★', name: 'Comodín', period: 0, group: 0, file: 'Comodin.png' };

const COLUMN_NAMES = {
  1: 'Alcalinos',
  2: 'Alcalinotérreos',
  3: 'Escandio / Lantánidos / Actínidos',
  4: 'Titanio',
  5: 'Vanadio',
  6: 'Cromo',
  7: 'Manganeso',
  8: 'Hierro',
  9: 'Cobalto',
  10: 'Níquel',
  11: 'Cobre',
  12: 'Zinc',
  13: 'Boro',
  14: 'Carbono',
  15: 'Nitrogenoides',
  16: 'Calcógenos',
  17: 'Halógenos',
  18: 'Gases nobles',
};

function getPool() {
  let pool;
  if (state.mode === 'all') pool = ELEMENTS.slice();
  else if (state.mode === 'column') pool = ELEMENTS.filter(e => e.group === state.column);
  else if (state.mode === 'period') pool = ELEMENTS.filter(e => e.period === state.period);
  else pool = ELEMENTS.slice();

  // Si el número de elementos es impar, agregar comodín para completar par
  if (pool.length % 2 !== 0) {
    pool.push({ ...COMODIN });
  }
  return pool;
}

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sample(arr, n) {
  return shuffle(arr).slice(0, n);
}

function pad2(n) {
  return String(n).padStart(2, '0');
}

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${pad2(m)}:${pad2(s)}`;
}

/* ============ SONIDO (AUDIO LOCAL) ============ */
let currentCardAudio = null;
let currentFanfare = null;
let soundEnabled = true;

try {
  const savedSound = localStorage.getItem('memorama_sound');
  if (savedSound === 'off') soundEnabled = false;
} catch (_) {}

function updateSoundButtons() {
  document.querySelectorAll('.btn-sound-toggle').forEach(btn => {
    btn.textContent = soundEnabled ? 'Sonido: ON' : 'Sonido: OFF';
    btn.setAttribute('aria-pressed', soundEnabled ? 'true' : 'false');
    btn.title = soundEnabled ? 'Desactivar sonido' : 'Activar sonido';
  });
}

function setSoundEnabled(value) {
  soundEnabled = !!value;
  try { localStorage.setItem('memorama_sound', soundEnabled ? 'on' : 'off'); } catch (_) {}
  if (!soundEnabled) {
    if (currentCardAudio) {
      currentCardAudio.pause();
      currentCardAudio.currentTime = 0;
    }
    stopFanfare();
  }
  updateSoundButtons();
}

function toggleSound() {
  setSoundEnabled(!soundEnabled);
}

function getCardAudioSrc(key, name) {
  // comodín
  if (key === 0 || key === 'comodin' || String(name).toLowerCase() === 'comodín' || String(name).toLowerCase() === 'comodin') {
    return 'audio/comodin.mp3';
  }
  return `audio/${key}.mp3`;
}

function speakCardName(name, key) {
  if (!soundEnabled) return;
  try {
    const src = getCardAudioSrc(key, name);
    if (!src) return;

    // Detener audio anterior
    if (currentCardAudio) {
      currentCardAudio.pause();
      currentCardAudio.currentTime = 0;
    }

    const audio = new Audio(src);
    currentCardAudio = audio;
    audio.preload = 'auto';
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Si falla la reproducción (por política del navegador), no bloquear el juego
      });
    }
  } catch (_) {
    // Sin audio, no bloquear el juego
  }
}

function stopFanfare() {
  if (!currentFanfare) return;
  currentFanfare.pause();
  currentFanfare.currentTime = 0;
  currentFanfare = null;
}

// Fanfarria de victoria del memorama (audio local, respeta el botón de sonido)
function playFanfare() {
  if (!soundEnabled) return;
  try {
    stopFanfare();
    if (currentCardAudio) {
      currentCardAudio.pause();
      currentCardAudio.currentTime = 0;
    }
    const audio = new Audio('audio/fanfarria.mp3');
    currentFanfare = audio;
    audio.preload = 'auto';
    audio.volume = 0.9;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Si el navegador bloquea el audio, la victoria sigue funcionando
      });
    }
  } catch (_) {
    // Sin audio, no bloquear la victoria
  }
}

/* ============ SCREEN NAVIGATION ============ */
const screens = {
  home: document.getElementById('screen-home'),
  mode: document.getElementById('screen-mode'),
  loteria: document.getElementById('screen-loteria'),
  baraja: document.getElementById('screen-baraja'),
  tablas: document.getElementById('screen-tablas'),
  pick: document.getElementById('screen-pick'),
  pairs: document.getElementById('screen-pairs'),
  game: document.getElementById('screen-game'),
};

function showScreen(name) {
  Object.keys(screens).forEach(key => {
    screens[key].classList.toggle('active', key === name);
  });
  window.scrollTo({ top: 0, behavior: 'instant' });
}

/* ============ MODE SELECTION ============ */
document.getElementById('btn-go-mode').addEventListener('click', () => {
  showScreen('mode');
});

document.getElementById('btn-go-loteria').addEventListener('click', () => {
  showScreen('loteria');
});

document.getElementById('btn-loteria-home').addEventListener('click', () => {
  showScreen('home');
});

document.getElementById('btn-loteria-baraja').addEventListener('click', () => {
  showScreen('baraja');
  initBarajaIfNeeded();
});

document.getElementById('btn-loteria-tablas').addEventListener('click', () => {
  showScreen('tablas');
  ensureTabla();
});

document.getElementById('btn-baraja-back').addEventListener('click', () => {
  showScreen('loteria');
});

document.getElementById('btn-tablas-back').addEventListener('click', () => {
  showScreen('loteria');
});

document.querySelectorAll('.btn-mode').forEach(btn => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.mode;
    state.mode = mode;
    if (mode === 'all') {
      state.column = null;
      state.period = null;
      showPairsScreen();
    } else if (mode === 'column') {
      showColumnPicker();
    } else if (mode === 'period') {
      showPeriodPicker();
    }
  });
});

/* ============ COLUMN / PERIOD PICKERS ============ */
const pickSubtitle = document.getElementById('pick-subtitle');
const pickInstruction = document.getElementById('pick-instruction');
const pickGrid = document.getElementById('pick-grid');

function showColumnPicker() {
  pickSubtitle.textContent = 'Por columna';
  pickInstruction.textContent = 'Elige una columna (grupo) de la tabla periódica.';
  pickGrid.className = 'pick-grid';
  pickGrid.innerHTML = '';

  for (let g = 1; g <= 18; g++) {
    const baseCount = ELEMENTS.filter(e => e.group === g).length;
    const isOdd = baseCount % 2 !== 0;
    const label = isOdd ? `${baseCount} + comodín` : `${baseCount} elementos`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pick-btn';
    btn.innerHTML = `${g}<small>${label}</small>`;
    btn.title = isOdd ? `Incluye comodín (${baseCount} elementos + comodín)` : `${baseCount} elementos`;
    btn.addEventListener('click', () => {
      state.column = g;
      state.period = null;
      showPairsScreen();
    });
    pickGrid.appendChild(btn);
  }
  showScreen('pick');
}

function showPeriodPicker() {
  pickSubtitle.textContent = 'Por periódo';
  pickInstruction.textContent = 'Elige un periodo (fila) de la tabla periódica.';
  pickGrid.className = 'pick-grid periods-grid';
  pickGrid.innerHTML = '';

  for (let p = 1; p <= 7; p++) {
    const baseCount = ELEMENTS.filter(e => e.period === p).length;
    const isOdd = baseCount % 2 !== 0;
    const label = isOdd ? `${baseCount} + comodín` : `${baseCount} elementos`;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pick-btn';
    btn.innerHTML = `Periodo ${p}<small>${label}</small>`;
    btn.title = isOdd ? `Incluye comodín (${baseCount} elementos + comodín)` : `${baseCount} elementos`;
    btn.addEventListener('click', () => {
      state.period = p;
      state.column = null;
      showPairsScreen();
    });
    pickGrid.appendChild(btn);
  }
  showScreen('pick');
}

document.getElementById('btn-pick-back').addEventListener('click', () => {
  showScreen('mode');
});

/* ============ PAIRS SELECTION ============ */
const pairsGrid = document.getElementById('pairs-grid');
const pairsInstruction = document.getElementById('pairs-instruction');

function showPairsScreen() {
  const pool = getPool();
  state.pool = pool;
  const maxPairsAvailable = pool.length;
  const maxPairs = Math.min(maxPairsAvailable, 12);

  // Build options (máximo 12 pares por juego)
  let options = [];
  const candidates = [4, 6, 8, 10, 12];
  candidates.forEach(n => { if (n <= maxPairs) options.push(n); });
  // Ensure max is available if it's not in candidates
  if (maxPairs > 0 && !options.includes(maxPairs)) {
    options.push(maxPairs);
  }
  // For very small pools, offer all possible values from 2..maxPairs
  if (maxPairs <= 6) {
    options = [];
    for (let n = 2; n <= maxPairs; n++) options.push(n);
  }
  options = Array.from(new Set(options)).sort((a, b) => a - b);

  // Describe context
  let context = 'toda la tabla';
  if (state.mode === 'column') context = `la columna ${state.column}`;
  if (state.mode === 'period') context = `el periodo ${state.period}`;

  const basePool = state.mode === 'all'
    ? ELEMENTS
    : state.mode === 'column'
      ? ELEMENTS.filter(e => e.group === state.column)
      : ELEMENTS.filter(e => e.period === state.period);
  const hasComodin = basePool.length % 2 !== 0;
  const countText = hasComodin
    ? `${basePool.length} elementos + comodín`
    : `${maxPairsAvailable} elementos`;

  pairsInstruction.textContent = `Hay ${countText} en ${context}. Elige cuántos pares jugar.`;

  pairsGrid.innerHTML = '';
  options.forEach(n => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'pick-btn';
    btn.innerHTML = `${n}<small>pares</small>`;
    btn.addEventListener('click', () => {
      startGame(n);
    });
    pairsGrid.appendChild(btn);
  });

  if (options.length === 0) {
    pairsGrid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#666;">No hay suficientes elementos para jugar.</p>';
  }

  showScreen('pairs');
}

document.getElementById('btn-pairs-back').addEventListener('click', () => {
  if (state.mode === 'column') showColumnPicker();
  else if (state.mode === 'period') showPeriodPicker();
  else showScreen('mode');
});

/* ============ GAME ============ */
const boardEl = document.getElementById('game-board');
const movesEl = document.getElementById('stat-moves');
const pairsEl = document.getElementById('stat-pairs');
const timeEl = document.getElementById('stat-time');
const hintEl = document.getElementById('game-hint');

function startGame(pairCount) {
  state.pairCount = pairCount;
  resetRound();
  showScreen('game');
}

function resetRound() {
  stopTimer();
  state.firstCard = null;
  state.secondCard = null;
  state.lock = false;
  state.moves = 0;
  state.matchedPairs = 0;
  state.seconds = 0;
  state.started = false;

  const pool = getPool();
  const chosen = sample(pool, state.pairCount);
  // Build deck: two cards per element
  let deck = [];
  chosen.forEach(el => {
    deck.push({ key: el.n, name: el.name, symbol: el.symbol, file: el.file });
    deck.push({ key: el.n, name: el.name, symbol: el.symbol, file: el.file });
  });
  state.deck = shuffle(deck);

  renderBoard();
  updateHUD();
  setHint(`Encuentra los ${state.pairCount} pares.`);
}

function preloadImages(urls) {
  const unique = [...new Set(urls)];
  unique.forEach(url => {
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    // decode when possible to avoid jank on first flip
    if (img.decode) {
      img.decode().catch(() => {});
    }
  });
}

function renderBoard() {
  boardEl.innerHTML = '';
  // Adjust columns for small decks
  const total = state.deck.length;
  let cols = 4;
  if (total <= 8) cols = 4;
  else if (total <= 12) cols = 4;
  else cols = 4;
  boardEl.style.gridTemplateColumns = `repeat(${cols}, minmax(0, 1fr))`;

  // Preload front images for this round to avoid lag on first flip
  preloadImages(['Carta_volteada.png', ...state.deck.map(c => c.file)]);

  state.deck.forEach((card, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'card';
    btn.dataset.index = String(index);
    btn.dataset.key = String(card.key);
    btn.setAttribute('aria-label', 'Carta boca abajo');
    btn.setAttribute('aria-pressed', 'false');

    btn.innerHTML = `
      <div class="card-inner">
        <div class="card-face card-back">
          <img src="Carta_volteada.png" alt="Reverso de carta" decoding="async" draggable="false">
        </div>
        <div class="card-face card-front">
          <img src="${card.file}" alt="${escapeHtml(card.name)} (${escapeHtml(card.symbol)})" decoding="async" fetchpriority="low" draggable="false">
        </div>
      </div>
    `;

    btn.addEventListener('click', () => onCardClick(btn, index));
    boardEl.appendChild(btn);
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function onCardClick(btn, index) {
  if (state.lock) return;
  if (btn.classList.contains('flipped') || btn.classList.contains('matched')) return;
  if (state.secondCard) return;

  if (!state.started) {
    startTimer();
    state.started = true;
  }

  flipCard(btn);
  speakCardName(state.deck[index].name, state.deck[index].key);

  if (!state.firstCard) {
    state.firstCard = { btn, index };
    return;
  }

  state.secondCard = { btn, index };
  state.moves += 1;
  updateHUD();
  checkMatch();
}

function flipCard(btn) {
  btn.classList.add('flipped');
  btn.setAttribute('aria-pressed', 'true');
  btn.setAttribute('aria-label', 'Carta volteada');
}

function unflipCard(btn) {
  btn.classList.remove('flipped');
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('aria-label', 'Carta boca abajo');
}

function checkMatch() {
  const a = state.firstCard;
  const b = state.secondCard;
  const cardA = state.deck[a.index];
  const cardB = state.deck[b.index];

  if (cardA.key === cardB.key) {
    // Match
    a.btn.classList.add('matched');
    b.btn.classList.add('matched');
    a.btn.disabled = true;
    b.btn.disabled = true;
    a.btn.setAttribute('aria-label', `Par encontrado: ${cardA.name}`);
    b.btn.setAttribute('aria-label', `Par encontrado: ${cardB.name}`);
    state.matchedPairs += 1;
    state.firstCard = null;
    state.secondCard = null;
    updateHUD();
    setHint(`¡Par encontrado! ${cardA.name} (${cardA.symbol}).`);

    if (state.matchedPairs === state.pairCount) {
      onWin();
    }
  } else {
    // No match
    state.lock = true;
    setHint('No coinciden. Intenta de nuevo.');
    setTimeout(() => {
      unflipCard(a.btn);
      unflipCard(b.btn);
      state.firstCard = null;
      state.secondCard = null;
      state.lock = false;
    }, 900);
  }
}

function updateHUD() {
  movesEl.textContent = String(state.moves);
  pairsEl.textContent = `${state.matchedPairs}/${state.pairCount}`;
  timeEl.textContent = formatTime(state.seconds);
}

function setHint(msg) {
  hintEl.textContent = msg;
}

/* ============ TIMER ============ */
function startTimer() {
  stopTimer();
  state.timerId = setInterval(() => {
    state.seconds += 1;
    timeEl.textContent = formatTime(state.seconds);
  }, 1000);
}

function stopTimer() {
  if (state.timerId) {
    clearInterval(state.timerId);
    state.timerId = null;
  }
}

/* ============ WIN ============ */
const winModal = document.getElementById('win-modal');
const winSummary = document.getElementById('win-summary');
const winMoves = document.getElementById('win-moves');
const winTime = document.getElementById('win-time');

function onWin() {
  stopTimer();
  setHint('¡Completaste el memorama!');
  winMoves.textContent = String(state.moves);
  winTime.textContent = formatTime(state.seconds);
  const poolName = describePoolDe();
  winSummary.textContent = `Encontraste ${state.pairCount} pares ${poolName} en ${formatTime(state.seconds)} con ${state.moves} movimientos.`;
  // small delay so last card flip is visible
  setTimeout(() => {
    winModal.classList.add('show');
    winModal.setAttribute('aria-hidden', 'false');
    playFanfare();
  }, 450);
}

function describePool() {
  if (state.mode === 'column') return `la columna ${state.column}`;
  if (state.mode === 'period') return `el periodo ${state.period}`;
  return 'la tabla periódica';
}

function describePoolDe() {
  if (state.mode === 'column') return `de la columna ${state.column}`;
  if (state.mode === 'period') return `del periodo ${state.period}`;
  return 'de la tabla periódica';
}

function closeWinModal() {
  winModal.classList.remove('show');
  winModal.setAttribute('aria-hidden', 'true');
  stopFanfare();
}

document.getElementById('btn-play-again').addEventListener('click', () => {
  closeWinModal();
  resetRound();
});

document.getElementById('btn-win-menu').addEventListener('click', () => {
  closeWinModal();
  stopTimer();
  showScreen('home');
});

// Close modal on backdrop click
winModal.addEventListener('click', (e) => {
  if (e.target === winModal) {
    // don't close accidentally; keep it explicit
  }
});

/* ============ CONTROLS ============ */
document.getElementById('btn-restart').addEventListener('click', () => {
  closeWinModal();
  resetRound();
});

document.getElementById('btn-menu').addEventListener('click', () => {
  stopTimer();
  closeWinModal();
  showScreen('mode');
});

document.getElementById('btn-home').addEventListener('click', () => {
  stopTimer();
  closeWinModal();
  showScreen('home');
});

document.getElementById('btn-mode-home').addEventListener('click', () => {
  showScreen('home');
});

/* ============ KEYBOARD SUPPORT ============ */
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    if (winModal.classList.contains('show')) {
      closeWinModal();
    }
  }
});

/* ============ PREVENT DOUBLE-TAP ZOOM ON BUTTONS (mobile nicety) ============ */
let lastTouchEnd = 0;
document.addEventListener('touchend', (e) => {
  const now = Date.now();
  if (now - lastTouchEnd <= 300 && e.target.closest('button')) {
    e.preventDefault();
  }
  lastTouchEnd = now;
}, { passive: false });

/* ============ INIT ============ */
function init() {
  // Ensure stats show default
  updateHUD();
  // Start at home
  showScreen('home');
}

// Wait for fonts/images lightly; not required
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

/* ============ LOTERÍA: BARAJA ============ */
const barajaState = {
  deck: [],
  index: 0,
  drawn: [],
  historyVisible: true,
};

const barajaImg = document.getElementById('baraja-card-img');
const barajaName = document.getElementById('baraja-card-name');
const barajaStatus = document.getElementById('baraja-status');
const barajaHistory = document.getElementById('baraja-history');
const barajaHistoryGrid = document.getElementById('baraja-history-grid');
const barajaHistoryCount = document.getElementById('baraja-history-count');

function buildBarajaDeck() {
  // Usar todos los elementos sin comodín
  barajaState.deck = shuffle(ELEMENTS.slice());
  barajaState.index = 0;
  barajaState.drawn = [];
}

function initBarajaIfNeeded() {
  if (!barajaState.deck.length) {
    buildBarajaDeck();
    renderBaraja();
  }
}

function resetBaraja() {
  buildBarajaDeck();
  renderBaraja();
}

function renderBaraja() {
  const total = barajaState.deck.length;
  const drawnCount = barajaState.drawn.length;
  const nextBtn = document.getElementById('btn-baraja-next');

  if (drawnCount === 0) {
    barajaImg.src = 'Carta_volteada.png';
    barajaImg.alt = 'Carta volteada';
    barajaName.textContent = 'Carta volteada';
    barajaStatus.textContent = 'Presiona “Siguiente carta” para comenzar.';
    nextBtn.textContent = 'Siguiente carta';
    nextBtn.disabled = false;
  } else {
    const current = barajaState.drawn[drawnCount - 1];
    barajaImg.src = current.file;
    barajaImg.alt = `${current.name} (${current.symbol})`;
    barajaName.textContent = `${current.n}. ${current.name} (${current.symbol})`;
    if (drawnCount >= total) {
      barajaStatus.textContent = `Ya salieron todas las cartas (${drawnCount}/${total}).`;
      nextBtn.textContent = 'Baraja completa';
      nextBtn.disabled = true;
    } else {
      barajaStatus.textContent = `Carta ${drawnCount} de ${total}.`;
      nextBtn.textContent = 'Siguiente carta';
      nextBtn.disabled = false;
    }
  }

  barajaHistoryCount.textContent = `${drawnCount}/${total}`;
  renderBarajaHistory();
}

function renderBarajaHistory() {
  barajaHistoryGrid.innerHTML = '';
  if (barajaState.drawn.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'baraja-history-empty';
    empty.textContent = 'Aún no ha salido ninguna carta.';
    barajaHistoryGrid.appendChild(empty);
    return;
  }

  // Mostrar en orden de salida (más reciente primero)
  const items = barajaState.drawn.slice().reverse();
  items.forEach(card => {
    const div = document.createElement('div');
    div.className = 'baraja-history-item';
    div.title = `${card.n}. ${card.name}`;
    const img = document.createElement('img');
    img.src = card.file;
    img.alt = card.name;
    img.loading = 'lazy';
    img.decoding = 'async';
    div.appendChild(img);
    barajaHistoryGrid.appendChild(div);
  });
}

function drawNextBaraja() {
  const total = barajaState.deck.length;
  if (barajaState.index >= total) {
    barajaStatus.textContent = `Ya salieron todas las cartas (${total}/${total}).`;
    return;
  }
  const card = barajaState.deck[barajaState.index];
  barajaState.index += 1;
  barajaState.drawn.push(card);
  renderBaraja();
  speakCardName(card.name, card.n);
}

document.getElementById('btn-baraja-next').addEventListener('click', drawNextBaraja);
document.getElementById('btn-baraja-reset').addEventListener('click', resetBaraja);
document.getElementById('btn-baraja-history').addEventListener('click', () => {
  barajaState.historyVisible = !barajaState.historyVisible;
  barajaHistory.style.display = barajaState.historyVisible ? '' : 'none';
  document.getElementById('btn-baraja-history').textContent = barajaState.historyVisible ? 'Ocultar salidas' : 'Ver salidas';
});

/* ============ LOTERÍA: TABLAS ============ */
const tablaState = {
  cards: [],
};

const tablaGrid = document.getElementById('tabla-grid');

function generateTabla() {
  tablaState.cards = sample(ELEMENTS, 20);
  renderTabla();
}

function ensureTabla() {
  if (!tablaState.cards.length) generateTabla();
}

function renderTabla() {
  tablaGrid.innerHTML = '';
  tablaState.cards.forEach(card => {
    const cell = document.createElement('div');
    cell.className = 'tabla-cell';
    const img = document.createElement('img');
    img.src = card.file;
    img.alt = `${card.name} (${card.symbol})`;
    img.loading = 'lazy';
    img.decoding = 'async';
    cell.appendChild(img);
    tablaGrid.appendChild(cell);
  });
}

document.getElementById('btn-tabla-new').addEventListener('click', generateTabla);

/* ============ EXPORT TABLA (PNG / PDF) ============ */
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('No se pudo cargar: ' + src));
    img.src = src;
  });
}

async function drawTablaToCanvas() {
  // Tamaño carta (Letter) a 150 DPI
  const W = 1275;
  const H = 1650;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // Fondo
  ctx.fillStyle = '#fbfaf7';
  ctx.fillRect(0, 0, W, H);

  // Título
  ctx.fillStyle = '#1f2a33';
  ctx.textAlign = 'center';
  ctx.font = 'bold 46px Nunito, Arial, sans-serif';
  ctx.fillText('Tabla Periódica Animada', W / 2, 90);
  ctx.fillStyle = '#2f6fb2';
  ctx.font = 'bold 34px Nunito, Arial, sans-serif';
  ctx.fillText('Lotería', W / 2, 135);

  // Grid 4x5
  const cols = 4;
  const rows = 5;
  const marginX = 70;
  const top = 180;
  const gap = 18;
  const gridW = W - marginX * 2;
  const cellW = Math.floor((gridW - gap * (cols - 1)) / cols);
  const cellH = Math.floor(cellW * (1280 / 850)); // proporción real
  const gridH = rows * cellH + (rows - 1) * gap;

  // If grid too tall, scale down
  let scale = 1;
  const maxH = H - top - 120;
  if (gridH > maxH) scale = maxH / gridH;
  const cw = Math.floor(cellW * scale);
  const ch = Math.floor(cellH * scale);
  const actualGridW = cols * cw + (cols - 1) * gap;
  const startX = Math.floor((W - actualGridW) / 2);

  // Load images
  const cards = tablaState.cards.slice(0, 20);
  const images = await Promise.all(cards.map(c => loadImage(c.file)));

  images.forEach((img, i) => {
    const col = i % cols;
    const row = Math.floor(i / cols);
    const x = startX + col * (cw + gap);
    const y = top + row * (ch + gap);

    // card background / border
    ctx.save();
    roundedRect(ctx, x, y, cw, ch, 14);
    ctx.clip();
    ctx.fillStyle = '#f2f2f2';
    ctx.fillRect(x, y, cw, ch);
    // draw image cover
    drawImageCover(ctx, img, x, y, cw, ch);
    ctx.restore();

    // border
    ctx.save();
    roundedRect(ctx, x, y, cw, ch, 14);
    ctx.strokeStyle = '#d7dce2';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();
  });

  // Footer
  ctx.fillStyle = '#5a6570';
  ctx.font = '600 20px Nunito, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Creado por Francisco Acosta · @COPYLEFT', W / 2, H - 45);

  return canvas;
}

function roundedRect(ctx, x, y, w, h, r) {
  const rr = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + rr, y);
  ctx.arcTo(x + w, y, x + w, y + h, rr);
  ctx.arcTo(x + w, y + h, x, y + h, rr);
  ctx.arcTo(x, y + h, x, y, rr);
  ctx.arcTo(x, y, x + w, y, rr);
  ctx.closePath();
}

function drawImageCover(ctx, img, x, y, w, h) {
  const ir = img.width / img.height;
  const r = w / h;
  let sw, sh, sx, sy;
  if (ir > r) {
    sh = img.height;
    sw = sh * r;
    sx = (img.width - sw) / 2;
    sy = 0;
  } else {
    sw = img.width;
    sh = sw / r;
    sx = 0;
    sy = (img.height - sh) / 2;
  }
  ctx.drawImage(img, sx, sy, sw, sh, x, y, w, h);
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

async function exportTablaPNG() {
  const btn = document.getElementById('btn-tabla-png');
  const old = btn.textContent;
  btn.textContent = 'Generando...';
  btn.disabled = true;
  try {
    const canvas = await drawTablaToCanvas();
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    downloadBlob(blob, 'loteria-tabla-periodica.png');
  } catch (e) {
    alert('No se pudo exportar la imagen: ' + (e.message || e));
  } finally {
    btn.textContent = old;
    btn.disabled = false;
  }
}

/* Minimal PDF builder (single page, one JPEG image) */
function buildSimplePDF(jpegBytes, imgWidthPx, imgHeightPx, pageWidthPt, pageHeightPt) {
  const encoder = new TextEncoder();
  const parts = [];
  const offsets = [];
  let offset = 0;

  function add(str) {
    const bytes = encoder.encode(str);
    parts.push(bytes);
    offset += bytes.length;
  }
  function addBytes(bytes) {
    parts.push(bytes);
    offset += bytes.length;
  }
  function markObj(id) {
    offsets[id] = offset;
  }

  const imgId = 4;
  const content = `q\n${pageWidthPt.toFixed(2)} 0 0 ${pageHeightPt.toFixed(2)} 0 0 cm\n/Im1 Do\nQ\n`;
  const contentBytes = encoder.encode(content);

  add('%PDF-1.4\n%\xFF\xFF\xFF\xFF\n');

  markObj(1);
  add('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  markObj(2);
  add('2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  markObj(3);
  add(`3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidthPt} ${pageHeightPt}] /Resources << /XObject << /Im1 ${imgId} 0 R >> >> /Contents 5 0 R >>\nendobj\n`);

  markObj(imgId);
  add(`${imgId} 0 obj\n<< /Type /XObject /Subtype /Image /Width ${imgWidthPx} /Height ${imgHeightPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`);
  addBytes(jpegBytes);
  add('\nendstream\nendobj\n');

  markObj(5);
  add(`5 0 obj\n<< /Length ${contentBytes.length} >>\nstream\n`);
  addBytes(contentBytes);
  add('\nendstream\nendobj\n');

  const xrefOffset = offset;
  let xref = 'xref\n0 6\n';
  xref += '0000000000 65535 f \n';
  for (let i = 1; i <= 5; i++) {
    xref += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  add(xref);
  add(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`);

  // concat
  const total = parts.reduce((s, p) => s + p.length, 0);
  const out = new Uint8Array(total);
  let pos = 0;
  for (const p of parts) { out.set(p, pos); pos += p.length; }
  return out;
}

async function exportTablaPDF() {
  const btn = document.getElementById('btn-tabla-pdf');
  const old = btn.textContent;
  btn.textContent = 'Generando...';
  btn.disabled = true;
  try {
    const canvas = await drawTablaToCanvas();
    // JPEG for smaller PDF
    const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.92);
    const base64 = jpegDataUrl.split(',')[1];
    const binary = atob(base64);
    const jpegBytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) jpegBytes[i] = binary.charCodeAt(i);

    // Letter size in points
    const pageW = 612;
    const pageH = 792;
    const pdfBytes = buildSimplePDF(jpegBytes, canvas.width, canvas.height, pageW, pageH);
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    downloadBlob(blob, 'loteria-tabla-periodica.pdf');
  } catch (e) {
    alert('No se pudo exportar el PDF: ' + (e.message || e));
  } finally {
    btn.textContent = old;
    btn.disabled = false;
  }
}

document.getElementById('btn-tabla-png').addEventListener('click', exportTablaPNG);
document.getElementById('btn-tabla-pdf').addEventListener('click', exportTablaPDF);

/* ============ AVISO DE PRIVACIDAD ============ */
const privacyModal = document.getElementById('privacy-modal');

function openPrivacyModal() {
  privacyModal.classList.add('show');
  privacyModal.setAttribute('aria-hidden', 'false');
}

function closePrivacyModal() {
  privacyModal.classList.remove('show');
  privacyModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.btn-privacy-open').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    openPrivacyModal();
  });
});

document.getElementById('btn-privacy-close').addEventListener('click', closePrivacyModal);

privacyModal.addEventListener('click', (e) => {
  if (e.target === privacyModal) closePrivacyModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && privacyModal.classList.contains('show')) {
    closePrivacyModal();
  }
});

/* ============ SONIDO: BOTÓN ============ */
document.querySelectorAll('.btn-sound-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    toggleSound();
  });
});
updateSoundButtons();
