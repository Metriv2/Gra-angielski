/* ============================================================================
   PLIK: js/12-shop-seller-game.js
   MINI-GRA: "🧑‍💼 SKLEPIK: SPRZEDAWCA" (3 SCENY + BLOKADA REGAŁU DO KOŃCA
   KOMUNIKATU SÓWKI PRZY BŁĘDZIE)
   ============================================================================ */

(function ensureShopSellerGameStyles() {
  if (document.getElementById("shopSellerGameStyles")) return;
  const style = document.createElement("style");
  style.id = "shopSellerGameStyles";
  style.textContent = `
    .shop-awning {
      background: repeating-linear-gradient(
        90deg,
        #dc2626 0px,
        #dc2626 24px,
        #ffffff 24px,
        #ffffff 48px
      );
      border-bottom: 5px solid #991b1b;
    }
    .shop-wood-counter {
      background: linear-gradient(180deg, #d97706 0%, #b45309 16%, #92400e 100%);
      border-top: 6px solid #fcd34d;
      box-shadow: inset 0 6px 12px rgba(0, 0, 0, 0.18), 0 6px 14px rgba(120, 53, 15, 0.25);
    }
    .shop-shelf-plank {
      background: linear-gradient(180deg, #b45309 0%, #78350f 100%);
      box-shadow: 0 4px 6px rgba(0, 0, 0, 0.22);
    }
    @keyframes shopBasketPop {
      0%   { transform: scale(0.3) translateY(-16px); opacity: 0; }
      70%  { transform: scale(1.18) translateY(0); opacity: 1; }
      100% { transform: scale(1) translateY(0); opacity: 1; }
    }
    .shop-basket-pop { animation: shopBasketPop 0.42s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  `;
  document.head.appendChild(style);
})();

