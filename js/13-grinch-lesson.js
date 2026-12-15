/* ============================================================================
   PLIK: js/13-grinch-lesson.js
   LEKCJA DLA OBU BRACI: "💚 GRINCH I EMOCJE" + EASTER EGG ZA 0 BŁĘDÓW (7 SCENEK)
   ============================================================================ */

(function ensureGrinchEasterEggStyles() {
  if (document.getElementById("grinchEasterEggStyles")) return;
  const style = document.createElement("style");
  style.id = "grinchEasterEggStyles";
  style.textContent = `
    @keyframes grinchSneakMove {
      0%   { left: -18%; transform: translateY(0px) rotate(-6deg); }
      25%  { left: 12%;  transform: translateY(-7px) rotate(4deg); }
      50%  { left: 32%;  transform: translateY(0px) rotate(-5deg); }
      75%  { left: 48%;  transform: translateY(-8px) rotate(5deg); }
      100% { left: 56%;  transform: translateY(0px) rotate(8deg) scale(1.06); }
    }
    @keyframes grinchEscapeBounce {
      0%   { transform: translateX(0px) translateY(0px) rotate(-3deg); }
      25%  { transform: translateX(26px) translateY(-10px) rotate(4deg); }
      50%  { transform: translateX(52px) translateY(0px) rotate(-4deg); }
      75%  { transform: translateX(18px) translateY(-9px) rotate(5deg); }
      100% { transform: translateX(0px) translateY(0px) rotate(-3deg); }
    }
    @keyframes grinchLootWobble {
      0%, 100% { transform: rotate(-10deg) scale(1); }
      50%      { transform: rotate(12deg) scale(1.06); }
    }
    @keyframes grinchPopReturn {
      0%   { transform: scale(0.35) rotate(-14deg); opacity: 0; }
      70%  { transform: scale(1.14) rotate(4deg); opacity: 1; }
      100% { transform: scale(1) rotate(0deg); opacity: 1; }
    }
    .grinch-ee-sneak  { animation: grinchSneakMove 1.85s ease-in-out forwards; }
    .grinch-ee-escape { animation: grinchEscapeBounce 1.35s ease-in-out infinite; }
    .grinch-ee-wobble { animation: grinchLootWobble 0.55s ease-in-out infinite; }
    .grinch-ee-return { animation: grinchPopReturn 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; }
  `;
  document.head.appendChild(style);
})();

