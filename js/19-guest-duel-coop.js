/* ============================================================================
   PLIK: js/19-guest-duel-coop.js (CZĘŚĆ 1/2)
   TRYB 2 GRACZY: BRACIA LUB Z GOŚCIEM (POJEDYNEK + SMOK + ROBOT)
   - WYBÓR POZIOMU GOŚCIA (IGOR 4 L. / HUBERT 6 L.)
   - POPRAWIONA ANIMACJA OBRAŻEŃ NA WŁAŚCIWYM AWATARZE I PASKU ŻYCIA
   - PYTANIA GŁOSOWE DO MIKROFONU W POJEDYNKU, SMOKU (MIN. 2) I ROBOCIE (MIN. 4)
   ============================================================================ */

(function ensurePartyModeStyles() {
  if (document.getElementById("partyDuelCoopStyles")) return;
  const style = document.createElement("style");
  style.id = "partyDuelCoopStyles";
  style.textContent = `
    @keyframes partyHitShake {
      0%, 100% { transform: translateX(0) rotate(0deg); }
      18%      { transform: translateX(-11px) rotate(-4deg); }
      36%      { transform: translateX(11px) rotate(4deg); }
      54%      { transform: translateX(-8px) rotate(-3deg); }
      72%      { transform: translateX(8px) rotate(3deg); }
      88%      { transform: translateX(-4px) rotate(-1deg); }
    }
    @keyframes partyHitFlash {
      0%   { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0.95); background-color: #fecaca; }
      45%  { box-shadow: 0 0 0 12px rgba(239, 68, 68, 0.35); background-color: #fca5a5; }
      100% { box-shadow: 0 0 0 0 rgba(239, 68, 68, 0); }
    }
    @keyframes partyAttackLunge {
      0%, 100% { transform: scale(1); }
      40%      { transform: scale(1.12) translateY(-6px); }
    }
    @keyframes partyFloatDmg {
      0%   { opacity: 0; transform: translate(-50%, 6px) scale(0.7); }
      20%  { opacity: 1; transform: translate(-50%, -10px) scale(1.25); }
      80%  { opacity: 1; transform: translate(-50%, -32px) scale(1.05); }
      100% { opacity: 0; transform: translate(-50%, -48px) scale(0.9); }
    }
    @keyframes partyHeartBreak {
      0%   { transform: scale(1.45); opacity: 1; }
      100% { transform: scale(0.6); opacity: 0.25; }
    }
    .party-hit-anim {
      animation: partyHitShake 0.58s ease-in-out, partyHitFlash 0.68s ease-out;
      border-color: #ef4444 !important;
    }
    .party-attack-anim {
      animation: partyAttackLunge 0.48s ease-out;
      border-color: #10b981 !important;
    }
    .party-float-dmg {
      animation: partyFloatDmg 1.05s ease-out forwards;
      pointer-events: none;
    }
    .party-heart-lost {
      animation: partyHeartBreak 0.45s ease-out forwards;
    }
    .party-icon-box svg {
      width: 1.25em !important;
      height: 1.25em !important;
      display: inline-block;
    }
  `;
  document.head.appendChild(style);
})();

const PARTY_GUEST_AVATARS = [
  { id: "fox",   icon: "🦊", label: "Lisek" },
  { id: "lion",  icon: "🦁", label: "Lew" },
  { id: "dino",  icon: "🦖", label: "Dino" },
  { id: "uni",   icon: "🦄", label: "Jednorożec" },
  { id: "cat",   icon: "🐱", label: "Kotek" },
  { id: "astro", icon: "🧑‍🚀", label: "Kosmonauta" }
];

window._partySetupCfg = {
  host: "hubert",
  partnerType: "guest", // "brother" | "guest"
  guestName: "Gość",
  guestLevel: "hubert", // "igor" (4 l.) | "hubert" (6 l.)
  guestAvatar: "🦊",
  mode: "duel",         // "duel" | "dragon" | "robot"
  lessonFilter: "all"
};

function stopPartySpeechRec() {
  clearTimeout(window._partyMicSafetyTimer);
  window._partyMicSafetyTimer = null;
  window._partyMicListening = false;
  if (window._partySpeechRec) {
    try {
      window._partySpeechRec.onresult = null;
      window._partySpeechRec.onend = null;
      window._partySpeechRec.onerror = null;
      window._partySpeechRec.abort();
    } catch (e) {}
    window._partySpeechRec = null;
  }
}

function clearPartyTimers() {
  clearTimeout(window._partyNextTimer);
  window._partyNextTimer = null;
  stopPartySpeechRec();
}

function getPartySafeAvatarHtml(player, sizePx = 68) {
  if (player && !player.isGuest && state && state.stats && state.stats[player.key]) {
    const pObj = state.stats[player.key];
    const tryFns = ["renderAvatarSvg", "getAvatarSvg", "buildAvatarSvg"];
    for (let i = 0; i < tryFns.length; i++) {
      const fn = window[tryFns[i]];
      if (typeof fn === "function") {
        try {
          const out1 = fn(pObj.avatar || pObj, sizePx);
          if (typeof out1 === "string" && out1.includes("<svg")) {
            return `<div class="inline-flex items-center justify-center rounded-2xl overflow-hidden bg-white/80 border-2 border-white shadow-inner" style="width:${sizePx}px;height:${sizePx}px;">${out1}</div>`;
          }
          const out2 = fn(player.key, sizePx);
          if (typeof out2 === "string" && out2.includes("<svg")) {
            return `<div class="inline-flex items-center justify-center rounded-2xl overflow-hidden bg-white/80 border-2 border-white shadow-inner" style="width:${sizePx}px;height:${sizePx}px;">${out2}</div>`;
          }
        } catch (e) {}
      }
    }
  }
  const bgCls = player.key === "igor"
    ? "from-amber-200 to-orange-300 border-amber-500"
    : (player.key === "hubert" ? "from-sky-200 to-indigo-300 border-sky-500" : "from-fuchsia-200 to-purple-300 border-fuchsia-500");
  const icon = player.icon || (player.key === "igor" ? "👦" : (player.key === "hubert" ? "🧑" : "🦊"));
  return `
    <div class="inline-flex items-center justify-center rounded-2xl bg-gradient-to-br ${bgCls} border-3 shadow-inner"
      style="width:${sizePx}px;height:${sizePx}px;font-size:${Math.round(sizePx * 0.56)}px;">
      <span>${icon}</span>
    </div>
  `;
}

function getPartyAvailableLessons() {
  const src = (state && Array.isArray(state.lessons) && state.lessons.length > 0)
    ? state.lessons
    : (typeof FULL_LESSONS_DATABASE !== "undefined" && Array.isArray(FULL_LESSONS_DATABASE) ? FULL_LESSONS_DATABASE : []);

  return src.filter(l => {
    if (!l || l.testOnly) return false;
    if (!Array.isArray(l.items) || l.items.length === 0) return false;
    const t = String(l.type || "").toLowerCase();
    return !["memory_game", "sentence_builder", "where_is_game"].includes(t);
  });
}

