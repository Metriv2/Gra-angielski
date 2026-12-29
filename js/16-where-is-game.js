/* ============================================================================
   PLIK: js/16-where-is-game.js (v16.35)
   MINI-GRA: "🔍 GDZIE JEST...? (W STYLU WALLY'EGO — TRUDNA WERSJA)"
   CELE WYŁĄCZNIE Z AKTYWNYCH LEKCJI CHŁOPAKÓW (BEZ ZWROTÓW/PRZYIMKÓW/AUDIO)
   84 OBIEKTY + 42 SZUMY + ZMYŁKI KOLORYSTYCZNE + TŁA SVG + PODPOWIEDŹ STRONY
   ============================================================================ */

(function ensureWhereIsStyles() {
  if (document.getElementById("whereIsWallyStyles")) return;
  const style = document.createElement("style");
  style.id = "whereIsWallyStyles";
  style.textContent = `
    @keyframes wallyFoundPop {
      0%   { transform: scale(1); }
      45%  { transform: scale(1.75) rotate(-8deg); }
      75%  { transform: scale(1.45) rotate(6deg); }
      100% { transform: scale(1.55) rotate(0deg); }
    }
    .wally-found-pop {
      animation: wallyFoundPop 0.6s cubic-bezier(0.34, 1.56, 0.64, 1) forwards;
    }
    .wally-item-btn {
      transition: transform 0.14s ease, opacity 0.3s ease;
    }
    .wally-item-btn:active {
      transform: translate(-50%, -50%) scale(0.86);
    }
    .wally-item-btn svg {
      width: 1em !important;
      height: 1em !important;
      display: block;
    }
  `;
  document.head.appendChild(style);
})();

const WHERE_IS_LESSON_DEF = {
  id: "where_is_wally",
  title: "🔍 Gdzie jest...? (Wally)",
  subtitle: "Odszukaj ukryty przedmiot z naszych lekcji w gęstym tłumie 84 obrazków!",
  icon: "🔍🕵️",
  color: "from-amber-500 to-rose-600",
  borderColor: "border-amber-500",
  type: "where_is_game",
  testOnly: true,
  items: []
};

const WHERE_IS_LESSON_HINTS_PL = {
  jungle:          "Podpowiadam! To zwierzątko pamiętasz z lekcji Zwierzęta i Dżungla!",
  jungle_animals:  "Podpowiadam! To zwierzątko pamiętasz z lekcji Zwierzęta i Dżungla!",
  fruits:          "Podpowiadam! To pyszność z lekcji Owoce i Warzywa!",
  fruits_veggies:  "Podpowiadam! To pyszność z lekcji Owoce i Warzywa!",
  body_hurts:      "Podpowiadam! To słówko pamiętasz z lekcji Części Ciała i Mały Lekarz!",
  shop:            "Podpowiadam! To można kupić w lekcji Sklep i Piekarnia!",
  bakery_shop:     "Podpowiadam! To można kupić w lekcji Sklep i Piekarnia!",
  pancakes:        "Podpowiadam! Tego używaliśmy w Kuchni Pankejków!",
  pancakes_cooking:"Podpowiadam! Tego używaliśmy w Kuchni Pankejków!",
  snowman:         "Podpowiadam! To słówko było w lekcji z lepieniem bałwanka!",
  snowman_winter:  "Podpowiadam! To słówko było w lekcji z lepieniem bałwanka!",
  christmas:       "Podpowiadam! To słówko pamiętasz z lekcji o Świętach i ubieraniu choinki!",
  christmas_santa: "Podpowiadam! To słówko pamiętasz z lekcji o Świętach i ubieraniu choinki!",
  grinch_story:    "Podpowiadam! To słówko było w lekcji o zielonym Grinchu!",
  winter_workshop: "Podpowiadam! To słówko było w lekcji Zimowy Warsztat i Kolorowanka!"
};

const WHERE_IS_SCENES = [
  { id: "winter",   name: "Zimowa Kraina",  border: "border-sky-400",     noiseIcons: ["❄️", "✨", "⚪", "🔹", "🌲", "☁️"] },
  { id: "jungle",   name: "Dzika Dżungla",  border: "border-emerald-500", noiseIcons: ["🌿", "🍃", "🌱", "🟢", "🌼", "🪵"] },
  { id: "playroom", name: "Pokój Zabaw",    border: "border-amber-400",   noiseIcons: ["⭐", "🔸", "🟣", "🔴", "✨", "🎈"] },
  { id: "bazaar",   name: "Wielki Bazar",   border: "border-orange-400",  noiseIcons: ["🔸", "🟡", "🟠", "✨", "🏷️", "🧺"] },
  { id: "space",    name: "Kosmiczny Stół", border: "border-indigo-400",  noiseIcons: ["✨", "⭐", "🟣", "🔵", "💫", "🌙"] },
  { id: "meadow",   name: "Piknik na Łące", border: "border-lime-500",    noiseIcons: ["🌼", "🌸", "🍀", "🌿", "🟡", "🦋"] }
];

