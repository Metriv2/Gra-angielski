/* ============================================================================
   PLIK: js/07-games-core.js (CZĘŚĆ 1/2 — v16.35)
   STYLE WALK, POMOCNIKI, ANIMACJA BŁĘDU NA WŁASNY AWATAR, POTWIERDZENIE POMIŃ I HUD
   ============================================================================ */

(function ensureDragonFullscreenStyles() {
  if (document.getElementById("dragonFullscreenStyles")) return;
  const style = document.createElement("style");
  style.id = "dragonFullscreenStyles";
  style.textContent = `
    @keyframes dragonStageAppear {
      0%   { opacity: 0; transform: scale(0.25) translateY(30px); filter: brightness(0.4); }
      65%  { opacity: 1; transform: scale(1.14) translateY(-6px); filter: brightness(1.15) drop-shadow(0 0 28px rgba(251,191,36,0.85)); }
      100% { opacity: 1; transform: scale(1.04) translateY(0); filter: brightness(1); }
    }
    @keyframes dragonClashZoomHit {
      0%   { transform: scale(1.04); filter: brightness(1); }
      22%  { transform: scale(1.30); filter: brightness(1.55) drop-shadow(0 0 36px rgba(239,68,68,1)); }
      45%  { transform: scale(1.14) rotate(-9deg); filter: sepia(1) saturate(8) hue-rotate(-38deg) brightness(1.3); }
      68%  { transform: scale(1.22) rotate(7deg); filter: sepia(0.8) saturate(6) hue-rotate(-25deg); }
      86%  { transform: scale(1.08) rotate(-3deg); filter: brightness(1.15); }
      100% { transform: scale(1.0) rotate(0deg); filter: brightness(1); }
    }
    @keyframes dragonClashLungeFire {
      0%   { transform: scale(1.04); }
      28%  { transform: scale(1.52) translateY(10px); filter: drop-shadow(0 0 46px rgba(249,115,22,1)); }
      52%  { transform: scale(1.40) rotate(-6deg); filter: drop-shadow(0 0 38px rgba(239,68,68,1)); }
      76%  { transform: scale(1.48) rotate(6deg); }
      100% { transform: scale(1.28) rotate(0deg); }
    }
    @keyframes robotClashSparkHit {
      0%   { transform: scale(1.04); filter: brightness(1); }
      20%  { transform: scale(1.28) rotate(-8deg); filter: brightness(1.9) drop-shadow(0 0 38px rgba(34,211,238,1)); }
      45%  { transform: scale(1.12) rotate(9deg); filter: hue-rotate(155deg) brightness(1.5); }
      70%  { transform: scale(1.20) rotate(-6deg); filter: brightness(1.7) drop-shadow(0 0 32px rgba(250,204,21,1)); }
      100% { transform: scale(1.0) rotate(0deg); filter: brightness(1); }
    }
    @keyframes robotClashLaserBeam {
      0%   { transform: scale(1.04); }
      26%  { transform: scale(1.48) translateY(8px); filter: drop-shadow(0 0 48px rgba(56,189,248,1)) drop-shadow(0 0 26px rgba(239,68,68,0.95)); }
      54%  { transform: scale(1.38) rotate(-4deg); }
      78%  { transform: scale(1.44) rotate(4deg); }
      100% { transform: scale(1.24) rotate(0deg); }
    }
    @keyframes dragonOverlayShake {
      0%, 100% { transform: translate(0, 0); }
      10% { transform: translate(-16px, 10px) rotate(-1.4deg); }
      20% { transform: translate(16px, -10px) rotate(1.4deg); }
      30% { transform: translate(-15px, -8px) rotate(-1.1deg); }
      40% { transform: translate(15px, 8px) rotate(1.1deg); }
      50% { transform: translate(-12px, 6px) rotate(-0.8deg); }
      60% { transform: translate(12px, -6px) rotate(0.8deg); }
      74% { transform: translate(-8px, 4px); }
      88% { transform: translate(8px, -4px); }
    }
    @keyframes dragonWeaponSlow {
      0%   { opacity: 0; transform: scale(0.3) rotate(-40deg); }
      22%  { opacity: 1; transform: scale(1.42) rotate(12deg); }
      68%  { opacity: 1; transform: scale(1.22) rotate(-6deg); }
      100% { opacity: 0; transform: scale(1.0) rotate(18deg); }
    }
    @keyframes duelDmgFloat {
      0%   { opacity: 0; transform: translate(-50%, 10px) scale(0.6); }
      20%  { opacity: 1; transform: translate(-50%, -12px) scale(1.3); }
      78%  { opacity: 1; transform: translate(-50%, -44px) scale(1.12); }
      100% { opacity: 0; transform: translate(-50%, -68px) scale(0.95); }
    }
    .dragon-fs-appear { animation: dragonStageAppear 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-zoom-hit { animation: dragonClashZoomHit 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-lunge-fire { animation: dragonClashLungeFire 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .robot-fs-spark-hit { animation: robotClashSparkHit 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .robot-fs-laser-beam { animation: robotClashLaserBeam 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-shake { animation: dragonOverlayShake 1.7s ease-in-out; }
    .dragon-weapon-slow { animation: dragonWeaponSlow 2.1s ease-out forwards; }
    .duel-dmg-float { animation: duelDmgFloat 1.85s ease-out forwards; pointer-events: none; }
  `;
  document.head.appendChild(style);
})();

// ------------------------------------------------------------------------
// POMOCNIKI: BLOKADA KLIKU, COMBO, DOGRYWKA, 50% PULI Z LEKCJI
// ------------------------------------------------------------------------
function lockQuestionInputBriefly(ms = 650) { state.inputLockedUntil = Date.now() + ms; }
function isQuestionInputLocked() { return Boolean(state.inputLockedUntil && Date.now() < state.inputLockedUntil); }
function resetRoundCombo() { state.roundCombo = 0; }
function isAnyBossBattleMode() { return Boolean(state.isCoopDragonMode || state.isSoloDragonMode || state.isRobotBossMode); }
function isCoopBrothersMode() { return Boolean(state.isCoopDragonMode || state.isRobotBossMode || state.profile === "duel"); }

function getActiveBattleModeName() {
  if (state.isRobotBossMode) return "robot";
  if (state.isSoloDragonMode) return "solo_dragon";
  if (state.isCoopDragonMode) return "dragon";
  if (state.profile === "duel") return "duel";
  return "dragon";
}

function recordMistakeForRematch(q) {
  if (!q || state.isRematchPhase || state.isExamMode || isAnyBossBattleMode() || state.profile === "duel") return;
  if (!Array.isArray(state.rematchQueue)) state.rematchQueue = [];
  const key = String(q.id || q.en || "").toLowerCase();
  if (!key) return;
  const alreadyIn = state.rematchQueue.some(item => String(item.id || item.en || "").toLowerCase() === key);
  if (!alreadyIn && state.rematchQueue.length < 4) state.rematchQueue.push(q);
}

function recordBattleMistake(q) {
  if (!q || !q.en) return;
  if (!isAnyBossBattleMode() && state.profile !== "duel") return;
  if (!Array.isArray(state.battleMistakes)) state.battleMistakes = [];
  const key = String(q.en).trim().toLowerCase();
  if (!state.battleMistakes.some(m => String(m.en || "").trim().toLowerCase() === key)) {
    state.battleMistakes.push({ en: q.en, pl: q.pl || "", icon: q.icon || "⭐" });
  }
  state.robotMistakes = state.battleMistakes;
}

function recordRobotBossMistake(q) { recordBattleMistake(q); }

function findNativeLessonForWord(q) {
  if (!q || !q.en || !Array.isArray(state.lessons)) return null;
  const targetEn = String(q.en).trim().toLowerCase();
  if (typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)) {
    return state.lessons.find(l => l.id === "days_of_week") || null;
  }
  return state.lessons.find(l =>
    l && l.type !== "memory_game" && l.type !== "mic_only" &&
    Array.isArray(l.items) && l.items.some(it => String(it.en || "").trim().toLowerCase() === targetEn)
  ) || null;
}

function buildSmartChoicesPool(q, lesson, numChoices, filterFn, isAudioMode = false) {
  const seenEn = new Set([String(q.en || "").trim().toLowerCase()]);
  const isDaysQuestion = (typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)) || (lesson && lesson.id === "days_of_week");

  if (isDaysQuestion && isAudioMode) {
    const daysLesson = state.lessons.find(l => l.id === "days_of_week");
    const daysAge = daysLesson ? getVisibleLessonItems(daysLesson.items || [], true, "days_of_week") : [];
    const daysAll = daysLesson ? getVisibleLessonItems(daysLesson.items || [], false, "days_of_week") : [];
    const out = [];
    [...shuffleArray(daysAge), ...shuffleArray(daysAll)].forEach(it => {
      const k = String(it.en || "").trim().toLowerCase();
      if (k && !seenEn.has(k)) { seenEn.add(k); out.push(it); }
    });
    return shuffleArray([q, ...out.slice(0, numChoices - 1)]);
  }

  const isMixedMode = Boolean(
    state.isExamMode || state.isHardWordsMode || isAnyBossBattleMode() || state.profile === "duel" ||
    !lesson || ["mix", "grand_exam", "hard_words_training", "duel_all", "dragon_coop", "dragon_solo", "robot_boss"].includes(lesson.id)
  );

  const nativeLesson = isMixedMode ? findNativeLessonForWord(q) : lesson;
  const nativeId = nativeLesson ? nativeLesson.id : "";
  const sameLessonRaw = nativeLesson ? getVisibleLessonItems(nativeLesson.items || [], true, nativeLesson.id).filter(filterFn) : [];

  const isTataCtx = isBrothersTestSandbox();
  const otherLessonsRaw = [];
  state.lessons.filter(l => !l.testOnly || isTataCtx).forEach(l => {
    if (["memory_game", "mic_only", "sentence_builder", "where_is_game"].includes(l.type) || l.id === "days_of_week") return;
    if (!isAudioMode && (l.type === "prepositions" || l.audioQuizOnly)) return;
    if (l.id === nativeId) return;
    getVisibleLessonItems(l.items || [], true, l.id).forEach(it => { if (filterFn(it)) otherLessonsRaw.push(it); });
  });

  const neededTotalDistractors = Math.max(1, numChoices - 1);
  const chosenDistractors = [];
  const pushUniqueFrom = (sourceArr, maxToAdd) => {
    for (const it of shuffleArray(sourceArr)) {
      if (chosenDistractors.length >= maxToAdd) break;
      const k = String(it.en || "").trim().toLowerCase();
      if (k && !seenEn.has(k)) { seenEn.add(k); chosenDistractors.push(it); }
    }
  };

  if (isMixedMode && nativeLesson) {
    const sameLessonDistractorsTarget = Math.max(1, Math.floor(numChoices / 2) - 1);
    pushUniqueFrom(sameLessonRaw, sameLessonDistractorsTarget);
    pushUniqueFrom(otherLessonsRaw, neededTotalDistractors);
    if (chosenDistractors.length < neededTotalDistractors) pushUniqueFrom(sameLessonRaw, neededTotalDistractors);
  } else {
    pushUniqueFrom(sameLessonRaw, neededTotalDistractors);
    if (chosenDistractors.length < neededTotalDistractors) pushUniqueFrom(otherLessonsRaw, neededTotalDistractors);
  }

  return shuffleArray([q, ...chosenDistractors.slice(0, neededTotalDistractors)]).map(it =>
    typeof normalizeCustomIconForWord === "function" ? normalizeCustomIconForWord(Object.assign({}, it), false) : it
  );
}

function highlightCorrectCardAfterError(prefix, labelPrefix, q, showEnglishAndPolish = false) {
  if (!Array.isArray(window._currentChoices) || !q) return;
  const correctIdx = window._currentChoices.findIndex(c => c && c.en === q.en);
  if (correctIdx < 0) return;
  const cCard = document.getElementById(`${prefix}${correctIdx}`);
  const cLbl = document.getElementById(`${labelPrefix}${correctIdx}`);
  if (cCard) cCard.classList.add("ring-4", "ring-emerald-500", "bg-emerald-100", "border-emerald-500", "animate-pulse");
  if (cLbl) {
    cLbl.textContent = showEnglishAndPolish ? `✅ ${q.en} (${q.pl})` : `✅ ${q.pl}`;
    cLbl.classList.add("bg-emerald-500", "text-white", "border-emerald-700");
  }
}

function isBrothersTestSandbox() {
  if (typeof isTataSandboxBrothersMode === "function") return isTataSandboxBrothersMode();
  return state.profile === "tata" || state.returnProfileAfterBrothers === "tata";
}

function formatHeartsHtml(currentHp, maxHp) {
  const safeHp = Math.max(0, Math.min(maxHp, currentHp));
  const hearts = "❤️".repeat(safeHp) + "💔".repeat(Math.max(0, maxHp - safeHp));
  return `<span class="inline-flex items-center whitespace-nowrap">${hearts}</span>`;
}

// ------------------------------------------------------------------------
// POTWIERDZENIE PRZYCISKU "POMIŃ ⏭️" (OCHRONA PRZED PRZYPADKOWYM KLIKNIĘCIEM)
// ------------------------------------------------------------------------
function closeSkipConfirmModal() {
  const m = document.getElementById("skipQuestionConfirmModal");
  if (m) m.remove();
}

