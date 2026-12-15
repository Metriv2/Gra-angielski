/* ============================================================================
   PLIK: js/13-grinch-lesson.js
   LEKCJA DLA OBU BRACI: "💚 GRINCH I EMOCJE" (SŁÓWKA ZE ZAJĘĆ + GRAFIKI SVG)
   ============================================================================ */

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
