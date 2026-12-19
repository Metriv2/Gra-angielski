/* ============================================================================
   PLIK: js/11-christmas-game.js (CZĘŚĆ 1/2)
   LEKCJA I MINI-GRA: "🎄 ŚWIĘTA I CHOINKA" + GALERIA POMALOWANEGO PIERNIKA
   ============================================================================ */

(function ensureChristmasGameStyles() {
  if (document.getElementById("christmasGameStyles")) return;
  const style = document.createElement("style");
  style.id = "christmasGameStyles";
  style.textContent = `
    @keyframes xmasTwinkle {
      0%, 100% { opacity: 1; transform: scale(1); }
      50%      { opacity: 0.35; transform: scale(0.82); }
    }
    @keyframes xmasPop {
      0%   { transform: scale(0.3); opacity: 0; }
      70%  { transform: scale(1.14); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    @keyframes xmasSleighFly {
      0%   { transform: translateX(-115%) translateY(14px) rotate(-3deg); opacity: 0; }
      15%  { opacity: 1; }
      50%  { transform: translateX(0%) translateY(-10px) rotate(1deg); opacity: 1; }
      85%  { opacity: 1; }
      100% { transform: translateX(115%) translateY(-22px) rotate(4deg); opacity: 0; }
    }
    .xmas-light-1 { animation: xmasTwinkle 1.1s ease-in-out infinite; }
    .xmas-light-2 { animation: xmasTwinkle 1.1s ease-in-out 0.36s infinite; }
    .xmas-light-3 { animation: xmasTwinkle 1.1s ease-in-out 0.72s infinite; }
    .xmas-pop     { animation: xmasPop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
    .xmas-sleigh  { animation: xmasSleighFly 5.4s ease-in-out infinite; }
  `;
  document.head.appendChild(style);
})();

function getCustomChristmasSvg(type, size = "1em") {
  if (type === "bauble") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Bauble">
      <rect x="27" y="6" width="10" height="7" rx="2" fill="#eab308" stroke="#a16207" stroke-width="2"/>
      <circle cx="32" cy="13" r="3" fill="none" stroke="#eab308" stroke-width="2"/>
      <circle cx="32" cy="36" r="22" fill="#ef4444" stroke="#991b1b" stroke-width="2.5"/>
      <path d="M12 32 Q32 42 52 32" stroke="#facc15" stroke-width="3.5" fill="none"/>
      <path d="M14 43 Q32 51 50 43" stroke="#ffffff" stroke-width="2.5" stroke-dasharray="4 3" fill="none"/>
      <ellipse cx="24" cy="26" rx="4" ry="6" transform="rotate(-25 24 26)" fill="rgba(255,255,255,0.45)"/>
    </svg>`;
  }
  if (type === "candy_cane") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Candy cane">
      <path d="M24 22 C24 10 42 10 42 22 L42 54 C42 58 34 58 34 54 L34 22 C34 18 32 18 32 22 C32 26 24 26 24 22 Z" fill="#ffffff" stroke="#dc2626" stroke-width="2.5"/>
      <line x1="34" y1="28" x2="42" y2="24" stroke="#ef4444" stroke-width="4.5"/>
      <line x1="34" y1="38" x2="42" y2="34" stroke="#ef4444" stroke-width="4.5"/>
      <line x1="34" y1="48" x2="42" y2="44" stroke="#ef4444" stroke-width="4.5"/>
      <line x1="25" y1="16" x2="32" y2="20" stroke="#ef4444" stroke-width="4"/>
    </svg>`;
  }
  if (type === "stocking") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Stocking">
      <path d="M24 12 L44 12 L44 38 C44 48 36 56 22 56 C14 56 10 50 12 43 C14 37 20 35 24 35 Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5" stroke-linejoin="round"/>
      <rect x="21" y="8" width="26" height="10" rx="4" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="17" cy="48" r="4.5" fill="#fca5a5"/>
    </svg>`;
  }
  if (type === "gingerbread") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Gingerbread">
      <circle cx="32" cy="16" r="10" fill="#b45309" stroke="#78350f" stroke-width="2.2"/>
      <path d="M12 29 L52 29 C55 29 55 36 52 36 L41 36 L45 55 C46 58 39 59 38 56 L32 44 L26 56 C25 59 18 58 19 55 L23 36 L12 36 C9 36 9 29 12 29 Z" fill="#b45309" stroke="#78350f" stroke-width="2.2" stroke-linejoin="round"/>
      <circle cx="28.5" cy="14" r="1.6" fill="#ffffff"/><circle cx="35.5" cy="14" r="1.6" fill="#ffffff"/>
      <path d="M28 19 Q32 22 36 19" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round" fill="none"/>
      <circle cx="32" cy="33" r="2.2" fill="#ef4444"/><circle cx="32" cy="40" r="2.2" fill="#22c55e"/>
    </svg>`;
  }
  return "";
}

const CHRISTMAS_LESSON_DEF = {
  id: "christmas_santa",
  title: "🎄 Święta i Choinka (Christmas)",
  subtitle: "Ubierz choinkę, upiecz i pomaluj piernika palcem oraz ugość Mikołaja!",
  icon: "🎄🎅",
  color: "from-red-500 to-emerald-600",
  borderColor: "border-red-400",
  type: "vocab",
  testOnly: true,
  items: [
    { en: "Christmas",      pl: "Święta Bożego Narodzenia", phonetic: "krismys",      icon: "🎄✨",                                         age: [4, 6] },
    { en: "Christmas tree", pl: "Choinka",                  phonetic: "krismys tri",  icon: "🎄",                                           age: [4, 6] },
    { en: "Gingerbread",    pl: "Piernik",                  phonetic: "dżindżerbred", icon: getCustomChristmasSvg("gingerbread", "1em"),  age: [4, 6] },
    { en: "Present",        pl: "Prezent",                  phonetic: "prezynt",      icon: "🎁",                                           age: [4, 6] },
    { en: "Star",           pl: "Gwiazda",                  phonetic: "star",         icon: "⭐",                                           age: [4, 6] },
    { en: "Santa",          pl: "Mikołaj",                  phonetic: "santa",        icon: "🎅",                                           age: [4, 6] },
    { en: "Reindeer",       pl: "Renifer",                  phonetic: "rejndir",      icon: "🦌",                                           age: [4, 6] },
    { en: "Bell",           pl: "Dzwonek",                  phonetic: "bel",          icon: "🔔",                                           age: [6] },
    { en: "Stocking",       pl: "Skarpeta na prezenty",     phonetic: "stoking",      icon: getCustomChristmasSvg("stocking", "1em"),     age: [6] },
    { en: "Candy cane",     pl: "Laska cukrowa",            phonetic: "kandi kejn",   icon: getCustomChristmasSvg("candy_cane", "1em"),   age: [6] },
    { en: "Bauble",         pl: "Bombka",                   phonetic: "bobl",         icon: getCustomChristmasSvg("bauble", "1em"),       age: [6] }
  ]
};