// Metadane kolorów, liczby mnogiej i zakazu odbicia lustrzanego dla słówek z lekcji
const WHERE_IS_WORD_META = {
  "lion":           { color: "yellow" },
  "tiger":          { color: "orange" },
  "elephant":       { color: "blue" },
  "monkey":         { color: "brown" },
  "giraffe":        { color: "yellow" },
  "zebra":          { color: "white" },
  "frog":           { color: "green" },
  "bear":           { color: "brown" },
  "crocodile":      { color: "green" },
  "snake":          { color: "green" },
  "parrot":         { color: "red" },
  "hippo":          { color: "blue" },
  "apple":          { color: "red" },
  "banana":         { color: "yellow" },
  "strawberry":     { color: "red" },
  "pear":           { color: "green" },
  "watermelon":     { color: "red" },
  "grapes":         { color: "blue", plural: true },
  "carrot":         { color: "orange" },
  "tomato":         { color: "red" },
  "cucumber":       { color: "green" },
  "broccoli":       { color: "green" },
  "potato":         { color: "brown" },
  "blueberry":      { color: "blue" },
  "bread":          { color: "brown" },
  "crescent rolls": { color: "orange", plural: true },
  "cake":           { color: "white" },
  "cookie":         { color: "brown" },
  "milk":           { color: "white" },
  "cheese":         { color: "yellow" },
  "donut":          { color: "brown" },
  "juice":          { color: "orange" },
  "egg":            { color: "white" },
  "honey":          { color: "yellow" },
  "pancakes":       { color: "brown", plural: true },
  "flour":          { color: "white", noMirror: true },
  "oil":            { color: "yellow", noMirror: true },
  "snowman":        { color: "white" },
  "snowflake":      { color: "blue" },
  "hat":            { color: "dark" },
  "scarf":          { color: "green" },
  "mittens":        { color: "red", plural: true },
  "christmas tree": { color: "green" },
  "present":        { color: "red" },
  "star":           { color: "yellow" },
  "santa":          { color: "red" },
  "reindeer":       { color: "brown" },
  "bell":           { color: "yellow" },
  "bauble":         { color: "red" },
  "candy cane":     { color: "red" },
  "stocking":       { color: "red" },
  "gingerbread":    { color: "brown" },
  "grinch":         { color: "green" },
  "green fur":      { color: "green" },
  "cave":           { color: "dark" },
  "heart":          { color: "red" },
  "smile":          { color: "yellow" },
  "happy":          { color: "green" },
  "sad":            { color: "blue" },
  "grumpy":         { color: "green" },
  "hot chocolate":  { color: "red" },
  "firework":       { color: "red" },
  "rain":           { color: "blue" },
  "eyes":           { color: "white", plural: true },
  "ears":           { color: "orange", plural: true },
  "hands":          { color: "yellow", plural: true },
  "legs":           { color: "orange", plural: true },
  "feet":           { color: "orange", plural: true },
  "teeth":          { color: "white", plural: true },
  "shoes":          { color: "brown", plural: true },
  "socks":          { color: "red", plural: true },
  "blocks":         { color: "red", plural: true }
};

