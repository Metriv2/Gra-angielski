/* ============================================================================
   PLIK: js/16-where-is-game.js
   MINI-GRA: "🔍 GDZIE JEST...? (W STYLU WALLY'EGO)"
   TEN SAM, TRUDNY POZIOM DLA OBU BRACI (49 ELEMENTÓW, BRAK PODPOWIEDZI),
   NA START testOnly: true (TYLKO KONTO TATA)
   ============================================================================ */

(function ensureWhereIsStyles() {
  if (document.getElementById("whereIsWallyStyles")) return;
  const style = document.createElement("style");
  style.id = "whereIsWallyStyles";
  style.textContent = `
    @keyframes wallyFoundPop {
      0%   { transform: scale(1) rotate(0deg); }
      45%  { transform: scale(1.75) rotate(-6deg); }
      75%  { transform: scale(1.45) rotate(5deg); }
      100% { transform: scale(1.55) rotate(0deg); }
    }
    .wally-found-pop {
      animation: wallyFoundPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
      z-index: 50 !important;
    }
    .wally-item-btn {
      transition: transform 0.16s ease, opacity 0.3s ease;
    }
    .wally-item-btn:active {
      transform: scale(0.88);
    }
  `;
  document.head.appendChild(style);
})();

const WHERE_IS_LESSON_DEF = {
  id: "where_is_wally",
  title: "🔍 Gdzie jest...? (Wally)",
  subtitle: "Posłuchaj Sówki po angielsku i odszukaj ukryty przedmiot w tłumie 49 obrazków!",
  icon: "🔍🕵️",
  color: "from-amber-500 to-rose-600",
  borderColor: "border-amber-500",
  type: "where_is_game",
  testOnly: true,
  items: []
};