(function registerChristmasLessonIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === CHRISTMAS_LESSON_DEF.id)) return;
    const snowmanIdx = arr.findIndex(l => l && l.id === "snowman_winter");
    const copy = JSON.parse(JSON.stringify(CHRISTMAS_LESSON_DEF));
    if (snowmanIdx >= 0) arr.splice(snowmanIdx + 1, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

const _origNormalizeIconV1609 = typeof normalizeCustomIconForWord === "function" ? normalizeCustomIconForWord : null;
if (_origNormalizeIconV1609) {
  normalizeCustomIconForWord = function(item, inlineEm = false) {
    const res = _origNormalizeIconV1609(item, inlineEm);
    if (!res || !res.en) return res;
    const k = String(res.en).trim().toLowerCase();
    if (k === "bauble") res.icon = getCustomChristmasSvg("bauble", "1em");
    else if (k === "candy cane") res.icon = getCustomChristmasSvg("candy_cane", "1em");
    else if (k === "stocking") res.icon = getCustomChristmasSvg("stocking", "1em");
    else if (k === "gingerbread") res.icon = getCustomChristmasSvg("gingerbread", "1em");
    return res;
  };
}

// ------------------------------------------------------------------------
// LIMIT DZIENNY SKRZYNI ZA CHOINKĘ (1 RAZ DZIENNIE NA PROFIL)
// ------------------------------------------------------------------------
function getChristmasTodayKey() {
  if (typeof getLocalTodayDateStr === "function") return getLocalTodayDateStr();
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function hasEarnedChristmasChestToday(profKey) {
  if (!profKey) return false;
  const today = getChristmasTodayKey();
  try {
    if (localStorage.getItem(`akademia_xmas_chest_${profKey}`) === today) return true;
  } catch (e) {}
  if (state.stats && state.stats[profKey]) {
    const p = state.stats[profKey];
    if (p.lastXmasChestDate === today) return true;
    if (p.equipped && p.equipped.lastXmasChestDate === today) return true;
  }
  return false;
}

function writeChristmasChestEarnedDate(playerObj, profKey) {
  const today = getChristmasTodayKey();
  if (playerObj) {
    playerObj.lastXmasChestDate = today;
    if (!playerObj.equipped || typeof playerObj.equipped !== "object") playerObj.equipped = {};
    playerObj.equipped.lastXmasChestDate = today;
  }
  try {
    localStorage.setItem(`akademia_xmas_chest_${profKey}`, today);
  } catch (e) {}
}

// ------------------------------------------------------------------------
// GALERIA OSTATNIEGO POMALOWANEGO PIERNIKA (OSOBNO NA PROFIL W LOCALSTORAGE)
// ------------------------------------------------------------------------
function saveLastXmasCookieForProfile(profKey, dataUrl, shapeId) {
  if (!profKey || !dataUrl) return;
  try {
    const payload = {
      dataUrl,
      shapeId: shapeId || "gingerbread_man",
      savedAt: new Date().toLocaleDateString("pl-PL")
    };
    localStorage.setItem(`akademia_xmas_last_cookie_${profKey}`, JSON.stringify(payload));
  } catch (e) {}
}

function getLastXmasCookieForProfile(profKey) {
  if (!profKey) return null;
  try {
    const raw = localStorage.getItem(`akademia_xmas_last_cookie_${profKey}`);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return (parsed && parsed.dataUrl) ? parsed : null;
  } catch (e) {
    return null;
  }
}

function openSavedXmasCookieModal() {
  const profKey = getActiveProfileKey();
  const saved = getLastXmasCookieForProfile(profKey);
  if (!saved) return;
  const playerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
  const shapeObj = XMAS_COOKIE_SHAPES.find(s => s.id === saved.shapeId);
  const shapeName = shapeObj ? `${shapeObj.pl} (${shapeObj.en})` : "Piernik (Gingerbread)";

  let m = document.getElementById("savedXmasCookieModal");
  if (!m) {
    m = document.createElement("div");
    m.id = "savedXmasCookieModal";
    document.body.appendChild(m);
  }
  m.className = "fixed inset-0 z-[80] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4";
  m.innerHTML = `
    <div class="bg-white rounded-3xl max-w-sm w-full p-5 border-4 border-amber-400 shadow-2xl text-center relative">
      <button onclick="closeSavedXmasCookieModal()" class="absolute top-3 right-3 text-xl bg-slate-100 hover:bg-slate-200 w-9 h-9 rounded-full font-bold text-slate-600">✖</button>
      <div class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-950 font-extrabold text-xs mb-2">
        🍪 Galeria Piernika • ${playerName}
      </div>
      <h3 class="text-xl font-extrabold text-slate-900 mb-1">${shapeName}</h3>
      <p class="text-xs font-bold text-slate-500 mb-3">Namalowany: ${saved.savedAt || "ostatnio"}</p>
      <div class="mx-auto w-60 h-60 rounded-3xl border-4 border-amber-300 bg-gradient-to-b from-sky-50 to-amber-50 flex items-center justify-center p-2 shadow-inner mb-4">
        <img src="${saved.dataUrl}" class="w-full h-full object-contain drop-shadow-md" alt="Saved Gingerbread" />
      </div>
      <button onclick="closeSavedXmasCookieModal()" class="kid-card w-full py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-sm shadow">
        Śliczny pierniczek! Zamknij
      </button>
    </div>
  `;
  playEffect("beep");
}

function closeSavedXmasCookieModal() {
  const m = document.getElementById("savedXmasCookieModal");
  if (m) m.remove();
}

// ------------------------------------------------------------------------
// KONFIGURACJA OZDÓB CHOINKOWYCH (4 OZDÓBKI DOWOLNIE NA GAŁĄZKACH + GWIAZDA + PREZENT)
// ------------------------------------------------------------------------
const XMAS_BRANCH_SLOTS = [
  { id: "b1", top: 39, left: 41, w: 22, h: 14, svgX: 94,  svgY: 118 },
  { id: "b2", top: 39, left: 59, w: 22, h: 14, svgX: 146, svgY: 118 },
  { id: "b3", top: 59, left: 36, w: 24, h: 15, svgX: 80,  svgY: 176 },
  { id: "b4", top: 59, left: 64, w: 24, h: 15, svgX: 158, svgY: 176 }
];

const XMAS_TREE_ORNAMENTS = [
  {
    id: "bauble",
    en: "Bauble",
    pl: "Bombka",
    plAcc: "bombkę",
    anyBranch: true,
    zoneLabelPl: "dowolną gałązkę choinki",
    promptEn: "Put a bauble on the Christmas tree!",
    icon: getCustomChristmasSvg("bauble", 48)
  },
  {
    id: "bell",
    en: "Bell",
    pl: "Dzwonek",
    plAcc: "dzwonek",
    anyBranch: true,
    zoneLabelPl: "dowolną gałązkę choinki",
    promptEn: "Put a bell on the Christmas tree!",
    icon: "🔔"
  },
  {
    id: "candy_cane",
    en: "Candy cane",
    pl: "Laska cukrowa",
    plAcc: "laskę cukrową",
    anyBranch: true,
    zoneLabelPl: "dowolną gałązkę choinki",
    promptEn: "Put a candy cane on the Christmas tree!",
    icon: getCustomChristmasSvg("candy_cane", 48)
  },
  {
    id: "stocking",
    en: "Stocking",
    pl: "Skarpeta",
    plAcc: "skarpetę",
    anyBranch: true,
    zoneLabelPl: "dowolną gałązkę choinki",
    promptEn: "Put a stocking on the Christmas tree!",
    icon: getCustomChristmasSvg("stocking", 48)
  },
  {
    id: "star",
    en: "Star",
    pl: "Gwiazda",
    plAcc: "gwiazdę",
    anyBranch: false,
    zoneLabelPl: "sam czubek choinki",
    promptEn: "Put a star on top of the Christmas tree!",
    icon: "⭐",
    zone: { top: 6, left: 50, w: 30, h: 17 }
  },
  {
    id: "present",
    en: "Present",
    pl: "Prezent",
    plAcc: "prezent",
    anyBranch: false,
    zoneLabelPl: "miejsce pod choinką",
    promptEn: "Put a present under the Christmas tree!",
    icon: "🎁",
    zone: { top: 79, left: 32, w: 32, h: 17 }
  }
];

const XMAS_COOKIE_SHAPES = [
  { id: "gingerbread_man", en: "Gingerbread",    pl: "Piernikowy ludzik", icon: getCustomChristmasSvg("gingerbread", 54) },
  { id: "star",            en: "Star",           pl: "Gwiazdka",          icon: "⭐" },
  { id: "tree",            en: "Christmas tree", pl: "Choinka",           icon: "🎄" },
  { id: "bell",            en: "Bell",           pl: "Dzwoneczek",        icon: "🔔" }
];

const XMAS_ICING_PENS = [
  { id: "red",    en: "Red",    pl: "Czerwony", color: "#ef4444" },
  { id: "green",  en: "Green",  pl: "Zielony",  color: "#22c55e" },
  { id: "yellow", en: "Yellow", pl: "Żółty",    color: "#facc15" },
  { id: "white",  en: "White",  pl: "Biały",    color: "#ffffff" },
  { id: "blue",   en: "Blue",   pl: "Niebieski",color: "#38bdf8" },
  { id: "pink",   en: "Pink",   pl: "Różowy",   color: "#f472b6" }
];

function cleanupXmasCookieCanvasListeners() {
  if (window._xmasCookieEndDrawFn) {
    window.removeEventListener("mouseup", window._xmasCookieEndDrawFn);
    window._xmasCookieEndDrawFn = null;
  }
}

function hideXmasNightOverlay() {
  const ov = document.getElementById("xmasNightOverlay");
  if (ov) {
    ov.classList.add("opacity-0", "pointer-events-none");
    setTimeout(() => {
      const el = document.getElementById("xmasNightOverlay");
      if (el && el.classList.contains("opacity-0")) el.remove();
    }, 650);
  }
}

function stopXmasSpeechRec() {
  clearTimeout(window._xmasMicSafetyTimer);
  window._xmasMicSafetyTimer = null;
  window._xmasMicListening = false;
  if (window._xmasSpeechRec) {
    try { window._xmasSpeechRec.onresult = null; window._xmasSpeechRec.onend = null; window._xmasSpeechRec.onerror = null; } catch (e) {}
    try { window._xmasSpeechRec.abort(); } catch (e) {}
    window._xmasSpeechRec = null;
  }
}

function clearXmasTimers() {
  clearTimeout(window._xmasStepGuardTimer);
  clearTimeout(window._xmasSpeechDelayTimer);
  clearTimeout(window._xmasChestTimer);
  window._xmasStepGuardTimer = null;
  window._xmasSpeechDelayTimer = null;
  window._xmasChestTimer = null;
  cleanupXmasCookieCanvasListeners();
  hideXmasNightOverlay();
}

// ------------------------------------------------------------------------
// PODPIĘCIE PASKA GÓRNEGO I STARTU LEKCJI ŚWIĄTECZNEJ
// ------------------------------------------------------------------------
const _origRenderTopGameBarV1609 = typeof renderTopGameBar === "function" ? renderTopGameBar : null;
renderTopGameBar = function(lesson) {
  const inBoss = typeof isAnyBossBattleMode === "function" ? isAnyBossBattleMode() : Boolean(state.isCoopDragonMode);
  if (!state.isExamMode && !state.isHardWordsMode && !inBoss && lesson && lesson.id === "christmas_santa" && state.profile !== "duel") {
    const totalQ = state.roundQuestions.length || 1;
    const isFlashcards = state.currentSubMode === "flashcards";
    const isTreeGame = state.currentSubMode === "christmas_tree_game";

    const treeBtn = `<button id="subModeBtn_christmas_tree_game" onclick="startLesson('christmas_santa','christmas_tree_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isTreeGame ? 'bg-red-600 text-white border-red-800' : 'bg-red-50 text-red-900 border-red-300'}">🎄 Choinka i Pierniki</button>`;
    const flashBtn = `<button onclick="startFlashcards('christmas_santa')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const quizBtn = `<button onclick="startLesson('christmas_santa','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>`;
    const audioOnlyBtn = `<button onclick="startLesson('christmas_santa','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>`;
    const lettersBtn = `<button onclick="startLesson('christmas_santa','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>`;
    const micBtn = `<button onclick="startLesson('christmas_santa','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
    const tataSwitchBar = state.profile === "tata"
      ? `<button onclick="toggleTataPreviewAge()" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'}">${state.tataPreviewAsIgor ? '👦 Widok: IGOR (4 l.) 🔄' : '🧑 Widok: HUBERT (6 l.) 🔄'}</button>`
      : "";

    let dotsHtml = "";
    for (let i = 0; i < totalQ; i++) {
      let badgeTxt = `${i + 1}`; let bg = "bg-slate-200 text-slate-600 border-slate-300";
      if (i < state.roundIndex) {
        bg = state.roundResults[i] === "correct" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600";
        badgeTxt = state.roundResults[i] === "correct" ? "✓" : "✗";
      } else if (i === state.roundIndex) {
        bg = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
      }
      dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${bg}">${badgeTxt}</div>`;
    }

    const comboBadge = (state.roundCombo >= 2 && !isFlashcards && !isTreeGame)
      ? `<span class="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs shadow animate-pulse">🔥 Seria x${state.roundCombo}</span>`
      : "";

    const rightBtn = isFlashcards
      ? `<button onclick="startLesson('christmas_santa','christmas_tree_game')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
      : `<button onclick="stopXmasSpeechRec(); clearXmasTimers(); showLessonMenu();" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>`;

    return `
      <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-red-300 flex flex-col gap-2 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5 items-center">${treeBtn}${flashBtn}${quizBtn}${audioOnlyBtn}${lettersBtn}${micBtn}${tataSwitchBar}</div>
          ${rightBtn}
        </div>
        ${(!isTreeGame && !isFlashcards) ? `<div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100"><span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}${comboBadge}</div>` : ""}
      </div>
    `;
  }
  return _origRenderTopGameBarV1609 ? _origRenderTopGameBarV1609(lesson) : "";
};

const _origStartLessonV1609 = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  stopXmasSpeechRec();
  clearXmasTimers();
  if (lessonId === "christmas_santa" && state.profile !== "duel") {
    if (!subMode || subMode === "christmas_tree_game") {
      return startChristmasTreeGame();
    }
  }
  return _origStartLessonV1609 ? _origStartLessonV1609(lessonId, subMode) : undefined;
};

// ------------------------------------------------------------------------
// SILNIK MINI-GRY: "🎄 CHOINKA, PIERNIKI I MIKOŁAJ" (TAKA SAMA GRA DLA OBU BRACI)
// ------------------------------------------------------------------------
function startChristmasTreeGame() {
  stopXmasSpeechRec();
  clearXmasTimers();
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);
  state.currentLessonId = "christmas_santa";
  state.lastPlayedLessonId = "christmas_santa";
  state.currentSubMode = "christmas_tree_game";
  state.lastPlayedSubMode = "christmas_tree_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const regularIds = ["bauble", "bell", "candy_cane", "stocking", "present"];
  const stepOrder = [...shuffleArray(regularIds), "star"];
  const trayOrder = shuffleArray(XMAS_TREE_ORNAMENTS.map(o => o.id));

  state.xmasGame = {
    stage: "tree_dress",
    order: stepOrder,
    trayOrder,
    stepIdx: 0,
    placed: [],
    branchPlacements: {},
    holdingId: "",
    zoneMistakes: 0,
    lightsOn: false,
    selectedShape: "",
    cookieBaked: false,
    activePenColor: "#ef4444",
    cookieDataUrl: "",
    milkServed: false,
    carrotServed: false,
    santaVisited: false,
    chestEarnedNow: false,
    chestOpened: false,
    _rewarded: false,
    _transitioning: false
  };

  renderChristmasGameStage(false);
}

function getCurrentXmasOrnamentTarget() {
  const xg = state.xmasGame;
  if (!xg || xg.stepIdx >= xg.order.length) return null;
  const targetId = xg.order[xg.stepIdx];
  return XMAS_TREE_ORNAMENTS.find(o => o.id === targetId) || null;
}

function buildSingleBranchOrnamentSvg(id, x, y) {
  if (id === "bauble") {
    return `
      <g class="xmas-pop">
        <circle cx="${x}" cy="${y}" r="11" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
        <path d="M${x - 10} ${y - 2} Q${x} ${y + 4} ${x + 10} ${y - 2}" stroke="#facc15" stroke-width="2.2" fill="none"/>
      </g>
    `;
  }
  if (id === "bell") {
    return `
      <g class="xmas-pop">
        <path d="M${x} ${y - 12} C${x - 7} ${y - 12} ${x - 10} ${y - 4} ${x - 11} ${y + 6} L${x + 11} ${y + 6} C${x + 10} ${y - 4} ${x + 7} ${y - 12} ${x} ${y - 12} Z" fill="#facc15" stroke="#a16207" stroke-width="2"/>
        <circle cx="${x}" cy="${y + 8}" r="3" fill="#ca8a04"/>
      </g>
    `;
  }
  if (id === "candy_cane") {
    return `
      <g class="xmas-pop">
        <path d="M${x - 4} ${y - 8} C${x - 4} ${y - 16} ${x + 7} ${y - 16} ${x + 7} ${y - 8} L${x + 7} ${y + 14}" stroke="#ffffff" stroke-width="6" stroke-linecap="round" fill="none"/>
        <path d="M${x - 4} ${y - 8} C${x - 4} ${y - 16} ${x + 7} ${y - 16} ${x + 7} ${y - 8} L${x + 7} ${y + 14}" stroke="#ef4444" stroke-width="6" stroke-dasharray="4 4" stroke-linecap="round" fill="none"/>
      </g>
    `;
  }
  if (id === "stocking") {
    return `
      <g class="xmas-pop">
        <path d="M${x - 4} ${y - 12} L${x + 8} ${y - 12} L${x + 8} ${y + 4} C${x + 8} ${y + 10} ${x + 2} ${y + 15} ${x - 6} ${y + 15} C${x - 11} ${y + 15} ${x - 13} ${y + 11} ${x - 11} ${y + 7} C${x - 9} ${y + 3} ${x - 6} ${y + 2} ${x - 4} ${y + 2} Z" fill="#dc2626" stroke="#7f1d1d" stroke-width="1.8"/>
        <rect x="${x - 6}" y="${y - 15}" width="16" height="6" rx="2" fill="#ffffff"/>
      </g>
    `;
  }
  return "";
}

function buildInteractiveChristmasTreeSvg(xg, extraPresent = false) {
  const placed = new Set(xg.placed || []);
  const lightsOn = Boolean(xg.lightsOn);
  const visited = Boolean(xg.santaVisited);
  const branchPlacements = xg.branchPlacements || {};

  const lightsSvg = lightsOn ? `
    <g>
      <path d="M92 92 Q120 105 148 92" stroke="#facc15" stroke-width="2" fill="none"/>
      <path d="M74 142 Q120 160 166 142" stroke="#facc15" stroke-width="2" fill="none"/>
      <path d="M56 196 Q120 218 184 196" stroke="#facc15" stroke-width="2" fill="none"/>
      <circle cx="96" cy="95" r="4.5" fill="#ef4444" class="xmas-light-1"/>
      <circle cx="120" cy="100" r="4.5" fill="#facc15" class="xmas-light-2"/>
      <circle cx="144" cy="95" r="4.5" fill="#38bdf8" class="xmas-light-3"/>
      <circle cx="80" cy="146" r="5" fill="#f472b6" class="xmas-light-2"/>
      <circle cx="106" cy="153" r="5" fill="#38bdf8" class="xmas-light-3"/>
      <circle cx="134" cy="153" r="5" fill="#facc15" class="xmas-light-1"/>
      <circle cx="160" cy="146" r="5" fill="#ef4444" class="xmas-light-2"/>
      <circle cx="64" cy="200" r="5.5" fill="#facc15" class="xmas-light-3"/>
      <circle cx="94" cy="209" r="5.5" fill="#ef4444" class="xmas-light-1"/>
      <circle cx="120" cy="212" r="5.5" fill="#38bdf8" class="xmas-light-2"/>
      <circle cx="146" cy="209" r="5.5" fill="#f472b6" class="xmas-light-3"/>
      <circle cx="176" cy="200" r="5.5" fill="#facc15" class="xmas-light-1"/>
    </g>
  ` : "";

  const branchOrnamentsHtml = ["bauble", "bell", "candy_cane", "stocking"]
    .filter(id => placed.has(id))
    .map((id, idx) => {
      const pos = branchPlacements[id] || { x: XMAS_BRANCH_SLOTS[idx].svgX, y: XMAS_BRANCH_SLOTS[idx].svgY };
      return buildSingleBranchOrnamentSvg(id, Math.round(pos.x), Math.round(pos.y));
    })
    .join("");

  return `
    <svg viewBox="0 0 240 270" class="w-full h-full select-none">
      <defs>
        <linearGradient id="xmasRoomGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${visited ? '#1e1b4b' : '#dbeafe'}"/>
          <stop offset="75%" stop-color="${visited ? '#312e81' : '#eff6ff'}"/>
          <stop offset="100%" stop-color="#f8fafc"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="270" rx="22" fill="url(#xmasRoomGrad)"/>
      ${visited ? `
        <circle cx="34" cy="28" r="2" fill="#fef08a"/><circle cx="204" cy="36" r="2.5" fill="#fef08a"/>
        <circle cx="52" cy="54" r="1.8" fill="#ffffff"/><circle cx="192" cy="64" r="2" fill="#ffffff"/>
      ` : ""}
      <ellipse cx="120" cy="252" rx="135" ry="30" fill="#e2e8f0" stroke="#cbd5e1" stroke-width="2"/>

      <rect x="104" y="212" width="32" height="32" rx="4" fill="#78350f" stroke="#451a03" stroke-width="2"/>

      <polygon points="120,145 36,218 204,218" fill="#15803d" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="120,95 50,162 190,162" fill="#16a34a" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
      <polygon points="120,44 68,108 172,108" fill="#22c55e" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>

      ${lightsSvg}
      ${branchOrnamentsHtml}

      ${placed.has("star") ? `
        <g class="xmas-pop">
          <polygon points="120,12 125,26 140,26 128,35 132,49 120,40 108,49 112,35 100,26 115,26" fill="#facc15" stroke="#ca8a04" stroke-width="2"/>
        </g>
      ` : ""}

      ${placed.has("present") ? `
        <g class="xmas-pop">
          <rect x="46" y="218" width="38" height="30" rx="4" fill="#3b82f6" stroke="#1d4ed8" stroke-width="2"/>
          <rect x="62" y="218" width="6" height="30" fill="#facc15"/>
          <rect x="46" y="230" width="38" height="6" fill="#facc15"/>
        </g>
      ` : ""}

      ${extraPresent ? `
        <g class="xmas-pop">
          <rect x="154" y="214" width="42" height="34" rx="4" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <rect x="172" y="214" width="6" height="34" fill="#22c55e"/>
          <rect x="154" y="228" width="42" height="6" fill="#22c55e"/>
        </g>
      ` : ""}
    </svg>
  `;
}
/* ============================================================================
   PLIK: js/11-christmas-game.js (CZĘŚĆ 2/2)
   DOWOLNE ZAWIESZANIE OZDÓB NA GAŁĄZKACH, FOREMKI, MALOWANIE PIERNIKA PALCEM
   ORAZ PEŁNOEKRANOWE ŚCIEMNIENIE NOCNE Z WIZYTĄ ŚWIĘTEGO MIKOŁAJA
   ============================================================================ */

function getChristmasDailyChestBadgeHtml() {
  const profKey = getActiveProfileKey();
  const alreadyEarned = hasEarnedChristmasChestToday(profKey);
  return alreadyEarned
    ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] border border-slate-300">✅ Skrzynia świąteczna dziś odebrana (jutro kolejna)</span>`
    : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] border border-amber-400">🎁 Dzisiejsza skrzynia świąteczna: 1/1 dostępna!</span>`;
}

function replayXmasPrompt() {
  const xg = state.xmasGame;
  if (!xg || xg._transitioning) return;
  stopXmasSpeechRec();
  if (xg.stage === "tree_dress") {
    const target = getCurrentXmasOrnamentTarget();
    if (!target) {
      speakSequence([{ lang: "en", text: "Merry Christmas! Turn on the Christmas tree lights!" }]);
      return;
    }
    if (xg.holdingId === target.id) {
      const placeHint = target.anyBranch
        ? `Masz już ${target.plAcc}! Kliknij w dowolnym miejscu na choince, gdzie chcesz to powiesić!`
        : `Masz już ${target.plAcc}! Kliknij ${target.zoneLabelPl}!`;
      speakSequence([{ lang: "en", text: target.en }, { lang: "pl", text: placeHint }]);
    } else {
      speakSequence([{ lang: "en", text: target.promptEn }]);
    }
  } else if (xg.stage === "gingerbread_cut") {
    speakSequence([{ lang: "en", text: "Let's make gingerbread!" }, { lang: "pl", text: "Wybierz foremkę, wytnij pierniczka i upiecz go w piekarniku!" }]);
  } else if (xg.stage === "gingerbread_draw") {
    speakSequence([{ lang: "en", text: "Decorate the gingerbread!" }, { lang: "pl", text: "Wybierz kolorowy pisak i pomaluj piernika palcem!" }]);
  } else if (xg.stage === "santa_treat") {
    speakSequence([{ lang: "en", text: "Milk for Santa and a carrot for the reindeer!" }]);
  }
}

function renderChristmasGameStage(skipSpeech = false) {
  const activeLesson = state.lessons.find(l => l.id === "christmas_santa") || CHRISTMAS_LESSON_DEF;
  const xg = state.xmasGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !xg) return;

  if (xg.stage !== "gingerbread_draw") {
    cleanupXmasCookieCanvasListeners();
  }

  // ETAP 1: UBIERANIE CHOINKI + LAMPKI
  if (xg.stage === "tree_dress") {
    const target = getCurrentXmasOrnamentTarget();
    const allPlaced = !target;
    const isHoldingTarget = !allPlaced && !xg._transitioning && xg.holdingId === target.id;
    const trayItems = (xg.trayOrder || XMAS_TREE_ORNAMENTS.map(o => o.id))
      .map(id => XMAS_TREE_ORNAMENTS.find(o => o.id === id))
      .filter(Boolean);
    const showHintGlow = isHoldingTarget && xg.zoneMistakes >= 1;
    const savedCookie = getLastXmasCookieForProfile(getActiveProfileKey());
    const savedCookieBtnHtml = savedCookie
      ? `<button type="button" onclick="openSavedXmasCookieModal()" class="kid-card px-2.5 py-1 rounded-full bg-amber-50 hover:bg-amber-100 text-amber-950 font-extrabold text-[11px] border border-amber-400 shadow-sm">🍪 Mój ostatni piernik</button>`
      : "";

    let zonesHtml = "";
    if (isHoldingTarget) {
      if (target.anyBranch) {
        const usedSlotIds = new Set(
          Object.values(xg.branchPlacements || {}).map(p => p && p.slotId).filter(Boolean)
        );
        zonesHtml = XMAS_BRANCH_SLOTS
          .filter(slot => !usedSlotIds.has(slot.id))
          .map(slot => `
            <div onclick="event.stopPropagation(); placeItemOnXmasTreeZone('${slot.id}')"
                 class="absolute -translate-x-1/2 cursor-pointer rounded-xl border-2 border-dashed border-yellow-300/90 bg-white/25 hover:bg-amber-200/50 flex items-center justify-center transition-colors z-40"
                 style="top:${slot.top}%; left:${slot.left}%; width:${slot.w}%; height:${slot.h}%;"
                 title="Powieś tutaj lub w dowolnym miejscu na choince">
              <span class="text-xs font-extrabold text-amber-950 bg-white/85 px-1.5 rounded-full shadow">➕</span>
            </div>
          `).join("");
      } else {
        const cfg = target;
        const cls = showHintGlow
          ? "border-amber-400 bg-amber-300/60 ring-4 ring-amber-400 animate-pulse"
          : "border-yellow-300/90 bg-white/30 hover:bg-amber-200/50";
        zonesHtml = `
          <div onclick="event.stopPropagation(); placeItemOnXmasTreeZone('${cfg.id}')"
               class="absolute -translate-x-1/2 cursor-pointer rounded-xl border-2 border-dashed ${cls} flex items-center justify-center transition-colors z-40"
               style="top:${cfg.zone.top}%; left:${cfg.zone.left}%; width:${cfg.zone.w}%; height:${cfg.zone.h}%;"
               title="${cfg.zoneLabelPl}">
            <span class="text-xs font-extrabold text-amber-950 bg-white/85 px-1.5 rounded-full shadow">➕</span>
          </div>
        `;
      }
    }

    let rightPanelHtml = "";
    if (allPlaced) {
      rightPanelHtml = `
        <div class="p-5 rounded-3xl bg-gradient-to-b from-amber-50 to-emerald-50 border-3 border-amber-400 shadow-md space-y-3">
          <div class="text-5xl">🎄✨💡</div>
          <div class="text-lg font-extrabold text-emerald-950">Choinka pięknie ubrana!</div>
          <p class="text-xs font-bold text-slate-700">Czas zapalić świąteczne światełka na choince!</p>
          <button onclick="turnOnXmasLights()" class="kid-card w-full py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 hover:brightness-105 text-slate-950 font-extrabold text-base shadow-lg border-2 border-amber-600">
            💡✨ Włącz lampki! ("Merry Christmas!")
          </button>
        </div>
      `;
    } else if (xg._transitioning) {
      rightPanelHtml = `
        <div class="p-5 rounded-3xl bg-emerald-50 border-3 border-emerald-400 shadow-md space-y-2">
          <div class="text-5xl xmas-pop">🌟</div>
          <div class="text-lg font-extrabold text-emerald-900">Brawo! Na choince: ${target.pl} (${target.en})!</div>
          <div class="text-xs font-bold text-slate-600">Zaraz kolejna ozdoba...</div>
        </div>
      `;
    } else if (isHoldingTarget) {
      rightPanelHtml = `
        <div class="p-4 rounded-3xl bg-emerald-50 border-3 border-emerald-400 shadow-md space-y-2">
          <div class="text-xs font-extrabold uppercase text-emerald-900">✋ Masz już w ręce:</div>
          <div class="text-5xl my-1 flex justify-center">${target.icon}</div>
          <div class="text-lg font-extrabold text-emerald-950">${target.en} (${target.pl})</div>
          <p class="text-xs font-bold text-slate-600">
            ${target.anyBranch
              ? "Kliknij w dowolnym miejscu na gałązkach choinki (lub w ramkę <strong>➕</strong>), aby zawiesić ozdobę!"
              : `Kliknij teraz ramkę <strong>➕</strong> (${target.zoneLabelPl})!`}
          </p>
        </div>
      `;
    } else {
      rightPanelHtml = `
        <div class="text-xs font-extrabold uppercase text-red-900 mb-2">🎁 Wybierz ozdobę z pudełka po angielsku:</div>
        <div class="grid grid-cols-3 gap-2">
          ${trayItems.map(item => {
            const done = xg.placed.includes(item.id);
            return `
              <button type="button" onclick="pickXmasTrayItem('${item.id}')" ${done ? "disabled" : ""}
                class="kid-card rounded-2xl border-3 ${done ? 'border-emerald-300 bg-emerald-50 opacity-45 cursor-not-allowed' : 'border-red-200 bg-slate-50 hover:bg-red-50 hover:border-red-400'} p-2.5 shadow-sm flex flex-col items-center justify-center">
                <span class="text-3xl h-11 flex items-center justify-center">${item.icon}</span>
                <span class="font-extrabold text-[11px] text-slate-900 mt-1 leading-tight">${item.en}</span>
                ${done ? `<span class="text-[9px] font-extrabold text-emerald-700">✓ Wisi</span>` : `<span class="text-[10px] font-bold text-slate-500">Wybierz</span>`}
              </button>
            `;
          }).join("")}
        </div>
        <button id="xmasVoiceBtn" type="button" onclick="voicePickXmasOrnament()" class="kid-card mt-3 w-full py-2.5 px-3 rounded-2xl ${window._xmasMicListening ? 'bg-emerald-600' : 'bg-rose-600 hover:bg-rose-700'} text-white font-extrabold text-xs shadow">
          ${window._xmasMicListening ? `🔴 Słucham... Mów „${target.en}”` : `🎤 Powiedz „${target.en}” do mikrofonu!`}
        </button>
      `;
    }

    const instructionSubtitle = allPlaced
      ? "Wszystkie ozdoby gotowe — zapal lampki!"
      : (isHoldingTarget
        ? (target.anyBranch
          ? `✅ Trzymasz: ${target.pl}! Kliknij w dowolnym miejscu na choince!`
          : `✅ Trzymasz: ${target.pl}! Kliknij ${target.zoneLabelPl}!`)
        : "🎧 Posłuchaj po angielsku i wybierz ozdobę!");

    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-red-400 p-4 md:p-5 text-center max-w-4xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="px-3 py-1 rounded-full bg-red-100 text-red-900 font-extrabold text-xs">
            🎄 Etap 1/4: Ubieramy Choinkę (${Math.min(xg.stepIdx + 1, xg.order.length)}/${xg.order.length})
          </span>
          <div class="flex flex-wrap items-center gap-1.5">
            ${savedCookieBtnHtml}
            ${getChristmasDailyChestBadgeHtml()}
          </div>
        </div>

        <div class="bg-red-50 p-3 rounded-2xl border-2 border-red-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="replayXmasPrompt()" class="kid-card w-12 h-12 rounded-2xl bg-red-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-base md:text-xl font-extrabold text-slate-900">"${allPlaced ? "Merry Christmas! Turn on the lights!" : target.promptEn}"</div>
            <div class="text-xs font-bold ${isHoldingTarget ? 'text-emerald-700' : 'text-slate-600'}">${instructionSubtitle}</div>
          </div>
        </div>

        <div id="xmasFeedback" class="min-h-[28px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>

        <div class="flex flex-col md:flex-row items-center justify-center gap-5">
          <div id="xmasTreeBox" onclick="handleXmasTreeBoxClick(event)" class="relative shrink-0 rounded-3xl border-4 ${isHoldingTarget ? 'border-emerald-400 ring-4 ring-emerald-200 cursor-pointer' : 'border-emerald-300'} shadow-inner overflow-hidden" style="width: 240px; height: 270px;">
            ${buildInteractiveChristmasTreeSvg(xg, false)}
            ${zonesHtml}
          </div>
          <div class="flex-1 w-full max-w-md">${rightPanelHtml}</div>
        </div>
      </div>
    `;

    if (!skipSpeech) {
      speakSequence([{ lang: "en", text: allPlaced ? "Merry Christmas!" : target.promptEn }]);
    }
    return;
  }

  // ETAP 2: WYBÓR FOREMKI I PIECZENIE PIERNIKA
  if (xg.stage === "gingerbread_cut") {
    const chosenShape = XMAS_COOKIE_SHAPES.find(s => s.id === xg.selectedShape) || null;
    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-amber-500 p-4 md:p-6 text-center max-w-2xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-950 font-extrabold text-xs mb-2">
          🍪 Etap 2/4: Wybieramy foremkę i pieczemy piernik!
        </div>
        <div class="bg-amber-50 p-3 rounded-2xl border-2 border-amber-200 mb-4 flex items-center justify-between gap-2">
          <button onclick="replayXmasPrompt()" class="kid-card w-12 h-12 rounded-2xl bg-amber-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">"Let's make gingerbread!"</div>
            <div class="text-xs font-bold text-slate-600">1. Wybierz kształt foremki &nbsp;➔&nbsp; 2. Włóż piernik do piekarnika!</div>
          </div>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4">
          ${XMAS_COOKIE_SHAPES.map(sh => {
            const isSel = xg.selectedShape === sh.id;
            return `
              <button type="button" onclick="selectXmasCookieShape('${sh.id}')"
                class="kid-card p-3 rounded-2xl border-3 ${isSel ? 'border-amber-600 bg-amber-100 ring-4 ring-amber-300' : 'border-amber-200 bg-slate-50 hover:bg-amber-50'} flex flex-col items-center shadow-sm">
                <span class="text-5xl h-14 flex items-center justify-center">${sh.icon}</span>
                <span class="font-extrabold text-xs text-slate-900 mt-1">${sh.en}</span>
                <span class="text-[10px] font-bold text-slate-500">${sh.pl}</span>
              </button>
            `;
          }).join("")}
        </div>

        ${chosenShape ? `
          <div class="p-4 rounded-2xl bg-orange-50 border-2 border-orange-300 space-y-3">
            <div class="text-sm font-extrabold text-amber-950">Wybrana foremka: ${chosenShape.pl} (${chosenShape.en})!</div>
            <button onclick="bakeXmasGingerbread()" class="kid-card w-full max-w-sm py-3.5 px-5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-600 hover:brightness-105 text-white font-extrabold text-base shadow-lg">
              🔥 Upiecz piernik w piekarniku! ("Bake gingerbread!")
            </button>
          </div>
        ` : `<div class="text-xs font-bold text-slate-500">Kliknij jedną z foremek powyżej, aby wyciąć ciasto!</div>`}
      </div>
    `;
    if (!skipSpeech) {
      speakSequence([{ lang: "en", text: "Let's make gingerbread!" }, { lang: "pl", text: "Wybierz kształt foremki na swój świąteczny piernik!" }]);
    }
    return;
  }

  // ETAP 3: MALOWANIE PALCEM PO DUŻYM PIERNIKU PISAKAMI CUKROWYMI
  if (xg.stage === "gingerbread_draw") {
    const chosenShape = XMAS_COOKIE_SHAPES.find(s => s.id === xg.selectedShape) || XMAS_COOKIE_SHAPES[0];
    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-pink-400 p-4 md:p-5 text-center max-w-2xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-pink-100 text-pink-900 font-extrabold text-xs mb-2">
          🎨🍪 Etap 3/4: Pomaluj piernik palcem (${chosenShape.pl})!
        </div>
        <div class="bg-pink-50 p-2.5 rounded-2xl border-2 border-pink-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="replayXmasPrompt()" class="kid-card w-11 h-11 rounded-2xl bg-pink-600 text-white text-xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-base md:text-xl font-extrabold text-slate-900">"Decorate the gingerbread!"</div>
            <div class="text-xs font-bold text-slate-600">Kliknij pisak (usłyszysz kolor po angielsku) i maluj palcem po pierniku!</div>
          </div>
        </div>

        <div class="flex flex-wrap justify-center gap-2 mb-3">
          ${XMAS_ICING_PENS.map(pen => {
            const active = xg.activePenColor === pen.color;
            return `
              <button id="xmasPen_${pen.id}" type="button" onclick="selectXmasIcingPen('${pen.id}')"
                class="xmas-pen-btn kid-card px-3 py-1.5 rounded-2xl border-3 ${active ? 'border-slate-900 ring-2 ring-amber-400 scale-105' : 'border-slate-300'} bg-white font-extrabold text-xs flex items-center gap-1.5 shadow-sm">
                <span class="w-4 h-4 rounded-full border border-slate-400 inline-block" style="background:${pen.color};"></span>
                <span>${pen.en}</span>
              </button>
            `;
          }).join("")}
          <button type="button" onclick="clearXmasCookieCanvas()" class="kid-card px-3 py-1.5 rounded-2xl border-2 border-slate-300 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">
            🧽 Wyczyść
          </button>
        </div>

        <div class="mx-auto my-2 rounded-3xl border-4 border-amber-300 bg-gradient-to-b from-sky-50 to-amber-50 shadow-inner flex items-center justify-center p-2" style="width: 280px; height: 280px;">
          <canvas id="xmasCookieCanvas" width="260" height="260" class="rounded-2xl cursor-crosshair" style="touch-action: none;"></canvas>
        </div>

        <button onclick="finishXmasCookieDrawing()" class="kid-card mt-3 w-full max-w-md py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 text-white font-extrabold text-base shadow-lg">
          ✅ Piernik gotowy! Szykujemy poczęstunek dla Mikołaja ➔
        </button>
      </div>
    `;
    initXmasCookieCanvas();
    if (!skipSpeech) {
      speakSequence([{ lang: "en", text: "Decorate the gingerbread!" }, { lang: "pl", text: "Wybierz kolorowy pisak i pomaluj piernika palcem!" }]);
    }
    return;
  }

  // ETAP 4: MLEKO DLA MIKOŁAJA, MARCHEWKA DLA RENIFERA I MAGICZNA NOC
  if (xg.stage === "santa_treat") {
    const bothReady = xg.milkServed && xg.carrotServed;
    const nightMode = Boolean(xg.santaVisited);

    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="rounded-3xl shadow-xl border-4 ${nightMode ? 'border-indigo-400 bg-slate-900 text-white' : 'border-red-400 bg-white text-slate-900'} p-4 md:p-6 text-center max-w-3xl mx-auto transition-colors duration-500">
        <div class="inline-block px-3 py-1 rounded-full ${nightMode ? 'bg-indigo-800 text-amber-300' : 'bg-red-100 text-red-900'} font-extrabold text-xs mb-2">
          🎅🦌 Etap 4/4: Poczęstunek dla Mikołaja i Renifera!
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 my-3 items-center">
          <div class="p-3.5 rounded-2xl border-3 ${xg.milkServed ? 'border-emerald-400 bg-emerald-50 text-slate-900' : 'border-red-300 bg-red-50/60 text-slate-900'} flex flex-col items-center">
            <div class="text-5xl mb-1">🎅</div>
            <div class="font-extrabold text-sm">Santa (Mikołaj)</div>
            <div class="text-[11px] font-bold text-slate-600 mb-2">"Please give me milk!"</div>
            ${xg.milkServed
              ? `<div class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs">🥛 Milk podane! ✓</div>`
              : `<button onclick="serveSantaMilkClick()" class="kid-card w-full py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-700 text-white font-extrabold text-xs shadow">🥛 Podaj Milk</button>`}
          </div>

          <div class="p-3 rounded-2xl border-3 border-amber-300 bg-amber-50 text-slate-900 flex flex-col items-center justify-center">
            <div class="text-[11px] font-extrabold uppercase text-amber-900 mb-1">🍪 Twój piernik</div>
            ${xg.cookieDataUrl
              ? `<img src="${xg.cookieDataUrl}" class="w-28 h-28 object-contain drop-shadow-md" alt="Gingerbread" />`
              : `<div class="text-6xl my-3">🍪</div>`}
            <div class="text-[11px] font-bold text-amber-900 mt-1">Gingerbread</div>
          </div>

          <div class="p-3.5 rounded-2xl border-3 ${xg.carrotServed ? 'border-emerald-400 bg-emerald-50 text-slate-900' : 'border-amber-300 bg-amber-50/60 text-slate-900'} flex flex-col items-center">
            <div class="text-5xl mb-1">🦌</div>
            <div class="font-extrabold text-sm">Reindeer (Renifer)</div>
            <div class="text-[11px] font-bold text-slate-600 mb-2">"Please give me a carrot!"</div>
            ${xg.carrotServed
              ? `<div class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs">🥕 Carrot podana! ✓</div>`
              : `<button onclick="serveReindeerCarrotClick()" class="kid-card w-full py-2 px-3 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-extrabold text-xs shadow">🥕 Podaj Carrot</button>`}
          </div>
        </div>

        ${bothReady ? `
          <button onclick="triggerSantaMagicalNight()" class="kid-card mt-2 w-full max-w-md py-3.5 px-5 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-amber-500 hover:brightness-105 text-white font-extrabold text-base shadow-xl">
            🌙✨ Idziemy spać! ("Good night, Santa!")
          </button>
        ` : `<p class="text-xs font-bold text-slate-500 mt-2">Naszykuj mleko dla Mikołaja i marchewkę dla Renifera!</p>`}
      </div>
    `;

    if (!skipSpeech) {
      speakSequence([
        { lang: "en", text: "Milk for Santa and a carrot for the reindeer!" },
        { lang: "pl", text: "Naszykuj mleko dla Mikołaja oraz marchewkę dla renifera!" }
      ]);
    }
    return;
  }

  // ETAP 5: FINAŁ ŚWIĄTECZNY + PREZENTY + SKRZYNIA 1x DZIENNIE
  if (xg.stage === "finale") {
    const chestBannerHtml = xg.chestEarnedNow
      ? `<div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-xs md:text-sm font-extrabold text-amber-950">
           🎁 Nagroda dnia za przygotowanie Świąt (1/1 dziś): zdobywasz <strong>🥈 Srebrną Skrzynię</strong> oraz <strong>+5 ⭐</strong>!
         </div>`
      : `<div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs md:text-sm font-bold text-sky-950">
           ℹ️ Dzisiejsza skrzynia świąteczna (1/1) została już odebrana! W nagrodę dostajesz <strong>+5 ⭐</strong> — kolejna skrzynia czeka jutro!
         </div>`;

    const hasPendingBtn = (xg.chestEarnedNow && !xg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && !xg.chestOpened);

    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 p-5 md:p-6 text-center max-w-2xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs mb-2">
          🎄🎅🏆 Wesołych Świąt! +5 ⭐!
        </div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-red-700 mb-3">"Merry Christmas! Happy New Year!"</h2>

        <div class="flex flex-wrap items-center justify-center gap-4 my-3">
          <div class="relative rounded-3xl border-4 border-emerald-400 shadow-lg overflow-hidden" style="width: 210px; height: 236px;">
            ${buildInteractiveChristmasTreeSvg(xg, true)}
          </div>
          ${xg.cookieDataUrl ? `
            <div class="p-3 rounded-3xl border-4 border-amber-300 bg-amber-50 flex flex-col items-center shadow-md">
              <div class="text-xs font-extrabold text-amber-950 mb-1">🍪 Twój pierniczek (zapisano w galerii!):</div>
              <img src="${xg.cookieDataUrl}" class="w-36 h-36 object-contain drop-shadow" alt="Decorated Gingerbread" />
            </div>
          ` : ""}
        </div>

        ${chestBannerHtml}

        <div class="flex flex-col gap-2">
          ${hasPendingBtn ? `
            <button id="xmasOpenChestBtn" onclick="openXmasEarnedChest()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg">
              🎁 Otwórz Świąteczną Skrzynię!
            </button>
          ` : ""}
          <div class="grid grid-cols-2 gap-2">
            <button onclick="startChristmasTreeGame()" class="kid-card py-3 rounded-2xl bg-red-600 hover:bg-red-700 text-white font-extrabold text-sm shadow">🔄 Zagraj jeszcze raz</button>
            <button onclick="clearXmasTimers(); startLesson('christmas_santa','listen_pick')" class="kid-card py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow">👂 Zagraj w Quiz</button>
          </div>
          <button onclick="clearXmasTimers(); showLessonMenu();" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">🏠 Wróć do Lekcji</button>
        </div>
      </div>
    `;
  }
}