// ------------------------------------------------------------------------
// LIMIT DZIENNY SKRZYNI ZA SKLEPIK SPRZEDAWCY (1x DZIENNIE NA PROFIL)
// ------------------------------------------------------------------------
function getShopSellerTodayKey() {
  if (typeof getLocalTodayDateStr === "function") return getLocalTodayDateStr();
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function hasEarnedShopSellerChestToday(profKey) {
  if (!profKey) return false;
  const today = getShopSellerTodayKey();
  try {
    if (localStorage.getItem(`akademia_shop_seller_chest_${profKey}`) === today) return true;
  } catch (e) {}
  if (state.stats && state.stats[profKey]) {
    const p = state.stats[profKey];
    if (p.lastShopSellerChestDate === today) return true;
    if (p.equipped && p.equipped.lastShopSellerChestDate === today) return true;
  }
  return false;
}

function writeShopSellerChestEarnedDate(playerObj, profKey) {
  const today = getShopSellerTodayKey();
  if (playerObj) {
    playerObj.lastShopSellerChestDate = today;
    if (!playerObj.equipped || typeof playerObj.equipped !== "object") playerObj.equipped = {};
    playerObj.equipped.lastShopSellerChestDate = today;
  }
  try {
    localStorage.setItem(`akademia_shop_seller_chest_${profKey}`, today);
  } catch (e) {}
}

function clearShopSellerTimers() {
  clearTimeout(window._shopSellerTransitionTimer);
  clearTimeout(window._shopSellerFinaleSpeechTimer);
  clearTimeout(window._shopSellerChestTimer);
  clearTimeout(window._shopSellerWrongUnlockTimer);
  window._shopSellerTransitionTimer = null;
  window._shopSellerFinaleSpeechTimer = null;
  window._shopSellerChestTimer = null;
  window._shopSellerWrongUnlockTimer = null;
}

// ------------------------------------------------------------------------
// EFEKT DŹWIĘKOWY KASY FISKALNEJ ("KA-CHING!")
// ------------------------------------------------------------------------
function playShopCashRegisterSound() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;

    const clickOsc = audioCtx.createOscillator();
    const clickGain = audioCtx.createGain();
    clickOsc.type = "square";
    clickOsc.frequency.setValueAtTime(320, now);
    clickOsc.frequency.exponentialRampToValueAtTime(120, now + 0.05);
    clickGain.gain.setValueAtTime(0.18, now);
    clickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    clickOsc.connect(clickGain);
    clickGain.connect(audioCtx.destination);
    clickOsc.start(now);
    clickOsc.stop(now + 0.07);

    [
      [1318.5, 0.08, 0.28, 0.22],
      [1975.5, 0.16, 0.36, 0.24],
      [2637.0, 0.22, 0.55, 0.20]
    ].forEach(([freq, offset, dur, vol]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(vol, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  } catch (e) {}
}

// ------------------------------------------------------------------------
// KATALOG PRODUKTÓW SPOŻYWCZYCH NA REGAŁ (SKLEP + OWOCE/WARZYWA + PANKEJKI + ŚWIĘTA)
// ------------------------------------------------------------------------
function resolveShopProductIcons(en, rawIcon) {
  const k = String(en || "").trim().toLowerCase();
  if (k === "flour" && typeof getCustomPancakeSvg === "function") {
    return { shelfIcon: getCustomPancakeSvg("flour", 46), smallIcon: getCustomPancakeSvg("flour", 26) };
  }
  if ((k === "yoghurt" || k === "yogurt") && typeof getCustomPancakeSvg === "function") {
    return { shelfIcon: getCustomPancakeSvg("yoghurt", 46), smallIcon: getCustomPancakeSvg("yoghurt", 26) };
  }
  if (k === "oil" && typeof getCustomPancakeSvg === "function") {
    return { shelfIcon: getCustomPancakeSvg("oil", 46), smallIcon: getCustomPancakeSvg("oil", 26) };
  }
  if (k === "gingerbread" && typeof getCustomChristmasSvg === "function") {
    return { shelfIcon: getCustomChristmasSvg("gingerbread", 46), smallIcon: getCustomChristmasSvg("gingerbread", 26) };
  }
  if (k === "candy cane" && typeof getCustomChristmasSvg === "function") {
    return { shelfIcon: getCustomChristmasSvg("candy_cane", 46), smallIcon: getCustomChristmasSvg("candy_cane", 26) };
  }
  const fallback = rawIcon || "🛍️";
  return { shelfIcon: fallback, smallIcon: fallback };
}

function getShopSellerCatalog() {
  const seen = new Set();
  const catalog = [];

  const pushItem = (en, pl, rawIcon) => {
    const cleanEn = String(en || "").trim();
    const key = cleanEn.toLowerCase();
    if (!key || seen.has(key)) return;
    seen.add(key);
    const { shelfIcon, smallIcon } = resolveShopProductIcons(cleanEn, rawIcon);
    catalog.push({
      id: "shop_" + key.replace(/[^a-z0-9]+/g, "_"),
      en: cleanEn,
      pl: String(pl || cleanEn).trim(),
      shelfIcon,
      smallIcon
    });
  };

  const lessonsArr = Array.isArray(state.lessons) ? state.lessons : [];

  const bakery = lessonsArr.find(l => l && (l.id === "bakery_shop" || l.type === "vocab_and_shop"));
  if (bakery && Array.isArray(bakery.items)) {
    bakery.items.filter(it => it && it.isProduct && it.en).forEach(it => pushItem(it.en, it.pl, it.icon));
  }

  const fruits = lessonsArr.find(l => l && l.id === "fruits_veggies");
  if (fruits && Array.isArray(fruits.items)) {
    fruits.items.filter(it => it && it.en).forEach(it => pushItem(it.en, it.pl, it.icon));
  }

  const pancakes = lessonsArr.find(l => l && l.id === "pancakes_cooking");
  if (pancakes && Array.isArray(pancakes.items)) {
    pancakes.items.filter(it => it && it.en).forEach(it => pushItem(it.en, it.pl, it.icon));
  }

  pushItem("Gingerbread", "Piernik", "🍪");
  pushItem("Candy cane", "Laska cukrowa", "🍬");

  return catalog;
}

// ------------------------------------------------------------------------
// PODPIĘCIE DO PASKA GÓRNEGO I STARTU LEKCJI "SKLEP I PIEKARNIA"
// ------------------------------------------------------------------------
const _origRenderTopGameBarV1620 = typeof renderTopGameBar === "function" ? renderTopGameBar : null;
renderTopGameBar = function(lesson) {
  const inBoss = typeof isAnyBossBattleMode === "function" ? isAnyBossBattleMode() : Boolean(state.isCoopDragonMode);
  if (!state.isExamMode && !state.isHardWordsMode && !inBoss && lesson && lesson.type === "vocab_and_shop" && state.currentSubMode === "shop_seller_game" && state.profile !== "duel") {
    const flashBtn = `<button onclick="clearShopSellerTimers(); startFlashcards('${lesson.id}')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-indigo-50 text-indigo-800 border-indigo-300">🃏 Fiszki</button>`;
    const quizBtn = `<button onclick="clearShopSellerTimers(); startLesson('${lesson.id}','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-white text-slate-700">👂 Quiz</button>`;
    const audioOnlyBtn = `<button onclick="clearShopSellerTimers(); startLesson('${lesson.id}','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-teal-50 text-teal-900 border-teal-300">🎧 Ze słuchu</button>`;
    const cartBtn = `<button id="subModeBtn_shop_cart_game" onclick="clearShopSellerTimers(); startLesson('${lesson.id}','shop_cart_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-amber-50 text-amber-900 border-amber-300">🛒 Koszyk</button>`;
    const sellerBtn = `<button id="subModeBtn_shop_seller_game" onclick="startShopSellerMiniGame()" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-emerald-600 text-white border-emerald-800">🧑‍💼 Sprzedawca</button>`;
    const phrasesBtn = `<button onclick="clearShopSellerTimers(); startLesson('${lesson.id}','shop_phrases_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-emerald-50 text-emerald-900 border-emerald-300">👋 Zwroty</button>`;
    const lettersBtn = `<button onclick="clearShopSellerTimers(); startLesson('${lesson.id}','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-purple-50 text-purple-900 border-purple-300">🧩 Literki</button>`;
    const micBtn = `<button onclick="clearShopSellerTimers(); startLesson('${lesson.id}','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 bg-white text-slate-700">🎤 Wymowa</button>`;
    const tataSwitchBar = state.profile === "tata"
      ? `<button onclick="toggleTataPreviewAge()" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'}">${state.tataPreviewAsIgor ? '👦 Widok: IGOR (4 l.) 🔄' : '🧑 Widok: HUBERT (6 l.) 🔄'}</button>`
      : "";

    return `
      <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-emerald-300 flex flex-wrap items-center justify-between gap-2 shadow-sm">
        <div class="flex flex-wrap gap-1.5 items-center">${flashBtn}${quizBtn}${audioOnlyBtn}${cartBtn}${sellerBtn}${phrasesBtn}${lettersBtn}${micBtn}${tataSwitchBar}</div>
        <button onclick="clearShopSellerTimers(); showLessonMenu();" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>
      </div>
    `;
  }
  return _origRenderTopGameBarV1620 ? _origRenderTopGameBarV1620(lesson) : "";
};

const _origStartLessonV1620 = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  clearShopSellerTimers();
  const targetLesson = Array.isArray(state.lessons) ? state.lessons.find(l => l && l.id === lessonId) : null;
  if (subMode === "shop_seller_game" && targetLesson && targetLesson.type === "vocab_and_shop" && state.profile !== "duel") {
    return startShopSellerMiniGame(targetLesson);
  }
  return _origStartLessonV1620 ? _origStartLessonV1620(lessonId, subMode) : undefined;
};

// ------------------------------------------------------------------------
// SILNIK MINI-GRY: "🧑‍💼 SKLEPIK: SPRZEDAWCA" (3 SCENY)
// ------------------------------------------------------------------------
function startShopSellerMiniGame(lessonObj = null) {
  clearShopSellerTimers();
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);

  const bakeryLesson = lessonObj || (Array.isArray(state.lessons)
    ? state.lessons.find(l => l && (l.id === "bakery_shop" || l.type === "vocab_and_shop"))
    : null);
  const lid = bakeryLesson ? bakeryLesson.id : "bakery_shop";

  state.currentLessonId = lid;
  state.lastPlayedLessonId = lid;
  state.currentSubMode = "shop_seller_game";
  state.lastPlayedSubMode = "shop_seller_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const catalog = getShopSellerCatalog();
  const orderCount = Math.min(catalog.length, 5 + Math.floor(Math.random() * 4));
  const orderItems = shuffleArray(catalog).slice(0, orderCount);
  const shelfItems = shuffleArray(catalog);

  state.shopSellerGame = {
    stage: "counter_order",
    orderItems,
    shelfItems,
    collectedIds: [],
    wrongStreak: 0,
    mistakes: 0,
    showNoteList: false,
    chestEarnedNow: false,
    chestOpened: false,
    _rewarded: false,
    _transitioning: false,
    _wrongLock: false
  };

  renderShopSellerStage(false);
}

