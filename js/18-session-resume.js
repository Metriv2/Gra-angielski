/* ============================================================================
   PLIK: js/18-session-resume.js (v16.35)
   AUTO-ZAPIS I WZNAWIANIE LEKCJI (OPCJA A + KASOWANIE TYLKO PO KLIKNIĘCIU MENU)
   - ZAWSZE CZEKA NA WYBÓR PROFILU
   - NATYCHMIASTOWY ZAPIS DO CHMURY PO KAŻDYM ZADANIU
   - WZNAWIANIE Z CHMURY PO WYCZYSZCZENIU DANYCH TELEFONU
   - OBSŁUGA startGrandExam, startHardWordsTraining, color_mix_game I showStartScreen
   - BLOKADA PRZYPADKOWEGO ODŚWIEŻANIA PALCEM (PULL-TO-REFRESH)
   ============================================================================ */

(function ensureSessionResumeStyles() {
  if (document.getElementById("sessionResumeStyles")) return;
  const style = document.createElement("style");
  style.id = "sessionResumeStyles";
  style.textContent = `
    html, body {
      overscroll-behavior-y: contain;
    }
    @keyframes resumeToastSlide {
      0%   { opacity: 0; transform: translate(-50%, -16px); }
      15%  { opacity: 1; transform: translate(-50%, 0); }
      85%  { opacity: 1; transform: translate(-50%, 0); }
      100% { opacity: 0; transform: translate(-50%, -12px); }
    }
    .resume-toast-banner {
      animation: resumeToastSlide 4.5s ease forwards;
    }
  `;
  document.head.appendChild(style);
})();

const RESUME_LOCAL_PREFIX = "akademia_resume_v2_";

window._resumeActiveProfile = null;
window._resumeInGameplay = false;
window._resumeRestoringNow = false;
window._resumeLastSavedSig = "";
window._resumeExplicitMenuClickAt = 0;
window._resumeCloudWatchTimer = null;
window._resumeMutationDebounce = null;

function isResumeSupportedProfile(profKey) {
  return Boolean(profKey && profKey !== "duel" && state && state.stats && state.stats[profKey]);
}

function showResumeToast(text) {
  const old = document.getElementById("sessionResumeToast");
  if (old) old.remove();
  const div = document.createElement("div");
  div.id = "sessionResumeToast";
  div.className = "resume-toast-banner fixed top-3 left-1/2 z-[90] px-4 py-2 rounded-2xl bg-emerald-600 text-white font-extrabold text-xs md:text-sm shadow-2xl border-2 border-emerald-200 pointer-events-none text-center max-w-[92vw]";
  div.textContent = text;
  document.body.appendChild(div);
  setTimeout(() => { if (div.parentNode) div.remove(); }, 4600);
}

function stopCloudResumeWatcher() {
  clearInterval(window._resumeCloudWatchTimer);
  window._resumeCloudWatchTimer = null;
}

