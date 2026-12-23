/* ============================================================================
   PLIK: js/17-coloring-workshop.js (CZĘŚĆ 1/2)
   LEKCJA: "🎨 ZIMOWY WARSZTAT I KOLOROWANKA" (7 SŁÓWEK Z KART + KOLOROWANKA SVG)
   WIDOCZNA OD RAZU DLA WSZYSTKICH, TE SAME PROSTE SŁÓWKA DLA IGORA I HUBERTA
   ============================================================================ */

(function ensureWorkshopColoringStyles() {
  if (document.getElementById("workshopColoringStyles")) return;
  const style = document.createElement("style");
  style.id = "workshopColoringStyles";
  style.textContent = `
    .ws-obj { cursor: pointer; transition: filter 0.16s ease, opacity 0.16s ease; }
    .ws-obj:hover { filter: drop-shadow(0 0 6px rgba(245, 158, 11, 0.9)); }
    @keyframes wsColorPop {
      0%   { filter: drop-shadow(0 0 0px rgba(16,185,129,0)); }
      50%  { filter: drop-shadow(0 0 12px rgba(16,185,129,0.95)); }
      100% { filter: drop-shadow(0 0 0px rgba(16,185,129,0)); }
    }
    .ws-colored-pop { animation: wsColorPop 0.65s ease; }
    .ws-crayon-active {
      transform: translateY(-7px) scale(1.08);
      box-shadow: 0 10px 18px -4px rgba(15, 23, 42, 0.35);
    }
  `;
  document.head.appendChild(style);
})();