function getShopSellerDailyChestBadgeHtml() {
  const profKey = getActiveProfileKey();
  const alreadyEarned = hasEarnedShopSellerChestToday(profKey);
  return alreadyEarned
    ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] border border-slate-300">✅ Skrzynia sprzedawcy dziś odebrana (jutro kolejna)</span>`
    : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] border border-amber-400">🎁 Dzisiejsza skrzynia sprzedawcy: 1/1 dostępna!</span>`;
}

function setShopSellerRepeatHighlight(active) {
  const btn = document.getElementById("shopSellerRepeatBtn");
  if (!btn) return;
  btn.classList.toggle("tutorial-highlight", Boolean(active));
}

function setShopSellerWrongLockUi(locked) {
  const shelfWrap = document.getElementById("shopSellerShelfWrap");
  const repeatBtn = document.getElementById("shopSellerRepeatBtn");
  if (shelfWrap) {
    shelfWrap.classList.toggle("opacity-70", Boolean(locked));
    shelfWrap.classList.toggle("pointer-events-none", Boolean(locked));
  }
  if (repeatBtn) {
    repeatBtn.classList.toggle("opacity-60", Boolean(locked));
    repeatBtn.classList.toggle("pointer-events-none", Boolean(locked));
  }
}

function unlockShopSellerWrongLock(sgRef) {
  clearTimeout(window._shopSellerWrongUnlockTimer);
  window._shopSellerWrongUnlockTimer = null;
  if (!sgRef || state.shopSellerGame !== sgRef) return;
  sgRef._wrongLock = false;
  setShopSellerWrongLockUi(false);
  const waitTag = document.getElementById("shopSellerWaitTag");
  if (waitTag) {
    waitTag.className = "ml-1.5 text-emerald-700";
    waitTag.textContent = "✅ Możesz wybrać kolejny produkt!";
  }
}