function getPartyWordsPool(lessonFilter = "all", level = "hubert") {
  const lessons = getPartyAvailableLessons();
  const selected = lessonFilter === "all"
    ? lessons
    : lessons.filter(l => l.id === lessonFilter);

  const pool = [];
  const seen = new Set();
  const wantedAge = level === "igor" ? 4 : 6;

  (selected.length > 0 ? selected : lessons).forEach(l => {
    (l.items || []).forEach(it => {
      if (!it || !it.en || !it.pl || !it.icon) return;
      const key = String(it.en).toLowerCase().trim();
      if (!key || seen.has(key)) return;
      if (Array.isArray(it.age) && it.age.length > 0 && !it.age.includes(wantedAge) && lessonFilter === "all") {
        return;
      }
      seen.add(key);
      pool.push({
        en: String(it.en).trim(),
        pl: String(it.pl).trim(),
        icon: it.icon,
        lessonId: l.id
      });
    });
  });

  // Fallback gdyby konkretna lekcja miała ograniczenia wiekowe
  if (pool.length < 6) {
    lessons.forEach(l => {
      (l.items || []).forEach(it => {
        if (!it || !it.en || !it.pl || !it.icon) return;
        const key = String(it.en).toLowerCase().trim();
        if (!key || seen.has(key)) return;
        seen.add(key);
        pool.push({ en: String(it.en).trim(), pl: String(it.pl).trim(), icon: it.icon, lessonId: l.id });
      });
    });
  }
  return pool;
}

// ------------------------------------------------------------------------
// EKRAN KONFIGURACJI TRYBU 2 GRACZY (BRACIA LUB Z GOŚCIEM)
// ------------------------------------------------------------------------
function openPartySetupScreen(presetMode = null, presetPartner = null) {
  clearPartyTimers();
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);

  const cfg = window._partySetupCfg;
  if (state && (state.profile === "igor" || state.profile === "hubert")) {
    cfg.host = state.profile;
  }
  if (presetMode) cfg.mode = presetMode;
  if (presetPartner) cfg.partnerType = presetPartner;

  window._resumeInGameplay = false;
  state.currentLessonId = "party_mode";
  state.currentSubMode = "party_setup";
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  renderPartySetupScreen();
  speakSequence([
    { lang: "pl", text: "Wybierzcie z kim gracie: z bratem czy z gościem, wybierzcie poziom trudności i zdecydujcie, czy robicie pojedynek, czy razem pokonacie smoka albo robota!" }
  ]);
}

function setPartyCfgField(field, value) {
  window._partySetupCfg[field] = value;
  playEffect("beep");
  renderPartySetupScreen();
}

function updatePartyGuestNameInput(val) {
  const clean = String(val || "").replace(/[<>]/g, "").slice(0, 14);
  window._partySetupCfg.guestName = clean;
}

function exitPartyToHome() {
  clearPartyTimers();
  state.partyGame = null;
  state.isCoopDragonMode = false;
  state.isRobotBossMode = false;
  if (state.profile === "duel") {
    const backFn = window.showProfileScreen || window.showProfileSelect || window.showProfileSelector || window.logout;
    if (typeof backFn === "function") return backFn();
  }
  if (typeof showLessonMenu === "function") showLessonMenu();
}