function getCustomWorkshopSvg(type, size = 56) {
  if (type === "hot_chocolate") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block align-middle">
      <path d="M22 14 Q20 9 23 5 M32 13 Q30 8 33 4 M42 14 Q40 9 43 5" stroke="#94a3b8" stroke-width="2.5" fill="none" stroke-linecap="round"/>
      <ellipse cx="32" cy="54" rx="22" ry="5" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
      <path d="M46 28 C56 28 56 44 46 44" fill="none" stroke="#991b1b" stroke-width="5" stroke-linecap="round"/>
      <rect x="14" y="22" width="32" height="30" rx="7" fill="#dc2626" stroke="#7f1d1d" stroke-width="2.5"/>
      <ellipse cx="30" cy="23" rx="15" ry="5" fill="#78350f" stroke="#451a03" stroke-width="2"/>
      <rect x="20" y="19" width="6" height="5" rx="2" fill="#fffbeb" stroke="#cbd5e1" stroke-width="1"/>
      <rect x="27" y="18" width="6" height="5" rx="2" fill="#fffbeb" stroke="#cbd5e1" stroke-width="1"/>
      <rect x="34" y="20" width="6" height="5" rx="2" fill="#fffbeb" stroke="#cbd5e1" stroke-width="1"/>
    </svg>`;
  }
  if (type === "firework") {
    return `<svg width="${size}" height="${size}" viewBox="0 0 64 64" class="inline-block align-middle">
      <line x1="20" y1="58" x2="34" y2="38" stroke="#92400e" stroke-width="4" stroke-linecap="round"/>
      <g transform="rotate(34 36 28)">
        <polygon points="36,4 24,18 48,18" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>
        <rect x="26" y="18" width="20" height="24" rx="3" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>
        <polygon points="36,22 38,27 43,27 39,30 40,35 36,32 32,35 33,30 29,27 34,27" fill="#fde047"/>
      </g>
      <circle cx="14" cy="14" r="3" fill="#f59e0b"/>
      <circle cx="52" cy="16" r="2.5" fill="#ec4899"/>
      <circle cx="54" cy="34" r="3" fill="#facc15"/>
      <circle cx="14" cy="30" r="2.5" fill="#38bdf8"/>
    </svg>`;
  }
  return "🎨";
}

const WINTER_WORKSHOP_LESSON_DEF = {
  id: "winter_workshop",
  title: "🎨 Zimowy Warsztat i Kolorowanka",
  subtitle: "7 zimowych słówek z kart + kolorowanka ze słuchu!",
  icon: "🎨🎄",
  color: "from-rose-500 to-amber-500",
  borderColor: "border-rose-400",
  type: "vocab",
  items: [
    { en: "Snowman",        pl: "Bałwanek",         phonetic: "snołmen",       icon: "⛄",                                     age: [4, 6] },
    { en: "Hot chocolate",  pl: "Gorąca czekolada", phonetic: "hot czoklet",   icon: getCustomWorkshopSvg("hot_chocolate"),  age: [4, 6] },
    { en: "Firework",       pl: "Fajerwerk",        phonetic: "fajerłerk",     icon: getCustomWorkshopSvg("firework"),       age: [4, 6] },
    { en: "Rain",           pl: "Deszcz",           phonetic: "rejn",          icon: "🌧️",                                     age: [4, 6] },
    { en: "Reindeer",       pl: "Renifer",          phonetic: "rejndir",       icon: "🦌",                                     age: [4, 6] },
    { en: "Christmas tree", pl: "Choinka",          phonetic: "kristmas tri",  icon: "🎄",                                     age: [4, 6] },
    { en: "Snowflake",      pl: "Płatek śniegu",    phonetic: "snołflejk",     icon: "❄️",                                     age: [4, 6] }
  ]
};

(function registerWinterWorkshopIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === WINTER_WORKSHOP_LESSON_DEF.id)) return;
    const grinchIdx = arr.findIndex(l => l && l.id === "grinch_story");
    const copy = JSON.parse(JSON.stringify(WINTER_WORKSHOP_LESSON_DEF));
    if (grinchIdx >= 0) arr.splice(grinchIdx + 1, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

// 8 prostych kolorów (identyczne dla Igora i Huberta)
const WORKSHOP_CRAYONS = [
  { id: "red",    en: "Red",    pl: "czerwony",     hex: "#ef4444", light: "#fee2e2", text: "#ffffff" },
  { id: "blue",   en: "Blue",   pl: "niebieski",    hex: "#3b82f6", light: "#dbeafe", text: "#ffffff" },
  { id: "green",  en: "Green",  pl: "zielony",      hex: "#22c55e", light: "#dcfce7", text: "#ffffff" },
  { id: "yellow", en: "Yellow", pl: "żółty",        hex: "#facc15", light: "#fef9c3", text: "#1e293b" },
  { id: "orange", en: "Orange", pl: "pomarańczowy", hex: "#f97316", light: "#ffedd5", text: "#ffffff" },
  { id: "purple", en: "Purple", pl: "fioletowy",    hex: "#a855f7", light: "#f3e8ff", text: "#ffffff" },
  { id: "pink",   en: "Pink",   pl: "różowy",       hex: "#ec4899", light: "#fce7f3", text: "#ffffff" },
  { id: "brown",  en: "Brown",  pl: "brązowy",      hex: "#92400e", light: "#f5ebe6", text: "#ffffff" }
];

// 13 prostych obiektów z karty pracy (identyczne dla Igora i Huberta)
const WORKSHOP_COLOR_OBJECTS = [
  { id: "tree",     en: "Christmas tree", pl: "choinkę",   plNom: "choinka" },
  { id: "star",     en: "Star",           pl: "gwiazdę",   plNom: "gwiazda" },
  { id: "present",  en: "Present",        pl: "prezent",   plNom: "prezent" },
  { id: "hat",      en: "Hat",            pl: "czapkę",    plNom: "czapka" },
  { id: "elf",      en: "Elf",            pl: "elfa",      plNom: "elf" },
  { id: "car",      en: "Car",            pl: "samochód",  plNom: "samochód" },
  { id: "rocket",   en: "Rocket",         pl: "rakietę",   plNom: "rakieta" },
  { id: "robot",    en: "Robot",          pl: "robota",    plNom: "robot" },
  { id: "dinosaur", en: "Dinosaur",       pl: "dinozaura", plNom: "dinozaur" },
  { id: "doll",     en: "Doll",           pl: "lalkę",     plNom: "lalka" },
  { id: "castle",   en: "Castle",         pl: "zamek",     plNom: "zamek" },
  { id: "window",   en: "Window",         pl: "okno",      plNom: "okno" },
  { id: "blocks",   en: "Blocks",         pl: "klocki",    plNom: "klocki", plural: true }
];

function buildWorkshopColoringSvg(coloredMap = {}, popObjId = "") {
  const fillOf = (id, def = "#ffffff") => coloredMap[id] || def;
  const clsOf = (id) => `ws-obj${popObjId === id ? " ws-colored-pop" : ""}`;
  const st = "#1e293b";

  return `
    <svg viewBox="0 0 800 500" class="w-full h-auto block select-none rounded-2xl bg-white">
      <!-- TŁO POKOJU WARSZTATU (KONTURY BEZ KOLORU) -->
      <rect x="0" y="0" width="800" height="500" fill="#ffffff"/>
      <path d="M0 95 Q300 22 600 95 L800 95" fill="none" stroke="${st}" stroke-width="3.5"/>
      <line x1="80" y1="0" x2="115" y2="75" stroke="${st}" stroke-width="3"/>
      <line x1="210" y1="0" x2="230" y2="58" stroke="${st}" stroke-width="3"/>
      <line x1="365" y1="0" x2="355" y2="58" stroke="${st}" stroke-width="3"/>
      <line x1="510" y1="0" x2="480" y2="74" stroke="${st}" stroke-width="3"/>
      <line x1="0" y1="418" x2="800" y2="418" stroke="${st}" stroke-width="3" stroke-dasharray="6 4" opacity="0.45"/>
      <!-- GIRLANDA NAD OKNEM -->
      <path d="M55 112 Q125 148 195 106 Q265 148 335 112" fill="none" stroke="${st}" stroke-width="4" stroke-linecap="round"/>

      <!-- 1. OKNO (WINDOW) -->
      <g class="${clsOf("window")}" onclick="clickWorkshopObject('window')">
        <rect x="75" y="128" width="235" height="150" rx="14" fill="${fillOf("window")}" stroke="${st}" stroke-width="4"/>
        <line x1="153" y1="128" x2="153" y2="278" stroke="${st}" stroke-width="3.5"/>
        <line x1="232" y1="128" x2="232" y2="278" stroke="${st}" stroke-width="3.5"/>
        <line x1="75" y1="203" x2="310" y2="203" stroke="${st}" stroke-width="3.5"/>
        <path d="M85 138 L143 195 M143 138 L85 195 M163 138 L222 195 M222 138 L163 195 M242 138 L300 195 M300 138 L242 195" stroke="${st}" stroke-width="1.5" opacity="0.35"/>
      </g>

      <!-- 2. CHOINKA (CHRISTMAS TREE) -->
      <g class="${clsOf("tree")}" onclick="clickWorkshopObject('tree')">
        <rect x="442" y="346" width="36" height="40" rx="4" fill="#ffffff" stroke="${st}" stroke-width="3.5"/>
        <polygon points="460,115 390,210 422,210 368,285 408,285 348,354 572,354 512,285 552,285 498,210 530,210"
          fill="${fillOf("tree")}" stroke="${st}" stroke-width="4" stroke-linejoin="round"/>
        <circle cx="432" cy="195" r="8" fill="#ffffff" stroke="${st}" stroke-width="2.5"/>
        <circle cx="486" cy="215" r="8" fill="#ffffff" stroke="${st}" stroke-width="2.5"/>
        <circle cx="415" cy="268" r="9" fill="#ffffff" stroke="${st}" stroke-width="2.5"/>
        <circle cx="472" cy="280" r="9" fill="#ffffff" stroke="${st}" stroke-width="2.5"/>
        <circle cx="515" cy="322" r="9" fill="#ffffff" stroke="${st}" stroke-width="2.5"/>
        <circle cx="395" cy="328" r="9" fill="#ffffff" stroke="${st}" stroke-width="2.5"/>
      </g>

      <!-- 3. GWIAZDA (STAR) -->
      <g class="${clsOf("star")}" onclick="clickWorkshopObject('star')">
        <polygon points="460,52 471,78 499,80 477,98 484,125 460,110 436,125 443,98 421,80 449,78"
          fill="${fillOf("star")}" stroke="${st}" stroke-width="3.8" stroke-linejoin="round"/>
      </g>

      <!-- 4. ZAMEK (CASTLE) -->
      <g class="${clsOf("castle")}" onclick="clickWorkshopObject('castle')">
        <rect x="165" y="335" width="120" height="92" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5"/>
        <rect x="150" y="302" width="38" height="125" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5"/>
        <rect x="262" y="302" width="38" height="125" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5"/>
        <rect x="205" y="294" width="40" height="44" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5"/>
        <polygon points="145,302 169,264 193,302" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="257,302 281,264 305,302" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5" stroke-linejoin="round"/>
        <polygon points="200,294 225,256 250,294" fill="${fillOf("castle")}" stroke="${st}" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M210 427 L210 385 A15 15 0 0 1 240 385 L240 427 Z" fill="#ffffff" stroke="${st}" stroke-width="3"/>
      </g>

      <!-- 5. PREZENT (PRESENT — DWA PUDEŁKA NA DOLE PO LEWEJ I PRAWEJ) -->
      <g class="${clsOf("present")}" onclick="clickWorkshopObject('present')">
        <rect x="28" y="388" width="106" height="88" rx="8" fill="${fillOf("present")}" stroke="${st}" stroke-width="4"/>
        <rect x="22" y="376" width="118" height="22" rx="6" fill="${fillOf("present")}" stroke="${st}" stroke-width="3.5"/>
        <rect x="72" y="376" width="18" height="100" fill="#ffffff" stroke="${st}" stroke-width="3"/>
        <path d="M81 376 C60 352 42 366 64 376 C48 376 62 356 81 376 C100 352 118 366 96 376" fill="#ffffff" stroke="${st}" stroke-width="3.2"/>
        <rect x="498" y="402" width="84" height="74" rx="8" fill="${fillOf("present")}" stroke="${st}" stroke-width="3.8"/>
        <rect x="532" y="402" width="16" height="74" fill="#ffffff" stroke="${st}" stroke-width="2.8"/>
        <line x1="498" y1="438" x2="582" y2="438" stroke="${st}" stroke-width="3"/>
      </g>

      <!-- 6. ELF (ELF — TWARZ I STRÓJ NA ŚRODKU) -->
      <g class="${clsOf("elf")}" onclick="clickWorkshopObject('elf')">
        <!-- Uszy elfa -->
        <polygon points="348,402 325,392 346,418" fill="${fillOf("elf")}" stroke="${st}" stroke-width="3"/>
        <polygon points="434,402 457,392 436,418" fill="${fillOf("elf")}" stroke="${st}" stroke-width="3"/>
        <!-- Tułów i kołnierz -->
        <path d="M335 492 Q340 442 391 442 Q442 442 447 492 Z" fill="${fillOf("elf")}" stroke="${st}" stroke-width="4"/>
        <polygon points="356,448 372,468 391,452 410,468 426,448" fill="#ffffff" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>
        <!-- Głowa -->
        <circle cx="391" cy="408" r="38" fill="#ffffff" stroke="${st}" stroke-width="3.8"/>
        <circle cx="378" cy="404" r="4" fill="${st}"/>
        <circle cx="404" cy="404" r="4" fill="${st}"/>
        <path d="M377 422 Q391 434 405 422" fill="none" stroke="${st}" stroke-width="3.2" stroke-linecap="round"/>
      </g>

      <!-- 7. CZAPKA ELFA (HAT) -->
      <g class="${clsOf("hat")}" onclick="clickWorkshopObject('hat')">
        <path d="M348 380 Q365 322 432 332 Q415 352 432 380 Z" fill="${fillOf("hat")}" stroke="${st}" stroke-width="4" stroke-linejoin="round"/>
        <polygon points="344,382 360,368 375,382 391,368 407,382 423,368 438,382 436,390 346,390" fill="#ffffff" stroke="${st}" stroke-width="3" stroke-linejoin="round"/>
        <circle cx="442" cy="336" r="12" fill="${fillOf("hat")}" stroke="${st}" stroke-width="3.5"/>
      </g>

      <!-- REGAŁ Z ZABAWKAMI PO PRAWEJ -->
      <path d="M602 478 L602 128 A88 52 0 0 1 778 128 L778 478 Z" fill="#f8fafc" stroke="${st}" stroke-width="4"/>
      <line x1="602" y1="202" x2="778" y2="202" stroke="${st}" stroke-width="4"/>
      <line x1="602" y1="304" x2="778" y2="304" stroke="${st}" stroke-width="4"/>
      <line x1="602" y1="414" x2="778" y2="414" stroke="${st}" stroke-width="4"/>

      <!-- 8. SAMOCHÓD (CAR — GÓRNA PÓŁKA LEWO) -->
      <g class="${clsOf("car")}" onclick="clickWorkshopObject('car')">
        <rect x="612" y="156" width="76" height="28" rx="8" fill="${fillOf("car")}" stroke="${st}" stroke-width="3.5"/>
        <path d="M624 156 L634 134 L666 134 L676 156 Z" fill="${fillOf("car")}" stroke="${st}" stroke-width="3.5" stroke-linejoin="round"/>
        <rect x="636" y="140" width="28" height="12" rx="3" fill="#ffffff" stroke="${st}" stroke-width="2"/>
        <circle cx="630" cy="186" r="10" fill="#ffffff" stroke="${st}" stroke-width="3.5"/>
        <circle cx="670" cy="186" r="10" fill="#ffffff" stroke="${st}" stroke-width="3.5"/>
      </g>

      <!-- 9. RAKIETA (ROCKET — GÓRNA PÓŁKA PRAWO) -->
      <g class="${clsOf("rocket")}" onclick="clickWorkshopObject('rocket')">
        <path d="M736 108 C754 132 756 168 750 190 L722 190 C716 168 718 132 736 108 Z" fill="${fillOf("rocket")}" stroke="${st}" stroke-width="3.5"/>
        <polygon points="720,172 706,194 722,190" fill="${fillOf("rocket")}" stroke="${st}" stroke-width="3"/>
        <polygon points="752,172 766,194 750,190" fill="${fillOf("rocket")}" stroke="${st}" stroke-width="3"/>
        <circle cx="736" cy="150" r="10" fill="#ffffff" stroke="${st}" stroke-width="3"/>
      </g>

      <!-- 10. ROBOT (ROBOT — ŚRODKOWA PÓŁKA LEWO) -->
      <g class="${clsOf("robot")}" onclick="clickWorkshopObject('robot')">
        <line x1="646" y1="212" x2="646" y2="224" stroke="${st}" stroke-width="3"/>
        <circle cx="646" cy="210" r="4" fill="${fillOf("robot")}" stroke="${st}" stroke-width="2.5"/>
        <rect x="626" y="224" width="40" height="26" rx="5" fill="${fillOf("robot")}" stroke="${st}" stroke-width="3.2"/>
        <circle cx="638" cy="237" r="4" fill="#ffffff" stroke="${st}" stroke-width="2"/>
        <circle cx="654" cy="237" r="4" fill="#ffffff" stroke="${st}" stroke-width="2"/>
        <rect x="620" y="252" width="52" height="34" rx="5" fill="${fillOf("robot")}" stroke="${st}" stroke-width="3.2"/>
        <rect x="632" y="261" width="28" height="14" rx="3" fill="#ffffff" stroke="${st}" stroke-width="2"/>
        <rect x="626" y="286" width="14" height="14" fill="${fillOf("robot")}" stroke="${st}" stroke-width="3"/>
        <rect x="652" y="286" width="14" height="14" fill="${fillOf("robot")}" stroke="${st}" stroke-width="3"/>
      </g>

      <!-- 11. DINOZAUR (DINOSAUR — ŚRODKOWA PÓŁKA PRAWO) -->
      <g class="${clsOf("dinosaur")}" onclick="clickWorkshopObject('dinosaur')">
        <path d="M695 288 C695 262 708 248 720 246 L722 224 C722 214 748 214 750 226 C752 238 740 242 738 248 C754 252 764 268 770 282 L754 282 L752 298 L738 298 L738 286 L722 286 L722 298 L708 298 L708 288 Z"
          fill="${fillOf("dinosaur")}" stroke="${st}" stroke-width="3.5" stroke-linejoin="round"/>
        <circle cx="738" cy="224" r="3" fill="${st}"/>
        <path d="M708 250 L702 242 L714 242 M702 264 L695 258 L705 256" fill="none" stroke="${st}" stroke-width="2.5"/>
      </g>

      <!-- 12. LALKA (DOLL — TRZECIA PÓŁKA) -->
      <g class="${clsOf("doll")}" onclick="clickWorkshopObject('doll')">
        <circle cx="662" cy="336" r="11" fill="${fillOf("doll")}" stroke="${st}" stroke-width="3"/>
        <circle cx="718" cy="336" r="11" fill="${fillOf("doll")}" stroke="${st}" stroke-width="3"/>
        <circle cx="690" cy="336" r="20" fill="#ffffff" stroke="${st}" stroke-width="3.5"/>
        <circle cx="683" cy="334" r="2.8" fill="${st}"/>
        <circle cx="697" cy="334" r="2.8" fill="${st}"/>
        <path d="M684 344 Q690 350 696 344" fill="none" stroke="${st}" stroke-width="2.5" stroke-linecap="round"/>
        <polygon points="674,356 706,356 724,406 656,406" fill="${fillOf("doll")}" stroke="${st}" stroke-width="3.8" stroke-linejoin="round"/>
        <line x1="678" y1="406" x2="678" y2="414" stroke="${st}" stroke-width="4"/>
        <line x1="702" y1="406" x2="702" y2="414" stroke="${st}" stroke-width="4"/>
      </g>

      <!-- 13. KLOCKI (BLOCKS — DOLNA PÓŁKA POD LALKĄ) -->
      <g class="${clsOf("blocks")}" onclick="clickWorkshopObject('blocks')">
        <rect x="614" y="416" width="150" height="60" fill="transparent"/>
        <rect x="626" y="446" width="36" height="28" rx="4" fill="${fillOf("blocks")}" stroke="${st}" stroke-width="3.4"/>
        <rect x="668" y="446" width="36" height="28" rx="4" fill="${fillOf("blocks")}" stroke="${st}" stroke-width="3.4"/>
        <rect x="710" y="446" width="36" height="28" rx="4" fill="${fillOf("blocks")}" stroke="${st}" stroke-width="3.4"/>
        <rect x="646" y="420" width="36" height="26" rx="4" fill="${fillOf("blocks")}" stroke="${st}" stroke-width="3.4"/>
        <polygon points="688,446 708,418 728,446" fill="${fillOf("blocks")}" stroke="${st}" stroke-width="3.4" stroke-linejoin="round"/>
        <rect x="635" y="454" width="18" height="12" rx="2" fill="#ffffff" stroke="${st}" stroke-width="2" opacity="0.75"/>
        <circle cx="686" cy="460" r="6" fill="#ffffff" stroke="${st}" stroke-width="2" opacity="0.75"/>
        <rect x="719" y="454" width="18" height="12" rx="2" fill="#ffffff" stroke="${st}" stroke-width="2" opacity="0.75"/>
      </g>
    </svg>
  `;
}
/* ============================================================================
   PLIK: js/17-coloring-workshop.js (CZĘŚĆ 2/2)
   SILNIK KOLOROWANKI, NAGRODA DZIENNA, GŁODNY TOWARZYSZ (AUDIO + WIDOCZNOŚĆ)
   ORAZ AUTOMATYCZNE "CO NOWEGO?" PODPIĘTE POD CURRENT_GAME_VERSION
   ============================================================================ */

function getWorkshopTodayKey() {
  if (typeof getLocalTodayDateStr === "function") return getLocalTodayDateStr();
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function hasEarnedWorkshopChestToday(profKey) {
  if (!profKey) return false;
  const today = getWorkshopTodayKey();
  try {
    if (localStorage.getItem(`akademia_workshop_chest_${profKey}`) === today) return true;
  } catch (e) {}
  if (state.stats && state.stats[profKey]) {
    const p = state.stats[profKey];
    if (p.lastWorkshopChestDate === today) return true;
    if (p.equipped && p.equipped.lastWorkshopChestDate === today) return true;
  }
  return false;
}

function writeWorkshopChestEarnedDate(playerObj, profKey) {
  const today = getWorkshopTodayKey();
  if (playerObj) {
    playerObj.lastWorkshopChestDate = today;
    if (!playerObj.equipped || typeof playerObj.equipped !== "object") playerObj.equipped = {};
    playerObj.equipped.lastWorkshopChestDate = today;
  }
  try {
    localStorage.setItem(`akademia_workshop_chest_${profKey}`, today);
  } catch (e) {}
}

function clearWorkshopColoringTimers() {
  clearTimeout(window._wsStepTimer);
  clearTimeout(window._wsChestTimer);
  window._wsStepTimer = null;
  window._wsChestTimer = null;
}

// ------------------------------------------------------------------------
// PASEK GÓRNY I START LEKCJI "ZIMOWY WARSZTAT I KOLOROWANKA"
// ------------------------------------------------------------------------
const _origRenderTopGameBarV1628 = typeof renderTopGameBar === "function" ? renderTopGameBar : null;
renderTopGameBar = function(lesson) {
  const inBoss = typeof isAnyBossBattleMode === "function" ? isAnyBossBattleMode() : Boolean(state.isCoopDragonMode);
  if (!state.isExamMode && !state.isHardWordsMode && !inBoss && lesson && lesson.id === "winter_workshop" && state.profile !== "duel") {
    const totalQ = state.roundQuestions.length || 1;
    const isFlashcards = state.currentSubMode === "flashcards";
    const isColoring = state.currentSubMode === "coloring_workshop_game";

    const colorBtn = `<button onclick="startLesson('winter_workshop','coloring_workshop_game')" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${isColoring ? 'bg-rose-600 text-white border-rose-800 shadow' : 'bg-rose-50 text-rose-900 border-rose-400'}">🎨 Kolorowanka</button>`;
    const flashBtn = `<button onclick="clearWorkshopColoringTimers(); startFlashcards('winter_workshop')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${isFlashcards ? 'bg-indigo-600 text-white border-indigo-700' : 'bg-indigo-50 text-indigo-800 border-indigo-300'}">🃏 Fiszki</button>`;
    const quizBtn = `<button onclick="clearWorkshopColoringTimers(); startLesson('winter_workshop','listen_pick')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'listen_pick' ? 'bg-sky-500 text-white border-sky-600' : 'bg-white text-slate-700'}">👂 Quiz</button>`;
    const audioOnlyBtn = `<button onclick="clearWorkshopColoringTimers(); startLesson('winter_workshop','audio_only_quiz')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'audio_only_quiz' ? 'bg-teal-600 text-white border-teal-700' : 'bg-teal-50 text-teal-900 border-teal-300'}">🎧 Ze słuchu</button>`;
    const lettersBtn = `<button onclick="clearWorkshopColoringTimers(); startLesson('winter_workshop','letters_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'letters_game' ? 'bg-purple-600 text-white border-purple-700' : 'bg-purple-50 text-purple-900 border-purple-300'}">🧩 Literki</button>`;
    const micBtn = `<button onclick="clearWorkshopColoringTimers(); startLesson('winter_workshop','mic_game')" class="px-2.5 py-1 rounded-xl font-bold text-xs border-2 ${state.currentSubMode === 'mic_game' ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-slate-700'}">🎤 Wymowa</button>`;
    const tataSwitchBar = state.profile === "tata"
      ? `<button onclick="toggleTataPreviewAge()" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'}">${state.tataPreviewAsIgor ? '👦 Widok: IGOR (4 l.) 🔄' : '🧑 Widok: HUBERT (6 l.) 🔄'}</button>`
      : "";

    let dotsHtml = "";
    for (let i = 0; i < totalQ; i++) {
      let badgeTxt = `${i + 1}`;
      let bg = "bg-slate-200 text-slate-600 border-slate-300";
      if (i < state.roundIndex) {
        bg = state.roundResults[i] === "correct" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600";
        badgeTxt = state.roundResults[i] === "correct" ? "✓" : "✗";
      } else if (i === state.roundIndex) {
        bg = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
      }
      dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${bg}">${badgeTxt}</div>`;
    }

    const rightBtn = isFlashcards
      ? `<button onclick="startLesson('winter_workshop','listen_pick')" class="px-3 py-1 rounded-xl bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-extrabold border border-rose-300">Zakończ fiszki ⏹️</button>`
      : `<button onclick="clearWorkshopColoringTimers(); showLessonMenu();" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>`;

    return `
      <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-rose-400 flex flex-col gap-2 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5 items-center">${colorBtn}${flashBtn}${quizBtn}${audioOnlyBtn}${lettersBtn}${micBtn}${tataSwitchBar}</div>
          ${rightBtn}
        </div>
        ${(!isColoring && !isFlashcards) ? `<div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100"><span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}</div>` : ""}
      </div>
    `;
  }
  return _origRenderTopGameBarV1628 ? _origRenderTopGameBarV1628(lesson) : "";
};

const _origStartLessonV1628 = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  clearWorkshopColoringTimers();
  if (lessonId === "winter_workshop" && subMode === "coloring_workshop_game" && state.profile !== "duel") {
    return startWorkshopColoringGame();
  }
  return _origStartLessonV1628 ? _origStartLessonV1628(lessonId, subMode) : undefined;
};

if (typeof playAgainCurrentLesson === "function") {
  const _origPlayAgainV1628 = playAgainCurrentLesson;
  playAgainCurrentLesson = function() {
    const lid = state.lastPlayedLessonId || state.currentLessonId;
    if (lid === "winter_workshop" && state.lastPlayedSubMode === "coloring_workshop_game") {
      return startWorkshopColoringGame();
    }
    return _origPlayAgainV1628.apply(this, arguments);
  };
}

// ------------------------------------------------------------------------
// SILNIK MINI-GRY: "🎨 POKOLORUJ WARSZTAT!" (7 ZADAŃ, TE SAME DLA OBU BRACI)
// ------------------------------------------------------------------------
function startWorkshopColoringGame() {
  clearWorkshopColoringTimers();
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);
  if (!state.profile || state.profile === "duel") return showLessonMenu();

  state.currentLessonId = "winter_workshop";
  state.lastPlayedLessonId = "winter_workshop";
  state.currentSubMode = "coloring_workshop_game";
  state.lastPlayedSubMode = "coloring_workshop_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const pickedObjs = shuffleArray(WORKSHOP_COLOR_OBJECTS).slice(0, 7);
  const pickedColors = shuffleArray(WORKSHOP_CRAYONS).slice(0, 7);
  const tasks = pickedObjs.map((obj, idx) => ({
    obj,
    color: pickedColors[idx]
  }));

  state.workshopColorGame = {
    stage: "play",
    tasks,
    stepIdx: 0,
    selectedColorId: null,
    coloredMap: {},
    popObjId: "",
    mistakes: 0,
    stepHadMistake: false,
    results: [],
    introSpoken: false,
    chestEarnedNow: false,
    chestOpened: false,
    _rewarded: false,
    _transitioning: false
  };

  renderWorkshopColoringStage(false);
}

function getWorkshopPromptEn(task) {
  if (!task) return "";
  return `${task.obj.en} • ${task.color.en}`;
}

function getWorkshopPromptSegments(task) {
  if (!task) return [];
  return [
    { lang: "pl", text: "Pokoloruj:" },
    { lang: "en", text: task.obj.en },
    { lang: "pl", text: "na kolor:" },
    { lang: "en", text: task.color.en }
  ];
}

function speakWorkshopCurrentPrompt(withIntro = false) {
  const wg = state.workshopColorGame;
  if (!wg || wg.stage !== "play") return;
  const task = wg.tasks[wg.stepIdx];
  if (!task) return;

  const segs = [];
  if (withIntro) {
    segs.push({
      lang: "pl",
      text: "Witaj w zimowej kolorowance! Posłuchaj uważnie, co trzeba pokolorować i na jaki kolor. Najpierw wybierz kredkę na dole, a potem kliknij właściwą rzecz na obrazku! Zaczynamy!"
    });
  }
  segs.push(...getWorkshopPromptSegments(task));
  speakSequence(segs);
}

function speakWorkshopObjectOnly() {
  const wg = state.workshopColorGame;
  if (!wg || wg.stage !== "play") return;
  const task = wg.tasks[wg.stepIdx];
  if (!task) return;
  speakSequence([
    { lang: "pl", text: "Pokoloruj:" },
    { lang: "en", text: task.obj.en }
  ]);
}

function speakWorkshopColorOnly() {
  const wg = state.workshopColorGame;
  if (!wg || wg.stage !== "play") return;
  const task = wg.tasks[wg.stepIdx];
  if (!task) return;
  speakSequence([
    { lang: "pl", text: "Na kolor:" },
    { lang: "en", text: task.color.en }
  ]);
}

function getWorkshopDailyChestBadgeHtml() {
  const profKey = getActiveProfileKey();
  const done = hasEarnedWorkshopChestToday(profKey);
  return done
    ? `<span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 font-bold text-[11px] border border-slate-300">✅ Dzisiejsza skrzynia kolorowanki odebrana</span>`
    : `<span class="px-2.5 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-[11px] border border-amber-400">🎁 Dzisiejsza skrzynia: 1/1 dostępna!</span>`;
}