function buildWhereIsSceneSvg(sceneId) {
  if (sceneId === "winter") {
    return `<svg viewBox="0 0 800 540" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
      <rect width="800" height="540" fill="#dbeafe"/>
      <polygon points="0,300 130,110 270,300" fill="#bfdbfe" stroke="#93c5fd" stroke-width="4"/>
      <polygon points="180,320 350,90 520,320" fill="#e0f2fe" stroke="#93c5fd" stroke-width="4"/>
      <polygon points="430,310 610,120 800,310" fill="#bfdbfe" stroke="#93c5fd" stroke-width="4"/>
      <ellipse cx="160" cy="430" rx="260" ry="110" fill="#f0f9ff" stroke="#bae6fd" stroke-width="4"/>
      <ellipse cx="620" cy="445" rx="280" ry="120" fill="#f8fafc" stroke="#bae6fd" stroke-width="4"/>
      <g stroke="#94a3b8" stroke-width="6" opacity="0.45">
        <line x1="0" y1="360" x2="800" y2="360"/><line x1="0" y1="395" x2="800" y2="395"/>
        ${[40,120,200,280,360,440,520,600,680,760].map(x => `<line x1="${x}" y1="335" x2="${x}" y2="420"/>`).join("")}
      </g>
      <g fill="#60a5fa" opacity="0.22">
        <polygon points="70,220 40,295 100,295"/><polygon points="240,210 205,295 275,295"/>
        <polygon points="540,205 505,290 575,290"/><polygon points="730,225 695,305 765,305"/>
      </g>
      <g fill="#ffffff" opacity="0.55">
        ${[60,150,250,330,430,520,630,720].map((x, i) => `<circle cx="${x}" cy="${55 + (i % 3) * 45}" r="${12 + (i % 3) * 5}"/>`).join("")}
      </g>
    </svg>`;
  }
  if (sceneId === "jungle") {
    return `<svg viewBox="0 0 800 540" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
      <rect width="800" height="540" fill="#dcfce7"/>
      <g fill="#86efac" opacity="0.55">
        ${[50,150,260,380,500,620,740].map((x, i) => `<ellipse cx="${x}" cy="${75 + (i % 2) * 35}" rx="85" ry="52"/>`).join("")}
      </g>
      <g stroke="#15803d" stroke-width="8" fill="none" opacity="0.25">
        <path d="M90 0 Q130 180 70 360 T120 540"/><path d="M310 0 Q260 200 340 380 T290 540"/>
        <path d="M560 0 Q620 190 530 370 T590 540"/><path d="M720 0 Q670 170 750 360 T700 540"/>
      </g>
      <g fill="#4ade80" opacity="0.38">
        ${[40,140,240,340,440,540,640,740].map((x, i) => `<circle cx="${x}" cy="${240 + (i % 3) * 75}" r="54"/>`).join("")}
      </g>
      <path d="M0 440 Q200 390 400 450 T800 430 L800 540 L0 540 Z" fill="#bbf7d0"/>
      <path d="M0 490 Q250 455 500 500 T800 480 L800 540 L0 540 Z" fill="#86efac" opacity="0.65"/>
    </svg>`;
  }
  if (sceneId === "playroom") {
    return `<svg viewBox="0 0 800 540" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
      <rect width="800" height="540" fill="#fef3c7"/>
      <g opacity="0.24">
        ${[0,1,2,3,4,5,6,7].map(i => `<rect x="${i * 100}" y="0" width="50" height="540" fill="#fbbf24"/>`).join("")}
      </g>
      <rect x="45" y="65" width="710" height="410" rx="34" fill="#fde68a" stroke="#f59e0b" stroke-width="8" stroke-dasharray="18 12" opacity="0.72"/>
      <g opacity="0.28">
        ${[110,240,370,500,630,720].map((x, i) => `<circle cx="${x}" cy="${120 + (i % 3) * 140}" r="36" fill="${i % 2 ? '#f472b6' : '#38bdf8'}"/>`).join("")}
      </g>
      <g stroke="#d97706" stroke-width="5" opacity="0.25">
        <line x1="0" y1="180" x2="800" y2="180"/><line x1="0" y1="360" x2="800" y2="360"/>
      </g>
    </svg>`;
  }
  if (sceneId === "bazaar") {
    return `<svg viewBox="0 0 800 540" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
      <rect width="800" height="540" fill="#ffedd5"/>
      <g opacity="0.34">
        ${[0,1,2,3,4,5,6,7,8,9].map(i => `<rect x="${i * 80}" y="0" width="40" height="72" fill="#ef4444"/>`).join("")}
      </g>
      <g stroke="#b45309" stroke-width="10" opacity="0.32">
        <line x1="0" y1="150" x2="800" y2="150"/><line x1="0" y1="260" x2="800" y2="260"/>
        <line x1="0" y1="370" x2="800" y2="370"/><line x1="0" y1="480" x2="800" y2="480"/>
      </g>
      <g fill="#fdba74" opacity="0.36">
        ${[80,220,360,500,640,740].map((x, i) => `<rect x="${x - 45}" y="${95 + (i % 3) * 115}" width="90" height="55" rx="12"/>`).join("")}
      </g>
    </svg>`;
  }
  if (sceneId === "space") {
    return `<svg viewBox="0 0 800 540" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
      <rect width="800" height="540" fill="#e0e7ff"/>
      <circle cx="140" cy="130" r="78" fill="#c7d2fe" stroke="#818cf8" stroke-width="4" opacity="0.7"/>
      <ellipse cx="140" cy="130" rx="125" ry="26" fill="none" stroke="#6366f1" stroke-width="6" opacity="0.35" transform="rotate(-16 140 130)"/>
      <circle cx="640" cy="390" r="95" fill="#ddd6fe" stroke="#a78bfa" stroke-width="4" opacity="0.65"/>
      <circle cx="430" cy="230" r="56" fill="#bae6fd" opacity="0.55"/>
      <g stroke="#6366f1" stroke-width="2.5" stroke-dasharray="10 10" fill="none" opacity="0.28">
        <ellipse cx="400" cy="270" rx="340" ry="180"/><ellipse cx="400" cy="270" rx="220" ry="110"/>
      </g>
    </svg>`;
  }
  return `<svg viewBox="0 0 800 540" preserveAspectRatio="none" class="absolute inset-0 w-full h-full pointer-events-none">
    <rect width="800" height="540" fill="#ecfccb"/>
    <g opacity="0.24">
      ${[0,1,2,3,4,5,6,7].map(c => [0,1,2,3,4,5].map(r => (c + r) % 2 === 0 ? `<rect x="${c * 100}" y="${r * 90}" width="100" height="90" fill="#a3e635"/>` : "").join("")).join("")}
    </g>
    <g fill="#fde047" opacity="0.45">
      ${[90,230,390,540,690].map((x, i) => `<circle cx="${x}" cy="${110 + (i % 3) * 145}" r="34"/>`).join("")}
    </g>
    <path d="M0 430 Q180 375 380 435 T800 415 L800 540 L0 540 Z" fill="#bef264" opacity="0.7"/>
  </svg>`;
}

