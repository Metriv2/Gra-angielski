/* ============================================================================
   PLIK: js/19-guest-duel-coop.js (v16.35)
   KONFIGURATOR TRYBU 2 GRACZY (GOŚĆ / BRACIA) PODPIĘTY 1:1 POD SILNIK 06/07/08
   - SMOK (10 HP, MIN. 2x MIC), ROBOT (20 HP, MIN. 4x MIC), POJEDYNEK (7 ❤️, + MIC)
   - WYBÓR POZIOMU GOŚCIA (IGOR 4 L. / HUBERT 6 L.)
   - W TRYBIE Z GOŚCIEM BRAK SKRZYŃ — NAGRODA TO ZŁOTE GWIAZDKI ⭐ DLA GOSPODARZA
   ============================================================================ */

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
  partnerType: "guest", // "guest" | "brother"
  guestName: "Gość",
  guestLevel: "hubert", // "igor" (4 l.) | "hubert" (6 l.)
  guestAvatar: "🦊",
  mode: "duel",         // "duel" | "dragon" | "robot"
  lessonFilter: "all"
};

function stopPartySpeechRec() {
  // Zgodność z js/04-audio-tour.js — mikrofon obsługuje teraz główny silnik js/08
}

function getPartyAvailableLessons() {
  if (typeof getArenaSelectableLessons === "function") return getArenaSelectableLessons();
  const src = (state && Array.isArray(state.lessons)) ? state.lessons : [];
  return src.filter(l => l && !l.testOnly && Array.isArray(l.items) && l.items.length > 0);
}

function openPartySetupScreen(presetMode = null, presetPartner = null) {
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  const keepReturnTata = (state.profile === "tata" || state.returnProfileAfterBrothers === "tata");
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true, false);
  if (keepReturnTata) state.returnProfileAfterBrothers = "tata";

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
    { lang: "pl", text: "Wybierz gospodarza, ustaw Gościa lub brata i wybierz tryb: Pojedynek, Smok albo Potężny Robot!" }
  ]);
}

function setPartyCfgField(field, value) {
  window._partySetupCfg[field] = value;
  playEffect("beep");
  renderPartySetupScreen();
}

function updatePartyGuestNameInput(val) {
  window._partySetupCfg.guestName = String(val || "").replace(/[<>]/g, "").slice(0, 14);
}

function exitPartyToHome() {
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  state.guestSession = null;
  state.currentLessonId = null;
  state.currentSubMode = "listen_pick";
  if (typeof showLessonMenu === "function") showLessonMenu();
}

