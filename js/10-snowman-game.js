/* ============================================================================
   PLIK: js/10-snowman-game.js (CZĘŚĆ 1/2)
   LEKCJA I MINI-GRA: "⛄ ULEP I UBIERZ BAŁWANA!" (KONFIGURACJA, PASEK GÓRNY I SVG)
   ============================================================================ */

(function ensureSnowmanGameStyles() {
  if (document.getElementById("snowmanGameStyles")) return;
  const style = document.createElement("style");
  style.id = "snowmanGameStyles";
  style.textContent = `
    @keyframes snowFallDrop {
      0%   { transform: translateY(-12px) translateX(0px); opacity: 0; }
      15%  { opacity: 0.95; }
      85%  { opacity: 0.95; }
      100% { transform: translateY(255px) translateX(14px); opacity: 0; }
    }
    @keyframes snowmanShiver {
      0%, 100% { transform: translateX(0) rotate(0deg); }
      20% { transform: translateX(-4px) rotate(-1.5deg); }
      40% { transform: translateX(4px) rotate(1.5deg); }
      60% { transform: translateX(-3px) rotate(-1deg); }
      80% { transform: translateX(3px) rotate(1deg); }
    }
    @keyframes snowmanDance {
      0%, 100% { transform: translateY(0) rotate(0deg); }
      25% { transform: translateY(-8px) rotate(-3deg); }
      75% { transform: translateY(-8px) rotate(3deg); }
    }
    @keyframes snowmanPopIn {
      0% { transform: scale(0.35); opacity: 0; }
      70% { transform: scale(1.12); opacity: 1; }
      100% { transform: scale(1); opacity: 1; }
    }
    .snowman-flake { animation: snowFallDrop 3.2s linear infinite; }
    .snowman-shiver { animation: snowmanShiver 0.42s ease-in-out infinite; }
    .snowman-dance { animation: snowmanDance 0.95s ease-in-out infinite; }
    .snowman-pop { animation: snowmanPopIn 0.45s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  `;
  document.head.appendChild(style);
})();

function getCustomSnowmanItemSvg(type, size = "1em") {
  if (type === "buttons") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Buttons">
      <circle cx="32" cy="14" r="8.5" fill="#1e293b" stroke="#475569" stroke-width="2"/>
      <circle cx="29.5" cy="12" r="1.4" fill="#cbd5e1"/><circle cx="34.5" cy="12" r="1.4" fill="#cbd5e1"/>
      <circle cx="29.5" cy="16" r="1.4" fill="#cbd5e1"/><circle cx="34.5" cy="16" r="1.4" fill="#cbd5e1"/>
      <circle cx="32" cy="33" r="8.5" fill="#1e293b" stroke="#475569" stroke-width="2"/>
      <circle cx="29.5" cy="31" r="1.4" fill="#cbd5e1"/><circle cx="34.5" cy="31" r="1.4" fill="#cbd5e1"/>
      <circle cx="29.5" cy="35" r="1.4" fill="#cbd5e1"/><circle cx="34.5" cy="35" r="1.4" fill="#cbd5e1"/>
      <circle cx="32" cy="52" r="8.5" fill="#1e293b" stroke="#475569" stroke-width="2"/>
      <circle cx="29.5" cy="50" r="1.4" fill="#cbd5e1"/><circle cx="34.5" cy="50" r="1.4" fill="#cbd5e1"/>
      <circle cx="29.5" cy="54" r="1.4" fill="#cbd5e1"/><circle cx="34.5" cy="54" r="1.4" fill="#cbd5e1"/>
    </svg>`;
  }
  if (type === "hat") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Hat">
      <rect x="17" y="14" width="30" height="28" rx="9" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
      <rect x="17" y="32" width="30" height="7" fill="#ef4444"/>
      <ellipse cx="32" cy="43" rx="25" ry="6.5" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
    </svg>`;
  }
  if (type === "scarf") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Scarf">
      <rect x="11" y="15" width="42" height="15" rx="7" fill="#16a34a" stroke="#14532d" stroke-width="2.5"/>
      <rect x="20" y="15" width="6" height="15" fill="#86efac"/>
      <rect x="36" y="15" width="6" height="15" fill="#86efac"/>
      <path d="M35 28 L47 28 L52 54 L38 54 Z" fill="#15803d" stroke="#14532d" stroke-width="2.5" stroke-linejoin="round"/>
      <line x1="40" y1="54" x2="39" y2="59" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="45" y1="54" x2="45" y2="59" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
      <line x1="50" y1="54" x2="51" y2="59" stroke="#14532d" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }
  if (type === "eyes") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Eyes">
      <circle cx="21" cy="32" r="11" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="18" cy="28" r="3" fill="#ffffff"/>
      <circle cx="43" cy="32" r="11" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
      <circle cx="40" cy="28" r="3" fill="#ffffff"/>
    </svg>`;
  }
  if (type === "mittens") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Mittens">
      <path d="M10 30 C10 18 27 18 27 30 L27 44 L10 44 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <ellipse cx="28" cy="34" rx="5.5" ry="4" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <rect x="9" y="42" width="19" height="7" rx="3" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/>
      <path d="M37 30 C37 18 54 18 54 30 L54 44 L37 44 Z" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <ellipse cx="36" cy="34" rx="5.5" ry="4" fill="#ef4444" stroke="#991b1b" stroke-width="2.2"/>
      <rect x="36" y="42" width="19" height="7" rx="3" fill="#fef2f2" stroke="#991b1b" stroke-width="2"/>
    </svg>`;
  }
  return "";
}

const SNOWMAN_LESSON_DEF = {
  id: "snowman_winter",
  title: "⛄ Bałwanek i Zima (Snowman)",
  subtitle: "Ulep bałwana, ubierz czapkę, szalik i guziki — losowe zadania zimowe!",
  icon: "⛄🧣",
  color: "from-cyan-400 to-sky-600",
  borderColor: "border-cyan-400",
  type: "vocab",
  items: [
    { en: "Snowman",     pl: "Bałwan",         phonetic: "snołmen",    icon: "⛄",                                      age: [4, 6] },
    { en: "Hat",         pl: "Czapka",         phonetic: "hat",        icon: getCustomSnowmanItemSvg("hat", "1em"),     age: [4, 6] },
    { en: "Scarf",       pl: "Szalik",         phonetic: "skarf",      icon: getCustomSnowmanItemSvg("scarf", "1em"),   age: [4, 6] },
    { en: "Buttons",     pl: "Guziki",         phonetic: "batons",     icon: getCustomSnowmanItemSvg("buttons", "1em"), age: [4, 6] },
    { en: "Eyes",        pl: "Oczy",           phonetic: "ajs",        icon: getCustomSnowmanItemSvg("eyes", "1em"),    age: [4, 6] },
    { en: "Nose",        pl: "Nos",            phonetic: "nołz",       icon: "🥕",                                      age: [4, 6] },
    { en: "It's cold!",  pl: "Jest zimno!",    phonetic: "its kold",   icon: "🥶❄️",                                    age: [4, 6] },
    { en: "Look at me!", pl: "Spójrz na mnie!",phonetic: "luk at mi",  icon: "👀👋",                                    age: [6] },
    { en: "Mittens",     pl: "Rękawiczki",     phonetic: "mitens",     icon: getCustomSnowmanItemSvg("mittens", "1em"), age: [6] },
    { en: "Snowflake",   pl: "Płatek śniegu",  phonetic: "snołflejk",  icon: "❄️",                                      age: [6] }
  ]
};