// Dodatkowe obrazki-zmyłki (wyłącznie do wypełniania tłumu na planszy — nigdy jako cel pytania)
const WHERE_IS_COLOR_DECOYS = [
  { id: "d_pine",     en: "Tree",        pl: "Drzewo",        icon: "🌲", color: "green" },
  { id: "d_cactus",   en: "Cactus",      pl: "Kaktus",        icon: "🌵", color: "green" },
  { id: "d_clover",   en: "Clover",      pl: "Koniczynka",    icon: "🍀", color: "green" },
  { id: "d_turtle",   en: "Turtle",      pl: "Żółwik",        icon: "🐢", color: "green" },
  { id: "d_lizard",   en: "Lizard",      pl: "Jaszczurka",    icon: "🦎", color: "green" },
  { id: "d_pepper",   en: "Pepper",      pl: "Papryka",       icon: "🫑", color: "green" },
  { id: "d_gapple",   en: "Green apple", pl: "Zielone jabłko",icon: "🍏", color: "green" },
  { id: "d_dino",     en: "Dinosaur",    pl: "Dinozaur",      icon: "🦖", color: "green" },
  { id: "d_cherry",   en: "Cherry",      pl: "Wiśnia",        icon: "🍒", color: "red" },
  { id: "d_chili",    en: "Chili",       pl: "Papryczka",     icon: "🌶️", color: "red" },
  { id: "d_shroom",   en: "Mushroom",    pl: "Grzybek",       icon: "🍄", color: "red" },
  { id: "d_rose",     en: "Rose",        pl: "Róża",          icon: "🌹", color: "red" },
  { id: "d_ladybug",  en: "Ladybug",     pl: "Biedronka",     icon: "🐞", color: "red" },
  { id: "d_balloon",  en: "Balloon",     pl: "Balon",         icon: "🎈", color: "red" },
  { id: "d_crab",     en: "Crab",        pl: "Krab",          icon: "🦀", color: "red" },
  { id: "d_firetruck",en: "Fire truck",  pl: "Wóz strażacki", icon: "🚒", color: "red" },
  { id: "d_car",      en: "Car",         pl: "Samochód",      icon: "🚗", color: "red" },
  { id: "d_lemon",    en: "Lemon",       pl: "Cytryna",       icon: "🍋", color: "yellow" },
  { id: "d_corn",     en: "Corn",        pl: "Kukurydza",     icon: "🌽", color: "yellow" },
  { id: "d_flower",   en: "Sunflower",   pl: "Słonecznik",    icon: "🌻", color: "yellow" },
  { id: "d_chick",    en: "Chick",       pl: "Kurczaczek",    icon: "🐥", color: "yellow" },
  { id: "d_bee",      en: "Bee",         pl: "Pszczółka",     icon: "🐝", color: "yellow" },
  { id: "d_crown",    en: "Crown",       pl: "Korona",        icon: "👑", color: "yellow" },
  { id: "d_taxi",     en: "Taxi",        pl: "Taksówka",      icon: "🚕", color: "yellow" },
  { id: "d_bus",      en: "Bus",         pl: "Autobus",       icon: "🚌", color: "yellow" },
  { id: "d_sun",      en: "Sun",         pl: "Słońce",        icon: "☀️", color: "yellow" },
  { id: "d_orange",   en: "Orange",      pl: "Pomarańcza",    icon: "🍊", color: "orange" },
  { id: "d_pumpkin",  en: "Pumpkin",     pl: "Dynia",         icon: "🎃", color: "orange" },
  { id: "d_fox",      en: "Fox",         pl: "Lisek",         icon: "🦊", color: "orange" },
  { id: "d_bball",    en: "Basketball",  pl: "Koszykówka",    icon: "🏀", color: "orange" },
  { id: "d_peach",    en: "Peach",       pl: "Brzoskwinia",   icon: "🍑", color: "orange" },
  { id: "d_rainbow",  en: "Rainbow",     pl: "Tęcza",         icon: "🌈", color: "orange" },
  { id: "d_acorn",    en: "Chestnut",    pl: "Kasztan",       icon: "🌰", color: "brown" },
  { id: "d_choco",    en: "Chocolate",   pl: "Czekolada",     icon: "🍫", color: "brown" },
  { id: "d_pretzel",  en: "Pretzel",     pl: "Precel",        icon: "🥨", color: "brown" },
  { id: "d_teddy",    en: "Teddy bear",  pl: "Pluszak",       icon: "🧸", color: "brown" },
  { id: "d_hedgehog", en: "Hedgehog",    pl: "Jeżyk",         icon: "🦔", color: "brown" },
  { id: "d_cloud",    en: "Cloud",       pl: "Chmurka",       icon: "☁️", color: "white" },
  { id: "d_ghost",    en: "Ghost",       pl: "Duszek",        icon: "👻", color: "white" },
  { id: "d_sheep",    en: "Sheep",       pl: "Owieczka",      icon: "🐑", color: "white" },
  { id: "d_rabbit",   en: "Rabbit",      pl: "Króliczek",     icon: "🐰", color: "white" },
  { id: "d_bone",     en: "Bone",        pl: "Kostka",        icon: "🦴", color: "white" },
  { id: "d_plane",    en: "Airplane",    pl: "Samolot",       icon: "✈️", color: "white" },
  { id: "d_rocket",   en: "Rocket",      pl: "Rakieta",       icon: "🚀", color: "white" },
  { id: "d_ball",     en: "Ball",        pl: "Piłka",         icon: "⚽", color: "white" },
  { id: "d_whale",    en: "Whale",       pl: "Wieloryb",      icon: "🐳", color: "blue" },
  { id: "d_dolphin",  en: "Dolphin",     pl: "Delfin",        icon: "🐬", color: "blue" },
  { id: "d_diamond",  en: "Diamond",     pl: "Diament",       icon: "💎", color: "blue" },
  { id: "d_fish",     en: "Fish",        pl: "Rybka",         icon: "🐟", color: "blue" },
  { id: "d_wave",     en: "Wave",        pl: "Fala",          icon: "🌊", color: "blue" },
  { id: "d_robot",    en: "Robot",       pl: "Robot",         icon: "🤖", color: "blue" },
  { id: "d_penguin",  en: "Penguin",     pl: "Pingwin",       icon: "🐧", color: "dark" },
  { id: "d_spider",   en: "Spider",      pl: "Pajączek",      icon: "🕷️", color: "dark" },
  { id: "d_bat",      en: "Bat",         pl: "Nietoperz",     icon: "🦇", color: "dark" },
  { id: "d_panther",  en: "Black cat",   pl: "Czarny kot",    icon: "🐈‍⬛", color: "dark" },
  { id: "d_rock",     en: "Stone",       pl: "Kamień",        icon: "🪨", color: "dark" },
  { id: "d_train",    en: "Train",       pl: "Pociąg",        icon: "🚂", color: "dark" }
];

function normalizeWallyWord(str) {
  return String(str || "").toLowerCase().trim().replace(/\s+/g, " ");
}

function normalizeWallyIcon(icon) {
  return String(icon || "").replace(/\s+/g, "").trim();
}

function isUsableWallyIcon(icon) {
  const s = String(icon || "").trim();
  if (!s) return false;
  if (/<svg[\s>]/i.test(s)) return true;
  if (s.includes("<")) return false;
  return /[^\x00-\x7F]/.test(s);
}