function getCustomGrinchSvg(type, size = "1em") {
  if (type === "grinch") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Grinch">
      <path d="M32 6 C35 12 46 14 52 24 C56 30 58 34 54 40 C52 50 42 58 32 58 C22 58 12 50 10 40 C6 34 8 30 12 24 C18 14 29 12 32 6 Z" fill="#84cc16" stroke="#3f6212" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M16 24 Q24 20 29 27" stroke="#14532d" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M48 24 Q40 20 35 27" stroke="#14532d" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <ellipse cx="23" cy="31" rx="6" ry="4.5" fill="#fef08a" stroke="#3f6212" stroke-width="1.8"/>
      <ellipse cx="41" cy="31" rx="6" ry="4.5" fill="#fef08a" stroke="#3f6212" stroke-width="1.8"/>
      <circle cx="24" cy="31" r="2.2" fill="#1e293b"/><circle cx="40" cy="31" r="2.2" fill="#1e293b"/>
      <ellipse cx="32" cy="38" rx="4" ry="2.6" fill="#4d7c0f"/>
      <path d="M18 44 Q32 54 46 44" stroke="#14532d" stroke-width="2.6" stroke-linecap="round" fill="none"/>
    </svg>`;
  }
  if (type === "green_fur") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Green fur">
      <path d="M10 38 L6 28 L16 24 L14 14 L25 18 L32 8 L39 18 L50 14 L48 24 L58 28 L54 38 L58 48 L46 48 L42 56 L32 50 L22 56 L18 48 L6 48 Z" fill="#65a30d" stroke="#365314" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M18 32 L24 24 L29 33 L35 22 L41 33 L47 26" stroke="#bef264" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
      <path d="M20 42 L27 36 L33 44 L39 36 L45 43" stroke="#d9f99d" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
    </svg>`;
  }
  if (type === "grumpy") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Grumpy">
      <circle cx="32" cy="34" r="24" fill="#84cc16" stroke="#365314" stroke-width="2.5"/>
      <path d="M15 24 L29 30" stroke="#14532d" stroke-width="4" stroke-linecap="round"/>
      <path d="M49 24 L35 30" stroke="#14532d" stroke-width="4" stroke-linecap="round"/>
      <circle cx="23" cy="33" r="4" fill="#fef08a" stroke="#365314" stroke-width="1.6"/>
      <circle cx="41" cy="33" r="4" fill="#fef08a" stroke="#365314" stroke-width="1.6"/>
      <circle cx="23.5" cy="33.5" r="1.8" fill="#0f172a"/><circle cx="40.5" cy="33.5" r="1.8" fill="#0f172a"/>
      <path d="M21 48 Q32 39 43 48" stroke="#14532d" stroke-width="3.2" stroke-linecap="round" fill="none"/>
      <path d="M47 12 L52 17 M53 11 L48 18" stroke="#dc2626" stroke-width="2.5" stroke-linecap="round"/>
    </svg>`;
  }
  if (type === "sad") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Sad">
      <circle cx="32" cy="33" r="24" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/>
      <path d="M16 26 Q22 22 27 24" stroke="#365314" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <path d="M48 26 Q42 22 37 24" stroke="#365314" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <circle cx="23" cy="31" r="3.2" fill="#1e293b"/><circle cx="41" cy="31" r="3.2" fill="#1e293b"/>
      <path d="M20 38 C17 43 23 45 22 40 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2"/>
      <path d="M22 47 Q32 39 42 47" stroke="#365314" stroke-width="3" stroke-linecap="round" fill="none"/>
    </svg>`;
  }
  if (type === "happy") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Happy">
      <circle cx="32" cy="33" r="24" fill="#a3e635" stroke="#3f6212" stroke-width="2.5"/>
      <path d="M18 29 Q23 23 28 29" stroke="#14532d" stroke-width="3" stroke-linecap="round" fill="none"/>
      <path d="M36 29 Q41 23 46 29" stroke="#14532d" stroke-width="3" stroke-linecap="round" fill="none"/>
      <circle cx="17" cy="36" r="3.5" fill="#fca5a5" opacity="0.8"/>
      <circle cx="47" cy="36" r="3.5" fill="#fca5a5" opacity="0.8"/>
      <path d="M19 39 Q32 53 45 39" stroke="#14532d" stroke-width="3.2" stroke-linecap="round" fill="none"/>
    </svg>`;
  }
  if (type === "cave") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block drop-shadow-sm" aria-label="Cave">
      <path d="M4 56 L14 22 L28 10 L44 16 L58 34 L60 56 Z" fill="#64748b" stroke="#334155" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M18 24 L28 10 L38 22 L32 20 L26 24 Z" fill="#f8fafc"/>
      <path d="M20 56 L20 38 C20 27 44 27 44 38 L44 56 Z" fill="#0f172a" stroke="#1e293b" stroke-width="2"/>
      <circle cx="28" cy="42" r="2.2" fill="#facc15"/><circle cx="36" cy="42" r="2.2" fill="#facc15"/>
    </svg>`;
  }
  return "";
}

const GRINCH_LESSON_DEF = {
  id: "grinch_story",
  title: "💚 Grinch i Emocje (Grinch)",
  subtitle: "Zielone futro, jaskinia oraz emocje Grincha — dla Igora i Huberta!",
  icon: "💚🏔️",
  color: "from-lime-500 to-emerald-700",
  borderColor: "border-lime-500",
  type: "vocab",
  items: [
    { en: "Green fur", pl: "Zielone futro", phonetic: "grin fer", icon: getCustomGrinchSvg("green_fur", "1em"), age: [4, 6] },
    { en: "Sad",       pl: "Smutny",        phonetic: "sad",      icon: getCustomGrinchSvg("sad", "1em"),       age: [4, 6] },
    { en: "Happy",     pl: "Szczęśliwy",    phonetic: "hapi",     icon: getCustomGrinchSvg("happy", "1em"),     age: [4, 6] },
    { en: "Grumpy",    pl: "Zrzędliwy",     phonetic: "grampi",   icon: getCustomGrinchSvg("grumpy", "1em"),    age: [4, 6] },
    { en: "Cave",      pl: "Jaskinia",      phonetic: "kejw",     icon: getCustomGrinchSvg("cave", "1em"),      age: [4, 6] },
    { en: "Grinch",    pl: "Grinch",        phonetic: "grincz",   icon: getCustomGrinchSvg("grinch", "1em"),    age: [4, 6] },
    { en: "Heart",     pl: "Serce",         phonetic: "hart",     icon: "❤️",                                   age: [4, 6] },
    { en: "Smile",     pl: "Uśmiech",       phonetic: "smajl",    icon: "😄",                                   age: [4, 6] }
  ]
};