function buildShopOrderSpeechSegments(list, onlyRemaining = false) {
  const setChipGlow = (id, active) => {
    const el = document.getElementById(`shopOrderChip_${id}`);
    if (el) el.classList.toggle("word-glow", Boolean(active));
  };

  const segments = [
    {
      lang: "en",
      text: onlyRemaining
        ? "I still need:"
        : "Good morning! Please give me:"
    }
  ];

  list.forEach((item, idx) => {
    const isLast = idx === list.length - 1;
    segments.push({
      lang: "en",
      text: (isLast && list.length > 1) ? `and ${item.en}!` : `${item.en}!`,
      onStart: () => setChipGlow(item.id, true),
      onEnd: () => setChipGlow(item.id, false)
    });
  });

  return segments;
}

function speakShopSellerOrderList(onlyRemaining = false, withPolishIntro = false) {
  const sg = state.shopSellerGame;
  if (!sg) return;
  const list = onlyRemaining
    ? sg.orderItems.filter(it => !sg.collectedIds.includes(it.id))
    : sg.orderItems;
  if (list.length === 0) return;

  const segments = [];
  if (withPolishIntro) {
    segments.push({
      lang: "pl",
      text: "Witaj w sklepiku! Dzisiaj jesteś sprzedawcą za ladą! Zaraz podejdzie Sówka i powie po angielsku, jakie produkty chce kupić. Zapamiętaj je dobrze!"
    });
  }
  segments.push(...buildShopOrderSpeechSegments(list, onlyRemaining));
  speakSequence(segments);
}

function handleShopSellerRepeatClick() {
  const sg = state.shopSellerGame;
  if (!sg || sg.stage !== "shelf_pick" || sg._transitioning || sg._wrongLock) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;
  sg.showNoteList = true;
  setShopSellerRepeatHighlight(false);
  renderShopSellerStage(true);
  speakShopSellerOrderList(true, false);
}

function goToShopSellerShelf() {
  const sg = state.shopSellerGame;
  if (!sg || sg.stage !== "counter_order") return;
  cancelAllSpeechAndTimers();
  playEffect("beep");
  sg.stage = "shelf_pick";
  sg.wrongStreak = 0;
  sg._wrongLock = false;
  renderShopSellerStage(false);
}