// ------------------------------------------------------------------------
// AKCJE ETAPU 1: CHOINKA (DOWOLNE MIEJSCE NA GAŁĄZKACH DLA 4 OZDÓBEK)
// ------------------------------------------------------------------------
function pickXmasTrayItem(itemId) {
  stopXmasSpeechRec();
  const xg = state.xmasGame;
  const target = getCurrentXmasOrnamentTarget();
  if (!xg || !target || xg._transitioning || xg.holdingId === target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const chosen = XMAS_TREE_ORNAMENTS.find(o => o.id === itemId);
  const fb = document.getElementById("xmasFeedback");

  if (itemId === target.id) {
    xg.holdingId = target.id;
    xg.zoneMistakes = 0;
    playEffect("success");
    renderChristmasGameStage(true);
    const fbAfter = document.getElementById("xmasFeedback");
    const placeText = target.anyBranch
      ? `✅ Super! ${target.en} to ${target.pl}! Kliknij w dowolnym miejscu na choince!`
      : `✅ Super! ${target.en} to ${target.pl}! Kliknij ramkę ➕ (${target.zoneLabelPl})!`;
    if (fbAfter) fbAfter.innerHTML = `<span class="text-emerald-600">${placeText}</span>`;
    speakSequence([
      { lang: "en", text: target.en },
      { lang: "pl", text: target.anyBranch
        ? `Super! To ${target.pl}! Teraz kliknij w dowolnym miejscu na choince, gdzie chcesz to powiesić!`
        : `Super! To ${target.pl}! Teraz kliknij na choince, gdzie dać ${target.plAcc}!` }
    ]);
  } else {
    playEffect("wrong");
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ To jest ${chosen ? chosen.pl : ""} (${chosen ? chosen.en : ""}). Szukamy: „${target.en}”!</span>`;
    speakSequence([
      { lang: "pl", text: `Oj nie, to jest ${chosen ? chosen.pl : "coś innego"}. Szukamy:` },
      { lang: "en", text: target.en }
    ]);
  }
}

function voicePickXmasOrnament() {
  const xg = state.xmasGame;
  const target = getCurrentXmasOrnamentTarget();
  if (!xg || !target || xg._transitioning || xg.holdingId === target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  if (window._xmasMicListening) {
    stopXmasSpeechRec();
    renderChristmasGameStage(true);
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("xmasFeedback");
  if (!SpeechRec) {
    if (fb) fb.innerHTML = `<span class="text-amber-700">Brak mikrofonu — kliknij ozdobę powyżej!</span>`;
    return;
  }

  stopXmasSpeechRec();
  cancelAllSpeechAndTimers();
  playEffect("beep");
  window._xmasMicListening = true;
  renderChristmasGameStage(true);
  const fbNow = document.getElementById("xmasFeedback");
  if (fbNow) fbNow.innerHTML = `<span class="text-emerald-700">🎙️ SŁUCHAM! Powiedz <strong>„${target.en}”</strong> albo kliknij ozdobę!</span>`;

  let done = false;
  setTimeout(() => {
    if (!window._xmasMicListening || state.xmasGame !== xg) return;
    try {
      const rec = new SpeechRec();
      window._xmasSpeechRec = rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 10;

      rec.onresult = (e) => {
        if (done) return;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          for (let a = 0; a < e.results[i].length; a++) {
            const heard = (e.results[i][a].transcript || "").trim();
            if (typeof isSpeechMatchForWord === "function" && isSpeechMatchForWord(heard, target.en)) {
              done = true;
              stopXmasSpeechRec();
              setTimeout(() => pickXmasTrayItem(target.id), 140);
              return;
            }
          }
        }
      };

      rec.onerror = () => {
        if (done) return;
        done = true;
        stopXmasSpeechRec();
        if (state.xmasGame === xg) renderChristmasGameStage(true);
      };

      rec.onend = () => {
        if (done) return;
        done = true;
        stopXmasSpeechRec();
        if (state.xmasGame === xg) renderChristmasGameStage(true);
      };

      rec.start();
      window._xmasMicSafetyTimer = setTimeout(() => {
        if (!done) { try { rec.stop(); } catch (err) {} }
      }, 6500);
    } catch (e) {
      stopXmasSpeechRec();
      renderChristmasGameStage(true);
    }
  }, 160);
}

function finalizeSingleOrnamentPlacement(xg, target) {
  xg._transitioning = true;
  xg.placed.push(target.id);
  xg.holdingId = "";
  xg.zoneMistakes = 0;
  playEffect("success");
  renderChristmasGameStage(true);

  let moved = false;
  const goNext = () => {
    if (moved || state.xmasGame !== xg) return;
    moved = true;
    clearXmasTimers();
    xg._transitioning = false;
    xg.stepIdx++;
    renderChristmasGameStage(false);
  };

  speakSequence([
    { lang: "en", text: target.en },
    { lang: "pl", text: `Świetnie! ${target.pl} już wisi na choince!` }
  ], goNext);
  window._xmasStepGuardTimer = setTimeout(goNext, state.turtleMode ? 14000 : 11000);
}

function handleXmasTreeBoxClick(e) {
  stopXmasSpeechRec();
  const xg = state.xmasGame;
  const target = getCurrentXmasOrnamentTarget();
  if (!xg || !target || xg._transitioning || xg.holdingId !== target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const box = document.getElementById("xmasTreeBox");
  if (!box) return;
  const rect = box.getBoundingClientRect();
  const svgX = ((e.clientX - rect.left) / rect.width) * 240;
  const svgY = ((e.clientY - rect.top) / rect.height) * 270;

  if (target.anyBranch) {
    if (svgY >= 56 && svgY <= 214) {
      const progress = (svgY - 44) / (218 - 44);
      const maxHalfW = 14 + progress * 70;
      if (Math.abs(svgX - 120) <= maxHalfW) {
        if (!xg.branchPlacements) xg.branchPlacements = {};
        xg.branchPlacements[target.id] = { slotId: "", x: svgX, y: svgY };
        finalizeSingleOrnamentPlacement(xg, target);
        return;
      }
    }
    playEffect("wrong");
    box.classList.add("shake-wrong");
    setTimeout(() => box.classList.remove("shake-wrong"), 500);
    const fb = document.getElementById("xmasFeedback");
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ Kliknij na zielone gałązki choinki, aby zawiesić ${target.plAcc}!</span>`;
  } else {
    placeItemOnXmasTreeZone("__wrong__");
  }
}

function placeItemOnXmasTreeZone(zoneId) {
  stopXmasSpeechRec();
  const xg = state.xmasGame;
  const target = getCurrentXmasOrnamentTarget();
  if (!xg || !target || xg._transitioning || xg.holdingId !== target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  if (target.anyBranch) {
    const slot = XMAS_BRANCH_SLOTS.find(s => s.id === zoneId) || XMAS_BRANCH_SLOTS[0];
    if (!xg.branchPlacements) xg.branchPlacements = {};
    xg.branchPlacements[target.id] = { slotId: slot.id, x: slot.svgX, y: slot.svgY };
    finalizeSingleOrnamentPlacement(xg, target);
    return;
  }

  if (zoneId === target.id) {
    finalizeSingleOrnamentPlacement(xg, target);
  } else {
    xg.zoneMistakes++;
    playEffect("wrong");
    const box = document.getElementById("xmasTreeBox");
    if (box) { box.classList.add("shake-wrong"); setTimeout(() => box.classList.remove("shake-wrong"), 500); }
    renderChristmasGameStage(true);
    const fbAfter = document.getElementById("xmasFeedback");
    if (fbAfter) fbAfter.innerHTML = `<span class="text-rose-600">❌ To inne miejsce! Podpowiadam ramką — kliknij ${target.zoneLabelPl}!</span>`;
  }
}

function turnOnXmasLights() {
  const xg = state.xmasGame;
  if (!xg || xg._transitioning) return;
  xg.lightsOn = true;
  xg._transitioning = true;
  playEffect("fanfare");
  renderChristmasGameStage(true);

  let moved = false;
  const goCookie = () => {
    if (moved || state.xmasGame !== xg) return;
    moved = true;
    clearXmasTimers();
    xg._transitioning = false;
    xg.stage = "gingerbread_cut";
    renderChristmasGameStage(false);
  };

  speakSequence([
    { lang: "en", text: "Merry Christmas!" },
    { lang: "pl", text: "Ale pięknie świeci choinka! Teraz upieczemy i pomalujemy świąteczny piernik!" }
  ], goCookie);
  window._xmasStepGuardTimer = setTimeout(goCookie, state.turtleMode ? 15000 : 12000);
}

// ------------------------------------------------------------------------
// AKCJE ETAPU 2 I 3: WYBÓR FOREMKI I MALOWANIE PALCEM PO PIERNIKU
// ------------------------------------------------------------------------
function selectXmasCookieShape(shapeId) {
  const xg = state.xmasGame;
  if (!xg || xg.stage !== "gingerbread_cut") return;
  xg.selectedShape = shapeId;
  const sh = XMAS_COOKIE_SHAPES.find(s => s.id === shapeId);
  playEffect("beep");
  renderChristmasGameStage(true);
  if (sh) speakSequence([{ lang: "en", text: sh.en }]);
}

function bakeXmasGingerbread() {
  const xg = state.xmasGame;
  if (!xg || !xg.selectedShape) return;
  xg.cookieBaked = true;
  xg.cookieDataUrl = "";
  xg.stage = "gingerbread_draw";
  playEffect("success");
  renderChristmasGameStage(false);
}

function drawCookieShapeClipPath(ctx, shapeId, w, h) {
  const cx = w / 2;
  const cy = h / 2;
  ctx.beginPath();

  if (shapeId === "star") {
    const spikes = 5;
    const outerR = 112;
    const innerR = 52;
    for (let i = 0; i < spikes * 2; i++) {
      const r = i % 2 === 0 ? outerR : innerR;
      const angle = (i * Math.PI) / spikes - Math.PI / 2;
      const x = cx + Math.cos(angle) * r;
      const y = cy + Math.sin(angle) * r;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
  } else if (shapeId === "tree") {
    ctx.moveTo(cx, 18);
    ctx.lineTo(cx + 62, 92);
    ctx.lineTo(cx + 36, 92);
    ctx.lineTo(cx + 88, 156);
    ctx.lineTo(cx + 52, 156);
    ctx.lineTo(cx + 108, 214);
    ctx.lineTo(cx + 22, 214);
    ctx.lineTo(cx + 22, 246);
    ctx.lineTo(cx - 22, 246);
    ctx.lineTo(cx - 22, 214);
    ctx.lineTo(cx - 108, 214);
    ctx.lineTo(cx - 52, 156);
    ctx.lineTo(cx - 88, 156);
    ctx.lineTo(cx - 36, 92);
    ctx.lineTo(cx - 62, 92);
    ctx.closePath();
  } else if (shapeId === "bell") {
    ctx.arc(cx, 32, 14, 0, Math.PI * 2);
    ctx.moveTo(cx - 56, 108);
    ctx.bezierCurveTo(cx - 56, 46, cx + 56, 46, cx + 56, 108);
    ctx.lineTo(cx + 88, 198);
    ctx.quadraticCurveTo(cx, 214, cx - 88, 198);
    ctx.closePath();
    ctx.moveTo(cx + 22, 210);
    ctx.arc(cx, 210, 22, 0, Math.PI);
  } else {
    ctx.arc(cx, 56, 38, 0, Math.PI * 2);
    ctx.moveTo(cx - 96, 104);
    ctx.lineTo(cx + 96, 104);
    ctx.arc(cx + 96, 120, 16, -Math.PI / 2, Math.PI / 2);
    ctx.lineTo(cx + 42, 136);
    ctx.lineTo(cx + 66, 224);
    ctx.arc(cx + 48, 228, 18, 0, Math.PI);
    ctx.lineTo(cx, 174);
    ctx.lineTo(cx - 30, 228);
    ctx.arc(cx - 48, 228, 18, 0, Math.PI);
    ctx.lineTo(cx - 42, 136);
    ctx.lineTo(cx - 96, 136);
    ctx.arc(cx - 96, 120, 16, Math.PI / 2, (3 * Math.PI) / 2);
    ctx.closePath();
  }
}

function initXmasCookieCanvas() {
  cleanupXmasCookieCanvasListeners();
  const xg = state.xmasGame;
  const canvas = document.getElementById("xmasCookieCanvas");
  if (!xg || !canvas) return;
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  ctx.save();
  drawCookieShapeClipPath(ctx, xg.selectedShape, w, h);
  ctx.fillStyle = "#b45309";
  ctx.fill();
  ctx.lineWidth = 7;
  ctx.strokeStyle = "#78350f";
  ctx.stroke();
  ctx.restore();

  ctx.save();
  drawCookieShapeClipPath(ctx, xg.selectedShape, w, h);
  ctx.clip();

  let drawing = false;
  let lastX = 0;
  let lastY = 0;

  const getPos = (e) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * w,
      y: ((clientY - rect.top) / rect.height) * h
    };
  };

  const startDraw = (e) => {
    e.preventDefault();
    drawing = true;
    const pos = getPos(e);
    lastX = pos.x;
    lastY = pos.y;
    ctx.fillStyle = xg.activePenColor || "#ef4444";
    ctx.beginPath();
    ctx.arc(lastX, lastY, 6, 0, Math.PI * 2);
    ctx.fill();
  };

  const moveDraw = (e) => {
    if (!drawing) return;
    e.preventDefault();
    const pos = getPos(e);
    ctx.strokeStyle = xg.activePenColor || "#ef4444";
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(lastX, lastY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();
    lastX = pos.x;
    lastY = pos.y;
  };

  const endDraw = () => {
    drawing = false;
  };

  window._xmasCookieEndDrawFn = endDraw;
  canvas.onmousedown = startDraw;
  canvas.onmousemove = moveDraw;
  window.addEventListener("mouseup", endDraw);
  canvas.ontouchstart = startDraw;
  canvas.ontouchmove = moveDraw;
  canvas.ontouchend = endDraw;
}

function selectXmasIcingPen(penId) {
  const xg = state.xmasGame;
  const pen = XMAS_ICING_PENS.find(p => p.id === penId);
  if (!xg || !pen) return;
  xg.activePenColor = pen.color;
  playEffect("beep");

  document.querySelectorAll(".xmas-pen-btn").forEach(btn => {
    btn.classList.remove("border-slate-900", "ring-2", "ring-amber-400", "scale-105");
    btn.classList.add("border-slate-300");
  });
  const activeBtn = document.getElementById(`xmasPen_${pen.id}`);
  if (activeBtn) {
    activeBtn.classList.remove("border-slate-300");
    activeBtn.classList.add("border-slate-900", "ring-2", "ring-amber-400", "scale-105");
  }
  speakSequence([{ lang: "en", text: pen.en }]);
}

function clearXmasCookieCanvas() {
  playEffect("beep");
  initXmasCookieCanvas();
}

function finishXmasCookieDrawing() {
  const xg = state.xmasGame;
  const canvas = document.getElementById("xmasCookieCanvas");
  if (!xg) return;
  if (canvas) {
    try {
      xg.cookieDataUrl = canvas.toDataURL("image/png");
      saveLastXmasCookieForProfile(getActiveProfileKey(), xg.cookieDataUrl, xg.selectedShape);
    } catch (e) {}
  }
  cleanupXmasCookieCanvasListeners();
  xg.stage = "santa_treat";
  playEffect("success");
  renderChristmasGameStage(false);
}

// ------------------------------------------------------------------------
// AKCJE ETAPU 4 I 5: MIKOŁAJ, RENIFER, PEŁNOEKRANOWA NOC Z JINGLE BELLS
// ------------------------------------------------------------------------
function serveSantaMilkClick() {
  const xg = state.xmasGame;
  if (!xg || xg.milkServed) return;
  xg.milkServed = true;
  playEffect("success");
  renderChristmasGameStage(true);
  speakSequence([{ lang: "en", text: "Milk for Santa!" }, { lang: "pl", text: "Mleko dla Mikołaja gotowe!" }]);
}

function serveReindeerCarrotClick() {
  const xg = state.xmasGame;
  if (!xg || xg.carrotServed) return;
  xg.carrotServed = true;
  playEffect("success");
  renderChristmasGameStage(true);
  speakSequence([{ lang: "en", text: "A carrot for the reindeer!" }, { lang: "pl", text: "Marchewka dla renifera gotowa!" }]);
}

function playJingleBellsMelody() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const E5 = 659.25, G5 = 783.99, C5 = 523.25, D5 = 587.33, F5 = 698.46;
    const seq = [
      [E5, 0.00, 0.18], [E5, 0.22, 0.18], [E5, 0.44, 0.36],
      [E5, 0.88, 0.18], [E5, 1.10, 0.18], [E5, 1.32, 0.36],
      [E5, 1.76, 0.18], [G5, 1.98, 0.18], [C5, 2.20, 0.24], [D5, 2.46, 0.14], [E5, 2.64, 0.48],
      [F5, 3.20, 0.18], [F5, 3.42, 0.18], [F5, 3.64, 0.22], [F5, 3.88, 0.16],
      [F5, 4.08, 0.18], [E5, 4.30, 0.18], [E5, 4.52, 0.26], [G5, 4.82, 0.18], [G5, 5.04, 0.18], [F5, 5.26, 0.18], [D5, 5.48, 0.18], [C5, 5.70, 0.55]
    ];
    seq.forEach(([freq, offset, dur]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(0.22, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  } catch (e) {}
}

function showXmasNightOverlay() {
  const existing = document.getElementById("xmasNightOverlay");
  if (existing) existing.remove();

  const ov = document.createElement("div");
  ov.id = "xmasNightOverlay";
  ov.className = "fixed inset-0 z-[75] flex flex-col items-center justify-center p-6 text-center text-white transition-all duration-1000 opacity-0";
  ov.style.background = "radial-gradient(circle at 50% 25%, #1e1b4b 0%, #090d24 55%, #020617 100%)";

  ov.innerHTML = `
    <div class="max-w-lg w-full space-y-4 select-none">
      <div class="flex justify-center items-center gap-6 text-3xl">
        <span class="xmas-light-1">✨</span>
        <span class="text-6xl drop-shadow-[0_0_25px_rgba(253,224,71,0.85)]">🌙</span>
        <span class="xmas-light-2">⭐</span>
        <span class="xmas-light-3">✨</span>
      </div>
      <div class="overflow-hidden py-3">
        <div class="text-5xl md:text-6xl xmas-sleigh">🎅🛷🦌✨</div>
      </div>
      <h2 class="text-2xl md:text-4xl font-extrabold text-amber-300 drop-shadow">
        "Good night! Ho, ho, ho!"
      </h2>
      <p class="text-sm md:text-base font-bold text-indigo-100">
        Zapadła magiczna noc... Święty Mikołaj z reniferem odwiedza dom i zostawia prezenty pod choinką!
      </p>
      <div class="flex justify-center gap-3 text-2xl pt-2">
        <span class="xmas-light-1">🌟</span>
        <span class="xmas-light-2">🎄</span>
        <span class="xmas-light-3">🎁</span>
        <span class="xmas-light-1">🌟</span>
      </div>
    </div>
  `;

  document.body.appendChild(ov);
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      ov.classList.remove("opacity-0");
      ov.classList.add("opacity-100");
    });
  });
}