function selectWorkshopCrayon(colorId) {
  const wg = state.workshopColorGame;
  if (!wg || wg.stage !== "play" || wg._transitioning) return;
  const crayon = WORKSHOP_CRAYONS.find(c => c.id === colorId);
  if (!crayon) return;

  wg.selectedColorId = colorId;
  playEffect("beep");
  renderWorkshopColoringStage(true);
  const fb = document.getElementById("wsColorFeedback");
  if (fb) {
    fb.innerHTML = `<span class="text-slate-700">🖍️ Wybrana kredka: <strong style="color:${crayon.hex};">${crayon.en}</strong> — kliknij teraz właściwy obrazek!</span>`;
  }
  speakSequence([{ lang: "en", text: crayon.en }]);
}

function clickWorkshopObject(objId) {
  const wg = state.workshopColorGame;
  if (!wg || wg.stage !== "play" || wg._transitioning) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const task = wg.tasks[wg.stepIdx];
  const clickedObj = WORKSHOP_COLOR_OBJECTS.find(o => o.id === objId);
  if (!task || !clickedObj) return;

  const fb = document.getElementById("wsColorFeedback");

  if (!wg.selectedColorId) {
    playEffect("wrong");
    if (fb) fb.innerHTML = `<span class="text-amber-800">🖍️ Najpierw wybierz kredkę na dole ekranu!</span>`;
    speakSequence([
      { lang: "pl", text: "Najpierw wybierz kredkę na dole, a potem kliknij obrazek!" },
      ...getWorkshopPromptSegments(task)
    ]);
    return;
  }

  const chosenCrayon = WORKSHOP_CRAYONS.find(c => c.id === wg.selectedColorId);

  if (objId === task.obj.id && wg.selectedColorId === task.color.id) {
    wg._transitioning = true;
    wg.coloredMap[objId] = task.color.hex;
    wg.popObjId = objId;
    wg.results.push(wg.stepHadMistake ? "wrong" : "correct");
    wg.stepHadMistake = false;
    playEffect("success");
    renderWorkshopColoringStage(true);

    const fbNow = document.getElementById("wsColorFeedback");
    if (fbNow) {
      fbNow.innerHTML = `<span class="text-emerald-700">✅ Super! Pokolorowano ${task.obj.pl} na kolor ${task.color.pl} (${task.color.en})!</span>`;
    }

    const finished = (wg.stepIdx + 1) >= wg.tasks.length;
    let moved = false;
    const goNext = () => {
      if (moved || state.workshopColorGame !== wg) return;
      moved = true;
      clearWorkshopColoringTimers();
      wg._transitioning = false;
      wg.popObjId = "";
      wg.stepIdx++;
      if (finished) {
        wg.stage = "finale";
        finishWorkshopColoringAndReward();
      } else {
        renderWorkshopColoringStage(false);
      }
    };

    speakSequence([
      { lang: "en", text: `Great! ${task.color.en} ${task.obj.en.toLowerCase()}!` },
      { lang: "pl", text: finished ? "Brawo! Cała kolorowanka jest gotowa!" : `Świetnie! Pokolorowałeś ${task.obj.pl}!` }
    ], goNext);
    window._wsStepTimer = setTimeout(goNext, 7500);
    return;
  }

  if (objId === task.obj.id && wg.selectedColorId !== task.color.id) {
    wg.mistakes++;
    wg.stepHadMistake = true;
    playEffect("wrong");
    if (fb) {
      fb.innerHTML = `<span class="text-amber-800">🖍️ Dobry obrazek, ale to kredka ${chosenCrayon ? chosenCrayon.en : ""}! Posłuchaj, jakiego koloru szukamy!</span>`;
    }
    speakSequence([
      { lang: "pl", text: `Dobry obrazek, to ${task.obj.plural ? "są" : "jest"} ${task.obj.plNom}! Ale weź kredkę w kolorze:` },
      { lang: "en", text: task.color.en }
    ]);
    return;
  }

  wg.mistakes++;
  wg.stepHadMistake = true;
  playEffect("wrong");
  const isVerb = clickedObj.plural ? "są" : "jest";
  if (fb) {
    fb.innerHTML = `<span class="text-rose-600">❌ To ${isVerb} ${clickedObj.plNom} (${clickedObj.en})! Posłuchaj jeszcze raz!</span>`;
  }
  speakSequence([
    { lang: "pl", text: `Oj nie, to ${isVerb} ${clickedObj.plNom}.` },
    ...getWorkshopPromptSegments(task)
  ]);
}