function cleanWallyLessonTitle(title) {
  return String(title || "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\uFE0F\u200D]/gu, "")
    .replace(/^\d+\.\s*/, "")
    .replace(/\s+/g, " ")
    .trim();
}

function buildHintForLesson(lesson) {
  if (lesson && lesson.id && WHERE_IS_LESSON_HINTS_PL[lesson.id]) {
    return WHERE_IS_LESSON_HINTS_PL[lesson.id];
  }
  const cleanTitle = cleanWallyLessonTitle(lesson && lesson.title);
  if (cleanTitle) {
    return `Podpowiadam! To słówko było w lekcji: ${cleanTitle}!`;
  }
  return "Podpowiadam! To słówko znasz już z naszych lekcji angielskiego!";
}

// DYNAMICZNA PULA CELÓW: WYŁĄCZNIE Z AKTYWNYCH LEKCJI CHŁOPAKÓW (KONKRETNE OBRAZKI)
function getWhereIsLessonTargets() {
  const sourceLessons = (typeof state !== "undefined" && state && Array.isArray(state.lessons) && state.lessons.length > 0)
    ? state.lessons
    : (typeof FULL_LESSONS_DATABASE !== "undefined" && Array.isArray(FULL_LESSONS_DATABASE) ? FULL_LESSONS_DATABASE : []);

  const targets = [];
  const seenWords = new Set();

  sourceLessons.forEach(lesson => {
    if (!lesson || lesson.testOnly) return;
    if (!Array.isArray(lesson.items) || lesson.items.length === 0) return;

    const lid = String(lesson.id || "").toLowerCase();
    const ltype = String(lesson.type || "").toLowerCase();
    // Pomijamy lekcje bez konkretnych przedmiotów (liczby, kolory, przyimki, dni tygodnia, studio wymowy)
    if (["colors", "kolory", "numbers", "liczby", "alphabet", "alfabet", "prepositions", "days_of_week", "pronunciation_studio"].includes(lid)) return;
    if (["colors", "numbers", "prepositions", "mic_only", "memory_game", "sentence_builder", "where_is_game"].includes(ltype)) return;

    const hintPl = buildHintForLesson(lesson);

    lesson.items.forEach(it => {
      if (!it || !it.en || !it.pl || !isUsableWallyIcon(it.icon)) return;
      if (it.isPhrase || it.audioOnly || it.prep || it.testOnly) return;
      if (String(it.en).includes("!")) return;

      const key = normalizeWallyWord(it.en);
      if (!key || seenWords.has(key)) return;
      seenWords.add(key);

      const meta = WHERE_IS_WORD_META[key] || {};
      const safeId = "ls_" + key.replace(/[^a-z0-9]+/g, "_");

      targets.push({
        id: safeId,
        en: String(it.en).trim(),
        pl: String(it.pl).trim(),
        icon: it.icon,
        color: meta.color || "mixed",
        plural: Boolean(meta.plural),
        noMirror: Boolean(meta.noMirror),
        lessonId: lesson.id,
        hintPl
      });
    });
  });

  return targets;
}

// Zgodność z js/18-session-resume.js (zwraca wszystkie aktywne cele lekcyjne)
function getWhereIsObjectsCatalog() {
  const lessonTargets = getWhereIsLessonTargets();
  if (lessonTargets.length > 0) return lessonTargets;
  return WHERE_IS_COLOR_DECOYS.slice();
}

(function registerWhereIsLessonIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === WHERE_IS_LESSON_DEF.id)) return;
    const sbIdx = arr.findIndex(l => l && l.id === "sentence_builder");
    const memIdx = arr.findIndex(l => l && l.id === "memory_game");
    const copy = JSON.parse(JSON.stringify(WHERE_IS_LESSON_DEF));
    if (sbIdx >= 0) arr.splice(sbIdx + 1, 0, copy);
    else if (memIdx >= 0) arr.splice(memIdx, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

const _origStartLessonV1635Wally = typeof startLesson === "function" ? startLesson : null;
startLesson = function(lessonId, subMode = null) {
  if (lessonId === "where_is_wally" && state.profile !== "duel") {
    return startWhereIsGame();
  }
  return _origStartLessonV1635Wally ? _origStartLessonV1635Wally(lessonId, subMode) : undefined;
};

// ------------------------------------------------------------------------
// SILNIK GRY "🔍 GDZIE JEST...?" (6 RUND × 84 OBIEKTY + 42 SZUMY + ZMYŁKI)
// ------------------------------------------------------------------------
function startWhereIsGame() {
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);
  if (!state.profile || state.profile === "duel") return showLessonMenu();

  state.currentLessonId = "where_is_wally";
  state.lastPlayedLessonId = "where_is_wally";
  state.currentSubMode = "where_is_game";
  state.lastPlayedSubMode = "where_is_game";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const lessonTargets = getWhereIsObjectsCatalog();
  const totalRounds = Math.min(6, lessonTargets.length);
  const targets = shuffleArray(lessonTargets).slice(0, totalRounds);
  const scenes = shuffleArray(WHERE_IS_SCENES);

  state.whereIsGame = {
    targets,
    scenes,
    roundIdx: 0,
    score: 0,
    mistakes: 0,
    roundMistakes: 0,
    results: [],
    boardItems: [],
    noiseItems: [],
    found: false,
    hintUsedInRound: false,
    introSpoken: false
  };

  buildWhereIsBoardForCurrentRound();
  renderWhereIsGameStage(false);
}