const WHERE_IS_SCENES = [
  { name: "Zimowa Kraina",  bg: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #f0f9ff 100%)", border: "border-sky-400" },
  { name: "Dzika Dżungla",  bg: "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 50%, #fef9c3 100%)", border: "border-emerald-500" },
  { name: "Pokój Zabaw",    bg: "linear-gradient(135deg, #fef3c7 0%, #fde68a 50%, #fce7f3 100%)", border: "border-amber-400" },
  { name: "Wielki Bazar",   bg: "linear-gradient(135deg, #ffedd5 0%, #fed7aa 50%, #fef2f2 100%)", border: "border-orange-400" },
  { name: "Kosmiczny Stół", bg: "linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 50%, #f3e8ff 100%)", border: "border-indigo-400" },
  { name: "Piknik na Łące", bg: "linear-gradient(135deg, #ecfccb 0%, #d9f99d 50%, #fef08a 100%)", border: "border-lime-500" }
];

function getWhereIsObjectsCatalog() {
  const safeSvg = (fnName, arg, fallback) => {
    try {
      if (typeof window[fnName] === "function") return window[fnName](arg, 34);
    } catch (e) {}
    return fallback;
  };

  return [
    // Zwierzęta
    { id: "lion",        en: "Lion",           pl: "Lew",            icon: "🦁" },
    { id: "tiger",       en: "Tiger",          pl: "Tygrys",         icon: "🐯" },
    { id: "elephant",    en: "Elephant",       pl: "Słoń",           icon: "🐘" },
    { id: "monkey",      en: "Monkey",         pl: "Małpka",         icon: "🐒" },
    { id: "giraffe",     en: "Giraffe",        pl: "Żyrafa",         icon: "🦒" },
    { id: "zebra",       en: "Zebra",          pl: "Zebra",          icon: "🦓" },
    { id: "frog",        en: "Frog",           pl: "Żabka",          icon: "🐸" },
    { id: "bear",        en: "Bear",           pl: "Niedźwiedź",     icon: "🐻" },
    { id: "crocodile",   en: "Crocodile",      pl: "Krokodyl",       icon: "🐊" },
    { id: "snake",       en: "Snake",          pl: "Wąż",            icon: "🐍" },
    { id: "parrot",      en: "Parrot",         pl: "Papuga",         icon: "🦜" },
    { id: "hippo",       en: "Hippo",          pl: "Hipopotam",      icon: "🦛" },
    // Owoce i warzywa
    { id: "apple",       en: "Apple",          pl: "Jabłko",         icon: "🍎" },
    { id: "banana",      en: "Banana",         pl: "Banan",          icon: "🍌" },
    { id: "strawberry",  en: "Strawberry",     pl: "Truskawka",      icon: "🍓" },
    { id: "pear",        en: "Pear",           pl: "Gruszka",        icon: "🍐" },
    { id: "watermelon",  en: "Watermelon",     pl: "Arbuz",          icon: "🍉" },
    { id: "grapes",      en: "Grapes",         pl: "Winogrona",      icon: "🍇", plural: true },
    { id: "carrot",      en: "Carrot",         pl: "Marchewka",      icon: "🥕" },
    { id: "tomato",      en: "Tomato",         pl: "Pomidor",        icon: "🍅" },
    { id: "cucumber",    en: "Cucumber",       pl: "Ogórek",         icon: "🥒" },
    { id: "broccoli",    en: "Broccoli",       pl: "Brokuł",         icon: "🥦" },
    { id: "potato",      en: "Potato",         pl: "Ziemniak",       icon: "🥔" },
    { id: "blueberry",   en: "Blueberry",      pl: "Jagoda",         icon: "🫐" },
    // Sklep, piekarnia i pankejki
    { id: "bread",       en: "Bread",          pl: "Chleb",          icon: "🍞" },
    { id: "croissant",   en: "Crescent rolls", pl: "Rogaliki",       icon: "🥐", plural: true },
    { id: "cake",        en: "Cake",           pl: "Tort",           icon: "🍰" },
    { id: "cookie",      en: "Cookie",         pl: "Ciasteczko",     icon: "🍪" },
    { id: "milk",        en: "Milk",           pl: "Mleko",          icon: "🥛" },
    { id: "cheese",      en: "Cheese",         pl: "Ser",            icon: "🧀" },
    { id: "donut",       en: "Donut",          pl: "Pączek",         icon: "🍩" },
    { id: "juice",       en: "Juice",          pl: "Sok",            icon: "🧃" },
    { id: "egg",         en: "Egg",            pl: "Jajko",          icon: "🥚" },
    { id: "honey",       en: "Honey",          pl: "Miód",           icon: "🍯" },
    { id: "pancakes",    en: "Pancakes",       pl: "Pankejki",       icon: "🥞", plural: true },
    { id: "flour",       en: "Flour",          pl: "Mąka",           icon: safeSvg("getCustomPancakeSvg", "flour", "🌾") },
    { id: "oil",         en: "Oil",            pl: "Olej",           icon: safeSvg("getCustomPancakeSvg", "oil", "🫗") },
    // Zima, święta i Grinch
    { id: "snowman",     en: "Snowman",        pl: "Bałwanek",       icon: "⛄" },
    { id: "snowflake",   en: "Snowflake",      pl: "Płatek śniegu",  icon: "❄️" },
    { id: "hat",         en: "Hat",            pl: "Czapka",         icon: safeSvg("getCustomSnowmanItemSvg", "hat", "🎩") },
    { id: "scarf",       en: "Scarf",          pl: "Szalik",         icon: safeSvg("getCustomSnowmanItemSvg", "scarf", "🧣") },
    { id: "mittens",     en: "Mittens",        pl: "Rękawiczki",     icon: safeSvg("getCustomSnowmanItemSvg", "mittens", "🧤"), plural: true },
    { id: "xmas_tree",   en: "Christmas tree", pl: "Choinka",        icon: "🎄" },
    { id: "present",     en: "Present",        pl: "Prezent",        icon: "🎁" },
    { id: "star",        en: "Star",           pl: "Gwiazda",        icon: "⭐" },
    { id: "santa",       en: "Santa",          pl: "Mikołaj",        icon: "🎅" },
    { id: "reindeer",    en: "Reindeer",       pl: "Renifer",        icon: "🦌" },
    { id: "bell",        en: "Bell",           pl: "Dzwonek",        icon: "🔔" },
    { id: "bauble",      en: "Bauble",         pl: "Bombka",         icon: safeSvg("getCustomChristmasSvg", "bauble", "🔴") },
    { id: "candy_cane",  en: "Candy cane",     pl: "Laska cukrowa",  icon: safeSvg("getCustomChristmasSvg", "candy_cane", "🍬") },
    { id: "stocking",    en: "Stocking",       pl: "Skarpeta",       icon: safeSvg("getCustomChristmasSvg", "stocking", "🧦") },
    { id: "gingerbread", en: "Gingerbread",    pl: "Piernik",        icon: safeSvg("getCustomChristmasSvg", "gingerbread", "🍪") },
    { id: "grinch",      en: "Grinch",         pl: "Grinch",         icon: safeSvg("getCustomGrinchSvg", "grinch", "💚") },
    { id: "cave",        en: "Cave",           pl: "Jaskinia",       icon: safeSvg("getCustomGrinchSvg", "cave", "🏔️") },
    { id: "heart",       en: "Heart",          pl: "Serce",          icon: "❤️" },
    // Pojazdy, zabawki i świat
    { id: "car",         en: "Car",            pl: "Samochód",       icon: "🚗" },
    { id: "bus",         en: "Bus",            pl: "Autobus",        icon: "🚌" },
    { id: "train",       en: "Train",          pl: "Pociąg",         icon: "🚂" },
    { id: "airplane",    en: "Airplane",       pl: "Samolot",        icon: "✈️" },
    { id: "fire_truck",  en: "Fire truck",     pl: "Wóz strażacki",  icon: "🚒" },
    { id: "rocket",      en: "Rocket",         pl: "Rakieta",        icon: "🚀" },
    { id: "ball",        en: "Ball",           pl: "Piłka",          icon: "⚽" },
    { id: "robot",       en: "Robot",          pl: "Robot",          icon: "🤖" },
    { id: "sun",         en: "Sun",            pl: "Słońce",         icon: "☀️" },
    { id: "rainbow",     en: "Rainbow",        pl: "Tęcza",          icon: "🌈" }
  ];
}

(function registerWhereIsLessonIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === WHERE_IS_LESSON_DEF.id)) return;
    const sbIdx = arr.findIndex(l => l && l.id === "sentence_builder");
    const memIdx = arr.findIndex(l => l && l.id === "memory_game");
    const copy = JSON.parse(JSON.stringify(WHERE_IS_LESSON_DEF));
    if (sbIdx >= 0) arr.splice(sbIdx + 1, 0, copy);
    else if (memIdx >= 0) arr.splice(memIdx, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

const _origStartLessonV1626 = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  if (lessonId === "where_is_wally" && state.profile !== "duel") {
    return startWhereIsGame();
  }
  return _origStartLessonV1626 ? _origStartLessonV1626(lessonId, subMode) : undefined;
};