function triggerSantaMagicalNight() {
  const xg = state.xmasGame;
  if (!xg || xg._transitioning) return;
  clearXmasTimers();
  xg._transitioning = true;
  xg.santaVisited = true;
  renderChristmasGameStage(true);
  showXmasNightOverlay();
  playJingleBellsMelody();

  let moved = false;
  const goFinale = () => {
    if (moved || state.xmasGame !== xg) return;
    moved = true;
    clearXmasTimers();
    xg._transitioning = false;
    xg.stage = "finale";
    finishChristmasGameAndReward();
  };

  window._xmasSpeechDelayTimer = setTimeout(() => {
    if (moved || state.xmasGame !== xg) return;
    speakSequence([
      { lang: "en", text: "Ho, ho, ho! Thank you! Merry Christmas!" },
      { lang: "pl", text: "Mikołaj odwiedził nasz dom i zostawił prezenty pod choinką!" }
    ], goFinale);
  }, 3400);

  window._xmasStepGuardTimer = setTimeout(goFinale, state.turtleMode ? 22000 : 18000);
}

function openXmasEarnedChest() {
  clearTimeout(window._xmasChestTimer);
  window._xmasChestTimer = null;
  const xg = state.xmasGame;
  if (!xg || xg.chestOpened) return;
  const modal = document.getElementById("rewardPopupModal");
  const isModalOpen = modal && !modal.classList.contains("hidden");
  if (isModalOpen) return;

  xg.chestOpened = true;
  const btn = document.getElementById("xmasOpenChestBtn");
  if (btn) btn.classList.add("hidden");

  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && typeof processNextRewardInQueue === "function") {
    processNextRewardInQueue();
  }
}

