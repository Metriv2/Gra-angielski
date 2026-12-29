/* ============================================================================
   PLIK: js/06-menu-modes.js (CZĘŚĆ 1/2 — v16.35)
   KOLOROWE PRZEDMIOTY, FILTR ARENY WALK, PULE WIEKOWE, ZADANIE DNIA I KOŁO
   ============================================================================ */

const COLOR_MIX_COLORS = [
  { en: "Red",    dot: "🔴", bg: "#fee2e2", border: "#ef4444", m: "Czerwony",     f: "Czerwona",     n: "Czerwone" },
  { en: "Blue",   dot: "🔵", bg: "#dbeafe", border: "#3b82f6", m: "Niebieski",    f: "Niebieska",    n: "Niebieskie" },
  { en: "Green",  dot: "🟢", bg: "#dcfce7", border: "#22c55e", m: "Zielony",      f: "Zielona",      n: "Zielone" },
  { en: "Yellow", dot: "🟡", bg: "#fef9c3", border: "#eab308", m: "Żółty",        f: "Żółta",        n: "Żółte" },
  { en: "Orange", dot: "🟠", bg: "#ffedd5", border: "#f97316", m: "Pomarańczowy", f: "Pomarańczowa", n: "Pomarańczowe" },
  { en: "Purple", dot: "🟣", bg: "#f3e8ff", border: "#a855f7", m: "Fioletowy",    f: "Fioletowa",    n: "Fioletowe" },
  { en: "Pink",   dot: "🌸", bg: "#fce7f3", border: "#ec4899", m: "Różowy",       f: "Różowa",       n: "Różowe" },
  { en: "Brown",  dot: "🟤", bg: "#f5ebe6", border: "#78350f", m: "Brązowy",      f: "Brązowa",      n: "Brązowe" },
  { en: "Black",  dot: "⚫", bg: "#e2e8f0", border: "#1e293b", m: "Czarny",       f: "Czarna",       n: "Czarne" },
  { en: "White",  dot: "⚪", bg: "#f8fafc", border: "#94a3b8", m: "Biały",        f: "Biała",        n: "Białe" }
];

const COLOR_MIX_OBJECTS = [
  { en: "carrot",     pl: "marchewka",  gender: "f", icon: "🥕" },
  { en: "apple",      pl: "jabłko",     gender: "n", icon: "🍎" },
  { en: "banana",     pl: "banan",      gender: "m", icon: "🍌" },
  { en: "strawberry", pl: "truskawka",  gender: "f", icon: "🍓" },
  { en: "broccoli",   pl: "brokuł",     gender: "m", icon: "🥦" },
  { en: "tomato",     pl: "pomidor",    gender: "m", icon: "🍅" },
  { en: "cucumber",   pl: "ogórek",     gender: "m", icon: "🥒" },
  { en: "pear",       pl: "gruszka",    gender: "f", icon: "🍐" },
  { en: "watermelon", pl: "arbuz",      gender: "m", icon: "🍉" },
  { en: "grapes",     pl: "winogrono",  gender: "n", icon: "🍇" },
  { en: "frog",       pl: "żabka",      gender: "f", icon: "🐸" },
  { en: "bear",       pl: "niedźwiedź", gender: "m", icon: "🐻" },
  { en: "pig",        pl: "świnka",     gender: "f", icon: "🐷" },
  { en: "whale",      pl: "wieloryb",   gender: "m", icon: "🐳" }
];

function buildColorMixEntry(colorObj, itemObj) {
  const adjPl = colorObj[itemObj.gender] || colorObj.m;
  return {
    en: `${colorObj.en} ${itemObj.en}`,
    pl: `${adjPl} ${itemObj.pl}`,
    colorEn: colorObj.en,
    objEn: itemObj.en,
    colorBg: colorObj.bg,
    colorBorder: colorObj.border,
    colorDot: colorObj.dot,
    objIcon: itemObj.icon,
    icon: `${colorObj.dot}${itemObj.icon}`,
    age: [4, 6]
  };
}

function generateColorMixRoundQuestions(count) {
  const list = [];
  for (let i = 0; i < count; i++) {
    const col = COLOR_MIX_COLORS[Math.floor(Math.random() * COLOR_MIX_COLORS.length)];
    const obj = COLOR_MIX_OBJECTS[Math.floor(Math.random() * COLOR_MIX_OBJECTS.length)];
    list.push(buildColorMixEntry(col, obj));
  }
  return list;
}

function buildColorMixChoicesForQuestion(q) {
  const isIgor = isEffectiveIgorMode();
  const numColors = isIgor ? 2 : 3;
  const targetColor = COLOR_MIX_COLORS.find(c => c.en === q.colorEn) || COLOR_MIX_COLORS[0];
  const targetObj = COLOR_MIX_OBJECTS.find(o => o.en === q.objEn) || COLOR_MIX_OBJECTS[0];
  const otherColors = shuffleArray(COLOR_MIX_COLORS.filter(c => c.en !== targetColor.en)).slice(0, numColors - 1);
  const selectedColors = [targetColor, ...otherColors];
  const otherObj = shuffleArray(COLOR_MIX_OBJECTS.filter(o => o.en !== targetObj.en))[0] || COLOR_MIX_OBJECTS[1];
  const choices = [];
  [targetObj, otherObj].forEach(obj => {
    selectedColors.forEach(col => choices.push(buildColorMixEntry(col, obj)));
  });
  return shuffleArray(choices);
}

function isWordEligibleForMicPrompt(q) {
  if (!q || !q.en || !q.pl) return false;
  if (q.prep || (q.colorEn && q.objEn)) return false;
  return true;
}

function injectAudioOnlyQuestionsIntoRound(questions, ratio = 0.35) {
  if (!Array.isArray(questions) || questions.length === 0) return questions;
  const eligibleIndices = [];
  questions.forEach((q, idx) => {
    if (!q || !q.en || !q.pl) return;
    const isDay = typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q);
    const isSpecialVisual = Boolean((q.prep && q.container) || (q.colorEn && q.objEn));
    const isMic = Boolean(q._dragonMicQuestion || q._duelMicQuestion || q._inlineMicQuestion || q._examModeType === "mic_game");
    if (!isMic && !isSpecialVisual && !isDay && !q.audioOnly) {
      eligibleIndices.push(idx);
    }
  });

  const targetCount = eligibleIndices.length > 0 && ratio > 0
    ? Math.max(1, Math.round(eligibleIndices.length * ratio))
    : 0;
  const picked = new Set(shuffleArray(eligibleIndices).slice(0, targetCount));

  return questions.map((q, idx) => {
    const copy = Object.assign({}, q);
    if (typeof normalizeCustomIconForWord === "function") normalizeCustomIconForWord(copy, false);
    const isDay = typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(copy);
    if (copy._dragonMicQuestion || copy._duelMicQuestion || copy._inlineMicQuestion || copy._examModeType === "mic_game") {
      copy._audioOnlyQuestion = false;
      return copy;
    }
    if (copy.audioOnly || isDay || picked.has(idx)) {
      if (isDay) copy.audioOnly = true;
      copy._audioOnlyQuestion = true;
      if (!copy._audioDirection) {
        copy._audioDirection = Math.random() < 0.5 ? "pl_to_en" : "en_to_pl";
      }
    }
    return copy;
  });
}

function injectOccasionalInlineMicQuestion(questions, count = 1) {
  if (!Array.isArray(questions) || questions.length < 4 || count <= 0) return questions;
  const eligible = [];
  questions.forEach((q, idx) => {
    if (idx > 0 && isWordEligibleForMicPrompt(q) && !q._dragonMicQuestion && !q._duelMicQuestion && !q._inlineMicQuestion) {
      eligible.push(idx);
    }
  });
  shuffleArray(eligible).slice(0, count).forEach(idx => {
    questions[idx]._inlineMicQuestion = true;
    questions[idx]._audioOnlyQuestion = false;
  });
  return questions;
}

function isTataSandboxBrothersMode() {
  if (state.profile === "tata" || state.returnProfileAfterBrothers === "tata") return true;
  if (typeof isGuestPartyActive === "function" && isGuestPartyActive() && state.guestSession && state.guestSession.hostKey === "tata") {
    return true;
  }
  return false;
}

function getVisibleLessonItems(items, applyAgeFilter = true, lessonIdOverride = null) {
  if (state && state.lessons && typeof normalizePancakesIconsInLessons === "function") {
    normalizePancakesIconsInLessons(state.lessons);
  }
  if (!Array.isArray(items)) return [];
  const isTataContext = isTataSandboxBrothersMode();
  let list = isTataContext ? [...items] : items.filter(it => !it.testOnly);
  if (applyAgeFilter && isEffectiveIgorMode(lessonIdOverride)) {
    const ageFiltered = list.filter(it => !Array.isArray(it.age) || it.age.includes(4));
    if (ageFiltered.length > 0) list = ageFiltered;
  }
  return list;
}

// ------------------------------------------------------------------------
// WYBÓR ZAKRESU LEKCJI DO ARENY WALK (WSZYSTKIE VS WYBRANE / OSTATNIE)
// ------------------------------------------------------------------------
window._arenaFilterExpanded = false;

function getArenaSelectableLessons() {
  const isTataContext = isTataSandboxBrothersMode();
  return (state.lessons || []).filter(l =>
    l && (!l.testOnly || isTataContext) &&
    l.type !== "prepositions" && l.type !== "mic_only" && l.type !== "memory_game" && l.type !== "sentence_builder" && l.type !== "where_is_game" &&
    Array.isArray(l.items) && l.items.length > 0
  );
}

function getEffectiveArenaLessonFilterSet() {
  const raw = Array.isArray(state.arenaSelectedLessonIds) ? state.arenaSelectedLessonIds : [];
  if (raw.length === 0) return null;
  const validIds = new Set(getArenaSelectableLessons().map(l => l.id));
  const filtered = raw.filter(id => validIds.has(id));
  return filtered.length > 0 ? new Set(filtered) : null;
}

function toggleArenaLessonFilter(lessonId) {
  if (!Array.isArray(state.arenaSelectedLessonIds)) state.arenaSelectedLessonIds = [];
  if (state.arenaSelectedLessonIds.includes(lessonId)) {
    state.arenaSelectedLessonIds = state.arenaSelectedLessonIds.filter(id => id !== lessonId);
  } else {
    state.arenaSelectedLessonIds.push(lessonId);
  }
  playEffect("beep");
  if (typeof showLessonMenu === "function") showLessonMenu();
}

function setArenaLessonFilterPreset(mode) {
  if (mode === "recent") {
    const selectable = getArenaSelectableLessons();
    state.arenaSelectedLessonIds = selectable.slice(-3).map(l => l.id);
    window._arenaFilterExpanded = true;
  } else {
    state.arenaSelectedLessonIds = [];
  }
  playEffect("beep");
  if (typeof showLessonMenu === "function") showLessonMenu();
}

function collectBrothersPoolsByAge(useArenaFilter = true) {
  if (state && state.lessons && typeof normalizePancakesIconsInLessons === "function") {
    normalizePancakesIconsInLessons(state.lessons);
  }
  const filterSet = useArenaFilter ? getEffectiveArenaLessonFilterSet() : null;
  const isTataContext = isTataSandboxBrothersMode();
  const eqList = Array.isArray(state.equalizedLessonsForIgor)
    ? state.equalizedLessonsForIgor
    : ((state.stats && Array.isArray(state.stats.equalizedLessonsForIgor)) ? state.stats.equalizedLessonsForIgor : []);

  const buildPools = (activeFilter) => {
    const igorPool = [];
    const hubertPool = [];
    state.lessons.filter(l => !l.testOnly || isTataContext).forEach(l => {
      if (["prepositions", "mic_only", "memory_game", "sentence_builder", "where_is_game"].includes(l.type)) return;
      if (activeFilter && !activeFilter.has(l.id)) return;
      const baseItems = (Array.isArray(l.items) ? l.items : []).filter(it => it && it.en && (isTataContext || !it.testOnly));
      if (baseItems.length === 0) return;

      baseItems.forEach(it => hubertPool.push(it));
      if (eqList.includes(l.id)) {
        baseItems.forEach(it => igorPool.push(it));
      } else {
        const age4Items = baseItems.filter(it => !Array.isArray(it.age) || it.age.includes(4));
        (age4Items.length > 0 ? age4Items : baseItems).forEach(it => igorPool.push(it));
      }
    });
    return { igorPool, hubertPool };
  };

  let pools = buildPools(filterSet);
  if (filterSet && pools.hubertPool.length === 0) pools = buildPools(null);
  return pools;
}