function openSkipConfirmModal() {
  if (state.answeredCurrent) return;
  closeSkipConfirmModal();

  const isBattle = isAnyBossBattleMode() || state.profile === "duel";
  const warnText = isBattle
    ? "Pominięcie pytania w walce oznacza stratę <strong>1 serduszka (-1 ❤️)</strong>! Czy na pewno chcesz pominąć?"
    : "Pominięte pytanie wróci na końcu lekcji do powtórki. Czy na pewno chcesz je pominąć?";

  const modal = document.createElement("div");
  modal.id = "skipQuestionConfirmModal";
  modal.className = "fixed inset-0 z-[85] bg-black/65 backdrop-blur-sm flex items-center justify-center p-4";
  modal.innerHTML = `
    <div class="bg-white rounded-3xl max-w-sm w-full p-5 border-4 border-amber-400 shadow-2xl text-center">
      <div class="text-5xl mb-2">⏭️🤔</div>
      <h3 class="text-xl font-extrabold text-slate-900 mb-2">Pominąć to pytanie?</h3>
      <p class="text-xs md:text-sm font-bold text-slate-600 mb-4">${warnText}</p>
      <div class="grid grid-cols-2 gap-2.5">
        <button type="button" onclick="closeSkipConfirmModal()" class="kid-card py-3 px-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow">
          ❌ Nie, gram!
        </button>
        <button type="button" onclick="closeSkipConfirmModal(); advanceNextQuestion(true);" class="kid-card py-3 px-3 rounded-2xl bg-rose-500 hover:bg-rose-600 text-white font-extrabold text-sm shadow">
          ⏭️ Tak, pomiń
        </button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);
  playEffect("beep");
}

// ------------------------------------------------------------------------
// PEŁNOEKRANOWE STARCIA (POPRAWIONA ANIMACJA BŁĘDU NA WŁASNY AWATAR W POJEDYNKU)
// ------------------------------------------------------------------------
function clearAllDragonBattleTimers() {
  clearTimeout(window._dragonSpeechGuardTimer);
  clearTimeout(window._dragonStageTimer);
  clearTimeout(window._dragonHpAnimTimer);
  clearTimeout(window._dragonFsTimer);
  clearTimeout(window._dragonPostAnimTimer);
  clearTimeout(window._dragonPendingNextTimer);
  clearTimeout(window._dragonHardWatchdog);
}

function hideDragonFullscreenClash() {
  clearTimeout(window._dragonStageTimer);
  clearTimeout(window._dragonHpAnimTimer);
  clearTimeout(window._dragonFsTimer);
  const ov = document.getElementById("dragonFullscreenOverlay");
  if (ov) {
    ov.className = "fixed inset-0 z-[70] hidden pointer-events-none";
    ov.innerHTML = "";
  }
}

function showBattleFullscreenClash(type, mode = "dragon") {
  hideDragonFullscreenClash();

  let ov = document.getElementById("dragonFullscreenOverlay");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "dragonFullscreenOverlay";
    document.body.appendChild(ov);
  }

  const isHit = type === "hit";
  const isDuel = mode === "duel";
  const isRobot = mode === "robot";
  const isSoloDragon = mode === "solo_dragon";

  const activeSoloKey = typeof getActiveProfileKey === "function" ? getActiveProfileKey() : "igor";
  const heroSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
  const defSlot = heroSlot === "igor" ? "hubert" : "igor";

  const heroObj = isSoloDragon
    ? { slot: activeSoloKey, key: activeSoloKey, name: PROFILE_META[activeSoloKey]?.name || "BOHATER", nameUpper: (PROFILE_META[activeSoloKey]?.name || "BOHATER").toUpperCase(), genitive: activeSoloKey === "igor" ? "Igora" : (activeSoloKey === "hubert" ? "Huberta" : "Taty"), isGuest: false }
    : getBattleSlotPlayer(heroSlot);
  const defObj = getBattleSlotPlayer(defSlot);

  const renderSlotAvatar = (slotOrKey, sz) => {
    if (isSoloDragon) return typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(slotOrKey, sz) : "";
    return typeof renderBattleSlotAvatarHtml === "function" ? renderBattleSlotAvatarHtml(slotOrKey, sz) : "";
  };

  let startHp, endHp, maxTargetHp, startCenterHearts, endCenterHearts, startBottomHearts, endBottomHearts;
  let stageSpriteHtml, initialBadge, targetBarLabel, bottomLabel, bottomAvatarHtml, initialNote;

  if (isDuel) {
    if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    maxTargetHp = dvb.maxHp || 7;

    // KLUCZOWA POPRAWKA: przy błędzie (!isHit) na środku staje WŁASNY awatar gracza, który odpowiedział źle!
    const victimSlot = isHit ? defSlot : heroSlot;
    const attackerSlot = isHit ? heroSlot : defSlot;
    const victimObj = isHit ? defObj : heroObj;
    const attackerObj = isHit ? heroObj : defObj;

    endHp = dvb[`${victimSlot}Hp`];
    startHp = Math.min(maxTargetHp, endHp + 1);
    startCenterHearts = formatHeartsHtml(startHp, maxTargetHp);
    endCenterHearts = formatHeartsHtml(endHp, maxTargetHp);

    const atkHp = dvb[`${attackerSlot}Hp`];
    startBottomHearts = formatHeartsHtml(atkHp, maxTargetHp);
    endBottomHearts = startBottomHearts;

    stageSpriteHtml = `
      <div id="dragonFsSprite" class="select-none dragon-fs-appear flex flex-col items-center relative">
        ${renderSlotAvatar(victimSlot, 132)}
        <span class="mt-1.5 px-3 py-0.5 rounded-full ${isHit ? 'bg-white/20 text-white' : 'bg-rose-600 text-white'} text-xs font-extrabold tracking-wide shadow">${victimObj.nameUpper}</span>
      </div>`;
    initialBadge = isHit
      ? `⚔️ ${attackerObj.nameUpper} ATAKUJE ${victimObj.genitive.toUpperCase()}!`
      : `⚡ BŁĄD! ${attackerObj.nameUpper} KONTRATAKUJE ${victimObj.genitive.toUpperCase()}!`;
    targetBarLabel = `❤️ Życie: ${victimObj.nameUpper}`;
    bottomLabel = `Atakuje: ${attackerObj.nameUpper}`;
    bottomAvatarHtml = renderSlotAvatar(attackerSlot, 46);
    initialNote = isHit ? `⚔️ ${attackerObj.name} szykuje cios!` : `💥 ${victimObj.name} zaraz straci serce!`;
    if (typeof playEffect === "function") playEffect("beep");
  } else if (isRobot) {
    const db = state.dragonBattle || { dragonHp: 20, maxDragonHp: 20, teamHp: 5, maxTeamHp: 5 };
    maxTargetHp = db.maxDragonHp;
    endHp = db.dragonHp;
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;
    const endTeamHp = db.teamHp;
    const startTeamHp = !isHit ? Math.min(db.maxTeamHp, endTeamHp + 1) : endTeamHp;
    startBottomHearts = formatHeartsHtml(startTeamHp, db.maxTeamHp);
    endBottomHearts = formatHeartsHtml(endTeamHp, db.maxTeamHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="text-[126px] leading-none select-none dragon-fs-appear">🤖</div>`;
    initialBadge = `🤖⚡ POTĘŻNY ROBOT URUCHAMIA SYSTEMY!`;
    targetBarLabel = `🤖 Pancerz Robota`;
    bottomLabel = `Życie Drużyny`;
    bottomAvatarHtml = renderSlotAvatar(heroSlot, 46);
    initialNote = isHit ? `⚡ ${heroObj.name} ładuje impuls EMP!` : `🚨 Uwaga! Robot ładuje laser!`;
    if (typeof playEffect === "function") playEffect("robot_alarm");
  } else {
    const db = state.dragonBattle || { dragonHp: 10, maxDragonHp: 10, teamHp: 4, maxTeamHp: 4 };
    maxTargetHp = db.maxDragonHp;
    endHp = db.dragonHp;
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;
    const endTeamHp = db.teamHp;
    const startTeamHp = !isHit ? Math.min(db.maxTeamHp, endTeamHp + 1) : endTeamHp;
    startBottomHearts = formatHeartsHtml(startTeamHp, db.maxTeamHp);
    endBottomHearts = formatHeartsHtml(endTeamHp, db.maxTeamHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="text-[126px] leading-none select-none dragon-fs-appear">🐉</div>`;
    initialBadge = isSoloDragon ? `🐉 SMOK SOLO WYZYWA ${heroObj.genitive.toUpperCase()}!` : `🐉 GROŹNY SMOK POJAWIA SIĘ NA ARENIE!`;
    targetBarLabel = `🐉 Życie Smoka`;
    bottomLabel = isSoloDragon ? `Życie: ${heroObj.nameUpper}` : `Życie Drużyny`;
    bottomAvatarHtml = renderSlotAvatar(isSoloDragon ? activeSoloKey : heroSlot, 46);
    initialNote = isHit ? `🛡️ ${heroObj.name} szykuje atak!` : `⚠️ Uwaga! Smok bierze oddech!`;
    if (typeof playEffect === "function") playEffect("dragon_roar");
  }

  const startPct = Math.max(0, Math.round((startHp / maxTargetHp) * 100));
  const endPct = Math.max(0, Math.round((endHp / maxTargetHp) * 100));
  const initOverlayBg = isRobot
    ? "bg-gradient-to-b from-slate-950/95 via-cyan-950/92 to-indigo-950/96"
    : "bg-gradient-to-b from-slate-950/94 via-purple-950/90 to-slate-950/96";
  const initBorder = isRobot ? "border-cyan-400" : (isDuel && !isHit ? "border-rose-500" : "border-amber-400");
  const initBadgeBg = isRobot ? "bg-cyan-400 text-slate-950" : (isDuel && !isHit ? "bg-rose-600 text-white" : "bg-amber-400 text-slate-950");
  const hpBarGrad = isRobot ? "from-cyan-400 via-sky-500 to-indigo-500" : "from-red-500 via-amber-400 to-emerald-400";

  ov.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm ${initOverlayBg} transition-colors duration-500`;
  ov.innerHTML = `
    <div id="dragonFsCard" class="max-w-md w-full rounded-3xl border-4 ${initBorder} bg-slate-900/90 p-5 text-center text-white shadow-2xl relative overflow-hidden transition-colors duration-500">
      <div id="dragonFsBadge" class="inline-block px-4 py-1.5 rounded-full font-extrabold text-xs uppercase tracking-wider mb-3 ${initBadgeBg}">${initialBadge}</div>
      <div class="relative my-3 flex items-center justify-center h-52">
        ${stageSpriteHtml}
        <div id="dragonFsWeaponFx" class="absolute inset-0 flex items-center justify-center pointer-events-none"></div>
      </div>
      <div class="mb-3">
        <div class="flex justify-between text-xs font-extrabold ${isRobot ? 'text-cyan-300' : 'text-amber-300'} mb-1">
          <span>${targetBarLabel}</span>
          <span id="dragonFsHpText">${startHp} / ${maxTargetHp} HP</span>
        </div>
        <div class="w-full h-4 bg-slate-800 rounded-full overflow-hidden border-2 ${initBorder}">
          <div id="dragonFsHpBar" class="h-full bg-gradient-to-r ${hpBarGrad} transition-all duration-1000 ease-out" style="width:${startPct}%"></div>
        </div>
        ${isDuel ? `<div id="dragonFsCenterHearts" class="mt-2 text-lg tracking-widest">${startCenterHearts}</div>` : ""}
      </div>
      <div class="flex items-center justify-between bg-black/45 rounded-2xl p-2.5 border border-white/15">
        <div class="flex items-center gap-2">
          ${bottomAvatarHtml}
          <div class="text-left">
            <div class="text-[10px] font-bold text-slate-300 uppercase">${bottomLabel}</div>
            <div id="dragonFsHearts" class="text-sm sm:text-base tracking-wider transition-all duration-500">${startBottomHearts}</div>
          </div>
        </div>
        <div id="dragonFsActionNote" class="text-xs font-extrabold ${isRobot ? 'text-cyan-300' : 'text-amber-300'}">${initialNote}</div>
      </div>
    </div>
  `;

  window._dragonStageTimer = setTimeout(() => {
    const currentOv = document.getElementById("dragonFullscreenOverlay");
    if (!currentOv || currentOv.classList.contains("hidden")) return;

    if (typeof playEffect === "function") {
      if (isRobot) playEffect(isHit ? "robot_hit" : "robot_laser");
      else playEffect(isHit ? "sword_hit" : "dragon_fire");
    }

    if (isRobot) {
      currentOv.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-colors duration-300 ${isHit ? "bg-gradient-to-b from-cyan-950/95 via-sky-900/92 to-slate-950/96" : "bg-gradient-to-b from-red-950/96 via-fuchsia-950/94 to-black/96 dragon-fs-shake"}`;
    } else {
      currentOv.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-colors duration-300 ${isHit ? "bg-gradient-to-b from-red-950/94 via-rose-900/90 to-slate-950/96" : "bg-gradient-to-b from-red-900/96 via-orange-950/94 to-black/96 dragon-fs-shake"}`;
    }

    const card = document.getElementById("dragonFsCard");
    const badge = document.getElementById("dragonFsBadge");
    const sprite = document.getElementById("dragonFsSprite");
    const weaponFx = document.getElementById("dragonFsWeaponFx");
    const actionNote = document.getElementById("dragonFsActionNote");

    if (card) {
      card.className = `max-w-md w-full rounded-3xl border-4 ${isRobot ? (isHit ? "border-cyan-400 bg-sky-950/90" : "border-fuchsia-500 bg-rose-950/92") : (isHit ? "border-amber-400 bg-rose-950/90" : "border-red-500 bg-red-950/92")} p-5 text-center text-white shadow-2xl relative overflow-hidden transition-colors duration-300`;
    }
    if (badge) {
      badge.className = `inline-block px-4 py-1.5 rounded-full font-extrabold text-xs uppercase tracking-wider mb-3 ${isHit ? "bg-emerald-500 text-slate-950" : "bg-red-600 text-white animate-pulse"}`;
      badge.textContent = isDuel
        ? (isHit ? `⚔️ TRAFIENIE! ${heroObj.nameUpper} UDERZA ${defObj.genitive.toUpperCase()}!` : `💥 KONTRATAK! ${heroObj.nameUpper} OBRYWA I TRACI SERCE!`)
        : isRobot
          ? (isHit ? `⚡💥 ZWARCIE! ${heroObj.nameUpper} USZKADZA ROBOTA!` : `🔴⚡ ROBOT STRZELA LASEREM W DRUŻYNĘ!`)
          : (isHit ? `⚔️ TRAFIENIE! ${heroObj.nameUpper} UDERZA W SMOKA!` : `🔥 SMOK ZIONIE OGNIEM!`);
    }
    if (sprite) {
      sprite.classList.remove("dragon-fs-appear");
      if (isRobot) sprite.classList.add(isHit ? "robot-fs-spark-hit" : "robot-fs-laser-beam");
      else if (isDuel) sprite.classList.add("dragon-fs-zoom-hit"); // w Pojedynku trafiany awatar zawsze wyraźnie obrywa!
      else sprite.classList.add(isHit ? "dragon-fs-zoom-hit" : "dragon-fs-lunge-fire");
    }
    if (weaponFx) {
      const fxIcon = isRobot ? (isHit ? "⚡💥🔧" : "🔴⚡🔴") : (isHit ? "⚔️💥" : (isDuel ? "⚡💥" : "🔥🔥🔥"));
      const dmgBadge = isDuel
        ? `<div class="duel-dmg-float absolute top-6 left-1/2 px-4 py-1.5 rounded-full bg-rose-600 text-white font-extrabold text-xl border-2 border-white shadow-2xl whitespace-nowrap">💥 -1 ❤️</div>`
        : "";
      weaponFx.innerHTML = `<span class="text-7xl dragon-weapon-slow">${fxIcon}</span>${dmgBadge}`;
    }
    if (actionNote) {
      actionNote.className = `text-xs font-extrabold ${isHit ? "text-emerald-300" : "text-rose-300"}`;
      actionNote.textContent = isDuel
        ? (isHit ? `-1 ❤️ (${defObj.name})!` : `-1 ❤️ (${heroObj.name})!`)
        : isRobot
          ? (isHit ? "-1 HP Robota!" : "-1 ❤️ Drużyny!")
          : (isHit ? "-1 HP Smoka!" : (isSoloDragon ? `-1 ❤️ (${heroObj.name})!` : "-1 ❤️ Drużyny!"));
    }
  }, 1450);

  window._dragonHpAnimTimer = setTimeout(() => {
    const bar = document.getElementById("dragonFsHpBar");
    const hpTxt = document.getElementById("dragonFsHpText");
    const centerHeartsEl = document.getElementById("dragonFsCenterHearts");
    const heartsEl = document.getElementById("dragonFsHearts");
    if (bar) bar.style.width = `${endPct}%`;
    if (hpTxt) hpTxt.textContent = `${endHp} / ${maxTargetHp} HP`;
    if (isDuel && centerHeartsEl) centerHeartsEl.innerHTML = endCenterHearts;
    if (!isDuel && heartsEl && !isHit) heartsEl.innerHTML = endBottomHearts;
  }, 2000);

  window._dragonFsTimer = setTimeout(() => { hideDragonFullscreenClash(); }, 4600);
}

function triggerBattleAnimation(type, mode = "dragon") {
  window._dragonAnimUntil = Date.now() + 4550;
  showBattleFullscreenClash(type, mode);
}

function triggerDragonBattleAnimation(type) {
  triggerBattleAnimation(type, getActiveBattleModeName());
}

function playBattleAttackSequence(type, speechPayload, mode = "dragon") {
  clearAllDragonBattleTimers();
  const capturedRoundIndex = state.roundIndex;
  let animStarted = false, nextQuestionTriggered = false;

  const isActiveBattle = () => (isAnyBossBattleMode() || state.profile === "duel") && state.roundIndex === capturedRoundIndex;

  const finishAndGoNext = () => {
    if (nextQuestionTriggered) return;
    nextQuestionTriggered = true;
    clearAllDragonBattleTimers();
    hideDragonFullscreenClash();
    if (isActiveBattle()) advanceNextQuestion(true);
  };

  const beginAnimationPhase = () => {
    if (animStarted) return;
    animStarted = true;
    clearTimeout(window._dragonSpeechGuardTimer);
    if (!isActiveBattle()) return;
    cancelAllSpeechAndTimers();
    triggerBattleAnimation(type, mode);
    window._dragonPostAnimTimer = setTimeout(() => finishAndGoNext(), 4650);
  };

  const segments = Array.isArray(speechPayload)
    ? speechPayload
    : (speechPayload ? [{ lang: "pl", text: speechPayload }] : []);

  if (typeof speakSequence === "function" && segments.length > 0) {
    speakSequence(segments, () => beginAnimationPhase());
  } else {
    beginAnimationPhase();
  }

  // Dynamiczny watchdog dopasowany do długości mowy i trybu Żółwik (żeby nigdy nie ucinać Sówki)
  const totalChars = segments.reduce((acc, s) => acc + ((s && s.text) ? String(s.text).length : 0), 0);
  const turtleMult = state.turtleMode ? 1.4 : 1.0;
  const guardMs = Math.max(7500, Math.round(totalChars * 145 * turtleMult) + 3200);
  window._dragonSpeechGuardTimer = setTimeout(() => beginAnimationPhase(), guardMs);
  window._dragonHardWatchdog = setTimeout(() => finishAndGoNext(), guardMs + 6200);
}

function playDragonAttackSequence(type, speechPayload) {
  playBattleAttackSequence(type, speechPayload, getActiveBattleModeName());
}

// ------------------------------------------------------------------------
// PASEK GÓRNY GRY (HUD SMOKA, ROBOTA I POJEDYNKU 1:1 Z GOŚCIEM + POTWIERDZENIE POMIŃ)
// ------------------------------------------------------------------------
function renderTopGameBar(lesson) {
  const totalQ = state.roundQuestions.length;
  const isFlashcards = state.currentSubMode === "flashcards";
  let subModesHtml = "";

  if (!state.isExamMode && !state.isHardWordsMode && !isAnyBossBattleMode() && lesson && state.profile !== "duel") {
    const micBtn = `<button onclick="startLesson('${lesson.id}','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
    const flashBtn = `<button onclick="startFlashcards('${lesson.id}')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const audioOnlyBtn = (lesson.type !== "memory_game") ? `<button onclick="startLesson('${lesson.id}','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>` : "";
    const lettersBtn = (lesson.type !== "prepositions" && lesson.type !== "mic_only") ? `<button id="subModeBtn_letters_game" onclick="startLesson('${lesson.id}','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>` : "";
    const visualQuizBtn = !lesson.audioQuizOnly ? `<button onclick="startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>` : "";

    if (lesson.type === "prepositions") {
      subModesHtml = `<button onclick="startPrepositionExplain(state.lessons.find(l=>l.id==='prepositions'))" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_explain' ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-amber-100 border-amber-400 text-amber-900'}">🦉 Wyjaśnienie</button><button onclick="startLesson('prepositions','prep_choose_word')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_choose_word' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">🤔 Słówka</button><button onclick="startLesson('prepositions','prep_choose_pic')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_choose_pic' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">🖼️ Obrazki</button>` + audioOnlyBtn + flashBtn + micBtn;
    } else if (lesson.type === "vocab_and_shop") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn + `<button id="subModeBtn_shop_cart_game" onclick="startLesson('${lesson.id}','shop_cart_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'shop_cart_game' ? 'bg-amber-500 text-white border-amber-600' : 'bg-amber-50 text-amber-900 border-amber-300'}">🛒 Koszyk</button><button onclick="startLesson('${lesson.id}','shop_phrases_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'shop_phrases_game' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 text-emerald-900 border-emerald-300'}">👋 Zwroty</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "body_hurts") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn + `<button id="subModeBtn_doctor_game" onclick="startLesson('${lesson.id}','doctor_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'doctor_game' ? 'bg-rose-500 text-white border-rose-600' : 'bg-rose-50 text-rose-900 border-rose-300'}">🩺 Mały Lekarz</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "jungle_animals") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn + `<button id="subModeBtn_riddles_game" onclick="startLesson('${lesson.id}','riddles_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'riddles_game' ? 'bg-amber-500 text-white border-amber-600' : 'bg-amber-50 text-amber-900 border-amber-300'}">🕵️‍♂️ Zagadki Sówki</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "colors") {
      subModesHtml = flashBtn + `<button onclick="startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Kolory</button>` + audioOnlyBtn + `<button id="subModeBtn_color_mix_game" onclick="startLesson('${lesson.id}','color_mix_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'color_mix_game' ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-900 border-indigo-300'}">🎨 Kolorowe Przedmioty</button>` + lettersBtn + micBtn;
    } else if (lesson.type === "mic_only") {
      subModesHtml = flashBtn + micBtn + audioOnlyBtn;
    } else {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn + lettersBtn + micBtn;
    }
  }

  const isSandbox = isBrothersTestSandbox();
  const isGuest = typeof isGuestPartyActive === "function" && isGuestPartyActive();
  const p1 = typeof getBattleSlotPlayer === "function" ? getBattleSlotPlayer("igor") : { name: "Igor", nameUpper: "IGOR", icon: "👦" };
  const p2 = typeof getBattleSlotPlayer === "function" ? getBattleSlotPlayer("hubert") : { name: "Hubert", nameUpper: "HUBERT", icon: "🧑" };
  const activeTurnPlayer = state.duelTurn === "hubert" ? p2 : p1;
  let bossHud = "";

  if (state.isRobotBossMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const bossPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const rewardBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : (isGuest ? "🎉 Z Gościem • Nagroda: ⭐ gwiazdki (bez skrzyń)" : "🎁 Nagroda: 🥈 Srebrna + 👑 Złota (1x dziennie)");
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-950 via-cyan-950 to-indigo-950 text-white border-4 border-cyan-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl"><span class="text-xl">${p1.icon}${p2.icon}⚡</span><div><div class="text-[10px] font-bold text-cyan-300 uppercase">Życie Drużyny</div><div class="text-sm tracking-widest">${hearts}</div></div></div>
          <div class="flex flex-col items-center gap-1"><div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-400 text-slate-950' : 'bg-sky-500 text-white'}">Teraz walczy: ${activeTurnPlayer.icon} ${activeTurnPlayer.nameUpper}</div><span class="text-[10px] font-bold text-cyan-200">${rewardBadge}</span></div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl"><div class="text-right"><div class="text-[10px] font-bold text-cyan-300 uppercase">Potężny Robot (${db.dragonHp}/${db.maxDragonHp} HP)</div><div class="w-28 sm:w-36 h-3 bg-slate-800 rounded-full overflow-hidden border border-cyan-400 mt-0.5"><div class="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 transition-all duration-500" style="width:${bossPct}%"></div></div></div><span class="text-3xl inline-block">🤖</span></div>
        </div>
        <div class="text-center text-xs font-extrabold text-cyan-100 bg-black/35 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>`;
  } else if (state.isSoloDragonMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const dragonPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const profKey = typeof getActiveProfileKey === "function" ? getActiveProfileKey() : "igor";
    const heroName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
    const soloSt = getDailySoloDragonChestStatus(profKey);
    const chestBadge = profKey === "tata" ? "🧪 TEST TATY" : `Skrzynie Solo dziś: ${soloSt.remaining}/${soloSt.limit}`;
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-900 via-emerald-950 to-slate-900 text-white border-4 border-emerald-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(profKey, 40) : ""}<div><div class="text-[10px] font-bold text-emerald-300 uppercase">Życie: ${heroName}</div><div class="text-sm tracking-widest">${hearts}</div></div></div>
          <div class="flex flex-col items-center gap-1"><div class="px-3 py-1 rounded-xl font-extrabold text-xs bg-emerald-500 text-slate-950">🐉 SMOK SOLO • ${heroName}</div><span class="text-[10px] font-bold text-amber-200">${chestBadge}</span></div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl"><div class="text-right"><div class="text-[10px] font-bold text-rose-300 uppercase">Smok (${db.dragonHp}/${db.maxDragonHp} HP)</div><div class="w-28 sm:w-32 h-3 bg-slate-700 rounded-full overflow-hidden border border-rose-400 mt-0.5"><div class="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500" style="width:${dragonPct}%"></div></div></div><span class="text-3xl inline-block">🐉</span></div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>`;
  } else if (state.isCoopDragonMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const dragonPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const dailySt = getDailySpecialChestStatus("dragon");
    const chestBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : (isGuest ? "🎉 Z Gościem • Nagroda: ⭐ gwiazdki (bez skrzyń)" : `Skrzynie dziś: ${dailySt.remaining}/${dailySt.limit}`);
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white border-4 border-amber-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl"><span class="text-xl">${p1.icon}${p2.icon}🛡️</span><div><div class="text-[10px] font-bold text-amber-300 uppercase">Życie Drużyny</div><div class="text-sm tracking-widest">${hearts}</div></div></div>
          <div class="flex flex-col items-center gap-1"><div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-white'}">Teraz walczy: ${activeTurnPlayer.icon} ${activeTurnPlayer.nameUpper}</div><span class="text-[10px] font-bold text-amber-200">${chestBadge}</span></div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl"><div class="text-right"><div class="text-[10px] font-bold text-rose-300 uppercase">Groźny Smok (${db.dragonHp}/${db.maxDragonHp} HP)</div><div class="w-28 sm:w-32 h-3 bg-slate-700 rounded-full overflow-hidden border border-rose-400 mt-0.5"><div class="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500" style="width:${dragonPct}%"></div></div></div><span class="text-3xl inline-block">🐉</span></div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>`;
  }

  let duelBar = "";
  if (state.profile === "duel" && !isAnyBossBattleMode()) {
    if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7, statusText: "" };
    const duelDaily = getDailySpecialChestStatus("duel");
    const chestBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : (isGuest ? "🎉 Z Gościem • ⭐ gwiazdki (bez skrzyń)" : `🎁 Skrzynie dziś: ${duelDaily.remaining}/${duelDaily.limit}`);
    duelBar = `
      <div id="duelBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-amber-950 via-purple-950 to-sky-950 text-white border-4 border-purple-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl ${state.duelTurn === 'igor' ? 'ring-2 ring-amber-400' : ''}">${typeof renderBattleSlotAvatarHtml === "function" ? renderBattleSlotAvatarHtml('igor', 42) : ""}<div><div class="text-xs font-extrabold text-amber-300">${p1.icon} ${p1.nameUpper} (${state.duelScores.igor} pkt)</div><div class="text-xs tracking-wider">${formatHeartsHtml(dvb.igorHp, dvb.maxHp)}</div></div></div>
          <div class="flex flex-col items-center gap-1"><div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-white'}">⚔️ Atakuje: ${activeTurnPlayer.icon} ${activeTurnPlayer.nameUpper}</div><span class="text-[10px] font-bold text-purple-200">${chestBadge}</span></div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl ${state.duelTurn === 'hubert' ? 'ring-2 ring-sky-400' : ''}"><div class="text-right"><div class="text-xs font-extrabold text-sky-300">${p2.icon} ${p2.nameUpper} (${state.duelScores.hubert} pkt)</div><div class="text-xs tracking-wider">${formatHeartsHtml(dvb.hubertHp, dvb.maxHp)}</div></div>${typeof renderBattleSlotAvatarHtml === "function" ? renderBattleSlotAvatarHtml('hubert', 42) : ""}</div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${dvb.statusText}</div>
      </div>`;
  }

  let dotsHtml = "";
  const maxDots = (isAnyBossBattleMode() || state.profile === "duel") ? 12 : totalQ;
  for (let i = 0; i < Math.min(totalQ, maxDots); i++) {
    let badgeTxt = `${i + 1}`, bg = "bg-slate-200 text-slate-600 border-slate-300";
    if (i < state.roundIndex) {
      if (state.roundResults[i] === "correct") { bg = "bg-emerald-500 text-white border-emerald-600"; badgeTxt = "✓"; }
      else if (state.roundResults[i] === "skipped") { bg = "bg-slate-400 text-white border-slate-500"; badgeTxt = "⏭"; }
      else { bg = "bg-amber-500 text-white border-amber-600"; badgeTxt = "✗"; }
    } else if (i === state.roundIndex) {
      bg = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
    }
    dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${bg}">${badgeTxt}</div>`;
  }

  const tataSwitchBar = state.profile === "tata" && !isCoopBrothersMode()
    ? `<button onclick="toggleTataPreviewAge()" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'}">${state.tataPreviewAsIgor ? '👦 Widok: IGOR (4 l.) 🔄' : '🧑 Widok: HUBERT (6 l.) 🔄'}</button>`
    : "";

  const examBar = state.isExamMode ? `<div class="mb-2 p-2 rounded-2xl bg-orange-100 border-2 border-orange-400 text-orange-950 font-extrabold text-center text-xs shadow-sm uppercase">🎓 Wielki Sprawdzian (Pytanie ${state.roundIndex + 1}/15)</div>` : "";
  const hardBar = state.isHardWordsMode ? `<div class="mb-2 p-2 rounded-2xl bg-rose-100 border-2 border-rose-400 text-rose-950 font-extrabold text-center text-xs shadow-sm uppercase">🎯 Trening Trudnych Słówek • Za odpowiedź bez błędu: +2 ⭐!</div>` : "";
  const rematchBar = state.isRematchPhase ? `<div class="mb-2 p-2 rounded-2xl bg-indigo-100 border-2 border-indigo-400 text-indigo-950 font-extrabold text-center text-xs shadow-sm uppercase">🦉🎯 Szybka dogrywka! Poprawiamy pomylone słówka (${state.roundIndex + 1}/${totalQ})</div>` : "";
  const skippedReplayBar = state.isSkippedReplayPhase ? `<div class="mb-2 p-2 rounded-2xl bg-amber-100 border-2 border-amber-400 text-amber-950 font-extrabold text-center text-xs shadow-sm uppercase">⏭️🔄 Powtarzamy pominięte pytania (${state.roundIndex + 1}/${totalQ}) — dokończ wszystkie, aby zaliczyć lekcję!</div>` : "";

  const comboBadge = (state.roundCombo >= 2 && !isFlashcards && !state.isRematchPhase && !state.isSkippedReplayPhase && state.profile !== "duel" && !isAnyBossBattleMode())
    ? `<span class="ml-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs shadow animate-pulse">🔥 Seria x${state.roundCombo}</span>`
    : "";

  const rightActionBtn = isFlashcards
    ? `<button onclick="startLesson('${lesson ? lesson.id : ''}')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
    : `<button onclick="openSkipConfirmModal()" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Pomiń ⏭️</button>`;

  const progressStripHtml = state.isRobotBossMode
    ? (() => {
        const db = state.dragonBattle || { dragonHp: 20, maxDragonHp: 20 };
        const dealt = Math.max(0, db.maxDragonHp - db.dragonHp);
        const pct = Math.min(100, Math.round((dealt / Math.max(1, db.maxDragonHp)) * 100));
        return `<div class="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-cyan-950"><span>⚡ Zadanie ${state.roundIndex + 1} • Obrażenia Robota: ${dealt}/${db.maxDragonHp} HP</span><div class="flex-1 min-w-[120px] max-w-xs h-2.5 bg-slate-200 rounded-full overflow-hidden border border-cyan-300"><div class="h-full bg-gradient-to-r from-cyan-500 to-indigo-600 transition-all duration-300" style="width:${pct}%"></div></div></div>`;
      })()
    : (!isFlashcards ? `<div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100"><span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}${comboBadge}</div>` : "");

  return `
    ${bossHud} ${duelBar} ${examBar} ${hardBar} ${rematchBar} ${skippedReplayBar}
    <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-sky-200 flex flex-col gap-2 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5 items-center">${subModesHtml}${tataSwitchBar}</div>
        ${rightActionBtn}
      </div>
      ${progressStripHtml}
    </div>
  `;
}
/* ============================================================================
   PLIK: js/07-games-core.js (CZĘŚĆ 2/2 — v16.35)
   DOGRYWKA, POMINIĘTE, ROUTER (+ MIC W POJEDYNKU), MINI-GRY I EKRANY KOŃCOWE
   ============================================================================ */