function renderShopSellerStage(skipSpeech = false) {
  const sg = state.shopSellerGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !sg) return;

  const bakeryLesson = (Array.isArray(state.lessons)
    ? state.lessons.find(l => l && (l.id === "bakery_shop" || l.type === "vocab_and_shop"))
    : null) || { id: "bakery_shop", type: "vocab_and_shop", items: [] };

  const profKey = getActiveProfileKey();
  const sellerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "SPRZEDAWCA";

  // ----------------------------------------------------------------------
  // SCENA 1: PRZY LADZIE (WSTĘP + AWATAR CHŁOPCA + ZAMÓWIENIE SÓWKI)
  // ----------------------------------------------------------------------
  if (sg.stage === "counter_order") {
    const countLabel = typeof plCount === "function"
      ? plCount(sg.orderItems.length, "produkt", "produkty", "produktów")
      : `${sg.orderItems.length} produktów`;

    mc.innerHTML = `
      ${renderTopGameBar(bakeryLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-emerald-400 overflow-hidden max-w-4xl mx-auto">
        <div class="shop-awning h-8 w-full relative flex items-center justify-center">
          <span class="px-4 py-0.5 rounded-full bg-amber-950 text-amber-200 font-extrabold text-xs tracking-wider shadow">
            🏪 SKLEPIK I PIEKARNIA • ${sellerName} ZA LADĄ
          </span>
        </div>

        <div class="p-4 md:p-5 text-center bg-gradient-to-b from-amber-50/70 via-white to-orange-50/60">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
            <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs">
              🧑‍💼 Scena 1/3: Jesteś sprzedawcą! Zapamiętaj zamówienie Sówki (${countLabel})
            </span>
            ${getShopSellerDailyChestBadgeHtml()}
          </div>

          <div class="bg-amber-50 border-3 border-amber-300 rounded-3xl p-3.5 md:p-4 mb-4 shadow-sm text-left">
            <div class="flex items-start gap-3">
              <button onclick="speakShopSellerOrderList(false, false)" class="kid-card w-12 h-12 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white text-2xl shadow flex items-center justify-center shrink-0" title="Posłuchaj zamówienia jeszcze raz">🔊</button>
              <div class="flex-1">
                <div class="text-xs font-extrabold uppercase text-amber-800">🦉 Klient Sówka podchodzi do lady i mówi po angielsku:</div>
                <div class="text-base md:text-lg font-extrabold text-slate-900 mt-0.5">"Good morning! Please give me..."</div>
                <div class="flex flex-wrap gap-1.5 mt-2">
                  ${sg.orderItems.map(it => `
                    <span id="shopOrderChip_${it.id}" class="px-2.5 py-1 rounded-xl bg-white border-2 border-amber-300 font-extrabold text-xs md:text-sm text-slate-900 shadow-sm transition-all">
                      ${it.en}
                    </span>
                  `).join("")}
                </div>
              </div>
            </div>
          </div>

          <div class="relative rounded-3xl border-3 border-amber-300 bg-gradient-to-b from-sky-100 via-amber-50 to-amber-100 pt-4 overflow-hidden shadow-inner">
            <div class="flex items-end justify-around px-3 sm:px-8">
              <div class="flex flex-col items-center relative z-10 -mb-5">
                <span class="mb-1 px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-extrabold text-[10px] shadow">
                  🧑‍💼 ${sellerName}
                </span>
                ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(profKey, 126) : `<div class="text-7xl">👦</div>`}
              </div>

              <div class="hidden sm:flex flex-col items-center z-20 mb-1">
                <div class="px-2.5 py-1 rounded-xl bg-slate-800 text-emerald-300 font-mono font-extrabold text-xs border-2 border-slate-500 shadow">
                  🧾 0.00 £
                </div>
                <div class="text-4xl drop-shadow">🖥️</div>
              </div>

              <div class="flex flex-col items-center z-20 mb-2">
                <div class="text-6xl md:text-7xl float-anim drop-shadow-md">🦉</div>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-200 text-amber-950 font-extrabold text-[10px] border border-amber-400">
                  🛍️ Klient Sówka
                </span>
              </div>
            </div>

            <div class="shop-wood-counter relative z-20 h-14 w-full flex items-center justify-center gap-3 px-4">
              <span class="text-2xl">🧺</span>
              <span class="text-amber-100 font-extrabold text-xs md:text-sm tracking-wide drop-shadow">
                Zapamiętaj zamówienie Sówki (${countLabel}) i podejdź do regału!
              </span>
            </div>
          </div>

          <div class="mt-4 flex flex-col sm:flex-row items-center justify-center gap-2.5">
            <button onclick="speakShopSellerOrderList(false, false)" class="kid-card w-full sm:w-auto px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-sm shadow">
              🔊 Posłuchaj zamówienia jeszcze raz
            </button>
            <button onclick="goToShopSellerShelf()" class="kid-card w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-105 text-white font-extrabold text-base shadow-lg">
              🏃 Idę do regału po zakupy! ➔
            </button>
          </div>
        </div>
      </div>
    `;

    if (!skipSpeech) {
      speakShopSellerOrderList(false, true);
    }
    return;
  }

  // ----------------------------------------------------------------------
  // SCENA 2: DUŻY DREWNIANY REGAŁ ZE WSZYSTKIMI PRODUKTAMI SPOŻYWCZYMI
  // ----------------------------------------------------------------------
  if (sg.stage === "shelf_pick") {
    const collectedSet = new Set(sg.collectedIds);
    const remainingItems = sg.orderItems.filter(it => !collectedSet.has(it.id));
    const totalOrder = sg.orderItems.length;
    const collectedCount = sg.collectedIds.length;

    const shelfRows = [];
    for (let i = 0; i < sg.shelfItems.length; i += 7) {
      shelfRows.push(sg.shelfItems.slice(i, i + 7));
    }

    const basketSlotsHtml = sg.orderItems.map((it, idx) => {
      const doneItemId = sg.collectedIds[idx];
      const doneItem = doneItemId ? sg.orderItems.find(x => x.id === doneItemId) : null;
      if (doneItem) {
        return `
          <div class="shop-basket-pop w-12 h-12 rounded-2xl bg-emerald-50 border-2 border-emerald-400 flex items-center justify-center shadow-sm" title="${doneItem.en} (${doneItem.pl})">
            <span class="text-2xl flex items-center justify-center">${doneItem.smallIcon}</span>
          </div>
        `;
      }
      return `
        <div class="w-12 h-12 rounded-2xl bg-amber-50/70 border-2 border-dashed border-amber-300 flex items-center justify-center text-amber-400 font-extrabold text-sm">
          ?
        </div>
      `;
    }).join("");

    const noteHtml = (sg.showNoteList && remainingItems.length > 0)
      ? `<div class="mb-2.5 p-2.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs font-extrabold text-amber-950 flex flex-wrap items-center justify-center gap-1.5 shadow-sm">
           <span>📝 Kartka — zostało do zebrania:</span>
           ${remainingItems.map(it => `<span id="shopOrderChip_${it.id}" class="px-2.5 py-0.5 rounded-xl bg-white border-2 border-amber-400 text-slate-900 transition-all">${it.en}</span>`).join("")}
         </div>`
      : "";

    mc.innerHTML = `
      ${renderTopGameBar(bakeryLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 overflow-hidden max-w-5xl mx-auto">
        <div class="shop-awning h-6 w-full"></div>
        <div class="p-3.5 md:p-5 text-center">
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
            <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs">
              🛒 Scena 2/3: Duży Regał Sklepowy • Zebrano: ${collectedCount}/${totalOrder}
            </span>
            <button id="shopSellerRepeatBtn" onclick="handleShopSellerRepeatClick()" class="kid-card px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs md:text-sm shadow flex items-center gap-1.5 border-2 border-emerald-700 transition-opacity">
              <span>🦉🔊</span> Powtórz brakujące (${remainingItems.length})
            </button>
          </div>

          ${noteHtml}
          <div id="shopSellerFeedback" class="min-h-[28px] font-extrabold text-xs md:text-sm mb-2 flex items-center justify-center">
            <span class="text-slate-600">Kliknij na regale produkty z zamówienia Sówki (w dowolnej kolejności)!</span>
          </div>

          <div id="shopSellerShelfWrap" class="rounded-3xl border-4 border-amber-800 bg-amber-100/80 p-2.5 md:p-3.5 shadow-inner space-y-3 transition-opacity">
            ${shelfRows.map(row => `
              <div>
                <div class="grid grid-cols-4 sm:grid-cols-7 gap-2 pb-2">
                  ${row.map(item => {
                    const taken = collectedSet.has(item.id);
                    return `
                      <button id="shopShelfItem_${item.id}" type="button" onclick="pickShopShelfProduct('${item.id}')" ${taken ? "disabled" : ""}
                        class="kid-card rounded-2xl border-3 p-2 flex flex-col items-center justify-center min-h-[76px] md:min-h-[84px] transition-all ${
                          taken
                            ? "border-emerald-300 bg-emerald-50/70 opacity-35 cursor-not-allowed scale-95"
                            : "border-amber-200 bg-white hover:bg-amber-50 hover:border-emerald-500 shadow-sm"
                        }">
                        <span class="text-4xl md:text-5xl leading-none flex items-center justify-center h-12">${item.shelfIcon}</span>
                        ${taken ? `<span class="text-[10px] font-extrabold text-emerald-700 mt-0.5">✓ W koszyku</span>` : ""}
                      </button>
                    `;
                  }).join("")}
                </div>
                <div class="shop-shelf-plank h-3 w-full rounded-full"></div>
              </div>
            `).join("")}
          </div>

          <div class="mt-3 p-3 rounded-2xl bg-gradient-to-r from-amber-50 to-emerald-50 border-2 border-amber-300 flex flex-wrap items-center justify-center gap-2">
            <div class="flex items-center gap-1.5 font-extrabold text-xs md:text-sm text-amber-950 mr-1">
              <span class="text-2xl">🧺</span> Koszyk Sówki (${collectedCount}/${totalOrder}):
            </div>
            <div class="flex flex-wrap items-center justify-center gap-1.5">
              ${basketSlotsHtml}
            </div>
          </div>
        </div>
      </div>
    `;

    if (!skipSpeech) {
      speakSequence([
        {
          lang: "pl",
          text: "Jesteśmy przy dużym regale! Wybierz z półek wszystkie produkty, które wymieniła Sówka, w dowolnej kolejności!"
        },
        {
          lang: "pl",
          text: "Jeśli będziesz potrzebować pomocy, kliknij podświetlony przycisk Powtórz brakujące!",
          onStart: () => setShopSellerRepeatHighlight(true),
          onEnd: () => setShopSellerRepeatHighlight(false)
        }
      ], () => {
        setShopSellerRepeatHighlight(false);
      });
    }
    return;
  }

  // ----------------------------------------------------------------------
  // SCENA 3: POWRÓT ZA LADĘ, KASA FISKALNA, ZAPŁATA I NAGRODA
  // ----------------------------------------------------------------------
  if (sg.stage === "checkout_finale") {
    const chestBannerHtml = sg.chestEarnedNow
      ? `<div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-xs md:text-sm font-extrabold text-amber-950">
           🎁 Nagroda dnia dla Super Sprzedawcy (1/1 dziś): zdobywasz <strong>📦 Brązową Skrzynię</strong> oraz <strong>+5 ⭐</strong>!
         </div>`
      : `<div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs md:text-sm font-bold text-sky-950">
           ℹ️ Dzisiejsza skrzynia sprzedawcy (1/1) została już odebrana! W nagrodę dostajesz <strong>+5 ⭐</strong> — kolejna skrzynia czeka jutro!
         </div>`;

    mc.innerHTML = `
      ${renderTopGameBar(bakeryLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 overflow-hidden max-w-3xl mx-auto text-center">
        <div class="shop-awning h-7 w-full relative flex items-center justify-center">
          <span class="px-4 py-0.5 rounded-full bg-emerald-700 text-white font-extrabold text-xs shadow">
            💵 ZAKUPY OPŁACONE! • SUPER SPRZEDAWCA!
          </span>
        </div>

        <div class="p-5 md:p-6">
          <div class="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs mb-2">
            🏆 Scena 3/3: Kasa i zapłata • +5 ⭐! (Pomyłki: ${sg.mistakes})
          </div>
          <h2 class="text-2xl md:text-3xl font-extrabold text-emerald-900 mb-3">"Thank you! Here is your money! Goodbye!"</h2>

          <div class="relative rounded-3xl border-3 border-amber-300 bg-gradient-to-b from-sky-100 via-amber-50 to-amber-100 pt-4 overflow-hidden shadow-inner mb-4">
            <div class="flex items-end justify-around px-3 sm:px-6">
              <div class="flex flex-col items-center relative z-10 -mb-5">
                ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg(profKey, 118) : `<div class="text-7xl">👦</div>`}
              </div>
              <div class="flex flex-col items-center z-20 mb-2">
                <div class="px-3 py-1 rounded-xl bg-emerald-600 text-white font-extrabold text-xs shadow animate-bounce">
                  💵💰 Zapłacono!
                </div>
                <div class="text-4xl mt-1">🖥️</div>
              </div>
              <div class="flex flex-col items-center z-20 mb-2">
                <div class="text-6xl float-anim">🦉😊</div>
                <span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-[10px] border border-emerald-400">Thank you!</span>
              </div>
            </div>

            <div class="shop-wood-counter relative z-20 py-2.5 px-3 flex flex-wrap items-center justify-center gap-2">
              ${sg.orderItems.map(it => `
                <div class="px-2 py-1 rounded-xl bg-white/95 border border-amber-300 flex items-center gap-1 shadow-sm">
                  <span class="text-xl flex items-center">${it.smallIcon}</span>
                  <span class="text-[10px] font-extrabold text-slate-800">${it.en}</span>
                </div>
              `).join("")}
            </div>
          </div>

          ${chestBannerHtml}

          <div class="flex flex-col gap-2">
            ${(sg.chestEarnedNow && !sg.chestOpened) ? `
              <button id="shopSellerOpenChestBtn" onclick="openShopSellerEarnedChest()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg">
                🎁 Otwórz Skrzynię Sprzedawcy!
              </button>
            ` : ""}
            <div class="grid grid-cols-2 gap-2">
              <button onclick="startShopSellerMiniGame()" class="kid-card py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-sm shadow">🔄 Nowy klient (nowa lista!)</button>
              <button onclick="clearShopSellerTimers(); startLesson('${bakeryLesson.id}','listen_pick')" class="kid-card py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow">👂 Zagraj w Quiz</button>
            </div>
            <button onclick="clearShopSellerTimers(); showLessonMenu();" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">🏠 Wróć do Lekcji</button>
          </div>
        </div>
      </div>
    `;
  }
}