function collectAllWordsForBrothersModes() {
  return collectBrothersPoolsByAge(true).hubertPool;
}

function collectWordsForActiveSinglePlayer(useArenaFilter = false) {
  const filterSet = useArenaFilter ? getEffectiveArenaLessonFilterSet() : null;
  const gather = (activeFilter) => {
    const out = [];
    state.lessons.filter(l => !l.testOnly || state.profile === "tata").forEach(l => {
      if (["prepositions", "mic_only", "memory_game", "sentence_builder", "where_is_game"].includes(l.type)) return;
      if (activeFilter && !activeFilter.has(l.id)) return;
      getVisibleLessonItems(l.items, true, l.id).forEach(it => { if (it && it.en) out.push(it); });
    });
    return out;
  };
  let all = gather(filterSet);
  if (filterSet && all.length === 0) all = gather(null);
  return all;
}

function initDuelBattleState() {
  const p1 = typeof getBattleSlotPlayer === "function" ? getBattleSlotPlayer("igor") : { name: "Igor" };
  const p2 = typeof getBattleSlotPlayer === "function" ? getBattleSlotPlayer("hubert") : { name: "Hubert" };
  state.duelBattle = {
    igorHp: 7,
    hubertHp: 7,
    maxHp: 7,
    statusText: `⚔️ Pojedynek: ${p1.name} VS ${p2.name} (12 pytań + 🎤 mikrofon)! Każdy ma 7 ❤️!`
  };
}

function resetBrothersAndOverlayState(restoreSingleProfile = true, keepGuestSession = false) {
  if (typeof stopAllActiveMicrophonesSafely === "function") stopAllActiveMicrophonesSafely();
  if (typeof clearAllDragonBattleTimers === "function") clearAllDragonBattleTimers();
  clearTimeout(window._dragonPendingNextTimer);
  window._dragonAnimUntil = 0;
  if (typeof hideDragonFullscreenClash === "function") hideDragonFullscreenClash();
  if (typeof setOwlFloatingGuide === "function") setOwlFloatingGuide(false);

  state.isCoopDragonMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  state.isQuickTrainingMode = false;
  state.duelReadyWaiting = false;
  state.duelTurn = "igor";
  if (!keepGuestSession) state.guestSession = null;

  if (restoreSingleProfile && state.profile === "duel") {
    state.profile = state.returnProfileAfterBrothers || state.lastSingleProfile || "igor";
  }
}

function recordHardWordForActivePlayer(q) {
  if (!q || !q.en || state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode) return;
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!Array.isArray(p.hardWords)) p.hardWords = [];
  const qEnLower = String(q.en).trim().toLowerCase();
  if (!p.hardWords.some(w => String(w.en || "").trim().toLowerCase() === qEnLower)) {
    const entry = {
      en: q.en, pl: q.pl || "", phonetic: q.phonetic || "", icon: q.icon || q.animal || "⭐",
      audioOnly: Boolean(q.audioOnly || (typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)))
    };
    if (q.prep && q.container) {
      entry.prep = q.prep; entry.animal = q.animal || "🐱"; entry.container = q.container;
      entry.fullEn = q.fullEn || ""; entry.plDesc = q.plDesc || "";
    }
    if (q.colorEn && q.objEn) {
      entry.colorEn = q.colorEn; entry.objEn = q.objEn; entry.colorBg = q.colorBg;
      entry.colorBorder = q.colorBorder; entry.colorDot = q.colorDot; entry.objIcon = q.objIcon;
    }
    if (q.hurtPhrase) entry.hurtPhrase = q.hurtPhrase;
    if (typeof normalizeCustomIconForWord === "function") normalizeCustomIconForWord(entry, true);
    p.hardWords.push(entry);
    state.stats[profKey] = p;
    saveCloudData();
  }
}

function removeHardWordIfMastered(q) {
  if (!q || !q.en || state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode) return;
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!Array.isArray(p.hardWords)) return;
  const before = p.hardWords.length;
  const qEnLower = String(q.en).trim().toLowerCase();
  p.hardWords = p.hardWords.filter(w => String(w.en || "").trim().toLowerCase() !== qEnLower);
  if (p.hardWords.length !== before) {
    state.stats[profKey] = p;
    saveCloudData();
  }
}

function ensureDailyQuestForPlayer(profKey) {
  if (!PROFILE_META[profKey]) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  const today = typeof getLocalTodayDateStr === "function" ? getLocalTodayDateStr() : new Date().toISOString().slice(0, 10);
  if (!p.dailyQuest || p.dailyQuest.date !== today || !p.dailyQuest.type) {
    const quests = [
      { type: "stars", title: "Zdobądź dzisiaj 10 złotych gwiazdek ⭐", speakPl: "Zadanie dnia od Sówki! Zdobądź dzisiaj dziesięć złotych gwiazdek w dowolnych lekcjach, a w nagrodę dostaniesz trzydzieści dodatkowych gwiazdek!", target: 10, rewardStars: 30 },
      { type: "perfect", title: "Ukończ dzisiaj 1 rundę bez żadnego błędu 🎯", speakPl: "Zadanie dnia od Sówki! Ukończ dzisiaj jedną całą lekcję bez ani jednego błędu, a w nagrodę otrzymasz trzydzieści złotych gwiazdek!", target: 1, rewardStars: 30 },
      { type: "rounds", title: "Ukończ dzisiaj 2 dowolne lekcje 🏆", speakPl: "Zadanie dnia od Sówki! Zagraj i ukończ dzisiaj dwie dowolne lekcje, a w nagrodę otrzymasz trzydzieści złotych gwiazdek!", target: 2, rewardStars: 30 },
      { type: "feed_pet", title: "Nakarm dzisiaj swojego zwierzaka w Garderobie 🍎", speakPl: "Zadanie dnia od Sówki! Wejdź u góry w Awatar, zjedź na dół do spiżarni i nakarm swojego zwierzaka owocem lub warzywem, a dostaniesz trzydzieści gwiazdek!", target: 1, rewardStars: 30 }
    ];
    const picked = quests[Math.floor(Math.random() * quests.length)];
    p.dailyQuest = { date: today, type: picked.type, title: picked.title, speakPl: picked.speakPl, target: picked.target, progress: 0, rewardStars: picked.rewardStars, claimed: false };
    state.stats[profKey] = p;
  }
}

function speakDailyQuestInstruction() {
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  ensureDailyQuestForPlayer(profKey);
  const dq = state.stats[profKey].dailyQuest;
  if (!dq) return;
  const isDone = dq.progress >= dq.target;
  if (dq.claimed) {
    speakSequence([{ lang: "pl", text: "Dzisiejsze zadanie dnia zostało już wykonane i nagroda została odebrana! Wróć jutro po kolejne zadanie!" }]);
  } else if (isDone) {
    speakSequence([{ lang: "pl", text: "Brawo! Wykonałeś już dzisiejsze zadanie dnia! Kliknij zielony przycisk Odbierz, aby dostać trzydzieści złotych gwiazdek!" }]);
  } else {
    const desc = dq.speakPl || `Zadanie dnia od Sówki: ${dq.title}.`;
    speakSequence([{ lang: "pl", text: `${desc} Aktualny postęp: ${dq.progress} z ${dq.target}.` }]);
  }
}

function advanceDailyQuestProgress(profKey, questType, amount = 1) {
  if (!PROFILE_META[profKey]) return;
  ensureDailyQuestForPlayer(profKey);
  const p = state.stats[profKey];
  if (!p || !p.dailyQuest || p.dailyQuest.claimed) return;
  if (p.dailyQuest.type === questType) {
    p.dailyQuest.progress = Math.min(p.dailyQuest.target, (p.dailyQuest.progress || 0) + amount);
  }
}

function claimDailyQuestReward() {
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!p.dailyQuest || p.dailyQuest.claimed || p.dailyQuest.progress < p.dailyQuest.target) return;
  p.dailyQuest.claimed = true;
  p.stars = (p.stars || 0) + (p.dailyQuest.rewardStars || 30);
  state.stats[profKey] = p;
  saveCloudData();
  playEffect("fanfare");
  updateHeaderUI();
  showLessonMenu();
  speakSequence([{ lang: "pl", text: "Brawo! Zadanie Dnia wykonane! Otrzymujesz trzydzieści dodatkowych gwiazdek!" }]);
}

// ------------------------------------------------------------------------
// KOŁO FORTUNY (10, 20, 50, 70, 100, 150, 200 ⭐)
// ------------------------------------------------------------------------
const FORTUNE_WHEEL_PRIZES = [
  { stars: 10,  color: "#38bdf8", text: "#0f172a" },
  { stars: 50,  color: "#f59e0b", text: "#0f172a" },
  { stars: 20,  color: "#34d399", text: "#0f172a" },
  { stars: 100, color: "#a855f7", text: "#ffffff" },
  { stars: 70,  color: "#fb7185", text: "#ffffff" },
  { stars: 150, color: "#f97316", text: "#ffffff" },
  { stars: 200, color: "#eab308", text: "#0f172a" }
];

window._wheelSpinning = false;
window._wheelCurrentDeg = 0;

function buildFortuneWheelSvg() {
  const n = FORTUNE_WHEEL_PRIZES.length, sliceDeg = 360 / n, cx = 160, cy = 160, r = 152;
  let paths = "";
  FORTUNE_WHEEL_PRIZES.forEach((seg, i) => {
    const rad1 = ((i * sliceDeg - 90) * Math.PI) / 180;
    const rad2 = (((i + 1) * sliceDeg - 90) * Math.PI) / 180;
    const x1 = cx + r * Math.cos(rad1), y1 = cy + r * Math.sin(rad1);
    const x2 = cx + r * Math.cos(rad2), y2 = cy + r * Math.sin(rad2);
    const midDeg = (i + 0.5) * sliceDeg;
    const midRad = ((midDeg - 90) * Math.PI) / 180;
    const tx = cx + (r * 0.64) * Math.cos(midRad), ty = cy + (r * 0.64) * Math.sin(midRad);
    paths += `
      <path d="M ${cx} ${cy} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${r} ${r} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z" fill="${seg.color}" stroke="#ffffff" stroke-width="3" />
      <g transform="translate(${tx.toFixed(1)}, ${ty.toFixed(1)}) rotate(${midDeg.toFixed(1)})">
        <text x="0" y="-4" text-anchor="middle" dominant-baseline="middle" font-family="Fredoka, sans-serif" font-size="22" font-weight="900" fill="${seg.text}">${seg.stars}</text>
        <text x="0" y="16" text-anchor="middle" dominant-baseline="middle" font-size="16">⭐</text>
      </g>
    `;
  });
  return `<svg viewBox="0 0 320 320" class="w-full h-full drop-shadow-xl"><circle cx="${cx}" cy="${cy}" r="157" fill="#1e293b" />${paths}<circle cx="${cx}" cy="${cy}" r="28" fill="#ffffff" stroke="#f59e0b" stroke-width="5" /><text x="${cx}" y="${cy + 2}" text-anchor="middle" dominant-baseline="middle" font-size="22">🦉</text></svg>`;
}