function renderRematchIntroScreen() {
  cancelAllSpeechAndTimers();
  const count = Array.isArray(state.rematchQueue) ? state.rematchQueue.length : 0;
  const mc = document.getElementById("mainContainer");
  if (!mc || count === 0) return renderEndRoundScreen();

  const wordsPreview = state.rematchQueue
    .map(w => `<span class="px-2.5 py-1 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-extrabold text-indigo-900">${w.icon || "⭐"} ${w.pl}</span>`)
    .join("");

  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-indigo-400 p-6 text-center max-w-xl mx-auto">
      <div class="text-6xl mb-2 float-anim">🦉🎯</div>
      <h2 class="text-2xl md:text-3xl font-extrabold text-indigo-950 mb-2">Szybka dogrywka!</h2>
      <p class="text-slate-700 font-bold text-sm md:text-base mb-4">Świetnie Ci poszło! Zanim odbierzesz puchar, spróbuj poprawić <strong>${plCount(count, "słówko", "słówka", "słówek")}</strong>, w których była mała pomyłka:</p>
      <div class="flex flex-wrap justify-center gap-2 mb-5">${wordsPreview}</div>
      <div class="flex flex-col gap-2.5">
        <button onclick="startRematchNow()" class="kid-card w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-lg shadow-lg">▶️ Rozpocznij dogrywkę! (+1 ⭐ za poprawkę)</button>
        <button onclick="skipRematchToEnd()" class="kid-card w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">Pomiń dogrywkę i zobacz wynik ⏭️</button>
      </div>
    </div>
  `;
  speakSequence([{ lang: "pl", text: `Świetna robota! Zanim odbierzesz puchar, zróbmy szybką dogrywkę! Poprawimy ${count === 1 ? "jedno pomylone słówko" : plCount(count, "pomylone słówko", "pomylone słówka", "pomylonych słówek")}! Kliknij Rozpocznij dogrywkę!` }]);
}

function startRematchNow() {
  if (!Array.isArray(state.rematchQueue) || state.rematchQueue.length === 0) return renderEndRoundScreen();
  state._mainRoundSnapshot = { score: state.roundScore, total: state.roundQuestions.length, mistakes: state.roundMistakes, rematchCount: state.rematchQueue.length };
  const rematchList = [...state.rematchQueue];
  state.isRematchPhase = true; state._rematchQuestionsRef = rematchList;
  state.roundQuestions = rematchList; state.rematchQueue = [];
  state.roundIndex = 0; state.roundResults = []; state.roundScore = 0; state.roundMistakes = 0; state.roundCombo = 0;
  renderCurrentQuestion();
}

function skipRematchToEnd() {
  state.rematchQueue = []; state.isRematchPhase = false; state._rematchQuestionsRef = null;
  renderEndRoundScreen();
}

function startSkippedQuestionsReplay() {
  if (!Array.isArray(state.skippedQueue) || state.skippedQueue.length === 0) return renderEndRoundScreen();
  if (!state._mainRoundSnapshot) {
    state._mainRoundSnapshot = { score: state.roundScore, total: state.roundQuestions.length, mistakes: state.roundMistakes };
  } else if (state.isSkippedReplayPhase) {
    state._mainRoundSnapshot.score += state.roundScore;
  }
  const replayList = state.skippedQueue.map(item => Object.assign({}, item));
  state.isSkippedReplayPhase = true; state.isRematchPhase = false; state._rematchQuestionsRef = null;
  state.roundQuestions = replayList; state.skippedQueue = []; state.skippedCount = 0;
  state.roundIndex = 0; state.roundResults = []; state.roundScore = 0; state.roundMistakes = 0; state.roundCombo = 0;
  renderCurrentQuestion();
}

function renderCurrentQuestion() {
  clearAllDragonBattleTimers();
  cancelAllSpeechAndTimers();
  hideDragonFullscreenClash();
  if (typeof closeSkipConfirmModal === "function") closeSkipConfirmModal();

  if (state.isRematchPhase && state._rematchQuestionsRef !== state.roundQuestions) {
    state.isRematchPhase = false; state._rematchQuestionsRef = null; state._mainRoundSnapshot = null;
  }
  if (!state.isRematchPhase && !state.isSkippedReplayPhase && state.roundIndex === 0 && state.roundResults.length === 0 && state.roundScore === 0 && state.roundMistakes === 0) {
    state.roundCombo = 0; state.roundBonusStars = 0; state.rematchQueue = []; state.skippedQueue = []; state.skippedCount = 0; state._mainRoundSnapshot = null;
  }

  state.answeredCurrent = false; state.currentQuestionMistakes = 0; state.riddleHintShown = false; state.riddleHintStep = 0;

  if (isAnyBossBattleMode() && (state.dragonBattle.dragonHp <= 0 || state.dragonBattle.teamHp <= 0)) return renderEndRoundScreen();
  if (state.profile === "duel" && state.duelBattle && (state.duelBattle.igorHp <= 0 || state.duelBattle.hubertHp <= 0)) return renderEndRoundScreen();
  if (state.roundIndex >= state.roundQuestions.length) {
    const hasSkipped = Array.isArray(state.skippedQueue) && state.skippedQueue.length > 0;
    if (!hasSkipped && !state.isRematchPhase && !state.isSkippedReplayPhase && !state.isExamMode && !isAnyBossBattleMode() && state.profile !== "duel" && Array.isArray(state.rematchQueue) && state.rematchQueue.length > 0) {
      return renderRematchIntroScreen();
    }
    return renderEndRoundScreen();
  }

  const nextQ = state.roundQuestions[state.roundIndex];

  if ((state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode) && state.duelReadyWaiting) {
    const turnSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
    const activeP = getBattleSlotPlayer(turnSlot);
    const p1 = getBattleSlotPlayer("igor");
    const p2 = getBattleSlotPlayer("hubert");
    const isSlot1 = turnSlot === "igor";
    const mc = document.getElementById("mainContainer");
    if (!mc) return;

    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    const isUpcomingMic = Boolean(nextQ && (nextQ._dragonMicQuestion || nextQ._duelMicQuestion));
    const levelPill = activeP.level === "igor" ? "👦 Poziom 4 l. (4 opcje)" : "🧑 Poziom 6 l. (6 opcji)";
    const micPreviewBadge = isUpcomingMic
      ? `<div class="mb-3 px-3.5 py-1.5 rounded-full bg-rose-600 text-white font-extrabold text-xs animate-pulse shadow">🎤 Uwaga! Nadchodzi pytanie do mikrofonu!</div>`
      : "";

    const modeSubHtml = state.isRobotBossMode
      ? `<p class="text-sm font-bold text-slate-700 mb-4">🤖 Potężny Robot ma jeszcze <strong>${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP</strong> • Drużyna: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>`
      : state.isCoopDragonMode
        ? `<p class="text-sm font-bold text-slate-700 mb-4">🐉 Smok ma jeszcze <strong>${state.dragonBattle.dragonHp} HP</strong> • Drużyna: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>`
        : `<div class="mb-4 w-full space-y-2"><div class="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-extrabold text-xs">Pytanie ${state.roundIndex + 1} z 12</div><div class="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-800"><div class="px-3 py-1.5 rounded-2xl bg-white border-2 border-amber-300 shadow-sm flex items-center gap-1.5"><span>${p1.icon} ${p1.nameUpper}:</span> ${formatHeartsHtml(dvb.igorHp, dvb.maxHp)}</div><div class="px-3 py-1.5 rounded-2xl bg-white border-2 border-sky-300 shadow-sm flex items-center gap-1.5"><span>${p2.icon} ${p2.nameUpper}:</span> ${formatHeartsHtml(dvb.hubertHp, dvb.maxHp)}</div></div></div>`;

    mc.innerHTML = `
      <div class="bg-white rounded-3xl shadow-xl border-4 ${isSlot1 ? 'border-amber-400 bg-amber-50' : 'border-sky-400 bg-sky-50'} p-6 text-center max-w-xl mx-auto flex flex-col items-center">
        ${renderBattleSlotAvatarHtml(turnSlot, 115)}
        <h2 class="text-3xl font-extrabold mt-3 mb-1 text-slate-900">Teraz kolej: ${activeP.nameUpper}!</h2>
        <div class="text-xs font-bold text-slate-500 mb-2">${levelPill}</div>
        ${micPreviewBadge}
        ${modeSubHtml}
        <button onclick="state.duelReadyWaiting=false;renderCurrentQuestion();" class="w-full py-4 rounded-2xl ${isSlot1 ? 'bg-amber-500 hover:bg-amber-600' : 'bg-sky-600 hover:bg-sky-700'} text-white font-extrabold text-xl shadow-lg">▶️ Gotowy do akcji!</button>
      </div>
    `;
    speakSequence([{ lang: "pl", text: `Teraz kolej: ${activeP.genitive}!${isUpcomingMic ? " Uwaga, pytanie do mikrofonu!" : ""}` }]);
    return;
  }

  const q = nextQ;
  if (typeof normalizeCustomIconForWord === "function") normalizeCustomIconForWord(q, false);
  const isBossMic = isAnyBossBattleMode() && Boolean(q._dragonMicQuestion);
  const isDuelMic = state.profile === "duel" && Boolean(q._duelMicQuestion);
  const isInlineMic = Boolean(q._inlineMicQuestion) && !state.isRematchPhase && state.profile !== "duel";

  if (!isBossMic && !isDuelMic && !isInlineMic && typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)) {
    q.audioOnly = true; q._audioOnlyQuestion = true;
  }

  const activeMode = (isBossMic || isDuelMic || isInlineMic) ? "mic_game" : (state.isExamMode && q._examModeType ? q._examModeType : state.currentSubMode);
  const lesson = state.lessons.find(l => l.id === state.currentLessonId) || { id: "mix", type: "vocab", items: state.roundQuestions };

  if (activeMode === "mic_game" && typeof renderMicGame === "function") return renderMicGame(lesson);
  if (q._audioOnlyQuestion || q.audioOnly || activeMode === "audio_only_quiz") return renderAudioOnlyQuiz(lesson);
  if (activeMode === "letters_game") {
    const rawTarget = (q.en || "").trim().toUpperCase();
    if (window._letterTargetWord !== rawTarget) { window._letterTargetWord = ""; window._letterRoundIdx = -1; }
    if (typeof renderLettersGame === "function") return renderLettersGame(lesson);
  }
  if (activeMode === "prep_explain" && typeof startPrepositionExplain === "function") return startPrepositionExplain(lesson);
  if (activeMode === "prep_choose_word" && typeof renderPrepChooseWord === "function") return renderPrepChooseWord(lesson);
  if (activeMode === "prep_choose_pic" && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);
  if (q.prep && q.container && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);
  if (q.colorEn && q.objEn) return renderColorMixGame(lesson);
  if (activeMode === "shop_cart_game") return renderShopCartGame(lesson);
  if (activeMode === "shop_seller_game" && typeof renderShopSellerGame === "function") return renderShopSellerGame(lesson);
  if (activeMode === "doctor_game") return renderDoctorGame(lesson);
  if (activeMode === "riddles_game") return renderRiddlesGame(lesson);
  if (activeMode === "color_mix_game") return renderColorMixGame(lesson);

  renderUniversalVisualQuiz(lesson);
}

// ------------------------------------------------------------------------
// PYTANIA ZE SŁUCHU (PL -> EN ORAZ EN -> PL)
// ------------------------------------------------------------------------
function playAudioOnlyChoice(idx) {
  const q = state.roundQuestions[state.roundIndex];
  const chosen = window._currentChoices && window._currentChoices[idx];
  if (!chosen) return;
  document.querySelectorAll(".audio-speaker-card").forEach(el => el.classList.remove("ring-4", "ring-amber-400", "bg-amber-50"));
  const card = document.getElementById(`aCard_${idx}`);
  if (card) card.classList.add("ring-4", "ring-amber-400", "bg-amber-50");
  const isEnToPl = q && q._audioDirection === "en_to_pl";
  speakSequence([{ lang: isEnToPl ? "pl" : "en", text: isEnToPl ? chosen.pl : chosen.en }]);
}

function renderAudioOnlyQuiz(lesson) {
  const q = state.roundQuestions[state.roundIndex];
  if (!q._audioDirection) q._audioDirection = Math.random() < 0.5 ? "pl_to_en" : "en_to_pl";
  const isEnToPl = q._audioDirection === "en_to_pl";
  const numChoices = !isEffectiveIgorMode() ? 6 : 4;
  const gridColsClass = numChoices === 4 ? "grid-cols-2 max-w-2xl mx-auto" : "grid-cols-2 sm:grid-cols-3";
  const choices = buildSmartChoicesPool(q, lesson, numChoices, it => Boolean(it && it.en && it.pl), true);
  window._currentChoices = choices;

  const promptPl = q.pl.toLowerCase();
  const mc = document.getElementById("mainContainer");
  if (!mc) return;

  const headerSub = isEnToPl
    ? "🎧 Pytanie ze słuchu (EN ➔ PL) • Posłuchaj angielskiego słowa i wskaż polskie tłumaczenie!"
    : "🎧 Pytanie ze słuchu (PL ➔ EN) • Posłuchaj polskiego słowa i wskaż angielską odpowiedź!";
  const topReplayOnclick = isEnToPl
    ? `speakSequence([{lang:'en',text:'${q.en.replace(/'/g,"\\'")}'}])`
    : `speakSequence([{lang:'pl',text:'Jak będzie po angielsku: ${promptPl.replace(/'/g,"\\'")}?'}])`;
  const speakerCountLabel = typeof plCount === "function" ? plCount(numChoices, "głośnik", "głośniki", "głośników") : `${numChoices} głośniki`;

  mc.innerHTML = `
    ${renderTopGameBar(lesson)}
    <div class="bg-white rounded-3xl shadow-xl border-4 border-teal-400 p-4 md:p-6 text-center">
      <div class="text-xs font-extrabold text-teal-800 uppercase mb-1">${headerSub}</div>
      <div class="flex items-center justify-between bg-teal-50 p-3.5 rounded-2xl border-2 border-teal-200 mb-3 drop-shadow-sm">
        <button onclick="${topReplayOnclick}" class="kid-card w-12 h-12 rounded-2xl bg-teal-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
        <div class="flex-1 px-2"><div class="text-xs font-bold text-teal-800">${isEnToPl ? "Co oznacza po polsku:" : "Jak będzie po angielsku:"}</div><div class="text-xl md:text-3xl font-extrabold text-slate-900 tracking-wide">${isEnToPl ? `"${q.en}"?` : `"${q.pl}"?`}</div></div>
        <span class="px-2.5 py-1.5 rounded-xl bg-white text-xs font-bold border border-teal-300 text-teal-900">${speakerCountLabel}</span>
      </div>
      <div id="feedbackBanner" class="min-h-[34px] font-bold text-base mb-2 flex items-center justify-center"></div>
      <div class="grid ${gridColsClass} gap-3.5">
        ${choices.map((it, idx) => `
          <div id="aCard_${idx}" class="audio-speaker-card kid-card rounded-3xl border-4 border-slate-200 bg-slate-50 hover:border-teal-400 p-4 shadow flex flex-col items-center justify-between">
            <button onclick="playAudioOnlyChoice(${idx})" class="w-full py-3 rounded-2xl bg-gradient-to-b from-sky-400 to-blue-600 hover:from-sky-500 hover:to-blue-700 text-white shadow-md flex flex-col items-center justify-center gap-1"><span class="text-5xl md:text-6xl drop-shadow">🔊</span><span class="text-xs font-extrabold uppercase tracking-wider">${isEnToPl ? "Odsłuchaj PL" : "Odsłuchaj EN"} #${idx + 1}</span></button>
            <button id="aLabel_${idx}" onclick="checkAudioOnlyAnswer(${idx})" class="w-full py-2.5 px-2 mt-3 rounded-xl bg-white hover:bg-emerald-50 border-2 border-teal-400 font-extrabold text-teal-950 text-sm shadow-sm uppercase tracking-wide">✅ Wybierz</button>
          </div>
        `).join("")}
      </div>
    </div>
  `;

  lockQuestionInputBriefly(650);
  if (isEnToPl) speakSequence([{ lang: "pl", text: "Posłuchaj po angielsku i wskaż polskie tłumaczenie:" }, { lang: "en", text: q.en }]);
  else speakSequence([{ lang: "pl", text: `Jak będzie po angielsku: ${promptPl}? Odsłuchaj głośniki i wybierz!` }]);
}

function checkAudioOnlyAnswer(idx) {
  if (state.answeredCurrent || isQuestionInputLocked()) return;
  const q = state.roundQuestions[state.roundIndex];
  const isEnToPl = q && q._audioDirection === "en_to_pl";
  const chosen = window._currentChoices[idx];
  const card = document.getElementById(`aCard_${idx}`), lbl = document.getElementById(`aLabel_${idx}`), fb = document.getElementById("feedbackBanner");

  if (chosen.en === q.en) {
    state.answeredCurrent = true;
    if (card) card.classList.add("pop-correct");
    if (lbl) lbl.textContent = `✅ ${chosen.en} (${chosen.pl})`;

    if (isAnyBossBattleMode()) {
      state.dragonBattle.dragonHp = Math.max(0, state.dragonBattle.dragonHp - 1);
      if (state.isRobotBossMode) {
        state.dragonBattle.statusText = `⚡💥 ZWARCIE! Zadano 1 obrażenie Potężnemu Robotowi! (Robot ma ${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP)`;
        if (fb) fb.innerHTML = `<span class="text-emerald-600 font-extrabold">⚡💥 Brawo! „${q.en}” = „${q.pl}”! Atakujemy Robota!</span>`;
        awardCorrectAnswer();
        playDragonAttackSequence("hit", "Super! Atakujemy Potężnego Robota!");
      } else {
        state.dragonBattle.statusText = `🛡️⚔️ TARCZA I CIOS! Zadano Smokowi 1 obrażenie! (Smok ma ${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP)`;
        if (fb) fb.innerHTML = `<span class="text-emerald-600 font-extrabold">🛡️⚔️ Brawo! „${q.en}” = „${q.pl}”! Atakujemy Smoka!</span>`;
        awardCorrectAnswer();
        playDragonAttackSequence("hit", state.isSoloDragonMode ? "Super! Atakujesz teraz smoka!" : "Super! Zaatakujemy teraz smoka!");
      }
    } else if (state.profile === "duel") {
      if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
      const atkSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
      const defSlot = atkSlot === "igor" ? "hubert" : "igor";
      const atkP = getBattleSlotPlayer(atkSlot), defP = getBattleSlotPlayer(defSlot);
      state.duelBattle[`${defSlot}Hp`] = Math.max(0, state.duelBattle[`${defSlot}Hp`] - 1);
      state.duelBattle.statusText = `⚔️ TRAFIENIE! ${atkP.nameUpper} zadaje cios i odbiera 1 ❤️ (${defP.name})!`;
      if (fb) fb.innerHTML = `<span class="text-emerald-600 font-extrabold">⚔️ Brawo ${atkP.name}! „${q.en}” = „${q.pl}”!</span>`;
      awardCorrectAnswer();
      playBattleAttackSequence("hit", `Super ${atkP.name}! Zaatakujesz teraz ${defP.genitive}!`, "duel");
    } else {
      playEffect("success");
      const comboInfo = awardCorrectAnswer();
      if (fb) fb.innerHTML = `<span class="text-emerald-600 drop-shadow-sm">🌟 Brawo! „${q.en}” znaczy „${q.pl}”!${comboInfo && comboInfo.bonusText ? " " + comboInfo.bonusText : ""}</span>`;
      const speechSegs = [{ lang: "en", text: q.en }, { lang: "pl", text: `Brawo! ${q.en} to po polsku ${q.pl}!` }];
      if (comboInfo && comboInfo.bonusSpeech) speechSegs.push({ lang: "pl", text: comboInfo.bonusSpeech });
      speakSequence(speechSegs, () => advanceNextQuestion());
    }
  } else {
    state.roundMistakes++; state.currentQuestionMistakes++;
    resetRoundCombo(); recordMistakeForRematch(q);
    if (card) card.classList.add("shake-wrong");
    recordHardWordForActivePlayer(q);
    if (lbl) lbl.textContent = isEnToPl ? `❌ ${chosen.en}` : `❌ ${chosen.pl}`;

    if (isAnyBossBattleMode()) {
      state.answeredCurrent = true;
      highlightCorrectCardAfterError("aCard_", "aLabel_", q, true);
      recordBattleMistake(q);
      state.dragonBattle.teamHp = Math.max(0, state.dragonBattle.teamHp - 1);
      state.dragonBattle.statusText = `${state.isRobotBossMode ? '🔴⚡ LASER ROBOTA!' : '🔥💥 ZIONIĘCIE OGNIEM!'} Zaznaczono: ${chosen.pl}. Poprawnie: ${q.en} (${q.pl}). Zostało: ${state.dragonBattle.teamHp} ❤️`;
      if (fb) fb.innerHTML = `<span class="text-rose-600 font-extrabold">${state.isRobotBossMode ? '🔴⚡' : '🔥💥'} Zaznaczono: „${chosen.pl}”. Poprawnie: „${q.en}” (${q.pl})!</span>`;
      const bossAttackTail = state.isRobotBossMode ? "Niestety, Robot strzela laserem!" : (state.isSoloDragonMode ? "Niestety, smok atakuje!" : "Niestety, smok atakuje nas!");
      const errSpeech = isEnToPl
        ? [{ lang: "pl", text: `Ojej! Zaznaczono ${chosen.pl}, a słowo` }, { lang: "en", text: q.en }, { lang: "pl", text: `oznacza ${q.pl}! ${bossAttackTail}` }]
        : [{ lang: "pl", text: `Ojej! Zaznaczono ${chosen.pl}, a po angielsku ${q.pl} to:` }, { lang: "en", text: q.en }, { lang: "pl", text: bossAttackTail }];
      playDragonAttackSequence("fire", errSpeech);
    } else if (state.profile === "duel") {
      if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
      state.answeredCurrent = true;
      highlightCorrectCardAfterError("aCard_", "aLabel_", q, true);
      recordBattleMistake(q);
      const atkSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
      const defSlot = atkSlot === "igor" ? "hubert" : "igor";
      const atkP = getBattleSlotPlayer(atkSlot), defP = getBattleSlotPlayer(defSlot);
      state.duelBattle[`${atkSlot}Hp`] = Math.max(0, state.duelBattle[`${atkSlot}Hp`] - 1);
      state.duelBattle.statusText = `⚡ KONTRATAK! ${atkP.nameUpper} traci 1 ❤️! Poprawnie: „${q.en}” (${q.pl})`;
      if (fb) fb.innerHTML = `<span class="text-rose-600 font-extrabold">⚡ Pudło! ${atkP.name} obrywa! Poprawnie: „${q.en}” (${q.pl})!</span>`;
      playBattleAttackSequence("fire", [{ lang: "pl", text: `Ojej ${atkP.name}! Zaznaczono ${chosen.pl}, a szukaliśmy:` }, { lang: "en", text: q.en }, { lang: "pl", text: `czyli ${q.pl}! ${defP.name} kontratakuje!` }], "duel");
    } else {
      playEffect("wrong");
      if (isEnToPl) {
        if (fb) fb.innerHTML = `<span class="text-rose-600">❌ Ten głośnik mówił „${chosen.pl}” (${chosen.en}). Posłuchaj pozostałych!</span>`;
        speakSequence([{ lang: "pl", text: `Oj nie! To znaczy ${chosen.en}. Posłuchaj pozostałych głośników i znajdź tłumaczenie słowa:` }, { lang: "en", text: q.en }]);
      } else {
        if (fb) fb.innerHTML = `<span class="text-rose-600">❌ Ten głośnik mówił „${chosen.pl}”. Posłuchaj pozostałych i znajdź „${q.pl}”!</span>`;
        speakSequence([{ lang: "pl", text: `Oj nie! To znaczy ${chosen.pl}. Posłuchaj pozostałych głośników i znajdź, jak będzie po angielsku: ${q.pl.toLowerCase()}!` }]);
      }
    }
  }
}

function renderColorMixGame(lesson) {
  const q = state.roundQuestions[state.roundIndex];
  const choices = buildColorMixChoicesForQuestion(q);
  window._currentChoices = choices;
  const gridColsClass = choices.length === 4 ? "grid-cols-2 max-w-2xl mx-auto" : "grid-cols-2 sm:grid-cols-3";
  const mc = document.getElementById("mainContainer");
  if (!mc) return;

  mc.innerHTML = `
    ${renderTopGameBar(lesson)}
    <div class="bg-white rounded-3xl shadow-xl border-4 border-indigo-400 p-4 md:p-6 text-center">
      <div class="text-xs font-extrabold text-indigo-700 uppercase mb-1">🎨 Kolorowe Przedmioty (Zwróć uwagę na kolor ORAZ na przedmiot!)</div>
      <div class="flex items-center justify-between bg-indigo-50 p-3 rounded-2xl border-2 border-indigo-200 mb-3 drop-shadow-sm">
        <button onclick="speakSequence([{lang:'en',text:'${q.en.replace(/'/g,"\\'")}'}])" class="kid-card w-12 h-12 rounded-2xl bg-indigo-600 text-white text-2xl shadow flex items-center justify-center">🔊</button>
        <div class="text-xl md:text-3xl font-extrabold text-slate-900 flex-1 px-2 tracking-wide">"${q.en}"</div>
        <span class="px-2.5 py-1.5 rounded-xl bg-white text-xs font-bold border border-indigo-300 text-indigo-900">${choices.length === 4 ? '2 kolory × 2 przedmioty' : '3 kolory × 2 przedmioty'}</span>
      </div>
      <div id="feedbackBanner" class="min-h-[34px] font-bold text-base mb-2 flex items-center justify-center"></div>
      <div class="grid ${gridColsClass} gap-3.5">
        ${choices.map((it, idx) => `
          <div id="vCard_${idx}" onclick="checkUniversalAnswer(${idx}, false)" class="kid-card cursor-pointer rounded-3xl border-4 border-slate-200 bg-slate-50 hover:border-indigo-400 p-4 shadow flex flex-col items-center justify-between">
            <div class="w-24 h-24 md:w-28 md:h-28 rounded-full flex items-center justify-center relative my-1 shadow-inner float-anim" style="background-color: ${it.colorBg}; border: 5px solid ${it.colorBorder};"><span class="text-5xl md:text-6xl drop-shadow">${it.objIcon}</span><span class="absolute -top-2 -right-2 text-2xl drop-shadow">${it.colorDot}</span></div>
            <div id="vLabel_${idx}" class="w-full py-2 px-2 mt-2 rounded-xl bg-white border font-bold text-slate-700 text-sm shadow-sm uppercase tracking-wide">Wybierz</div>
          </div>
        `).join("")}
      </div>
    </div>
  `;
  lockQuestionInputBriefly(650);
  speakSequence([{ lang: "pl", text: "Wskaż:" }, { lang: "en", text: q.en }]);
}

// ------------------------------------------------------------------------
// GABINET MAŁEGO LEKARZA
// ------------------------------------------------------------------------
const DEFAULT_DOCTOR_CALIB = {
  Head:  { label: "👦 Głowa / Włosy (Head)",   en: "Head",  pl: "Głowa",  paired: false, top: 7.0,  left: 50.0, w: 30.0, h: 9.0,  z: 30 },
  Eyes:  { label: "👀 Oczy (Eyes)",            en: "Eyes",  pl: "Oczy",   paired: false, top: 18.5, left: 50.0, w: 22.0, h: 4.5,  z: 30 },
  Ears:  { label: "👂 Uszy - Oba (Ears)",      en: "Ears",  pl: "Uszy",   paired: true,  top: 19.5, dx: 14.5,   w: 6.5,  h: 6.0,  z: 35 },
  Nose:  { label: "👃 Nos (Nose)",             en: "Nose",  pl: "Nos",    paired: false, top: 22.5, left: 50.0, w: 7.5,  h: 3.5,  z: 40 },
  Mouth: { label: "👄 Usta (Mouth)",           en: "Mouth", pl: "Usta",   paired: false, top: 26.5, left: 50.0, w: 12.0, h: 3.8,  z: 35 },
  Neck:  { label: "🧣 Szyja (Neck)",           en: "Neck",  pl: "Szyja",  paired: false, top: 31.0, left: 50.0, w: 12.0, h: 4.0,  z: 35 },
  Tummy: { label: "👕 Brzuch / Tułów (Tummy)", en: "Tummy", pl: "Brzuch", paired: false, top: 40.0, left: 50.0, w: 18.0, h: 15.0, z: 30 },
  Arm:   { label: "💪 Ręce - Obie (Arm)",      en: "Arm",   pl: "Ręka",   paired: true,  top: 36.0, dx: 14.5,   w: 8.5,  h: 18.0, z: 30 },
  Hand:  { label: "✋ Dłonie - Obie (Hand)",   en: "Hand",  pl: "Dłoń",   paired: true,  top: 55.0, dx: 16.5,   w: 9.5,  h: 8.0,  z: 35 },
  Leg:   { label: "🦵 Nogi - Obie (Leg)",      en: "Leg",   pl: "Noga",   paired: true,  top: 68.0, dx: 6.2,    w: 10.0, h: 17.5, z: 30 },
  Knee:  { label: "🦵 Kolana - Oba (Knee)",    en: "Knee",  pl: "Kolano", paired: true,  top: 72.5, dx: 6.2,    w: 10.5, h: 6.5,  z: 40 },
  Foot:  { label: "🦶 Stopy - Obie (Foot)",    en: "Foot",  pl: "Stopa",  paired: true,  top: 86.0, dx: 7.5,    w: 12.5, h: 7.0,  z: 35 }
};
window._docCalibOpen = false;
window._docCalibKey = "Head";

function mergeDocCalibWithDefaults(raw) {
  const merged = {};
  Object.keys(DEFAULT_DOCTOR_CALIB).forEach(k => { merged[k] = { ...DEFAULT_DOCTOR_CALIB[k], ...((raw && raw[k]) || {}) }; });
  return merged;
}
function getDoctorCalibration() {
  const fromCloud = (state.stats.tata?.equipped?.doctorCalib) || (state.stats.igor?.equipped?.doctorCalib) || (state.stats.hubert?.equipped?.doctorCalib);
  if (fromCloud) return mergeDocCalibWithDefaults(fromCloud);
  try { const saved = localStorage.getItem("akademia_doc_calib_v1"); if (saved) return mergeDocCalibWithDefaults(JSON.parse(saved)); } catch (e) {}
  return mergeDocCalibWithDefaults(null);
}
function saveDoctorCalibration(cal) {
  const merged = mergeDocCalibWithDefaults(cal);
  ["igor", "hubert", "tata"].forEach(k => { if (state.stats[k]) { if (!state.stats[k].equipped) state.stats[k].equipped = {}; state.stats[k].equipped.doctorCalib = merged; } });
  try { localStorage.setItem("akademia_doc_calib_v1", JSON.stringify(merged)); } catch (e) {}
  saveCloudData();
}
function getDoctorZonesForActivePlayer() {
  const isAdvanced = !isEffectiveIgorMode(), cal = getDoctorCalibration();
  const keys = isAdvanced ? ["Head","Eyes","Ears","Nose","Mouth","Neck","Tummy","Arm","Hand","Leg","Knee","Foot"] : ["Head","Eyes","Ears","Nose","Mouth","Arm","Leg","Foot"];
  const zones = [];
  keys.forEach(k => {
    const c = cal[k]; if (!c) return;
    if (c.paired) {
      zones.push({ id: `${k}_L`, groupKey: k, en: c.en, pl: c.pl, top: c.top, left: +(50 - c.dx).toFixed(1), w: c.w, h: c.h, z: c.z });
      zones.push({ id: `${k}_R`, groupKey: k, en: c.en, pl: c.pl, top: c.top, left: +(50 + c.dx).toFixed(1), w: c.w, h: c.h, z: c.z });
    } else zones.push({ id: k, groupKey: k, en: c.en, pl: c.pl, top: c.top, left: c.left, w: c.w, h: c.h, z: c.z });
  });
  return zones;
}
function renderDoctorZonesInnerHtml() {
  const activeZones = getDoctorZonesForActivePlayer(), activeKey = window._docCalibKey || "Head", allowCalib = state.profile === "tata" && window._docCalibOpen;
  return activeZones.map(z => {
    const isCalibSelected = allowCalib && z.groupKey === activeKey;
    const borderCls = isCalibSelected ? "border-sky-600 bg-sky-300/50 ring-2 ring-sky-500" : (z.en === "Knee" ? "border-amber-500/85 hover:bg-rose-300/40" : "border-rose-500/75 hover:bg-rose-300/40");
    return `<div id="docZone_${z.id}" data-en="${z.en}" data-pl="${z.pl}" onclick="applyBandAidToZone('${z.id}')" ondragover="event.preventDefault(); this.classList.add('ring-2','ring-rose-500','bg-rose-300/50');" ondragleave="this.classList.remove('ring-2','ring-rose-500','bg-rose-300/50');" ondrop="event.preventDefault(); this.classList.remove('ring-2','ring-rose-500','bg-rose-300/50'); applyBandAidToZone('${z.id}');" class="doc-drop-zone absolute -translate-x-1/2 cursor-pointer rounded-lg border-2 border-dashed ${borderCls} transition-colors flex items-center justify-center" style="top:${z.top}%; left:${z.left}%; width:${z.w}%; height:${z.h}%; z-index:${isCalibSelected ? 45 : (z.z || 30)};" title="${z.pl}">${isCalibSelected ? `<span class="text-[9px] font-extrabold bg-sky-700 text-white px-1 rounded shadow pointer-events-none">${z.pl}</span>` : ""}</div>`;
  }).join("");
}
function renderDoctorCalibSlidersHtml() {
  if (state.profile !== "tata" || !window._docCalibOpen) return "";
  const cal = getDoctorCalibration(), activeKey = window._docCalibKey || "Head", cfg = cal[activeKey] || cal.Head;
  return `<div class="w-full max-w-md mx-auto mt-3 p-3 bg-indigo-50/90 rounded-2xl border-2 border-indigo-300 text-left text-xs space-y-2 shadow-sm"><div class="font-extrabold text-indigo-950">🔧 Wybierz część ciała do dopasowania (tylko Tata):</div><select onchange="window._docCalibKey=this.value; refreshDoctorZonesAndSliders();" class="w-full p-1.5 rounded-xl border border-indigo-300 font-bold text-xs bg-white">${Object.keys(cal).map(k => `<option value="${k}" ${k === activeKey ? "selected" : ""}>${cal[k].label}</option>`).join("")}</select><div><div class="flex justify-between font-bold"><span>⬆️⬇️ top:</span><span id="lblDocTop">${cfg.top}%</span></div><input type="range" min="0" max="94" step="0.5" value="${cfg.top}" oninput="changeDocCalibVal('${activeKey}','top',this.value)" class="w-full accent-indigo-600" /></div>${cfg.paired ? `<div><div class="flex justify-between font-bold"><span>↔️ dx:</span><span id="lblDocPos">${cfg.dx}%</span></div><input type="range" min="2" max="35" step="0.5" value="${cfg.dx}" oninput="changeDocCalibVal('${activeKey}','dx',this.value)" class="w-full accent-indigo-600" /></div>` : `<div><div class="flex justify-between font-bold"><span>⬅️➡️ left:</span><span id="lblDocPos">${cfg.left}%</span></div><input type="range" min="20" max="80" step="0.5" value="${cfg.left}" oninput="changeDocCalibVal('${activeKey}','left',this.value)" class="w-full accent-indigo-600" /></div>`}<div><div class="flex justify-between font-bold"><span>↔️ w:</span><span id="lblDocW">${cfg.w}%</span></div><input type="range" min="3" max="45" step="0.5" value="${cfg.w}" oninput="changeDocCalibVal('${activeKey}','w',this.value)" class="w-full accent-indigo-600" /></div><div><div class="flex justify-between font-bold"><span>↕️ h:</span><span id="lblDocH">${cfg.h}%</span></div><input type="range" min="2" max="35" step="0.5" value="${cfg.h}" oninput="changeDocCalibVal('${activeKey}','h',this.value)" class="w-full accent-indigo-600" /></div><div class="pt-1 flex justify-between items-center"><button onclick="resetDocCalibDefaults()" class="px-2.5 py-1 bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold rounded-lg text-[10px]">Resetuj domyślne</button><span class="text-[10px] text-emerald-700 font-extrabold">✓ Zapisano w chmurze</span></div></div>`;
}
function toggleDocCalibPanel() { if (state.profile !== "tata") return; window._docCalibOpen = !window._docCalibOpen; refreshDoctorZonesAndSliders(); }
function refreshDoctorZonesAndSliders() {
  const zCont = document.getElementById("doctorZonesLayer"); if (zCont) zCont.innerHTML = renderDoctorZonesInnerHtml();
  const sCont = document.getElementById("doctorCalibSlidersBox"); if (sCont) sCont.innerHTML = renderDoctorCalibSlidersHtml();
}
function changeDocCalibVal(partKey, prop, val) {
  if (state.profile !== "tata") return;
  const cal = getDoctorCalibration(); if (!cal[partKey]) return;
  cal[partKey][prop] = parseFloat(val); saveDoctorCalibration(cal);
  const zCont = document.getElementById("doctorZonesLayer"); if (zCont) zCont.innerHTML = renderDoctorZonesInnerHtml();
  const mapIds = { top: "lblDocTop", dx: "lblDocPos", left: "lblDocPos", w: "lblDocW", h: "lblDocH" };
  const el = document.getElementById(mapIds[prop]); if (el) el.textContent = val + "%";
}
function resetDocCalibDefaults() {
  if (state.profile !== "tata" || !confirm("Przywrócić domyślne pozycje ramek?")) return;
  localStorage.removeItem("akademia_doc_calib_v1"); saveDoctorCalibration(DEFAULT_DOCTOR_CALIB); refreshDoctorZonesAndSliders();
}

function renderDoctorGame(lesson) {
  const q = state.roundQuestions[state.roundIndex];
  const phrase = q.hurtPhrase || `Ouch! My ${q.en.toLowerCase()} hurts!`;
  const isAdvanced = !isEffectiveIgorMode(), isTata = state.profile === "tata";
  const mc = document.getElementById("mainContainer"); if (!mc) return;
  mc.innerHTML = `${renderTopGameBar(lesson)}<div class="bg-white rounded-3xl shadow-xl border-4 border-rose-400 p-4 md:p-6 text-center max-w-4xl mx-auto w-full"><div class="flex flex-wrap items-center justify-between gap-2 mb-1"><span class="text-xs font-extrabold text-rose-700 uppercase">🩺 Gabinet Małego Lekarza</span><span class="px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-900 font-bold text-xs border border-rose-300">${isAdvanced ? '🧑 Tryb Huberta: 12 części ciała' : '👦 Tryb Igora: 8 części ciała'}</span></div><div class="flex items-center justify-between bg-rose-50 p-3 rounded-2xl border-2 border-rose-200 mb-2"><button onclick="speakSequence([{lang:'en',text:'${phrase.replace(/'/g,"\\'")}'}])" class="kid-card w-12 h-12 rounded-2xl bg-rose-500 text-white text-2xl shadow flex items-center justify-center">🔊</button><div class="flex-1 px-2"><div class="text-lg md:text-2xl font-extrabold text-rose-950">Pacjent mówi: "${phrase}"</div><div class="text-xs font-bold text-slate-600">Przeciągnij plasterek 🩹 na właściwą część ciała (lub kliknij w nią palcem)!</div></div></div><div id="feedbackBanner" class="min-h-[32px] font-bold text-sm md:text-base mb-2 flex items-center justify-center"></div><div class="flex flex-col md:flex-row items-center justify-center gap-6 my-1"><div id="doctorPatientBox" class="relative select-none bg-gradient-to-b from-sky-50 to-rose-50 rounded-3xl border-4 border-rose-300 shadow-inner overflow-hidden shrink-0" style="width: 280px; height: 340px; min-width: 280px; min-height: 340px;"><img src="grafiki/boy_base.png" class="absolute inset-0 w-full h-full object-fill pointer-events-none z-10" /><div id="doctorZonesLayer" class="absolute inset-0 w-full h-full z-20">${renderDoctorZonesInnerHtml()}</div></div><div class="flex flex-col items-center justify-center"><div class="flex flex-col items-center justify-center p-5 rounded-3xl bg-rose-50 border-3 border-rose-300 shadow-md w-52"><div class="text-xs font-extrabold text-rose-900 uppercase mb-2">🧰 Apteczka Lekarza</div><div id="draggableBandAid" draggable="true" ondragstart="if(event.dataTransfer) event.dataTransfer.setData('text/plain','bandaid');" ontouchstart="startBandAidTouch(event)" ontouchmove="moveBandAidTouch(event)" ontouchend="endBandAidTouch(event)" class="cursor-grab active:cursor-grabbing w-28 h-28 rounded-3xl bg-white border-4 border-rose-400 shadow-lg flex flex-col items-center justify-center hover:scale-110 transition-transform select-none" style="touch-action: none;"><span class="text-6xl">🩹</span><span class="text-[11px] font-extrabold text-rose-800 mt-1">Chwyć plaster!</span></div><p class="text-[11px] font-bold text-slate-600 mt-3 leading-snug">Przeciągnij plasterek na bolącą część ciała lub dotknij jej!</p></div>${isTata ? `<button onclick="toggleDocCalibPanel()" class="mt-3 px-3 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-bold text-xs border border-indigo-300">🔧 Dopasuj ramki (Suwaki Taty)</button>` : ""}</div></div><div id="doctorCalibSlidersBox">${renderDoctorCalibSlidersHtml()}</div></div>`;
  lockQuestionInputBriefly(650);
  speakSequence([{ lang: "pl", text: "Przyklej plasterek! Pacjent mówi:" }, { lang: "en", text: phrase }]);
}
function startBandAidTouch(e) {
  if (state.answeredCurrent) return;
  const touch = e.touches[0];
  let ghost = document.getElementById("bandAidTouchGhost");
  if (!ghost) { ghost = document.createElement("div"); ghost.id = "bandAidTouchGhost"; ghost.className = "fixed pointer-events-none z-50 text-5xl drop-shadow-2xl -translate-x-1/2 -translate-y-1/2"; ghost.textContent = "🩹"; document.body.appendChild(ghost); }
  ghost.style.left = touch.clientX + "px"; ghost.style.top = touch.clientY + "px"; ghost.classList.remove("hidden");
}
function moveBandAidTouch(e) {
  const ghost = document.getElementById("bandAidTouchGhost");
  if (!ghost || ghost.classList.contains("hidden")) return;
  e.preventDefault(); const touch = e.touches[0];
  ghost.style.left = touch.clientX + "px"; ghost.style.top = touch.clientY + "px";
}
function endBandAidTouch(e) {
  const ghost = document.getElementById("bandAidTouchGhost"); if (ghost) ghost.classList.add("hidden");
  if (state.answeredCurrent || !e.changedTouches || !e.changedTouches.length) return;
  const touch = e.changedTouches[0], el = document.elementFromPoint(touch.clientX, touch.clientY);
  const zoneEl = el && el.closest(".doc-drop-zone");
  if (zoneEl && zoneEl.id) applyBandAidToZone(zoneEl.id.replace("docZone_", ""));
}
function applyBandAidToZone(zoneId) {
  if (state.answeredCurrent || isQuestionInputLocked()) return;
  const q = state.roundQuestions[state.roundIndex], zone = getDoctorZonesForActivePlayer().find(z => z.id === zoneId);
  if (!zone) return;
  const zoneEl = document.getElementById(`docZone_${zoneId}`), patientBox = document.getElementById("doctorPatientBox"), fb = document.getElementById("feedbackBanner");
  const isMatch = zone.en.toLowerCase() === q.en.toLowerCase() || (q.en.toLowerCase() === "leg" && zone.en.toLowerCase() === "knee");
  if (isMatch) {
    state.answeredCurrent = true; playEffect("success");
    if (zoneEl) { zoneEl.className = "absolute -translate-x-1/2 flex items-center justify-center z-50 pop-correct"; zoneEl.innerHTML = `<span class="text-3xl drop-shadow-lg">🩹</span>`; }
    const dragBtn = document.getElementById("draggableBandAid");
    if (dragBtn) dragBtn.innerHTML = `<span class="text-4xl">✅</span><span class="text-[10px] font-extrabold text-emerald-700">Przyklejony!</span>`;
    const comboInfo = awardCorrectAnswer();
    if (fb) fb.innerHTML = `<span class="text-emerald-600 font-extrabold">🩹🌟 Brawo! Plasterek na: ${q.pl} (${q.en})!${comboInfo && comboInfo.bonusText ? " " + comboInfo.bonusText : ""}</span>`;
    const speechSegs = [{ lang: "en", text: q.en }, { lang: "pl", text: `Super! Plasterek przyklejony! To jest ${q.pl}!` }];
    if (comboInfo && comboInfo.bonusSpeech) speechSegs.push({ lang: "pl", text: comboInfo.bonusSpeech });
    speakSequence(speechSegs, () => advanceNextQuestion());
  } else {
    state.roundMistakes++; state.currentQuestionMistakes++; resetRoundCombo(); recordMistakeForRematch(q); playEffect("wrong");
    if (patientBox) { patientBox.classList.add("shake-wrong"); setTimeout(() => patientBox.classList.remove("shake-wrong"), 550); }
    recordHardWordForActivePlayer(q);
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ To jest ${zone.pl} (${zone.en})! Spróbuj w dobre miejsce!</span>`;
    speakSequence([{ lang: "pl", text: `Oj nie! To jest ${zone.pl}. Pacjent prosi o plaster na:` }, { lang: "en", text: q.en }]);
  }
}

// ------------------------------------------------------------------------
// ZAGADKI, KOSZYK, QUIZ OBRAZKOWY, PUNKTY COMBO I EKRANY KOŃCOWE (GOŚĆ = TYLKO ⭐)
// ------------------------------------------------------------------------
function handleRiddleHintClick() {
  const q = state.roundQuestions[state.roundIndex]; if (!q) return;
  const firstLetter = (q.en || "?")[0].toUpperCase();
  const hintBox = document.getElementById("riddleHintBox"), hintBtn = document.getElementById("riddleHintBtn");
  if (!state.riddleHintStep || state.riddleHintStep === 0) {
    state.riddleHintStep = 1;
    if (hintBox) { hintBox.classList.remove("hidden"); hintBox.innerHTML = `💡 Podpowiedź 1: Słowo zaczyna się na literę <strong>"${firstLetter}"</strong>!`; }
    if (hintBtn) hintBtn.innerHTML = `💡 Druga podpowiedź (po polsku)`;
    speakSequence([{ lang: "pl", text: `Podpowiedź! Szukane słowo zaczyna się na literę: ${firstLetter}!` }]);
  } else {
    state.riddleHintStep = 2;
    if (hintBox) { hintBox.classList.remove("hidden"); hintBox.innerHTML = `💡 Litera: <strong>"${firstLetter}"</strong> &nbsp;•&nbsp; Po polsku: <strong>"${q.cluePl || ''}"</strong>`; }
    speakSequence([{ lang: "pl", text: `Druga podpowiedź po polsku: ${q.cluePl || ''}` }]);
  }
}

function renderRiddlesGame(lesson) {
  const q = state.roundQuestions[state.roundIndex], pool = typeof RIDDLES_POOL !== "undefined" ? RIDDLES_POOL : lesson.items;
  const numChoices = !isEffectiveIgorMode() ? 6 : 4;
  const gridColsClass = numChoices === 4 ? "grid-cols-2 max-w-2xl mx-auto" : "grid-cols-2 sm:grid-cols-3";
  const choices = shuffleArray([q, ...shuffleArray(pool.filter(it => it.en !== q.en)).slice(0, numChoices - 1)]);
  window._currentChoices = choices; state.riddleHintStep = 0;
  const mc = document.getElementById("mainContainer"); if (!mc) return;
  mc.innerHTML = `${renderTopGameBar(lesson)}<div class="bg-white rounded-3xl shadow-xl border-4 border-amber-400 p-4 md:p-6 text-center"><div class="text-xs font-extrabold text-amber-800 uppercase mb-1">🕵️‍♂️ Zagadka Detektywa Sówki (Listen in English!)</div><div class="bg-amber-50 p-4 rounded-2xl border-2 border-amber-300 mb-3"><div class="text-xl md:text-2xl font-extrabold text-slate-900 mb-2">🦉 "${q.clueEn}"</div><div class="mt-2 flex flex-wrap justify-center gap-2"><button onclick="speakSequence([{lang:'en',text:'${q.clueEn.replace(/'/g,"\\'")}'}])" class="kid-card px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs shadow">🔊 Posłuchaj po angielsku</button><button id="riddleHintBtn" onclick="handleRiddleHintClick()" class="kid-card px-4 py-1.5 rounded-xl bg-white border-2 border-amber-400 text-amber-900 font-bold text-xs">💡 Podpowiedź</button></div><div id="riddleHintBox" class="hidden mt-2.5 text-xs font-extrabold text-emerald-800 bg-emerald-100 py-1.5 px-3 rounded-xl inline-block border border-emerald-300"></div></div><div id="feedbackBanner" class="min-h-[34px] font-bold text-base mb-2 flex items-center justify-center"></div><div class="grid ${gridColsClass} gap-3.5">${choices.map((it, idx) => `<div id="vCard_${idx}" onclick="checkUniversalAnswer(${idx}, false)" class="kid-card cursor-pointer rounded-3xl border-4 border-slate-200 bg-slate-50 hover:border-amber-400 p-4 shadow flex flex-col items-center justify-between"><div class="text-6xl md:text-7xl my-2 float-anim">${it.icon || '🐾'}</div><div id="vLabel_${idx}" class="w-full py-2 px-2 rounded-xl bg-white border font-bold text-slate-700 text-sm shadow-sm uppercase">To ja!</div></div>`).join("")}</div></div>`;
  lockQuestionInputBriefly(650);
  speakSequence([{ lang: "en", text: q.clueEn }]);
}