function renderWorkshopColoringStage(skipSpeech = false) {
  const wg = state.workshopColorGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !wg) return;

  const wsLesson = (Array.isArray(state.lessons) ? state.lessons.find(l => l && l.id === "winter_workshop") : null)
    || WINTER_WORKSHOP_LESSON_DEF;

  if (wg.stage === "play") {
    const task = wg.tasks[wg.stepIdx];
    if (!task) {
      wg.stage = "finale";
      return finishWorkshopColoringAndReward();
    }

    const totalSteps = wg.tasks.length;
    let dotsHtml = "";
    for (let i = 0; i < totalSteps; i++) {
      let txt = `${i + 1}`;
      let cls = "bg-slate-200 text-slate-600 border-slate-300";
      if (i < wg.stepIdx) {
        cls = wg.results[i] === "correct" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600";
        txt = wg.results[i] === "correct" ? "✓" : "✗";
      } else if (i === wg.stepIdx) {
        cls = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
      }
      dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${cls}">${txt}</div>`;
    }

    mc.innerHTML = `
      ${renderTopGameBar(wsLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-rose-400 p-3.5 md:p-5 text-center max-w-4xl mx-auto w-full">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <span class="px-3 py-1 rounded-full bg-rose-100 text-rose-950 font-extrabold text-xs">
            🎨 Kolorowanka ze słuchu • Zadanie ${wg.stepIdx + 1}/${totalSteps}
          </span>
          ${getWorkshopDailyChestBadgeHtml()}
        </div>

        <div class="bg-rose-50 p-3 rounded-2xl border-2 border-rose-300 mb-2 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-2.5 flex-1 min-w-[210px]">
            <button type="button" onclick="speakWorkshopCurrentPrompt(false)"
              class="kid-card w-12 h-12 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white text-2xl shadow flex items-center justify-center shrink-0">
              🔊
            </button>
            <div class="text-left">
              <div class="text-[11px] font-extrabold uppercase text-rose-800">🦉 Sówka prosi:</div>
              <div class="text-sm md:text-lg font-extrabold text-slate-900">
                Pokoloruj: <span class="text-rose-700">${task.obj.en}</span>
                <span class="text-slate-400 mx-1">•</span>
                Kolor: <span class="text-indigo-700">${task.color.en}</span>
              </div>
            </div>
          </div>
          <div class="flex items-center gap-1.5">
            <button type="button" onclick="speakWorkshopObjectOnly()"
              class="kid-card px-2.5 py-1.5 rounded-xl bg-white hover:bg-rose-100 text-rose-900 font-extrabold text-xs border-2 border-rose-300 shadow-sm">
              🔊 Co?
            </button>
            <button type="button" onclick="speakWorkshopColorOnly()"
              class="kid-card px-2.5 py-1.5 rounded-xl bg-white hover:bg-indigo-100 text-indigo-900 font-extrabold text-xs border-2 border-indigo-300 shadow-sm">
              🔊 Kolor?
            </button>
            <div class="hidden md:flex items-center gap-1 ml-1">${dotsHtml}</div>
          </div>
        </div>

        <div id="wsColorFeedback" class="min-h-[26px] font-extrabold text-xs md:text-sm mb-2 flex items-center justify-center">
          <span class="text-slate-600">1. Wybierz kredkę na dole &nbsp;➔&nbsp; 2. Kliknij rzecz na obrazku!</span>
        </div>

        <div class="rounded-2xl border-4 border-slate-800 overflow-hidden shadow-md bg-white mb-3">
          ${buildWorkshopColoringSvg(wg.coloredMap, wg.popObjId)}
        </div>

        <div class="p-2.5 rounded-2xl bg-slate-100 border-2 border-slate-200">
          <div class="text-[11px] font-extrabold uppercase text-slate-600 mb-2">🖍️ Wybierz kolor kredki:</div>
          <div class="grid grid-cols-4 sm:grid-cols-8 gap-2">
            ${WORKSHOP_CRAYONS.map(c => {
              const isSel = wg.selectedColorId === c.id;
              return `
                <button type="button" onclick="selectWorkshopCrayon('${c.id}')"
                  class="kid-card py-2.5 px-1.5 rounded-2xl border-3 flex flex-col items-center justify-center gap-1 transition-all ${isSel ? "ws-crayon-active border-slate-900 ring-4 ring-amber-400" : "border-white shadow-sm"}"
                  style="background:${c.hex}; color:${c.text};">
                  <span class="text-xl leading-none drop-shadow-sm">🖍️</span>
                  <span class="text-[11px] font-extrabold leading-none">${c.en}</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      </div>
    `;

    if (!skipSpeech) {
      if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(550);
      const shouldIntro = !wg.introSpoken && wg.stepIdx === 0;
      if (shouldIntro) wg.introSpoken = true;
      speakWorkshopCurrentPrompt(shouldIntro);
    }
    return;
  }

  if (wg.stage === "finale") {
    const chestBannerHtml = wg.chestEarnedNow
      ? `<div class="mb-3 p-3 rounded-2xl bg-amber-50 border-2 border-amber-400 text-xs md:text-sm font-extrabold text-amber-950">
           🎁 Nagroda dnia za Kolorowankę (1/1 dziś): zdobywasz <strong>📦 Brązową Skrzynię</strong> oraz <strong>+5 ⭐</strong>!
         </div>`
      : `<div class="mb-3 p-3 rounded-2xl bg-sky-50 border-2 border-sky-300 text-xs md:text-sm font-bold text-sky-950">
           ℹ️ Dzisiejsza skrzynia Kolorowanki (1/1) została już odebrana! Dostajesz <strong>+5 ⭐</strong> — kolejna skrzynia czeka jutro!
         </div>`;

    const hasPendingBtn = (wg.chestEarnedNow && !wg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && !wg.chestOpened);

    mc.innerHTML = `
      ${renderTopGameBar(wsLesson)}
      <div class="bg-white rounded-3xl shadow-2xl border-4 border-rose-400 p-5 text-center max-w-3xl mx-auto">
        <div class="inline-block px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 font-extrabold text-xs mb-2">
          🎨🏆 Piękna kolorowanka! +5 ⭐ (pomyłki: ${wg.mistakes})
        </div>
        <h2 class="text-2xl md:text-3xl font-extrabold text-rose-950 mb-3">Brawo, Mały Artysto!</h2>
        <div class="rounded-2xl border-4 border-slate-800 overflow-hidden shadow-lg mb-4">
          ${buildWorkshopColoringSvg(wg.coloredMap, "")}
        </div>
        ${chestBannerHtml}
        <div class="flex flex-col gap-2">
          ${hasPendingBtn ? `
            <button id="wsOpenChestBtn" onclick="openWorkshopEarnedChest()" class="kid-card w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-base shadow-lg">
              🎁 Otwórz Skrzynię Kolorowanki!
            </button>
          ` : ""}
          <div class="grid grid-cols-2 gap-2">
            <button onclick="startWorkshopColoringGame()" class="kid-card py-3 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-sm shadow">🔄 Pokoloruj na nowo</button>
            <button onclick="clearWorkshopColoringTimers(); startLesson('winter_workshop','listen_pick')" class="kid-card py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow">👂 Zagraj w Quiz</button>
          </div>
          <button onclick="clearWorkshopColoringTimers(); showLessonMenu();" class="kid-card w-full py-2.5 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-sm">🏠 Wróć do Lekcji</button>
        </div>
      </div>
    `;
  }
}
function openWorkshopEarnedChest() {
  clearTimeout(window._wsChestTimer);
  window._wsChestTimer = null;
  const wg = state.workshopColorGame;
  if (!wg || wg.chestOpened) return;
  const modal = document.getElementById("rewardPopupModal");
  if (modal && !modal.classList.contains("hidden")) return;

  wg.chestOpened = true;
  const btn = document.getElementById("wsOpenChestBtn");
  if (btn) btn.classList.add("hidden");

  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0 && typeof processNextRewardInQueue === "function") {
    processNextRewardInQueue();
  }
}

function finishWorkshopColoringAndReward() {
  const wg = state.workshopColorGame;
  if (!wg || wg._rewarded) return;
  wg._rewarded = true;

  const profKey = getActiveProfileKey();
  const alreadyGotChestToday = hasEarnedWorkshopChestToday(profKey);
  const p = ensurePlayerStructure(state.stats[profKey]);

  p.stars = (p.stars || 0) + 5;
  state.lastPlayedLessonId = "winter_workshop";
  state.lastPlayedSubMode = "coloring_workshop_game";

  if (!alreadyGotChestToday) {
    writeWorkshopChestEarnedDate(p, profKey);
    p.cups = (p.cups || 0) + 1;
    p.lessonCounts["winter_workshop"] = (p.lessonCounts["winter_workshop"] || 0) + 1;
    state.stats[profKey] = p;
    wg.chestEarnedNow = true;

    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
      advanceDailyQuestProgress(profKey, "rounds", 1);
    }

    const alreadyQueued = state.rewardQueue.some(r => r && r.profKey === profKey && r._workshopDaily);
    if (!alreadyQueued) {
      state.rewardQueue.push({
        profKey,
        _workshopDaily: true,
        achievement: { name: "🎨 Mały Artysta Kolorowanki (1x dziennie)", tier: 1 },
        chestType: "bronze"
      });
    }
  } else {
    state.stats[profKey] = p;
    wg.chestEarnedNow = false;
    if (typeof advanceDailyQuestProgress === "function") {
      advanceDailyQuestProgress(profKey, "stars", 5);
    }
  }

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "winter_workshop");

  const origProc = window.processNextRewardInQueue;
  window.processNextRewardInQueue = function() {};
  try {
    if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  } finally {
    window.processNextRewardInQueue = origProc;
  }

  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  playEffect("fanfare");
  renderWorkshopColoringStage(true);

  const speechPl = wg.chestEarnedNow
    ? "Brawo! Przepięknie pokolorowałeś cały zimowy warsztat! Zdobywasz pięć złotych gwiazdek oraz dzisiejszą skrzynię Kolorowanki!"
    : "Brawo! Pięknie pokolorowany rysunek! Dostajesz pięć złotych gwiazdek, a kolejna skrzynia czeka jutro!";

  speakSequence([{ lang: "pl", text: speechPl }], () => {
    if (state.workshopColorGame !== wg || wg.stage !== "finale") return;
    const hasPending = (wg.chestEarnedNow && !wg.chestOpened) || (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0);
    if (hasPending) {
      window._wsChestTimer = setTimeout(() => {
        if (state.workshopColorGame !== wg || wg.stage !== "finale") return;
        openWorkshopEarnedChest();
      }, 1300);
    }
  });
}

// ------------------------------------------------------------------------
// POPRAWKA 1: GŁODNY TOWARZYSZ — WIDOCZNY PRZY AWATARZE + MÓWI AUTOMATYCZNIE
// ------------------------------------------------------------------------
function getActivePetHungerInfo(profKeyOverride = null) {
  if (typeof PET_FOOD_POOL === "undefined" || typeof COMPANION_PETS === "undefined") return null;
  const profKey = profKeyOverride || (typeof getActiveProfileKey === "function" ? getActiveProfileKey() : state.profile);
  if (!profKey || profKey === "duel" || !state.stats || !state.stats[profKey]) return null;

  const p = ensurePlayerStructure(state.stats[profKey]);
  const petId = p.avatar && p.avatar.pet;
  if (!petId) return null;

  const petObj = COMPANION_PETS.find(a => a.id === petId);
  if (!petObj) return null;

  const ownedFoods = PET_FOOD_POOL.filter(f => (p.petFood && p.petFood[f.id]) > 0);
  if (ownedFoods.length === 0) return null;

  const craving = typeof ensurePetCravingFood === "function" ? ensurePetCravingFood(p, ownedFoods) : ownedFoods[0];
  if (!craving) return null;

  return { profKey, p, petObj, craving };
}

function scrollToPetPantrySection() {
  const pantry = document.getElementById("petPantrySection");
  if (!pantry) return;
  pantry.scrollIntoView({ behavior: "smooth", block: "center" });
  pantry.classList.add("ring-4", "ring-amber-400");
  setTimeout(() => pantry.classList.remove("ring-4", "ring-amber-400"), 2200);
  if (typeof speakPetCravingPrompt === "function") speakPetCravingPrompt();
}

function speakHungryCompanionVoice(withPolishHint = true) {
  const info = getActivePetHungerInfo();
  if (!info) return false;
  const phraseEn = typeof formatEnglishFoodPhrase === "function"
    ? formatEnglishFoodPhrase(info.craving.en)
    : `a ${info.craving.en.toLowerCase()}`;
  const segs = [{ lang: "en", text: `I'm hungry! Please give me ${phraseEn}!` }];
  if (withPolishHint) {
    segs.push({ lang: "pl", text: `${info.petObj.pl} jest głodny! Zjedź do spiżarni i nakarm go, a dostaniesz podwójną przyjaźń i dwie gwiazdki!` });
  }
  speakSequence(segs);
  return true;
}

