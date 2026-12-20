/* ============================================================================
   PLIK: js/14-grinch-minigame.js
   MINI-GRA: "💚 ROZWESEL GRINCHA!" (WSTĘP SÓWKI PL + 1 ZADANIE DO MIKROFONU +
   1 SKRZYNIA DZIENNIE) ORAZ PODPIĘCIE LICZNIKÓW ODZNAK I REPLAY
   ============================================================================ */

(function ensureGrinchCheerStyles() {
  if (document.getElementById("grinchCheerStyles")) return;
  const style = document.createElement("style");
  style.id = "grinchCheerStyles";
  style.textContent = `
    @keyframes grinchHeartBeat {
      0%, 100% { transform: scale(1); }
      35%      { transform: scale(1.24); }
      65%      { transform: scale(0.96); }
    }
    .grinch-heart-beat { animation: grinchHeartBeat 0.85s ease-in-out infinite; }
  `;
  document.head.appendChild(style);
})();

// ------------------------------------------------------------------------
// LIMIT DZIENNY SKRZYNI ZA MINI-GRĘ GRINCHA (1x DZIENNIE NA PROFIL)
// ------------------------------------------------------------------------
function getGrinchTodayKey() {
  if (typeof getLocalTodayDateStr === "function") return getLocalTodayDateStr();
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function hasEarnedGrinchChestToday(profKey) {
  if (!profKey) return false;
  const today = getGrinchTodayKey();
  try {
    if (localStorage.getItem(`akademia_grinch_chest_${profKey}`) === today) return true;
  } catch (e) {}
  if (state.stats && state.stats[profKey]) {
    const p = state.stats[profKey];
    if (p.lastGrinchChestDate === today) return true;
    if (p.equipped && p.equipped.lastGrinchChestDate === today) return true;
  }
  return false;
}

function writeGrinchChestEarnedDate(playerObj, profKey) {
  const today = getGrinchTodayKey();
  if (playerObj) {
    playerObj.lastGrinchChestDate = today;
    if (!playerObj.equipped || typeof playerObj.equipped !== "object") playerObj.equipped = {};
    playerObj.equipped.lastGrinchChestDate = today;
  }
  try {
    localStorage.setItem(`akademia_grinch_chest_${profKey}`, today);
  } catch (e) {}
}

function stopGrinchSpeechRec() {
  clearTimeout(window._grinchMicSafetyTimer);
  window._grinchMicSafetyTimer = null;
  window._grinchMicListening = false;
  if (window._grinchSpeechRec) {
    try { window._grinchSpeechRec.onresult = null; window._grinchSpeechRec.onend = null; window._grinchSpeechRec.onerror = null; } catch (e) {}
    try { window._grinchSpeechRec.abort(); } catch (e) {}
    window._grinchSpeechRec = null;
  }
}

function clearGrinchCheerTimers() {
  clearTimeout(window._grinchStepGuardTimer);
  clearTimeout(window._grinchChestTimer);
  window._grinchStepGuardTimer = null;
  window._grinchChestTimer = null;
}

// ------------------------------------------------------------------------
// PULA ZADAŃ DO ROZWESELANIA GRINCHA (5 LOSOWYCH KROKÓW, W TYM 1x MIKROFON)
// ------------------------------------------------------------------------
function getGrinchCheerTasksPool() {
  const gbIcon = typeof getCustomChristmasSvg === "function" ? getCustomChristmasSvg("gingerbread", 46) : "🍪";
  const happyIcon = typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg("happy", 46) : "😊";
  const caveIcon = typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg("cave", 46) : "🏔️";
  const furIcon = typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg("green_fur", 46) : "💚";
  return [
    { id: "smile",       en: "Smile",          pl: "Uśmiech",       icon: "😄",      promptEn: "Give Grinch a big smile!" },
    { id: "heart",       en: "Heart",          pl: "Serce",         icon: "❤️",      promptEn: "Make Grinch's heart grow!" },
    { id: "happy",       en: "Happy",          pl: "Szczęśliwy",    icon: happyIcon, promptEn: "Help Grinch feel happy!" },
    { id: "present",     en: "Present",        pl: "Prezent",       icon: "🎁",      promptEn: "Give Grinch a nice present!" },
    { id: "gingerbread", en: "Gingerbread",    pl: "Piernik",       icon: gbIcon,    promptEn: "Share yummy gingerbread with Grinch!" },
    { id: "tree",        en: "Christmas tree", pl: "Choinka",       icon: "🎄",      promptEn: "Show Grinch a Christmas tree!" },
    { id: "cave",        en: "Cave",           pl: "Jaskinia",      icon: caveIcon,  promptEn: "Visit Grinch in the cave!" },
    { id: "green_fur",   en: "Green fur",      pl: "Zielone futro", icon: furIcon,   promptEn: "Brush Grinch's green fur!" }
  ];
}

// ------------------------------------------------------------------------
// PODPIĘCIE DO PASKA GÓRNEGO I STARTU LEKCJI GRINCHA
// ------------------------------------------------------------------------
const _origRenderTopGameBarV1625 = typeof renderTopGameBar === "function" ? renderTopGameBar : null;
renderTopGameBar = function(lesson) {
  const inBoss = typeof isAnyBossBattleMode === "function" ? isAnyBossBattleMode() : Boolean(state.isCoopDragonMode);
  if (!state.isExamMode && !state.isHardWordsMode && !inBoss && lesson && lesson.id === "grinch_story" && state.profile !== "duel") {
    const totalQ = state.roundQuestions.length || 1;
    const isFlashcards = state.currentSubMode === "flashcards";
    const isCheer = state.currentSubMode === "grinch_cheer_game";

    const cheerBtn = `<button id="subModeBtn_grinch_cheer_game" onclick="startLesson('grinch_story','grinch_cheer_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isCheer ? 'bg-lime-600 text-white border-lime-800' : 'bg-lime-50 text-lime-900 border-lime-400'}">💚 Rozwesel Grincha</button>`;
    const flashBtn = `<button onclick="stopGrinchSpeechRec(); clearGrinchCheerTimers(); startFlashcards('grinch_story')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const quizBtn = `<button onclick="stopGrinchSpeechRec(); clearGrinchCheerTimers(); startLesson('grinch_story','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>`;
    const audioOnlyBtn = `<button onclick="stopGrinchSpeechRec(); clearGrinchCheerTimers(); startLesson('grinch_story','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>`;
    const lettersBtn = `<button onclick="stopGrinchSpeechRec(); clearGrinchCheerTimers(); startLesson('grinch_story','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>`;
    const micBtn = `<button onclick="stopGrinchSpeechRec(); clearGrinchCheerTimers(); startLesson('grinch_story','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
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

    const rightBtn = isFlashcards
      ? `<button onclick="startLesson('grinch_story','listen_pick')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
      : `<button onclick="stopGrinchSpeechRec(); clearGrinchCheerTimers(); showLessonMenu();" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>`;

    return `
      <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-lime-400 flex flex-col gap-2 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5 items-center">${cheerBtn}${flashBtn}${quizBtn}${audioOnlyBtn}${lettersBtn}${micBtn}${tataSwitchBar}</div>
          ${rightBtn}
        </div>
        ${(!isCheer && !isFlashcards) ? `<div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100"><span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}</div>` : ""}
      </div>
    `;
  }
  return _origRenderTopGameBarV1625 ? _origRenderTopGameBarV1625(lesson) : "";
};

const _origStartLessonV1625 = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  stopGrinchSpeechRec();
  clearGrinchCheerTimers();
  if (lessonId === "grinch_story" && subMode === "grinch_cheer_game" && state.profile !== "duel") {
    return startGrinchCheerMiniGame();
  }
  return _origStartLessonV1625 ? _origStartLessonV1625(lessonId, subMode) : undefined;
};

// ------------------------------------------------------------------------
// SILNIK MINI-GRY: "💚 ROZWESEL GRINCHA!"
// ------------------------------------------------------------------------
function startGrinchCheerMiniGame() {
  stopGrinchSpeechRec();
  clearGrinchCheerTimers();
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);

  state.currentLessonId = "grinch_story";
  state.lastPlayedLessonId = "grinch_story";
  state.currentSubMode = "grinch_cheer_game";
  state.lastPlayedSubMode = "grinch_cheer_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const pool = getGrinchCheerTasksPool();
  const tasks = shuffleArray(pool).slice(0, 5);
  const voiceStepIdx = 1 + Math.floor(Math.random() * 3); // krok 2, 3 lub 4 jako zadanie głosowe
  tasks.forEach((t, i) => { t.isVoiceStep = (i === voiceStepIdx); });

  state.grinchCheerGame = {
    stage: "play",
    tasks,
    stepIdx: 0,
    heartLevel: 0,
    mistakes: 0,
    introSpoken: false,
    choices: [],
    chestEarnedNow: false,
    chestOpened: false,
    _rewarded: false,
    _transitioning: false
  };

  renderGrinchCheerStage(false);
}

function getGrinchDailyChestBadgeHtml() {
  const profKey = getActiveProfileKey();
  const alreadyEarned = hasEarnedGrinchChestToday(profKey);
  return alreadyEarned
    ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] border border-slate-300">✅ Skrzynia Grincha dziś odebrana (jutro kolejna)</span>`
    : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] border border-amber-400">🎁 Dzisiejsza skrzynia Grincha: 1/1 dostępna!</span>`;
}

function getGrinchMoodVisual(heartLevel) {
  if (heartLevel >= 5) return { svgType: "happy", moodEn: "Happy Grinch!", moodPl: "Szczęśliwy Grinch!", bgCls: "from-emerald-100 via-lime-50 to-amber-100" };
  if (heartLevel >= 3) return { svgType: "grinch", moodEn: "Almost happy!", moodPl: "Już się uśmiecha!", bgCls: "from-lime-100 via-emerald-50 to-sky-100" };
  if (heartLevel >= 1) return { svgType: "sad", moodEn: "Sad Grinch...", moodPl: "Smutny Grinch...", bgCls: "from-slate-200 via-indigo-100 to-lime-50" };
  return { svgType: "grumpy", moodEn: "Grumpy Grinch!", moodPl: "Zrzędliwy Grinch!", bgCls: "from-slate-300 via-slate-200 to-lime-100" };
}

function speakGrinchCurrentPrompt(withIntro = false) {
  const gc = state.grinchCheerGame;
  if (!gc || gc.stage !== "play") return;
  const target = gc.tasks[gc.stepIdx];
  if (!target) return;

  const segs = [];
  if (withIntro) {
    segs.push({
      lang: "pl",
      text: "Witaj w mini-grze Rozwesel Grincha! Grinch siedzi zrzędliwy w swojej jaskini i ma malutkie serce. Wskazuj obrazki, o które poprosi po angielsku, a w jednym zadaniu powiedz słówko głośno do mikrofonu — wtedy serce Grincha urośnie i Grinch znów będzie szczęśliwy! Zaczynamy!"
    });
  }
  if (target.isVoiceStep) {
    segs.push({ lang: "pl", text: `Uwaga! Zadanie do mikrofonu! Kliknij Mów teraz i powiedz głośno po angielsku:` });
    segs.push({ lang: "en", text: target.en });
  } else {
    segs.push({ lang: "en", text: target.promptEn });
  }
  speakSequence(segs);
}

function renderGrinchCheerStage(skipSpeech = false) {
  const gc = state.grinchCheerGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !gc) return;

  const grinchLesson = (Array.isArray(state.lessons) ? state.lessons.find(l => l && l.id === "grinch_story") : null)
    || { id: "grinch_story", type: "vocab", items: [] };

  const mood = getGrinchMoodVisual(gc.heartLevel);
  const grinchSvg = typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg(mood.svgType, 118) : "💚";
  const caveSvg = typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg("cave", 72) : "🏔️";
  const heartPx = 22 + gc.heartLevel * 9;

  if (gc.stage === "play") {
    const target = gc.tasks[gc.stepIdx];
    if (!target) {
      gc.stage = "finale";
      return finishGrinchCheerAndReward();
    }

    const isVoiceStep = Boolean(target.isVoiceStep);
    const isIgor = isEffectiveIgorMode("grinch_story");
    const numChoices = isIgor ? 4 : 6;
    const gridCols = numChoices === 4 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3";

    if (!isVoiceStep && (!Array.isArray(gc.choices) || gc.choices.length !== numChoices || !gc.choices.some(c => c.id === target.id))) {
      const others = shuffleArray(getGrinchCheerTasksPool().filter(t => t.id !== target.id)).slice(0, numChoices - 1);
      gc.choices = shuffleArray([target, ...others]);
    }

    const rightPanelHtml = isVoiceStep
      ? `
        <div class="p-4 md:p-5 rounded-3xl border-4 border-rose-400 bg-rose-50/70 shadow-md flex flex-col items-center justify-center gap-3">
          <span class="px-3 py-1 rounded-full bg-rose-600 text-white font-extrabold text-xs uppercase tracking-wide">
            🎤 Zadanie głosowe dla Grincha!
          </span>
          <div class="text-7xl my-1 float-anim flex items-center justify-center h-20">${target.icon}</div>
          <div>
            <div class="text-2xl font-extrabold text-slate-900">„${target.en}”</div>
            <div class="text-xs font-bold text-slate-600">(${target.pl}) — kliknij mikrofon i powiedz głośno po angielsku!</div>
          </div>
          <button id="grinchVoiceBtn" type="button" onclick="voicePickGrinchCheer()" ${gc._transitioning ? "disabled" : ""}
            class="kid-card w-full py-3.5 px-4 rounded-2xl ${window._grinchMicListening ? 'bg-emerald-600 ring-4 ring-emerald-300' : 'bg-rose-600 hover:bg-rose-700'} text-white font-extrabold text-base shadow-lg">
            ${window._grinchMicListening ? `🔴 Słucham... Powiedz „${target.en}”!` : `🎤 Mów teraz: „${target.en}”`}
          </button>
          <div class="flex flex-wrap justify-center gap-2 w-full">
            <button type="button" onclick="stopGrinchSpeechRec(); speakSequence([{lang:'en',text:'${target.en.replace(/'/g,"\\'")}'}])"
              class="kid-card flex-1 py-2 px-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs shadow">
              🔊 Powtórz słówko
            </button>
            <button type="button" onclick="approveGrinchVoiceStep()"
              class="kid-card py-2 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-emerald-950 font-extrabold text-xs border border-emerald-700 shadow">
              🔒 Zalicz (Tata)
            </button>
          </div>
        </div>
      `
      : `
        <div class="grid ${gridCols} gap-2.5">
          ${gc.choices.map((item, idx) => `
            <button id="gcChoice_${idx}" type="button" onclick="pickGrinchCheerChoice(${idx})" ${gc._transitioning ? "disabled" : ""}
              class="kid-card rounded-2xl border-3 border-lime-200 bg-slate-50 hover:bg-lime-50 hover:border-lime-500 p-3 shadow-sm flex flex-col items-center justify-center">
              <span class="text-5xl h-14 flex items-center justify-center">${item.icon}</span>
              <span class="font-extrabold text-xs text-slate-900 mt-1">${item.en}</span>
            </button>
          `).join("")}
        </div>
      `;

    mc.innerHTML = `
      ${renderTopGameBar(grinchLesson)}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-lime-500 p-4 md:p-5 text-center max-w-4xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="px-3 py-1 rounded-full bg-lime-100 text-lime-950 font-extrabold text-xs">
            💚 Rozwesel Grincha! • Krok ${gc.stepIdx + 1}/5 • Serce: ${gc.heartLevel}/5 ❤️
          </span>
          ${getGrinchDailyChestBadgeHtml()}
        </div>

        <div class="bg-lime-50 p-3 rounded-2xl border-2 border-lime-300 mb-3 flex items-center justify-between gap-2">
          <button onclick="speakGrinchCurrentPrompt(false)" class="kid-card w-12 h-12 rounded-2xl bg-lime-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">
              ${isVoiceStep ? `🎤 Powiedz po angielsku: „${target.en}”!` : `"${target.promptEn}"`}
            </div>
            <div class="text-xs font-bold text-slate-600">
              ${isVoiceStep ? "Użyj mikrofonu, żeby serce Grincha urosło!" : "Wybierz właściwy obrazek po angielsku, żeby serce Grincha urosło!"}
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-xl bg-white border border-lime-300 text-xs font-bold text-lime-900">
            ${isVoiceStep ? "🎤 Mikrofon" : (isIgor ? "👦 4 opcje" : "🧑 6 opcji")}
          </span>
        </div>

        <div id="grinchCheerFeedback" class="min-h-[28px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>

        <div class="flex flex-col md:flex-row items-center justify-center gap-5">
          <div class="relative shrink-0 w-60 rounded-3xl border-4 border-lime-400 bg-gradient-to-b ${mood.bgCls} p-4 shadow-inner flex flex-col items-center justify-between">
            <div class="absolute top-2 left-2 opacity-60">${caveSvg}</div>
            <div class="text-xs font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-white/90 text-slate-800 border border-lime-300 z-10">${mood.moodEn}</div>
            <div class="my-2 z-10 float-anim">${grinchSvg}</div>
            <div class="flex items-center justify-center gap-2 bg-white/85 px-3 py-1.5 rounded-2xl border border-rose-200 z-10">
              <span class="grinch-heart-beat inline-block leading-none" style="font-size:${heartPx}px;">❤️</span>
              <span class="text-xs font-extrabold text-rose-700">${gc.heartLevel} / 5</span>
            </div>
          </div>

          <div class="flex-1 w-full">${rightPanelHtml}</div>
        </div>
      </div>
    `;

    if (!skipSpeech) {
      if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(550);
      const shouldSpeakIntro = !gc.introSpoken && gc.stepIdx === 0;
      if (shouldSpeakIntro) gc.introSpoken = true;
      speakGrinchCurrentPrompt(shouldSpeakIntro);
    }
    return;
  }

  // FINAŁ: HAPPY GRINCH!
  if (gc.stage === "finale") {
    const chestBannerHtml = gc.chestEarnedNow
      ? `<div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-xs md:text-sm font-extrabold text-amber-950">
           🎁 Nagroda dnia dla Przyjaciela Grincha (1/1 dziś): zdobywasz <strong>📦 Brązową Skrzynię</strong> oraz <strong>+5 ⭐</strong>!
         </div>`
      : `<div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs md:text-sm font-bold text-sky-950">
           ℹ️ Dzisiejsza skrzynia Grincha (1/1) została już odebrana! W nagrodę dostajesz <strong>+5 ⭐</strong> — kolejna skrzynia czeka jutro!
         </div>`;

    const hasPendingBtn = (gc.chestEarnedNow && !gc.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && !gc.chestOpened);

    mc.innerHTML = `
      ${renderTopGameBar(grinchLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-lime-500 p-5 md:p-6 text-center max-w-xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs mb-2">
          💚❤️🏆 Serce Grincha urosło! +5 ⭐!
        </div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-emerald-900 mb-2">"I am a Happy Grinch now! Thank you!"</h2>
        <div class="my-3 flex items-center justify-center gap-4">
          <div class="float-anim">${typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg("happy", 120) : "💚"}</div>
          <div class="text-6xl grinch-heart-beat">❤️</div>
        </div>
        ${chestBannerHtml}
        <div class="flex flex-col gap-2">
          ${hasPendingBtn ? `
            <button id="grinchOpenChestBtn" onclick="openGrinchEarnedChest()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg">
              🎁 Otwórz Skrzynię Grincha!
            </button>
          ` : ""}
          <div class="grid grid-cols-2 gap-2">
            <button onclick="startGrinchCheerMiniGame()" class="kid-card py-3 rounded-2xl bg-lime-600 hover:bg-lime-700 text-white font-extrabold text-sm shadow">🔄 Zagraj jeszcze raz</button>
            <button onclick="clearGrinchCheerTimers(); startLesson('grinch_story','listen_pick')" class="kid-card py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow">👂 Zagraj w Quiz</button>
          </div>
          <button onclick="clearGrinchCheerTimers(); showLessonMenu();" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">🏠 Wróć do Lekcji</button>
        </div>
      </div>
    `;
  }
}