function renderShopCartGame(lesson) {
  const q = state.roundQuestions[state.roundIndex];
  const products = getVisibleLessonItems(lesson.items, true, lesson.id).filter(i => i.isProduct);
  const numChoices = Math.min(!isEffectiveIgorMode() ? 6 : 4, Math.max(1, products.length));
  const gridColsClass = numChoices === 4 ? "grid-cols-2 max-w-2xl mx-auto" : "grid-cols-2 sm:grid-cols-3";
  const choices = shuffleArray([q, ...shuffleArray(products.filter(it => it.en !== q.en)).slice(0, numChoices - 1)]);
  window._currentChoices = choices;
  const cartIcons = (state.shopCart && state.shopCart.length > 0) ? state.shopCart.map(ic => `<span class="text-2xl pop-correct">${ic}</span>`).join(" ") : `<span class="text-xs text-amber-700">Koszyk jest jeszcze pusty...</span>`;
  const mc = document.getElementById("mainContainer"); if (!mc) return;
  mc.innerHTML = `${renderTopGameBar(lesson)}<div class="bg-white rounded-3xl shadow-xl border-4 border-amber-400 p-4 md:p-6 text-center"><div class="flex flex-wrap items-center justify-between bg-amber-50 p-3 rounded-2xl border-2 border-amber-200 mb-3 gap-2"><div class="flex items-center gap-2 font-extrabold text-amber-950 text-sm"><span class="text-2xl">🛒</span> Twój koszyk (${(state.shopCart || []).length}):</div><div class="flex flex-wrap items-center gap-1.5 bg-white px-3 py-1 rounded-xl border border-amber-300 min-h-[36px]">${cartIcons}</div></div><div class="flex items-center justify-between bg-sky-50 p-3 rounded-2xl border border-sky-200 mb-3"><button onclick="speakSequence([{lang:'en',text:'Please give me ${q.en.replace(/'/g,"\\'")}'}])" class="kid-card w-12 h-12 rounded-2xl bg-amber-500 text-white text-2xl shadow flex items-center justify-center">🔊</button><div class="text-lg md:text-2xl font-extrabold text-slate-900 flex-1 px-2">Włóż do koszyka: <span class="text-amber-700">"${q.en}"</span></div></div><div id="feedbackBanner" class="min-h-[34px] font-bold text-base mb-2 flex items-center justify-center"></div><div class="grid ${gridColsClass} gap-3.5">${choices.map((it, idx) => `<div id="vCard_${idx}" onclick="checkUniversalAnswer(${idx}, true)" class="kid-card cursor-pointer rounded-3xl border-4 border-amber-200 bg-amber-50/40 hover:border-amber-500 p-4 shadow flex flex-col items-center justify-between"><div class="text-6xl md:text-7xl my-2 float-anim drop-shadow-sm">${it.icon || '🥐'}</div><div id="vLabel_${idx}" class="w-full py-2 px-2 rounded-xl bg-white border border-amber-300 font-bold text-amber-950 text-sm shadow-sm uppercase">🛒 Do koszyka</div></div>`).join("")}</div></div>`;
  lockQuestionInputBriefly(650);
  speakSequence([{ lang: "pl", text: "Włóż do koszyka:" }, { lang: "en", text: q.en }]);
}