// ------------------------------------------------------------------------
// ODCZYT / ZAPIS / KASOWANIE SESJI (LOCALSTORAGE + CHMURA)
// ------------------------------------------------------------------------
function readLocalResumeRecord(profKey) {
  try {
    const raw = localStorage.getItem(RESUME_LOCAL_PREFIX + profKey);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function writeLocalResumeRecord(profKey, record) {
  try {
    if (!record) localStorage.removeItem(RESUME_LOCAL_PREFIX + profKey);
    else localStorage.setItem(RESUME_LOCAL_PREFIX + profKey, JSON.stringify(record));
  } catch (e) {}
}

function getRecordTimestamp(rec) {
  if (!rec || typeof rec !== "object") return 0;
  return Number(rec.clearedAt || rec.savedAt || 0);
}

function getEffectiveResumeSession(profKey) {
  if (!isResumeSupportedProfile(profKey)) return null;
  const localRec = readLocalResumeRecord(profKey);
  const player = state.stats[profKey];
  const cloudEqRec = (player && player.equipped && player.equipped.savedResumeSession) || null;
  const cloudTopRec = (player && player.savedResumeSession) || null;

  const candidates = [localRec, cloudEqRec, cloudTopRec].filter(Boolean);
  if (candidates.length === 0) return null;

  candidates.sort((a, b) => getRecordTimestamp(b) - getRecordTimestamp(a));
  const newest = candidates[0];
  if (!newest || newest.clearedAt || !newest.kind) return null;
  return newest;
}

function persistResumeSession(profKey, snapshot, syncCloud = false) {
  if (!isResumeSupportedProfile(profKey) || !snapshot) return;
  writeLocalResumeRecord(profKey, snapshot);

  const p = ensurePlayerStructure(state.stats[profKey]);
  p.savedResumeSession = snapshot;
  if (!p.equipped || typeof p.equipped !== "object") p.equipped = {};
  p.equipped.savedResumeSession = snapshot;
  state.stats[profKey] = p;

  if (syncCloud && typeof saveCloudData === "function") {
    saveCloudData();
  }
}

function clearSavedSessionForProfile(profKey, syncCloud = true) {
  if (!profKey || profKey === "duel") return;
  const tombstone = { clearedAt: Date.now() };
  writeLocalResumeRecord(profKey, tombstone);
  window._resumeLastSavedSig = "";

  if (state && state.stats && state.stats[profKey]) {
    const p = ensurePlayerStructure(state.stats[profKey]);
    p.savedResumeSession = tombstone;
    if (!p.equipped || typeof p.equipped !== "object") p.equipped = {};
    p.equipped.savedResumeSession = tombstone;
    state.stats[profKey] = p;
    if (syncCloud && typeof saveCloudData === "function") {
      saveCloudData();
    }
  }
}

// ------------------------------------------------------------------------
// BUDOWANIE LEKKIEJ MIGAWKI AKTUALNEJ LEKCJI LUB MINI-GRY
// ------------------------------------------------------------------------
function isShowingLessonEndScreen() {
  const mc = document.getElementById("mainContainer");
  if (!mc) return false;
  return Boolean(mc.querySelector('[onclick*="playAgainCurrentLesson"]'));
}

function buildCurrentSessionSnapshot() {
  if (!state || !isResumeSupportedProfile(state.profile)) return null;
  if (!window._resumeInGameplay) return null;
  if (state.isCoopDragonMode || state.isSoloDragonMode || state.isRobotBossMode) return null;
  if (typeof isGuestPartyActive === "function" && isGuestPartyActive()) return null;

  const lid = state.currentLessonId;
  const sub = state.currentSubMode;
  if (!lid || sub === "flashcards") return null;

  // Wykluczamy tryb 2 graczy oraz wieloetapowe mini-gry z własnym stanem (nie pasują do standardowego quizu)
  if (
    ["party_mode", "pancakes_cooking", "snowman_winter", "christmas_santa"].includes(lid) &&
    ["party_setup", "pancake_cooking_game", "snowman_builder_game", "christmas_tree_game"].includes(sub)
  ) {
    return null;
  }
  if (sub === "shop_seller_game") return null;

  // 1. Mini-gra: Rozwesel Grincha
  if (lid === "grinch_story" && sub === "grinch_cheer_game" && state.grinchCheerGame) {
    const gc = state.grinchCheerGame;
    if (gc.stage !== "play" || !Array.isArray(gc.tasks) || gc.stepIdx >= gc.tasks.length) {
      return { _finished: true };
    }
    return {
      kind: "grinch_cheer",
      lessonId: lid,
      subMode: sub,
      tasks: gc.tasks.map(t => ({ id: t.id, isVoiceStep: Boolean(t.isVoiceStep) })),
      stepIdx: gc.stepIdx,
      heartLevel: gc.heartLevel || 0,
      mistakes: gc.mistakes || 0,
      label: `Rozwesel Grincha (${gc.stepIdx + 1}/${gc.tasks.length})`,
      sig: `grinch|${gc.stepIdx}|${gc.heartLevel}|${gc.mistakes}`,
      savedAt: Date.now()
    };
  }

  // 2. Mini-gra: Budowniczy Zdań
  if (lid === "sentence_builder" && state.sentenceGame) {
    const sg = state.sentenceGame;
    if (!Array.isArray(sg.questions) || sg.idx >= sg.questions.length) {
      return { _finished: true };
    }
    return {
      kind: "sentence_builder",
      lessonId: lid,
      subMode: sub,
      questions: sg.questions.map(q => ({ id: q.id, isVoice: Boolean(q._isVoiceQuestion) })),
      idx: sg.idx,
      score: sg.score || 0,
      mistakes: sg.mistakes || 0,
      results: Array.isArray(sg.results) ? sg.results.slice(0, sg.idx) : [],
      label: `Historyjki i Zdania (${sg.idx + 1}/${sg.questions.length})`,
      sig: `sb|${sg.idx}|${sg.score}|${sg.mistakes}`,
      savedAt: Date.now()
    };
  }

  // 3. Mini-gra: Gdzie jest...? (Wally)
  if (lid === "where_is_wally" && state.whereIsGame) {
    const wg = state.whereIsGame;
    if (!Array.isArray(wg.targets) || wg.roundIdx >= wg.targets.length) {
      return { _finished: true };
    }
    return {
      kind: "where_is_wally",
      lessonId: lid,
      subMode: sub,
      targetIds: wg.targets.map(t => t.id),
      sceneIds: (wg.scenes || []).map(s => s.id),
      roundIdx: wg.roundIdx,
      score: wg.score || 0,
      mistakes: wg.mistakes || 0,
      roundMistakes: wg.roundMistakes || 0,
      results: Array.isArray(wg.results) ? wg.results.slice(0, wg.roundIdx) : [],
      hintUsedInRound: Boolean(wg.hintUsedInRound),
      label: `Gdzie jest...? (${wg.roundIdx + 1}/${wg.targets.length})`,
      sig: `wally|${wg.roundIdx}|${wg.score}|${wg.mistakes}`,
      savedAt: Date.now()
    };
  }

  // 4. Mini-gra: Zimowy Warsztat — Kolorowanka
  if (lid === "winter_workshop" && sub === "coloring_workshop_game" && state.workshopColorGame) {
    const wc = state.workshopColorGame;
    if (wc.stage !== "play" || !Array.isArray(wc.tasks) || wc.stepIdx >= wc.tasks.length) {
      return { _finished: true };
    }
    return {
      kind: "coloring_workshop",
      lessonId: lid,
      subMode: sub,
      tasks: wc.tasks.map(t => ({ objId: t.obj.id, colorId: t.color.id })),
      stepIdx: wc.stepIdx,
      selectedColorId: wc.selectedColorId || null,
      coloredMap: Object.assign({}, wc.coloredMap || {}),
      mistakes: wc.mistakes || 0,
      stepHadMistake: Boolean(wc.stepHadMistake),
      results: Array.isArray(wc.results) ? wc.results.slice(0, wc.stepIdx) : [],
      label: `Kolorowanka (${wc.stepIdx + 1}/${wc.tasks.length})`,
      sig: `ws|${wc.stepIdx}|${Object.keys(wc.coloredMap || {}).length}|${wc.mistakes}`,
      savedAt: Date.now()
    };
  }

  // 5. Standardowe lekcje (Quiz, Ze słuchu, Literki, Wymowa, Kolorowe Przedmioty, Sprawdzian, Trudne Słówka, Trening Dnia)
  if (Array.isArray(state.roundQuestions) && state.roundQuestions.length > 0) {
    const rIdx = Number(state.roundIndex || 0);
    if (rIdx >= state.roundQuestions.length || isShowingLessonEndScreen()) {
      return { _finished: true };
    }
    const lessonObj = Array.isArray(state.lessons) ? state.lessons.find(l => l && l.id === lid) : null;
    const titleShort = lessonObj && lessonObj.title
      ? lessonObj.title
      : (lid === "grand_exam" ? "Wielki Sprawdzian" : (lid === "hard_words_training" ? "Trudne Słówka" : (lid === "quick_daily_training" ? "Trening Dnia" : "Lekcja")));
    return {
      kind: "standard",
      lessonId: lid,
      subMode: sub || "listen_pick",
      isExamMode: Boolean(state.isExamMode),
      isHardWordsMode: Boolean(state.isHardWordsMode),
      roundIndex: rIdx,
      roundScore: Number(state.roundScore || 0),
      roundMistakes: Number(state.roundMistakes || 0),
      roundResults: Array.isArray(state.roundResults) ? state.roundResults.slice(0, rIdx) : [],
      questionKeys: state.roundQuestions.map(q => ({
        en: q && q.en ? String(q.en) : ""
      })),
      label: `${titleShort} (zadanie ${rIdx + 1}/${state.roundQuestions.length})`,
      sig: `std|${lid}|${sub}|${rIdx}|${state.roundScore || 0}|${state.roundMistakes || 0}`,
      savedAt: Date.now()
    };
  }

  return null;
}

function syncActiveSessionSnapshot(forceCloud = false) {
  if (window._resumeRestoringNow || !state || !isResumeSupportedProfile(state.profile)) return;
  const snap = buildCurrentSessionSnapshot();
  if (!snap) return;

  if (snap._finished) {
    window._resumeInGameplay = false;
    clearSavedSessionForProfile(state.profile, true);
    return;
  }

  const changed = snap.sig !== window._resumeLastSavedSig;
  if (changed || forceCloud) {
    window._resumeLastSavedSig = snap.sig;
    const cleanSnap = Object.assign({}, snap);
    delete cleanSnap.sig;
    persistResumeSession(state.profile, cleanSnap, true);
  }
}

// ------------------------------------------------------------------------
// ODTWARZANIE ZAPISANEJ LEKCJI LUB MINI-GRY (OPCJA A — PO WYBORZE PROFILU)
// ------------------------------------------------------------------------
function findStandardQuestionRenderer() {
  const names = [
    "renderCurrentQuestion",
    "renderQuestion",
    "renderNextQuestion",
    "renderRoundQuestion",
    "renderGameQuestion",
    "renderQuizQuestion",
    "renderActiveQuestion",
    "showCurrentQuestion",
    "loadCurrentQuestion",
    "loadQuestion",
    "showQuestion",
    "renderGame"
  ];
  for (let i = 0; i < names.length; i++) {
    if (typeof window[names[i]] === "function") return window[names[i]];
  }
  return null;
}

function reconstructStandardQuestions(lessonId, questionKeys) {
  if (!Array.isArray(questionKeys) || questionKeys.length === 0) return null;
  const allLessons = [
    ...(Array.isArray(state.lessons) ? state.lessons : []),
    ...(typeof FULL_LESSONS_DATABASE !== "undefined" && Array.isArray(FULL_LESSONS_DATABASE) ? FULL_LESSONS_DATABASE : [])
  ];
  const primary = allLessons.find(l => l && l.id === lessonId);
  const searchPools = [];
  if (primary && Array.isArray(primary.items)) searchPools.push(primary.items);
  allLessons.forEach(l => {
    if (l && Array.isArray(l.items)) searchPools.push(l.items);
  });

  const rebuilt = [];
  for (let i = 0; i < questionKeys.length; i++) {
    const k = questionKeys[i];
    let found = null;
    for (let p = 0; p < searchPools.length && !found; p++) {
      found = searchPools[p].find(it =>
        it && String(it.en || "").toLowerCase() === String(k.en || "").toLowerCase()
      );
    }

    // Dynamiczne odtwarzanie pytań z trybu "Kolorowe Przedmioty" (np. "Red carrot")
    if (!found && k && k.en && typeof COLOR_MIX_COLORS !== "undefined" && typeof COLOR_MIX_OBJECTS !== "undefined" && typeof buildColorMixEntry === "function") {
      const m = String(k.en).trim().toLowerCase().match(/^([a-z]+)\s+([a-z]+)$/);
      if (m) {
        const col = COLOR_MIX_COLORS.find(c => c.en.toLowerCase() === m[1]);
        const obj = COLOR_MIX_OBJECTS.find(o => o.en.toLowerCase() === m[2]);
        if (col && obj) found = buildColorMixEntry(col, obj);
      }
    }
    if (!found && k && k.en && typeof normalizeCustomIconForWord === "function") {
      const dyn = normalizeCustomIconForWord({ en: k.en, pl: k.en, icon: "🎨" }, false);
      if (dyn && dyn.colorEn && dyn.objEn) found = dyn;
    }

    if (found) rebuilt.push(Object.assign({}, found));
  }
  return rebuilt.length === questionKeys.length ? rebuilt : null;
}

function hideWhatsNewModalSilently() {
  clearTimeout(window._whatsNewAutoOpenTimer);
  const modal = document.getElementById("whatsNewModal");
  if (modal && !modal.classList.contains("hidden")) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

function restoreSavedSessionForProfile(profKey, snap, fromCloud = false) {
  if (!snap || !profKey || !state || state.profile !== profKey) return false;
  stopCloudResumeWatcher();
  hideWhatsNewModalSilently();

  window._resumeRestoringNow = true;
  window._resumeInGameplay = true;

  let restored = false;
  try {
    // 1. Rozwesel Grincha
    if (snap.kind === "grinch_cheer" && typeof startGrinchCheerMiniGame === "function" && typeof getGrinchCheerTasksPool === "function") {
      const pool = getGrinchCheerTasksPool();
      const tasks = (snap.tasks || []).map(t => {
        const found = pool.find(p => p.id === t.id);
        return found ? Object.assign({}, found, { isVoiceStep: Boolean(t.isVoiceStep) }) : null;
      }).filter(Boolean);

      if (tasks.length > 0 && snap.stepIdx < tasks.length) {
        startGrinchCheerMiniGame();
        if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
        state.grinchCheerGame.tasks = tasks;
        state.grinchCheerGame.stepIdx = snap.stepIdx;
        state.grinchCheerGame.heartLevel = snap.heartLevel || 0;
        state.grinchCheerGame.mistakes = snap.mistakes || 0;
        state.grinchCheerGame.choices = [];
        state.grinchCheerGame.introSpoken = true;
        state.grinchCheerGame._transitioning = false;
        renderGrinchCheerStage(false);
        restored = true;
      }
    }

    // 2. Budowniczy Zdań
    else if (snap.kind === "sentence_builder" && typeof startSentenceBuilderGame === "function" && typeof getSentenceBuilderPool === "function") {
      const pool = getSentenceBuilderPool();
      const questions = (snap.questions || []).map(q => {
        const found = pool.find(p => p.id === q.id);
        return found ? Object.assign({}, found, { _isVoiceQuestion: Boolean(q.isVoice) }) : null;
      }).filter(Boolean);

      if (questions.length > 0 && snap.idx < questions.length) {
        startSentenceBuilderGame();
        if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
        state.sentenceGame.questions = questions;
        state.sentenceGame.idx = snap.idx;
        state.sentenceGame.score = snap.score || 0;
        state.sentenceGame.mistakes = snap.mistakes || 0;
        state.sentenceGame.results = Array.isArray(snap.results) ? snap.results.slice(0, snap.idx) : [];
        state.sentenceGame.introSpoken = true;
        if (typeof prepareSentenceQuestionState === "function") prepareSentenceQuestionState();
        renderSentenceBuilderQuestion(false);
        restored = true;
      }
    }

    // 3. Gdzie jest...? (Wally)
    else if (snap.kind === "where_is_wally" && typeof startWhereIsGame === "function" && typeof getWhereIsObjectsCatalog === "function") {
      const catalog = getWhereIsObjectsCatalog();
      const targets = (snap.targetIds || []).map(id => catalog.find(c => c.id === id)).filter(Boolean);
      const scenes = (typeof WHERE_IS_SCENES !== "undefined" ? (snap.sceneIds || []).map(id => WHERE_IS_SCENES.find(s => s.id === id)).filter(Boolean) : []);

      if (targets.length > 0 && snap.roundIdx < targets.length) {
        startWhereIsGame();
        if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
        state.whereIsGame.targets = targets;
        if (scenes.length > 0) state.whereIsGame.scenes = scenes;
        state.whereIsGame.roundIdx = snap.roundIdx;
        state.whereIsGame.score = snap.score || 0;
        state.whereIsGame.mistakes = snap.mistakes || 0;
        state.whereIsGame.roundMistakes = snap.roundMistakes || 0;
        state.whereIsGame.results = Array.isArray(snap.results) ? snap.results.slice(0, snap.roundIdx) : [];
        state.whereIsGame.hintUsedInRound = Boolean(snap.hintUsedInRound);
        state.whereIsGame.introSpoken = true;
        if (typeof buildWhereIsBoardForCurrentRound === "function") buildWhereIsBoardForCurrentRound();
        renderWhereIsGameStage(false);
        restored = true;
      }
    }

    // 4. Zimowy Warsztat — Kolorowanka
    else if (snap.kind === "coloring_workshop" && typeof startWorkshopColoringGame === "function" && typeof WORKSHOP_COLOR_OBJECTS !== "undefined" && typeof WORKSHOP_CRAYONS !== "undefined") {
      const tasks = (snap.tasks || []).map(t => {
        const obj = WORKSHOP_COLOR_OBJECTS.find(o => o.id === t.objId);
        const color = WORKSHOP_CRAYONS.find(c => c.id === t.colorId);
        return (obj && color) ? { obj, color } : null;
      }).filter(Boolean);

      if (tasks.length > 0 && snap.stepIdx < tasks.length) {
        startWorkshopColoringGame();
        if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
        state.workshopColorGame.tasks = tasks;
        state.workshopColorGame.stepIdx = snap.stepIdx;
        state.workshopColorGame.selectedColorId = snap.selectedColorId || null;
        state.workshopColorGame.coloredMap = Object.assign({}, snap.coloredMap || {});
        state.workshopColorGame.mistakes = snap.mistakes || 0;
        state.workshopColorGame.stepHadMistake = Boolean(snap.stepHadMistake);
        state.workshopColorGame.results = Array.isArray(snap.results) ? snap.results.slice(0, snap.stepIdx) : [];
        state.workshopColorGame.introSpoken = true;
        state.workshopColorGame._transitioning = false;
        renderWorkshopColoringStage(false);
        restored = true;
      }
    }

    // 5. Standardowe lekcje (Quiz / Ze słuchu / Literki / Wymowa / Sprawdzian / Trudne / Trening)
    else if (snap.kind === "standard") {
      const rebuilt = reconstructStandardQuestions(snap.lessonId, snap.questionKeys);
      const renderFn = findStandardQuestionRenderer();

      if (snap.lessonId === "quick_daily_training" && typeof startQuickDailyTraining === "function") {
        startQuickDailyTraining();
      } else if (snap.isExamMode && typeof startGrandExam === "function") {
        startGrandExam();
      } else if (snap.isHardWordsMode && typeof startHardWordsTraining === "function") {
        startHardWordsTraining();
      } else if (typeof startLesson === "function") {
        startLesson(snap.lessonId, snap.subMode || "listen_pick");
      }

      if (Array.isArray(state.roundQuestions) && state.roundQuestions.length > 0) {
        if (rebuilt && rebuilt.length > snap.roundIndex) {
          state.roundQuestions = rebuilt;
        }
        const safeIdx = Math.min(Number(snap.roundIndex || 0), state.roundQuestions.length - 1);
        state.roundIndex = Math.max(0, safeIdx);
        state.roundScore = Number(snap.roundScore || 0);
        state.roundMistakes = Number(snap.roundMistakes || 0);
        state.roundResults = Array.isArray(snap.roundResults) ? snap.roundResults.slice(0, state.roundIndex) : [];

        if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
        if (typeof renderFn === "function") renderFn();
        restored = true;
      }
    }
  } catch (e) {
    restored = false;
  } finally {
    window._resumeRestoringNow = false;
  }

  if (restored) {
    const cur = buildCurrentSessionSnapshot();
    if (cur && cur.sig) window._resumeLastSavedSig = cur.sig;
    const prefix = fromCloud ? "☁️ Wznowiono z chmury:" : "🔄 Wznowiono:";
    showResumeToast(snap.label ? `${prefix} ${snap.label}` : `${prefix} przerwaną lekcję!`);
  } else {
    window._resumeInGameplay = false;
  }

  return restored;
}

// Po wyczyszczeniu danych telefonu: czeka w tle aż loadCloudData() dostarczy zapis z chmury
function startCloudResumeWatcher(profKey) {
  stopCloudResumeWatcher();
  if (!isResumeSupportedProfile(profKey)) return;

  const startedAt = Date.now();
  window._resumeCloudWatchTimer = setInterval(() => {
    if (!state || state.profile !== profKey || window._resumeInGameplay || window._resumeRestoringNow) {
      stopCloudResumeWatcher();
      return;
    }
    if (Date.now() - startedAt > 12000) {
      stopCloudResumeWatcher();
      return;
    }
    const saved = getEffectiveResumeSession(profKey);
    if (saved) {
      stopCloudResumeWatcher();
      restoreSavedSessionForProfile(profKey, saved, true);
    }
  }, 300);
}

// ------------------------------------------------------------------------
// WYKRYWANIE RĘCZNEGO KLIKNIĘCIA "MENU 🏠" LUB ZMIANY PROFILU
// ------------------------------------------------------------------------
document.addEventListener("click", (ev) => {
  const btn = ev.target && ev.target.closest ? ev.target.closest("button, a") : null;
  if (!btn) return;
  const onclickAttr = String(btn.getAttribute("onclick") || "");
  const btnText = String(btn.textContent || "");

  // Ręczne kliknięcie powrotu do Menu -> jedyny przypadek (poza ukończeniem), który kasuje zapis!
  if (onclickAttr.includes("showLessonMenu")) {
    window._resumeExplicitMenuClickAt = Date.now();
    stopCloudResumeWatcher();
    return;
  }

  // Ręczna zmiana gracza / powrót do ekranu profili -> zapisujemy stan do chmury, NIE kasujemy!
  if (
    onclickAttr.includes("showStartScreen") ||
    onclickAttr.includes("showProfile") ||
    onclickAttr.includes("logout") ||
    onclickAttr.includes("changeProfile") ||
    btnText.includes("Zmień gracza") ||
    btnText.includes("Wyloguj")
  ) {
    syncActiveSessionSnapshot(true);
    stopCloudResumeWatcher();
    window._resumeActiveProfile = null;
    window._resumeInGameplay = false;
  }
}, true);

// ------------------------------------------------------------------------
// PODPIĘCIE POD START LEKCJI, LOGOWANIE PROFILU I SHOWLESSONMENU
// ------------------------------------------------------------------------
function markGameplayStartedForResume() {
  stopCloudResumeWatcher();
  if (state && isResumeSupportedProfile(state.profile)) {
    window._resumeInGameplay = true;
    window._resumeLastSavedSig = "";
    setTimeout(() => syncActiveSessionSnapshot(true), 250);
  }
}

[
  "startLesson",
  "startGrandExam",
  "startHardWordsTraining",
  "startQuickDailyTraining",
  "startGrinchCheerMiniGame",
  "startSentenceBuilderGame",
  "startWhereIsGame",
  "startWorkshopColoringGame"
].forEach(fnName => {
  if (typeof window[fnName] === "function") {
    const orig = window[fnName];
    window[fnName] = function() {
      const res = orig.apply(this, arguments);
      if (!window._resumeRestoringNow) markGameplayStartedForResume();
      return res;
    };
  }
});

["selectProfile", "chooseProfile", "switchProfile", "loginProfile"].forEach(fnName => {
  if (typeof window[fnName] === "function") {
    const orig = window[fnName];
    window[fnName] = function() {
      syncActiveSessionSnapshot(true);
      stopCloudResumeWatcher();
      window._resumeActiveProfile = null;
      window._resumeInGameplay = false;
      return orig.apply(this, arguments);
    };
  }
});

if (typeof showLessonMenu === "function") {
  const _origShowLessonMenuV1635Resume = showLessonMenu;
  showLessonMenu = function() {
    const profKey = state ? state.profile : null;
    const isExplicitMenuClick = (Date.now() - (window._resumeExplicitMenuClickAt || 0)) < 1200;

    // 1. Ochrona przed wyrzuceniem z aktywnej gry przez spóźnione odświeżenie w tle (np. po loadCloudData)
    if (
      isResumeSupportedProfile(profKey) &&
      profKey === window._resumeActiveProfile &&
      window._resumeInGameplay &&
      !isExplicitMenuClick &&
      !window._resumeRestoringNow
    ) {
      return;
    }

    // 2. Świeże wejście na profil -> OPCJA A (wznów zapis lokalny lub poczekaj na chmurę)
    const isFreshLogin = Boolean(isResumeSupportedProfile(profKey) && profKey !== window._resumeActiveProfile);
    if (isFreshLogin) {
      window._resumeActiveProfile = profKey;
      const res = _origShowLessonMenuV1635Resume.apply(this, arguments);
      const saved = getEffectiveResumeSession(profKey);
      if (saved) {
        hideWhatsNewModalSilently();
        setTimeout(() => {
          if (state.profile === profKey) {
            restoreSavedSessionForProfile(profKey, saved, false);
          }
        }, 70);
      } else {
        startCloudResumeWatcher(profKey);
      }
      return res;
    }

    // 3. Ręczne kliknięcie "Menu 🏠" w trakcie gry -> SKASUJ zapis!
    if (isResumeSupportedProfile(profKey) && isExplicitMenuClick && !window._resumeRestoringNow) {
      window._resumeExplicitMenuClickAt = 0;
      window._resumeInGameplay = false;
      clearSavedSessionForProfile(profKey, true);
    }

    return _origShowLessonMenuV1635Resume.apply(this, arguments);
  };
}

// ------------------------------------------------------------------------
// NATYCHMIASTOWY AUTO-ZAPIS PO KAŻDEJ ZMIANIE EKRANU GRY + MINIMALIZACJA
// ------------------------------------------------------------------------
(function attachMainContainerResumeObserver() {
  const startObs = () => {
    const mc = document.getElementById("mainContainer");
    if (!mc || window._resumeDomObserver) return;
    window._resumeDomObserver = new MutationObserver(() => {
      if (!window._resumeInGameplay || window._resumeRestoringNow) return;
      clearTimeout(window._resumeMutationDebounce);
      window._resumeMutationDebounce = setTimeout(() => {
        syncActiveSessionSnapshot(false);
      }, 300);
    });
    window._resumeDomObserver.observe(mc, { childList: true, subtree: true });
  };
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startObs);
  } else {
    startObs();
  }
})();

document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "hidden") {
    syncActiveSessionSnapshot(true);
  }
});

window.addEventListener("pagehide", () => {
  syncActiveSessionSnapshot(true);
});