if (typeof updateHeaderUI === "function") {
  const _origUpdateHeaderV1629 = updateHeaderUI;
  updateHeaderUI = function() {
    const res = _origUpdateHeaderV1629.apply(this, arguments);
    const avatarBtn = document.getElementById("navAvatarBtn");
    if (avatarBtn && !avatarBtn.classList.contains("hidden") && state.profile && state.profile !== "duel") {
      const hunger = getActivePetHungerInfo(state.profile);
      const oldBadge = document.getElementById("navPetHungryBadge");
      if (oldBadge) oldBadge.remove();
      if (hunger) {
        const span = document.createElement("span");
        span.id = "navPetHungryBadge";
        span.className = "px-2 py-0.5 rounded-lg bg-rose-500 text-white text-[10px] font-extrabold animate-pulse shadow";
        span.textContent = "🍎 Głodny!";
        avatarBtn.appendChild(span);
      }
    }
    return res;
  };
}

if (typeof updateAvatarPreviewWithCalibrator === "function") {
  const _origUpdateAvPreviewV1629 = updateAvatarPreviewWithCalibrator;
  updateAvatarPreviewWithCalibrator = function() {
    const res = _origUpdateAvPreviewV1629.apply(this, arguments);
    const box = document.getElementById("avatarPreviewBox");
    if (!box) return res;
    const oldBubble = document.getElementById("avatarTopHungerBubble");
    if (oldBubble) oldBubble.remove();

    const hunger = getActivePetHungerInfo();
    if (!hunger) return res;

    const phraseEn = typeof formatEnglishFoodPhrase === "function"
      ? formatEnglishFoodPhrase(hunger.craving.en)
      : `a ${hunger.craving.en.toLowerCase()}`;

    const bubble = document.createElement("div");
    bubble.id = "avatarTopHungerBubble";
    bubble.className = "w-full mt-2 p-2.5 rounded-2xl bg-amber-50 border-2 border-amber-400 text-left shadow-sm";
    bubble.innerHTML = `
      <div class="flex items-center justify-between gap-2 mb-1.5">
        <div class="flex items-center gap-1.5 min-w-0">
          <span class="text-xl shrink-0">${hunger.petObj.icon}</span>
          <div class="text-[11px] font-extrabold text-amber-950 leading-tight">
            „I'm hungry! Please give me ${phraseEn}!”
          </div>
        </div>
        <button type="button" onclick="speakHungryCompanionVoice(false)" class="kid-card px-2 py-1 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-xs shrink-0 shadow">🔊</button>
      </div>
      <button type="button" onclick="scrollToPetPantrySection()" class="kid-card w-full py-1.5 px-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[11px] shadow">
        🍎 Nakarm zwierzaka (Spiżarnia ↓) • 2x XP + 2 ⭐
      </button>
    `;

    const innerWrap = box.firstElementChild;
    if (innerWrap && innerWrap.children.length > 0) {
      innerWrap.children[0].insertAdjacentElement("afterend", bubble);
    } else {
      box.appendChild(bubble);
    }
    return res;
  };
}