function renderUniversalVisualQuiz(lesson) {
  const q = state.roundQuestions[state.roundIndex];
  if (typeof normalizeCustomIconForWord === "function") normalizeCustomIconForWord(q, false);
  if (q && (q._audioOnlyQuestion || q.audioOnly || (typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)) || (lesson && lesson.audioQuizOnly))) return renderAudioOnlyQuiz(lesson);
  if (q && q.prep && q.container && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);
  if (q && q.colorEn && q.objEn) return renderColorMixGame(lesson);

  const isIgorTurn = isEffectiveIgorMode();
  const numChoices = !isIgorTurn ? 6 : 4;
  const gridColsClass = numChoices === 4 ? "grid-cols-2 max-w-2xl mx-auto" : "grid-cols-2 sm:grid-cols-3";
  const isVisualDistractorOk = (it) => Boolean(it && it.en && !it.audioOnly && !(typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(it)) && !it.prep && !(it.colorEn && it.objEn));
  const choices = buildSmartChoicesPool(q, lesson, numChoices, isVisualDistractorOk, false);
  window._currentChoices = choices;
  const mc = document.getElementById("mainContainer"); if (!mc) return;
  mc.innerHTML = `${renderTopGameBar(lesson)}<div class="bg-white rounded-3xl shadow-xl border-4 border-sky-300 p-4 md:p-6 text-center"><div class="flex items-center justify-between bg-sky-50 p-3 rounded-2xl border border-sky-200 mb-3 drop-shadow-sm"><button onclick="speakSequence([{lang:'en',text:'${q.en.replace(/'/g,"\\'")}'}])" class="kid-card w-12 h-12 rounded-2xl bg-sky-500 text-white text-2xl shadow flex items-center justify-center">🔊</button><div class="text-xl md:text-3xl font-extrabold text-slate-900 flex-1 px-2 tracking-wide">"${q.en}" ${q.phonetic ? '[' + q.phonetic + ']' : ''}</div><span class="px-2.5 py-1.5 rounded-xl bg-white text-xs font-bold border border-sky-300 text-slate-600">${!isIgorTurn ? '🧑 6 opcji' : '👦 4 opcje'}</span></div><div id="feedbackBanner" class="min-h-[34px] font-bold text-base mb-2 flex items-center justify-center"></div><div class="grid ${gridColsClass} gap-3.5">${choices.map((it, idx) => `<div id="vCard_${idx}" onclick="checkUniversalAnswer(${idx}, false)" class="kid-card cursor-pointer rounded-3xl border-4 border-slate-200 bg-slate-50 hover:border-sky-400 p-4 shadow flex flex-col items-center justify-between"><div class="text-6xl md:text-7xl my-2 float-anim drop-shadow-sm flex justify-center">${it.icon || '⭐'}</div><div id="vLabel_${idx}" class="w-full py-2 px-2 mt-2 rounded-xl bg-white border font-bold text-slate-700 text-sm shadow-sm uppercase tracking-wide">Wybierz</div></div>`).join("")}</div></div>`;
  lockQuestionInputBriefly(650);
  speakSequence([{ lang: "pl", text: "Wskaż:" }, { lang: "en", text: q.en }]);
}