(function registerGrinchLessonIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === GRINCH_LESSON_DEF.id)) return;
    const xmasIdx = arr.findIndex(l => l && l.id === "christmas_santa");
    const snowIdx = arr.findIndex(l => l && l.id === "snowman_winter");
    const copy = JSON.parse(JSON.stringify(GRINCH_LESSON_DEF));
    if (xmasIdx >= 0) arr.splice(xmasIdx + 1, 0, copy);
    else if (snowIdx >= 0) arr.splice(snowIdx + 1, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

const _origNormalizeIconV1622 = typeof normalizeCustomIconForWord === "function" ? normalizeCustomIconForWord : null;
if (_origNormalizeIconV1622) {
  normalizeCustomIconForWord = function(item, inlineEm = false) {
    const res = _origNormalizeIconV1622(item, inlineEm);
    if (!res || !res.en) return res;
    const k = String(res.en).trim().toLowerCase();
    if (k === "green fur") res.icon = getCustomGrinchSvg("green_fur", "1em");
    else if (k === "grumpy") res.icon = getCustomGrinchSvg("grumpy", "1em");
    else if (k === "sad") res.icon = getCustomGrinchSvg("sad", "1em");
    else if (k === "happy") res.icon = getCustomGrinchSvg("happy", "1em");
    else if (k === "cave") res.icon = getCustomGrinchSvg("cave", "1em");
    else if (k === "grinch") res.icon = getCustomGrinchSvg("grinch", "1em");
    return res;
  };
}

if (typeof SPEECH_HOMOPHONES_MAP !== "undefined") {
  Object.assign(SPEECH_HOMOPHONES_MAP, {
    "green fur": ["green for", "green four", "green far", "green fair", "grin fur", "grin for", "green fire"],
    "grumpy":    ["grampy", "grandpa", "crumpy", "bumpy", "jumpy", "grump"],
    "cave":      ["gave", "save", "wave", "cafe", "kave", "cape"],
    "sad":       ["said", "sat", "set", "dad", "mad", "send"],
    "happy":     ["happi", "hapi", "hippie", "pappy"],
    "grinch":    ["green", "grin", "cringe", "prince", "wrench", "grinchs"],
    "heart":     ["hard", "art", "hat", "hot", "hurt", "part"],
    "smile":     ["small", "smell", "mile", "style"]
  });
}

// ============================================================================
// EASTER EGG: BEZBŁĘDNA LEKCJA GRINCHA (0 BŁĘDÓW) -> LOSOWA KRADZIEŻ GRINCHA!
// ============================================================================
const GRINCH_HEIST_IDS = ["tree", "presents", "avatar", "pet", "stars", "sweets", "chest"];

function playGrinchSneakyMusic() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    // Skradankowe "tip-toe" pizzicato (C3 -> Eb3 -> F#3 -> G3 -> skok!)
    const notes = [
      [196.0, 0.00, 0.14], [233.08, 0.24, 0.14], [277.18, 0.48, 0.14], [293.66, 0.72, 0.14],
      [277.18, 0.96, 0.14], [233.08, 1.20, 0.14], [196.0, 1.44, 0.18],
      [392.0, 1.80, 0.12], [523.25, 1.94, 0.12], [659.25, 2.08, 0.28]
    ];
    notes.forEach(([freq, offset, dur]) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = offset >= 1.8 ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, now + offset);
      gain.gain.setValueAtTime(offset >= 1.8 ? 0.16 : 0.22, now + offset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + offset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + offset);
      osc.stop(now + offset + dur + 0.02);
    });
  } catch (e) {}
}