function advanceGrinchCheerStepSuccess(gc, target, voiceMsg = "") {
  gc._transitioning = true;
  gc.heartLevel++;
  playEffect("success");

  const fb = document.getElementById("grinchCheerFeedback");
  if (fb) {
    fb.innerHTML = `<span class="text-emerald-600">✅ Brawo! ${voiceMsg ? voiceMsg + " " : ""}${target.en} = ${target.pl}! Serce Grincha rośnie ❤️!</span>`;
  }

  const finished = (gc.stepIdx + 1) >= gc.tasks.length;
  let moved = false;
  const goNext = () => {
    if (moved || state.grinchCheerGame !== gc) return;
    moved = true;
    clearGrinchCheerTimers();
    gc._transitioning = false;
    gc.stepIdx++;
    gc.choices = [];
    if (finished) {
      gc.stage = "finale";
      finishGrinchCheerAndReward();
    } else {
      renderGrinchCheerStage(false);
    }
  };

  speakSequence([
    { lang: "en", text: target.en },
    { lang: "pl", text: finished ? "Hurra! Serce Grincha jest ogromne i Grinch jest szczęśliwy!" : `Super! ${target.pl}! Serce Grincha rośnie!` }
  ], goNext);
  window._grinchStepGuardTimer = setTimeout(goNext, 7500);
}