function checkUniversalAnswer(idx, isShopCart = false) {
  if (state.answeredCurrent || isQuestionInputLocked()) return;
  const q = state.roundQuestions[state.roundIndex], chosen = window._currentChoices[idx];
  const card = document.getElementById(`vCard_${idx}`), lbl = document.getElementById(`vLabel_${idx}`), fb = document.getElementById("feedbackBanner");

  if (chosen.en === q.en) {
    state.answeredCurrent = true; card.classList.add("pop-correct");
    if (isShopCart) { if (!Array.isArray(state.shopCart)) state.shopCart = []; state.shopCart.push(chosen.icon || "🥐"); }
    lbl.textContent = `✅ ${chosen.pl}`;

    if (isAnyBossBattleMode()) {
      state.dragonBattle.dragonHp = Math.max(0, state.dragonBattle.dragonHp - 1);
      if (state.isRobotBossMode) {
        state.dragonBattle.statusText = `⚡💥 ZWARCIE! Zadano 1 obrażenie Potężnemu Robotowi! (${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP)`;
        fb.innerHTML = `<span class="text-emerald-600 font-extrabold">⚡💥 Brawo! Atakujemy Potężnego Robota!</span>`;
        awardCorrectAnswer(); playDragonAttackSequence("hit", "Super! Atakujemy Potężnego Robota!");
      } else {
        state.dragonBattle.statusText = `🛡️⚔️ TARCZA I CIOS! Zadano Smokowi 1 obrażenie! (${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP)`;
        fb.innerHTML = `<span class="text-emerald-600 font-extrabold">🛡️⚔️ Brawo! Atakujemy Smoka!</span>`;
        awardCorrectAnswer(); playDragonAttackSequence("hit", state.isSoloDragonMode ? "Super! Atakujesz teraz smoka!" : "Super! Zaatakujemy teraz smoka!");
      }
    } else if (state.profile === "duel") {
      if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
      const atkSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
      const defSlot = atkSlot === "igor" ? "hubert" : "igor";
      const atkP = getBattleSlotPlayer(atkSlot), defP = getBattleSlotPlayer(defSlot);
      state.duelBattle[`${defSlot}Hp`] = Math.max(0, state.duelBattle[`${defSlot}Hp`] - 1);
      state.duelBattle.statusText = `⚔️ TRAFIENIE! ${atkP.nameUpper} zadaje cios i odbiera 1 ❤️ (${defP.name})!`;
      fb.innerHTML = `<span class="text-emerald-600 font-extrabold">⚔️ Brawo ${atkP.name}! Zaraz zaatakujesz ${defP.genitive}!</span>`;
      awardCorrectAnswer(); playBattleAttackSequence("hit", `Super ${atkP.name}! Zaatakujesz teraz ${defP.genitive}!`, "duel");
    } else {
      playEffect("success");
      const comboInfo = awardCorrectAnswer();
      const mainMsg = state.isRematchPhase ? "Dogrywka zaliczona (+1 ⭐)!" : (state.isSkippedReplayPhase ? "Pominięte pytanie zaliczone!" : (state.isHardWordsMode && state.currentQuestionMistakes === 0 ? "Opanowano trudne słówko (+2 ⭐)!" : "O to chodziło!"));
      fb.innerHTML = `<span class="text-emerald-600 drop-shadow-sm">🌟 Brawo! ${mainMsg}${comboInfo && comboInfo.bonusText ? " " + comboInfo.bonusText : ""}</span>`;
      const speechSegs = [{ lang: "en", text: q.en }, { lang: "pl", text: `Brawo! To znaczy ${q.pl}!` }];
      if (comboInfo && comboInfo.bonusSpeech) speechSegs.push({ lang: "pl", text: comboInfo.bonusSpeech });
      speakSequence(speechSegs, () => advanceNextQuestion());
    }
  } else {
    state.roundMistakes++; state.currentQuestionMistakes++; resetRoundCombo(); recordMistakeForRematch(q);
    card.classList.add("shake-wrong"); recordHardWordForActivePlayer(q); lbl.textContent = `❌ ${chosen.pl}`;

    if (isAnyBossBattleMode()) {
      state.answeredCurrent = true; highlightCorrectCardAfterError("vCard_", "vLabel_", q, false); recordBattleMistake(q);
      state.dragonBattle.teamHp = Math.max(0, state.dragonBattle.teamHp - 1);
      state.dragonBattle.statusText = `${state.isRobotBossMode ? '🔴⚡ LASER ROBOTA!' : '🔥💥 ZIONIĘCIE OGNIEM!'} Zaznaczono: ${chosen.pl}. Szukaliśmy: ${q.en} (${q.pl})! Zostało: ${state.dragonBattle.teamHp} ❤️`;
      fb.innerHTML = `<span class="text-rose-600 font-extrabold">${state.isRobotBossMode ? '🔴⚡' : '🔥💥'} Zaznaczono: ${chosen.pl}, a szukaliśmy: „${q.en}” (${q.pl})!</span>`;
      const bossAttackTail = state.isRobotBossMode ? "Niestety, Robot strzela laserem!" : (state.isSoloDragonMode ? "Niestety, smok atakuje!" : "Niestety, smok atakuje nas!");
      playDragonAttackSequence("fire", [{ lang: "pl", text: `Ojej! Zaznaczono ${chosen.pl}, a szukaliśmy:` }, { lang: "en", text: q.en }, { lang: "pl", text: `czyli ${q.pl}! ${bossAttackTail}` }]);
    } else if (state.profile === "duel") {
      if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
      state.answeredCurrent = true; highlightCorrectCardAfterError("vCard_", "vLabel_", q, false); recordBattleMistake(q);
      const atkSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
      const defSlot = atkSlot === "igor" ? "hubert" : "igor";
      const atkP = getBattleSlotPlayer(atkSlot), defP = getBattleSlotPlayer(defSlot);
      state.duelBattle[`${atkSlot}Hp`] = Math.max(0, state.duelBattle[`${atkSlot}Hp`] - 1);
      state.duelBattle.statusText = `⚡ KONTRATAK! ${atkP.nameUpper} traci 1 ❤️! Szukaliśmy: ${q.en} (${q.pl})`;
      fb.innerHTML = `<span class="text-rose-600 font-extrabold">⚡ Pudło! ${atkP.name} obrywa! Szukaliśmy: „${q.en}” (${q.pl})!</span>`;
      playBattleAttackSequence("fire", [{ lang: "pl", text: `Ojej ${atkP.name}! Zaznaczono ${chosen.pl}, a szukaliśmy:` }, { lang: "en", text: q.en }, { lang: "pl", text: `czyli ${q.pl}! ${defP.name} kontratakuje!` }], "duel");
    } else {
      playEffect("wrong");
      fb.innerHTML = `<span class="text-rose-600">❌ To jest ${chosen.pl}. Spróbuj jeszcze raz!</span>`;
      speakSequence([{ lang: "pl", text: `Oj nie! To jest ${chosen.pl}. Szukamy:` }, { lang: "en", text: q.en }]);
    }
  }
}