if (typeof openAvatarModal === "function") {
  const _origOpenAvatarModalV1629 = openAvatarModal;
  openAvatarModal = function() {
    const res = _origOpenAvatarModalV1629.apply(this, arguments);
    setTimeout(() => {
      const m = document.getElementById("avatarModal");
      if (m && !m.classList.contains("hidden")) {
        speakHungryCompanionVoice(true);
      }
    }, 280);
    return res;
  };
}

if (typeof speakAvatarWardrobeGreeting === "function") {
  const _origSpeakAvatarGreetingV1629 = speakAvatarWardrobeGreeting;
  speakAvatarWardrobeGreeting = function() {
    if (speakHungryCompanionVoice(true)) return;
    return _origSpeakAvatarGreetingV1629.apply(this, arguments);
  };
}

// ------------------------------------------------------------------------
// POPRAWKA 2: "CO NOWEGO?" NA SZTYWNO POD CURRENT_GAME_VERSION + LEKTOR SÓWKI
// ------------------------------------------------------------------------
function getTargetWhatsNewVersion() {
  return String(typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.29");
}

function hasSeenCurrentWhatsNew(profKeyOverride = null) {
  const pk = profKeyOverride || (typeof getActiveProfileKey === "function" ? getActiveProfileKey() : state.profile);
  if (!pk || pk === "duel") return true;
  const target = getTargetWhatsNewVersion();
  try {
    if (localStorage.getItem(`akademia_whats_new_seen_v2_${pk}`) === target) return true;
  } catch (e) {}
  if (state.stats && state.stats[pk]) {
    const p = state.stats[pk];
    if (p.lastSeenWhatsNewV2 === target) return true;
    if (p.equipped && p.equipped.lastSeenWhatsNewV2 === target) return true;
  }
  return false;
}

function markCurrentWhatsNewSeen(profKeyOverride = null) {
  const pk = profKeyOverride || (typeof getActiveProfileKey === "function" ? getActiveProfileKey() : state.profile);
  if (!pk || pk === "duel") return;
  const target = getTargetWhatsNewVersion();
  try {
    localStorage.setItem(`akademia_whats_new_seen_v2_${pk}`, target);
  } catch (e) {}
  if (state.stats && state.stats[pk]) {
    const p = ensurePlayerStructure(state.stats[pk]);
    p.lastSeenWhatsNewV2 = target;
    if (!p.equipped || typeof p.equipped !== "object") p.equipped = {};
    p.equipped.lastSeenWhatsNewV2 = target;
    state.stats[pk] = p;
    saveCloudData();
  }
  if (typeof updateWhatsNewButtonGlow === "function") updateWhatsNewButtonGlow();
}

function speakWorkshopWhatsNewAnnouncement() {
  speakSequence([
    {
      lang: "pl",
      text: "Cześć! Mam super nowości w Akademii Angielskiego! Pojawiła się nowa lekcja Zimowy Warsztat i Kolorowanka! Czekają na Ciebie nowe słówka: gorąca czekolada, fajerwerk i deszcz, a do tego kolorowanka ze słuchu, w której wybierasz kredki i kolorujesz choinkę, rakietę, robota, dinozaura, klocki i prezenty! A w Garderobie Twój zwierzak sam powie Ci po angielsku, na jakie jedzonko ma ochotę!"
    }
  ]);
}

function injectWorkshopCardIntoWhatsNewModal() {
  const modal = document.getElementById("whatsNewModal");
  if (!modal) return;
  if (typeof syncVersionLabelsInDom === "function") syncVersionLabelsInDom();

  const old = document.getElementById("whatsNewWorkshopCard");
  if (old) old.remove();

  const card = document.createElement("div");
  card.id = "whatsNewWorkshopCard";
  card.className = "mb-3 p-3.5 rounded-2xl bg-gradient-to-r from-rose-50 via-amber-50 to-yellow-50 border-3 border-rose-400 text-left shadow-sm";
  card.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
      <span class="px-2.5 py-0.5 rounded-full bg-rose-600 text-white font-extrabold text-[10px] uppercase">🆕 NOWOŚĆ v${getTargetWhatsNewVersion()}!</span>
      <button type="button" onclick="if(typeof closeWhatsNewModal==='function') closeWhatsNewModal(); startLesson('winter_workshop','coloring_workshop_game');"
        class="kid-card px-3 py-1 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow">
        🎨 Wypróbuj Kolorowankę ▶
      </button>
    </div>
    <div class="font-extrabold text-base text-rose-950">🎨 Nowa lekcja: Zimowy Warsztat i Kolorowanka!</div>
    <div class="text-xs font-bold text-slate-700 mt-1 space-y-0.5">
      <div>• 7 zimowych słówek z kart (m.in. <em>Hot chocolate</em>, <em>Firework</em>, <em>Rain</em>).</div>
      <div>• Kolorowanka ze słuchu: wybierz kredkę i pokoloruj warsztat (1x dziennie 📦 Brązowa Skrzynia!).</div>
      <div>• 🍎 Głodny towarzysz w Awatarze sam prosi po angielsku o jedzenie ze spiżarni (+2 ❤️ i +2 ⭐)!</div>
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

shouldGlowWhatsNew = function(profKeyOverride) {
  return !hasSeenCurrentWhatsNew(profKeyOverride);
};

updateWhatsNewButtonGlow = function() {
  const glow = shouldGlowWhatsNew();
  ["navWhatsNewBtn", "menuWhatsNewBtn"].forEach(id => {
    const btn = document.getElementById(id);
    if (!btn) return;
    btn.classList.toggle("tutorial-highlight", glow);
    btn.classList.toggle("ring-2", glow);
    btn.classList.toggle("ring-rose-500", glow);
  });
};

checkAutoShowWhatsNewOnVersionChange = function(profKey) {
  if (!profKey || profKey === "duel") return false;
  if (hasSeenCurrentWhatsNew(profKey)) return false;

  window._whatsNewAutoOpenedFor = profKey;
  clearTimeout(window._whatsNewAutoOpenTimer);
  // 380ms opóźnienia: otwiera się po showLessonMenu(), więc nie ucina głosu Sówki
  window._whatsNewAutoOpenTimer = setTimeout(() => {
    if (state.profile === profKey) {
      openWhatsNewModal(false);
    }
  }, 380);
  return true;
};

if (typeof openWhatsNewModal === "function") {
  const _origOpenWhatsNewV1629 = openWhatsNewModal;
  openWhatsNewModal = function() {
    const res = _origOpenWhatsNewV1629.apply(this, arguments);
    const modal = document.getElementById("whatsNewModal");
    if (modal) {
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    }
    injectWorkshopCardIntoWhatsNewModal();
    if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
    setTimeout(speakWorkshopWhatsNewAnnouncement, 180);
    return res;
  };
}

if (typeof closeWhatsNewModal === "function") {
  const _origCloseWhatsNewV1629 = closeWhatsNewModal;
  closeWhatsNewModal = function() {
    const autoProf = window._whatsNewAutoOpenedFor;
    window._whatsNewAutoOpenedFor = null;
    markCurrentWhatsNewSeen();
    const res = _origCloseWhatsNewV1629.apply(this, arguments);
    if (autoProf && state.profile === autoProf && typeof checkPendingDadChestsForPlayer === "function") {
      setTimeout(() => checkPendingDadChestsForPlayer(autoProf), 300);
    }
    return res;
  };
}

speakWhatsNewTour = function() {
  speakWorkshopWhatsNewAnnouncement();
};