function renderPartySetupScreen() {
  const mc = document.getElementById("mainContainer");
  if (!mc) return;
  const cfg = window._partySetupCfg;
  const hostName = cfg.host === "igor" ? "Igor" : "Hubert";
  const otherBrotherName = cfg.host === "igor" ? "Hubert" : "Igor";
  const lessons = getPartyAvailableLessons();

  const guestNameDisplay = (cfg.guestName || "").trim() || "Gość";
  const p2Summary = cfg.partnerType === "brother"
    ? `${otherBrotherName} (${otherBrotherName === "Igor" ? "4 l." : "6 l."})`
    : `${guestNameDisplay} (${cfg.guestLevel === "igor" ? "poziom Igora 4 l." : "poziom Huberta 6 l."})`;

  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-fuchsia-400 p-4 md:p-6 max-w-3xl mx-auto w-full">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-slate-100">
        <div>
          <span class="px-2.5 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-900 font-extrabold text-[11px] uppercase">🎉 Tryb 2 Graczy</span>
          <h2 class="text-xl md:text-2xl font-extrabold text-slate-900 mt-1">Graj z Gościem lub Bratem!</h2>
        </div>
        <button type="button" onclick="exitPartyToHome()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs">
          Wróć 🏠
        </button>
      </div>

      <!-- 1. GRACZ 1 (GOSPODARZ) -->
      <div class="mb-4">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-2">1. Kto gra jako Gracz 1?</div>
        <div class="grid grid-cols-2 gap-2.5">
          <button type="button" onclick="setPartyCfgField('host','hubert')"
            class="kid-card p-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 ${cfg.host === 'hubert' ? 'bg-sky-600 text-white border-sky-800 shadow-lg' : 'bg-sky-50 text-sky-950 border-sky-200'}">
            <span class="text-2xl">🧑</span> Hubert (6 lat)
          </button>
          <button type="button" onclick="setPartyCfgField('host','igor')"
            class="kid-card p-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 ${cfg.host === 'igor' ? 'bg-amber-500 text-white border-amber-700 shadow-lg' : 'bg-amber-50 text-amber-950 border-amber-200'}">
            <span class="text-2xl">👦</span> Igor (4 lata)
          </button>
        </div>
      </div>

      <!-- 2. GRACZ 2 (BRAT LUB GOŚĆ) -->
      <div class="mb-4">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-2">2. Z kim gra ${hostName}?</div>
        <div class="grid grid-cols-2 gap-2.5 mb-2.5">
          <button type="button" onclick="setPartyCfgField('partnerType','guest')"
            class="kid-card p-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 ${cfg.partnerType === 'guest' ? 'bg-fuchsia-600 text-white border-fuchsia-800 shadow-lg' : 'bg-fuchsia-50 text-fuchsia-950 border-fuchsia-200'}">
            <span class="text-2xl">🌟</span> Z Gościem!
          </button>
          <button type="button" onclick="setPartyCfgField('partnerType','brother')"
            class="kid-card p-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 ${cfg.partnerType === 'brother' ? 'bg-emerald-600 text-white border-emerald-800 shadow-lg' : 'bg-emerald-50 text-emerald-950 border-emerald-200'}">
            <span class="text-2xl">🤝</span> Z bratem (${otherBrotherName})
          </button>
        </div>

        ${cfg.partnerType === "guest" ? `
          <div class="p-3.5 rounded-2xl bg-fuchsia-50/90 border-2 border-fuchsia-300 space-y-3">
            <div class="flex flex-col sm:flex-row gap-2.5 items-stretch sm:items-center">
              <label class="text-xs font-extrabold text-fuchsia-950 shrink-0">Imię gościa (opcjonalnie):</label>
              <input type="text" maxlength="14" value="${(cfg.guestName || "").replace(/"/g, "&quot;")}"
                oninput="updatePartyGuestNameInput(this.value)" placeholder="np. Antek, Zosia, Gość"
                class="flex-1 px-3 py-2 rounded-xl border-2 border-fuchsia-300 bg-white font-extrabold text-sm text-slate-900 focus:outline-none focus:border-fuchsia-600"/>
            </div>

            <div>
              <div class="text-xs font-extrabold text-fuchsia-950 mb-1.5">Poziom pytań i odpowiedzi dla Gościa:</div>
              <div class="grid grid-cols-2 gap-2">
                <button type="button" onclick="setPartyCfgField('guestLevel','igor')"
                  class="kid-card py-2.5 px-3 rounded-xl border-2 font-extrabold text-xs md:text-sm ${cfg.guestLevel === 'igor' ? 'bg-amber-500 text-white border-amber-700 shadow' : 'bg-white text-amber-950 border-amber-300'}">
                  👦 Jak Igor (4 lata • 4 opcje)
                </button>
                <button type="button" onclick="setPartyCfgField('guestLevel','hubert')"
                  class="kid-card py-2.5 px-3 rounded-xl border-2 font-extrabold text-xs md:text-sm ${cfg.guestLevel === 'hubert' ? 'bg-sky-600 text-white border-sky-800 shadow' : 'bg-white text-sky-950 border-sky-300'}">
                  🧑 Jak Hubert (6 lat • 6 opcji)
                </button>
              </div>
            </div>

            <div>
              <div class="text-xs font-extrabold text-fuchsia-950 mb-1.5">Awatar Gościa:</div>
              <div class="grid grid-cols-6 gap-1.5">
                ${PARTY_GUEST_AVATARS.map(av => `
                  <button type="button" onclick="setPartyCfgField('guestAvatar','${av.icon}')"
                    class="kid-card py-2 rounded-xl border-2 text-2xl flex items-center justify-center ${cfg.guestAvatar === av.icon ? 'bg-fuchsia-600 border-fuchsia-900 ring-2 ring-amber-400 scale-105' : 'bg-white border-fuchsia-200'}">
                    ${av.icon}
                  </button>
                `).join("")}
              </div>
            </div>
          </div>
        ` : ""}
      </div>

      <!-- 3. WYBÓR TRYBU GRY -->
      <div class="mb-4">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-2">3. W co gramy?</div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button type="button" onclick="setPartyCfgField('mode','duel')"
            class="kid-card p-3.5 rounded-2xl border-3 text-left flex sm:flex-col items-center sm:text-center gap-2.5 ${cfg.mode === 'duel' ? 'bg-gradient-to-br from-rose-500 to-orange-600 text-white border-rose-800 shadow-lg' : 'bg-rose-50 text-rose-950 border-rose-200'}">
            <span class="text-3xl">⚔️</span>
            <div>
              <div class="font-extrabold text-sm">Pojedynek 1 na 1</div>
              <div class="text-[11px] opacity-90 font-bold">5 ❤️ życia + 🎤 mikrofon!</div>
            </div>
          </button>
          <button type="button" onclick="setPartyCfgField('mode','dragon')"
            class="kid-card p-3.5 rounded-2xl border-3 text-left flex sm:flex-col items-center sm:text-center gap-2.5 ${cfg.mode === 'dragon' ? 'bg-gradient-to-br from-emerald-600 to-teal-700 text-white border-emerald-900 shadow-lg' : 'bg-emerald-50 text-emerald-950 border-emerald-200'}">
            <span class="text-3xl">🐉</span>
            <div>
              <div class="font-extrabold text-sm">Razem na Smoka!</div>
              <div class="text-[11px] opacity-90 font-bold">Kooperacja + min. 2× 🎤</div>
            </div>
          </button>
          <button type="button" onclick="setPartyCfgField('mode','robot')"
            class="kid-card p-3.5 rounded-2xl border-3 text-left flex sm:flex-col items-center sm:text-center gap-2.5 ${cfg.mode === 'robot' ? 'bg-gradient-to-br from-indigo-600 to-slate-800 text-white border-indigo-950 shadow-lg' : 'bg-indigo-50 text-indigo-950 border-indigo-200'}">
            <span class="text-3xl">🤖</span>
            <div>
              <div class="font-extrabold text-sm">Razem na Robota!</div>
              <div class="text-[11px] opacity-90 font-bold">Mega Boss + min. 4× 🎤</div>
            </div>
          </button>
        </div>
      </div>

      <!-- 4. ZAKRES SŁÓWEK -->
      <div class="mb-5">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-1.5">4. Słówka z jakiej lekcji?</div>
        <select onchange="setPartyCfgField('lessonFilter', this.value)"
          class="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-300 bg-slate-50 font-extrabold text-sm text-slate-800 focus:outline-none focus:border-fuchsia-500">
          <option value="all" ${cfg.lessonFilter === "all" ? "selected" : ""}>🎲 Wszystkie lekcje (Mix słówek)</option>
          ${lessons.map(l => `<option value="${l.id}" ${cfg.lessonFilter === l.id ? "selected" : ""}>${l.title}</option>`).join("")}
        </select>
      </div>

      <button type="button" onclick="startPartyMatch()"
        class="kid-card w-full py-4 rounded-2xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-white font-extrabold text-lg md:text-xl shadow-xl border-2 border-white">
        🚀 START! ${hostName} ${cfg.mode === "duel" ? "VS" : "+"} ${p2Summary}
      </button>
    </div>
  `;
}

// ------------------------------------------------------------------------
// WSTRZYKNIĘCIE BANERA W MENU LEKCJI ORAZ PRZECHWYCENIE TRYBU "DUEL"
// ------------------------------------------------------------------------
function injectPartyBannerIntoMenu() {
  const mc = document.getElementById("mainContainer");
  if (!mc || !state || !state.profile || state.profile === "duel") return;
  if (document.getElementById("partyModeMenuBanner")) return;

  const pName = state.profile === "igor" ? "Igor" : (state.profile === "hubert" ? "Hubert" : "Tata");
  const banner = document.createElement("div");
  banner.id = "partyModeMenuBanner";
  banner.className = "mb-4 p-3.5 rounded-3xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-white shadow-lg border-3 border-white flex flex-wrap items-center justify-between gap-3";
  banner.innerHTML = `
    <div class="flex items-center gap-3 text-left">
      <div class="text-3xl md:text-4xl bg-white/20 rounded-2xl p-2">🎉🤝</div>
      <div>
        <div class="text-[11px] font-extrabold uppercase tracking-wide text-amber-100">NOWOŚĆ • TRYB 2 GRACZY</div>
        <div class="font-extrabold text-base md:text-lg leading-tight">Masz gości, ${pName}? Zagrajcie razem albo w Pojedynek!</div>
        <div class="text-xs font-bold text-white/90">⚔️ Pojedynek 1 na 1 • 🐉 Razem na Smoka • 🤖 Razem na Robota (+ 🎤 mikrofon)</div>
      </div>
    </div>
    <div class="flex flex-wrap gap-2">
      <button type="button" onclick="openPartySetupScreen('duel','guest')"
        class="kid-card px-4 py-2.5 rounded-2xl bg-white text-rose-700 font-extrabold text-xs md:text-sm shadow">
        ⚔️ Graj z Gościem!
      </button>
      <button type="button" onclick="openPartySetupScreen('dragon','brother')"
        class="kid-card px-3.5 py-2.5 rounded-2xl bg-slate-900/30 hover:bg-slate-900/45 text-white border border-white/40 font-extrabold text-xs md:text-sm">
        🐉/🤖 Bracia lub Gość
      </button>
    </div>
  `;
  mc.prepend(banner);
}

if (typeof showLessonMenu === "function") {
  const _origShowLessonMenuV1634 = showLessonMenu;
  showLessonMenu = function() {
    clearPartyTimers();
    if (state && state.profile === "duel") {
      // Jeśli wybrano kafelek "Pojedynek Braci" ze startu -> otwórz nowy, pełny konfigurator (Brat vs Brat lub z Gościem)
      window._partySetupCfg.host = "hubert";
      window._partySetupCfg.partnerType = "brother";
      window._partySetupCfg.mode = "duel";
      openPartySetupScreen("duel", "brother");
      return;
    }
    const res = _origShowLessonMenuV1634.apply(this, arguments);
    setTimeout(injectPartyBannerIntoMenu, 30);
    return res;
  };
}
/* ============================================================================
   PLIK: js/19-guest-duel-coop.js (CZĘŚĆ 2/2)
   SILNIK POJEDYNKU, SMOKA I ROBOTA + ANIMACJE OBRAŻEŃ + MIKROFON + CO NOWEGO
   ============================================================================ */

function escapePartyHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildPartyVoiceTurnPlan(mode) {
  // Gwarantowane minimum pytań głosowych + losowa szansa na dodatkowe
  if (mode === "robot") {
    const count = 4 + Math.floor(Math.random() * 3); // min. 4 (4..6) w pierwszych 8 turach
    return new Set(shuffleArray([0, 1, 2, 3, 4, 5, 6, 7]).slice(0, count));
  }
  if (mode === "dragon") {
    const count = 2 + Math.floor(Math.random() * 3); // min. 2 (2..4) w pierwszych 6 turach
    return new Set(shuffleArray([0, 1, 2, 3, 4, 5]).slice(0, count));
  }
  // Pojedynek: min. 2 (2..4) w pierwszych 8 turach
  const count = 2 + Math.floor(Math.random() * 3);
  return new Set(shuffleArray([1, 2, 3, 4, 5, 6, 7]).slice(0, count));
}

function startPartyMatch() {
  clearPartyTimers();
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);

  const cfg = window._partySetupCfg;
  const hostKey = cfg.host === "igor" ? "igor" : "hubert";
  const otherKey = hostKey === "igor" ? "hubert" : "igor";

  const p1 = {
    key: hostKey,
    name: hostKey === "igor" ? "Igor" : "Hubert",
    level: hostKey,
    icon: hostKey === "igor" ? "👦" : "🧑",
    isGuest: false,
    hp: 5,
    maxHp: 5,
    correct: 0,
    mistakes: 0
  };

  const p2 = cfg.partnerType === "brother"
    ? {
        key: otherKey,
        name: otherKey === "igor" ? "Igor" : "Hubert",
        level: otherKey,
        icon: otherKey === "igor" ? "👦" : "🧑",
        isGuest: false,
        hp: 5,
        maxHp: 5,
        correct: 0,
        mistakes: 0
      }
    : {
        key: "guest",
        name: (cfg.guestName || "").trim() || "Gość",
        level: cfg.guestLevel === "igor" ? "igor" : "hubert",
        icon: cfg.guestAvatar || "🦊",
        isGuest: true,
        hp: 5,
        maxHp: 5,
        correct: 0,
        mistakes: 0
      };

  const mode = cfg.mode || "duel";
  const bossMaxHp = mode === "robot" ? 8 : (mode === "dragon" ? 6 : 0);

  window._resumeInGameplay = false;
  state.currentLessonId = "party_mode";
  state.currentSubMode = `party_${mode}`;
  state.isCoopDragonMode = (mode === "dragon");
  state.isRobotBossMode = (mode === "robot");
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  state.partyGame = {
    mode,
    lessonFilter: cfg.lessonFilter || "all",
    players: [p1, p2],
    activeIdx: 0,
    turnNum: 0,
    bossHp: bossMaxHp,
    bossMaxHp,
    teamHp: 5,
    teamMaxHp: 5,
    voicePlan: buildPartyVoiceTurnPlan(mode),
    voiceAskedCount: 0,
    usedWords: [],
    currentWord: null,
    choices: [],
    isVoiceTurn: false,
    turnLocked: false,
    finished: false,
    winner: null
  };

  preparePartyTurn();
  renderPartyArena(false);
}

function shouldCurrentPartyTurnBeVoice(pg) {
  if (pg.voicePlan && pg.voicePlan.has(pg.turnNum)) return true;
  const minReq = pg.mode === "robot" ? 4 : 2;
  if (pg.turnNum >= 6 && pg.voiceAskedCount < minReq) return true;
  const extraChance = pg.mode === "robot" ? 0.48 : (pg.mode === "dragon" ? 0.35 : 0.30);
  return pg.turnNum >= 8 && Math.random() < extraChance;
}

function preparePartyTurn() {
  const pg = state.partyGame;
  if (!pg || pg.finished) return;

  const activePlayer = pg.players[pg.activeIdx];
  const pool = getPartyWordsPool(pg.lessonFilter, activePlayer.level);
  if (pool.length === 0) return;

  let fresh = pool.filter(w => !pg.usedWords.includes(w.en.toLowerCase()));
  if (fresh.length === 0) {
    pg.usedWords = [];
    fresh = pool;
  }

  const target = fresh[Math.floor(Math.random() * fresh.length)];
  pg.usedWords.push(target.en.toLowerCase());
  pg.currentWord = target;
  pg.isVoiceTurn = shouldCurrentPartyTurnBeVoice(pg);
  if (pg.isVoiceTurn) pg.voiceAskedCount++;

  const numChoices = activePlayer.level === "igor" ? 4 : 6;
  const distractors = shuffleArray(
    pool.filter(w => w.en.toLowerCase() !== target.en.toLowerCase() && w.icon !== target.icon)
  ).slice(0, numChoices - 1);

  pg.choices = shuffleArray([target, ...distractors]);
  pg.turnLocked = false;
}

function renderPartyHeartsHtml(hp, maxHp, lostJustNow = false) {
  let html = "";
  for (let i = 0; i < maxHp; i++) {
    if (i < hp) {
      html += `<span class="inline-block text-base md:text-lg leading-none">❤️</span>`;
    } else if (lostJustNow && i === hp) {
      html += `<span class="inline-block text-base md:text-lg leading-none party-heart-lost">💔</span>`;
    } else {
      html += `<span class="inline-block text-base md:text-lg leading-none opacity-25">🖤</span>`;
    }
  }
  return html;
}

function renderPartyPlayerCardHtml(player, idx, pg) {
  const isTurn = !pg.finished && pg.activeIdx === idx;
  const pct = Math.max(0, Math.round((player.hp / player.maxHp) * 100));
  const lvlTxt = player.level === "igor" ? "👦 4 l. (4 opcje)" : "🧑 6 l. (6 opcji)";
  const barColor = pct > 50 ? "bg-emerald-500" : (pct > 25 ? "bg-amber-500" : "bg-rose-600");

  return `
    <div id="partyCard_${idx}"
      class="relative rounded-3xl border-4 p-3 transition-all flex flex-col items-center text-center ${
        isTurn
          ? "border-amber-400 bg-amber-50/90 ring-4 ring-amber-300/70 shadow-lg scale-[1.02]"
          : "border-slate-200 bg-white/90 shadow-sm opacity-90"
      }">
      ${isTurn ? `<span class="absolute -top-3 left-1/2 -translate-x-1/2 px-2.5 py-0.5 rounded-full bg-amber-400 text-amber-950 font-extrabold text-[10px] uppercase whitespace-nowrap shadow">🎯 Tura!</span>` : ""}
      <div class="mt-1">${getPartySafeAvatarHtml(player, 66)}</div>
      <div class="font-extrabold text-sm md:text-base text-slate-900 mt-1.5 leading-tight">${escapePartyHtml(player.name)}</div>
      <div class="text-[10px] font-bold text-slate-500 mb-1.5">${lvlTxt}</div>
      ${pg.mode === "duel" ? `
        <div class="w-full bg-slate-200 h-3 rounded-full overflow-hidden border border-slate-300 mb-1">
          <div id="partyHpBar_${idx}" class="${barColor} h-full transition-all duration-500" style="width:${pct}%;"></div>
        </div>
        <div id="partyHearts_${idx}" class="flex items-center justify-center gap-0.5">${renderPartyHeartsHtml(player.hp, player.maxHp)}</div>
      ` : `
        <div class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">⚔️ Trafienia: ${player.correct}</div>
      `}
    </div>
  `;
}

function speakPartyTurnPrompt(isFirst = false) {
  const pg = state.partyGame;
  if (!pg || pg.finished || !pg.currentWord) return;
  const activePlayer = pg.players[pg.activeIdx];
  const target = pg.currentWord;
  const segs = [];

  if (isFirst) {
    if (pg.mode === "duel") {
      segs.push({ lang: "pl", text: `Zaczynamy pojedynek! ${pg.players[0].name} kontra ${pg.players[1].name}!` });
    } else if (pg.mode === "dragon") {
      segs.push({ lang: "pl", text: `Uwaga! ${pg.players[0].name} i ${pg.players[1].name} walczą razem ze smokiem!` });
    } else {
      segs.push({ lang: "pl", text: `Alarm! ${pg.players[0].name} i ${pg.players[1].name} walczą razem z mega robotem!` });
    }
  }

  if (pg.isVoiceTurn) {
    segs.push({
      lang: "pl",
      text: `Uwaga, pytanie do mikrofonu dla ${activePlayer.name}! Kliknij Mów teraz i powiedz po angielsku, jak będzie: ${target.pl}!`
    });
  } else {
    segs.push({ lang: "pl", text: `Kolej: ${activePlayer.name}!` });
    segs.push({ lang: "en", text: target.en });
  }
  speakSequence(segs);
}

function renderPartyArena(skipSpeech = false) {
  const pg = state.partyGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !pg) return;
  if (pg.finished) return renderPartyEndScreen();

  const activePlayer = pg.players[pg.activeIdx];
  const target = pg.currentWord;
  const isDuel = pg.mode === "duel";
  const bossIcon = pg.mode === "robot" ? "🤖" : "🐉";
  const bossTitle = pg.mode === "robot" ? "Mega Robot" : "Groźny Smok";
  const bossPct = pg.bossMaxHp > 0 ? Math.max(0, Math.round((pg.bossHp / pg.bossMaxHp) * 100)) : 0;
  const teamPct = Math.max(0, Math.round((pg.teamHp / pg.teamMaxHp) * 100));
  const modeLabel = isDuel ? "⚔️ Pojedynek 1 na 1" : (pg.mode === "robot" ? "🤖 Razem na Robota!" : "🐉 Razem na Smoka!");

  const arenaHeaderHtml = isDuel
    ? `
      <div class="grid grid-cols-[1fr_auto_1fr] items-center gap-2.5 mb-3">
        ${renderPartyPlayerCardHtml(pg.players[0], 0, pg)}
        <div class="flex flex-col items-center justify-center px-1">
          <span class="text-2xl md:text-3xl font-extrabold text-rose-600">VS</span>
          <span class="text-[10px] font-extrabold text-slate-400">TURA ${pg.turnNum + 1}</span>
        </div>
        ${renderPartyPlayerCardHtml(pg.players[1], 1, pg)}
      </div>
    `
    : `
      <div class="grid grid-cols-1 md:grid-cols-[1.2fr_1fr] gap-3 mb-3 items-stretch">
        <div class="rounded-3xl bg-emerald-50/70 border-3 border-emerald-300 p-3 flex flex-col justify-between gap-2">
          <div class="grid grid-cols-2 gap-2.5">
            ${renderPartyPlayerCardHtml(pg.players[0], 0, pg)}
            ${renderPartyPlayerCardHtml(pg.players[1], 1, pg)}
          </div>
          <div class="bg-white rounded-2xl p-2 border border-emerald-200">
            <div class="flex items-center justify-between text-[11px] font-extrabold text-emerald-900 mb-1">
              <span>🛡️ Życie Drużyny</span>
              <span id="partyTeamHearts">${renderPartyHeartsHtml(pg.teamHp, pg.teamMaxHp)}</span>
            </div>
            <div class="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
              <div id="partyTeamHpBar" class="bg-emerald-500 h-full transition-all duration-500" style="width:${teamPct}%;"></div>
            </div>
          </div>
        </div>

        <div id="partyBossCard" class="relative rounded-3xl border-4 ${pg.mode === 'robot' ? 'border-indigo-500 bg-gradient-to-b from-slate-900 to-indigo-950 text-white' : 'border-emerald-600 bg-gradient-to-b from-emerald-900 to-teal-950 text-white'} p-4 flex flex-col items-center justify-between shadow-lg">
          <div class="text-xs font-extrabold uppercase tracking-wider text-amber-300">${bossTitle}</div>
          <div class="text-6xl md:text-7xl my-1 float-anim">${bossIcon}</div>
          <div class="w-full">
            <div class="flex items-center justify-between text-xs font-extrabold mb-1">
              <span>HP Bossa:</span>
              <span id="partyBossHpText">${pg.bossHp} / ${pg.bossMaxHp} ❤️</span>
            </div>
            <div class="w-full bg-white/20 h-3.5 rounded-full overflow-hidden border border-white/30">
              <div id="partyBossHpBar" class="bg-rose-500 h-full transition-all duration-500" style="width:${bossPct}%;"></div>
            </div>
          </div>
        </div>
      </div>
    `;

  const gridCols = pg.choices.length <= 4 ? "grid-cols-2" : "grid-cols-2 sm:grid-cols-3";
  const safeWordEn = target.en.replace(/'/g, "\\'");

  const questionHtml = pg.isVoiceTurn
    ? `
      <div class="rounded-3xl border-4 border-rose-400 bg-rose-50/80 p-4 md:p-5 text-center">
        <div class="inline-block px-3 py-1 rounded-full bg-rose-600 text-white font-extrabold text-xs uppercase mb-2">
          🎤 Zadanie do mikrofonu • Kolej: ${escapePartyHtml(activePlayer.name)}!
        </div>
        <div class="party-icon-box text-6xl md:text-7xl my-2 flex items-center justify-center h-20 float-anim">${target.icon}</div>
        <div class="text-lg md:text-2xl font-extrabold text-slate-900 mb-1">
          Powiedz po angielsku: <span class="text-rose-700">„${escapePartyHtml(target.pl)}”</span>!
        </div>
        <div id="partyFeedback" class="min-h-[28px] font-extrabold text-sm my-2 flex items-center justify-center text-slate-600">
          Kliknij czerwony mikrofon i powiedz słówko głośno po angielsku!
        </div>
        <div class="flex flex-wrap justify-center gap-2.5 mt-3 max-w-xl mx-auto">
          <button id="partyVoiceBtn" type="button" onclick="startPartyVoiceRec()" ${pg.turnLocked ? "disabled" : ""}
            class="kid-card flex-1 min-w-[190px] py-3.5 px-5 rounded-2xl ${window._partyMicListening ? 'bg-emerald-600 ring-4 ring-emerald-300' : 'bg-rose-600 hover:bg-rose-700'} text-white font-extrabold text-base shadow-lg">
            ${window._partyMicListening ? "🔴 Słucham... Mów po angielsku!" : "🎤 Mów teraz!"}
          </button>
          <button type="button" onclick="stopPartySpeechRec(); speakSequence([{lang:'en',text:'${safeWordEn}'}])"
            class="kid-card py-3 px-4 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-xs md:text-sm shadow">
            🔊 Podpowiedź
          </button>
          <button type="button" onclick="approvePartyVoice('Tata zalicza!')" ${pg.turnLocked ? "disabled" : ""}
            class="kid-card py-3 px-4 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-emerald-950 font-extrabold text-xs md:text-sm border-2 border-emerald-700 shadow">
            🔒 Zalicz (Tata)
          </button>
        </div>
      </div>
    `
    : `
      <div class="rounded-3xl border-3 border-sky-200 bg-sky-50/50 p-3.5 md:p-4">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5 bg-white p-2.5 rounded-2xl border-2 border-sky-200">
          <div class="flex items-center gap-2.5">
            <button type="button" onclick="speakPartyTurnPrompt(false)"
              class="kid-card w-12 h-12 rounded-2xl bg-sky-600 hover:bg-sky-700 text-white text-2xl shadow flex items-center justify-center shrink-0">
              🔊
            </button>
            <div class="text-left">
              <div class="text-[11px] font-extrabold uppercase text-sky-700">🎯 Kolej gracza: ${escapePartyHtml(activePlayer.name)}</div>
              <div class="text-base md:text-xl font-extrabold text-slate-900">Posłuchaj Sówki i wskaż obrazek!</div>
            </div>
          </div>
          <span class="px-2.5 py-1 rounded-xl bg-sky-100 text-sky-900 font-extrabold text-xs">
            ${activePlayer.level === "igor" ? "👦 Poziom Igora (4)" : "🧑 Poziom Huberta (6)"}
          </span>
        </div>

        <div id="partyFeedback" class="min-h-[26px] font-extrabold text-xs md:text-sm mb-2 flex items-center justify-center text-slate-600">
          Dobra odpowiedź = atak! Błąd = utrata serca!
        </div>

        <div class="grid ${gridCols} gap-2.5 md:gap-3">
          ${pg.choices.map((ch, idx) => `
            <button id="partyChoice_${idx}" type="button" onclick="pickPartyChoice(${idx})" ${pg.turnLocked ? "disabled" : ""}
              class="kid-card rounded-2xl border-3 border-slate-200 bg-white hover:border-sky-400 hover:bg-sky-50 p-4 shadow-sm flex items-center justify-center min-h-[86px]">
              <span class="party-icon-box text-5xl md:text-6xl leading-none flex items-center justify-center">${ch.icon}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;

  mc.innerHTML = `
    <div class="bg-white/95 rounded-2xl p-2.5 mb-3 border-2 border-fuchsia-300 flex flex-wrap items-center justify-between gap-2 shadow-sm max-w-4xl mx-auto w-full">
      <div class="flex flex-wrap items-center gap-2">
        <span class="px-3 py-1 rounded-xl bg-gradient-to-r from-fuchsia-600 to-rose-500 text-white font-extrabold text-xs">${modeLabel}</span>
        <button type="button" onclick="openPartySetupScreen()" class="px-2.5 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs">⚙️ Zmień graczy</button>
      </div>
      <button type="button" onclick="exitPartyToHome()" class="px-3 py-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold">Menu 🏠</button>
    </div>

    <div class="bg-white rounded-3xl shadow-2xl border-4 border-fuchsia-300 p-3.5 md:p-5 max-w-4xl mx-auto w-full">
      ${arenaHeaderHtml}
      ${questionHtml}
    </div>
  `;

  if (!skipSpeech) {
    if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(500);
    speakPartyTurnPrompt(pg.turnNum === 0);
  }
}

// ------------------------------------------------------------------------
// ANIMACJA OBRAŻEŃ NA KONKRETNYM AWATARZE I PASKU ŻYCIA (BEZ MIGOTANIA DOM)
// ------------------------------------------------------------------------
function triggerPartyDamageFx(attackerElId, victimElId, dmgText, hpUpdate) {
  const atkEl = attackerElId ? document.getElementById(attackerElId) : null;
  const vicEl = victimElId ? document.getElementById(victimElId) : null;

  if (atkEl) {
    atkEl.classList.remove("party-attack-anim");
    void atkEl.offsetWidth;
    atkEl.classList.add("party-attack-anim");
  }

  if (vicEl) {
    vicEl.classList.remove("party-hit-anim");
    void vicEl.offsetWidth;
    vicEl.classList.add("party-hit-anim");

    const badge = document.createElement("div");
    badge.className = "party-float-dmg absolute top-3 left-1/2 z-30 px-3 py-1 rounded-full bg-rose-600 text-white font-extrabold text-sm md:text-base shadow-xl border-2 border-white whitespace-nowrap";
    badge.textContent = dmgText;
    vicEl.appendChild(badge);
    setTimeout(() => { if (badge.parentNode) badge.remove(); }, 1100);
  }

  if (hpUpdate && hpUpdate.barId) {
    const bar = document.getElementById(hpUpdate.barId);
    if (bar) {
      const pct = Math.max(0, Math.round((hpUpdate.hp / hpUpdate.maxHp) * 100));
      bar.style.width = `${pct}%`;
      if (!hpUpdate.isBoss) {
        bar.classList.remove("bg-emerald-500", "bg-amber-500", "bg-rose-600");
        bar.classList.add(pct > 50 ? "bg-emerald-500" : (pct > 25 ? "bg-amber-500" : "bg-rose-600"));
      }
    }
  }
  if (hpUpdate && hpUpdate.heartsId) {
    const hEl = document.getElementById(hpUpdate.heartsId);
    if (hEl) hEl.innerHTML = renderPartyHeartsHtml(hpUpdate.hp, hpUpdate.maxHp, true);
  }
  if (hpUpdate && hpUpdate.textId) {
    const tEl = document.getElementById(hpUpdate.textId);
    if (tEl) tEl.textContent = `${hpUpdate.hp} / ${hpUpdate.maxHp} ❤️`;
  }
}

function resolvePartyTurnResult(isCorrect, customMsg = "", clickedBtnEl = null) {
  stopPartySpeechRec();
  const pg = state.partyGame;
  if (!pg || pg.turnLocked || pg.finished) return;
  pg.turnLocked = true;

  const activeIdx = pg.activeIdx;
  const oppIdx = 1 - activeIdx;
  const activePlayer = pg.players[activeIdx];
  const opponent = pg.players[oppIdx];
  const target = pg.currentWord;
  const fb = document.getElementById("partyFeedback");

  let speechSegs = [];

  if (isCorrect) {
    activePlayer.correct++;
    playEffect("success");
    if (clickedBtnEl) clickedBtnEl.classList.add("pop-correct", "border-emerald-500", "bg-emerald-50");

    if (pg.mode === "duel") {
      opponent.hp = Math.max(0, opponent.hp - 1);
      triggerPartyDamageFx(
        `partyCard_${activeIdx}`,
        `partyCard_${oppIdx}`,
        "💥 -1 ❤️",
        { barId: `partyHpBar_${oppIdx}`, heartsId: `partyHearts_${oppIdx}`, hp: opponent.hp, maxHp: opponent.maxHp }
      );
      if (fb) fb.innerHTML = `<span class="text-emerald-700">⚔️ ${customMsg ? customMsg + " " : ""}${escapePartyHtml(activePlayer.name)} trafia! ${escapePartyHtml(opponent.name)} traci 1 ❤️ (${target.en} = ${target.pl})!</span>`;
      speechSegs = [
        { lang: "en", text: target.en },
        { lang: "pl", text: `Brawo ${activePlayer.name}! Trafienie! ${opponent.name} traci serduszko!` }
      ];
      if (opponent.hp <= 0) {
        pg.finished = true;
        pg.winner = activePlayer;
      }
    } else {
      pg.bossHp = Math.max(0, pg.bossHp - 1);
      const bossNamePl = pg.mode === "robot" ? "Robot" : "Smok";
      triggerPartyDamageFx(
        `partyCard_${activeIdx}`,
        "partyBossCard",
        "💥 -1 HP!",
        { barId: "partyBossHpBar", textId: "partyBossHpText", hp: pg.bossHp, maxHp: pg.bossMaxHp, isBoss: true }
      );
      if (fb) fb.innerHTML = `<span class="text-emerald-700">💥 ${customMsg ? customMsg + " " : ""}${escapePartyHtml(activePlayer.name)} trafia ${bossNamePl}a! (${target.en} = ${target.pl})</span>`;
      speechSegs = [
        { lang: "en", text: target.en },
        { lang: "pl", text: pg.bossHp <= 0 ? `Super strzał ${activePlayer.name}! ${bossNamePl} pokonany!` : `Brawo ${activePlayer.name}! ${bossNamePl} obrywa!` }
      ];
      if (pg.bossHp <= 0) {
        pg.finished = true;
        pg.winner = "team";
      }
    }
  } else {
    // BŁĘDNA ODPOWIEDŹ -> ATAKOWANY JEST WŁAŚNIE AKTYWNY GRACZ I SCHODZI MU ŻYCIE!
    activePlayer.mistakes++;
    playEffect("wrong");
    if (clickedBtnEl) clickedBtnEl.classList.add("shake-wrong", "border-rose-500", "bg-rose-50");

    if (pg.mode === "duel") {
      activePlayer.hp = Math.max(0, activePlayer.hp - 1);
      triggerPartyDamageFx(
        `partyCard_${oppIdx}`,
        `partyCard_${activeIdx}`,
        "💥 -1 ❤️",
        { barId: `partyHpBar_${activeIdx}`, heartsId: `partyHearts_${activeIdx}`, hp: activePlayer.hp, maxHp: activePlayer.maxHp }
      );
      if (fb) fb.innerHTML = `<span class="text-rose-600">💥 Pomyłka! ${escapePartyHtml(activePlayer.name)} zostaje trafiony i traci 1 ❤️! Szukaliśmy: ${target.en} (${target.pl})</span>`;
      speechSegs = [
        { lang: "pl", text: `Oj pomyłka! ${activePlayer.name} obrywa i traci serduszko! Chodziło o ${target.pl}.` }
      ];
      if (activePlayer.hp <= 0) {
        pg.finished = true;
        pg.winner = opponent;
      }
    } else {
      pg.teamHp = Math.max(0, pg.teamHp - 1);
      const dmgIcon = pg.mode === "robot" ? "⚡ -1 ❤️" : "🔥 -1 ❤️";
      triggerPartyDamageFx(
        "partyBossCard",
        `partyCard_${activeIdx}`,
        dmgIcon,
        { barId: "partyTeamHpBar", heartsId: "partyTeamHearts", hp: pg.teamHp, maxHp: pg.teamMaxHp }
      );
      if (fb) fb.innerHTML = `<span class="text-rose-600">${dmgIcon} Kontratak! ${escapePartyHtml(activePlayer.name)} obrywa! Szukaliśmy: ${target.en} (${target.pl})</span>`;
      speechSegs = [
        { lang: "pl", text: `Auć! Kontratak na ${activePlayer.name}! Drużyna traci serduszko! Chodziło o ${target.pl}.` }
      ];
      if (pg.teamHp <= 0) {
        pg.finished = true;
        pg.winner = "boss";
      }
    }
  }

  let moved = false;
  const goNext = () => {
    if (moved || state.partyGame !== pg) return;
    moved = true;
    clearPartyTimers();
    if (pg.finished) {
      finishPartyMatch();
    } else {
      pg.activeIdx = 1 - pg.activeIdx;
      pg.turnNum++;
      preparePartyTurn();
      renderPartyArena(false);
    }
  };

  speakSequence(speechSegs, () => {
    window._partyNextTimer = setTimeout(goNext, 450);
  });
  window._partyNextTimer = setTimeout(goNext, 6500);
}

function pickPartyChoice(idx) {
  const pg = state.partyGame;
  if (!pg || pg.turnLocked || pg.finished || pg.isVoiceTurn) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const chosen = pg.choices[idx];
  const target = pg.currentWord;
  if (!chosen || !target) return;

  const btn = document.getElementById(`partyChoice_${idx}`);
  const isOk = chosen.en.toLowerCase() === target.en.toLowerCase();
  resolvePartyTurnResult(isOk, "", btn);
}

function approvePartyVoice(msg = "") {
  const pg = state.partyGame;
  if (!pg || pg.turnLocked || pg.finished || !pg.isVoiceTurn) return;
  const activePlayer = pg.players[pg.activeIdx];
  if (!activePlayer.isGuest && state.stats && state.stats[activePlayer.key]) {
    state.stats[activePlayer.key].micCount = (state.stats[activePlayer.key].micCount || 0) + 1;
  }
  resolvePartyTurnResult(true, msg);
}

function startPartyVoiceRec() {
  const pg = state.partyGame;
  if (!pg || pg.turnLocked || pg.finished || !pg.isVoiceTurn) return;
  const target = pg.currentWord;
  if (!target) return;

  if (window._partyMicListening) {
    stopPartySpeechRec();
    renderPartyArena(true);
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("partyFeedback");
  if (!SpeechRec) {
    if (fb) fb.innerHTML = `<span class="text-amber-800">Brak mikrofonu — kliknij 🔒 Zalicz (Tata)!</span>`;
    return;
  }

  stopPartySpeechRec();
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  playEffect("beep");
  window._partyMicListening = true;
  renderPartyArena(true);

  const fbNow = document.getElementById("partyFeedback");
  if (fbNow) fbNow.innerHTML = `<span class="text-emerald-700">🎙️ SŁUCHAM! Powiedz po angielsku: <strong>„${escapePartyHtml(target.pl)}”</strong>!</span>`;

  let done = false;
  let lastHeard = "";
  setTimeout(() => {
    if (!window._partyMicListening || state.partyGame !== pg) return;
    try {
      const rec = new SpeechRec();
      window._partySpeechRec = rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 10;

      rec.onresult = (e) => {
        if (done) return;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          for (let a = 0; a < e.results[i].length; a++) {
            const heard = (e.results[i][a].transcript || "").trim();
            if (heard) lastHeard = heard;
            const matched = typeof isSpeechMatchForWord === "function"
              ? isSpeechMatchForWord(heard, target.en)
              : heard.toLowerCase().includes(target.en.toLowerCase());
            if (matched) {
              done = true;
              stopPartySpeechRec();
              setTimeout(() => approvePartyVoice(`Super wymowa („${heard}”)!`), 140);
              return;
            }
          }
        }
      };

      rec.onerror = () => {
        if (!done) {
          done = true;
          stopPartySpeechRec();
          if (state.partyGame === pg) renderPartyArena(true);
        }
      };

      rec.onend = () => {
        if (!done) {
          done = true;
          stopPartySpeechRec();
          if (state.partyGame === pg) {
            renderPartyArena(true);
            const fbEnd = document.getElementById("partyFeedback");
            if (fbEnd) {
              fbEnd.innerHTML = lastHeard
                ? `<span class="text-amber-800">🎧 Usłyszałem: „${escapePartyHtml(lastHeard)}”. Spróbuj jeszcze raz, użyj 🔊 Podpowiedzi lub 🔒 Zalicz (Tata)!</span>`
                : `<span class="text-amber-800">🎧 Nic nie usłyszałem. Kliknij 🎤 Mów teraz jeszcze raz!</span>`;
            }
          }
        }
      };

      rec.start();
      window._partyMicSafetyTimer = setTimeout(() => { if (!done) { try { rec.stop(); } catch (err) {} } }, 7000);
    } catch (e) {
      stopPartySpeechRec();
      renderPartyArena(true);
    }
  }, 150);
}

// ------------------------------------------------------------------------
// EKRAN KOŃCOWY I NAGRODY (TYLKO DLA PROFILI BRACI, BEZ ZAPISU GOŚCIA)
// ------------------------------------------------------------------------
function finishPartyMatch() {
  clearPartyTimers();
  const pg = state.partyGame;
  if (!pg) return;

  const isWin = pg.mode === "duel" || pg.winner === "team";
  let rewardedNames = [];

  pg.players.forEach(pl => {
    if (pl.isGuest || !state.stats || !state.stats[pl.key]) return;
    const p = ensurePlayerStructure(state.stats[pl.key]);
    let addStars = 2;
    if (pg.mode === "duel") {
      addStars = (pg.winner && pg.winner.key === pl.key) ? 5 : 2;
      if (pg.winner && pg.winner.key === pl.key) p.cups = (p.cups || 0) + 1;
    } else if (pg.winner === "team") {
      addStars = pg.mode === "robot" ? 8 : 6;
      p.cups = (p.cups || 0) + 1;
    }
    p.stars = (p.stars || 0) + addStars;
    state.stats[pl.key] = p;
    rewardedNames.push(`${pl.name} (+${addStars} ⭐)`);

    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(pl.key, "stars", addStars);
      if (isWin) advanceDailyQuestProgress(pl.key, "rounds", 1);
    }
    if (typeof checkAndUnlockAchievements === "function") {
      checkAndUnlockAchievements(pl.key);
    }
  });

  if (rewardedNames.length > 0) {
    saveCloudData();
    if (typeof updateHeaderUI === "function") updateHeaderUI();
  }

  playEffect(isWin ? "fanfare" : "wrong");
  renderPartyEndScreen(rewardedNames);

  let endSpeech = "";
  if (pg.mode === "duel" && pg.winner) {
    endSpeech = `Koniec pojedynku! Wygrywa ${pg.winner.name}! Wielkie brawa dla obu graczy!`;
  } else if (pg.winner === "team") {
    const bossPl = pg.mode === "robot" ? "mega robota" : "groźnego smoka";
    endSpeech = `Hurra! ${pg.players[0].name} i ${pg.players[1].name} wspólnie pokonali ${bossPl}! Jesteście super drużyną!`;
  } else {
    endSpeech = "Tym razem boss uciekł! Spróbujcie jeszcze raz, na pewno dacie radę!";
  }
  speakSequence([{ lang: "pl", text: endSpeech }]);
}

function renderPartyEndScreen(rewardedNames = []) {
  const pg = state.partyGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !pg) return;

  let title = "Koniec gry!";
  let emoji = "🏆🎉";
  if (pg.mode === "duel" && pg.winner) {
    title = `Wygrywa ${escapePartyHtml(pg.winner.name)}!`;
    emoji = "⚔️🏆🎉";
  } else if (pg.winner === "team") {
    title = pg.mode === "robot" ? "Mega Robot pokonany!" : "Smok pokonany!";
    emoji = pg.mode === "robot" ? "🤖💥🏆" : "🐉💥🏆";
  } else {
    title = "Boss tym razem uciekł!";
    emoji = "🛡️💪";
  }

  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-fuchsia-400 p-6 text-center max-w-xl mx-auto">
      <div class="text-6xl mb-2">${emoji}</div>
      <h2 class="text-2xl md:text-3xl font-extrabold text-slate-900 mb-3">${title}</h2>

      <div class="grid grid-cols-2 gap-3 mb-4">
        ${pg.players.map(pl => `
          <div class="p-3 rounded-2xl bg-slate-50 border-2 border-slate-200 flex flex-col items-center">
            ${getPartySafeAvatarHtml(pl, 56)}
            <div class="font-extrabold text-sm text-slate-900 mt-1">${escapePartyHtml(pl.name)}</div>
            <div class="text-xs font-bold text-emerald-700">✅ Trafienia: ${pl.correct}</div>
            <div class="text-xs font-bold text-rose-600">❌ Błędy: ${pl.mistakes}</div>
          </div>
        `).join("")}
      </div>

      ${rewardedNames.length > 0 ? `
        <div class="mb-4 p-2.5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs md:text-sm font-extrabold text-amber-950">
          ⭐ Nagrody zapisane: ${rewardedNames.join(" • ")}
        </div>
      ` : ""}

      <div class="flex flex-col gap-2.5">
        <button type="button" onclick="startPartyMatch()" class="kid-card w-full py-3.5 rounded-2xl bg-gradient-to-r from-fuchsia-600 to-rose-500 text-white font-extrabold text-base shadow-lg">
          🔄 Rewanż / Zagraj jeszcze raz!
        </button>
        <button type="button" onclick="openPartySetupScreen()" class="kid-card w-full py-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-sm border-2 border-amber-300">
          ⚙️ Zmień graczy, poziom lub tryb
        </button>
        <button type="button" onclick="exitPartyToHome()" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">
          🏠 Wróć do Lekcji
        </button>
      </div>
    </div>
  `;
}

// ------------------------------------------------------------------------
// AUTOMATYCZNE "CO NOWEGO?" DLA NOWOŚCI v16.34 (TRYB Z GOŚCIEM + MIKROFON)
// ------------------------------------------------------------------------
function speakPartyWhatsNewAnnouncement() {
  speakSequence([
    {
      lang: "pl",
      text: "Cześć! Mam super nowość! Teraz możecie grać razem z gościem albo z bratem w Pojedynek, ze Smokiem albo z Mega Robotem! Można wybrać, czy gość ma poziom Igora czy Huberta, w pojedynku widać jak spada życie trafionego awatara, a w trakcie walki pojawiają się też zadania do mikrofonu!"
    }
  ]);
}

function injectPartyCardIntoWhatsNewModal() {
  const modal = document.getElementById("whatsNewModal");
  if (!modal) return;
  const old = document.getElementById("whatsNewPartyModeCard");
  if (old) old.remove();

  const card = document.createElement("div");
  card.id = "whatsNewPartyModeCard";
  card.className = "mb-3 p-3.5 rounded-2xl bg-gradient-to-r from-fuchsia-50 via-rose-50 to-amber-50 border-3 border-fuchsia-400 text-left shadow-sm";
  card.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
      <span class="px-2.5 py-0.5 rounded-full bg-fuchsia-600 text-white font-extrabold text-[10px] uppercase">🆕 NOWOŚĆ v${typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.34"}!</span>
      <button type="button" onclick="if(typeof closeWhatsNewModal==='function') closeWhatsNewModal(); openPartySetupScreen('duel','guest');"
        class="kid-card px-3 py-1 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-700 text-white font-extrabold text-xs shadow">
        🎉 Zagraj z Gościem ▶
      </button>
    </div>
    <div class="font-extrabold text-base text-fuchsia-950">🎉 Nowy Tryb 2 Graczy: Graj z Gościem lub Bratem!</div>
    <div class="text-xs font-bold text-slate-700 mt-1 space-y-0.5">
      <div>• ⚔️ Pojedynek 1 na 1, 🐉 Razem na Smoka oraz 🤖 Razem na Robota (z Gościem lub z Bratem).</div>
      <div>• Wybór poziomu trudności Gościa (jak Igor 4 l. lub jak Hubert 6 l.) i pytania do 🎤 mikrofonu!</div>
      <div>• Poprawiona animacja obrażeń: przy pomyłce wyraźnie obrywa właściwy awatar i spada mu pasek ❤️.</div>
    </div>
  `;

  const targetList =
    modal.querySelector("#whatsNewList") ||
    modal.querySelector("#whatsNewBody") ||
    modal.querySelector(".space-y-3") ||
    modal.querySelector(".space-y-2");

  if (targetList) {
    targetList.prepend(card);
  } else {
    const heading = modal.querySelector("h2, h3");
    if (heading && heading.parentNode) heading.insertAdjacentElement("afterend", card);
  }
}

if (typeof openWhatsNewModal === "function") {
  const _origOpenWhatsNewV1634 = openWhatsNewModal;
  openWhatsNewModal = function() {
    const res = _origOpenWhatsNewV1634.apply(this, arguments);
    injectPartyCardIntoWhatsNewModal();
    if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
    setTimeout(speakPartyWhatsNewAnnouncement, 190);
    return res;
  };
}

speakWhatsNewTour = function() {
  speakPartyWhatsNewAnnouncement();
};