function buildWhereIsBoardForCurrentRound() {
  const wg = state.whereIsGame;
  if (!wg || wg.roundIdx >= wg.targets.length) return;

  const target = wg.targets[wg.roundIdx];
  const scene = wg.scenes[wg.roundIdx % wg.scenes.length];
  const targetWord = normalizeWallyWord(target.en);
  const targetIconNorm = normalizeWallyIcon(target.icon);

  // Na planszy jako rozpraszacze mogą pojawić się WSZYSTKIE obrazki (z lekcji + zmyłki)
  const rawDistractors = [...getWhereIsObjectsCatalog(), ...WHERE_IS_COLOR_DECOYS];
  const allCandidates = [];
  const seenDistractorIcons = new Set([targetIconNorm]);

  rawDistractors.forEach(it => {
    if (!it || it.id === target.id) return;
    if (normalizeWallyWord(it.en) === targetWord) return;
    const iNorm = normalizeWallyIcon(it.icon);
    if (!iNorm || seenDistractorIcons.has(iNorm)) return;
    seenDistractorIcons.add(iNorm);
    allCandidates.push(it);
  });

  const sameColorPool = target.color && target.color !== "mixed"
    ? shuffleArray(allCandidates.filter(it => it.color === target.color))
    : [];
  const otherColorPool = shuffleArray(allCandidates.filter(it => !target.color || it.color !== target.color));

  const cols = 12;
  const rows = 7;
  const totalCells = cols * rows; // 84 klikalne obiekty
  const targetCellIdx = Math.floor(Math.random() * totalCells);

  // ~52% planszy to zmyłki w tym samym kolorze co szukany przedmiot
  const sameColorCount = sameColorPool.length > 0
    ? Math.min(totalCells - 1, Math.round((totalCells - 1) * 0.52))
    : 0;
  const chosenDistractors = [];
  for (let i = 0; i < sameColorCount; i++) {
    chosenDistractors.push(sameColorPool[i % sameColorPool.length]);
  }
  const fallbackPool = otherColorPool.length > 0 ? otherColorPool : allCandidates;
  for (let i = sameColorCount; i < totalCells - 1; i++) {
    chosenDistractors.push(fallbackPool[i % fallbackPool.length]);
  }
  const mixedDistractors = shuffleArray(chosenDistractors);

  const board = [];
  let dCursor = 0;
  for (let cell = 0; cell < totalCells; cell++) {
    const col = cell % cols;
    const row = Math.floor(cell / cols);
    const isTarget = cell === targetCellIdx;
    const src = isTarget ? target : mixedDistractors[dCursor++];

    const cellW = 100 / cols;
    const cellH = 100 / rows;
    const jitterX = (Math.random() - 0.5) * (cellW * 0.48);
    const jitterY = (Math.random() - 0.5) * (cellH * 0.48);
    const leftPct = Math.max(3.5, Math.min(96.5, (col + 0.5) * cellW + jitterX));
    const topPct = Math.max(5.5, Math.min(94.5, (row + 0.5) * cellH + jitterY));
    const rotDeg = Math.round((Math.random() - 0.5) * 90);
    const mirror = (!src.noMirror && Math.random() < 0.48) ? -1 : 1;
    const fontPx = isTarget
      ? (29 + Math.floor(Math.random() * 5))
      : (24 + Math.floor(Math.random() * 18));

    board.push({
      cellIdx: cell,
      id: src.id,
      en: src.en,
      pl: src.pl,
      icon: src.icon,
      isTarget,
      leftPct: +leftPct.toFixed(1),
      topPct: +topPct.toFixed(1),
      rotDeg,
      mirror,
      fontPx,
      zIndex: isTarget ? 24 : (10 + Math.floor(Math.random() * 14))
    });
  }

  // 42 drobiazgi tła — bez ikony szukanego obiektu
  const noise = [];
  const safeNoiseIcons = (scene.noiseIcons || ["✨", "⚪", "🔸"]).filter(
    ic => normalizeWallyIcon(ic) !== targetIconNorm
  );
  const nIcons = safeNoiseIcons.length > 0 ? safeNoiseIcons : ["✨", "🔸"];
  for (let n = 0; n < 42; n++) {
    noise.push({
      icon: nIcons[n % nIcons.length],
      leftPct: +(2 + Math.random() * 96).toFixed(1),
      topPct: +(3 + Math.random() * 94).toFixed(1),
      sizePx: 14 + Math.floor(Math.random() * 15),
      rotDeg: Math.round(Math.random() * 360),
      opacity: +(0.25 + Math.random() * 0.35).toFixed(2)
    });
  }

  wg.boardItems = board;
  wg.noiseItems = noise;
  wg.found = false;
  wg.roundMistakes = 0;
  wg.hintUsedInRound = false;
}

function getWhereIsPromptEn(target) {
  if (!target) return "";
  const verb = target.plural ? "Where are the" : "Where is the";
  return `${verb} ${target.en.toLowerCase()}?`;
}

function speakWhereIsPrompt(withIntro = false) {
  const wg = state.whereIsGame;
  if (!wg || wg.roundIdx >= wg.targets.length) return;
  const target = wg.targets[wg.roundIdx];
  const promptEn = getWhereIsPromptEn(target);
  const segs = [];

  if (withIntro) {
    segs.push({
      lang: "pl",
      text: "Uwaga detektywie! Przed Tobą trudna szukajka! W gęstym tłumie ukrył się jeden przedmiot z naszych lekcji. Posłuchaj uważnie po angielsku, czego szukamy! Jeśli zapomnisz, co to za słówko, kliknij przycisk Z jakiej to lekcji, a podpowiem!"
    });
  }
  segs.push({ lang: "en", text: promptEn });
  speakSequence(segs);
}