function awardCorrectAnswer() {
  state.roundScore++;
  const q = state.roundQuestions[state.roundIndex];
  const isCoopOrDuel = isCoopBrothersMode();
  const isStandardSolo = !isCoopOrDuel && !state.isSoloDragonMode;
  const isFirstTry = state.currentQuestionMistakes === 0;
  const starBonus = (state.isHardWordsMode && isFirstTry && !state.isRematchPhase && !state.isSkippedReplayPhase) ? 2 : 1;

  if (isFirstTry) {
    state.roundResults.push("correct");
    if (state.isHardWordsMode && typeof removeHardWordIfMastered === "function") { try { removeHardWordIfMastered(q); } catch (e) {} }
  } else {
    state.roundResults.push("wrong");
  }

  let comboBonus = 0, bonusText = "", bonusSpeech = "";
  if (isStandardSolo && !state.isRematchPhase && !state.isSkippedReplayPhase) {
    if (isFirstTry) {
      state.roundCombo = (state.roundCombo || 0) + 1;
      if (state.roundCombo === 3) { comboBonus = 2; bonusText = "🔥 COMBO x3! Bonus +2 ⭐!"; bonusSpeech = "Super seria trzy z rzędu! Dostajesz dwie dodatkowe gwiazdki!"; }
      else if (state.roundCombo === 5) { comboBonus = 5; bonusText = "🔥🔥 COMBO x5! Bonus +5 ⭐!"; bonusSpeech = "Niesamowita seria pięć z rzędu! Dostajesz pięć dodatkowych gwiazdek!"; }
      else if (state.roundCombo === 8) { comboBonus = 10; bonusText = "🔥🔥🔥 MEGA COMBO x8! Bonus +10 ⭐!"; bonusSpeech = "Mega seria osiem z rzędu! Dostajesz aż dziesięć dodatkowych gwiazdek!"; }
      if (comboBonus > 0) { state.roundBonusStars = (state.roundBonusStars || 0) + comboBonus; playEffect("fanfare"); }
    } else state.roundCombo = 0;
  }

  const totalStarsAwarded = starBonus + comboBonus;
  if (isCoopOrDuel) {
    const turnSlot = state.duelTurn === "hubert" ? "hubert" : "igor";
    state.duelScores[turnSlot]++;
    if (!isBrothersTestSandbox()) {
      if (isGuestPartyActive()) {
        const activeP = getBattleSlotPlayer(turnSlot);
        if (!activeP.isGuest && state.stats[activeP.key]) {
          state.stats[activeP.key].stars++;
          advanceDailyQuestProgress(activeP.key, "stars", 1);
        }
      } else {
        state.stats[turnSlot].stars++;
        advanceDailyQuestProgress(turnSlot, "stars", 1);
      }
    }
  } else if (PROFILE_META[state.profile]) {
    state.stats[state.profile].stars += totalStarsAwarded;
    advanceDailyQuestProgress(state.profile, "stars", totalStarsAwarded);
  }

  if (typeof updateHeaderUI === "function") updateHeaderUI();
  if (!isBrothersTestSandbox() || !isCoopOrDuel) saveCloudData();
  return { combo: state.roundCombo || 0, bonusStars: comboBonus, bonusText, bonusSpeech };
}

function advanceNextQuestion(forceSkip = false) {
  if (typeof closeSkipConfirmModal === "function") closeSkipConfirmModal();
  if (!forceSkip && (isAnyBossBattleMode() || state.profile === "duel") && window._dragonAnimUntil && Date.now() < window._dragonAnimUntil) {
    const waitMs = window._dragonAnimUntil - Date.now();
    clearTimeout(window._dragonPendingNextTimer);
    window._dragonPendingNextTimer = setTimeout(() => { window._dragonAnimUntil = 0; advanceNextQuestion(true); }, waitMs);
    return;
  }
  clearAllDragonBattleTimers();
  window._dragonAnimUntil = 0;
  cancelAllSpeechAndTimers();
  hideDragonFullscreenClash();
  window._letterTargetWord = ""; window._letterRoundIdx = -1;

  if (!state.answeredCurrent) {
    const isSoloRound = !isAnyBossBattleMode() && state.profile !== "duel";
    if (forceSkip && isSoloRound) {
      state.roundResults.push("skipped"); state.roundMistakes++; resetRoundCombo();
      state.skippedCount = (state.skippedCount || 0) + 1;
      if (!Array.isArray(state.skippedQueue)) state.skippedQueue = [];
      const curQ = state.roundQuestions[state.roundIndex];
      if (curQ) state.skippedQueue.push(Object.assign({}, curQ));
    } else {
      state.roundResults.push("wrong"); state.roundMistakes++; resetRoundCombo();
      if (isAnyBossBattleMode()) state.dragonBattle.teamHp = Math.max(0, state.dragonBattle.teamHp - 1);
      if (state.profile === "duel" && state.duelBattle) state.duelBattle[`${state.duelTurn}Hp`] = Math.max(0, state.duelBattle[`${state.duelTurn}Hp`] - 1);
    }
  }
  if (isAnyBossBattleMode() && (state.dragonBattle.dragonHp <= 0 || state.dragonBattle.teamHp <= 0)) return renderEndRoundScreen();
  if (state.profile === "duel" && state.duelBattle && (state.duelBattle.igorHp <= 0 || state.duelBattle.hubertHp <= 0)) return renderEndRoundScreen();
  if (isCoopBrothersMode()) {
    state.duelTurn = state.duelTurn === "igor" ? "hubert" : "igor";
    state.duelReadyWaiting = true;
  }
  state.roundIndex++;
  renderCurrentQuestion();
}

function playAgainCurrentLesson() {
  state.isRematchPhase = false; state._rematchQuestionsRef = null; state.rematchQueue = [];
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0;
  state._mainRoundSnapshot = null; state.roundCombo = 0; state.roundBonusStars = 0;
  const lid = state.lastPlayedLessonId || state.currentLessonId;
  const sub = state.lastPlayedSubMode || state.currentSubMode;
  const guestParam = isGuestPartyActive() ? state.guestSession : false;
  if (lid === "memory_game" && typeof startMemoryGame === "function") return startMemoryGame();
  if (lid === "grand_exam") return startGrandExam();
  if (lid === "hard_words_training") return startHardWordsTraining();
  if (lid === "duel_all") return startDuelAllWords(guestParam);
  if (lid === "dragon_coop") return startCoopDragonBattle(guestParam);
  if (lid === "dragon_solo" && typeof startSoloDragonBattle === "function") return startSoloDragonBattle();
  if (lid === "robot_boss" && typeof startRobotBossBattle === "function") return startRobotBossBattle(guestParam);
  if (lid) return startLesson(lid, sub);
  showLessonMenu();
}

function startNextSequentialLesson() {
  state.isRematchPhase = false; state._rematchQuestionsRef = null; state.rematchQueue = [];
  state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0; state._mainRoundSnapshot = null;
  const visible = state.lessons.filter(l => !l.testOnly || state.profile === "tata");
  const curId = state.lastPlayedLessonId || state.currentLessonId;
  const idx = visible.findIndex(l => l.id === curId);
  const nextLesson = idx >= 0 ? visible[(idx + 1) % visible.length] : visible[0];
  if (nextLesson) return startLesson(nextLesson.id);
  showLessonMenu();
}

function buildBattleMistakesReviewHtml() {
  const raw = (Array.isArray(state.battleMistakes) && state.battleMistakes.length > 0) ? state.battleMistakes : state.robotMistakes;
  const list = Array.isArray(raw) ? raw.slice(0, 4) : [];
  if (list.length === 0) return "";
  return `<div class="my-3 p-3 rounded-2xl bg-indigo-50 border-2 border-indigo-200 text-left"><div class="text-xs font-extrabold text-indigo-900 uppercase mb-1.5">🔊 Szybka powtórka słówek z walki:</div><div class="flex flex-wrap gap-1.5">${list.map(m => `<button onclick="speakSequence([{lang:'en',text:'${String(m.en || "").replace(/'/g, "\\'")}'},{lang:'pl',text:'${String(m.pl || "").replace(/'/g, "\\'")}'}])" class="kid-card px-2.5 py-1.5 rounded-xl bg-white border border-indigo-300 text-xs font-extrabold text-slate-800 flex items-center gap-1 shadow-sm"><span>🔊</span> <span>${m.icon || "⭐"}</span> <span>${m.en}</span> <span class="text-slate-500">(${m.pl})</span></button>`).join("")}</div></div>`;
}
function buildRobotMistakesReviewHtml() { return buildBattleMistakesReviewHtml(); }