function openFortuneWheelModal() {
  if (!state.profile || state.profile === "duel") return;
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  if (profKey !== "tata" && !isFortuneWheelPublishedForKids()) return;
  const canSpin = canSpinFortuneWheelToday(profKey);
  const playerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "GRACZ";

  let modal = document.getElementById("fortuneWheelModal");
  if (!modal) { modal = document.createElement("div"); modal.id = "fortuneWheelModal"; document.body.appendChild(modal); }
  window._wheelSpinning = false;

  modal.className = "fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-3";
  modal.innerHTML = `
    <div class="bg-white rounded-3xl max-w-md w-full p-5 md:p-6 border-4 border-amber-400 shadow-2xl text-center relative">
      <button onclick="closeFortuneWheelModal()" class="absolute top-3 right-3 text-xl bg-slate-100 hover:bg-slate-200 w-9 h-9 rounded-full font-bold text-slate-600">✖</button>
      <div class="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs mb-1">
        🎡 Codzienna Nagroda • ${playerName} ${profKey === "tata" ? "(🧪 Testowe – bez limitu)" : "(1x dziennie)"}
      </div>
      <h2 class="text-2xl md:text-3xl font-extrabold text-slate-900 mb-1">Koło Fortuny Gwiazdek!</h2>
      <p class="text-xs font-bold text-slate-600 mb-3">Do wygrania: <strong>10, 20, 50, 70, 100, 150 lub 200 ⭐</strong>!</p>
      <div class="relative w-64 h-64 sm:w-72 sm:h-72 mx-auto my-2 flex items-center justify-center">
        <div class="absolute -top-3 z-20 text-4xl drop-shadow-md select-none" style="color:#dc2626;">▼</div>
        <div id="fortuneWheelSpinner" class="w-full h-full" style="transform: rotate(${window._wheelCurrentDeg}deg); transition: transform 4.2s cubic-bezier(0.15, 0.85, 0.25, 1);">
          ${buildFortuneWheelSvg()}
        </div>
      </div>
      <div id="fortuneWheelResultBox" class="min-h-[44px] my-2 flex items-center justify-center font-extrabold text-sm md:text-base text-amber-950">
        ${canSpin ? "Kliknij przycisk poniżej i zakręć kołem!" : "✅ Dzisiejsze darmowe kręcenie zostało już wykorzystane! Wróć jutro po kolejne gwiazdki!"}
      </div>
      <button id="btnSpinWheel" onclick="spinFortuneWheel()" ${canSpin ? "" : "disabled"}
        class="kid-card w-full py-3.5 rounded-2xl font-extrabold text-lg shadow-lg ${canSpin ? "bg-gradient-to-r from-amber-500 via-orange-500 to-pink-500 hover:brightness-105 text-white" : "bg-slate-200 text-slate-500 cursor-not-allowed"}">
        ${canSpin ? "🎡 ZAKRĘĆ KOŁEM! ⭐" : "⏳ Wróć jutro po nowe kręcenie"}
      </button>
    </div>
  `;
  if (canSpin) {
    speakSequence([{ lang: "pl", text: `Witaj ${playerName} w Kole Fortuny! Zakręć kołem i wylosuj od dziesięciu aż do dwustu darmowych złotych gwiazdek!` }]);
  }
}

function closeFortuneWheelModal() {
  if (window._wheelSpinning) return;
  const modal = document.getElementById("fortuneWheelModal");
  if (modal) { modal.classList.add("hidden"); modal.classList.remove("flex"); }
  if (state.profile && typeof showLessonMenu === "function") showLessonMenu();
}

function spinFortuneWheel() {
  if (window._wheelSpinning) return;
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  if (profKey !== "tata" && !isFortuneWheelPublishedForKids()) return;
  if (!canSpinFortuneWheelToday(profKey)) return;

  window._wheelSpinning = true;
  playEffect("beep");
  const btn = document.getElementById("btnSpinWheel");
  const resBox = document.getElementById("fortuneWheelResultBox");
  const spinner = document.getElementById("fortuneWheelSpinner");
  if (btn) { btn.disabled = true; btn.textContent = "🎡 Koło się kręci..."; }
  if (resBox) resBox.innerHTML = `<span class="text-indigo-700 animate-pulse">🍀 Trzymamy kciuki za dużą wygraną!</span>`;

  const n = FORTUNE_WHEEL_PRIZES.length, sliceDeg = 360 / n;
  const winIdx = Math.floor(Math.random() * n), prizeStars = FORTUNE_WHEEL_PRIZES[winIdx].stars;
  const centerAngle = (winIdx + 0.5) * sliceDeg;
  const jitter = (Math.random() - 0.5) * (sliceDeg * 0.45);
  const targetMod = (360 - centerAngle + jitter + 360) % 360;
  const currentMod = ((window._wheelCurrentDeg % 360) + 360) % 360;
  const delta = (targetMod - currentMod + 360) % 360;
  window._wheelCurrentDeg += 6 * 360 + delta;
  if (spinner) spinner.style.transform = `rotate(${window._wheelCurrentDeg}deg)`;

  markFortuneWheelSpunToday(profKey);
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.stars = (p.stars || 0) + prizeStars;
  state.stats[profKey] = p;
  advanceDailyQuestProgress(profKey, "stars", prizeStars);
  saveCloudData();

  setTimeout(() => {
    window._wheelSpinning = false;
    playEffect("fanfare");
    if (typeof updateHeaderUI === "function") updateHeaderUI();
    if (resBox) resBox.innerHTML = `<div class="p-2.5 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 w-full pop-correct">🎉 BRAWO! Wylosowano <strong>+${prizeStars} ⭐</strong>!</div>`;
    if (btn) {
      if (profKey === "tata") { btn.disabled = false; btn.textContent = "🔄 Zakręć ponownie (Test Taty)"; }
      else { btn.disabled = true; btn.className = "w-full py-3.5 rounded-2xl font-extrabold text-base bg-emerald-600 text-white shadow"; btn.textContent = `✅ Dodano +${prizeStars} ⭐! Kolejne kręcenie jutro`; }
    }
    speakSequence([{ lang: "pl", text: `Hurra! Wylosowałeś ${prizeStars} złotych gwiazdek! Gwiazdki zostały dodane do Twojego konta!` }]);
  }, 4300);
}
/* ============================================================================
   PLIK: js/06-menu-modes.js (CZĘŚĆ 2/2 — v16.35)
   NAGŁÓWEK, EKRAN PROFILI, MENU ZAKŁADKOWE, TRENING 3 MIN I ARENA WALK 1:1
   ============================================================================ */

function updateHeaderUI() {
  syncVersionLabelsInDom();
  const topH = document.getElementById("topHeader");
  if (topH) {
    if (!state.profile) {
      topH.classList.add("hidden");
      topH.style.display = "none";
      return;
    }
    topH.classList.remove("hidden");
    topH.style.display = "";
  }

  const badge = document.getElementById("activeProfileBadge");
  const avatarBtn = document.getElementById("navAvatarBtn");
  const stBadge = document.getElementById("stickerCountBadge");
  const bdTop = document.getElementById("badgeCountTop");
  if (stBadge) stBadge.textContent = (state.stats.stickers || []).length;
  const activeProf = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  if (bdTop && state.stats[activeProf]) bdTop.textContent = (state.stats[activeProf].badges || []).length;
  if (typeof updateWhatsNewButtonGlow === "function") updateWhatsNewButtonGlow();
  if (!badge) return;

  const isInActiveRound = Boolean(
    state.currentLessonId || state.isExamMode || state.isHardWordsMode || isAnyBossBattleMode() || state.profile === "duel"
  );
  ["navProfileBtn", "navVersionBadge", "navWhatsNewBtn", "navTutorialBtn", "navBadgesBtn", "navStickersBtn", "navParentBtn"].forEach(btnId => {
    const el = document.getElementById(btnId);
    if (el) el.classList.toggle("hidden", isInActiveRound);
  });

  const isCoopOrDuelNow = state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode;
  const guestTag = (typeof isGuestPartyActive === "function" && isGuestPartyActive() && isCoopOrDuelNow)
    ? `<span class="px-2 py-0.5 rounded-lg bg-fuchsia-600 text-white text-[10px] font-extrabold">🎉 Z GOŚCIEM</span> `
    : "";
  const sandboxTag = isTataSandboxBrothersMode() && isCoopOrDuelNow
    ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-[10px] font-extrabold">🧪 TEST TATY</span> `
    : "";
  const fmtDays = (n) => typeof plCount === "function" ? plCount(n || 0, "dzień", "dni", "dni") : `${n || 0} dni`;

  if (isCoopOrDuelNow) {
    badge.onclick = null;
    badge.title = "Tryb 2 Graczy";
    if (state.isRobotBossMode) badge.innerHTML = `${sandboxTag}${guestTag}🤖⚡ POTĘŻNY ROBOT (20 HP)`;
    else if (state.isCoopDragonMode) badge.innerHTML = `${sandboxTag}${guestTag}🐉 WSPÓLNA WALKA ZE SMOKIEM`;
    else badge.innerHTML = `${sandboxTag}${guestTag}⚔️ POJEDYNEK (12 PYTAŃ)`;
    if (avatarBtn) avatarBtn.classList.add("hidden");
    return;
  }

  const stars = (state.stats[activeProf] && state.stats[activeProf].stars) || 0;
  const canBuyPill = stars >= 50
    ? `<span class="px-2 py-0.5 rounded-lg bg-emerald-600 text-white text-[10px] font-extrabold">Kup!</span>`
    : "";
  badge.onclick = () => { if (typeof openChestShopModal === "function") openChestShopModal(); };
  badge.title = "Kliknij, aby otworzyć Sklepik ze Skrzyniami!";
  badge.innerHTML = `<span>🎁🛒</span> <span>Skrzynki</span> <span class="px-2 py-0.5 rounded-lg bg-white border border-amber-300 text-amber-950 font-extrabold">⭐ ${stars}</span> ${canBuyPill}`;

  if (avatarBtn) {
    avatarBtn.classList.remove("hidden");
    if (state.isSoloDragonMode) {
      const heroName = PROFILE_META[activeProf] ? PROFILE_META[activeProf].name : "BOHATER";
      avatarBtn.innerHTML = `${renderBoyAvatarSvg(activeProf, 26)} <span>🐉 SMOK SOLO • ${heroName}</span>`;
    } else if (state.profile === "igor") {
      const age = getPlayerAge("igor");
      const bday = isPlayerBirthdayToday("igor") ? " 🎂" : "";
      avatarBtn.innerHTML = `${renderBoyAvatarSvg('igor', 26)} <span>Awatar: 👦 IGOR (${age} l.)${bday} • 🏆 ${state.stats.igor.cups} | 🔥 ${fmtDays(state.stats.igor.streakDays)}</span>`;
    } else if (state.profile === "hubert") {
      const age = getPlayerAge("hubert");
      const bday = isPlayerBirthdayToday("hubert") ? " 🎂" : "";
      avatarBtn.innerHTML = `${renderBoyAvatarSvg('hubert', 26)} <span>Awatar: 🧑 HUBERT (${age} l.)${bday} • 🏆 ${state.stats.hubert.cups} | 🔥 ${fmtDays(state.stats.hubert.streakDays)}</span>`;
    } else if (state.profile === "tata") {
      const age = getPlayerAge("tata");
      const bday = isPlayerBirthdayToday("tata") ? " 🎂" : "";
      const simTag = state.tataPreviewAsIgor ? "👦 Widok: IGOR (4 l.)" : "🧑 Widok: HUBERT (6 l.)";
      avatarBtn.innerHTML = `${renderBoyAvatarSvg('tata', 26)} <span>Awatar: 👨‍💻 TATA (${age} l.)${bday} • 🏆 ${state.stats.tata.cups}</span> <span class="px-2 py-0.5 rounded-lg bg-indigo-600 text-white text-[10px] font-extrabold">${simTag}</span>`;
    }
  }
}