function speakWhereIsLessonHint() {
  const wg = state.whereIsGame;
  if (!wg || wg.found || wg.roundIdx >= wg.targets.length) return;
  const target = wg.targets[wg.roundIdx];
  const baseHintPl = target.hintPl || "Podpowiadam! To słówko znasz już z naszych lekcji angielskiego!";
  wg.hintUsedInRound = true;

  // Po 3 pomyłkach w tej rundzie Sówka dodatkowo podpowiada stronę planszy
  const targetOnBoard = (wg.boardItems || []).find(b => b.isTarget);
  const dirPl = (wg.roundMistakes >= 3 && targetOnBoard)
    ? (targetOnBoard.leftPct < 45
        ? " Szukaj bardziej po lewej stronie planszy!"
        : (targetOnBoard.leftPct > 55
            ? " Szukaj bardziej po prawej stronie planszy!"
            : " Szukaj blisko środka planszy!"))
    : "";

  const fullHintPl = baseHintPl + dirPl;

  const hintBtn = document.getElementById("wallyHintBtn");
  if (hintBtn) hintBtn.classList.remove("tutorial-highlight");

  const fb = document.getElementById("wallyFeedback");
  if (fb) {
    fb.innerHTML = `<span class="text-indigo-800">🦉💡 ${fullHintPl}</span>`;
  }

  playEffect("beep");
  speakSequence([
    { lang: "pl", text: fullHintPl },
    { lang: "en", text: getWhereIsPromptEn(target) }
  ]);
}

function renderWhereIsTopBar() {
  const wg = state.whereIsGame;
  const totalQ = wg ? wg.targets.length : 1;
  let dotsHtml = "";
  for (let i = 0; i < totalQ; i++) {
    let txt = `${i + 1}`;
    let cls = "bg-slate-200 text-slate-600 border-slate-300";
    if (i < wg.roundIdx) {
      cls = wg.results[i] === "correct" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600";
      txt = wg.results[i] === "correct" ? "✓" : "✗";
    } else if (i === wg.roundIdx) {
      cls = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
    }
    dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${cls}">${txt}</div>`;
  }

  return `
    <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-amber-400 flex flex-col gap-2 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="px-3 py-1 rounded-xl bg-gradient-to-r from-amber-500 to-rose-600 text-white font-extrabold text-xs">
          🔍 Gdzie jest...? • Plansza ${Math.min(wg.roundIdx + 1, totalQ)}/${totalQ} (84 obiekty!)
        </span>
        <button onclick="showLessonMenu()" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
        <span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}
      </div>
    </div>
  `;
}

function renderWhereIsGameStage(skipSpeech = false) {
  const wg = state.whereIsGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !wg) return;

  if (wg.roundIdx >= wg.targets.length) {
    return renderWhereIsEndScreen();
  }

  const target = wg.targets[wg.roundIdx];
  const scene = wg.scenes[wg.roundIdx % wg.scenes.length];
  const promptEn = getWhereIsPromptEn(target);

  mc.innerHTML = `
    ${renderWhereIsTopBar()}
    <div class="bg-white rounded-3xl shadow-2xl border-4 ${scene.border} p-3 md:p-4 text-center max-w-5xl mx-auto w-full">
      <div class="bg-amber-50 p-3 rounded-2xl border-2 border-amber-300 mb-2 flex flex-wrap items-center justify-between gap-2">
        <div class="flex items-center gap-2.5 flex-1 min-w-[200px]">
          <button type="button" onclick="speakWhereIsPrompt(false)"
            class="kid-card w-12 h-12 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-2xl shadow flex items-center justify-center shrink-0">
            🔊
          </button>
          <div class="text-left">
            <div class="text-[11px] font-extrabold uppercase text-amber-800">🦉 Sówka pyta (${scene.name}):</div>
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">„${promptEn}”</div>
          </div>
        </div>
        <button id="wallyHintBtn" type="button" onclick="speakWhereIsLessonHint()"
          class="kid-card px-3.5 py-2 rounded-2xl bg-indigo-100 hover:bg-indigo-200 text-indigo-950 font-extrabold text-xs md:text-sm border-2 border-indigo-300 shadow-sm shrink-0">
          🦉💡 Z jakiej to lekcji?
        </button>
      </div>

      <div id="wallyFeedback" class="min-h-[26px] font-extrabold text-xs md:text-sm mb-1.5 flex items-center justify-center">
        <span class="text-slate-600">Przeszukaj uważnie całą planszę i kliknij ukryty przedmiot!</span>
      </div>
      <div class="sm:hidden text-[11px] font-bold text-amber-800 mb-1.5">
        👆 Przesuwaj obrazek palcem w lewo i w prawo, żeby przeszukać całą planszę!
      </div>

      <div class="w-full overflow-x-auto rounded-3xl border-4 ${scene.border} shadow-inner">
        <div id="wallySceneBoard"
          class="relative w-full select-none overflow-hidden"
          style="min-width: 680px; height: 530px;">
          ${buildWhereIsSceneSvg(scene.id)}

          <div id="wallyNoiseLayer" class="absolute inset-0 pointer-events-none z-[5] transition-opacity duration-300">
            ${wg.noiseItems.map(n => `
              <span class="absolute -translate-x-1/2 -translate-y-1/2"
                style="left:${n.leftPct}%; top:${n.topPct}%; font-size:${n.sizePx}px; opacity:${n.opacity}; transform: translate(-50%,-50%) rotate(${n.rotDeg}deg);">
                ${n.icon}
              </span>
            `).join("")}
          </div>

          ${wg.boardItems.map(item => `
            <button id="wallyCell_${item.cellIdx}" type="button" onclick="clickWhereIsItem(${item.cellIdx})"
              class="wally-item-btn absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center rounded-full hover:bg-white/35 focus:outline-none"
              style="left:${item.leftPct}%; top:${item.topPct}%; width:44px; height:44px; z-index:${item.zIndex};">
              <span id="wallyInner_${item.cellIdx}" class="inline-flex items-center justify-center drop-shadow-sm pointer-events-none"
                style="font-size:${item.fontPx}px; line-height:1; transform: rotate(${item.rotDeg}deg) scaleX(${item.mirror});">
                ${item.icon}
              </span>
            </button>
          `).join("")}
        </div>
      </div>
    </div>
  `;

  if (!skipSpeech) {
    if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(550);
    const shouldIntro = !wg.introSpoken && wg.roundIdx === 0;
    if (shouldIntro) wg.introSpoken = true;
    speakWhereIsPrompt(shouldIntro);
  }
}