function renderEndRoundScreen() {
  clearAllDragonBattleTimers(); cancelAllSpeechAndTimers(); hideDragonFullscreenClash();
  if (typeof closeSkipConfirmModal === "function") closeSkipConfirmModal();

  const mainSnap = state._mainRoundSnapshot || null;
  const wasSkippedReplay = Boolean(state.isSkippedReplayPhase);
  const finalScore = mainSnap ? (mainSnap.score + (wasSkippedReplay ? state.roundScore : 0)) : state.roundScore;
  const finalTotal = mainSnap ? mainSnap.total : state.roundQuestions.length;
  const finalMistakes = mainSnap ? mainSnap.mistakes : state.roundMistakes;
  const rematchDoneCount = (state.isRematchPhase && mainSnap) ? mainSnap.rematchCount : 0;
  const bonusStarsEarned = state.roundBonusStars || 0;
  const remainingSkippedCount = Array.isArray(state.skippedQueue) ? state.skippedQueue.length : 0;
  const hasSkippedQuestions = !isAnyBossBattleMode() && state.profile !== "duel" && remainingSkippedCount > 0;

  state.isRematchPhase = false; state._rematchQuestionsRef = null; state.rematchQueue = [];
  if (!hasSkippedQuestions) { state.isSkippedReplayPhase = false; state.skippedQueue = []; state.skippedCount = 0; state._mainRoundSnapshot = null; }

  const finishedLessonId = state.currentLessonId || state.lastPlayedLessonId;
  if (finishedLessonId) state.lastPlayedLessonId = finishedLessonId;

  const isSandbox = isBrothersTestSandbox();
  const isGuest = isGuestPartyActive();
  const p1 = getBattleSlotPlayer("igor"), p2 = getBattleSlotPlayer("hubert");
  const guestSetupBtn = (isGuest && typeof openPartySetupScreen === "function")
    ? `<button onclick="openPartySetupScreen()" class="kid-card w-full py-3 rounded-2xl bg-fuchsia-100 hover:bg-fuchsia-200 text-fuchsia-950 font-extrabold text-sm border-2 border-fuchsia-300">⚙️ Zmień graczy, poziom lub tryb</button>`
    : "";
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = state.stats[profKey];
  const mc = document.getElementById("mainContainer");
  if (!mc) return;

  // 1. POTĘŻNY ROBOT (20 HP)
  if (state.isRobotBossMode) {
    const robotDefeated = state.dragonBattle.dragonHp <= 0 && state.dragonBattle.teamHp > 0;
    const reviewHtml = buildBattleMistakesReviewHtml();
    if (robotDefeated) {
      playEffect("fanfare");
      if (isSandbox) {
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-cyan-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🤖💥🧪</div><h2 class="text-3xl font-extrabold text-cyan-950 mb-2">POTĘŻNY ROBOT POKONANY! (TEST TATY)</h2><p class="text-slate-700 font-bold mb-3">Zostało: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p><div class="mb-4 p-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-xs font-extrabold text-emerald-950">🧪 Tryb testowy Taty: konta chłopców pozostały nietknięte.</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="playAgainCurrentLesson()" class="w-full py-3 rounded-2xl bg-cyan-600 text-white font-extrabold shadow-lg text-base">🔄 Przetestuj jeszcze raz</button>${guestSetupBtn}<button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: "Test walki z Potężnym Robotem zakończony!" }]);
        return;
      }
      if (isGuest) {
        const hostP = ensurePlayerStructure(state.stats[p1.key]);
        hostP.stars = (hostP.stars || 0) + 8;
        state.stats[p1.key] = hostP;
        advanceDailyQuestProgress(p1.key, "stars", 8);
        saveCloudData(); if (typeof updateHeaderUI === "function") updateHeaderUI();
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-cyan-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🤖💥⭐</div><h2 class="text-3xl font-extrabold text-cyan-950 mb-2">POTĘŻNY ROBOT POKONANY!</h2><p class="text-slate-700 font-bold mb-3">Świetna współpraca: <strong>${p1.name}</strong> i <strong>${p2.name}</strong>! Zostało Wam ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}!</p><div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-sm font-extrabold text-amber-950">⭐ Tryb z Gościem (bez skrzyń): <strong>${p1.name}</strong> zdobywa <strong>+8 ⭐</strong>!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="playAgainCurrentLesson()" class="w-full py-3 rounded-2xl bg-cyan-600 hover:bg-cyan-700 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz z ${p2.name}</button>${guestSetupBtn}<button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: `Hurra! ${p1.name} i ${p2.name} wspólnie pokonali Potężnego Robota! ${p1.name} zdobywa osiem złotych gwiazdek!` }]);
        return;
      }
      recordDailyRobotBossDefeated();
      state.stats.igor.cups++; state.stats.hubert.cups++;
      state.stats.igor.robotsDefeated = (state.stats.igor.robotsDefeated || 0) + 1;
      state.stats.hubert.robotsDefeated = (state.stats.hubert.robotsDefeated || 0) + 1;
      if (typeof recordPlayerActivity === "function") { recordPlayerActivity("igor", "robot_boss"); recordPlayerActivity("hubert", "robot_boss"); }
      state.rewardQueue.push({ profKey: "igor", achievement: { name: "Pogromca Robota (Igor – Srebrna)" }, chestType: "silver" });
      state.rewardQueue.push({ profKey: "igor", achievement: { name: "Pogromca Robota (Igor – Złota)" }, chestType: "gold" });
      state.rewardQueue.push({ profKey: "hubert", achievement: { name: "Pogromca Robota (Hubert – Srebrna)" }, chestType: "silver" });
      state.rewardQueue.push({ profKey: "hubert", achievement: { name: "Pogromca Robota (Hubert – Złota)" }, chestType: "gold" });
      checkAndUnlockAchievements("igor"); checkAndUnlockAchievements("hubert"); saveCloudData();
      mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-cyan-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🤖💥🏆</div><h2 class="text-3xl font-extrabold text-cyan-950 mb-2">POTĘŻNY ROBOT POKONANY!</h2><p class="text-slate-700 font-bold mb-3">Niesamowita walka braci! Zostało Wam ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}!</p><div class="mb-3 p-3.5 rounded-2xl bg-gradient-to-r from-amber-50 via-yellow-50 to-cyan-50 border-2 border-amber-400 text-sm font-extrabold text-amber-950">🎁 Wielka Nagroda Dnia:<br>👦 IGOR: 🥈 Srebrna + 👑 Złota Skrzynia!<br>🧑 HUBERT: 🥈 Srebrna + 👑 Złota Skrzynia!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="processNextRewardInQueue()" class="w-full py-3.5 rounded-2xl bg-amber-500 text-white font-extrabold shadow-lg text-base">🎁 Otwórz wszystkie 4 Skrzynie!</button><button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
      speakSequence([{ lang: "pl", text: "Hurra! Potężny Robot pokonany! Za zwycięstwo Igor i Hubert otrzymują po Srebrnej i Złotej Skrzyni! Otwórzmy Wasze nagrody!" }], () => processNextRewardInQueue());
    } else {
      playEffect("wrong");
      mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-rose-500 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🤖🔴⚡</div><h2 class="text-3xl font-extrabold text-rose-900 mb-2">Potężny Robot był górą!</h2><p class="text-slate-600 font-bold mb-3">Robotowi zostało jeszcze <strong>${state.dragonBattle.dragonHp} HP</strong>. Spróbujcie jeszcze raz!</p>${reviewHtml}<div class="flex flex-col gap-2 mt-3"><button onclick="playAgainCurrentLesson()" class="w-full px-6 py-3 rounded-2xl bg-cyan-600 text-white font-extrabold shadow-lg text-lg">🔄⚡ Spróbuj jeszcze raz!</button>${guestSetupBtn}<button onclick="showLessonMenu()" class="w-full px-6 py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
      speakSequence([{ lang: "pl", text: "O nie! Potężny Robot okazał się bardzo silny! Możecie spróbować jeszcze raz!" }]);
    }
    return;
  }

  // 2. SMOK SOLO
  if (state.isSoloDragonMode) {
    const dragonDefeated = state.dragonBattle.dragonHp <= 0 && state.dragonBattle.teamHp > 0;
    const heroName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
    const reviewHtml = buildBattleMistakesReviewHtml();
    if (dragonDefeated) {
      playEffect("fanfare");
      if (profKey === "tata") {
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️🧪</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">SMOK SOLO POKONANY! (TEST TATY)</h2><p class="text-slate-700 font-bold mb-3">Zostało: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="startSoloDragonBattle()" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz</button><button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: "Brawo Tato! Smok Solo pokonany!" }]);
        return;
      }
      p.cups++; p.soloDragonsDefeated = (p.soloDragonsDefeated || 0) + 1;
      if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "dragon_solo");
      advanceDailyQuestProgress(profKey, "rounds", 1);
      const soloStatus = getDailySoloDragonChestStatus(profKey);
      if (soloStatus.canEarn) {
        recordDailySoloDragonChestAwarded(profKey);
        const updatedSolo = getDailySoloDragonChestStatus(profKey);
        const chestType = state.dragonBattle.teamHp >= (state.dragonBattle.maxTeamHp - 1) ? "gold" : "silver";
        state.rewardQueue.push({ profKey, achievement: { name: `Pogromca Smoka Solo (${heroName})` }, chestType });
        checkAndUnlockAchievements(profKey); saveCloudData();
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️🏆</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">BRAWO ${heroName}! SMOK POKONANY!</h2><p class="text-slate-700 font-bold mb-3">Zostało Ci ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}!</p><div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-sm font-extrabold text-amber-950">🎁 Skrzynie Solo dziś: ${updatedSolo.used}/${updatedSolo.limit} • ${chestType === "gold" ? "👑 Złota Skrzynia" : "🥈 Srebrna Skrzynia"}!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="processNextRewardInQueue()" class="w-full py-3 rounded-2xl bg-amber-500 text-white font-extrabold shadow-lg text-base">🎁 Otwórz Skrzynię!</button><button onclick="startSoloDragonBattle()" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz</button><button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: `Hurra! Brawo ${heroName}! Pokonałeś Smoka zupełnie sam! Zaraz otworzymy Twoją skrzynię!` }], () => processNextRewardInQueue());
      } else {
        p.stars += 10; checkAndUnlockAchievements(profKey); saveCloudData();
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️⭐</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">BRAWO ${heroName}! SMOK POKONANY!</h2><div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs font-extrabold text-sky-950">ℹ️ Limit skrzyń Solo (${soloStatus.limit}/${soloStatus.limit}) zdobyty! Otrzymujesz <strong>+10 ⭐</strong>!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="startSoloDragonBattle()" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz</button><button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-sky-500 text-white font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: `Brawo ${heroName}! Smok znów pokonany! Otrzymujesz dziesięć złotych gwiazdek!` }]);
      }
    } else {
      playEffect("wrong");
      mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-rose-500 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🔥💥</div><h2 class="text-3xl font-extrabold text-rose-900 mb-2">Smok wygrał walkę!</h2><p class="text-slate-600 font-bold mb-3">Smokowi zostało jeszcze ${state.dragonBattle.dragonHp} HP. Spróbuj jeszcze raz!</p>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="startSoloDragonBattle()" class="w-full px-6 py-3 rounded-2xl bg-rose-600 text-white font-extrabold shadow-lg text-lg">🔄⚔️ Zagraj jeszcze raz!</button><button onclick="showLessonMenu()" class="w-full px-6 py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
      speakSequence([{ lang: "pl", text: "O nie! Smok okazał się bardzo silny! Kliknij Zagraj jeszcze raz!" }]);
    }
    return;
  }

  // 3. SMOK WE DWÓCH / Z GOŚCIEM
  if (state.isCoopDragonMode) {
    const dragonDefeated = state.dragonBattle.dragonHp <= 0 && state.dragonBattle.teamHp > 0;
    const reviewHtml = buildBattleMistakesReviewHtml();
    if (dragonDefeated) {
      playEffect("fanfare");
      if (isSandbox) {
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️🧪</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">SMOK POKONANY! (TEST TATY)</h2><p class="text-slate-700 font-bold mb-3">Zostało: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="playAgainCurrentLesson()" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Przetestuj jeszcze raz</button>${guestSetupBtn}<button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: "Test walki ze smokiem zakończony!" }]);
        return;
      }
      if (isGuest) {
        const hostP = ensurePlayerStructure(state.stats[p1.key]);
        hostP.stars = (hostP.stars || 0) + 6;
        state.stats[p1.key] = hostP;
        advanceDailyQuestProgress(p1.key, "stars", 6);
        saveCloudData(); if (typeof updateHeaderUI === "function") updateHeaderUI();
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️⭐</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">SMOK POKONANY!</h2><p class="text-slate-700 font-bold mb-3">Wspólnymi siłami (<strong>${p1.name}</strong> + <strong>${p2.name}</strong>) pokonaliście Smoka! Zostało: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}!</p><div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-sm font-extrabold text-amber-950">⭐ Tryb z Gościem (bez skrzyń): <strong>${p1.name}</strong> zdobywa <strong>+6 ⭐</strong>!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="playAgainCurrentLesson()" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz z ${p2.name}</button>${guestSetupBtn}<button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: `Hurra! ${p1.name} i ${p2.name} wspólnie pokonali Smoka! ${p1.name} zdobywa sześć złotych gwiazdek!` }]);
        return;
      }
      state.stats.igor.cups++; state.stats.hubert.cups++;
      state.stats.igor.coopDragonsDefeated = (state.stats.igor.coopDragonsDefeated || 0) + 1;
      state.stats.hubert.coopDragonsDefeated = (state.stats.hubert.coopDragonsDefeated || 0) + 1;
      if (typeof recordPlayerActivity === "function") { recordPlayerActivity("igor", "dragon_coop"); recordPlayerActivity("hubert", "dragon_coop"); }
      const dailyDragon = getDailySpecialChestStatus("dragon");
      if (dailyDragon.canEarn) {
        recordDailySpecialChestAwarded("dragon");
        const updatedDragon = getDailySpecialChestStatus("dragon");
        const chestType = state.dragonBattle.teamHp >= 3 ? "gold" : "silver";
        state.rewardQueue.push({ profKey: "igor", achievement: { name: "Pogromca Smoka (Igor)" }, chestType });
        state.rewardQueue.push({ profKey: "hubert", achievement: { name: "Pogromca Smoka (Hubert)" }, chestType });
        checkAndUnlockAchievements("igor"); checkAndUnlockAchievements("hubert"); saveCloudData();
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️🏆</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">SMOK POKONANY!</h2><p class="text-slate-700 font-bold mb-3">Zostało Wam ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}!</p><div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-sm font-extrabold text-amber-950">🎁 Skrzynie dziś: ${updatedDragon.used}/${updatedDragon.limit}<br>👦 IGOR i 🧑 HUBERT otrzymują: ${chestType === "gold" ? "👑 Złotą Skrzynię" : "🥈 Srebrną Skrzynię"}!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="processNextRewardInQueue()" class="w-full py-3 rounded-2xl bg-amber-500 text-white font-extrabold shadow-lg text-base">🎁 Otwórz Skrzynie!</button><button onclick="startCoopDragonBattle(false)" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz</button><button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
        speakSequence([{ lang: "pl", text: `Hurra! Smok pokonany! Gratulacje chłopaki! Zaraz otworzycie swoje skrzynki!` }], () => processNextRewardInQueue());
      } else {
        state.stats.igor.stars += 10; state.stats.hubert.stars += 10;
        checkAndUnlockAchievements("igor"); checkAndUnlockAchievements("hubert"); saveCloudData();
        mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🏳️⭐</div><h2 class="text-3xl font-extrabold text-emerald-900 mb-2">SMOK POKONANY!</h2><div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs font-extrabold text-sky-950">ℹ️ Limit skrzyń u Smoka (${dailyDragon.limit}/${dailyDragon.limit}) zdobyty! Otrzymujecie po <strong>+10 ⭐</strong>!</div>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="startCoopDragonBattle(false)" class="w-full py-3 rounded-2xl bg-emerald-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz</button><button onclick="showLessonMenu()" class="w-full py-3 rounded-2xl bg-sky-500 text-white font-bold text-base">🏠 Wróć do Lekcji</button></div></div>`;
        speakSequence([{ lang: "pl", text: "Brawo chłopaki! Smok znów pokonany! Otrzymujecie po dziesięć złotych gwiazdek!" }]);
      }
    } else {
      playEffect("wrong");
      mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-rose-500 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2">🐉🔥💥</div><h2 class="text-3xl font-extrabold text-rose-900 mb-2">Smok wygrał walkę!</h2><p class="text-slate-600 font-bold mb-3">Smokowi zostało jeszcze ${state.dragonBattle.dragonHp} HP. Spróbujcie jeszcze raz!</p>${reviewHtml}<div class="flex flex-col gap-2"><button onclick="playAgainCurrentLesson()" class="w-full px-6 py-3 rounded-2xl bg-rose-600 text-white font-extrabold shadow-lg text-lg">🔄⚔️ Zagraj jeszcze raz!</button>${guestSetupBtn}<button onclick="showLessonMenu()" class="w-full px-6 py-3 rounded-2xl bg-slate-200 text-slate-800 font-bold text-base">🏠 Wróć do Menu</button></div></div>`;
      speakSequence([{ lang: "pl", text: "O nie! Smok okazał się zbyt silny! Kliknijcie Zagraj jeszcze raz!" }]);
    }
    return;
  }

  // 4. POMINIĘTE PYTANIA W ZWYKŁEJ LEKCJI
  if (hasSkippedQuestions) {
    playEffect("wrong");
    const skippedLabel = typeof plCount === "function" ? plCount(remainingSkippedCount, "pytanie", "pytania", "pytań") : `${remainingSkippedCount} pytań`;
    mc.innerHTML = `<div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 p-6 text-center max-w-xl mx-auto"><div class="text-6xl mb-2 float-anim">⏭️🦉</div><h2 class="text-2xl md:text-3xl font-extrabold text-amber-950 mb-2">Lekcja jeszcze niezaliczona!</h2><p class="text-slate-700 font-bold text-sm md:text-base mb-3">Pominięto <strong>${skippedLabel}</strong> (wynik: ${finalScore}/${finalTotal}).<br>Powtórz pominięte pytania, aby zaliczyć lekcję!</p><div class="flex flex-col gap-2.5"><button onclick="startSkippedQuestionsReplay()" class="kid-card w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-extrabold shadow-lg text-base">🔄 Powtórz pominięte pytania (${remainingSkippedCount})!</button><button onclick="playAgainCurrentLesson()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 text-white font-extrabold shadow text-sm">🔁 Zacznij lekcję od nowa</button><button onclick="showLessonMenu()" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 text-slate-800 font-bold text-sm">🏠 Wróć do Lekcji</button></div></div>`;
    speakSequence([{ lang: "pl", text: `Uwaga! Pominięto ${skippedLabel}, więc lekcja nie jest jeszcze zaliczona. Kliknij zielony przycisk, aby powtórzyć pominięte pytania!` }]);
    return;
  }

  // 5. POJEDYNEK (BRACIA LUB Z GOŚCIEM) + STANDARDOWE LEKCJE
  playEffect("fanfare");
  let duelChestBannerHtml = "", duelWinner = "draw";
  if (state.profile === "duel") {
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    if (dvb.igorHp <= 0 && dvb.hubertHp > 0) duelWinner = "hubert";
    else if (dvb.hubertHp <= 0 && dvb.igorHp > 0) duelWinner = "igor";
    else if (dvb.igorHp > dvb.hubertHp) duelWinner = "igor";
    else if (dvb.hubertHp > dvb.igorHp) duelWinner = "hubert";
    else if (state.duelScores.igor > state.duelScores.hubert) duelWinner = "igor";
    else if (state.duelScores.hubert > state.duelScores.igor) duelWinner = "hubert";

    if (isSandbox) {
      duelChestBannerHtml = `<div class="mt-2 p-2.5 rounded-xl bg-emerald-100 border border-emerald-400 text-xs font-extrabold text-emerald-950">🧪 Tryb testowy Taty: wynik pojedynku nie wpływa na konta chłopców.</div>`;
    } else if (isGuest) {
      const hostStars = duelWinner === "igor" ? 5 : 3;
      const hostP = ensurePlayerStructure(state.stats[p1.key]);
      hostP.stars = (hostP.stars || 0) + hostStars;
      state.stats[p1.key] = hostP;
      advanceDailyQuestProgress(p1.key, "stars", hostStars);
      saveCloudData(); if (typeof updateHeaderUI === "function") updateHeaderUI();
      duelChestBannerHtml = `<div class="mt-2 p-2.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-extrabold text-amber-950">⭐ Tryb z Gościem (bez skrzyń): <strong>${p1.name}</strong> zdobywa <strong>+${hostStars} ⭐</strong> za wspólną grę!</div>`;
    } else {
      state.stats.igor.cups++; state.stats.hubert.cups++;
      if (typeof recordPlayerActivity === "function") { recordPlayerActivity("igor", "duel"); recordPlayerActivity("hubert", "duel"); }
      if (duelWinner === "igor") state.stats.igor.duelsWon++;
      else if (duelWinner === "hubert") state.stats.hubert.duelsWon++;
      checkAndUnlockAchievements("igor"); checkAndUnlockAchievements("hubert");

      const dailyDuel = getDailySpecialChestStatus("duel");
      if (dailyDuel.canEarn) {
        recordDailySpecialChestAwarded("duel");
        const updatedDuel = getDailySpecialChestStatus("duel");
        if (duelWinner === "igor") {
          state.rewardQueue.push({ profKey: "igor", achievement: { name: "Zwycięzca Pojedynku (Igor)" }, chestType: "silver" });
          duelChestBannerHtml = `<div class="mt-2 p-2.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-extrabold text-amber-950">🎁 Nagroda (${updatedDuel.used}/${updatedDuel.limit} dziś): 👦 IGOR zdobywa 🥈 Srebrną Skrzynię!</div>`;
        } else if (duelWinner === "hubert") {
          state.rewardQueue.push({ profKey: "hubert", achievement: { name: "Zwycięzca Pojedynku (Hubert)" }, chestType: "silver" });
          duelChestBannerHtml = `<div class="mt-2 p-2.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-extrabold text-amber-950">🎁 Nagroda (${updatedDuel.used}/${updatedDuel.limit} dziś): 🧑 HUBERT zdobywa 🥈 Srebrną Skrzynię!</div>`;
        } else {
          state.rewardQueue.push({ profKey: "igor", achievement: { name: "Remis w Pojedynku (Igor)" }, chestType: "bronze" });
          state.rewardQueue.push({ profKey: "hubert", achievement: { name: "Remis w Pojedynku (Hubert)" }, chestType: "bronze" });
          duelChestBannerHtml = `<div class="mt-2 p-2.5 rounded-xl bg-amber-100 border border-amber-400 text-xs font-extrabold text-amber-950">🎁 Remis (${updatedDuel.used}/${updatedDuel.limit} dziś): Obaj bracia zdobywają 📦 Brązową Skrzynię!</div>`;
        }
        setTimeout(processNextRewardInQueue, 450);
      } else {
        state.stats.igor.stars += 5; state.stats.hubert.stars += 5;
        duelChestBannerHtml = `<div class="mt-2 p-2.5 rounded-xl bg-sky-100 border border-sky-300 text-xs font-bold text-sky-950">ℹ️ Limit skrzyń w Pojedynku (${dailyDuel.limit}/${dailyDuel.limit}) zdobyty! Dostajecie po +5 ⭐!</div>`;
      }
      saveCloudData();
    }
  } else {
    p.cups++;
    if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, finishedLessonId || "lesson");
    advanceDailyQuestProgress(profKey, "rounds", 1);
    if (finalMistakes === 0) { p.perfectRounds++; advanceDailyQuestProgress(profKey, "perfect", 1); }
    if (state.isExamMode) p.examsDone++;
    if (finishedLessonId && finishedLessonId !== "grand_exam" && finishedLessonId !== "hard_words_training") {
      p.lessonCounts[finishedLessonId] = (p.lessonCounts[finishedLessonId] || 0) + 1;
    }
    checkAndUnlockAchievements(profKey); saveCloudData();
  }

  if (state.isExamMode) {
    const chest = finalMistakes <= 2 ? "gold" : finalMistakes <= 5 ? "silver" : "bronze";
    if (typeof renderChestOpeningInsidePopup === "function") renderChestOpeningInsidePopup(profKey, chest, `🎓 Nagroda za Sprawdzian (Błędów: ${finalMistakes})`);
  }

  const isMemory = finishedLessonId === "memory_game";
  const dvbFinal = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
  const comboSummaryHtml = bonusStarsEarned > 0 ? `<div class="mb-2 inline-block px-3.5 py-1.5 rounded-2xl bg-gradient-to-r from-orange-100 to-amber-100 border-2 border-amber-400 text-amber-950 font-extrabold text-xs md:text-sm">🔥 Bonus Combo: <strong>+${bonusStarsEarned} ⭐</strong>!</div>` : "";
  const rematchLabel = typeof plCount === "function" ? plCount(rematchDoneCount, "słówko", "słówka", "słówek") : `${rematchDoneCount} słówek`;
  const rematchSummaryHtml = rematchDoneCount > 0 ? `<div class="mb-2 inline-block px-3.5 py-1.5 rounded-2xl bg-indigo-100 border-2 border-indigo-300 text-indigo-950 font-extrabold text-xs md:text-sm">🦉🎯 Dogrywka ukończona (${rematchLabel})!</div>` : "";
  const skippedDoneSummaryHtml = wasSkippedReplay ? `<div class="mb-2 inline-block px-3.5 py-1.5 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold text-xs md:text-sm">✅ Uzupełniono wszystkie pominięte pytania!</div>` : "";

  const duelInfo = state.profile === "duel"
    ? `<div class="my-3 p-4 rounded-2xl bg-purple-50 border-2 border-purple-300 font-extrabold text-lg">
        <div class="flex justify-center items-center gap-6 mb-2">
          <div class="flex flex-col items-center">${renderBattleSlotAvatarHtml('igor', 60)}<span class="text-xs mt-1">${p1.icon} ${p1.name}: ${formatHeartsHtml(dvbFinal.igorHp, dvbFinal.maxHp)}</span></div>
          <span class="text-2xl">⚔️</span>
          <div class="flex flex-col items-center">${renderBattleSlotAvatarHtml('hubert', 60)}<span class="text-xs mt-1">${p2.icon} ${p2.name}: ${formatHeartsHtml(dvbFinal.hubertHp, dvbFinal.maxHp)}</span></div>
        </div>
        ${duelWinner === 'igor' ? `🏆 Zwycięża ${p1.nameUpper}!` : duelWinner === 'hubert' ? `🏆 Zwycięża ${p2.nameUpper}!` : '🤝 Zasłużony REMIS!'}
        <div class="text-xs text-slate-600 mt-1">Trafienia: ${p1.name} ${state.duelScores.igor}/6 pkt &nbsp;|&nbsp; ${p2.name} ${state.duelScores.hubert}/6 pkt</div>
        ${duelChestBannerHtml}
        ${buildBattleMistakesReviewHtml()}
       </div>`
    : (isMemory
        ? `<p class="text-slate-700 font-bold mb-4">Brawo! Znaleziono wszystkie pary (${state.memoryMatchedPairs}/${state.memoryMatchedPairs})! 🎉</p>`
        : `<p class="text-slate-600 mb-3">Wynik: <strong>${finalScore}/${finalTotal}</strong> (Błędy: ${finalMistakes})</p><div class="flex flex-col items-center gap-1 mb-2">${comboSummaryHtml}${rematchSummaryHtml}${skippedDoneSummaryHtml}</div>`);

  const nextLessonBtnHtml = state.profile !== "duel" && !state.isExamMode
    ? `<button onclick="startNextSequentialLesson()" class="kid-card w-full py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold shadow-lg text-base">⏭️ Następna lekcja</button>`
    : "";

  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 p-6 text-center max-w-xl mx-auto">
      <div class="text-6xl mb-2">🏆🎉</div>
      <h2 class="text-3xl font-extrabold mb-2">Koniec Rundy!</h2>
      ${duelInfo}
      <div class="flex flex-col gap-2.5 mt-3">
        <button onclick="playAgainCurrentLesson()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold shadow-lg text-base">🔄 Zagraj jeszcze raz</button>
        ${guestSetupBtn}
        ${nextLessonBtnHtml}
        <button onclick="showLessonMenu()" class="kid-card w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold shadow text-base">🏠 Wróć do Lekcji</button>
      </div>
    </div>
  `;

  if (state.profile === "duel" && isGuest) {
    const winMsg = duelWinner === "igor" ? `Wygrywa ${p1.name}!` : (duelWinner === "hubert" ? `Wygrywa ${p2.name}!` : "Zasłużony remis!");
    speakSequence([{ lang: "pl", text: `Koniec pojedynku! ${winMsg} Wielkie brawa dla obu graczy!` }]);
  }
}