function finishChristmasGameAndReward() {
  const xg = state.xmasGame;
  if (!xg || xg._rewarded) return;
  xg._rewarded = true;

  const profKey = getActiveProfileKey();
  const alreadyGotChestToday = hasEarnedChristmasChestToday(profKey);
  const p = ensurePlayerStructure(state.stats[profKey]);

  p.stars = (p.stars || 0) + 5;
  p.christmasTreesDone = (p.christmasTreesDone || 0) + 1;
  state.lastPlayedLessonId = "christmas_santa";
  state.lastPlayedSubMode = "christmas_tree_game";

  if (!alreadyGotChestToday) {
    writeChristmasChestEarnedDate(p, profKey);
    p.cups = (p.cups || 0) + 1;
    p.lessonCounts["christmas_santa"] = (p.lessonCounts["christmas_santa"] || 0) + 1;
    state.stats[profKey] = p;
    xg.chestEarnedNow = true;

    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
      advanceDailyQuestProgress(profKey, "rounds", 1);
    }

    const alreadyQueued = state.rewardQueue.some(r => r && r.profKey === profKey && r._xmasDaily);
    if (!alreadyQueued) {
      state.rewardQueue.push({
        profKey,
        _xmasDaily: true,
        achievement: { name: "🎄 Świąteczna Choinka i Mikołaj (1x dziennie)", tier: 2 },
        chestType: "silver"
      });
    }
  } else {
    state.stats[profKey] = p;
    xg.chestEarnedNow = false;
    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
    }
  }

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "christmas_santa");

  const origProcessQueue = window.processNextRewardInQueue;
  window.processNextRewardInQueue = function() {};
  try {
    if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  } finally {
    window.processNextRewardInQueue = origProcessQueue;
  }

  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  renderChristmasGameStage(true);

  const finalPlSpeech = xg.chestEarnedNow
    ? "Wesołych Świąt! Pięknie ubrałeś choinkę, pomalowałeś piernik i ugościłeś Mikołaja! Zdobywasz pięć złotych gwiazdek oraz dzisiejszą srebrną skrzynię!"
    : "Wesołych Świąt! Kolejna piękna choinka gotowa! Zdobywasz pięć złotych gwiazdek, a kolejna skrzynia świąteczna będzie czekać jutro!";

  speakSequence([
    { lang: "en", text: "Merry Christmas! Happy New Year!" },
    { lang: "pl", text: finalPlSpeech }
  ], () => {
    if (state.xmasGame !== xg || xg.stage !== "finale") return;
    const hasPending = (xg.chestEarnedNow && !xg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0);
    if (hasPending) {
      window._xmasChestTimer = setTimeout(() => {
        if (state.xmasGame !== xg || xg.stage !== "finale") return;
        openXmasEarnedChest();
      }, 1100);
    }
  });
}