// ------------------------------------------------------------------------
// KLIKANIE PRODUKTÓW NA REGAŁACH (Z BLOKADĄ DO KOŃCA MOWY SÓWKI PRZY BŁĘDZIE)
// ------------------------------------------------------------------------
function pickShopShelfProduct(itemId) {
  const sg = state.shopSellerGame;
  if (!sg || sg.stage !== "shelf_pick" || sg._transitioning || sg._wrongLock) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;
  if (sg.collectedIds.includes(itemId)) return;

  const chosen = sg.shelfItems.find(it => it.id === itemId);
  if (!chosen) return;
  const isWanted = sg.orderItems.some(it => it.id === itemId);
  const btn = document.getElementById(`shopShelfItem_${itemId}`);
  const fb = document.getElementById("shopSellerFeedback");

  if (isWanted) {
    sg.collectedIds.push(itemId);
    sg.wrongStreak = 0;
    playEffect("success");

    const allDone = sg.collectedIds.length >= sg.orderItems.length;
    if (allDone) {
      sg._transitioning = true;
      renderShopSellerStage(true);
      const fbDone = document.getElementById("shopSellerFeedback");
      if (fbDone) {
        fbDone.innerHTML = `<span class="text-emerald-600 font-extrabold">🌟 Brawo! Masz wszystkie produkty (${chosen.en} = ${chosen.pl})! Wracamy do kasy!</span>`;
      }
      let moved = false;
      const goCheckout = () => {
        if (moved || state.shopSellerGame !== sg) return;
        moved = true;
        clearShopSellerTimers();
        sg._transitioning = false;
        sg.stage = "checkout_finale";
        finishShopSellerGameAndReward();
      };
      speakSequence([
        { lang: "en", text: `Yes! ${chosen.en}!` },
        { lang: "pl", text: "Świetnie! Masz już wszystkie zakupy dla Sówki! Wracamy za ladę do kasy!" }
      ], goCheckout);
      window._shopSellerTransitionTimer = setTimeout(goCheckout, 8000);
      return;
    }

    renderShopSellerStage(true);
    const fbAfter = document.getElementById("shopSellerFeedback");
    if (fbAfter) {
      fbAfter.innerHTML = `<span class="text-emerald-600 font-extrabold">✅ Brawo! Do koszyka wpadło: ${chosen.pl} (${chosen.en})!</span>`;
    }
    speakSequence([{ lang: "en", text: `Yes! ${chosen.en}!` }]);
  } else {
    sg.mistakes++;
    sg.wrongStreak++;
    sg._wrongLock = true;
    setShopSellerWrongLockUi(true);
    playEffect("wrong");

    if (btn) {
      btn.classList.add("shake-wrong");
      setTimeout(() => btn.classList.remove("shake-wrong"), 520);
    }

    clearTimeout(window._shopSellerWrongUnlockTimer);
    window._shopSellerWrongUnlockTimer = setTimeout(
      () => unlockShopSellerWrongLock(sg),
      state.turtleMode ? 14000 : 10000
    );

    const remaining = sg.orderItems.filter(it => !sg.collectedIds.includes(it.id));
    if (sg.wrongStreak >= 2 && remaining.length > 0) {
      const hintItem = remaining[0];
      sg.wrongStreak = 0;
      if (fb) {
        fb.innerHTML = `<span class="text-rose-600 font-extrabold">❌ To jest ${chosen.pl} (${chosen.en}) — Sówka tego nie zamawiała! 💡 Podpowiedź: „${hintItem.en}”!<span id="shopSellerWaitTag" class="ml-1.5 text-amber-700">⏳ Słuchaj Sówki...</span></span>`;
      }
      speakSequence([
        { lang: "en", text: "No, thank you!" },
        { lang: "pl", text: `To jest ${chosen.pl}. Podpowiadam, czego jeszcze szukać:` },
        { lang: "en", text: hintItem.en }
      ], () => unlockShopSellerWrongLock(sg));
    } else {
      if (fb) {
        fb.innerHTML = `<span class="text-rose-600 font-extrabold">❌ Sówka mówi: „No, thank you!” — to jest ${chosen.pl} (${chosen.en}).<span id="shopSellerWaitTag" class="ml-1.5 text-amber-700">⏳ Słuchaj Sówki...</span></span>`;
      }
      speakSequence([
        { lang: "en", text: "No, thank you!" },
        { lang: "pl", text: `To jest ${chosen.pl}, Sówka tego nie zamawiała!` }
      ], () => unlockShopSellerWrongLock(sg));
    }
  }
}