function pickGrinchCheerChoice(idx) {
  stopGrinchSpeechRec();
  const gc = state.grinchCheerGame;
  if (!gc || gc.stage !== "play" || gc._transitioning) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const target = gc.tasks[gc.stepIdx];
  const chosen = gc.choices[idx];
  if (!target || !chosen) return;

  const btn = document.getElementById(`gcChoice_${idx}`);
  const fb = document.getElementById("grinchCheerFeedback");

  if (chosen.id === target.id) {
    if (btn) btn.classList.add("pop-correct");
    advanceGrinchCheerStepSuccess(gc, target);
  } else {
    gc.mistakes++;
    playEffect("wrong");
    if (btn) {
      btn.classList.add("shake-wrong");
      setTimeout(() => btn.classList.remove("shake-wrong"), 520);
    }
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ To jest ${chosen.pl} (${chosen.en}). Szukamy: „${target.en}”!</span>`;
    speakSequence([
      { lang: "pl", text: `Oj nie, to jest ${chosen.pl}. Szukamy:` },
      { lang: "en", text: target.en }
    ]);
  }
}

function approveGrinchVoiceStep(heardText = "") {
  stopGrinchSpeechRec();
  const gc = state.grinchCheerGame;
  if (!gc || gc.stage !== "play" || gc._transitioning) return;
  const target = gc.tasks[gc.stepIdx];
  if (!target) return;

  const profKey = getActiveProfileKey();
  if (state.stats && state.stats[profKey]) {
    state.stats[profKey].micCount = (state.stats[profKey].micCount || 0) + 1;
  }

  const msg = heardText ? `Pięknie powiedziane („${heardText}”)!` : "Tata zalicza wymowę!";
  advanceGrinchCheerStepSuccess(gc, target, msg);
}

function voicePickGrinchCheer() {
  const gc = state.grinchCheerGame;
  if (!gc || gc.stage !== "play" || gc._transitioning) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;
  const target = gc.tasks[gc.stepIdx];
  if (!target) return;

  if (window._grinchMicListening) {
    stopGrinchSpeechRec();
    renderGrinchCheerStage(true);
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("grinchCheerFeedback");
  if (!SpeechRec) {
    if (fb) fb.innerHTML = `<span class="text-amber-700">Brak obsługi mikrofonu — kliknij 🔒 Zalicz (Tata)!</span>`;
    return;
  }

  stopGrinchSpeechRec();
  cancelAllSpeechAndTimers();
  playEffect("beep");
  window._grinchMicListening = true;
  renderGrinchCheerStage(true);
  const fbNow = document.getElementById("grinchCheerFeedback");
  if (fbNow) fbNow.innerHTML = `<span class="text-emerald-700">🎙️ SŁUCHAM! Powiedz głośno: <strong>„${target.en}”</strong>!</span>`;

  let done = false;
  let lastHeard = "";
  setTimeout(() => {
    if (!window._grinchMicListening || state.grinchCheerGame !== gc) return;
    try {
      const rec = new SpeechRec();
      window._grinchSpeechRec = rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 10;

      rec.onresult = (e) => {
        if (done) return;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          for (let a = 0; a < e.results[i].length; a++) {
            const heard = (e.results[i][a].transcript || "").trim();
            if (heard) lastHeard = heard;
            if (typeof isSpeechMatchForWord === "function" && isSpeechMatchForWord(heard, target.en)) {
              done = true;
              stopGrinchSpeechRec();
              setTimeout(() => approveGrinchVoiceStep(heard), 140);
              return;
            }
          }
        }
      };

      rec.onerror = () => {
        if (done) return;
        done = true;
        stopGrinchSpeechRec();
        if (state.grinchCheerGame === gc) {
          renderGrinchCheerStage(true);
          const fbErr = document.getElementById("grinchCheerFeedback");
          if (fbErr) fbErr.innerHTML = `<span class="text-amber-700">🎧 Błąd mikrofonu — spróbuj ponownie lub kliknij 🔒 Zalicz (Tata)!</span>`;
        }
      };

      rec.onend = () => {
        if (done) return;
        done = true;
        stopGrinchSpeechRec();
        if (state.grinchCheerGame === gc) {
          renderGrinchCheerStage(true);
          const fbEnd = document.getElementById("grinchCheerFeedback");
          if (fbEnd) {
            fbEnd.innerHTML = lastHeard
              ? `<span class="text-amber-800">🎧 Usłyszałem: „${lastHeard}”. Spróbuj jeszcze raz lub kliknij 🔒 Zalicz (Tata)!</span>`
              : `<span class="text-amber-800">🎧 Nic nie usłyszałem. Kliknij 🎤 Mów teraz jeszcze raz!</span>`;
          }
        }
      };

      rec.start();
      window._grinchMicSafetyTimer = setTimeout(() => { if (!done) { try { rec.stop(); } catch (err) {} } }, 7000);
    } catch (e) {
      stopGrinchSpeechRec();
      renderGrinchCheerStage(true);
    }
  }, 160);
}

function openGrinchEarnedChest() {
  clearTimeout(window._grinchChestTimer);
  window._grinchChestTimer = null;
  const gc = state.grinchCheerGame;
  if (!gc || gc.chestOpened) return;
  const modal = document.getElementById("rewardPopupModal");
  if (modal && !modal.classList.contains("hidden")) return;

  gc.chestOpened = true;
  const btn = document.getElementById("grinchOpenChestBtn");
  if (btn) btn.classList.add("hidden");

  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && typeof processNextRewardInQueue === "function") {
    processNextRewardInQueue();
  }
}

function finishGrinchCheerAndReward() {
  const gc = state.grinchCheerGame;
  if (!gc || gc._rewarded) return;
  gc._rewarded = true;

  const profKey = getActiveProfileKey();
  const alreadyGotChestToday = hasEarnedGrinchChestToday(profKey);
  const p = ensurePlayerStructure(state.stats[profKey]);

  p.stars = (p.stars || 0) + 5;
  p.grinchCheeredCount = (p.grinchCheeredCount || 0) + 1;
  state.lastPlayedLessonId = "grinch_story";
  state.lastPlayedSubMode = "grinch_cheer_game";

  if (!alreadyGotChestToday) {
    writeGrinchChestEarnedDate(p, profKey);
    p.cups = (p.cups || 0) + 1;
    p.lessonCounts["grinch_story"] = (p.lessonCounts["grinch_story"] || 0) + 1;
    state.stats[profKey] = p;
    gc.chestEarnedNow = true;

    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
      advanceDailyQuestProgress(profKey, "rounds", 1);
    }

    const alreadyQueued = state.rewardQueue.some(r => r && r.profKey === profKey && r._grinchDaily);
    if (!alreadyQueued) {
      state.rewardQueue.push({
        profKey,
        _grinchDaily: true,
        achievement: { name: "💚 Przyjaciel Grincha (1x dziennie)", tier: 1 },
        chestType: "bronze"
      });
    }
  } else {
    state.stats[profKey] = p;
    gc.chestEarnedNow = false;
    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
    }
  }

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "grinch_story");

  const origProcessQueue = window.processNextRewardInQueue;
  window.processNextRewardInQueue = function() {};
  try {
    if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  } finally {
    window.processNextRewardInQueue = origProcessQueue;
  }

  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  playEffect("fanfare");
  renderGrinchCheerStage(true);

  const finalPlSpeech = gc.chestEarnedNow
    ? "Brawo! Rozweseliłeś Grincha i jego serce urosło! Zdobywasz pięć złotych gwiazdek oraz dzisiejszą skrzynię Grincha!"
    : "Brawo! Grinch znów jest szczęśliwy! Dostajesz pięć złotych gwiazdek, a kolejna skrzynia Grincha będzie czekać jutro!";

  speakSequence([
    { lang: "en", text: "I am a happy Grinch now! Thank you!" },
    { lang: "pl", text: finalPlSpeech }
  ], () => {
    if (state.grinchCheerGame !== gc || gc.stage !== "finale") return;
    const hasPending = (gc.chestEarnedNow && !gc.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0);
    if (hasPending) {
      window._grinchChestTimer = setTimeout(() => {
        if (state.grinchCheerGame !== gc || gc.stage !== "finale") return;
        openGrinchEarnedChest();
      }, 1400);
    }
  });
}

// ------------------------------------------------------------------------
// PODPIĘCIE LICZNIKÓW POD NOWE ODZNAKI (SPRZEDAWCA, ŁOWCA GRINCHA, TRENING 3 MIN)
// ------------------------------------------------------------------------
if (typeof finishShopSellerGameAndReward === "function") {
  const _origFinishSellerV1625 = finishShopSellerGameAndReward;
  finishShopSellerGameAndReward = function() {
    const sg = state.shopSellerGame;
    const shouldInc = Boolean(sg && !sg._rewarded);
    if (shouldInc) {
      const profKey = getActiveProfileKey();
      const p = ensurePlayerStructure(state.stats[profKey]);
      p.shopSellersCompleted = (p.shopSellersCompleted || 0) + 1;
      state.stats[profKey] = p;
    }
    return _origFinishSellerV1625.apply(this, arguments);
  };
}

if (typeof catchGrinchEasterEgg === "function") {
  const _origCatchGrinchV1625 = catchGrinchEasterEgg;
  catchGrinchEasterEgg = function() {
    const active = window._activeGrinchHeist;
    if (active && !active.caught && active.profKey && state.stats[active.profKey]) {
      const p = ensurePlayerStructure(state.stats[active.profKey]);
      p.grinchCaughtCount = (p.grinchCaughtCount || 0) + 1;
      state.stats[active.profKey] = p;
      const origProc = window.processNextRewardInQueue;
      window.processNextRewardInQueue = function() {};
      try {
        if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(active.profKey);
      } finally {
        window.processNextRewardInQueue = origProc;
      }
      saveCloudData();
    }
    return _origCatchGrinchV1625.apply(this, arguments);
  };
}

if (typeof playAgainCurrentLesson === "function") {
  const _origPlayAgainV1625 = playAgainCurrentLesson;
  playAgainCurrentLesson = function() {
    const lid = state.lastPlayedLessonId || state.currentLessonId;
    if (lid === "quick_daily_training" && typeof startQuickDailyTraining === "function") {
      return startQuickDailyTraining();
    }
    if (lid === "sentence_builder" && typeof startSentenceBuilderGame === "function") {
      return startSentenceBuilderGame();
    }
    if (lid === "where_is_wally" && typeof startWhereIsGame === "function") {
      return startWhereIsGame();
    }
    return _origPlayAgainV1625.apply(this, arguments);
  };
}