// ------------------------------------------------------------------------
// SILNIK GRY "🔍 GDZIE JEST...?" (6 RUND × 49 OBIEKTÓW, BEZ PODPOWIEDZI)
// ------------------------------------------------------------------------
function startWhereIsGame() {
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);
  if (!state.profile || state.profile === "duel") return showLessonMenu();

  state.currentLessonId = "where_is_wally";
  state.lastPlayedLessonId = "where_is_wally";
  state.currentSubMode = "where_is_game";
  state.lastPlayedSubMode = "where_is_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const catalog = getWhereIsObjectsCatalog();
  const totalRounds = 6;
  const targets = shuffleArray(catalog).slice(0, totalRounds);
  const scenes = shuffleArray(WHERE_IS_SCENES);

  state.whereIsGame = {
    targets,
    scenes,
    roundIdx: 0,
    score: 0,
    mistakes: 0,
    roundMistakes: 0,
    results: [],
    boardItems: [],
    found: false,
    introSpoken: false
  };

  buildWhereIsBoardForCurrentRound();
  renderWhereIsGameStage(false);
}

function buildWhereIsBoardForCurrentRound() {
  const wg = state.whereIsGame;
  if (!wg || wg.roundIdx >= wg.targets.length) return;

  const target = wg.targets[wg.roundIdx];
  const catalog = getWhereIsObjectsCatalog();
  const distractorPool = catalog.filter(it => it.id !== target.id && it.icon !== target.icon);

  const cols = 7;
  const rows = 7;
  const totalCells = cols * rows; // 49 obiektów na planszy
  const targetCellIdx = Math.floor(Math.random() * totalCells);

  // Dobieramy 48 rozpraszaczy (mogą się powtarzać dla większej trudności jak w Wallym)
  const shuffledDistractors = shuffleArray(distractorPool);
  const chosenDistractors = [];
  for (let i = 0; i < totalCells - 1; i++) {
    chosenDistractors.push(shuffledDistractors[i % shuffledDistractors.length]);
  }
  const mixedDistractors = shuffleArray(chosenDistractors);

  const board = [];
  let dCursor = 0;
  for (let cell = 0; cell < totalCells; cell++) {
    const col = cell % cols;
    const row = Math.floor(cell / cols);
    const isTarget = cell === targetCellIdx;
    const src = isTarget ? target : mixedDistractors[dCursor++];

    const cellW = 100 / cols;
    const cellH = 100 / rows;
    const jitterX = (Math.random() - 0.5) * (cellW * 0.42);
    const jitterY = (Math.random() - 0.5) * (cellH * 0.42);
    const leftPct = Math.max(4, Math.min(96, (col + 0.5) * cellW + jitterX));
    const topPct = Math.max(6, Math.min(94, (row + 0.5) * cellH + jitterY));
    const rotDeg = Math.round((Math.random() - 0.5) * 64); // -32..+32 deg
    const fontPx = 27 + Math.floor(Math.random() * 11);    // 27..37 px

    board.push({
      cellIdx: cell,
      id: src.id,
      en: src.en,
      pl: src.pl,
      icon: src.icon,
      isTarget,
      leftPct: +leftPct.toFixed(1),
      topPct: +topPct.toFixed(1),
      rotDeg,
      fontPx,
      zIndex: isTarget ? 25 : (10 + Math.floor(Math.random() * 10))
    });
  }

  wg.boardItems = board;
  wg.found = false;
  wg.roundMistakes = 0;
}