function pickNextGrinchHeistId() {
  const bagKey = "akademia_grinch_heist_bag_v1";
  const lastKey = "akademia_grinch_heist_last_v1";
  let bag = [];
  let lastId = "";
  try {
    const raw = localStorage.getItem(bagKey);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) bag = parsed.filter(id => GRINCH_HEIST_IDS.includes(id));
    }
    lastId = localStorage.getItem(lastKey) || "";
  } catch (e) {}

  if (bag.length === 0) {
    bag = typeof shuffleArray === "function" ? shuffleArray(GRINCH_HEIST_IDS) : [...GRINCH_HEIST_IDS];
    if (bag.length > 1 && bag[0] === lastId) {
      const swapIdx = 1 + Math.floor(Math.random() * (bag.length - 1));
      [bag[0], bag[swapIdx]] = [bag[swapIdx], bag[0]];
    }
  }

  const chosen = bag.shift();
  try {
    localStorage.setItem(bagKey, JSON.stringify(bag));
    localStorage.setItem(lastKey, chosen);
  } catch (e) {}
  return chosen;
}

function buildGrinchHeistScenario(heistId, profKey) {
  const playerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
  const p = (typeof ensurePlayerStructure === "function" && state.stats && state.stats[profKey])
    ? ensurePlayerStructure(state.stats[profKey])
    : { avatar: {} };

  if (heistId === "tree") {
    return {
      id: "tree",
      badge: "🎄 ALARM ŚWIĄTECZNY!",
      title: "Grinch kradnie choinkę!",
      itemHtml: `<div class="text-7xl leading-none drop-shadow-lg">🎄</div>`,
      stolenMsg: "Hi, hi, hi! Zabieram Twoją piękną choinkę do mojej jaskini!",
      speakStealEn: "Oh no! Grumpy Grinch is stealing the Christmas tree!",
      speakStealPl: "O nie! Zrzędliwy Grinch podkrada choinkę! Szybko, kliknij przycisk i go złap!",
      returnText: "Choinka bezpiecznie wróciła do pokoju! 🎄✨"
    };
  }
  if (heistId === "presents") {
    return {
      id: "presents",
      badge: "🎁 ALARM PREZENTOWY!",
      title: "Grinch kradnie wszystkie prezenty!",
      itemHtml: `<div class="text-6xl leading-none drop-shadow-lg">🎁🎀🎁</div>`,
      stolenMsg: "Hi, hi, hi! Wszystkie prezenty spod choinki lecą do mojego worka!",
      speakStealEn: "Oh no! Grinch is stealing all the presents!",
      speakStealPl: "O nie! Grinch pakuje wszystkie prezenty do worka! Szybko, złap go!",
      returnText: "Wszystkie prezenty wróciły bezpiecznie pod choinkę! 🎁✨"
    };
  }
  if (heistId === "avatar") {
    const avatarHtml = typeof renderBoyAvatarSvg === "function"
      ? renderBoyAvatarSvg(profKey, 86)
      : `<div class="text-7xl">👦</div>`;
    return {
      id: "avatar",
      badge: "🚨 PORYWACZ AWATARÓW!",
      title: `Grinch porywa awatara: ${playerName}!`,
      itemHtml: `<div class="inline-flex items-center justify-center">${avatarHtml}</div>`,
      stolenMsg: `Hi, hi, hi! ${playerName} zna angielski za dobrze — zabieram go do jaskini!`,
      speakStealEn: "Oh no! Grinch is stealing your hero!",
      speakStealPl: `O rety! Grinch próbuje porwać Twojego bohatera! Kliknij szybko i uwolnij go!`,
      returnText: `${playerName} bezpiecznie wrócił ze swoimi ubraniami! 🛡️✨`
    };
  }
  if (heistId === "pet") {
    const petId = p.avatar && p.avatar.pet;
    const petObj = (typeof COMPANION_PETS !== "undefined" && petId)
      ? COMPANION_PETS.find(a => a.id === petId)
      : null;
    const petIcon = petObj ? petObj.icon : "🦉";
    const petName = petObj ? petObj.pl : "Mądrą Sówkę";
    return {
      id: "pet",
      badge: "🐾 RATUJMY TOWARZYSZA!",
      title: `Grinch podkrada: ${petName}!`,
      itemHtml: `<div class="text-7xl leading-none drop-shadow-lg">${petIcon}</div>`,
      stolenMsg: `Hi, hi, hi! Ten zwierzak będzie teraz mieszkać w mojej jaskini!`,
      speakStealEn: "Oh no! Grinch is stealing your friend!",
      speakStealPl: `O nie! Grinch próbuje porwać Twojego przyjaciela! Kliknij szybko i go uratuj!`,
      returnText: `${petIcon} Twój towarzysz wrócił cały i szczęśliwy! ❤️✨`
    };
  }
  if (heistId === "stars") {
    return {
      id: "stars",
      badge: "⭐ ALARM W SKARBCU!",
      title: "Grinch kradnie złote gwiazdki!",
      itemHtml: `<div class="text-6xl leading-none drop-shadow-lg">⭐🌟⭐</div>`,
      stolenMsg: "Hi, hi, hi! Zgarniam cały worek Twoich złotych gwiazdek!",
      speakStealEn: "Oh no! Grinch is stealing your golden stars!",
      speakStealPl: "O nie! Grinch zgarnia Twoje złote gwiazdki! Złap go szybko!",
      returnText: "Wszystkie złote gwiazdki są bezpieczne na Twoim koncie! ⭐✨"
    };
  }
  if (heistId === "sweets") {
    const gbIcon = typeof getCustomChristmasSvg === "function" ? getCustomChristmasSvg("gingerbread", 54) : "🍪";
    return {
      id: "sweets",
      badge: "🥞 ALARM W KUCHNI!",
      title: "Grinch podkrada pankejki i pierniki!",
      itemHtml: `<div class="flex items-center justify-center gap-1 text-6xl leading-none drop-shadow-lg"><span>🥞</span>${gbIcon}</div>`,
      stolenMsg: "Mniam, mniam! Zabieram wszystkie pyszne pankejki i pierniczki!",
      speakStealEn: "Oh no! Grinch is stealing the pancakes and gingerbread!",
      speakStealPl: "O nie! Grinch podkrada pyszne pankejki i pierniki! Zatrzymaj łakomczucha!",
      returnText: "Pankejki i pierniczki uratowane! 🥞🍪✨"
    };
  }
  return {
    id: "chest",
    badge: "👑 ALARM SKRZYNIOWY!",
    title: "Grinch ciągnie Złotą Skrzynię!",
    itemHtml: `<div class="text-6xl leading-none drop-shadow-lg">👑🎁</div>`,
    stolenMsg: "Uff, ale ciężka! Ale i tak zabiorę tę Złotą Skrzynię do jaskini!",
    speakStealEn: "Oh no! Grinch is stealing the golden chest!",
    speakStealPl: "O nie! Grinch próbuje ukraść Złotą Skrzynię ze skarbami! Szybko, złap go!",
    returnText: "Złota Skrzynia uratowana z łap Grincha! 👑🎁✨"
  };
}