(function registerSnowmanLessonIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === SNOWMAN_LESSON_DEF.id)) return;
    const pancakesIdx = arr.findIndex(l => l && l.id === "pancakes_cooking");
    const copy = JSON.parse(JSON.stringify(SNOWMAN_LESSON_DEF));
    if (pancakesIdx >= 0) arr.splice(pancakesIdx + 1, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

const _origNormalizeIconV152 = typeof normalizeCustomIconForWord === "function" ? normalizeCustomIconForWord : null;
if (_origNormalizeIconV152) {
  normalizeCustomIconForWord = function(item, inlineEm = false) {
    const res = _origNormalizeIconV152(item, inlineEm);
    if (!res || !res.en) return res;
    const k = String(res.en).trim().toLowerCase();
    if (k === "buttons") res.icon = getCustomSnowmanItemSvg("buttons", "1em");
    else if (k === "hat") res.icon = getCustomSnowmanItemSvg("hat", "1em");
    else if (k === "scarf") res.icon = getCustomSnowmanItemSvg("scarf", "1em");
    else if (k === "mittens") res.icon = getCustomSnowmanItemSvg("mittens", "1em");
    return res;
  };
}

// ------------------------------------------------------------------------
// LIMIT DZIENNY SKRZYNI ZA BAŁWANKA (ŚCISŁY LIMIT: 1 RAZ DZIENNIE NA PROFIL)
// ------------------------------------------------------------------------
function getSnowmanTodayKey() {
  if (typeof getLocalTodayDateStr === "function") return getLocalTodayDateStr();
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function hasEarnedSnowmanChestToday(profKey) {
  if (!profKey) return false;
  const today = getSnowmanTodayKey();
  try {
    if (localStorage.getItem(`akademia_snowman_chest_${profKey}`) === today) return true;
  } catch (e) {}
  if (state.stats && state.stats[profKey]) {
    const p = state.stats[profKey];
    if (p.lastSnowmanChestDate === today) return true;
    if (p.equipped && p.equipped.lastSnowmanChestDate === today) return true;
  }
  return false;
}

function writeSnowmanChestEarnedDate(playerObj, profKey) {
  const today = getSnowmanTodayKey();
  if (playerObj) {
    playerObj.lastSnowmanChestDate = today;
    if (!playerObj.equipped || typeof playerObj.equipped !== "object") playerObj.equipped = {};
    playerObj.equipped.lastSnowmanChestDate = today;
  }
  try {
    localStorage.setItem(`akademia_snowman_chest_${profKey}`, today);
  } catch (e) {}
}

// ------------------------------------------------------------------------
// KONFIGURACJA ELEMENTÓW MINI-GRY "⛄ ULEP I UBIERZ BAŁWANA!"
// ------------------------------------------------------------------------
const SNOWMAN_PARTS_CONFIG = [
  {
    id: "buttons",
    en: "Buttons",
    pl: "Guziki",
    plAcc: "guziki",
    zoneLabelPl: "brzuszek",
    songEn: "These are my buttons! One, two, three!",
    icon: getCustomSnowmanItemSvg("buttons", 50),
    zone: { top: 53, left: 50, w: 28, h: 22 }
  },
  {
    id: "eyes",
    en: "Eyes",
    pl: "Oczy",
    plAcc: "oczy",
    zoneLabelPl: "głowę (oczy)",
    songEn: "These are my eyes!",
    icon: getCustomSnowmanItemSvg("eyes", 50),
    zone: { top: 24, left: 50, w: 24, h: 10 }
  },
  {
    id: "nose",
    en: "Nose",
    pl: "Nos",
    plAcc: "nos",
    zoneLabelPl: "środek buzi",
    songEn: "This is my nose!",
    icon: "🥕",
    zone: { top: 32, left: 50, w: 24, h: 9 }
  },
  {
    id: "hat",
    en: "Hat",
    pl: "Czapka",
    plAcc: "czapkę",
    zoneLabelPl: "czubek głowy",
    songEn: "I wear a hat!",
    icon: getCustomSnowmanItemSvg("hat", 50),
    zone: { top: 6, left: 50, w: 34, h: 17 }
  },
  {
    id: "scarf",
    en: "Scarf",
    pl: "Szalik",
    plAcc: "szalik",
    zoneLabelPl: "szyję",
    songEn: "I wear a scarf!",
    icon: getCustomSnowmanItemSvg("scarf", 50),
    zone: { top: 41, left: 50, w: 34, h: 11 }
  },
  {
    id: "mittens",
    en: "Mittens",
    pl: "Rękawiczki",
    plAcc: "rękawiczki",
    zoneLabelPl: "rączki z patyków",
    songEn: "Brrr, it's cold! Give me mittens!",
    icon: getCustomSnowmanItemSvg("mittens", 50),
    zone: { top: 44, left: 17, w: 24, h: 18 },
    zoneRight: { top: 44, left: 83, w: 24, h: 18 }
  }
];

function stopSnowmanSpeechRec() {
  clearTimeout(window._snowmanMicSafetyTimer);
  window._snowmanMicSafetyTimer = null;
  window._snowmanMicListening = false;
  if (window._snowmanSpeechRec) {
    try { window._snowmanSpeechRec.onresult = null; window._snowmanSpeechRec.onend = null; window._snowmanSpeechRec.onerror = null; } catch (e) {}
    try { window._snowmanSpeechRec.abort(); } catch (e) {}
    window._snowmanSpeechRec = null;
  }
  const voiceBtn = document.getElementById("snowmanVoiceBtn");
  const target = getCurrentSnowmanTarget();
  if (voiceBtn && target) {
    voiceBtn.className = "kid-card mt-3 w-full py-2.5 px-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-xs shadow";
    voiceBtn.textContent = `🎤 Powiedz „${target.en}” do mikrofonu!`;
  }
}

function clearSnowmanTransitionTimers() {
  clearTimeout(window._snowmanStepGuardTimer);
  window._snowmanStepGuardTimer = null;
}

// ------------------------------------------------------------------------
// PODPIĘCIE PASKA GÓRNEGO I STARTU LEKCJI
// ------------------------------------------------------------------------
const _origRenderTopGameBarV152 = typeof renderTopGameBar === "function" ? renderTopGameBar : null;
renderTopGameBar = function(lesson) {
  const inBoss = typeof isAnyBossBattleMode === "function" ? isAnyBossBattleMode() : Boolean(state.isCoopDragonMode);
  if (!state.isExamMode && !state.isHardWordsMode && !inBoss && lesson && lesson.id === "snowman_winter" && state.profile !== "duel") {
    const totalQ = state.roundQuestions.length || 1;
    const isFlashcards = state.currentSubMode === "flashcards";
    const isBuilder = state.currentSubMode === "snowman_builder_game";

    const builderBtn = `<button id="subModeBtn_snowman_builder_game" onclick="startLesson('snowman_winter','snowman_builder_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isBuilder ? 'bg-cyan-600 text-white border-cyan-700' : 'bg-cyan-50 text-cyan-900 border-cyan-300'}">⛄ Ulep Bałwana</button>`;
    const flashBtn = `<button onclick="startFlashcards('snowman_winter')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const quizBtn = `<button onclick="startLesson('snowman_winter','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>`;
    const audioOnlyBtn = `<button onclick="startLesson('snowman_winter','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>`;
    const lettersBtn = `<button onclick="startLesson('snowman_winter','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>`;
    const micBtn = `<button onclick="startLesson('snowman_winter','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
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

    const comboBadge = (state.roundCombo >= 2 && !isFlashcards && !isBuilder)
      ? `<span class="px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs shadow animate-pulse">🔥 Seria x${state.roundCombo}</span>`
      : "";
    const rematchBanner = state.isRematchPhase
      ? `<div class="mb-2 p-2 rounded-2xl bg-indigo-100 border-2 border-indigo-400 text-indigo-950 font-extrabold text-center text-xs shadow-sm uppercase">🦉🎯 Szybka dogrywka! Poprawiamy pomylone słówka (${state.roundIndex + 1}/${totalQ})</div>`
      : "";

    const rightBtn = isFlashcards
      ? `<button onclick="startLesson('snowman_winter','snowman_builder_game')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
      : `<button onclick="stopSnowmanSpeechRec(); clearSnowmanTransitionTimers(); showLessonMenu();" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>`;

    return `
      ${rematchBanner}
      <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-cyan-300 flex flex-col gap-2 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5 items-center">${builderBtn}${flashBtn}${quizBtn}${audioOnlyBtn}${lettersBtn}${micBtn}${tataSwitchBar}</div>
          ${rightBtn}
        </div>
        ${(!isBuilder && !isFlashcards) ? `<div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100"><span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}${comboBadge}</div>` : ""}
      </div>
    `;
  }
  return _origRenderTopGameBarV152 ? _origRenderTopGameBarV152(lesson) : "";
};

const _origStartLessonV152 = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  stopSnowmanSpeechRec();
  clearSnowmanTransitionTimers();
  if (lessonId === "snowman_winter" && state.profile !== "duel") {
    if (!subMode || subMode === "snowman_builder_game") {
      return startSnowmanBuilderGame();
    }
  }
  return _origStartLessonV152 ? _origStartLessonV152(lessonId, subMode) : undefined;
};

// ------------------------------------------------------------------------
// SILNIK MINI-GRY: "⛄ ULEP I UBIERZ BAŁWANA!" (4 OPCJE IGORA + LOSOWOŚĆ)
// ------------------------------------------------------------------------
function startSnowmanBuilderGame() {
  stopSnowmanSpeechRec();
  clearSnowmanTransitionTimers();
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);
  state.currentLessonId = "snowman_winter";
  state.lastPlayedLessonId = "snowman_winter";
  state.currentSubMode = "snowman_builder_game";
  state.lastPlayedSubMode = "snowman_builder_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const isIgor = isEffectiveIgorMode("snowman_winter");
  const baseParts = isIgor
    ? ["buttons", "eyes", "nose", "hat", "scarf"]
    : ["buttons", "eyes", "nose", "hat", "scarf", "mittens"];

  const stepOrder = shuffleArray(baseParts);
  const hubertTrayOrder = shuffleArray(SNOWMAN_PARTS_CONFIG.map(p => p.id));

  state.snowmanGame = {
    stage: "roll",         // roll -> dress -> cold -> finale
    snowballs: 0,          // 0..3
    order: stepOrder,
    hubertTrayOrder,
    stepIdx: 0,
    placed: [],
    holdingId: "",
    zoneMistakes: 0,
    trayChoicesIds: [],
    coldClicks: 0,
    highlightPart: "",
    chestEarnedNow: false,
    chestOpened: false,
    _rewarded: false,
    _transitioning: false
  };

  renderSnowmanBuilderStage(false);
}

function getCurrentSnowmanTarget() {
  const sg = state.snowmanGame;
  if (!sg || sg.stepIdx >= sg.order.length) return null;
  const targetId = sg.order[sg.stepIdx];
  return SNOWMAN_PARTS_CONFIG.find(p => p.id === targetId) || null;
}

function prepareSnowmanTrayChoices() {
  const sg = state.snowmanGame;
  const target = getCurrentSnowmanTarget();
  if (!sg || !target) return [];
  const isIgor = isEffectiveIgorMode("snowman_winter");

  if (!isIgor) {
    const orderIds = Array.isArray(sg.hubertTrayOrder) && sg.hubertTrayOrder.length === SNOWMAN_PARTS_CONFIG.length
      ? sg.hubertTrayOrder
      : SNOWMAN_PARTS_CONFIG.map(p => p.id);
    return orderIds.map(id => SNOWMAN_PARTS_CONFIG.find(p => p.id === id)).filter(Boolean);
  }

  // Igor: dokładnie 4 losowe opcje (szukany + 3 inne)
  if (!Array.isArray(sg.trayChoicesIds) || !sg.trayChoicesIds.includes(target.id) || sg.trayChoicesIds.length !== 4) {
    const others = shuffleArray(SNOWMAN_PARTS_CONFIG.filter(p => p.id !== target.id)).slice(0, 3);
    sg.trayChoicesIds = shuffleArray([target.id, ...others.map(o => o.id)]);
  }
  return sg.trayChoicesIds.map(id => SNOWMAN_PARTS_CONFIG.find(p => p.id === id)).filter(Boolean);
}

function buildInteractiveSnowmanSvg(sg) {
  const placed = new Set(sg.placed || []);
  const balls = sg.stage === "roll" ? sg.snowballs : 3;
  const hl = sg.highlightPart || "";
  const glow = (partId) => hl === partId ? `filter="drop-shadow(0 0 10px #f59e0b)"` : "";
  const animCls = sg.stage === "cold" ? "snowman-shiver" : (sg.stage === "finale" ? "snowman-dance" : "");

  return `
    <svg viewBox="0 0 240 270" class="w-full h-full select-none ${animCls}">
      <defs>
        <linearGradient id="snowSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#bae6fd"/>
          <stop offset="70%" stop-color="#e0f2fe"/>
          <stop offset="100%" stop-color="#f8fafc"/>
        </linearGradient>
      </defs>
      <rect x="0" y="0" width="240" height="270" rx="22" fill="url(#snowSkyGrad)"/>
      <polygon points="28,175 10,222 46,222" fill="#64748b" opacity="0.35"/>
      <polygon points="212,170 192,222 232,222" fill="#64748b" opacity="0.35"/>
      <ellipse cx="120" cy="252" rx="135" ry="34" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>

      ${balls >= 1 ? `<circle cx="120" cy="204" r="46" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5" class="snowman-pop"/>` : ""}

      ${balls >= 2 ? `
        <g class="snowman-pop">
          <path d="M84 136 L34 114 M48 120 L38 104 M46 119 L30 124" stroke="#78350f" stroke-width="5" stroke-linecap="round" fill="none"/>
          <path d="M156 136 L206 114 M192 120 L202 104 M194 119 L210 124" stroke="#78350f" stroke-width="5" stroke-linecap="round" fill="none"/>
          <circle cx="120" cy="144" r="36" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
        </g>
      ` : ""}

      ${balls >= 3 ? `
        <g class="snowman-pop">
          <circle cx="120" cy="84" r="29" fill="#ffffff" stroke="#94a3b8" stroke-width="2.5"/>
          <circle cx="108" cy="95" r="2.2" fill="#334155"/>
          <circle cx="114" cy="99" r="2.2" fill="#334155"/>
          <circle cx="120" cy="101" r="2.2" fill="#334155"/>
          <circle cx="126" cy="99" r="2.2" fill="#334155"/>
          <circle cx="132" cy="95" r="2.2" fill="#334155"/>
        </g>
      ` : ""}

      ${placed.has("buttons") ? `
        <g ${glow("buttons")} class="snowman-pop">
          <circle cx="120" cy="128" r="6" fill="#1e293b"/>
          <circle cx="120" cy="145" r="6" fill="#1e293b"/>
          <circle cx="120" cy="162" r="6" fill="#1e293b"/>
        </g>
      ` : ""}

      ${placed.has("eyes") ? `
        <g ${glow("eyes")} class="snowman-pop">
          <circle cx="110" cy="77" r="5.2" fill="#1e293b"/>
          <circle cx="108.5" cy="75.5" r="1.6" fill="#ffffff"/>
          <circle cx="130" cy="77" r="5.2" fill="#1e293b"/>
          <circle cx="128.5" cy="75.5" r="1.6" fill="#ffffff"/>
        </g>
      ` : ""}

      ${placed.has("nose") ? `
        <g ${glow("nose")} class="snowman-pop">
          <polygon points="120,82 120,92 85,88" fill="#f97316" stroke="#c2410c" stroke-width="1.8" stroke-linejoin="round"/>
        </g>
      ` : ""}

      ${placed.has("scarf") ? `
        <g ${glow("scarf")} class="snowman-pop">
          <rect x="92" y="106" width="56" height="13" rx="6" fill="#16a34a" stroke="#14532d" stroke-width="2"/>
          <rect x="102" y="106" width="6" height="13" fill="#86efac"/>
          <rect x="117" y="106" width="6" height="13" fill="#86efac"/>
          <path d="M132 117 L145 117 L153 148 L138 148 Z" fill="#15803d" stroke="#14532d" stroke-width="2" stroke-linejoin="round"/>
        </g>
      ` : ""}

      ${placed.has("hat") ? `
        <g ${glow("hat")} class="snowman-pop">
          <rect x="97" y="23" width="46" height="32" rx="11" fill="#334155" stroke="#0f172a" stroke-width="2.5"/>
          <rect x="97" y="43" width="46" height="7" fill="#ef4444"/>
          <ellipse cx="120" cy="56" rx="34" ry="7" fill="#1e293b" stroke="#0f172a" stroke-width="2.5"/>
        </g>
      ` : ""}

      ${placed.has("mittens") ? `
        <g ${glow("mittens")} class="snowman-pop">
          <circle cx="34" cy="113" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <ellipse cx="44" cy="117" rx="5.5" ry="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
          <circle cx="206" cy="113" r="12" fill="#ef4444" stroke="#991b1b" stroke-width="2"/>
          <ellipse cx="196" cy="117" rx="5.5" ry="4" fill="#ef4444" stroke="#991b1b" stroke-width="1.8"/>
        </g>
      ` : ""}
    </svg>
  `;
}
/* ============================================================================
   PLIK: js/10-snowman-game.js (CZĘŚĆ 2/2)
   ETAPY LEPIENIA, UBIERANIA, ROZGRZEWANIA, FINAŁ I ODZNAKI ZA BAŁWANKA
   ============================================================================ */

function buildFallingSnowOverlayHtml() {
  const flakes = [
    { left: 8, delay: 0.0, size: 16 }, { left: 20, delay: 0.9, size: 14 },
    { left: 34, delay: 1.7, size: 18 }, { left: 48, delay: 0.4, size: 15 },
    { left: 62, delay: 1.3, size: 17 }, { left: 76, delay: 2.1, size: 14 },
    { left: 88, delay: 0.7, size: 16 }
  ];
  return `<div class="absolute inset-0 pointer-events-none overflow-hidden z-30">
    ${flakes.map(f => `<span class="snowman-flake absolute top-0" style="left:${f.left}%; animation-delay:${f.delay}s; font-size:${f.size}px;">❄️</span>`).join("")}
  </div>`;
}

function getSnowmanDailyChestBadgeHtml() {
  const profKey = getActiveProfileKey();
  const alreadyEarned = hasEarnedSnowmanChestToday(profKey);
  return alreadyEarned
    ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] border border-slate-300">✅ Skrzynia za bałwanka dziś odebrana (jutro kolejna)</span>`
    : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] border border-amber-400">🎁 Dzisiejsza skrzynia za bałwanka: 1/1 dostępna!</span>`;
}

function replaySnowmanPrompt() {
  const sg = state.snowmanGame;
  if (!sg || sg._transitioning) return;
  stopSnowmanSpeechRec();
  if (sg.stage === "roll") {
    speakSequence([{ lang: "pl", text: "Ulep bałwanka! Kliknij w śnieg trzy razy!" }, { lang: "en", text: "Let's build a snowman!" }]);
  } else if (sg.stage === "dress") {
    const target = getCurrentSnowmanTarget();
    if (!target) return;
    if (sg.holdingId === target.id) {
      speakSequence([{ lang: "en", text: target.en }, { lang: "pl", text: `Masz już ${target.plAcc}! Kliknij na bałwanku, gdzie to założyć!` }]);
    } else {
      speakSequence([{ lang: "en", text: target.songEn }]);
    }
  } else if (sg.stage === "cold") {
    speakSequence([{ lang: "en", text: "Brrr! It's cold!" }, { lang: "pl", text: "Bałwankowi jest zimno! Kliknij trzy razy przycisk rozgrzewki!" }]);
  }
}

function renderSnowmanBuilderStage(skipSpeech = false) {
  const activeLesson = state.lessons.find(l => l.id === "snowman_winter") || SNOWMAN_LESSON_DEF;
  const sg = state.snowmanGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !sg) return;

  // ETAP 1: LEPIENIE 3 KUL ŚNIEŻNYCH
  if (sg.stage === "roll") {
    const nextNum = sg.snowballs + 1;
    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-cyan-400 p-4 md:p-6 text-center max-w-2xl mx-auto">
        <div class="flex flex-wrap items-center justify-center gap-2 mb-2">
          <span class="px-3 py-1 rounded-full bg-cyan-100 text-cyan-900 font-extrabold text-xs">
            ⛄ Etap 1/3: Lepimy Bałwanka! (Kule: ${sg.snowballs}/3)
          </span>
          ${getSnowmanDailyChestBadgeHtml()}
        </div>
        <div class="bg-cyan-50 p-3 rounded-2xl border-2 border-cyan-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="replaySnowmanPrompt()" class="kid-card w-12 h-12 rounded-2xl bg-cyan-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">"Let's build a snowman!"</div>
            <div class="text-xs font-bold text-slate-600">
              ${sg.snowballs >= 3
                ? "Brawo! Bałwanek ulepiony — zaraz go ubierzemy!"
                : `Kliknij śnieżną polanę, żeby ulepić ${nextNum === 1 ? "pierwszą (dużą)" : nextNum === 2 ? "drugą (środkową)" : "trzecią (głowę)"} kulę!`}
            </div>
          </div>
        </div>

        <div onclick="rollNextSnowball()" class="kid-card cursor-pointer relative mx-auto rounded-3xl border-4 border-cyan-300 shadow-lg overflow-hidden" style="width: 240px; height: 270px;">
          ${buildInteractiveSnowmanSvg(sg)}
          ${buildFallingSnowOverlayHtml()}
        </div>

        <button onclick="rollNextSnowball()" ${sg._transitioning ? "disabled" : ""} class="kid-card mt-4 w-full max-w-sm py-3.5 rounded-2xl bg-gradient-to-r from-cyan-500 to-sky-600 hover:from-cyan-600 hover:to-sky-700 text-white font-extrabold text-lg shadow-lg">
          ${sg.snowballs >= 3 ? "⛄ Przechodzimy do ubierania..." : `⚪ Ulep kulę śnieżną! (${sg.snowballs}/3)`}
        </button>
      </div>
    `;
    if (!skipSpeech) {
      speakSequence([
        { lang: "en", text: "Let's build a snowman!" },
        { lang: "pl", text: "Zaczynamy zabawę! Kliknij w śnieg trzy razy, żeby ulepić bałwanka!" }
      ]);
    }
    return;
  }

  // ETAP 2: WYBIERANIE I ZAKŁADANIE ELEMENTÓW (IGOR 4 OPCJE / HUBERT 6 OPCJI)
  if (sg.stage === "dress") {
    const target = getCurrentSnowmanTarget();
    if (!target) {
      sg.stage = "cold";
      return renderSnowmanBuilderStage(false);
    }
    const isIgor = isEffectiveIgorMode("snowman_winter");
    const isHoldingTarget = !sg._transitioning && sg.holdingId === target.id;
    const trayItems = prepareSnowmanTrayChoices();
    const showHintGlow = isHoldingTarget && sg.zoneMistakes >= 1;
    const trayGridCols = isIgor ? "grid-cols-2" : "grid-cols-3";

    const zonesHtml = isHoldingTarget
      ? sg.order.filter(id => !sg.placed.includes(id)).map(id => {
          const cfg = SNOWMAN_PARTS_CONFIG.find(p => p.id === id);
          if (!cfg || !cfg.zone) return "";
          const isTargetZone = cfg.id === target.id;
          const cls = (showHintGlow && isTargetZone)
            ? "border-amber-500 bg-amber-300/55 ring-4 ring-amber-400 animate-pulse"
            : "border-cyan-600/80 bg-cyan-200/35 hover:bg-cyan-300/55";

          let html = `
            <div onclick="placeItemOnSnowmanZone('${cfg.id}')"
                 ondragover="event.preventDefault(); this.classList.add('bg-amber-300/60');"
                 ondragleave="this.classList.remove('bg-amber-300/60');"
                 ondrop="event.preventDefault(); placeItemOnSnowmanZone('${cfg.id}');"
                 class="snowman-drop-zone absolute -translate-x-1/2 cursor-pointer rounded-xl border-2 border-dashed ${cls} flex items-center justify-center transition-colors z-40"
                 style="top:${cfg.zone.top}%; left:${cfg.zone.left}%; width:${cfg.zone.w}%; height:${cfg.zone.h}%;"
                 title="${cfg.zoneLabelPl}">
              <span class="text-xs font-extrabold text-cyan-950 drop-shadow-sm">➕</span>
            </div>
          `;
          if (cfg.zoneRight) {
            html += `
              <div onclick="placeItemOnSnowmanZone('${cfg.id}')"
                   ondragover="event.preventDefault();"
                   ondrop="event.preventDefault(); placeItemOnSnowmanZone('${cfg.id}');"
                   class="snowman-drop-zone absolute -translate-x-1/2 cursor-pointer rounded-xl border-2 border-dashed ${cls} flex items-center justify-center transition-colors z-40"
                   style="top:${cfg.zoneRight.top}%; left:${cfg.zoneRight.left}%; width:${cfg.zoneRight.w}%; height:${cfg.zoneRight.h}%;"
                   title="${cfg.zoneLabelPl}">
                <span class="text-xs font-extrabold text-cyan-950 drop-shadow-sm">➕</span>
              </div>
            `;
          }
          return html;
        }).join("")
      : "";

    const rightPanelHtml = sg._transitioning
      ? `<div class="p-5 rounded-3xl bg-emerald-50 border-3 border-emerald-400 shadow-md space-y-2">
           <div class="text-5xl pop-correct">🌟</div>
           <div class="text-lg font-extrabold text-emerald-900">Brawo! Założono: ${target.pl} (${target.en})!</div>
           <div class="text-xs font-bold text-slate-600">Zaraz pojawi się kolejny element...</div>
         </div>`
      : (isHoldingTarget ? `
          <div class="p-4 rounded-3xl bg-emerald-50 border-3 border-emerald-400 shadow-md space-y-2">
            <div class="text-xs font-extrabold uppercase text-emerald-900">✋ Masz już w ręce:</div>
            <div class="text-5xl my-1 flex justify-center">${target.icon}</div>
            <div class="text-lg font-extrabold text-emerald-950">${target.en} (${target.pl})</div>
            <p class="text-xs font-bold text-slate-600">Kliknij teraz przerywaną ramkę <strong>➕</strong> we właściwym miejscu na bałwanku!</p>
          </div>
        ` : `
          <div class="text-xs font-extrabold uppercase text-sky-900 mb-2">🎒 Krok 1: Posłuchaj po angielsku i wybierz z półki:</div>
          <div class="grid ${trayGridCols} gap-2.5">
            ${trayItems.map(item => {
              const alreadyDone = sg.placed.includes(item.id);
              return `
                <button type="button" onclick="pickSnowmanTrayItem('${item.id}')" ${alreadyDone ? "disabled" : ""}
                  class="kid-card rounded-2xl border-3 ${alreadyDone ? 'border-emerald-300 bg-emerald-50 opacity-45 cursor-not-allowed' : 'border-sky-300 bg-slate-50 hover:bg-sky-50 hover:border-sky-500'} p-3 shadow-sm flex flex-col items-center justify-center">
                  <span class="text-4xl h-12 flex items-center justify-center">${item.icon}</span>
                  <span class="font-extrabold text-xs text-slate-900 mt-1">${item.en}</span>
                  ${alreadyDone ? `<span class="text-[9px] font-extrabold text-emerald-700">✓ Założone</span>` : `<span class="text-[10px] font-bold text-slate-500">Wybierz</span>`}
                </button>
              `;
            }).join("")}
          </div>
          <button id="snowmanVoiceBtn" type="button" onclick="voicePickSnowmanItem()" class="kid-card mt-3 w-full py-2.5 px-3 rounded-2xl ${window._snowmanMicListening ? 'bg-emerald-600 hover:bg-emerald-700' : 'bg-rose-500 hover:bg-rose-600'} text-white font-extrabold text-xs shadow">
            ${window._snowmanMicListening ? `🔴 Słucham... Mów „${target.en}” (albo kliknij obrazek powyżej)` : `🎤 Powiedz „${target.en}” do mikrofonu!`}
          </button>
        `);

    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-sky-400 p-4 md:p-5 text-center max-w-4xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="px-3 py-1 rounded-full bg-sky-100 text-sky-900 font-extrabold text-xs">
            🧣🎩 Etap 2/3: Ubieramy Bałwanka (${sg.stepIdx + 1}/${sg.order.length})
          </span>
          <div class="flex flex-wrap items-center gap-1.5">
            ${getSnowmanDailyChestBadgeHtml()}
            <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold text-xs">
              ${isIgor ? "👦 Tryb Igora (4 opcje)" : "🧑 Tryb Huberta (6 opcji)"}
            </span>
          </div>
        </div>

        <div class="bg-sky-50 p-3 rounded-2xl border-2 border-sky-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="replaySnowmanPrompt()" class="kid-card w-12 h-12 rounded-2xl bg-sky-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">"${target.songEn}"</div>
            <div class="text-xs font-bold ${isHoldingTarget ? 'text-emerald-700' : 'text-slate-600'}">
              ${isHoldingTarget
                ? `✅ Trzymasz: ${target.pl} (${target.en})! Kliknij na bałwanku, gdzie to założyć!`
                : `🎧 Posłuchaj po angielsku i wskaż właściwą rzecz na półce!`}
            </div>
          </div>
        </div>

        <div id="snowmanFeedback" class="min-h-[30px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>

        <div class="flex flex-col md:flex-row items-center justify-center gap-5">
          <div id="snowmanCanvasBox" class="relative shrink-0 rounded-3xl border-4 ${isHoldingTarget ? 'border-emerald-400 ring-4 ring-emerald-200' : 'border-cyan-300'} shadow-inner overflow-hidden" style="width: 240px; height: 270px;">
            ${buildInteractiveSnowmanSvg(sg)}
            ${zonesHtml}
          </div>
          <div class="flex-1 w-full max-w-md">${rightPanelHtml}</div>
        </div>
      </div>
    `;

    if (!skipSpeech) {
      speakSequence([{ lang: "en", text: target.songEn }]);
    }
    return;
  }

  // ETAP 3: BRRR... IT'S COLD!
  if (sg.stage === "cold") {
    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-indigo-400 p-4 md:p-6 text-center max-w-2xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-indigo-100 text-indigo-900 font-extrabold text-xs mb-2">
          🥶❄️ Etap 3/3: Zrobiło się bardzo zimno!
        </div>
        <div class="bg-indigo-50 p-3 rounded-2xl border-2 border-indigo-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="replaySnowmanPrompt()" class="kid-card w-12 h-12 rounded-2xl bg-indigo-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-xl md:text-2xl font-extrabold text-slate-900">"Brrr... It's cold!"</div>
            <div class="text-xs font-bold text-slate-600">Bałwankowi jest zimno! Przytul go i rozgrzej 3 razy (${sg.coldClicks}/3)!</div>
          </div>
        </div>

        <div class="relative mx-auto rounded-3xl border-4 border-indigo-300 shadow-lg overflow-hidden" style="width: 240px; height: 270px;">
          ${buildInteractiveSnowmanSvg(sg)}
          ${buildFallingSnowOverlayHtml()}
        </div>

        <button onclick="warmUpSnowmanClick()" class="kid-card mt-4 w-full max-w-sm py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-amber-950 font-extrabold text-lg shadow-lg border-2 border-amber-600">
          🤗 Rozgrzej Bałwanka! (${sg.coldClicks}/3)
        </button>
      </div>
    `;
    if (!skipSpeech) {
      speakSequence([
        { lang: "en", text: "Brrr! It's cold!" },
        { lang: "pl", text: "Ojej, jest zimno! Kliknij trzy razy przycisk pod bałwankiem, żeby go przytulić i rozgrzać!" }
      ]);
    }
    return;
  }

  // ETAP 4: FINAŁ "LOOK AT ME!" + ŚCISŁY LIMIT 1 SKRZYNI DZIENNIE
  if (sg.stage === "finale") {
    const chestBannerHtml = sg.chestEarnedNow
      ? `<div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-xs md:text-sm font-extrabold text-amber-950">
           🎁 Nagroda dnia za ulepienie bałwanka (1/1 dziś): zdobywasz <strong>📦 Brązową Skrzynię</strong> oraz <strong>+5 ⭐</strong>!
         </div>`
      : `<div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs md:text-sm font-bold text-sky-950">
           ℹ️ Dzisiejsza skrzynia za ulepienie bałwanka (1/1) została już zdobyta! W nagrodę dostajesz <strong>+5 ⭐</strong> — kolejna skrzynia za bałwanka czeka jutro!
         </div>`;

    const hasPendingBtn = (sg.chestEarnedNow && !sg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && !sg.chestOpened);

    mc.innerHTML = `
      ${renderTopGameBar(activeLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 p-5 md:p-6 text-center max-w-xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs mb-2">
          🎉🏆 Bałwanek gotowy! +5 ⭐!
        </div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-sky-950 mb-2">"I'm a little snowman! Look at me!"</h2>

        <div id="snowmanFinaleBox" class="relative mx-auto my-3 rounded-3xl border-4 border-amber-300 shadow-lg overflow-hidden" style="width: 240px; height: 270px;">
          ${buildInteractiveSnowmanSvg(sg)}
          ${buildFallingSnowOverlayHtml()}
        </div>

        ${chestBannerHtml}

        <div class="flex flex-col gap-2">
          ${hasPendingBtn ? `
            <button id="snowmanOpenChestBtn" onclick="openSnowmanEarnedChest()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg">
              🎁 Otwórz Zimową Skrzynię!
            </button>
          ` : ""}
          <div class="grid grid-cols-2 gap-2">
            <button onclick="startSnowmanBuilderGame()" class="kid-card py-3 rounded-2xl bg-cyan-500 hover:bg-cyan-600 text-white font-extrabold text-sm shadow">🔄 Ulep jeszcze raz</button>
            <button onclick="startLesson('snowman_winter','listen_pick')" class="kid-card py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow">👂 Zagraj w Quiz</button>
          </div>
          <button onclick="clearSnowmanTransitionTimers(); showLessonMenu();" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">🏠 Wróć do Lekcji</button>
        </div>
      </div>
    `;
  }
}

function rollNextSnowball() {
  const sg = state.snowmanGame;
  if (!sg || sg.stage !== "roll" || sg._transitioning) return;
  sg.snowballs++;
  playEffect(sg.snowballs >= 3 ? "success" : "beep");

  const words = ["One!", "Two!", "Three! I'm a little snowman! Look at me!"];
  if (sg.snowballs >= 3) {
    sg._transitioning = true;
    renderSnowmanBuilderStage(true);

    let moved = false;
    const goToDress = () => {
      if (moved || !state.snowmanGame || state.snowmanGame !== sg) return;
      moved = true;
      clearSnowmanTransitionTimers();
      sg._transitioning = false;
      sg.stage = "dress";
      renderSnowmanBuilderStage(false);
    };

    speakSequence([
      { lang: "en", text: words[2] },
      { lang: "pl", text: "Brawo! Bałwanek ulepiony! Teraz posłuchaj po angielsku i ubierz bałwanka!" }
    ], goToDress);

    window._snowmanStepGuardTimer = setTimeout(goToDress, 7500);
  } else {
    renderSnowmanBuilderStage(true);
    speakSequence([{ lang: "en", text: words[sg.snowballs - 1] }]);
  }
}

function pickSnowmanTrayItem(itemId) {
  stopSnowmanSpeechRec();
  const sg = state.snowmanGame;
  const target = getCurrentSnowmanTarget();
  if (!sg || !target || sg._transitioning || sg.holdingId === target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const chosen = SNOWMAN_PARTS_CONFIG.find(p => p.id === itemId);
  const fb = document.getElementById("snowmanFeedback");

  if (itemId === target.id) {
    sg.holdingId = target.id;
    sg.zoneMistakes = 0;
    playEffect("success");
    renderSnowmanBuilderStage(true);
    const fbAfter = document.getElementById("snowmanFeedback");
    if (fbAfter) fbAfter.innerHTML = `<span class="text-emerald-600">✅ Super! ${target.en} to ${target.pl}! Kliknij właściwe miejsce na bałwanku!</span>`;
    speakSequence([
      { lang: "en", text: target.en },
      { lang: "pl", text: `Super! To ${target.pl}! Teraz kliknij na bałwanku, gdzie założyć ${target.plAcc}!` }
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

function voicePickSnowmanItem() {
  const sg = state.snowmanGame;
  const target = getCurrentSnowmanTarget();
  if (!sg || !target || sg._transitioning || sg.holdingId === target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  if (window._snowmanMicListening) {
    stopSnowmanSpeechRec();
    renderSnowmanBuilderStage(true);
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("snowmanFeedback");
  if (!SpeechRec) {
    if (fb) fb.innerHTML = `<span class="text-amber-700">Brak obsługi mikrofonu — kliknij obrazek na półce!</span>`;
    return;
  }

  stopSnowmanSpeechRec();
  cancelAllSpeechAndTimers();
  playEffect("beep");

  window._snowmanMicListening = true;
  const voiceBtn = document.getElementById("snowmanVoiceBtn");
  if (voiceBtn) {
    voiceBtn.className = "kid-card mt-3 w-full py-2.5 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow";
    voiceBtn.textContent = `🔴 Słucham... Mów „${target.en}” (albo kliknij obrazek powyżej)`;
  }
  if (fb) fb.innerHTML = `<span class="text-emerald-700">🎙️ SŁUCHAM! Powiedz <strong>„${target.en}”</strong> albo kliknij obrazek powyżej!</span>`;

  let done = false;
  setTimeout(() => {
    if (!window._snowmanMicListening || !state.snowmanGame || state.snowmanGame !== sg || sg.holdingId === target.id) return;
    try {
      const rec = new SpeechRec();
      window._snowmanSpeechRec = rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.continuous = false;
      rec.maxAlternatives = 10;

      rec.onresult = (e) => {
        if (done) return;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          for (let a = 0; a < e.results[i].length; a++) {
            const heard = (e.results[i][a].transcript || "").trim();
            if (typeof isSpeechMatchForWord === "function" && isSpeechMatchForWord(heard, target.en)) {
              done = true;
              stopSnowmanSpeechRec();
              setTimeout(() => pickSnowmanTrayItem(target.id), 140);
              return;
            }
          }
        }
      };

      rec.onerror = () => {
        if (done) return;
        done = true;
        stopSnowmanSpeechRec();
        if (state.snowmanGame === sg && sg.holdingId !== target.id) {
          renderSnowmanBuilderStage(true);
          const fbNow = document.getElementById("snowmanFeedback");
          if (fbNow) fbNow.innerHTML = `<span class="text-amber-700">🎧 Mikrofon nie zadziałał — kliknij obrazek „${target.en}” powyżej!</span>`;
        }
      };

      rec.onend = () => {
        if (done) return;
        done = true;
        stopSnowmanSpeechRec();
        if (state.snowmanGame === sg && sg.holdingId !== target.id) {
          renderSnowmanBuilderStage(true);
          const fbNow = document.getElementById("snowmanFeedback");
          if (fbNow) fbNow.innerHTML = `<span class="text-amber-700">🎧 Spróbuj jeszcze raz albo po prostu kliknij obrazek „${target.en}”!</span>`;
        }
      };

      rec.start();
      window._snowmanMicSafetyTimer = setTimeout(() => {
        if (!done) {
          try { rec.stop(); } catch (err) {}
        }
      }, 6500);
    } catch (e) {
      stopSnowmanSpeechRec();
      renderSnowmanBuilderStage(true);
    }
  }, 160);
}

function placeItemOnSnowmanZone(zoneId) {
  stopSnowmanSpeechRec();
  const sg = state.snowmanGame;
  const target = getCurrentSnowmanTarget();
  if (!sg || !target || sg._transitioning || sg.holdingId !== target.id) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const canvasBox = document.getElementById("snowmanCanvasBox");

  if (zoneId === target.id) {
    sg._transitioning = true;
    sg.placed.push(target.id);
    sg.holdingId = "";
    sg.zoneMistakes = 0;
    sg.trayChoicesIds = [];
    playEffect("success");

    renderSnowmanBuilderStage(true);
    const fbAfter = document.getElementById("snowmanFeedback");
    if (fbAfter) fbAfter.innerHTML = `<span class="text-emerald-600">🌟 Brawo! Założono: ${target.pl} (${target.en})!</span>`;

    const finishedAll = (sg.stepIdx + 1) >= sg.order.length;
    let advanced = false;
    const goNextStep = () => {
      if (advanced || !state.snowmanGame || state.snowmanGame !== sg) return;
      advanced = true;
      clearSnowmanTransitionTimers();
      sg._transitioning = false;
      sg.stepIdx++;
      if (finishedAll) sg.stage = "cold";
      renderSnowmanBuilderStage(false);
    };

    speakSequence([
      { lang: "en", text: target.songEn },
      { lang: "pl", text: finishedAll ? "Super! Bałwanek ma już wszystko! Zobacz, zaczyna padać śnieg!" : `Świetnie! ${target.pl} na swoim miejscu!` }
    ], goNextStep);

    window._snowmanStepGuardTimer = setTimeout(goNextStep, 7500);
  } else {
    sg.zoneMistakes++;
    playEffect("wrong");
    if (canvasBox) {
      canvasBox.classList.add("shake-wrong");
      setTimeout(() => canvasBox.classList.remove("shake-wrong"), 500);
    }
    const wrongCfg = SNOWMAN_PARTS_CONFIG.find(p => p.id === zoneId);
    renderSnowmanBuilderStage(true);
    const fbAfter = document.getElementById("snowmanFeedback");
    if (fbAfter) fbAfter.innerHTML = `<span class="text-rose-600">❌ To jest ${wrongCfg ? wrongCfg.zoneLabelPl : "inne miejsce"}! Gdzie zakładamy ${target.plAcc}?</span>`;
    speakSequence([{ lang: "pl", text: `Oj nie, to jest ${wrongCfg ? wrongCfg.zoneLabelPl : "inne miejsce"}! Podpowiadam ramką — kliknij, gdzie założyć ${target.plAcc}!` }]);
  }
}

function warmUpSnowmanClick() {
  const sg = state.snowmanGame;
  if (!sg || sg.stage !== "cold" || sg._transitioning || sg._rewarded) return;
  sg.coldClicks++;
  playEffect(sg.coldClicks >= 3 ? "fanfare" : "beep");

  if (sg.coldClicks >= 3) {
    sg.stage = "finale";
    finishSnowmanBuilderAndReward();
  } else {
    renderSnowmanBuilderStage(true);
    speakSequence([{ lang: "en", text: sg.coldClicks === 1 ? "Brrr! It's cold!" : "Look at me!" }]);
  }
}

function openSnowmanEarnedChest() {
  clearTimeout(window._snowmanChestTimer);
  window._snowmanChestTimer = null;
  const sg = state.snowmanGame;
  if (!sg || sg.chestOpened) return;
  const modal = document.getElementById("rewardPopupModal");
  const isModalOpen = modal && !modal.classList.contains("hidden");
  if (isModalOpen) return;

  sg.chestOpened = true;
  const btn = document.getElementById("snowmanOpenChestBtn");
  if (btn) btn.classList.add("hidden");

  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && typeof processNextRewardInQueue === "function") {
    processNextRewardInQueue();
  }
}

function finishSnowmanBuilderAndReward() {
  const sg = state.snowmanGame;
  if (!sg || sg._rewarded) return;
  sg._rewarded = true;

  const profKey = getActiveProfileKey();
  const alreadyGotChestToday = hasEarnedSnowmanChestToday(profKey);
  const p = ensurePlayerStructure(state.stats[profKey]);

  p.stars = (p.stars || 0) + 5;
  p.snowmenBuilt = (p.snowmenBuilt || 0) + 1;
  state.lastPlayedLessonId = "snowman_winter";
  state.lastPlayedSubMode = "snowman_builder_game";

  if (!alreadyGotChestToday) {
    writeSnowmanChestEarnedDate(p, profKey);
    p.cups = (p.cups || 0) + 1;
    p.lessonCounts["snowman_winter"] = (p.lessonCounts["snowman_winter"] || 0) + 1;
    state.stats[profKey] = p;
    sg.chestEarnedNow = true;

    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
      advanceDailyQuestProgress(profKey, "rounds", 1);
    }

    const alreadyQueued = state.rewardQueue.some(r => r && r.profKey === profKey && r._snowmanDaily);
    if (!alreadyQueued) {
      state.rewardQueue.push({
        profKey,
        _snowmanDaily: true,
        achievement: { name: "⛄ Zimowy Bałwanek (1x dziennie)", tier: 1 },
        chestType: "bronze"
      });
    }
  } else {
    state.stats[profKey] = p;
    sg.chestEarnedNow = false;
    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
    }
  }

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "snowman_winter");

  const origProcessQueue = window.processNextRewardInQueue;
  window.processNextRewardInQueue = function() {};
  try {
    if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  } finally {
    window.processNextRewardInQueue = origProcessQueue;
  }

  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  renderSnowmanBuilderStage(true);

  const setHl = (partId) => {
    if (!state.snowmanGame || state.snowmanGame.stage !== "finale") return;
    state.snowmanGame.highlightPart = partId;
    const box = document.getElementById("snowmanFinaleBox");
    if (box) box.innerHTML = buildInteractiveSnowmanSvg(state.snowmanGame) + buildFallingSnowOverlayHtml();
  };

  const finalPlSpeech = sg.chestEarnedNow
    ? "Brawo! Ulepiłeś i ubrałeś bałwanka! Zdobywasz pięć złotych gwiazdek oraz dzisiejszą zimową skrzynię!"
    : "Brawo! Ulepiłeś kolejnego super bałwanka! Dostajesz pięć złotych gwiazdek, a kolejna skrzynia za bałwanka będzie czekać jutro!";

  speakSequence([
    { lang: "en", text: "I'm a little snowman, look at me!", onStart: () => setHl("") },
    { lang: "en", text: "These are my buttons, one, two, three!", onStart: () => setHl("buttons") },
    { lang: "en", text: "These are my eyes and this is my nose!", onStart: () => setHl("eyes") },
    { lang: "en", text: "I wear a hat and scarf!", onStart: () => setHl("hat") },
    { lang: "pl", text: finalPlSpeech, onStart: () => setHl("") }
  ], () => {
    if (state.snowmanGame !== sg || sg.stage !== "finale") return;
    const hasPending = (sg.chestEarnedNow && !sg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0);
    if (hasPending) {
      window._snowmanChestTimer = setTimeout(() => {
        if (state.snowmanGame !== sg || sg.stage !== "finale") return;
        openSnowmanEarnedChest();
      }, 1200);
    }
  });
}