function getWhereIsPromptEn(target) {
  if (!target) return "";
  const verb = target.plural ? "Where are the" : "Where is the";
  return `${verb} ${target.en.toLowerCase()}?`;
}

function speakWhereIsPrompt(withIntro = false) {
  const wg = state.whereIsGame;
  if (!wg || wg.roundIdx >= wg.targets.length) return;
  const target = wg.targets[wg.roundIdx];
  const promptEn = getWhereIsPromptEn(target);
  const segs = [];

  if (withIntro) {
    segs.push({
      lang: "pl",
      text: "Uwaga! Nowa gra szukajka! Na planszy ukryło się mnóstwo różnych rzeczy. Posłuchaj uważnie po angielsku, czego szukamy, i kliknij ten przedmiot w tłumie!"
    });
  }
  segs.push({ lang: "en", text: promptEn });
  speakSequence(segs);
}

function renderWhereIsTopBar() {
  const wg = state.whereIsGame;
  const totalQ = wg ? wg.targets.length : 1;
  let dotsHtml = "";
  for (let i = 0; i < totalQ; i++) {
    let txt = `${i + 1}`;
    let cls = "bg-slate-200 text-slate-600 border-slate-300";
    if (i < wg.roundIdx) {
      cls = wg.results[i] === "correct" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600";
      txt = wg.results[i] === "correct" ? "✓" : "✗";
    } else if (i === wg.roundIdx) {
      cls = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
    }
    dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${cls}">${txt}</div>`;
  }

  return `
    <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-amber-400 flex flex-col gap-2 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 text-white font-extrabold text-xs">
          🔍 Gdzie jest...? • Plansza ${Math.min(wg.roundIdx + 1, totalQ)}/${totalQ} (49 obiektów)
        </span>
        <button onclick="showLessonMenu()" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
        <span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}
      </div>
    </div>
  `;
}