function clearGrinchHeistTimers() {
  clearTimeout(window._grinchHeistPhaseTimer);
  window._grinchHeistPhaseTimer = null;
}

function showGrinchPerfectEasterEgg(profKey) {
  clearGrinchHeistTimers();
  const heistId = pickNextGrinchHeistId();
  const sc = buildGrinchHeistScenario(heistId, profKey);
  window._activeGrinchHeist = { sc, profKey, caught: false };

  let ov = document.getElementById("grinchEasterEggOverlay");
  if (!ov) {
    ov = document.createElement("div");
    ov.id = "grinchEasterEggOverlay";
    document.body.appendChild(ov);
  }

  ov.className = "fixed inset-0 z-[85] bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-3";
  ov.innerHTML = `
    <div id="grinchEeCard" class="max-w-lg w-full rounded-3xl border-4 border-lime-400 bg-gradient-to-b from-slate-900 via-emerald-950 to-slate-900 text-white p-5 shadow-2xl text-center relative overflow-hidden">
      <div id="grinchEeBadge" class="inline-block px-3.5 py-1 rounded-full bg-lime-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider mb-2">
        🎉 100% BEZ BŁĘDÓW! • ${sc.badge}
      </div>
      <h2 id="grinchEeTitle" class="text-xl md:text-2xl font-extrabold text-lime-300 mb-3">${sc.title}</h2>

      <div id="grinchEeStage" class="relative h-48 sm:h-52 rounded-3xl border-3 border-lime-500/70 bg-gradient-to-b from-indigo-950 via-slate-900 to-emerald-950 overflow-hidden mb-3 shadow-inner flex items-center justify-center">
        <!-- Gwiazdki tła i jaskinia w oddali -->
        <div class="absolute top-2 left-4 text-lg opacity-75">✨</div>
        <div class="absolute top-3 right-6 text-xl opacity-75">🌙</div>
        <div class="absolute bottom-1 left-3 opacity-35">${getCustomGrinchSvg("cave", 54)}</div>

        <!-- Faza 1: Grinch skrada się z lewej, a skarb stoi po prawej -->
        <div id="grinchEeSneakActor" class="grinch-ee-sneak absolute bottom-6 z-30 flex items-center gap-1">
          <span class="text-2xl">🛍️</span>
          ${getCustomGrinchSvg("grinch", 88)}
        </div>
        <div id="grinchEeTargetStand" class="absolute bottom-6 right-8 sm:right-12 z-20 transition-all duration-300">
          ${sc.itemHtml}
        </div>
      </div>

      <p id="grinchEeDesc" class="text-xs md:text-sm font-bold text-lime-100 min-h-[38px] mb-3">
        👀 Ciii... Ktoś w zielonym futrze skrada się na palcach!
      </p>

      <div id="grinchEeActions">
        <button id="grinchEeCatchBtn" onclick="catchGrinchEasterEgg()" class="kid-card w-full py-3.5 px-5 rounded-2xl bg-gradient-to-r from-rose-500 via-red-600 to-amber-500 text-white font-extrabold text-base shadow-xl border-2 border-amber-300">
          🚨 ZŁAP GRINCHA! Oddaj to!
        </button>
      </div>
    </div>
  `;

  playGrinchSneakyMusic();

  // Po 1.85 s Grinch chwyta skarb i próbuje uciec!
  window._grinchHeistPhaseTimer = setTimeout(() => {
    const active = window._activeGrinchHeist;
    if (!active || active.caught) return;

    const stage = document.getElementById("grinchEeStage");
    const desc = document.getElementById("grinchEeDesc");
    const catchBtn = document.getElementById("grinchEeCatchBtn");

    if (stage) {
      stage.innerHTML = `
        <div class="absolute top-2 left-4 text-lg opacity-75">✨</div>
        <div class="absolute top-3 right-6 text-xl opacity-75">🌙</div>
        <div class="absolute bottom-1 right-3 opacity-45">${getCustomGrinchSvg("cave", 58)}</div>
        <div class="grinch-ee-escape flex items-center justify-center gap-2 z-30">
          <span class="text-3xl opacity-80">💨</span>
          <div class="relative flex items-center">
            ${getCustomGrinchSvg("grumpy", 84)}
            <div class="grinch-ee-wobble -ml-2">${sc.itemHtml}</div>
          </div>
        </div>
      `;
    }
    if (desc) desc.textContent = `💚 „${sc.stolenMsg}”`;
    if (catchBtn) catchBtn.classList.add("tutorial-highlight");

    if (typeof speakSequence === "function") {
      speakSequence([
        { lang: "en", text: sc.speakStealEn },
        { lang: "pl", text: sc.speakStealPl }
      ]);
    }
  }, 1850);
}