function clickWhereIsItem(cellIdx) {
  const wg = state.whereIsGame;
  if (!wg || wg.found) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const target = wg.targets[wg.roundIdx];
  const item = wg.boardItems.find(it => it.cellIdx === cellIdx);
  if (!target || !item) return;

  const btn = document.getElementById(`wallyCell_${cellIdx}`);
  const inner = document.getElementById(`wallyInner_${cellIdx}`);
  const fb = document.getElementById("wallyFeedback");

  if (item.isTarget) {
    wg.found = true;
    wg.score++;
    wg.results.push(wg.roundMistakes === 0 ? "correct" : "wrong");

    const profKey = getActiveProfileKey();
    const p = ensurePlayerStructure(state.stats[profKey]);
    p.stars = (p.stars || 0) + 1;
    state.stats[profKey] = p;
    if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "stars", 1);
    saveCloudData();
    if (typeof updateHeaderUI === "function") updateHeaderUI();

    playEffect("success");

    const noiseLayer = document.getElementById("wallyNoiseLayer");
    if (noiseLayer) noiseLayer.style.opacity = "0.12";

    wg.boardItems.forEach(it => {
      const el = document.getElementById(`wallyCell_${it.cellIdx}`);
      if (!el) return;
      if (it.isTarget) {
        el.style.zIndex = "60";
        el.classList.add("bg-emerald-300/95", "ring-4", "ring-emerald-600", "shadow-2xl");
        if (inner) inner.classList.add("wally-found-pop");
        el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
      } else {
        el.style.opacity = "0.16";
      }
    });

    if (fb) {
      fb.innerHTML = `<span class="text-emerald-700">🌟 Sokole oko! Znalazłeś: ${target.pl} (${target.en})! +1 ⭐</span>`;
    }

    const foundPhraseEn = target.plural ? `Yes! Here are the ${target.en.toLowerCase()}!` : `Yes! Here is the ${target.en.toLowerCase()}!`;
    speakSequence([
      { lang: "en", text: foundPhraseEn },
      { lang: "pl", text: `Brawo! Sokole oko! Znalazłeś: ${target.pl}!` }
    ], () => {
      if (state.whereIsGame !== wg) return;
      wg.roundIdx++;
      if (wg.roundIdx >= wg.targets.length) {
        renderWhereIsEndScreen();
      } else {
        buildWhereIsBoardForCurrentRound();
        renderWhereIsGameStage(false);
      }
    });
  } else {
    wg.mistakes++;
    wg.roundMistakes++;
    playEffect("wrong");
    if (btn) {
      btn.classList.add("bg-rose-300/80", "ring-2", "ring-rose-500");
      setTimeout(() => btn.classList.remove("bg-rose-300/80", "ring-2", "ring-rose-500"), 600);
    }
    if (wg.roundMistakes >= 2 && !wg.hintUsedInRound) {
      const hintBtn = document.getElementById("wallyHintBtn");
      if (hintBtn) hintBtn.classList.add("tutorial-highlight");
    }
    if (fb) {
      fb.innerHTML = `<span class="text-rose-600">❌ To jest ${item.pl} (${item.en})! Szukaj dalej: „${target.en}”!</span>`;
    }
    speakSequence([
      { lang: "pl", text: `Oj nie, to jest ${item.pl}. Szukamy:` },
      { lang: "en", text: target.en }
    ]);
  }
}

function renderWhereIsEndScreen() {
  const wg = state.whereIsGame;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.cups = (p.cups || 0) + 1;
  p.lessonCounts["where_is_wally"] = (p.lessonCounts["where_is_wally"] || 0) + 1;
  if (wg.mistakes === 0) {
    p.perfectRounds = (p.perfectRounds || 0) + 1;
    if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "perfect", 1);
  }
  state.stats[profKey] = p;

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "where_is_wally");
  if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "rounds", 1);
  if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  playEffect("fanfare");

  const mc = document.getElementById("mainContainer");
  if (!mc) return;
  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-amber-400 p-6 text-center max-w-xl mx-auto">
      <div class="text-6xl mb-2">🔍🏆🦅</div>
      <h2 class="text-3xl font-extrabold text-amber-950 mb-2">Mistrz Sokolego Oka!</h2>
      <p class="text-slate-700 font-bold mb-4">
        Znalazłeś wszystkie <strong>${wg.score}/${wg.targets.length}</strong> ukryte przedmioty w tłumie 84 obrazków (pomyłki: ${wg.mistakes})!
      </p>
      <div class="flex flex-col gap-2.5">
        <button onclick="startWhereIsGame()" class="kid-card w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-rose-600 text-white font-extrabold text-base shadow">🔄 Nowe plansze (szukaj jeszcze raz!)</button>
        <button onclick="showLessonMenu()" class="kid-card w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-base shadow">🏠 Wróć do Lekcji</button>
      </div>
    </div>
  `;

  speakSequence([
    { lang: "pl", text: "Brawo detektywie! Masz sokole oko! Odszukałeś wszystkie ukryte przedmioty i zdobywasz puchar!" }
  ]);
}