function renderWhereIsGameStage(skipSpeech = false) {
  const wg = state.whereIsGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !wg) return;

  if (wg.roundIdx >= wg.targets.length) {
    return renderWhereIsEndScreen();
  }

  const target = wg.targets[wg.roundIdx];
  const scene = wg.scenes[wg.roundIdx % wg.scenes.length];
  const promptEn = getWhereIsPromptEn(target);

  mc.innerHTML = `
    ${renderWhereIsTopBar()}
    <div class="bg-white rounded-3xl shadow-2xl border-4 ${scene.border} p-3.5 md:p-5 text-center max-w-4xl mx-auto w-full">
      <div class="bg-amber-50 p-3 rounded-2xl border-2 border-amber-300 mb-2.5 flex items-center justify-between gap-2">
        <button type="button" onclick="speakWhereIsPrompt(false)"
          class="kid-card w-12 h-12 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-2xl shadow flex items-center justify-center shrink-0">
          🔊
        </button>
        <div class="flex-1 text-left px-2">
          <div class="text-xs font-extrabold uppercase text-amber-800">🦉 Sówka pyta (${scene.name}):</div>
          <div class="text-lg md:text-2xl font-extrabold text-slate-900">„${promptEn}”</div>
        </div>
        <span class="hidden sm:inline-block px-2.5 py-1 rounded-xl bg-white border border-amber-300 text-[11px] font-extrabold text-amber-900">
          🕵️ Bez podpowiedzi!
        </span>
      </div>

      <div id="wallyFeedback" class="min-h-[28px] font-extrabold text-xs md:text-sm mb-2 flex items-center justify-center">
        <span class="text-slate-600">Rozejrzyj się uważnie i kliknij ukryty przedmiot!</span>
      </div>

      <div id="wallySceneBoard"
        class="relative w-full rounded-3xl border-4 ${scene.border} shadow-inner overflow-hidden select-none"
        style="height: 430px; background: ${scene.bg};">
        ${wg.boardItems.map(item => `
          <button id="wallyCell_${item.cellIdx}" type="button" onclick="clickWhereIsItem(${item.cellIdx})"
            class="wally-item-btn absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full hover:bg-white/40 focus:outline-none"
            style="left:${item.leftPct}%; top:${item.topPct}%; width:44px; height:44px; z-index:${item.zIndex};">
            <span class="inline-flex items-center justify-center drop-shadow-sm pointer-events-none"
              style="font-size:${item.fontPx}px; line-height:1; transform: rotate(${item.rotDeg}deg);">
              ${item.icon}
            </span>
          </button>
        `).join("")}
      </div>
    </div>
  `;

  if (!skipSpeech) {
    if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(550);
    const shouldIntro = !wg.introSpoken && wg.roundIdx === 0;
    if (shouldIntro) wg.introSpoken = true;
    speakWhereIsPrompt(shouldIntro);
  }
}