function catchGrinchEasterEgg() {
  const active = window._activeGrinchHeist;
  if (!active || active.caught) return;
  active.caught = true;
  clearGrinchHeistTimers();
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  if (typeof playEffect === "function") playEffect("fanfare");

  const { sc } = active;
  const badge = document.getElementById("grinchEeBadge");
  const title = document.getElementById("grinchEeTitle");
  const stage = document.getElementById("grinchEeStage");
  const desc = document.getElementById("grinchEeDesc");
  const actions = document.getElementById("grinchEeActions");

  if (badge) {
    badge.className = "inline-block px-3.5 py-1 rounded-full bg-emerald-400 text-slate-950 font-extrabold text-xs uppercase tracking-wider mb-2";
    badge.textContent = "✅ GRINCH ZŁAPANY! • NIESPODZIANKA ZA 0 BŁĘDÓW!";
  }
  if (title) {
    title.className = "text-xl md:text-2xl font-extrabold text-amber-300 mb-3";
    title.textContent = "😂 „Ha ha! Tylko żartowałem! Happy Grinch!”";
  }
  if (stage) {
    stage.innerHTML = `
      <div class="grinch-ee-return flex items-center justify-center gap-4 z-30">
        <div class="flex flex-col items-center">
          ${getCustomGrinchSvg("happy", 82)}
          <span class="text-xs font-extrabold text-lime-300 mt-1">❤️ Happy!</span>
        </div>
        <div class="text-3xl">✨</div>
        <div class="flex flex-col items-center">
          ${sc.itemHtml}
          <span class="text-xs font-extrabold text-emerald-300 mt-1">✓ Odzyskane!</span>
        </div>
      </div>
    `;
  }
  if (desc) desc.textContent = `${sc.returnText} Grinch jest pod wrażeniem, że nie zrobiłeś ani jednego błędu!`;
  if (actions) {
    actions.innerHTML = `
      <button onclick="closeGrinchEasterEgg()" class="kid-card w-full py-3.5 px-5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-extrabold text-base shadow-xl">
        🏆 Super! Zobacz mój wynik ▶
      </button>
    `;
  }

  if (typeof speakSequence === "function") {
    speakSequence([
      { lang: "en", text: "Haha! Just joking! I am happy now! You are a champion!" },
      { lang: "pl", text: "Złapałeś Grincha! Tylko żartował — oddaje wszystko z powrotem i gratuluje rundy bez ani jednego błędu!" }
    ]);
  }
}