function renderPartySetupScreen() {
  const mc = document.getElementById("mainContainer");
  if (!mc) return;
  const cfg = window._partySetupCfg;
  const hostName = cfg.host === "igor" ? "Igor" : "Hubert";
  const otherBrotherName = cfg.host === "igor" ? "Hubert" : "Igor";
  const lessons = getPartyAvailableLessons();
  const isTataSandbox = typeof isTataSandboxBrothersMode === "function" && isTataSandboxBrothersMode();

  const guestNameDisplay = (cfg.guestName || "").trim() || "Gość";
  const p2Summary = cfg.partnerType === "brother"
    ? `${otherBrotherName} (${otherBrotherName === "Igor" ? "4 l." : "6 l."})`
    : `${guestNameDisplay} (${cfg.guestLevel === "igor" ? "poziom Igora 4 l." : "poziom Huberta 6 l."})`;

  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-fuchsia-400 p-4 md:p-6 max-w-3xl mx-auto w-full">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4 pb-3 border-b-2 border-slate-100">
        <div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="px-2.5 py-0.5 rounded-full bg-fuchsia-100 text-fuchsia-900 font-extrabold text-[11px] uppercase">🎉 Tryb 2 Graczy (Silnik 1:1)</span>
            ${isTataSandbox ? `<span class="px-2.5 py-0.5 rounded-full bg-emerald-600 text-white font-extrabold text-[10px]">🧪 TEST TATY</span>` : ""}
          </div>
          <h2 class="text-xl md:text-2xl font-extrabold text-slate-900 mt-1">Graj z Gościem lub Bratem!</h2>
        </div>
        <button type="button" onclick="exitPartyToHome()" class="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs">
          Wróć 🏠
        </button>
      </div>

      <div class="mb-4">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-2">1. Kto gra jako Gracz 1 (Gospodarz)?</div>
        <div class="grid grid-cols-2 gap-2.5">
          <button type="button" onclick="setPartyCfgField('host','hubert')"
            class="kid-card p-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 ${cfg.host === 'hubert' ? 'bg-sky-600 text-white border-sky-800 shadow-lg' : 'bg-sky-50 text-sky-950 border-sky-200'}">
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg('hubert', 36) : '<span class="text-2xl">🧑</span>'} Hubert (6 lat)
          </button>
          <button type="button" onclick="setPartyCfgField('host','igor')"
            class="kid-card p-3 rounded-2xl border-3 font-extrabold text-sm md:text-base flex items-center justify-center gap-2 ${cfg.host === 'igor' ? 'bg-amber-500 text-white border-amber-700 shadow-lg' : 'bg-amber-50 text-amber-950 border-amber-200'}">
            ${typeof renderBoyAvatarSvg === "function" ? renderBoyAvatarSvg('igor', 36) : '<span class="text-2xl">👦</span>'} Igor (4 lata)
          </button>
        </div>
      </div>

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
            <div class="p-2 rounded-xl bg-amber-50 border border-amber-300 text-[11px] font-extrabold text-amber-950 text-center">
              ⭐ W grze z Gościem nie ma skrzyń — ${hostName} zdobywa złote gwiazdki, a limity skrzyń zostają nietknięte!
            </div>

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

      <div class="mb-4">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-2">3. W co gramy?</div>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          <button type="button" onclick="setPartyCfgField('mode','duel')"
            class="kid-card p-3.5 rounded-2xl border-3 text-left flex sm:flex-col items-center sm:text-center gap-2.5 ${cfg.mode === 'duel' ? 'bg-gradient-to-br from-purple-600 to-pink-600 text-white border-purple-800 shadow-lg' : 'bg-purple-50 text-purple-950 border-purple-200'}">
            <span class="text-3xl">⚔️</span>
            <div>
              <div class="font-extrabold text-sm">Pojedynek (VS)</div>
              <div class="text-[11px] opacity-90 font-bold">12 pytań • 7 ❤️ + 🎤</div>
            </div>
          </button>
          <button type="button" onclick="setPartyCfgField('mode','dragon')"
            class="kid-card p-3.5 rounded-2xl border-3 text-left flex sm:flex-col items-center sm:text-center gap-2.5 ${cfg.mode === 'dragon' ? 'bg-gradient-to-br from-rose-600 to-amber-600 text-white border-rose-900 shadow-lg' : 'bg-rose-50 text-rose-950 border-rose-200'}">
            <span class="text-3xl">🐉</span>
            <div>
              <div class="font-extrabold text-sm">Groźny Smok</div>
              <div class="text-[11px] opacity-90 font-bold">10 HP • 4 ❤️ • min. 2× 🎤</div>
            </div>
          </button>
          <button type="button" onclick="setPartyCfgField('mode','robot')"
            class="kid-card p-3.5 rounded-2xl border-3 text-left flex sm:flex-col items-center sm:text-center gap-2.5 ${cfg.mode === 'robot' ? 'bg-gradient-to-br from-slate-800 via-cyan-800 to-indigo-900 text-white border-cyan-500 shadow-lg' : 'bg-cyan-50 text-cyan-950 border-cyan-200'}">
            <span class="text-3xl">🤖</span>
            <div>
              <div class="font-extrabold text-sm">Potężny Robot</div>
              <div class="text-[11px] opacity-90 font-bold">20 HP • 5 ❤️ • min. 4× 🎤</div>
            </div>
          </button>
        </div>
      </div>

      <div class="mb-5">
        <div class="text-xs font-extrabold uppercase text-slate-500 mb-1.5">4. Słówka z jakiej lekcji?</div>
        <select onchange="setPartyCfgField('lessonFilter', this.value)"
          class="w-full px-3.5 py-2.5 rounded-2xl border-2 border-slate-300 bg-slate-50 font-extrabold text-sm text-slate-800 focus:outline-none focus:border-fuchsia-500">
          <option value="all" ${cfg.lessonFilter === "all" ? "selected" : ""}>🎲 Wszystkie aktywne lekcje (Mix)</option>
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