function showStartScreen() {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(false);
  state.profile = null;
  state.returnProfileAfterBrothers = null;
  state.currentLessonId = null;
  updateHeaderUI();

  const mc = document.getElementById("mainContainer");
  if (!mc) return;

  const igorAge = getPlayerAge("igor"), hubertAge = getPlayerAge("hubert"), tataAge = getPlayerAge("tata");
  const igorPendingCount = ((state.stats.igor && state.stats.igor.pendingChests) || []).length;
  const hubertPendingCount = ((state.stats.hubert && state.stats.hubert.pendingChests) || []).length;
  const tataPendingCount = ((state.stats.tata && state.stats.tata.pendingChests) || []).length;

  const igorGiftBadge = igorPendingCount > 0 ? `<div class="mt-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold animate-bounce">🎁 Czeka skrzynia od Taty (${igorPendingCount})!</div>` : "";
  const hubertGiftBadge = hubertPendingCount > 0 ? `<div class="mt-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold animate-bounce">🎁 Czeka skrzynia od Taty (${hubertPendingCount})!</div>` : "";
  const tataGiftBadge = tataPendingCount > 0 ? `<div class="mt-1 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold animate-bounce">🎁 Czeka skrzynia (${tataPendingCount})!</div>` : "";

  const igorBday = isPlayerBirthdayToday("igor") ? `<div class="mt-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold animate-bounce">🎂 DZIŚ URODZINY! ZŁOTA SKRZYNIA!</div>` : `<div class="text-[10px] font-bold text-amber-700">🎂 ur. 29.06.2022</div>`;
  const hubertBday = isPlayerBirthdayToday("hubert") ? `<div class="mt-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold animate-bounce">🎂 DZIŚ URODZINY! ZŁOTA SKRZYNIA!</div>` : `<div class="text-[10px] font-bold text-sky-700">🎂 ur. 17.08.2020</div>`;
  const tataBday = isPlayerBirthdayToday("tata") ? `<div class="mt-1 px-2 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-extrabold animate-bounce">🎂 DZIŚ URODZINY!</div>` : `<div class="text-[10px] font-bold text-emerald-700">🧪 Konto Testowe (PIN)</div>`;

  const duelDaily = getDailySpecialChestStatus("duel");
  const dragonDaily = getDailySpecialChestStatus("dragon");
  const robotDaily = getDailyRobotBossStatus();
  const v16Kids = typeof isV16PublishedForKids === "function" ? isV16PublishedForKids() : false;
  const fmtDays = (n) => typeof plCount === "function" ? plCount(n || 0, "dzień", "dni", "dni") : `${n || 0} dni`;

  mc.innerHTML = `
    <div class="bg-white/95 rounded-3xl shadow-2xl border-4 border-sky-300 p-5 md:p-7 text-center max-w-6xl mx-auto w-full">
      <div class="inline-block px-4 py-1 rounded-full bg-purple-100 text-purple-900 font-bold text-xs mb-2">
        🌟 Akademia Angielskiego • <span data-app-version>Wersja ${CURRENT_GAME_VERSION}</span>
      </div>
      <h1 class="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">Kto dzisiaj gra? 👇</h1>

      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div onclick="chooseProfile('igor')" class="kid-card cursor-pointer rounded-3xl border-4 border-amber-400 bg-gradient-to-b from-amber-50 to-amber-100 p-4 shadow-lg flex flex-col items-center justify-between">
          ${renderBoyAvatarSvg('igor', 90)}
          <div class="mt-1"><h2 class="text-xl font-extrabold text-amber-950">IGOR (${igorAge} l.)</h2>${igorBday}${igorGiftBadge}</div>
          <div class="text-[11px] font-bold text-amber-900 my-2 bg-white px-2.5 py-1.5 rounded-xl border border-amber-300 w-full">⭐ ${state.stats.igor.stars} | 🏆 ${state.stats.igor.cups} | 🔥 ${fmtDays(state.stats.igor.streakDays)}</div>
          <span class="w-full py-2.5 bg-amber-500 text-white font-extrabold rounded-2xl shadow text-sm">Graj jako Igor ▶</span>
        </div>

        <div onclick="chooseProfile('hubert')" class="kid-card cursor-pointer rounded-3xl border-4 border-sky-400 bg-gradient-to-b from-sky-50 to-sky-100 p-4 shadow-lg flex flex-col items-center justify-between">
          ${renderBoyAvatarSvg('hubert', 90)}
          <div class="mt-1"><h2 class="text-xl font-extrabold text-sky-950">HUBERT (${hubertAge} l.)</h2>${hubertBday}${hubertGiftBadge}</div>
          <div class="text-[11px] font-bold text-sky-900 my-2 bg-white px-2.5 py-1.5 rounded-xl border border-sky-300 w-full">⭐ ${state.stats.hubert.stars} | 🏆 ${state.stats.hubert.cups} | 🔥 ${fmtDays(state.stats.hubert.streakDays)}</div>
          <span class="w-full py-2.5 bg-sky-600 text-white font-extrabold rounded-2xl shadow text-sm">Graj jako Hubert ▶</span>
        </div>

        <div onclick="chooseProfile('duel')" class="kid-card cursor-pointer rounded-3xl border-4 border-purple-400 bg-gradient-to-b from-purple-50 to-indigo-100 p-4 shadow-lg flex flex-col items-center justify-between">
          <div class="text-5xl my-3 float-anim drop-shadow-md">${v16Kids ? '🤖⚔️🐉' : '⚔️🐉'}</div>
          <div><h2 class="text-xl font-extrabold text-purple-950">2 GRACZY (BRACIA / GOŚĆ)</h2><div class="text-[10px] font-bold text-purple-700">${v16Kids ? 'Potężny Robot, Smok lub Pojedynek — z Bratem albo Gościem!' : 'Pojedynek VS lub Walka ze Smokiem!'}</div></div>
          <div class="text-[11px] font-bold text-purple-900 my-2 bg-white px-2.5 py-1.5 rounded-xl border border-purple-300 w-full">
            VS ${duelDaily.remaining}/${duelDaily.limit} • Smok ${dragonDaily.remaining}/${dragonDaily.limit}${v16Kids ? ` • 🤖 ${robotDaily.canFight ? '1/1' : '✓'}` : ''}
          </div>
          <span class="w-full py-2.5 bg-purple-600 text-white font-extrabold rounded-2xl shadow text-sm">Wybierz tryb 2 graczy ▶</span>
        </div>

        <div onclick="openParentPinModal('tata_login')" class="kid-card cursor-pointer rounded-3xl border-4 border-emerald-400 bg-gradient-to-b from-emerald-50 to-teal-100 p-4 shadow-lg flex flex-col items-center justify-between">
          ${renderBoyAvatarSvg('tata', 90)}
          <div class="mt-1"><h2 class="text-xl font-extrabold text-emerald-950">🔒 TATA (${tataAge} l.)</h2>${tataBday}${tataGiftBadge}</div>
          <div class="text-[11px] font-bold text-emerald-900 my-2 bg-white px-2.5 py-1.5 rounded-xl border border-emerald-300 w-full">⭐ ${state.stats.tata.stars} | 🏆 ${state.stats.tata.cups} | 🔥 ${fmtDays(state.stats.tata.streakDays)}</div>
          <span class="w-full py-2.5 bg-emerald-600 text-white font-extrabold rounded-2xl shadow text-sm">Konto Testowe 🔒</span>
        </div>
      </div>

      <div class="flex flex-wrap justify-center gap-3 pt-4 border-t border-slate-200">
        <button onclick="openGuideModal()" class="kid-card px-5 py-2.5 bg-sky-100 text-sky-900 font-bold rounded-2xl border-2 border-sky-300 text-sm">📘 Instrukcja</button>
        <button onclick="openParentPinModal('dashboard')" class="kid-card px-5 py-2.5 bg-slate-100 text-slate-800 font-bold rounded-2xl border-2 border-slate-300 text-sm">🔒 Panel Rodzica</button>
      </div>
    </div>
  `;
}

function chooseProfile(prof) {
  resetBrothersAndOverlayState(false);
  state.profile = prof;
  state.activeMenuTab = prof === "duel" ? "arena" : "lessons";
  let openedAutoWhatsNew = false;

  if (prof === "igor" || prof === "hubert" || prof === "tata") {
    state.lastSingleProfile = prof;
    state.returnProfileAfterBrothers = prof;
    state.stats[prof] = ensurePlayerStructure(state.stats[prof]);
    updateDailyStreakForPlayer(prof);
    ensureDailyQuestForPlayer(prof);
    checkAndUnlockAchievements(prof);
    checkAndAwardBirthdayChest(prof);
    openedAutoWhatsNew = checkAutoShowWhatsNewOnVersionChange(prof);
    if (!openedAutoWhatsNew) checkPendingDadChestsForPlayer(prof);
  } else {
    state.returnProfileAfterBrothers = null;
    updateDailyStreakForPlayer("igor");
    updateDailyStreakForPlayer("hubert");
  }
  saveCloudData();
  updateHeaderUI();
  showLessonMenu();
}

function switchMenuTab(tabName) {
  state.activeMenuTab = tabName === "arena" ? "arena" : "lessons";
  playEffect("beep");
  showLessonMenu();
}