function closeGrinchEasterEgg() {
  clearGrinchHeistTimers();
  window._activeGrinchHeist = null;
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  const ov = document.getElementById("grinchEasterEggOverlay");
  if (ov) ov.remove();

  // Jeśli w trakcie kończenia lekcji wpadła skrzynka za odznakę, otwieramy ją dopiero teraz
  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && typeof processNextRewardInQueue === "function") {
    setTimeout(() => processNextRewardInQueue(), 350);
  }
}

// Podpięcie pod ekran końca rundy — uruchamia Easter Egga wyłącznie przy 0 błędów w lekcji Grincha
const _origRenderEndRoundScreenV1623 = typeof renderEndRoundScreen === "function" ? renderEndRoundScreen : null;
if (_origRenderEndRoundScreenV1623) {
  renderEndRoundScreen = function() {
    const finishedLessonId = state.currentLessonId || state.lastPlayedLessonId;
    const mainSnap = state._mainRoundSnapshot || null;
    const finalMistakes = mainSnap ? mainSnap.mistakes : state.roundMistakes;
    const finalScore = mainSnap ? mainSnap.score : state.roundScore;
    const remainingSkipped = Array.isArray(state.skippedQueue) ? state.skippedQueue.length : 0;
    const inBoss = typeof isAnyBossBattleMode === "function" ? isAnyBossBattleMode() : Boolean(state.isCoopDragonMode);

    const shouldTriggerGrinchEasterEgg = Boolean(
      finishedLessonId === "grinch_story" &&
      !state.isExamMode &&
      !state.isHardWordsMode &&
      !inBoss &&
      state.profile !== "duel" &&
      !state.isRematchPhase &&
      !state.isSkippedReplayPhase &&
      remainingSkipped === 0 &&
      finalMistakes === 0 &&
      finalScore > 0
    );

    if (!shouldTriggerGrinchEasterEgg) {
      return _origRenderEndRoundScreenV1623.apply(this, arguments);
    }

    const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";

    // Wstrzymujemy natychmiastowe wyskoczenie ewentualnej skrzynki za odznakę, żeby nie zasłoniła Grincha
    const origProcessQueue = window.processNextRewardInQueue;
    window.processNextRewardInQueue = function() {};
    try {
      _origRenderEndRoundScreenV1623.apply(this, arguments);
    } finally {
      window.processNextRewardInQueue = origProcessQueue;
    }

    setTimeout(() => {
      showGrinchPerfectEasterEgg(profKey);
    }, 350);
  };
}