function clickWhereIsItem(cellIdx) {
  const wg = state.whereIsGame;
  if (!wg || wg.found) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const target = wg.targets[wg.roundIdx];
  const item = wg.boardItems.find(it => it.cellIdx === cellIdx);
  if (!target || !item) return;

  const btn = document.getElementById(`wallyCell_${cellIdx}`);
  const fb = document.getElementById("wallyFeedback");

  if (item.isTarget) {
    wg.found = true;
    wg.score++;
    wg.results.push(wg.roundMistakes === 0 ? "correct" : "wrong");

    const profKey = getActiveProfileKey();
    const p = ensurePlayerStructure(state.stats[profKey]);
    p.stars = (p.stars || 0) + 1;
    state.stats[profKey] = p;
    if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "stars", 1);
    saveCloudData();
    if (typeof updateHeaderUI === "function") updateHeaderUI();

    playEffect("success");

    // Przygaszamy tło i podświetlamy znaleziony skarb
    wg.boardItems.forEach(it => {
      const el = document.getElementById(`wallyCell_${it.cellIdx}`);
      if (!el) return;
      if (it.isTarget) {
        el.classList.add("wally-found-pop", "bg-emerald-300/90", "ring-4", "ring-emerald-600", "shadow-2xl");
      } else {
        el.style.opacity = "0.22";
      }
    });

    if (fb) {
      fb.innerHTML = `<span class="text-emerald-700">🌟 Sokole oko! Znalazłeś: ${target.pl} (${target.en})! +1 ⭐</span>`;
    }

    const foundPhraseEn = target.plural ? `Yes! Here are the ${target.en.toLowerCase()}!` : `Yes! Here is the ${target.en.toLowerCase()}!`;
    speakSequence([
      { lang: "en", text: foundPhraseEn },
      { lang: "pl", text: `Brawo! Sokole oko! Znalazłeś: ${target.pl}!` }
    ], () => {
      if (state.whereIsGame !== wg) return;
      wg.roundIdx++;
      if (wg.roundIdx >= wg.targets.length) {
        renderWhereIsEndScreen();
      } else {
        buildWhereIsBoardForCurrentRound();
        renderWhereIsGameStage(false);
      }
    });
  } else {
    wg.mistakes++;
    wg.roundMistakes++;
    playEffect("wrong");
    if (btn) {
      btn.classList.add("shake-wrong", "bg-rose-200/80");
      setTimeout(() => btn.classList.remove("shake-wrong", "bg-rose-200/80"), 550);
    }
    if (fb) {
      fb.innerHTML = `<span class="text-rose-600">❌ To jest ${item.pl} (${item.en})! Szukaj dalej: „${target.en}”!</span>`;
    }
    speakSequence([
      { lang: "pl", text: `Oj nie, to jest ${item.pl}. Szukamy:` },
      { lang: "en", text: target.en }
    ]);
  }
}

function renderWhereIsEndScreen() {
  const wg = state.whereIsGame;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.cups = (p.cups || 0) + 1;
  p.lessonCounts["where_is_wally"] = (p.lessonCounts["where_is_wally"] || 0) + 1;
  if (wg.mistakes === 0) {
    p.perfectRounds = (p.perfectRounds || 0) + 1;
    if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "perfect", 1);
  }
  state.stats[profKey] = p;

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "where_is_wally");
  if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "rounds", 1);
  if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  playEffect("fanfare");

  const mc = document.getElementById("mainContainer");
  if (!mc) return;
  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 p-6 text-center max-w-xl mx-auto">
      <div class="text-6xl mb-2">🔍🏆🦅</div>
      <h2 class="text-3xl font-extrabold text-amber-950 mb-2">Mistrz Sokolego Oka!</h2>
      <p class="text-slate-700 font-bold mb-4">
        Znalazłeś wszystkie <strong>${wg.score}/${wg.targets.length}</strong> ukryte przedmioty w tłumie (pomyłki: ${wg.mistakes})!
      </p>
      <div class="flex flex-col gap-2.5">
        <button onclick="startWhereIsGame()" class="kid-card w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-600 text-white font-extrabold text-base shadow">🔄 Nowe plansze (szukaj jeszcze raz!)</button>
        <button onclick="showLessonMenu()" class="kid-card w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-base shadow">🏠 Wróć do Lekcji</button>
      </div>
    </div>
  `;

  speakSequence([
    { lang: "pl", text: "Brawo detektywie! Masz sokole oko! Odszukałeś wszystkie ukryte przedmioty i zdobywasz puchar!" }
  ]);
}
