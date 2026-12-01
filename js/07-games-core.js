/* ============================================================================
   PLIK: js/07-games-core.js (CZĘŚĆ 1/2)
   SMOK SOLO, SMOK WE DWÓCH, POTĘŻNY ROBOT (20 HP), POJEDYNEK, 50% PULI Z LEKCJI (V16.0)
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
    .dragon-fs-appear { animation: dragonStageAppear 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-zoom-hit { animation: dragonClashZoomHit 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-lunge-fire { animation: dragonClashLungeFire 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .robot-fs-spark-hit { animation: robotClashSparkHit 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .robot-fs-laser-beam { animation: robotClashLaserBeam 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-shake { animation: dragonOverlayShake 1.7s ease-in-out; }
    .dragon-weapon-slow { animation: dragonWeaponSlow 2.1s ease-out forwards; }
  `;
  document.head.appendChild(style);
})();

// ------------------------------------------------------------------------
// POMOCNIKI V16.0: BLOKADA KLIKU, COMBO, DOGRYWKA, 50% PULI Z LEKCJI
// ------------------------------------------------------------------------
function lockQuestionInputBriefly(ms = 650) {
  state.inputLockedUntil = Date.now() + ms;
}

function isQuestionInputLocked() {
  return Boolean(state.inputLockedUntil && Date.now() < state.inputLockedUntil);
}

function resetRoundCombo() {
  state.roundCombo = 0;
}

function isAnyBossBattleMode() {
  return Boolean(state.isCoopDragonMode || state.isSoloDragonMode || state.isRobotBossMode);
}

function isCoopBrothersMode() {
  return Boolean(state.isCoopDragonMode || state.isRobotBossMode || state.profile === "duel");
}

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
  if (!alreadyIn && state.rematchQueue.length < 4) {
    state.rematchQueue.push(q);
  }
}

function recordRobotBossMistake(q) {
  if (!q || !q.en || !state.isRobotBossMode) return;
  if (!Array.isArray(state.robotMistakes)) state.robotMistakes = [];
  const key = String(q.en).trim().toLowerCase();
  if (!state.robotMistakes.some(m => String(m.en || "").trim().toLowerCase() === key)) {
    state.robotMistakes.push({ en: q.en, pl: q.pl || "", icon: q.icon || "⭐" });
  }
}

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

// 50% opcji z macierzystej lekcji w trybach mieszanych (Sprawdzian, Smok, Robot, VS, Trudne)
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
  const sameLessonRaw = nativeLesson
    ? getVisibleLessonItems(nativeLesson.items || [], true, nativeLesson.id).filter(filterFn)
    : [];

  const isTataCtx = isBrothersTestSandbox();
  const otherLessonsRaw = [];
  state.lessons.filter(l => !l.testOnly || isTataCtx).forEach(l => {
    if (l.type === "memory_game" || l.type === "mic_only" || l.id === "days_of_week") return;
    if (!isAudioMode && (l.type === "prepositions" || l.audioQuizOnly)) return;
    if (l.id === nativeId) return;
    getVisibleLessonItems(l.items || [], true, l.id).forEach(it => {
      if (filterFn(it)) otherLessonsRaw.push(it);
    });
  });

  const neededTotalDistractors = Math.max(1, numChoices - 1);
  const chosenDistractors = [];

  const pushUniqueFrom = (sourceArr, maxToAdd) => {
    for (const it of shuffleArray(sourceArr)) {
      if (chosenDistractors.length >= maxToAdd) break;
      const k = String(it.en || "").trim().toLowerCase();
      if (k && !seenEn.has(k)) {
        seenEn.add(k);
        chosenDistractors.push(it);
      }
    }
  };

  if (isMixedMode && nativeLesson) {
    // Dokładnie połowa wszystkich kafelków na ekranie z danej lekcji (np. 4 opcje -> q + 1 z tej samej + 2 z innych; 6 opcji -> q + 2 z tej samej + 3 z innych)
    const sameLessonDistractorsTarget = Math.max(1, Math.floor(numChoices / 2) - 1);
    pushUniqueFrom(sameLessonRaw, sameLessonDistractorsTarget);
    pushUniqueFrom(otherLessonsRaw, neededTotalDistractors);
    if (chosenDistractors.length < neededTotalDistractors) {
      pushUniqueFrom(sameLessonRaw, neededTotalDistractors);
    }
  } else {
    pushUniqueFrom(sameLessonRaw, neededTotalDistractors);
    if (chosenDistractors.length < neededTotalDistractors) {
      pushUniqueFrom(otherLessonsRaw, neededTotalDistractors);
    }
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
  if (cCard) {
    cCard.classList.add("ring-4", "ring-emerald-500", "bg-emerald-100", "border-emerald-500", "animate-pulse");
  }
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
  const isIgor = isSoloDragon ? (activeSoloKey === "igor" || (activeSoloKey === "tata" && state.tataPreviewAsIgor)) : (state.duelTurn === "igor");
  const heroKey = isSoloDragon ? activeSoloKey : (isIgor ? "igor" : "hubert");
  const heroName = PROFILE_META[heroKey] ? PROFILE_META[heroKey].name : (isIgor ? "IGOR" : "HUBERT");
  const heroGenitive = heroKey === "igor" ? "Igora" : (heroKey === "hubert" ? "Huberta" : "Taty");
  const defenderKey = isIgor ? "hubert" : "igor";
  const defenderName = isIgor ? "HUBERT" : "IGOR";
  const defenderGenitive = isIgor ? "Huberta" : "Igora";

  let startHp, endHp, maxTargetHp, startHearts, endHearts, stageSpriteHtml, initialBadge, targetBarLabel, bottomLabel, initialNote;

  if (isDuel) {
    if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    maxTargetHp = dvb.maxHp || 7;
    endHp = dvb[`${defenderKey}Hp`];
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;

    const endHeroHp = dvb[`${heroKey}Hp`];
    const startHeroHp = !isHit ? Math.min(maxTargetHp, endHeroHp + 1) : endHeroHp;
    startHearts = formatHeartsHtml(startHeroHp, maxTargetHp);
    endHearts = formatHeartsHtml(endHeroHp, maxTargetHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="select-none dragon-fs-appear flex flex-col items-center">${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(defenderKey, 136) : ""}<span class="mt-1 px-3 py-0.5 rounded-full bg-white/15 text-xs font-extrabold tracking-wide">${defenderName}</span></div>`;
    initialBadge = `⚔️ POJEDYNEK BRACI: ${heroName} VS ${defenderName}!`;
    targetBarLabel = `🧑 Życie: ${defenderName}`;
    bottomLabel = `Życie: ${heroName}`;
    initialNote = isHit ? `⚔️ ${heroName} szykuje atak!` : `⚡ ${defenderName} szykuje kontratak!`;
    if (typeof playEffect === "function") playEffect("beep");
  } else if (isRobot) {
    const db = state.dragonBattle || { dragonHp: 20, maxDragonHp: 20, teamHp: 5, maxTeamHp: 5 };
    maxTargetHp = db.maxDragonHp;
    endHp = db.dragonHp;
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;

    const endTeamHp = db.teamHp;
    const startTeamHp = !isHit ? Math.min(db.maxTeamHp, endTeamHp + 1) : endTeamHp;
    startHearts = formatHeartsHtml(startTeamHp, db.maxTeamHp);
    endHearts = formatHeartsHtml(endTeamHp, db.maxTeamHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="text-[126px] leading-none select-none dragon-fs-appear">🤖</div>`;
    initialBadge = `🤖⚡ POTĘŻNY ROBOT URUCHAMIA SYSTEMY!`;
    targetBarLabel = `🤖 Pancerz Robota`;
    bottomLabel = `Życie Braci`;
    initialNote = isHit ? `⚡ ${heroName} ładuje impuls EMP!` : `🚨 Uwaga! Robot ładuje laser!`;
    if (typeof playEffect === "function") playEffect("robot_alarm");
  } else {
    const db = state.dragonBattle || { dragonHp: 10, maxDragonHp: 10, teamHp: 4, maxTeamHp: 4 };
    maxTargetHp = db.maxDragonHp;
    endHp = db.dragonHp;
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;

    const endTeamHp = db.teamHp;
    const startTeamHp = !isHit ? Math.min(db.maxTeamHp, endTeamHp + 1) : endTeamHp;
    startHearts = formatHeartsHtml(startTeamHp, db.maxTeamHp);
    endHearts = formatHeartsHtml(endTeamHp, db.maxTeamHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="text-[126px] leading-none select-none dragon-fs-appear">🐉</div>`;
    initialBadge = isSoloDragon ? `🐉 SMOK SOLO WYZYWA ${heroGenitive.toUpperCase()}!` : `🐉 GROŹNY SMOK POJAWIA SIĘ NA ARENIE!`;
    targetBarLabel = `🐉 Życie Smoka`;
    bottomLabel = isSoloDragon ? `Życie: ${heroName}` : `Życie Braci`;
    initialNote = isHit ? `🛡️ ${heroName} szykuje atak!` : `⚠️ Uwaga! Smok bierze oddech!`;
    if (typeof playEffect === "function") playEffect("dragon_roar");
  }

  const startPct = Math.max(0, Math.round((startHp / maxTargetHp) * 100));
  const endPct = Math.max(0, Math.round((endHp / maxTargetHp) * 100));

  const initOverlayBg = isRobot
    ? "bg-gradient-to-b from-slate-950/95 via-cyan-950/92 to-indigo-950/96"
    : "bg-gradient-to-b from-slate-950/94 via-purple-950/90 to-slate-950/96";
  const initBorder = isRobot ? "border-cyan-400" : "border-amber-400";
  const initBadgeBg = isRobot ? "bg-cyan-400 text-slate-950" : "bg-amber-400 text-slate-950";
  const hpBarGrad = isRobot
    ? "from-cyan-400 via-sky-500 to-indigo-500"
    : "from-red-500 via-amber-400 to-emerald-400";

  ov.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm ${initOverlayBg} transition-colors duration-500`;

  ov.innerHTML = `
    <div id="dragonFsCard" class="max-w-md w-full rounded-3xl border-4 ${initBorder} bg-slate-900/90 p-5 text-center text-white shadow-2xl relative overflow-hidden transition-colors duration-500">
      <div id="dragonFsBadge" class="inline-block px-4 py-1.5 rounded-full font-extrabold text-xs uppercase tracking-wider mb-3 ${initBadgeBg}">
        ${initialBadge}
      </div>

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
      </div>

      <div class="flex items-center justify-between bg-black/45 rounded-2xl p-2.5 border border-white/15">
        <div class="flex items-center gap-2">
          ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(heroKey, 48) : ""}
          <div class="text-left">
            <div class="text-[10px] font-bold text-slate-300 uppercase">${bottomLabel}</div>
            <div id="dragonFsHearts" class="text-base tracking-wider transition-all duration-500">${startHearts}</div>
          </div>
        </div>
        <div id="dragonFsActionNote" class="text-xs font-extrabold ${isRobot ? 'text-cyan-300' : 'text-amber-300'}">
          ${initialNote}
        </div>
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
      currentOv.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-colors duration-300 ${
        isHit
          ? "bg-gradient-to-b from-cyan-950/95 via-sky-900/92 to-slate-950/96"
          : "bg-gradient-to-b from-red-950/96 via-fuchsia-950/94 to-black/96 dragon-fs-shake"
      }`;
    } else {
      currentOv.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-colors duration-300 ${
        isHit
          ? "bg-gradient-to-b from-red-950/94 via-rose-900/90 to-slate-950/96"
          : "bg-gradient-to-b from-red-900/96 via-orange-950/94 to-black/96 dragon-fs-shake"
      }`;
    }

    const card = document.getElementById("dragonFsCard");
    const badge = document.getElementById("dragonFsBadge");
    const sprite = document.getElementById("dragonFsSprite");
    const weaponFx = document.getElementById("dragonFsWeaponFx");
    const actionNote = document.getElementById("dragonFsActionNote");

    if (card) {
      card.className = `max-w-md w-full rounded-3xl border-4 ${
        isRobot
          ? (isHit ? "border-cyan-400 bg-sky-950/90" : "border-fuchsia-500 bg-rose-950/92")
          : (isHit ? "border-amber-400 bg-rose-950/90" : "border-red-500 bg-red-950/92")
      } p-5 text-center text-white shadow-2xl relative overflow-hidden transition-colors duration-300`;
    }
    if (badge) {
      badge.className = `inline-block px-4 py-1.5 rounded-full font-extrabold text-xs uppercase tracking-wider mb-3 ${
        isHit ? "bg-emerald-500 text-slate-950" : "bg-red-600 text-white animate-pulse"
      }`;
      badge.textContent = isDuel
        ? (isHit ? `⚔️ TRAFIENIE! ${heroName} UDERZA ${defenderGenitive.toUpperCase()}!` : `⚡ KONTRATAK! ${defenderName} TRAFIA ${heroGenitive.toUpperCase()}!`)
        : isRobot
          ? (isHit ? `⚡💥 ZWARCIE! ${heroName} USZKADZA ROBOTA!` : `🔴⚡ ROBOT STRZELA LASEREM W DRUŻYNĘ!`)
          : (isHit ? `⚔️ TRAFIENIE! ${heroName} UDERZA W SMOKA!` : `🔥 SMOK ZIONIE OGNIEM!`);
    }
    if (sprite) {
      sprite.classList.remove("dragon-fs-appear");
      if (isRobot) sprite.classList.add(isHit ? "robot-fs-spark-hit" : "robot-fs-laser-beam");
      else sprite.classList.add(isHit ? "dragon-fs-zoom-hit" : "dragon-fs-lunge-fire");
    }
    if (weaponFx) {
      const fxIcon = isRobot
        ? (isHit ? "⚡💥🔧" : "🔴⚡🔴")
        : (isHit ? "⚔️💥" : (isDuel ? "⚡💥" : "🔥🔥🔥"));
      weaponFx.innerHTML = `<span class="text-7xl dragon-weapon-slow">${fxIcon}</span>`;
    }
    if (actionNote) {
      actionNote.className = `text-xs font-extrabold ${isHit ? "text-emerald-300" : "text-rose-300"}`;
      actionNote.textContent = isDuel
        ? (isHit ? `-1 HP (${defenderName})!` : `-1 ❤️ (${heroName})!`)
        : isRobot
          ? (isHit ? "-1 HP Robota!" : "-1 ❤️ Drużyny!")
          : (isHit ? "-1 HP Smoka!" : (isSoloDragon ? `-1 ❤️ (${heroName})!` : "-1 ❤️ Drużyny!"));
    }
  }, 1450);

  window._dragonHpAnimTimer = setTimeout(() => {
    const bar = document.getElementById("dragonFsHpBar");
    const hpTxt = document.getElementById("dragonFsHpText");
    const heartsEl = document.getElementById("dragonFsHearts");
    if (bar) bar.style.width = `${endPct}%`;
    if (hpTxt) hpTxt.textContent = `${endHp} / ${maxTargetHp} HP`;
    if (heartsEl && !isHit) heartsEl.innerHTML = endHearts;
  }, 2050);

  window._dragonFsTimer = setTimeout(() => {
    hideDragonFullscreenClash();
  }, 4600);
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
  let animStarted = false;
  let nextQuestionTriggered = false;

  const isActiveBattle = () => (isAnyBossBattleMode() || state.profile === "duel") && state.roundIndex === capturedRoundIndex;

  const finishAndGoNext = () => {
    if (nextQuestionTriggered) return;
    nextQuestionTriggered = true;
    clearAllDragonBattleTimers();
    hideDragonFullscreenClash();
    if (isActiveBattle()) {
      advanceNextQuestion(true);
    }
  };

  const beginAnimationPhase = () => {
    if (animStarted) return;
    animStarted = true;
    clearTimeout(window._dragonSpeechGuardTimer);
    if (!isActiveBattle()) return;

    cancelAllSpeechAndTimers();
    triggerBattleAnimation(type, mode);

    window._dragonPostAnimTimer = setTimeout(() => {
      finishAndGoNext();
    }, 4650);
  };

  const segments = Array.isArray(speechPayload)
    ? speechPayload
    : (speechPayload ? [{ lang: "pl", text: speechPayload }] : []);

  if (typeof speakSequence === "function" && segments.length > 0) {
    speakSequence(segments, () => {
      beginAnimationPhase();
    });
  } else {
    beginAnimationPhase();
  }

  const guardMs = segments.length > 1 ? 10500 : 6500;
  window._dragonSpeechGuardTimer = setTimeout(() => {
    beginAnimationPhase();
  }, guardMs);

  window._dragonHardWatchdog = setTimeout(() => {
    finishAndGoNext();
  }, guardMs + 6000);
}

function playDragonAttackSequence(type, speechPayload) {
  playBattleAttackSequence(type, speechPayload, getActiveBattleModeName());
}

function renderTopGameBar(lesson) {
  const totalQ = state.roundQuestions.length;
  const isFlashcards = state.currentSubMode === "flashcards";
  let subModesHtml = "";

  if (!state.isExamMode && !state.isHardWordsMode && !isAnyBossBattleMode() && lesson && state.profile !== "duel") {
    const micBtn = `<button onclick="startLesson('${lesson.id}','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
    const flashBtn = `<button onclick="startFlashcards('${lesson.id}')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const audioOnlyBtn = (lesson.type !== "memory_game")
      ? `<button onclick="startLesson('${lesson.id}','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>`
      : "";
    const lettersBtn = (lesson.type !== "prepositions" && lesson.type !== "mic_only")
      ? `<button id="subModeBtn_letters_game" onclick="startLesson('${lesson.id}','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>`
      : "";
    const visualQuizBtn = !lesson.audioQuizOnly
      ? `<button onclick="startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>`
      : "";

    if (lesson.type === "prepositions") {
      subModesHtml = `<button onclick="startPrepositionExplain(state.lessons.find(l=>l.id==='prepositions'))" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_explain' ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-amber-100 border-amber-400 text-amber-900'}">🦉 Wyjaśnienie</button>` +
                     `<button onclick="startLesson('prepositions','prep_choose_word')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_choose_word' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">🤔 Słówka</button>` +
                     `<button onclick="startLesson('prepositions','prep_choose_pic')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_choose_pic' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">🖼️ Obrazki</button>` + audioOnlyBtn + flashBtn + micBtn;
    } else if (lesson.type === "vocab_and_shop") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn +
                     `<button id="subModeBtn_shop_cart_game" onclick="startLesson('${lesson.id}','shop_cart_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'shop_cart_game' ? 'bg-amber-500 text-white border-amber-600' : 'bg-amber-50 text-amber-900 border-amber-300'}">🛒 Koszyk</button>` +
                     `<button onclick="startLesson('${lesson.id}','shop_phrases_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'shop_phrases_game' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 text-emerald-900 border-emerald-300'}">👋 Zwroty</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "body_hurts") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn +
                     `<button id="subModeBtn_doctor_game" onclick="startLesson('${lesson.id}','doctor_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'doctor_game' ? 'bg-rose-500 text-white border-rose-600' : 'bg-rose-50 text-rose-900 border-rose-300'}">🩺 Mały Lekarz</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "jungle_animals") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn +
                     `<button id="subModeBtn_riddles_game" onclick="startLesson('${lesson.id}','riddles_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'riddles_game' ? 'bg-amber-500 text-white border-amber-600' : 'bg-amber-50 text-amber-900 border-amber-300'}">🕵️‍♂️ Zagadki Sówki</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "colors") {
      subModesHtml = flashBtn +
                     `<button onclick="startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Kolory</button>` +
                     audioOnlyBtn +
                     `<button id="subModeBtn_color_mix_game" onclick="startLesson('${lesson.id}','color_mix_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'color_mix_game' ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-900 border-indigo-300'}">🎨 Kolorowe Przedmioty</button>` + lettersBtn + micBtn;
    } else if (lesson.type === "mic_only") {
      subModesHtml = flashBtn + micBtn + audioOnlyBtn;
    } else {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn + lettersBtn + micBtn;
    }
  }

  const isSandbox = isBrothersTestSandbox();

  let bossHud = "";
  if (state.isRobotBossMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const bossPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const rewardBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : "🎁 Nagroda: 🥈 Srebrna + 👑 Złota (1x dziennie)";
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-950 via-cyan-950 to-indigo-950 text-white border-4 border-cyan-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <span class="text-xl">👦🧑⚡</span>
            <div>
              <div class="text-[10px] font-bold text-cyan-300 uppercase">Życie Braci</div>
              <div class="text-sm tracking-widest">${hearts}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-400 text-slate-950' : 'bg-sky-500 text-white'}">
              Teraz walczy: ${state.duelTurn === 'igor' ? '👦 IGOR' : '🧑 HUBERT'}
            </div>
            <span class="text-[10px] font-bold text-cyan-200">${rewardBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <div class="text-right">
              <div class="text-[10px] font-bold text-cyan-300 uppercase">Potężny Robot (${db.dragonHp}/${db.maxDragonHp} HP)</div>
              <div class="w-28 sm:w-36 h-3 bg-slate-800 rounded-full overflow-hidden border border-cyan-400 mt-0.5">
                <div class="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 transition-all duration-500" style="width:${bossPct}%"></div>
              </div>
            </div>
            <span class="text-3xl inline-block">🤖</span>
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-cyan-100 bg-black/35 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>
    `;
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
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(profKey, 40) : ""}
            <div>
              <div class="text-[10px] font-bold text-emerald-300 uppercase">Życie: ${heroName}</div>
              <div class="text-sm tracking-widest">${hearts}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs bg-emerald-500 text-slate-950">
              🐉 SMOK SOLO • ${heroName}
            </div>
            <span class="text-[10px] font-bold text-amber-200">${chestBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <div class="text-right">
              <div class="text-[10px] font-bold text-rose-300 uppercase">Smok (${db.dragonHp}/${db.maxDragonHp} HP)</div>
              <div class="w-28 sm:w-32 h-3 bg-slate-700 rounded-full overflow-hidden border border-rose-400 mt-0.5">
                <div class="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500" style="width:${dragonPct}%"></div>
              </div>
            </div>
            <span class="text-3xl inline-block">🐉</span>
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>
    `;
  } else if (state.isCoopDragonMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const dragonPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const dailySt = getDailySpecialChestStatus("dragon");
    const chestBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : `Skrzynie dziś: ${dailySt.remaining}/${dailySt.limit}`;
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white border-4 border-amber-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <span class="text-xl">👦🧑🛡️</span>
            <div>
              <div class="text-[10px] font-bold text-amber-300 uppercase">Życie Braci</div>
              <div class="text-sm tracking-widest">${hearts}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-white'}">
              Teraz walczy: ${state.duelTurn === 'igor' ? '👦 IGOR' : '🧑 HUBERT'}
            </div>
            <span class="text-[10px] font-bold text-amber-200">${chestBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <div class="text-right">
              <div class="text-[10px] font-bold text-rose-300 uppercase">Groźny Smok (${db.dragonHp}/${db.maxDragonHp} HP)</div>
              <div class="w-28 sm:w-32 h-3 bg-slate-700 rounded-full overflow-hidden border border-rose-400 mt-0.5">
                <div class="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500" style="width:${dragonPct}%"></div>
              </div>
            </div>
            <span class="text-3xl inline-block">🐉</span>
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>
    `;
  }

  let duelBar = "";
  if (state.profile === "duel" && !isAnyBossBattleMode()) {
    if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7, statusText: "" };
    const duelDaily = getDailySpecialChestStatus("duel");
    const chestBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : `🎁 Skrzynie dziś: ${duelDaily.remaining}/${duelDaily.limit}`;
    duelBar = `
      <div id="duelBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-amber-950 via-purple-950 to-sky-950 text-white border-4 border-purple-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl ${state.duelTurn === 'igor' ? 'ring-2 ring-amber-400' : ''}">
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg('igor', 42) : ""}
            <div>
              <div class="text-xs font-extrabold text-amber-300">👦 IGOR (${state.duelScores.igor} pkt)</div>
              <div class="text-xs tracking-wider">${formatHeartsHtml(dvb.igorHp, dvb.maxHp)}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-white'}">
              ⚔️ Atakuje: ${state.duelTurn === 'igor' ? '👦 IGOR' : '🧑 HUBERT'}
            </div>
            <span class="text-[10px] font-bold text-purple-200">${chestBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl ${state.duelTurn === 'hubert' ? 'ring-2 ring-sky-400' : ''}">
            <div class="text-right">
              <div class="text-xs font-extrabold text-sky-300">🧑 HUBERT (${state.duelScores.hubert} pkt)</div>
              <div class="text-xs tracking-wider">${formatHeartsHtml(dvb.hubertHp, dvb.maxHp)}</div>
            </div>
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg('hubert', 42) : ""}
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${dvb.statusText}</div>
      </div>
    `;
  }

  let dotsHtml = "";
  const maxDots = state.isRobotBossMode ? 20 : ((isAnyBossBattleMode() || state.profile === "duel") ? 12 : totalQ);
  for (let i = 0; i < Math.min(totalQ, maxDots); i++) {
    let badgeTxt = `${i + 1}`; let bg = "bg-slate-200 text-slate-600 border-slate-300";
    if (i < state.roundIndex) {
      if (state.roundResults[i] === "correct") { bg = "bg-emerald-500 text-white border-emerald-600"; badgeTxt = "✓"; }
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

  const comboBadge = (state.roundCombo >= 2 && !isFlashcards && !state.isRematchPhase && state.profile !== "duel" && !isAnyBossBattleMode())
    ? `<span class="ml-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs shadow animate-pulse">🔥 Seria x${state.roundCombo}</span>`
    : "";

  const rightActionBtn = isFlashcards
    ? `<button onclick="startLesson('${lesson ? lesson.id : ''}')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
    : `<button onclick="advanceNextQuestion(true)" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Pomiń ⏭️</button>`;

  return `
    ${bossHud} ${duelBar} ${examBar} ${hardBar} ${rematchBar}
    <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-sky-200 flex flex-col gap-2 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5 items-center">${subModesHtml}${tataSwitchBar}</div>
        ${rightActionBtn}
      </div>
      ${!isFlashcards ? `
        <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
          <span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}${comboBadge}
        </div>
      ` : ""}
    </div>
  `;
}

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
      <p class="text-slate-700 font-bold text-sm md:text-base mb-4">
        Świetnie Ci poszło! Zanim odbierzesz puchar, spróbuj poprawić <strong>${plCount(count, "słówko", "słówka", "słówek")}</strong>, w których była mała pomyłka:
      </p>
      <div class="flex flex-wrap justify-center gap-2 mb-5">${wordsPreview}</div>
      <div class="flex flex-col gap-2.5">
        <button onclick="startRematchNow()" class="kid-card w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-lg shadow-lg">
          ▶️ Rozpocznij dogrywkę! (+1 ⭐ za poprawkę)
        </button>
        <button onclick="skipRematchToEnd()" class="kid-card w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">
          Pomiń dogrywkę i zobacz wynik ⏭️
        </button>
      </div>
    </div>
  `;

  speakSequence([
    { lang: "pl", text: `Świetna robota! Zanim odbierzesz puchar, zróbmy szybką dogrywkę! Poprawimy ${count === 1 ? "jedno pomylone słówko" : plCount(count, "pomylone słówko", "pomylone słówka", "pomylonych słówek")}! Kliknij Rozpocznij dogrywkę!` }
  ]);
}

function startRematchNow() {
  if (!Array.isArray(state.rematchQueue) || state.rematchQueue.length === 0) {
    return renderEndRoundScreen();
  }
  state._mainRoundSnapshot = {
    score: state.roundScore,
    total: state.roundQuestions.length,
    mistakes: state.roundMistakes,
    rematchCount: state.rematchQueue.length
  };
  const rematchList = [...state.rematchQueue];
  state.isRematchPhase = true;
  state._rematchQuestionsRef = rematchList;
  state.roundQuestions = rematchList;
  state.rematchQueue = [];
  state.roundIndex = 0;
  state.roundResults = [];
  state.roundScore = 0;
  state.roundMistakes = 0;
  state.roundCombo = 0;
  renderCurrentQuestion();
}

function skipRematchToEnd() {
  state.rematchQueue = [];
  state.isRematchPhase = false;
  state._rematchQuestionsRef = null;
  renderEndRoundScreen();
}

function renderCurrentQuestion() {
  clearAllDragonBattleTimers();
  cancelAllSpeechAndTimers();
  hideDragonFullscreenClash();

  if (state.isRematchPhase && state._rematchQuestionsRef !== state.roundQuestions) {
    state.isRematchPhase = false;
    state._rematchQuestionsRef = null;
    state._mainRoundSnapshot = null;
  }
  if (!state.isRematchPhase && state.roundIndex === 0 && state.roundResults.length === 0 && state.roundScore === 0 && state.roundMistakes === 0) {
    state.roundCombo = 0;
    state.roundBonusStars = 0;
    state.rematchQueue = [];
    state._mainRoundSnapshot = null;
  }

  state.answeredCurrent = false;
  state.currentQuestionMistakes = 0;
  state.riddleHintShown = false;
  state.riddleHintStep = 0;

  if (isAnyBossBattleMode() && (state.dragonBattle.dragonHp <= 0 || state.dragonBattle.teamHp <= 0)) {
    return renderEndRoundScreen();
  }
  if (state.profile === "duel" && state.duelBattle && (state.duelBattle.igorHp <= 0 || state.duelBattle.hubertHp <= 0)) {
    return renderEndRoundScreen();
  }
  if (state.roundIndex >= state.roundQuestions.length) {
    if (!state.isRematchPhase && !state.isExamMode && !isAnyBossBattleMode() && state.profile !== "duel" && Array.isArray(state.rematchQueue) && state.rematchQueue.length > 0) {
      return renderRematchIntroScreen();
    }
    return renderEndRoundScreen();
  }

  if ((state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode) && state.duelReadyWaiting) {
    const isIgor = state.duelTurn === "igor";
    const mc = document.getElementById("mainContainer");
    if (!mc) return;
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    const modeSubHtml = state.isRobotBossMode
      ? `<p class="text-sm font-bold text-slate-700 mb-5">🤖 Potężny Robot ma jeszcze <strong>${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP</strong> • Drużyna: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>`
      : state.isCoopDragonMode
        ? `<p class="text-sm font-bold text-slate-700 mb-5">🐉 Smok ma jeszcze <strong>${state.dragonBattle.dragonHp} HP</strong> • Drużyna: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>`
        : `<div class="mb-5 w-full space-y-2">
            <div class="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-extrabold text-xs">Pytanie ${state.roundIndex + 1} z 12</div>
            <div class="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-800">
              <div class="px-3 py-1.5 rounded-2xl bg-white border-2 border-amber-300 shadow-sm flex items-center gap-1.5">
                <span>👦 IGOR:</span> ${formatHeartsHtml(dvb.igorHp, dvb.maxHp)}
              </div>
              <div class="px-3 py-1.5 rounded-2xl bg-white border-2 border-sky-300 shadow-sm flex items-center gap-1.5">
                <span>🧑 HUBERT:</span> ${formatHeartsHtml(dvb.hubertHp, dvb.maxHp)}
              </div>
            </div>
          </div>`;
    mc.innerHTML = `
      <div class="bg-white rounded-3xl shadow-xl border-4 ${isIgor ? 'border-amber-400 bg-amber-50' : 'border-sky-400 bg-sky-50'} p-6 text-center max-w-xl mx-auto flex flex-col items-center">
        ${renderBoyAvatarSvg(isIgor ? 'igor' : 'hubert', 115)}
        <h2 class="text-3xl font-extrabold mt-3 mb-2 text-slate-900">Teraz kolej: ${isIgor ? 'IGOR' : 'HUBERT'}!</h2>
        ${modeSubHtml}
        <button onclick="state.duelReadyWaiting=false;renderCurrentQuestion();" class="w-full py-4 rounded-2xl ${isIgor ? 'bg-amber-500 hover:bg-amber-600' : 'bg-sky-600 hover:bg-sky-700'} text-white font-extrabold text-xl shadow-lg">▶️ Gotowy do akcji!</button>
      </div>
    `;
    speakSequence([{ lang: "pl", text: `Teraz kolej ${isIgor ? 'Igora' : 'Huberta'}!` }]);
    return;
  }

  const q = state.roundQuestions[state.roundIndex];
  if (typeof normalizeCustomIconForWord === "function") {
    normalizeCustomIconForWord(q, false);
  }
  if (typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)) {
    q.audioOnly = true;
    q._audioOnlyQuestion = true;
  }

  const isBossMic = isAnyBossBattleMode() && Boolean(q._dragonMicQuestion);
  const isInlineMic = Boolean(q._inlineMicQuestion) && !state.isRematchPhase && state.profile !== "duel";
  const activeMode = (isBossMic || isInlineMic)
    ? "mic_game"
    : (state.isExamMode && q._examModeType ? q._examModeType : state.currentSubMode);

  const lesson = state.lessons.find(l => l.id === state.currentLessonId) || { id: "mix", type: "vocab", items: state.roundQuestions };

  if (activeMode === "mic_game" && typeof renderMicGame === "function") return renderMicGame(lesson);

  if (q._audioOnlyQuestion || q.audioOnly || activeMode === "audio_only_quiz") {
    return renderAudioOnlyQuiz(lesson);
  }

  if (activeMode === "letters_game") {
    const rawTarget = (q.en || "").trim().toUpperCase();
    if (window._letterTargetWord !== rawTarget) {
      window._letterTargetWord = "";
      window._letterRoundIdx = -1;
    }
    if (typeof renderLettersGame === "function") return renderLettersGame(lesson);
  }

  if (activeMode === "prep_explain" && typeof startPrepositionExplain === "function") return startPrepositionExplain(lesson);
  if (activeMode === "prep_choose_word" && typeof renderPrepChooseWord === "function") return renderPrepChooseWord(lesson);
  if (activeMode === "prep_choose_pic" && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);

  if (q.prep && q.container && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);
  if (q.colorEn && q.objEn) return renderColorMixGame(lesson);

  if (activeMode === "shop_cart_game") return renderShopCartGame(lesson);
  if (activeMode === "doctor_game") return renderDoctorGame(lesson);
  if (activeMode === "riddles_game") return renderRiddlesGame(lesson);
  if (activeMode === "color_mix_game") return renderColorMixGame(lesson);

  renderUniversalVisualQuiz(lesson);
}
// === KONIEC CZĘŚCI 1/2 PLIKU 07-games-core.js ===
/* ============================================================================
   PLIK: js/07-games-core.js (CZĘŚĆ 1/2)
   SMOK SOLO, SMOK WE DWÓCH, POTĘŻNY ROBOT (20 HP), POJEDYNEK, 50% PULI Z LEKCJI (V16.0)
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
    .dragon-fs-appear { animation: dragonStageAppear 1.35s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-zoom-hit { animation: dragonClashZoomHit 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-lunge-fire { animation: dragonClashLungeFire 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .robot-fs-spark-hit { animation: robotClashSparkHit 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .robot-fs-laser-beam { animation: robotClashLaserBeam 2.3s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
    .dragon-fs-shake { animation: dragonOverlayShake 1.7s ease-in-out; }
    .dragon-weapon-slow { animation: dragonWeaponSlow 2.1s ease-out forwards; }
  `;
  document.head.appendChild(style);
})();

// ------------------------------------------------------------------------
// POMOCNIKI V16.0: BLOKADA KLIKU, COMBO, DOGRYWKA, 50% PULI Z LEKCJI
// ------------------------------------------------------------------------
function lockQuestionInputBriefly(ms = 650) {
  state.inputLockedUntil = Date.now() + ms;
}

function isQuestionInputLocked() {
  return Boolean(state.inputLockedUntil && Date.now() < state.inputLockedUntil);
}

function resetRoundCombo() {
  state.roundCombo = 0;
}

function isAnyBossBattleMode() {
  return Boolean(state.isCoopDragonMode || state.isSoloDragonMode || state.isRobotBossMode);
}

function isCoopBrothersMode() {
  return Boolean(state.isCoopDragonMode || state.isRobotBossMode || state.profile === "duel");
}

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
  if (!alreadyIn && state.rematchQueue.length < 4) {
    state.rematchQueue.push(q);
  }
}

function recordRobotBossMistake(q) {
  if (!q || !q.en || !state.isRobotBossMode) return;
  if (!Array.isArray(state.robotMistakes)) state.robotMistakes = [];
  const key = String(q.en).trim().toLowerCase();
  if (!state.robotMistakes.some(m => String(m.en || "").trim().toLowerCase() === key)) {
    state.robotMistakes.push({ en: q.en, pl: q.pl || "", icon: q.icon || "⭐" });
  }
}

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

// 50% opcji z macierzystej lekcji w trybach mieszanych (Sprawdzian, Smok, Robot, VS, Trudne)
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
  const sameLessonRaw = nativeLesson
    ? getVisibleLessonItems(nativeLesson.items || [], true, nativeLesson.id).filter(filterFn)
    : [];

  const isTataCtx = isBrothersTestSandbox();
  const otherLessonsRaw = [];
  state.lessons.filter(l => !l.testOnly || isTataCtx).forEach(l => {
    if (l.type === "memory_game" || l.type === "mic_only" || l.id === "days_of_week") return;
    if (!isAudioMode && (l.type === "prepositions" || l.audioQuizOnly)) return;
    if (l.id === nativeId) return;
    getVisibleLessonItems(l.items || [], true, l.id).forEach(it => {
      if (filterFn(it)) otherLessonsRaw.push(it);
    });
  });

  const neededTotalDistractors = Math.max(1, numChoices - 1);
  const chosenDistractors = [];

  const pushUniqueFrom = (sourceArr, maxToAdd) => {
    for (const it of shuffleArray(sourceArr)) {
      if (chosenDistractors.length >= maxToAdd) break;
      const k = String(it.en || "").trim().toLowerCase();
      if (k && !seenEn.has(k)) {
        seenEn.add(k);
        chosenDistractors.push(it);
      }
    }
  };

  if (isMixedMode && nativeLesson) {
    // Dokładnie połowa wszystkich kafelków na ekranie z danej lekcji (np. 4 opcje -> q + 1 z tej samej + 2 z innych; 6 opcji -> q + 2 z tej samej + 3 z innych)
    const sameLessonDistractorsTarget = Math.max(1, Math.floor(numChoices / 2) - 1);
    pushUniqueFrom(sameLessonRaw, sameLessonDistractorsTarget);
    pushUniqueFrom(otherLessonsRaw, neededTotalDistractors);
    if (chosenDistractors.length < neededTotalDistractors) {
      pushUniqueFrom(sameLessonRaw, neededTotalDistractors);
    }
  } else {
    pushUniqueFrom(sameLessonRaw, neededTotalDistractors);
    if (chosenDistractors.length < neededTotalDistractors) {
      pushUniqueFrom(otherLessonsRaw, neededTotalDistractors);
    }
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
  if (cCard) {
    cCard.classList.add("ring-4", "ring-emerald-500", "bg-emerald-100", "border-emerald-500", "animate-pulse");
  }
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
  const isIgor = isSoloDragon ? (activeSoloKey === "igor" || (activeSoloKey === "tata" && state.tataPreviewAsIgor)) : (state.duelTurn === "igor");
  const heroKey = isSoloDragon ? activeSoloKey : (isIgor ? "igor" : "hubert");
  const heroName = PROFILE_META[heroKey] ? PROFILE_META[heroKey].name : (isIgor ? "IGOR" : "HUBERT");
  const heroGenitive = heroKey === "igor" ? "Igora" : (heroKey === "hubert" ? "Huberta" : "Taty");
  const defenderKey = isIgor ? "hubert" : "igor";
  const defenderName = isIgor ? "HUBERT" : "IGOR";
  const defenderGenitive = isIgor ? "Huberta" : "Igora";

  let startHp, endHp, maxTargetHp, startHearts, endHearts, stageSpriteHtml, initialBadge, targetBarLabel, bottomLabel, initialNote;

  if (isDuel) {
    if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    maxTargetHp = dvb.maxHp || 7;
    endHp = dvb[`${defenderKey}Hp`];
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;

    const endHeroHp = dvb[`${heroKey}Hp`];
    const startHeroHp = !isHit ? Math.min(maxTargetHp, endHeroHp + 1) : endHeroHp;
    startHearts = formatHeartsHtml(startHeroHp, maxTargetHp);
    endHearts = formatHeartsHtml(endHeroHp, maxTargetHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="select-none dragon-fs-appear flex flex-col items-center">${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(defenderKey, 136) : ""}<span class="mt-1 px-3 py-0.5 rounded-full bg-white/15 text-xs font-extrabold tracking-wide">${defenderName}</span></div>`;
    initialBadge = `⚔️ POJEDYNEK BRACI: ${heroName} VS ${defenderName}!`;
    targetBarLabel = `🧑 Życie: ${defenderName}`;
    bottomLabel = `Życie: ${heroName}`;
    initialNote = isHit ? `⚔️ ${heroName} szykuje atak!` : `⚡ ${defenderName} szykuje kontratak!`;
    if (typeof playEffect === "function") playEffect("beep");
  } else if (isRobot) {
    const db = state.dragonBattle || { dragonHp: 20, maxDragonHp: 20, teamHp: 5, maxTeamHp: 5 };
    maxTargetHp = db.maxDragonHp;
    endHp = db.dragonHp;
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;

    const endTeamHp = db.teamHp;
    const startTeamHp = !isHit ? Math.min(db.maxTeamHp, endTeamHp + 1) : endTeamHp;
    startHearts = formatHeartsHtml(startTeamHp, db.maxTeamHp);
    endHearts = formatHeartsHtml(endTeamHp, db.maxTeamHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="text-[126px] leading-none select-none dragon-fs-appear">🤖</div>`;
    initialBadge = `🤖⚡ POTĘŻNY ROBOT URUCHAMIA SYSTEMY!`;
    targetBarLabel = `🤖 Pancerz Robota`;
    bottomLabel = `Życie Braci`;
    initialNote = isHit ? `⚡ ${heroName} ładuje impuls EMP!` : `🚨 Uwaga! Robot ładuje laser!`;
    if (typeof playEffect === "function") playEffect("robot_alarm");
  } else {
    const db = state.dragonBattle || { dragonHp: 10, maxDragonHp: 10, teamHp: 4, maxTeamHp: 4 };
    maxTargetHp = db.maxDragonHp;
    endHp = db.dragonHp;
    startHp = isHit ? Math.min(maxTargetHp, endHp + 1) : endHp;

    const endTeamHp = db.teamHp;
    const startTeamHp = !isHit ? Math.min(db.maxTeamHp, endTeamHp + 1) : endTeamHp;
    startHearts = formatHeartsHtml(startTeamHp, db.maxTeamHp);
    endHearts = formatHeartsHtml(endTeamHp, db.maxTeamHp);

    stageSpriteHtml = `<div id="dragonFsSprite" class="text-[126px] leading-none select-none dragon-fs-appear">🐉</div>`;
    initialBadge = isSoloDragon ? `🐉 SMOK SOLO WYZYWA ${heroGenitive.toUpperCase()}!` : `🐉 GROŹNY SMOK POJAWIA SIĘ NA ARENIE!`;
    targetBarLabel = `🐉 Życie Smoka`;
    bottomLabel = isSoloDragon ? `Życie: ${heroName}` : `Życie Braci`;
    initialNote = isHit ? `🛡️ ${heroName} szykuje atak!` : `⚠️ Uwaga! Smok bierze oddech!`;
    if (typeof playEffect === "function") playEffect("dragon_roar");
  }

  const startPct = Math.max(0, Math.round((startHp / maxTargetHp) * 100));
  const endPct = Math.max(0, Math.round((endHp / maxTargetHp) * 100));

  const initOverlayBg = isRobot
    ? "bg-gradient-to-b from-slate-950/95 via-cyan-950/92 to-indigo-950/96"
    : "bg-gradient-to-b from-slate-950/94 via-purple-950/90 to-slate-950/96";
  const initBorder = isRobot ? "border-cyan-400" : "border-amber-400";
  const initBadgeBg = isRobot ? "bg-cyan-400 text-slate-950" : "bg-amber-400 text-slate-950";
  const hpBarGrad = isRobot
    ? "from-cyan-400 via-sky-500 to-indigo-500"
    : "from-red-500 via-amber-400 to-emerald-400";

  ov.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm ${initOverlayBg} transition-colors duration-500`;

  ov.innerHTML = `
    <div id="dragonFsCard" class="max-w-md w-full rounded-3xl border-4 ${initBorder} bg-slate-900/90 p-5 text-center text-white shadow-2xl relative overflow-hidden transition-colors duration-500">
      <div id="dragonFsBadge" class="inline-block px-4 py-1.5 rounded-full font-extrabold text-xs uppercase tracking-wider mb-3 ${initBadgeBg}">
        ${initialBadge}
      </div>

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
      </div>

      <div class="flex items-center justify-between bg-black/45 rounded-2xl p-2.5 border border-white/15">
        <div class="flex items-center gap-2">
          ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(heroKey, 48) : ""}
          <div class="text-left">
            <div class="text-[10px] font-bold text-slate-300 uppercase">${bottomLabel}</div>
            <div id="dragonFsHearts" class="text-base tracking-wider transition-all duration-500">${startHearts}</div>
          </div>
        </div>
        <div id="dragonFsActionNote" class="text-xs font-extrabold ${isRobot ? 'text-cyan-300' : 'text-amber-300'}">
          ${initialNote}
        </div>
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
      currentOv.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-colors duration-300 ${
        isHit
          ? "bg-gradient-to-b from-cyan-950/95 via-sky-900/92 to-slate-950/96"
          : "bg-gradient-to-b from-red-950/96 via-fuchsia-950/94 to-black/96 dragon-fs-shake"
      }`;
    } else {
      currentOv.className = `fixed inset-0 z-[70] flex flex-col items-center justify-center p-4 backdrop-blur-sm transition-colors duration-300 ${
        isHit
          ? "bg-gradient-to-b from-red-950/94 via-rose-900/90 to-slate-950/96"
          : "bg-gradient-to-b from-red-900/96 via-orange-950/94 to-black/96 dragon-fs-shake"
      }`;
    }

    const card = document.getElementById("dragonFsCard");
    const badge = document.getElementById("dragonFsBadge");
    const sprite = document.getElementById("dragonFsSprite");
    const weaponFx = document.getElementById("dragonFsWeaponFx");
    const actionNote = document.getElementById("dragonFsActionNote");

    if (card) {
      card.className = `max-w-md w-full rounded-3xl border-4 ${
        isRobot
          ? (isHit ? "border-cyan-400 bg-sky-950/90" : "border-fuchsia-500 bg-rose-950/92")
          : (isHit ? "border-amber-400 bg-rose-950/90" : "border-red-500 bg-red-950/92")
      } p-5 text-center text-white shadow-2xl relative overflow-hidden transition-colors duration-300`;
    }
    if (badge) {
      badge.className = `inline-block px-4 py-1.5 rounded-full font-extrabold text-xs uppercase tracking-wider mb-3 ${
        isHit ? "bg-emerald-500 text-slate-950" : "bg-red-600 text-white animate-pulse"
      }`;
      badge.textContent = isDuel
        ? (isHit ? `⚔️ TRAFIENIE! ${heroName} UDERZA ${defenderGenitive.toUpperCase()}!` : `⚡ KONTRATAK! ${defenderName} TRAFIA ${heroGenitive.toUpperCase()}!`)
        : isRobot
          ? (isHit ? `⚡💥 ZWARCIE! ${heroName} USZKADZA ROBOTA!` : `🔴⚡ ROBOT STRZELA LASEREM W DRUŻYNĘ!`)
          : (isHit ? `⚔️ TRAFIENIE! ${heroName} UDERZA W SMOKA!` : `🔥 SMOK ZIONIE OGNIEM!`);
    }
    if (sprite) {
      sprite.classList.remove("dragon-fs-appear");
      if (isRobot) sprite.classList.add(isHit ? "robot-fs-spark-hit" : "robot-fs-laser-beam");
      else sprite.classList.add(isHit ? "dragon-fs-zoom-hit" : "dragon-fs-lunge-fire");
    }
    if (weaponFx) {
      const fxIcon = isRobot
        ? (isHit ? "⚡💥🔧" : "🔴⚡🔴")
        : (isHit ? "⚔️💥" : (isDuel ? "⚡💥" : "🔥🔥🔥"));
      weaponFx.innerHTML = `<span class="text-7xl dragon-weapon-slow">${fxIcon}</span>`;
    }
    if (actionNote) {
      actionNote.className = `text-xs font-extrabold ${isHit ? "text-emerald-300" : "text-rose-300"}`;
      actionNote.textContent = isDuel
        ? (isHit ? `-1 HP (${defenderName})!` : `-1 ❤️ (${heroName})!`)
        : isRobot
          ? (isHit ? "-1 HP Robota!" : "-1 ❤️ Drużyny!")
          : (isHit ? "-1 HP Smoka!" : (isSoloDragon ? `-1 ❤️ (${heroName})!` : "-1 ❤️ Drużyny!"));
    }
  }, 1450);

  window._dragonHpAnimTimer = setTimeout(() => {
    const bar = document.getElementById("dragonFsHpBar");
    const hpTxt = document.getElementById("dragonFsHpText");
    const heartsEl = document.getElementById("dragonFsHearts");
    if (bar) bar.style.width = `${endPct}%`;
    if (hpTxt) hpTxt.textContent = `${endHp} / ${maxTargetHp} HP`;
    if (heartsEl && !isHit) heartsEl.innerHTML = endHearts;
  }, 2050);

  window._dragonFsTimer = setTimeout(() => {
    hideDragonFullscreenClash();
  }, 4600);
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
  let animStarted = false;
  let nextQuestionTriggered = false;

  const isActiveBattle = () => (isAnyBossBattleMode() || state.profile === "duel") && state.roundIndex === capturedRoundIndex;

  const finishAndGoNext = () => {
    if (nextQuestionTriggered) return;
    nextQuestionTriggered = true;
    clearAllDragonBattleTimers();
    hideDragonFullscreenClash();
    if (isActiveBattle()) {
      advanceNextQuestion(true);
    }
  };

  const beginAnimationPhase = () => {
    if (animStarted) return;
    animStarted = true;
    clearTimeout(window._dragonSpeechGuardTimer);
    if (!isActiveBattle()) return;

    cancelAllSpeechAndTimers();
    triggerBattleAnimation(type, mode);

    window._dragonPostAnimTimer = setTimeout(() => {
      finishAndGoNext();
    }, 4650);
  };

  const segments = Array.isArray(speechPayload)
    ? speechPayload
    : (speechPayload ? [{ lang: "pl", text: speechPayload }] : []);

  if (typeof speakSequence === "function" && segments.length > 0) {
    speakSequence(segments, () => {
      beginAnimationPhase();
    });
  } else {
    beginAnimationPhase();
  }

  const guardMs = segments.length > 1 ? 10500 : 6500;
  window._dragonSpeechGuardTimer = setTimeout(() => {
    beginAnimationPhase();
  }, guardMs);

  window._dragonHardWatchdog = setTimeout(() => {
    finishAndGoNext();
  }, guardMs + 6000);
}

function playDragonAttackSequence(type, speechPayload) {
  playBattleAttackSequence(type, speechPayload, getActiveBattleModeName());
}

function renderTopGameBar(lesson) {
  const totalQ = state.roundQuestions.length;
  const isFlashcards = state.currentSubMode === "flashcards";
  let subModesHtml = "";

  if (!state.isExamMode && !state.isHardWordsMode && !isAnyBossBattleMode() && lesson && state.profile !== "duel") {
    const micBtn = `<button onclick="startLesson('${lesson.id}','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
    const flashBtn = `<button onclick="startFlashcards('${lesson.id}')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const audioOnlyBtn = (lesson.type !== "memory_game")
      ? `<button onclick="startLesson('${lesson.id}','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>`
      : "";
    const lettersBtn = (lesson.type !== "prepositions" && lesson.type !== "mic_only")
      ? `<button id="subModeBtn_letters_game" onclick="startLesson('${lesson.id}','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>`
      : "";
    const visualQuizBtn = !lesson.audioQuizOnly
      ? `<button onclick="startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>`
      : "";

    if (lesson.type === "prepositions") {
      subModesHtml = `<button onclick="startPrepositionExplain(state.lessons.find(l=>l.id==='prepositions'))" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_explain' ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-amber-100 border-amber-400 text-amber-900'}">🦉 Wyjaśnienie</button>` +
                     `<button onclick="startLesson('prepositions','prep_choose_word')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_choose_word' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">🤔 Słówka</button>` +
                     `<button onclick="startLesson('prepositions','prep_choose_pic')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'prep_choose_pic' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">🖼️ Obrazki</button>` + audioOnlyBtn + flashBtn + micBtn;
    } else if (lesson.type === "vocab_and_shop") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn +
                     `<button id="subModeBtn_shop_cart_game" onclick="startLesson('${lesson.id}','shop_cart_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'shop_cart_game' ? 'bg-amber-500 text-white border-amber-600' : 'bg-amber-50 text-amber-900 border-amber-300'}">🛒 Koszyk</button>` +
                     `<button onclick="startLesson('${lesson.id}','shop_phrases_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'shop_phrases_game' ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-emerald-50 text-emerald-900 border-emerald-300'}">👋 Zwroty</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "body_hurts") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn +
                     `<button id="subModeBtn_doctor_game" onclick="startLesson('${lesson.id}','doctor_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'doctor_game' ? 'bg-rose-500 text-white border-rose-600' : 'bg-rose-50 text-rose-900 border-rose-300'}">🩺 Mały Lekarz</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "jungle_animals") {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn +
                     `<button id="subModeBtn_riddles_game" onclick="startLesson('${lesson.id}','riddles_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'riddles_game' ? 'bg-amber-500 text-white border-amber-600' : 'bg-amber-50 text-amber-900 border-amber-300'}">🕵️‍♂️ Zagadki Sówki</button>` + lettersBtn + micBtn;
    } else if (lesson.id === "colors") {
      subModesHtml = flashBtn +
                     `<button onclick="startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Kolory</button>` +
                     audioOnlyBtn +
                     `<button id="subModeBtn_color_mix_game" onclick="startLesson('${lesson.id}','color_mix_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'color_mix_game' ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-900 border-indigo-300'}">🎨 Kolorowe Przedmioty</button>` + lettersBtn + micBtn;
    } else if (lesson.type === "mic_only") {
      subModesHtml = flashBtn + micBtn + audioOnlyBtn;
    } else {
      subModesHtml = flashBtn + visualQuizBtn + audioOnlyBtn + lettersBtn + micBtn;
    }
  }

  const isSandbox = isBrothersTestSandbox();

  let bossHud = "";
  if (state.isRobotBossMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const bossPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const rewardBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : "🎁 Nagroda: 🥈 Srebrna + 👑 Złota (1x dziennie)";
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-950 via-cyan-950 to-indigo-950 text-white border-4 border-cyan-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <span class="text-xl">👦🧑⚡</span>
            <div>
              <div class="text-[10px] font-bold text-cyan-300 uppercase">Życie Braci</div>
              <div class="text-sm tracking-widest">${hearts}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-400 text-slate-950' : 'bg-sky-500 text-white'}">
              Teraz walczy: ${state.duelTurn === 'igor' ? '👦 IGOR' : '🧑 HUBERT'}
            </div>
            <span class="text-[10px] font-bold text-cyan-200">${rewardBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <div class="text-right">
              <div class="text-[10px] font-bold text-cyan-300 uppercase">Potężny Robot (${db.dragonHp}/${db.maxDragonHp} HP)</div>
              <div class="w-28 sm:w-36 h-3 bg-slate-800 rounded-full overflow-hidden border border-cyan-400 mt-0.5">
                <div class="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 transition-all duration-500" style="width:${bossPct}%"></div>
              </div>
            </div>
            <span class="text-3xl inline-block">🤖</span>
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-cyan-100 bg-black/35 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>
    `;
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
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(profKey, 40) : ""}
            <div>
              <div class="text-[10px] font-bold text-emerald-300 uppercase">Życie: ${heroName}</div>
              <div class="text-sm tracking-widest">${hearts}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs bg-emerald-500 text-slate-950">
              🐉 SMOK SOLO • ${heroName}
            </div>
            <span class="text-[10px] font-bold text-amber-200">${chestBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <div class="text-right">
              <div class="text-[10px] font-bold text-rose-300 uppercase">Smok (${db.dragonHp}/${db.maxDragonHp} HP)</div>
              <div class="w-28 sm:w-32 h-3 bg-slate-700 rounded-full overflow-hidden border border-rose-400 mt-0.5">
                <div class="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500" style="width:${dragonPct}%"></div>
              </div>
            </div>
            <span class="text-3xl inline-block">🐉</span>
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>
    `;
  } else if (state.isCoopDragonMode) {
    const db = state.dragonBattle;
    const hearts = formatHeartsHtml(db.teamHp, db.maxTeamHp);
    const dragonPct = Math.max(0, Math.round((db.dragonHp / db.maxDragonHp) * 100));
    const dailySt = getDailySpecialChestStatus("dragon");
    const chestBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : `Skrzynie dziś: ${dailySt.remaining}/${dailySt.limit}`;
    bossHud = `
      <div id="dragonBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-slate-900 via-rose-950 to-slate-900 text-white border-4 border-amber-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <span class="text-xl">👦🧑🛡️</span>
            <div>
              <div class="text-[10px] font-bold text-amber-300 uppercase">Życie Braci</div>
              <div class="text-sm tracking-widest">${hearts}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-white'}">
              Teraz walczy: ${state.duelTurn === 'igor' ? '👦 IGOR' : '🧑 HUBERT'}
            </div>
            <span class="text-[10px] font-bold text-amber-200">${chestBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl">
            <div class="text-right">
              <div class="text-[10px] font-bold text-rose-300 uppercase">Groźny Smok (${db.dragonHp}/${db.maxDragonHp} HP)</div>
              <div class="w-28 sm:w-32 h-3 bg-slate-700 rounded-full overflow-hidden border border-rose-400 mt-0.5">
                <div class="h-full bg-gradient-to-r from-rose-500 to-amber-400 transition-all duration-500" style="width:${dragonPct}%"></div>
              </div>
            </div>
            <span class="text-3xl inline-block">🐉</span>
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${db.statusText}</div>
      </div>
    `;
  }

  let duelBar = "";
  if (state.profile === "duel" && !isAnyBossBattleMode()) {
    if (!state.duelBattle && typeof initDuelBattleState === "function") initDuelBattleState();
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7, statusText: "" };
    const duelDaily = getDailySpecialChestStatus("duel");
    const chestBadge = isSandbox ? "🧪 TRYB TESTOWY TATY" : `🎁 Skrzynie dziś: ${duelDaily.remaining}/${duelDaily.limit}`;
    duelBar = `
      <div id="duelBattleHudBox" class="mb-3 p-3 rounded-3xl bg-gradient-to-r from-amber-950 via-purple-950 to-sky-950 text-white border-4 border-purple-400 shadow-xl">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl ${state.duelTurn === 'igor' ? 'ring-2 ring-amber-400' : ''}">
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg('igor', 42) : ""}
            <div>
              <div class="text-xs font-extrabold text-amber-300">👦 IGOR (${state.duelScores.igor} pkt)</div>
              <div class="text-xs tracking-wider">${formatHeartsHtml(dvb.igorHp, dvb.maxHp)}</div>
            </div>
          </div>
          <div class="flex flex-col items-center gap-1">
            <div class="px-3 py-1 rounded-xl font-extrabold text-xs ${state.duelTurn === 'igor' ? 'bg-amber-500 text-slate-950' : 'bg-sky-500 text-white'}">
              ⚔️ Atakuje: ${state.duelTurn === 'igor' ? '👦 IGOR' : '🧑 HUBERT'}
            </div>
            <span class="text-[10px] font-bold text-purple-200">${chestBadge}</span>
          </div>
          <div class="flex items-center gap-2 bg-white/10 px-3 py-1.5 rounded-2xl ${state.duelTurn === 'hubert' ? 'ring-2 ring-sky-400' : ''}">
            <div class="text-right">
              <div class="text-xs font-extrabold text-sky-300">🧑 HUBERT (${state.duelScores.hubert} pkt)</div>
              <div class="text-xs tracking-wider">${formatHeartsHtml(dvb.hubertHp, dvb.maxHp)}</div>
            </div>
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg('hubert', 42) : ""}
          </div>
        </div>
        <div class="text-center text-xs font-extrabold text-amber-200 bg-black/30 py-1.5 px-3 rounded-xl">${dvb.statusText}</div>
      </div>
    `;
  }

  let dotsHtml = "";
  const maxDots = state.isRobotBossMode ? 20 : ((isAnyBossBattleMode() || state.profile === "duel") ? 12 : totalQ);
  for (let i = 0; i < Math.min(totalQ, maxDots); i++) {
    let badgeTxt = `${i + 1}`; let bg = "bg-slate-200 text-slate-600 border-slate-300";
    if (i < state.roundIndex) {
      if (state.roundResults[i] === "correct") { bg = "bg-emerald-500 text-white border-emerald-600"; badgeTxt = "✓"; }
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

  const comboBadge = (state.roundCombo >= 2 && !isFlashcards && !state.isRematchPhase && state.profile !== "duel" && !isAnyBossBattleMode())
    ? `<span class="ml-2 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-500 text-white font-extrabold text-xs shadow animate-pulse">🔥 Seria x${state.roundCombo}</span>`
    : "";

  const rightActionBtn = isFlashcards
    ? `<button onclick="startLesson('${lesson ? lesson.id : ''}')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
    : `<button onclick="advanceNextQuestion(true)" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Pomiń ⏭️</button>`;

  return `
    ${bossHud} ${duelBar} ${examBar} ${hardBar} ${rematchBar}
    <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-sky-200 flex flex-col gap-2 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap gap-1.5 items-center">${subModesHtml}${tataSwitchBar}</div>
        ${rightActionBtn}
      </div>
      ${!isFlashcards ? `
        <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
          <span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}${comboBadge}
        </div>
      ` : ""}
    </div>
  `;
}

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
      <p class="text-slate-700 font-bold text-sm md:text-base mb-4">
        Świetnie Ci poszło! Zanim odbierzesz puchar, spróbuj poprawić <strong>${plCount(count, "słówko", "słówka", "słówek")}</strong>, w których była mała pomyłka:
      </p>
      <div class="flex flex-wrap justify-center gap-2 mb-5">${wordsPreview}</div>
      <div class="flex flex-col gap-2.5">
        <button onclick="startRematchNow()" class="kid-card w-full py-3.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-extrabold text-lg shadow-lg">
          ▶️ Rozpocznij dogrywkę! (+1 ⭐ za poprawkę)
        </button>
        <button onclick="skipRematchToEnd()" class="kid-card w-full py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-sm">
          Pomiń dogrywkę i zobacz wynik ⏭️
        </button>
      </div>
    </div>
  `;

  speakSequence([
    { lang: "pl", text: `Świetna robota! Zanim odbierzesz puchar, zróbmy szybką dogrywkę! Poprawimy ${count === 1 ? "jedno pomylone słówko" : plCount(count, "pomylone słówko", "pomylone słówka", "pomylonych słówek")}! Kliknij Rozpocznij dogrywkę!` }
  ]);
}

function startRematchNow() {
  if (!Array.isArray(state.rematchQueue) || state.rematchQueue.length === 0) {
    return renderEndRoundScreen();
  }
  state._mainRoundSnapshot = {
    score: state.roundScore,
    total: state.roundQuestions.length,
    mistakes: state.roundMistakes,
    rematchCount: state.rematchQueue.length
  };
  const rematchList = [...state.rematchQueue];
  state.isRematchPhase = true;
  state._rematchQuestionsRef = rematchList;
  state.roundQuestions = rematchList;
  state.rematchQueue = [];
  state.roundIndex = 0;
  state.roundResults = [];
  state.roundScore = 0;
  state.roundMistakes = 0;
  state.roundCombo = 0;
  renderCurrentQuestion();
}

function skipRematchToEnd() {
  state.rematchQueue = [];
  state.isRematchPhase = false;
  state._rematchQuestionsRef = null;
  renderEndRoundScreen();
}

function renderCurrentQuestion() {
  clearAllDragonBattleTimers();
  cancelAllSpeechAndTimers();
  hideDragonFullscreenClash();

  if (state.isRematchPhase && state._rematchQuestionsRef !== state.roundQuestions) {
    state.isRematchPhase = false;
    state._rematchQuestionsRef = null;
    state._mainRoundSnapshot = null;
  }
  if (!state.isRematchPhase && state.roundIndex === 0 && state.roundResults.length === 0 && state.roundScore === 0 && state.roundMistakes === 0) {
    state.roundCombo = 0;
    state.roundBonusStars = 0;
    state.rematchQueue = [];
    state._mainRoundSnapshot = null;
  }

  state.answeredCurrent = false;
  state.currentQuestionMistakes = 0;
  state.riddleHintShown = false;
  state.riddleHintStep = 0;

  if (isAnyBossBattleMode() && (state.dragonBattle.dragonHp <= 0 || state.dragonBattle.teamHp <= 0)) {
    return renderEndRoundScreen();
  }
  if (state.profile === "duel" && state.duelBattle && (state.duelBattle.igorHp <= 0 || state.duelBattle.hubertHp <= 0)) {
    return renderEndRoundScreen();
  }
  if (state.roundIndex >= state.roundQuestions.length) {
    if (!state.isRematchPhase && !state.isExamMode && !isAnyBossBattleMode() && state.profile !== "duel" && Array.isArray(state.rematchQueue) && state.rematchQueue.length > 0) {
      return renderRematchIntroScreen();
    }
    return renderEndRoundScreen();
  }

  if ((state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode) && state.duelReadyWaiting) {
    const isIgor = state.duelTurn === "igor";
    const mc = document.getElementById("mainContainer");
    if (!mc) return;
    const dvb = state.duelBattle || { igorHp: 7, hubertHp: 7, maxHp: 7 };
    const modeSubHtml = state.isRobotBossMode
      ? `<p class="text-sm font-bold text-slate-700 mb-5">🤖 Potężny Robot ma jeszcze <strong>${state.dragonBattle.dragonHp}/${state.dragonBattle.maxDragonHp} HP</strong> • Drużyna: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>`
      : state.isCoopDragonMode
        ? `<p class="text-sm font-bold text-slate-700 mb-5">🐉 Smok ma jeszcze <strong>${state.dragonBattle.dragonHp} HP</strong> • Drużyna: ${formatHeartsHtml(state.dragonBattle.teamHp, state.dragonBattle.maxTeamHp)}</p>`
        : `<div class="mb-5 w-full space-y-2">
            <div class="inline-block px-3 py-1 rounded-full bg-purple-100 text-purple-900 font-extrabold text-xs">Pytanie ${state.roundIndex + 1} z 12</div>
            <div class="flex flex-wrap items-center justify-center gap-2.5 text-xs sm:text-sm font-extrabold text-slate-800">
              <div class="px-3 py-1.5 rounded-2xl bg-white border-2 border-amber-300 shadow-sm flex items-center gap-1.5">
                <span>👦 IGOR:</span> ${formatHeartsHtml(dvb.igorHp, dvb.maxHp)}
              </div>
              <div class="px-3 py-1.5 rounded-2xl bg-white border-2 border-sky-300 shadow-sm flex items-center gap-1.5">
                <span>🧑 HUBERT:</span> ${formatHeartsHtml(dvb.hubertHp, dvb.maxHp)}
              </div>
            </div>
          </div>`;
    mc.innerHTML = `
      <div class="bg-white rounded-3xl shadow-xl border-4 ${isIgor ? 'border-amber-400 bg-amber-50' : 'border-sky-400 bg-sky-50'} p-6 text-center max-w-xl mx-auto flex flex-col items-center">
        ${renderBoyAvatarSvg(isIgor ? 'igor' : 'hubert', 115)}
        <h2 class="text-3xl font-extrabold mt-3 mb-2 text-slate-900">Teraz kolej: ${isIgor ? 'IGOR' : 'HUBERT'}!</h2>
        ${modeSubHtml}
        <button onclick="state.duelReadyWaiting=false;renderCurrentQuestion();" class="w-full py-4 rounded-2xl ${isIgor ? 'bg-amber-500 hover:bg-amber-600' : 'bg-sky-600 hover:bg-sky-700'} text-white font-extrabold text-xl shadow-lg">▶️ Gotowy do akcji!</button>
      </div>
    `;
    speakSequence([{ lang: "pl", text: `Teraz kolej ${isIgor ? 'Igora' : 'Huberta'}!` }]);
    return;
  }

  const q = state.roundQuestions[state.roundIndex];
  if (typeof normalizeCustomIconForWord === "function") {
    normalizeCustomIconForWord(q, false);
  }
  if (typeof isDaysOfWeekWord === "function" && isDaysOfWeekWord(q)) {
    q.audioOnly = true;
    q._audioOnlyQuestion = true;
  }

  const isBossMic = isAnyBossBattleMode() && Boolean(q._dragonMicQuestion);
  const isInlineMic = Boolean(q._inlineMicQuestion) && !state.isRematchPhase && state.profile !== "duel";
  const activeMode = (isBossMic || isInlineMic)
    ? "mic_game"
    : (state.isExamMode && q._examModeType ? q._examModeType : state.currentSubMode);

  const lesson = state.lessons.find(l => l.id === state.currentLessonId) || { id: "mix", type: "vocab", items: state.roundQuestions };

  if (activeMode === "mic_game" && typeof renderMicGame === "function") return renderMicGame(lesson);

  if (q._audioOnlyQuestion || q.audioOnly || activeMode === "audio_only_quiz") {
    return renderAudioOnlyQuiz(lesson);
  }

  if (activeMode === "letters_game") {
    const rawTarget = (q.en || "").trim().toUpperCase();
    if (window._letterTargetWord !== rawTarget) {
      window._letterTargetWord = "";
      window._letterRoundIdx = -1;
    }
    if (typeof renderLettersGame === "function") return renderLettersGame(lesson);
  }

  if (activeMode === "prep_explain" && typeof startPrepositionExplain === "function") return startPrepositionExplain(lesson);
  if (activeMode === "prep_choose_word" && typeof renderPrepChooseWord === "function") return renderPrepChooseWord(lesson);
  if (activeMode === "prep_choose_pic" && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);

  if (q.prep && q.container && typeof renderPrepChoosePic === "function") return renderPrepChoosePic(lesson);
  if (q.colorEn && q.objEn) return renderColorMixGame(lesson);

  if (activeMode === "shop_cart_game") return renderShopCartGame(lesson);
  if (activeMode === "doctor_game") return renderDoctorGame(lesson);
  if (activeMode === "riddles_game") return renderRiddlesGame(lesson);
  if (activeMode === "color_mix_game") return renderColorMixGame(lesson);

  renderUniversalVisualQuiz(lesson);
}
// === KONIEC CZĘŚCI 1/2 PLIKU 07-games-core.js ===