function startPartyMatch() {
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  const cfg = window._partySetupCfg;
  state.arenaSelectedLessonIds = (cfg.lessonFilter && cfg.lessonFilter !== "all") ? [cfg.lessonFilter] : [];
  window._resumeInGameplay = false;

  const isGuest = cfg.partnerType === "guest";
  const guestPayload = isGuest
    ? {
        active: true,
        hostKey: cfg.host === "igor" ? "igor" : "hubert",
        guestName: (cfg.guestName || "").trim() || "Gość",
        guestLevel: cfg.guestLevel === "igor" ? "igor" : "hubert",
        guestAvatar: cfg.guestAvatar || "🦊"
      }
    : false;

  if (cfg.mode === "dragon" && typeof startCoopDragonBattle === "function") {
    return startCoopDragonBattle(guestPayload);
  }
  if (cfg.mode === "robot" && typeof startRobotBossBattle === "function") {
    return startRobotBossBattle(guestPayload);
  }
  if (typeof startDuelAllWords === "function") {
    return startDuelAllWords(guestPayload);
  }
}

function injectPartyBannerIntoMenu() {
  const mc = document.getElementById("mainContainer");
  if (!mc || !state || !state.profile || state.profile === "duel") return;
  if (state.activeMenuTab === "arena") return;
  if (document.getElementById("partyModeMenuBanner")) return;

  const pName = state.profile === "igor" ? "Igor" : (state.profile === "hubert" ? "Hubert" : "Tata");
  const banner = document.createElement("div");
  banner.id = "partyModeMenuBanner";
  banner.className = "mb-4 p-3.5 rounded-3xl bg-gradient-to-r from-fuchsia-600 via-rose-500 to-amber-500 text-white shadow-lg border-3 border-white flex flex-wrap items-center justify-between gap-3";
  banner.innerHTML = `
    <div class="flex items-center gap-3 text-left">
      <div class="text-3xl md:text-4xl bg-white/20 rounded-2xl p-2">🎉🤝</div>
      <div>
        <div class="text-[11px] font-extrabold uppercase tracking-wide text-amber-100">TRYB 2 GRACZY</div>
        <div class="font-extrabold text-base md:text-lg leading-tight">Masz gości, ${pName}? Zagrajcie razem!</div>
        <div class="text-xs font-bold text-white/90">⚔️ Pojedynek • 🐉 Smok (10 HP) • 🤖 Robot (20 HP) — z Gościem lub z Bratem!</div>
      </div>
    </div>
    <div class="flex flex-wrap gap-2">
      <button type="button" onclick="openPartySetupScreen('duel','guest')"
        class="kid-card px-4 py-2.5 rounded-2xl bg-white text-rose-700 font-extrabold text-xs md:text-sm shadow">
        🎉 Graj z Gościem!
      </button>
      <button type="button" onclick="openPartySetupScreen('dragon','brother')"
        class="kid-card px-3.5 py-2.5 rounded-2xl bg-slate-900/30 hover:bg-slate-900/45 text-white border border-white/40 font-extrabold text-xs md:text-sm">
        🐉/🤖 Bracia
      </button>
    </div>
  `;
  mc.prepend(banner);
}

if (typeof showLessonMenu === "function") {
  const _origShowLessonMenuV1635 = showLessonMenu;
  showLessonMenu = function() {
    const res = _origShowLessonMenuV1635.apply(this, arguments);
    setTimeout(injectPartyBannerIntoMenu, 30);
    return res;
  };
}