function buildLessonCardsGridHtml(visibleLessons, pKey, eqList) {
  return `
    <div id="lessonsGridBox" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 rounded-2xl p-1">
      ${visibleLessons.map(l => {
        const doneCount = (state.stats[pKey].lessonCounts && state.stats[pKey].lessonCounts[l.id]) || 0;
        const testWordsCount = Array.isArray(l.items) ? l.items.filter(it => it.testOnly).length : 0;
        const isEqualized = eqList.includes(l.id);
        const eqBadge = isEqualized ? `<span class="px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-900 font-extrabold text-[10px] border border-indigo-400">🧑 Poziom Huberta (6 opcji)</span>` : "";
        const testBadge = l.testOnly
          ? `<span class="px-2 py-0.5 rounded-full bg-amber-300 text-amber-950 font-extrabold text-[10px] border border-amber-500">🧪 TESTOWA (TYLKO TATA)</span>`
          : (state.profile === "tata" && testWordsCount > 0 ? `<span class="px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold text-[10px] border border-amber-400">🧪 +${typeof plCount === "function" ? plCount(testWordsCount, "słówko testowe", "słówka testowe", "słówek testowych") : testWordsCount + " test."}</span>` : "");
        return `
          <div id="lessonCard_${l.id}" onclick="startLesson('${l.id}')" class="kid-card cursor-pointer rounded-3xl border-4 ${l.borderColor} bg-white hover:bg-slate-50 p-4 shadow-md flex flex-col justify-between">
            <div>
              <div class="flex justify-between items-center mb-2 gap-1 flex-wrap">
                <span class="text-4xl drop-shadow-sm">${l.icon}</span>
                <div class="flex flex-col items-end gap-1">
                  <span class="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800 font-bold text-[10px] border border-emerald-200">Powtórki: ${doneCount}x</span>
                  ${eqBadge}
                  ${testBadge}
                </div>
              </div>
              <h3 class="text-lg font-extrabold text-slate-900 leading-tight">${l.title}</h3>
              <p class="text-[11px] text-slate-500 mt-1">${l.subtitle}</p>
            </div>
            <div class="mt-3 pt-2 border-t border-slate-100 flex justify-end items-center">
              <span class="px-4 py-1.5 rounded-xl bg-gradient-to-r ${l.color} text-white font-bold text-xs shadow drop-shadow-md">Start ▶</span>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function buildArenaLessonFilterBoxHtml() {
  const selectable = getArenaSelectableLessons();
  const activeSet = getEffectiveArenaLessonFilterSet();
  const selectedCount = activeSet ? activeSet.size : 0;
  const statusText = selectedCount === 0 ? `Wszystkie aktywne lekcje (${selectable.length})` : `Wybrane lekcje: ${selectedCount} z ${selectable.length}`;

  return `
    <div class="mb-4 p-3 rounded-2xl bg-indigo-50/90 border-2 border-indigo-200 text-left">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-xs font-extrabold text-indigo-950">🎯 Zakres słówek w Arenie Walk: <span class="text-indigo-700">${statusText}</span></div>
        <div class="flex flex-wrap gap-1.5">
          <button type="button" onclick="setArenaLessonFilterPreset('all')" class="px-2.5 py-1 rounded-xl font-extrabold text-[11px] border ${selectedCount === 0 ? 'bg-indigo-600 text-white border-indigo-800' : 'bg-white text-indigo-900 border-indigo-300'}">Wszystkie</button>
          <button type="button" onclick="setArenaLessonFilterPreset('recent')" class="px-2.5 py-1 rounded-xl font-extrabold text-[11px] border bg-white hover:bg-indigo-100 text-indigo-900 border-indigo-300">Ostatnie 3</button>
          <button type="button" onclick="window._arenaFilterExpanded=!window._arenaFilterExpanded; showLessonMenu();" class="px-2.5 py-1 rounded-xl font-extrabold text-[11px] border bg-white hover:bg-indigo-100 text-indigo-900 border-indigo-300">
            ${window._arenaFilterExpanded ? "▲ Zwiń listę" : "▼ Wybierz lekcje"}
          </button>
        </div>
      </div>
      ${window._arenaFilterExpanded ? `
        <div class="mt-2.5 pt-2 border-t border-indigo-200 flex flex-wrap gap-1.5">
          ${selectable.map(l => {
            const isSel = activeSet && activeSet.has(l.id);
            const shortName = l.title.replace(/^\d+\.\s*/, "");
            return `<button type="button" onclick="toggleArenaLessonFilter('${l.id}')" class="px-2.5 py-1 rounded-xl text-[11px] font-bold border-2 transition-all ${isSel ? 'bg-indigo-600 text-white border-indigo-800 shadow-sm' : 'bg-white text-slate-700 border-slate-200 hover:border-indigo-300'}">${l.icon || "📘"} ${shortName} ${isSel ? "✓" : ""}</button>`;
          }).join("")}
        </div>
      ` : ""}
    </div>
  `;
}

function showLessonMenu() {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(true);
  if (!state.profile) { showStartScreen(); return; }
  normalizePancakesIconsInLessons(state.lessons);
  state.currentLessonId = null;
  state.isExamMode = false; state.isHardWordsMode = false; state.isQuickTrainingMode = false;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;
  updateHeaderUI();

  const v16On = typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true;
  const baseVisible = state.lessons.filter(l => !l.testOnly || state.profile === "tata");
  const visibleLessons = state.profile === "duel"
    ? baseVisible.filter(l => !["mic_only", "memory_game", "sentence_builder", "where_is_game"].includes(l.type))
    : baseVisible;

  const pKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const hardList = (state.stats[pKey] && Array.isArray(state.stats[pKey].hardWords)) ? state.stats[pKey].hardWords : [];
  const eqList = Array.isArray(state.equalizedLessonsForIgor) ? state.equalizedLessonsForIgor : [];
  const isTata = state.profile === "tata";

  const showWheelForProfile = isTata || (state.profile !== "duel" && isFortuneWheelPublishedForKids());
  const spunToday = hasSpunFortuneWheelToday(pKey);
  const wheelShouldGlow = !spunToday;
  const wheelBadgeText = isTata ? (spunToday ? "🧪 TEST (✓)" : "🧪 TEST ⭐") : (spunToday ? "✓ Dziś użyte" : "🎁 Darmowe ⭐!");

  const fortuneWheelBtnHtml = showWheelForProfile
    ? `<button id="menuFortuneWheelBtn" onclick="openFortuneWheelModal()" class="kid-card px-3.5 py-2 rounded-2xl ${wheelShouldGlow ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-500 text-slate-950 border-amber-600 tutorial-highlight' : 'bg-amber-50 text-amber-900 border-amber-300'} border-2 font-extrabold text-xs md:text-sm shadow-sm flex items-center gap-1.5"><span class="text-base">🎡</span><span>Koło Fortuny</span><span class="px-2 py-0.5 rounded-lg ${wheelShouldGlow ? 'bg-white text-amber-950' : 'bg-emerald-100 text-emerald-800'} text-[10px]">${wheelBadgeText}</span></button>`
    : "";
  const quickTrainBtnHtml = state.profile !== "duel"
    ? `<button onclick="startQuickDailyTraining()" class="kid-card px-3.5 py-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-sky-600 text-white font-extrabold text-xs md:text-sm shadow flex items-center gap-1.5 border-2 border-indigo-300"><span>⚡</span> Trening Dnia (3 min)</button>`
    : "";
  const hardWordsBtnHtml = (state.profile !== "duel" && hardList.length > 0)
    ? `<button onclick="startHardWordsTraining()" class="kid-card px-3.5 py-2 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-600 text-white font-extrabold text-xs md:text-sm shadow flex items-center gap-1.5 border-2 border-rose-300"><span>🎯🔥</span> Trudne Słówka (${hardList.length}) • 2x ⭐</button>`
    : "";
  const tataSimSwitchHtml = isTata
    ? `<button onclick="toggleTataPreviewAge()" class="kid-card px-3.5 py-2 rounded-2xl ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'} border-2 font-extrabold text-xs shadow-sm flex items-center gap-1.5"><span>${state.tataPreviewAsIgor ? '👦 Podgląd: IGOR (4 l.)' : '🧑 Podgląd: HUBERT (6 l.)'}</span><span class="px-1.5 py-0.5 rounded-lg bg-white/85 text-slate-900 text-[10px]">🔄</span></button>`
    : "";

  let dailyQuestBanner = "";
  if (state.profile !== "duel") {
    ensureDailyQuestForPlayer(pKey);
    const dq = state.stats[pKey].dailyQuest;
    if (dq && dq.title) {
      const isDone = dq.progress >= dq.target;
      dailyQuestBanner = `
        <div id="dailyQuestBannerBox" onclick="speakDailyQuestInstruction()" class="cursor-pointer hover:brightness-95 transition-all mb-4 p-3 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-emerald-50 border-2 ${isDone ? 'border-emerald-400' : 'border-amber-300'} flex flex-wrap items-center justify-between gap-2 shadow-sm" title="Kliknij, aby Sówka przeczytała zadanie!">
          <div class="flex items-center gap-2.5"><span class="text-2xl md:text-3xl">${dq.claimed ? '✅' : isDone ? '🎁' : '🦉🔊'}</span><div><div class="text-[10px] md:text-[11px] font-extrabold uppercase text-amber-800">Zadanie Dnia od Sówki (+${dq.rewardStars} ⭐)</div><div class="text-xs md:text-sm font-extrabold text-slate-900">${dq.title}</div></div></div>
          <div onclick="event.stopPropagation()">${dq.claimed ? `<span class="px-3 py-1 rounded-xl bg-emerald-100 text-emerald-800 font-extrabold text-xs border border-emerald-300">Odebrano ✓</span>` : isDone ? `<button onclick="claimDailyQuestReward()" class="kid-card px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow animate-bounce">🎁 Odbierz +${dq.rewardStars} ⭐!</button>` : `<button onclick="speakDailyQuestInstruction()" class="px-3 py-1 rounded-xl bg-white text-slate-700 font-extrabold text-xs border border-amber-300">🔊 ${dq.progress}/${dq.target}</button>`}</div>
        </div>`;
    }
  }

  const duelDaily = getDailySpecialChestStatus("duel");
  const dragonDaily = getDailySpecialChestStatus("dragon");
  const mc = document.getElementById("mainContainer");
  if (!mc) return;

  if (!v16On) {
    const whatsNewGlow = shouldGlowWhatsNew() ? "tutorial-highlight" : "";
    const whatsNewBtnMenu = state.profile !== "duel"
      ? `<button id="menuWhatsNewBtn" onclick="openWhatsNewModal(true)" class="kid-card px-4 py-2 rounded-2xl bg-rose-100 border-2 border-rose-400 text-rose-900 font-extrabold text-xs md:text-sm flex items-center gap-1.5 shadow-sm ${whatsNewGlow}"><span>🆕🦉</span> Co nowego?</button>`
      : "";
    const alwaysBrothersButtons = `
      <button id="btnDuelMenuAlways" onclick="startDuelAllWords()" class="kid-card px-4 py-2 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-extrabold text-xs md:text-sm shadow-lg border-2 border-purple-300 flex items-center gap-1.5"><span>⚔️</span> Pojedynek Braci (VS)<span class="px-1.5 py-0.5 rounded-lg bg-white/20 text-[10px]">🎁 ${duelDaily.remaining}/${duelDaily.limit}</span></button>
      <button id="btnCoopDragonMenu" onclick="startCoopDragonBattle()" class="kid-card px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-700 text-white font-extrabold text-xs md:text-sm shadow-lg border-2 border-emerald-300 flex items-center gap-1.5"><span>🐉🛡️</span> Walka ze Smokiem<span class="px-1.5 py-0.5 rounded-lg bg-white/20 text-[10px]">🎁 ${dragonDaily.remaining}/${dragonDaily.limit}</span></button>
    `;
    const topActionHtml = state.profile === "duel"
      ? `<div class="flex flex-wrap gap-2 items-center">${alwaysBrothersButtons}</div>`
      : `<div class="flex flex-wrap gap-2 items-center">${quickTrainBtnHtml}${hardWordsBtnHtml}${alwaysBrothersButtons}<button onclick="startGrandExam()" class="kid-card px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-600 text-white font-extrabold text-xs md:text-sm shadow-lg">🎓👑 Wielki Sprawdzian</button></div>`;
    mc.innerHTML = `<div class="bg-white/95 rounded-3xl shadow-xl border-4 border-sky-200 p-4 md:p-6"><div class="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-100"><div class="flex flex-wrap gap-2 items-center">${fortuneWheelBtnHtml}${whatsNewBtnMenu}</div>${topActionHtml}</div>${dailyQuestBanner}${buildLessonCardsGridHtml(visibleLessons, pKey, eqList)}</div>`;
    return;
  }

  const activeTab = state.activeMenuTab === "arena" ? "arena" : "lessons";
  const soloDragonDaily = getDailySoloDragonChestStatus(pKey);
  const robotDaily = getDailyRobotBossStatus();
  const snowmanDone = typeof hasEarnedSnowmanChestToday === "function" ? hasEarnedSnowmanChestToday(pKey) : false;
  const xmasDone = typeof hasEarnedChristmasChestToday === "function" ? hasEarnedChristmasChestToday(pKey) : false;
  const sellerDone = typeof hasEarnedShopSellerChestToday === "function" ? hasEarnedShopSellerChestToday(pKey) : false;
  const grinchDone = typeof hasEarnedGrinchChestToday === "function" ? hasEarnedGrinchChestToday(pKey) : false;
  const workshopDone = typeof hasEarnedWorkshopChestToday === "function" ? hasEarnedWorkshopChestToday(pKey) : false;

  const xmasVisible = state.lessons.some(l => l && l.id === "christmas_santa" && (!l.testOnly || isTata));
  const grinchMiniReady = typeof startGrinchCheerMiniGame === "function" && state.lessons.some(l => l && l.id === "grinch_story" && (!l.testOnly || isTata));
  const workshopVisible = typeof startWorkshopColoringGame === "function" && state.lessons.some(l => l && l.id === "winter_workshop" && (!l.testOnly || isTata));
  const arenaAlertsCount = (robotDaily.canFight ? 1 : 0) + (state.profile !== "duel" && soloDragonDaily.remaining > 0 ? 1 : 0);

  const tabsHeaderHtml = `
    <div class="grid grid-cols-2 gap-2.5 mb-4">
      <button id="menuTabLessonsBtn" onclick="switchMenuTab('lessons')" class="kid-card py-3 px-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 shadow-sm ${activeTab === "lessons" ? "bg-gradient-to-r from-sky-500 to-blue-600 text-white border-sky-700 shadow-md" : "bg-sky-50 hover:bg-sky-100 text-sky-900 border-sky-200"}"><span class="text-xl">📚</span><span>Lekcje (${visibleLessons.length})</span></button>
      <button id="menuTabArenaBtn" onclick="switchMenuTab('arena')" class="kid-card py-3 px-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 shadow-sm ${activeTab === "arena" ? "bg-gradient-to-r from-purple-600 via-indigo-600 to-cyan-600 text-white border-indigo-800 shadow-md" : "bg-purple-50 hover:bg-purple-100 text-purple-950 border-purple-200"}"><span class="text-xl">⚔️🤖</span><span>Arena Walk</span>${arenaAlertsCount > 0 ? `<span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold ${activeTab === 'arena' ? 'bg-amber-400 text-slate-950' : 'bg-rose-500 text-white animate-pulse'}">${robotDaily.canFight ? '🤖 Boss!' : `🎁 ${soloDragonDaily.remaining}`}</span>` : ""}</button>
    </div>
  `;

  const tataPendingV16Notice = (isTata && !isV16PublishedForKids())
    ? `<div class="mb-3 p-2.5 rounded-2xl bg-amber-100 border-2 border-amber-400 text-amber-950 font-extrabold text-xs flex flex-wrap items-center justify-between gap-2"><span>🧪 Testujesz Wersję 16.0 (Igor i Hubert jeszcze jej nie widzą). Gdy sprawdzisz wszystko, zatwierdź w Panelu Rodzica!</span><button onclick="openParentPinModal('dashboard')" class="px-3 py-1 rounded-xl bg-emerald-600 text-white font-extrabold text-[11px] shadow">🔒 Otwórz Panel Rodzica</button></div>`
    : "";

  let tabBodyHtml = "";
  if (activeTab === "lessons") {
    const compactTopBar = [fortuneWheelBtnHtml, quickTrainBtnHtml, hardWordsBtnHtml, tataSimSwitchHtml].filter(Boolean).join("");
    tabBodyHtml = `${compactTopBar ? `<div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-100"><div class="flex flex-wrap gap-2 items-center">${compactTopBar}</div></div>` : ""}${dailyQuestBanner}${buildLessonCardsGridHtml(visibleLessons, pKey, eqList)}`;
  } else {
    const pillCls = (done) => done ? "bg-emerald-50 border-emerald-300 text-emerald-800" : "bg-amber-50 border-amber-300 text-amber-950";
    const dailyTreasuresStrip = state.profile !== "duel"
      ? `<div class="mb-4 p-3 rounded-2xl bg-slate-50 border-2 border-slate-200">
           <div class="text-[11px] font-extrabold uppercase text-slate-600 mb-2">🗺️ Dzisiejsze skarby do zdobycia:</div>
           <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-2 text-xs font-extrabold">
             ${showWheelForProfile ? `<div onclick="openFortuneWheelModal()" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(spunToday)}">🎡 Koło: ${spunToday ? '✓' : '⭐'}</div>` : ""}
             <div onclick="startLesson('snowman_winter','snowman_builder_game')" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(snowmanDone)}">⛄ Bałwanek: ${snowmanDone ? '✓ 1/1' : '🎁 1/1'}</div>
             <div onclick="startLesson('bakery_shop','shop_seller_game')" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(sellerDone)}">🧑‍💼 Sklepik: ${sellerDone ? '✓ 1/1' : '🎁 1/1'}</div>
             ${workshopVisible ? `<div onclick="startLesson('winter_workshop','coloring_workshop_game')" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(workshopDone)}">🎨 Kolory: ${workshopDone ? '✓ 1/1' : '🎁 1/1'}</div>` : ""}
             ${xmasVisible ? `<div onclick="startLesson('christmas_santa','christmas_tree_game')" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(xmasDone)}">🎄 Choinka: ${xmasDone ? '✓ 1/1' : '🎁 1/1'}</div>` : ""}
             ${grinchMiniReady ? `<div onclick="startLesson('grinch_story','grinch_cheer_game')" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(grinchDone)}">💚 Grinch: ${grinchDone ? '✓ 1/1' : '🎁 1/1'}</div>` : ""}
             <div onclick="startSoloDragonBattle()" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(soloDragonDaily.remaining === 0)}">🐉 Solo: ${isTata ? '🧪 TEST' : `🎁 ${soloDragonDaily.remaining}/${soloDragonDaily.limit}`}</div>
             <div onclick="startRobotBossBattle()" class="cursor-pointer p-2 rounded-xl border-2 text-center ${pillCls(!robotDaily.canFight)}">🤖 Robot: ${isTata ? '🧪 TEST' : (robotDaily.canFight ? '⚡ 1/1' : '✓')}</div>
           </div>
         </div>`
      : "";

    const guestArenaBannerHtml = typeof openPartySetupScreen === "function"
      ? `<div onclick="openPartySetupScreen('duel','guest')" class="kid-card cursor-pointer mb-4 p-4 rounded-3xl border-4 border-fuchsia-400 bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-white shadow-lg flex flex-col sm:flex-row items-center justify-between gap-3">
           <div class="flex items-center gap-3 text-left">
             <span class="text-5xl">🎉🤝</span>
             <div>
               <div class="text-[10px] font-extrabold uppercase tracking-wider text-amber-100">TRYB Z GOŚCIEM (1:1 TEN SAM SILNIK!)</div>
               <h3 class="text-lg md:text-xl font-extrabold leading-tight">Graj z Gościem: Pojedynek ⚔️ • Smok 🐉 • Robot 🤖!</h3>
               <p class="text-xs text-white/95 mt-0.5">Wybierz poziom Gościa (Igor 4 l. / Hubert 6 l.) — za wspólną zabawę z Gościem wpadają ⭐ gwiazdki (bez skrzyń)!</p>
             </div>
           </div>
           <span class="shrink-0 px-4 py-2.5 rounded-2xl bg-white text-rose-700 font-extrabold text-xs md:text-sm shadow">⚙️ Ustaw grę z Gościem ▶</span>
         </div>`
      : "";

    const isIgorView = isEffectiveIgorMode();
    const soloDragonHp = isIgorView ? 7 : 9;
    const soloDragonHearts = isIgorView ? 3 : 4;
    const robotTeamHearts = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.robotTeamHp) ? APP_CONFIG.robotTeamHp : 5;
    const robotCanClick = isTata || robotDaily.canFight;

    const robotCardHtml = `
      <div id="btnRobotBossArena" onclick="startRobotBossBattle()" class="kid-card cursor-pointer mb-4 p-5 rounded-3xl border-4 ${robotCanClick ? 'border-cyan-400 bg-gradient-to-r from-slate-900 via-cyan-950 to-indigo-950 text-white shadow-xl' : 'border-slate-300 bg-slate-100 text-slate-600 opacity-85'} flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-4 text-left">
          <div class="text-6xl ${robotCanClick ? 'float-anim' : 'grayscale'}">🤖</div>
          <div>
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase ${robotCanClick ? 'bg-cyan-400 text-slate-950' : 'bg-slate-300 text-slate-700'}">Boss Dnia • We Dwóch (Igor + Hubert)</span>
              <span class="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold ${isTata ? 'bg-emerald-500 text-white' : (robotDaily.canFight ? 'bg-amber-400 text-slate-950 animate-pulse' : 'bg-emerald-600 text-white')}">${isTata ? '🧪 TEST TATY' : (robotDaily.canFight ? '⚡ Dostępny dziś (1/1)!' : '✅ Pokonany dziś – wróci jutro!')}</span>
            </div>
            <h3 class="text-xl md:text-2xl font-extrabold leading-tight">⚡ POTĘŻNY ROBOT (20 HP)</h3>
            <p class="text-xs md:text-sm ${robotCanClick ? 'text-cyan-100' : 'text-slate-500'} mt-1">Wspólna bitwa na zmianę (20 HP Robota • ${robotTeamHearts} ❤️ drużyny + min. 4× mikrofon)!<br><strong>Nagroda dla Braci:</strong> 🥈 Srebrna + 👑 Złota Skrzynia dla każdego!</p>
          </div>
        </div>
        <span class="shrink-0 px-5 py-3 rounded-2xl font-extrabold text-sm shadow-lg ${robotCanClick ? 'bg-gradient-to-r from-cyan-400 to-amber-400 text-slate-950' : 'bg-slate-300 text-slate-600'}">${robotCanClick ? '⚡ Walczymy! ▶' : '⏳ Jutro'}</span>
      </div>`;

    const soloDragonCardHtml = state.profile !== "duel"
      ? `<div id="btnSoloDragonArena" onclick="startSoloDragonBattle()" class="kid-card cursor-pointer p-4 rounded-3xl border-4 border-emerald-400 bg-gradient-to-br from-emerald-50 to-teal-100 shadow-md flex flex-col justify-between"><div><div class="flex justify-between items-start gap-2 mb-2"><span class="text-5xl">🐉</span><span class="px-2.5 py-1 rounded-full bg-emerald-600 text-white font-extrabold text-[10px]">${isTata ? '🧪 TEST' : `🎁 Skrzynie dziś: ${soloDragonDaily.remaining}/${soloDragonDaily.limit}`}</span></div><h3 class="text-lg font-extrabold text-emerald-950">Smok Solo (Samemu!)</h3><p class="text-xs text-slate-700 mt-1">Walcz ze Smokiem w pojedynkę (${soloDragonHp} HP Smoka • ${soloDragonHearts} ❤️ • ${isIgorView ? '4 opcje' : '6 opcji'} + min. 2× mikrofon)!</p></div><div class="mt-3 pt-2 border-t border-emerald-200 flex justify-end"><span class="px-4 py-1.5 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow">Walczę sam! ▶</span></div></div>`
      : "";

    const coopDragonCardHtml = `<div id="btnCoopDragonMenu" onclick="startCoopDragonBattle()" class="kid-card cursor-pointer p-4 rounded-3xl border-4 border-rose-400 bg-gradient-to-br from-rose-50 to-amber-100 shadow-md flex flex-col justify-between"><div><div class="flex justify-between items-start gap-2 mb-2"><span class="text-5xl">🐉🛡️</span><span class="px-2.5 py-1 rounded-full bg-rose-600 text-white font-extrabold text-[10px]">${isTata ? '🧪 TEST' : `🎁 Skrzynie dziś: ${dragonDaily.remaining}/${dragonDaily.limit}`}</span></div><h3 class="text-lg font-extrabold text-rose-950">Smok we Dwóch (Kooperacja)</h3><p class="text-xs text-slate-700 mt-1">Wspólna walka Igora i Huberta przeciwko Smokowi (10 HP Smoka • 4 ❤️ drużyny + min. 2× mikrofon)!</p></div><div class="mt-3 pt-2 border-t border-rose-200 flex justify-end"><span class="px-4 py-1.5 rounded-xl bg-rose-600 text-white font-extrabold text-xs shadow">Walczymy we dwóch! ▶</span></div></div>`;

    const duelCardHtml = `<div id="btnDuelMenuAlways" onclick="startDuelAllWords()" class="kid-card cursor-pointer p-4 rounded-3xl border-4 border-purple-400 bg-gradient-to-br from-purple-50 to-pink-100 shadow-md flex flex-col justify-between"><div><div class="flex justify-between items-start gap-2 mb-2"><span class="text-5xl">⚔️</span><span class="px-2.5 py-1 rounded-full bg-purple-600 text-white font-extrabold text-[10px]">${isTata ? '🧪 TEST' : `🎁 Skrzynie dziś: ${duelDaily.remaining}/${duelDaily.limit}`}</span></div><h3 class="text-lg font-extrabold text-purple-950">Pojedynek Braci (VS)</h3><p class="text-xs text-slate-700 mt-1">Igor kontra Hubert na jednym ekranie! 12 pytań (+ 🎤 mikrofon), po 7 ❤️ — zwycięzca zgarnia Srebrną Skrzynię!</p></div><div class="mt-3 pt-2 border-t border-purple-200 flex justify-end"><span class="px-4 py-1.5 rounded-xl bg-purple-600 text-white font-extrabold text-xs shadow">Start Pojedynku! ▶</span></div></div>`;

    const examCardHtml = state.profile !== "duel"
      ? `<div onclick="startGrandExam()" class="kid-card cursor-pointer p-4 rounded-3xl border-4 border-amber-400 bg-gradient-to-br from-amber-50 to-orange-100 shadow-md flex flex-col justify-between"><div><div class="flex justify-between items-start gap-2 mb-2"><span class="text-5xl">🎓👑</span><span class="px-2.5 py-1 rounded-full bg-amber-500 text-white font-extrabold text-[10px]">15 pytań • Skrzynia!</span></div><h3 class="text-lg font-extrabold text-amber-950">${isTata ? (state.tataPreviewAsIgor ? 'Wielki Sprawdzian (Igor)' : 'Wielki Sprawdzian (Hubert)') : 'Wielki Sprawdzian'}</h3><p class="text-xs text-slate-700 mt-1">Test ze wszystkich lekcji (${isIgorView ? '13 pytań + 2x mikrofon' : '10 pytań + 5x mikrofon'}). Do 2 błędów = 👑 Złota Skrzynia!</p></div><div class="mt-3 pt-2 border-t border-amber-200 flex justify-end"><span class="px-4 py-1.5 rounded-xl bg-amber-500 text-white font-extrabold text-xs shadow">Zaczynam test! ▶</span></div></div>`
      : "";

    tabBodyHtml = `${isTata ? `<div class="mb-3 flex justify-end">${tataSimSwitchHtml}</div>` : ""}${dailyTreasuresStrip}${guestArenaBannerHtml}${buildArenaLessonFilterBoxHtml()}${robotCardHtml}<div class="grid grid-cols-1 sm:grid-cols-2 gap-4">${soloDragonCardHtml}${coopDragonCardHtml}${duelCardHtml}${examCardHtml}</div>`;
  }

  mc.innerHTML = `<div class="bg-white/95 rounded-3xl shadow-xl border-4 border-sky-200 p-4 md:p-6">${tataPendingV16Notice}${tabsHeaderHtml}${tabBodyHtml}</div>`;
}

function shuffleArray(arr) {
  const c = [...arr];
  for (let i = c.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
  return c;
}

// Helper: buduje pulę pytań 2 graczy z osobnym dopasowaniem poziomu dla Slotu 1 i Slotu 2
function buildTwoPlayerQuestionsByLevel(totalCount) {
  const { igorPool, hubertPool } = collectBrothersPoolsByAge(true);
  const p1 = getBattleSlotPlayer("igor");
  const p2 = getBattleSlotPlayer("hubert");
  const pool1Src = (p1.level === "igor" && igorPool.length > 0) ? igorPool : hubertPool;
  const pool2Src = (p2.level === "igor" && igorPool.length > 0) ? igorPool : hubertPool;
  const sh1 = shuffleArray(pool1Src.length > 0 ? pool1Src : hubertPool);
  const sh2 = shuffleArray(pool2Src.length > 0 ? pool2Src : hubertPool);
  const list = [];
  let i1 = 0, i2 = 0;
  for (let i = 0; i < totalCount; i++) {
    const srcItem = (i % 2 === 0) ? sh1[i1++ % sh1.length] : sh2[i2++ % sh2.length];
    const item = Object.assign({}, srcItem);
    item._dragonMicQuestion = false;
    item._duelMicQuestion = false;
    item._bossTranslateMic = false;
    item._robotTranslateMic = false;
    item._dragonMicTries = 0;
    list.push(item);
  }
  return list;
}

// ------------------------------------------------------------------------
// SZYBKI TRENING DNIA (3 MINUTY) I TRUDNE SŁÓWKA
// ------------------------------------------------------------------------
function startQuickDailyTraining() {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(true);
  if (!state.profile || state.profile === "duel") return showLessonMenu();

  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;

  const picked = [], seenEn = new Set();
  const pushUnique = (item) => {
    if (!item || !item.en) return false;
    const k = String(item.en).trim().toLowerCase();
    if (seenEn.has(k)) return false;
    seenEn.add(k);
    const copy = Object.assign({}, item);
    if (typeof normalizeCustomIconForWord === "function") normalizeCustomIconForWord(copy, false);
    picked.push(copy);
    return true;
  };

  for (const hw of shuffleArray(Array.isArray(p.hardWords) ? p.hardWords : [])) {
    if (picked.length >= 2) break;
    pushUnique(hw);
  }
  const eligibleLessons = state.lessons
    .filter(l => l && (!l.testOnly || state.profile === "tata") && !["prepositions", "mic_only", "memory_game", "sentence_builder", "where_is_game"].includes(l.type) && Array.isArray(l.items) && l.items.length > 0)
    .sort((a, b) => ((p.lessonCounts && p.lessonCounts[a.id]) || 0) - ((p.lessonCounts && p.lessonCounts[b.id]) || 0));

  for (const les of eligibleLessons) {
    if (picked.length >= 5) break;
    for (const it of shuffleArray(getVisibleLessonItems(les.items, true, les.id))) {
      if (picked.length >= 5) break;
      pushUnique(it);
    }
  }
  if (picked.length === 0) return showLessonMenu();

  const micIdx = picked.map((q, idx) => (isWordEligibleForMicPrompt(q) ? idx : -1)).filter(i => i >= 0).pop();
  if (micIdx !== undefined && micIdx >= 0) { picked[micIdx]._inlineMicQuestion = true; picked[micIdx]._audioOnlyQuestion = false; }

  state.currentLessonId = "quick_daily_training"; state.lastPlayedLessonId = "quick_daily_training";
  state.currentSubMode = "listen_pick"; state.isExamMode = false; state.isHardWordsMode = false; state.isQuickTrainingMode = true;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;
  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(picked, 0.25);
  updateHeaderUI();
  renderCurrentQuestion();
}

function startHardWordsTraining() {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(true);
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  const hardList = Array.isArray(p.hardWords) ? p.hardWords : [];
  if (hardList.length === 0) return showLessonMenu();
  state.currentLessonId = "hard_words_training"; state.lastPlayedLessonId = "hard_words_training";
  state.currentSubMode = "listen_pick"; state.isExamMode = false; state.isHardWordsMode = true;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;
  const shuffled = shuffleArray(hardList);
  const totalQ = Math.min(state.questionsPerRound, Math.max(shuffled.length, 5));
  const rawQuestions = [];
  for (let i = 0; i < totalQ; i++) {
    const itemCopy = Object.assign({}, shuffled[i % shuffled.length]);
    if (typeof normalizeCustomIconForWord === "function") normalizeCustomIconForWord(itemCopy, false);
    rawQuestions.push(itemCopy);
  }
  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(rawQuestions, 0.25);
  updateHeaderUI();
  renderCurrentQuestion();
}

// ------------------------------------------------------------------------
// ARENA WALK: SMOK SOLO, POTĘŻNY ROBOT (MIN. 4x MIC), SMOK WE DWÓCH (MIN. 2x MIC), POJEDYNEK (+ MIC)
// ------------------------------------------------------------------------
function startSoloDragonBattle() {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(true);
  if (!state.profile || state.profile === "duel") return showLessonMenu();

  const isIgor = isEffectiveIgorMode();
  const dragonHp = isIgor ? 7 : 9;
  const heroHp = isIgor ? 3 : 4;
  const poolCount = dragonHp + heroHp + 4;

  state.currentLessonId = "dragon_solo"; state.lastPlayedLessonId = "dragon_solo"; state.currentSubMode = "listen_pick";
  state.isExamMode = false; state.isHardWordsMode = false; state.isCoopDragonMode = false; state.isRobotBossMode = false; state.isSoloDragonMode = true;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.battleMistakes = []; state.robotMistakes = [];
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  state.duelReadyWaiting = false; window._letterTargetWord = ""; window._letterRoundIdx = -1;

  state.dragonBattle = { dragonHp, maxDragonHp: dragonHp, teamHp: heroHp, maxTeamHp: heroHp, statusText: `🐉 Smok Solo (${dragonHp} HP)! Odpowiadaj poprawnie, aby zadawać ciosy ⚔️!`, animClass: "" };

  const all = collectWordsForActiveSinglePlayer(true);
  const shuffled = shuffleArray(all);
  const rawQuestions = [];
  for (let i = 0; i < poolCount; i++) {
    const item = Object.assign({}, shuffled[i % shuffled.length]);
    item._dragonMicQuestion = false; item._bossTranslateMic = false; item._dragonMicTries = 0;
    rawQuestions.push(item);
  }

  const mainEligibleMicIdx = [], reserveEligibleMicIdx = [];
  rawQuestions.forEach((q, idx) => {
    if (!isWordEligibleForMicPrompt(q)) return;
    if (idx >= 1 && idx < dragonHp) mainEligibleMicIdx.push(idx);
    else if (idx >= dragonHp) reserveEligibleMicIdx.push(idx);
  });
  if (mainEligibleMicIdx.length < 2 && isWordEligibleForMicPrompt(rawQuestions[0])) mainEligibleMicIdx.push(0);

  // Min. 2 pytania do mikrofonu (losowo 2–3 + 30% szans w rezerwie)
  const micTargetCount = Math.min(mainEligibleMicIdx.length, 2 + Math.floor(Math.random() * 2));
  shuffleArray(mainEligibleMicIdx).slice(0, micTargetCount).forEach(idx => {
    rawQuestions[idx]._dragonMicQuestion = true; rawQuestions[idx]._bossTranslateMic = true; rawQuestions[idx]._dragonMicTries = 0;
  });
  reserveEligibleMicIdx.forEach(idx => {
    if (Math.random() < 0.30) { rawQuestions[idx]._dragonMicQuestion = true; rawQuestions[idx]._bossTranslateMic = true; rawQuestions[idx]._dragonMicTries = 0; }
  });

  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(rawQuestions, 0.3);
  updateHeaderUI();
  renderCurrentQuestion();
}

function startRobotBossBattle(guestCfg = null) {
  cancelAllSpeechAndTimers();
  if (guestCfg && guestCfg.active) {
    state.guestSession = Object.assign({}, guestCfg, { active: true });
  } else if (guestCfg === false) {
    state.guestSession = null;
  }

  const isGuest = isGuestPartyActive();
  if (!isGuest && !isTataSandboxBrothersMode()) {
    const status = getDailyRobotBossStatus();
    if (!status.canFight) {
      playEffect("beep");
      speakSequence([{ lang: "pl", text: "Potężny Robot został już dzisiaj pokonany! Wróci jutro z nową energią i nowymi skrzyniami!" }]);
      return;
    }
  }

  if (typeof clearAllDragonBattleTimers === "function") clearAllDragonBattleTimers();
  clearTimeout(window._dragonPendingNextTimer);
  window._dragonAnimUntil = 0;
  if (typeof hideDragonFullscreenClash === "function") hideDragonFullscreenClash();

  if (state.profile && state.profile !== "duel") state.returnProfileAfterBrothers = state.profile;

  const robotHp = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.robotBossHp) ? APP_CONFIG.robotBossHp : 20;
  const teamHp = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.robotTeamHp) ? APP_CONFIG.robotTeamHp : 5;
  const p1 = getBattleSlotPlayer("igor");
  const p2 = getBattleSlotPlayer("hubert");

  state.currentLessonId = "robot_boss"; state.lastPlayedLessonId = "robot_boss"; state.currentSubMode = "listen_pick";
  state.isExamMode = false; state.isHardWordsMode = false; state.isCoopDragonMode = false; state.isSoloDragonMode = false; state.isRobotBossMode = true;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.robotMistakes = []; state.battleMistakes = [];
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  state.duelTurn = "igor"; state.duelReadyWaiting = true;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;

  state.dragonBattle = {
    dragonHp: robotHp, maxDragonHp: robotHp, teamHp, maxTeamHp: teamHp,
    statusText: isGuest
      ? `🤖⚡ POTĘŻNY ROBOT (${robotHp} HP)! ${p1.name} i ${p2.name} walczą razem (nagroda: ⭐ gwiazdki)!`
      : `🤖⚡ POTĘŻNY ROBOT (${robotHp} HP) ładuje lasery! Pokonajcie go we dwóch po 🥈 Srebrną i 👑 Złotą Skrzynię!`,
    animClass: ""
  };

  const totalPool = robotHp + teamHp + 10;
  const rawQuestions = buildTwoPlayerQuestionsByLevel(totalPool);

  const p1MainEligible = [], p2MainEligible = [], reserveEligible = [];
  rawQuestions.forEach((q, idx) => {
    if (!isWordEligibleForMicPrompt(q)) return;
    if (idx < robotHp) {
      if (idx % 2 === 1) p2MainEligible.push(idx);
      else if (idx >= 2) p1MainEligible.push(idx);
    } else reserveEligible.push(idx);
  });
  if (p1MainEligible.length < 2 && isWordEligibleForMicPrompt(rawQuestions[0])) p1MainEligible.push(0);

  // Min. 4 pytania do mikrofonu (min. 2 na każdego gracza + losowo do 4 na gracza + 30% w rezerwie)
  const p1MicCount = Math.min(p1MainEligible.length, 2 + Math.floor(Math.random() * 3));
  const p2MicCount = Math.min(p2MainEligible.length, 2 + Math.floor(Math.random() * 3));
  [...shuffleArray(p1MainEligible).slice(0, p1MicCount), ...shuffleArray(p2MainEligible).slice(0, p2MicCount)].forEach(idx => {
    rawQuestions[idx]._dragonMicQuestion = true; rawQuestions[idx]._bossTranslateMic = true; rawQuestions[idx]._robotTranslateMic = true; rawQuestions[idx]._dragonMicTries = 0;
  });
  reserveEligible.forEach(idx => {
    if (Math.random() < 0.30) { rawQuestions[idx]._dragonMicQuestion = true; rawQuestions[idx]._bossTranslateMic = true; rawQuestions[idx]._robotTranslateMic = true; rawQuestions[idx]._dragonMicTries = 0; }
  });

  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(rawQuestions, 0.25);
  updateHeaderUI();
  renderCurrentQuestion();
}

function startCoopDragonBattle(guestCfg = null) {
  cancelAllSpeechAndTimers();
  if (guestCfg && guestCfg.active) {
    state.guestSession = Object.assign({}, guestCfg, { active: true });
  } else if (guestCfg === false) {
    state.guestSession = null;
  }

  if (typeof clearAllDragonBattleTimers === "function") clearAllDragonBattleTimers();
  clearTimeout(window._dragonPendingNextTimer);
  window._dragonAnimUntil = 0;
  if (typeof hideDragonFullscreenClash === "function") hideDragonFullscreenClash();

  if (state.profile && state.profile !== "duel") state.returnProfileAfterBrothers = state.profile;
  const p1 = getBattleSlotPlayer("igor");
  const p2 = getBattleSlotPlayer("hubert");

  state.currentLessonId = "dragon_coop"; state.lastPlayedLessonId = "dragon_coop"; state.currentSubMode = "listen_pick";
  state.isExamMode = false; state.isHardWordsMode = false; state.isSoloDragonMode = false; state.isRobotBossMode = false; state.isCoopDragonMode = true;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.battleMistakes = []; state.robotMistakes = [];
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  state.duelTurn = "igor"; state.duelReadyWaiting = true;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;

  state.dragonBattle = {
    dragonHp: 10, maxDragonHp: 10, teamHp: 4, maxTeamHp: 4,
    statusText: `🐉 Groźny Smok (10 HP)! ${p1.name} i ${p2.name} odpowiadają poprawnie, aby blokować ogień 🛡️ i zadawać ciosy ⚔️!`,
    animClass: ""
  };

  const rawQuestions = buildTwoPlayerQuestionsByLevel(24);
  const p1MainEligible = [2, 4, 6, 8].filter(idx => rawQuestions[idx] && isWordEligibleForMicPrompt(rawQuestions[idx]));
  if (p1MainEligible.length < 1 && rawQuestions[0] && isWordEligibleForMicPrompt(rawQuestions[0])) p1MainEligible.push(0);
  const p2MainEligible = [1, 3, 5, 7, 9].filter(idx => rawQuestions[idx] && isWordEligibleForMicPrompt(rawQuestions[idx]));

  // Min. 2 pytania do mikrofonu (min. 1 na gracza, losowo 2–4 + 30% w rezerwie)
  const p1MicCount = Math.min(p1MainEligible.length, 1 + Math.floor(Math.random() * 2));
  const p2MicCount = Math.min(p2MainEligible.length, 1 + Math.floor(Math.random() * 2));
  [...shuffleArray(p1MainEligible).slice(0, p1MicCount), ...shuffleArray(p2MainEligible).slice(0, p2MicCount)].forEach(idx => {
    rawQuestions[idx]._dragonMicQuestion = true; rawQuestions[idx]._bossTranslateMic = true; rawQuestions[idx]._dragonMicTries = 0;
  });
  for (let idx = 10; idx < rawQuestions.length; idx++) {
    if (isWordEligibleForMicPrompt(rawQuestions[idx]) && Math.random() < 0.30) {
      rawQuestions[idx]._dragonMicQuestion = true; rawQuestions[idx]._bossTranslateMic = true; rawQuestions[idx]._dragonMicTries = 0;
    }
  }

  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(rawQuestions, 0.32);
  updateHeaderUI();
  renderCurrentQuestion();
}

function startDuelAllWords(guestCfg = null) {
  cancelAllSpeechAndTimers();
  if (guestCfg && guestCfg.active) {
    state.guestSession = Object.assign({}, guestCfg, { active: true });
  } else if (guestCfg === false) {
    state.guestSession = null;
  }

  if (typeof clearAllDragonBattleTimers === "function") clearAllDragonBattleTimers();
  clearTimeout(window._dragonPendingNextTimer);
  window._dragonAnimUntil = 0;
  if (typeof hideDragonFullscreenClash === "function") hideDragonFullscreenClash();

  if (state.profile && state.profile !== "duel") state.returnProfileAfterBrothers = state.profile;

  state.profile = "duel"; state.currentLessonId = "duel_all"; state.lastPlayedLessonId = "duel_all"; state.currentSubMode = "listen_pick";
  state.isExamMode = false; state.isHardWordsMode = false; state.isCoopDragonMode = false; state.isSoloDragonMode = false; state.isRobotBossMode = false;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.battleMistakes = []; state.robotMistakes = [];
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0;
  state.roundResults = []; state.currentQuestionMistakes = 0; state.duelScores = { igor: 0, hubert: 0 };
  state.duelTurn = "igor"; state.duelReadyWaiting = true;
  initDuelBattleState();
  window._letterTargetWord = ""; window._letterRoundIdx = -1;

  const rawQuestions = buildTwoPlayerQuestionsByLevel(12);

  // Pytania głosowe do mikrofonu również w Pojedynku (min. 2: po min. 1 dla każdego gracza, losowo 2–4)
  const p1MicPool = [2, 4, 6, 8, 10].filter(idx => rawQuestions[idx] && isWordEligibleForMicPrompt(rawQuestions[idx]));
  const p2MicPool = [1, 3, 5, 7, 9, 11].filter(idx => rawQuestions[idx] && isWordEligibleForMicPrompt(rawQuestions[idx]));
  const p1MicCnt = Math.min(p1MicPool.length, 1 + Math.floor(Math.random() * 2));
  const p2MicCnt = Math.min(p2MicPool.length, 1 + Math.floor(Math.random() * 2));
  [...shuffleArray(p1MicPool).slice(0, p1MicCnt), ...shuffleArray(p2MicPool).slice(0, p2MicCnt)].forEach(idx => {
    rawQuestions[idx]._duelMicQuestion = true;
    rawQuestions[idx]._bossTranslateMic = true;
    rawQuestions[idx]._dragonMicTries = 0;
  });

  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(rawQuestions, 0.3);
  updateHeaderUI();
  renderCurrentQuestion();
}

function startLesson(lessonId, subMode = null) {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(true);
  state.currentLessonId = lessonId; state.lastPlayedLessonId = lessonId;
  state.isExamMode = false; state.isHardWordsMode = false;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;
  state.letterBuilt = ""; state.letterPool = [];

  normalizePancakesIconsInLessons(state.lessons);
  const lesson = state.lessons.find(l => l.id === lessonId);
  if (!lesson) return;

  if (lesson.type === "memory_game" && typeof startMemoryGame === "function") return startMemoryGame();
  if (lesson.type === "sentence_builder" && typeof startSentenceBuilderGame === "function") return startSentenceBuilderGame();
  if (lesson.type === "where_is_game" && typeof startWhereIsGame === "function") return startWhereIsGame();

  if (!subMode) {
    if (lesson.type === "prepositions") subMode = "prep_explain";
    else if (lesson.type === "mic_only") subMode = "mic_game";
    else if (lesson.audioQuizOnly) subMode = "audio_only_quiz";
    else subMode = "listen_pick";
  }
  if (lesson.audioQuizOnly && subMode === "listen_pick") subMode = "audio_only_quiz";
  if (state.profile === "duel" && subMode === "mic_game") subMode = "listen_pick";

  state.currentSubMode = subMode; state.lastPlayedSubMode = subMode;
  state.shopCart = []; state.shopSoldItems = []; state.riddleHintShown = false; state.riddleHintStep = 0;
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  state.duelScores = { igor: 0, hubert: 0 }; state.duelTurn = "igor"; state.duelReadyWaiting = state.profile === "duel";
  if (state.profile === "duel") initDuelBattleState();
  updateHeaderUI();

  if (subMode === "pancake_cooking_game") {
    state.roundQuestions = [{ en: "Pancakes", pl: "Pankejki", icon: "🥞" }];
    if (typeof startPancakeCookingGame === "function") return startPancakeCookingGame(lesson);
  }

  const totalQ = state.profile === "duel" ? 12 : state.questionsPerRound;
  if (subMode === "color_mix_game") {
    state.roundQuestions = generateColorMixRoundQuestions(totalQ);
    return renderCurrentQuestion();
  }

  const visibleItems = getVisibleLessonItems(lesson.items, true, lesson.id);
  let pool = visibleItems;
  if (subMode === "shop_cart_game" || subMode === "shop_seller_game") pool = visibleItems.filter(i => i.isProduct);
  else if (subMode === "shop_phrases_game") pool = visibleItems.filter(i => i.isPhrase);
  else if (subMode === "riddles_game" && typeof RIDDLES_POOL !== "undefined") pool = RIDDLES_POOL;
  else if (subMode === "letters_game") pool = visibleItems.filter(i => /^[a-zA-Z\s]+$/.test(i.en.trim()));
  if (!pool || !pool.length) pool = visibleItems.length ? visibleItems : lesson.items;

  const shuffled = shuffleArray(pool);
  const rawQuestions = [];
  for (let i = 0; i < totalQ; i++) rawQuestions.push(Object.assign({}, shuffled[i % shuffled.length]));

  if (subMode === "audio_only_quiz") {
    const directions = shuffleArray(rawQuestions.map((_, i) => (i % 2 === 0 ? "pl_to_en" : "en_to_pl")));
    state.roundQuestions = rawQuestions.map((q, i) => ({ ...q, _audioOnlyQuestion: true, _audioDirection: directions[i] }));
  } else if (["prep_explain", "prep_choose_word", "prep_choose_pic", "letters_game", "mic_game", "shop_seller_game"].includes(subMode)) {
    state.roundQuestions = rawQuestions;
  } else {
    if (subMode === "listen_pick" && state.profile !== "duel" && !lesson.audioQuizOnly && rawQuestions.length >= 5) {
      injectOccasionalInlineMicQuestion(rawQuestions, 1);
    }
    state.roundQuestions = injectAudioOnlyQuestionsIntoRound(rawQuestions, 0.3);
  }
  renderCurrentQuestion();
}

function startGrandExam() {
  cancelAllSpeechAndTimers();
  resetBrothersAndOverlayState(true);
  state.currentLessonId = "grand_exam"; state.lastPlayedLessonId = "grand_exam"; state.currentSubMode = "listen_pick";
  state.isExamMode = true; state.isHardWordsMode = false;
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state.roundIndex = 0; state.roundScore = 0; state.roundMistakes = 0; state.roundResults = []; state.currentQuestionMistakes = 0;
  window._letterTargetWord = ""; window._letterRoundIdx = -1;

  let allListen = [];
  state.lessons.filter(l => !l.testOnly || state.profile === "tata").forEach(l => {
    if (!["prepositions", "mic_only", "memory_game", "sentence_builder", "where_is_game"].includes(l.type)) {
      getVisibleLessonItems(l.items, true, l.id).forEach(it => allListen.push(it));
    }
  });
  let allMic = [];
  const pStudio = state.lessons.find(l => l.id === "pronunciation_studio");
  if (pStudio) getVisibleLessonItems(pStudio.items, true, pStudio.id).forEach(it => allMic.push(it));

  let examList = [];
  const shuffledListen = shuffleArray(allListen);
  const shuffledMic = shuffleArray(allMic.length > 0 ? allMic : allListen.filter(isWordEligibleForMicPrompt));

  if (!isEffectiveIgorMode()) {
    for (let i = 0; i < 10; i++) { let q = Object.assign({}, shuffledListen[i % shuffledListen.length]); q._examModeType = "listen_pick"; examList.push(q); }
    for (let i = 0; i < 5; i++) { let q = Object.assign({}, shuffledMic[i % shuffledMic.length]); q._examModeType = "mic_game"; examList.push(q); }
  } else {
    for (let i = 0; i < 13; i++) { let q = Object.assign({}, shuffledListen[i % shuffledListen.length]); q._examModeType = "listen_pick"; examList.push(q); }
    for (let i = 0; i < 2; i++) { let q = Object.assign({}, shuffledMic[i % shuffledMic.length]); q._examModeType = "mic_game"; examList.push(q); }
  }
  state.roundQuestions = injectAudioOnlyQuestionsIntoRound(shuffleArray(examList), 0.35);
  updateHeaderUI();
  renderCurrentQuestion();
}