function openShopSellerEarnedChest() {
  clearTimeout(window._shopSellerChestTimer);
  window._shopSellerChestTimer = null;
  const sg = state.shopSellerGame;
  if (!sg) return;
  const modal = document.getElementById("rewardPopupModal");
  const isModalOpen = modal && !modal.classList.contains("hidden");
  if (isModalOpen) return;

  if (sg.chestEarnedNow) {
    sg.chestOpened = true;
    const btn = document.getElementById("shopSellerOpenChestBtn");
    if (btn) btn.classList.add("hidden");
  }

  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && typeof processNextRewardInQueue === "function") {
    processNextRewardInQueue();
  }
}

function finishShopSellerGameAndReward() {
  const sg = state.shopSellerGame;
  if (!sg || sg._rewarded) return;
  sg._rewarded = true;

  const profKey = getActiveProfileKey();
  const alreadyGotChestToday = hasEarnedShopSellerChestToday(profKey);
  const p = ensurePlayerStructure(state.stats[profKey]);

  p.stars = (p.stars || 0) + 5;
  state.lastPlayedLessonId = "bakery_shop";
  state.lastPlayedSubMode = "shop_seller_game";

  if (!alreadyGotChestToday) {
    writeShopSellerChestEarnedDate(p, profKey);
    p.cups = (p.cups || 0) + 1;
    p.lessonCounts["bakery_shop"] = (p.lessonCounts["bakery_shop"] || 0) + 1;
    state.stats[profKey] = p;
    sg.chestEarnedNow = true;

    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
      advanceDailyQuestProgress(profKey, "rounds", 1);
    }

    const alreadyQueued = state.rewardQueue.some(r => r && r.profKey === profKey && r._shopSellerDaily);
    if (!alreadyQueued) {
      state.rewardQueue.push({
        profKey,
        _shopSellerDaily: true,
        achievement: { name: "🧑‍💼 Super Sprzedawca w Sklepiku (1x dziennie)", tier: 1 },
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

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "bakery_shop");

  const origProcessQueue = window.processNextRewardInQueue;
  window.processNextRewardInQueue = function() {};
  try {
    if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  } finally {
    window.processNextRewardInQueue = origProcessQueue;
  }

  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  playShopCashRegisterSound();
  renderShopSellerStage(true);

  const finalPlLine1 = sg.chestEarnedNow
    ? "Brawo! Świetnie obsłużyłeś Sówkę w sklepiku!"
    : "Brawo! Kolejny zadowolony klient obsłużony!";
  const finalPlLine2 = sg.chestEarnedNow
    ? "Zdobywasz pięć złotych gwiazdek oraz dzisiejszą skrzynię sprzedawcy!"
    : "Dostajesz pięć złotych gwiazdek, a kolejna skrzynia sprzedawcy będzie czekać jutro!";

  window._shopSellerFinaleSpeechTimer = setTimeout(() => {
    if (state.shopSellerGame !== sg || sg.stage !== "checkout_finale") return;
    speakSequence([
      { lang: "en", text: "Thank you! Here is your money! Goodbye!" },
      { lang: "pl", text: finalPlLine1 },
      { lang: "pl", text: finalPlLine2 }
    ], () => {
      if (state.shopSellerGame !== sg || sg.stage !== "checkout_finale") return;
      const hasPendingRewards = (sg.chestEarnedNow && !sg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0);
      if (hasPendingRewards) {
        window._shopSellerChestTimer = setTimeout(() => {
          if (state.shopSellerGame !== sg || sg.stage !== "checkout_finale") return;
          openShopSellerEarnedChest();
        }, 2200);
      }
    });
  }, 750);
}
