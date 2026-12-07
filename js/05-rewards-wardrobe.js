/* ============================================================================
   PLIK: js/05-rewards-wardrobe.js (CZĘŚĆ 1/2)
   KALIBRACJA I RENDEROWANIE AWATARA SVG, KATALOG GARDEROBY, NAKLEJEK I ODZNAK
   ============================================================================ */

const DEFAULT_AVATAR_CALIBRATION = {
  cap:         { label: "🧢 Czapka zwykła (cap)",              top: 2,  left: 50, width: 34, height: 15, scaleX: 1, scaleY: 1 },
  goldCap:     { label: "👑 Korona / Złota czapka (goldCap)",  top: 0,  left: 50, width: 34, height: 15, scaleX: 1, scaleY: 1 },
  helmet:      { label: "🪖 Hełm pełny (helmet)",              top: 3,  left: 50, width: 42, height: 28, scaleX: 1, scaleY: 1 },
  openHelmet:  { label: "⛑️ Hełm otwarty / Strażak (openHelmet)", top: 1, left: 50, width: 40, height: 22, scaleX: 1, scaleY: 1 },
  shirt:       { label: "👕 Koszulka (shirt)",                 top: 31, left: 50, width: 46, height: 26, scaleX: 1, scaleY: 1 },
  armor:       { label: "🛡️ Zbroja / Skafander / Kurtka (armor)", top: 30, left: 50, width: 50, height: 28, scaleX: 1, scaleY: 1 },
  jeans:       { label: "👖 Jeansy długie (jeans)",            top: 54, left: 50, width: 32, height: 33, scaleX: 1, scaleY: 1 },
  shorts:      { label: "🩳 Spodenki krótkie (shorts)",        top: 54, left: 50, width: 32, height: 19, scaleX: 1, scaleY: 1 },
  silverPants: { label: "👖 Spodnie srebrne (silverPants)",    top: 54, left: 50, width: 34, height: 33, scaleX: 1, scaleY: 1 },
  goldPants:   { label: "🦿 Nogawice / Spodnie złote (goldPants)", top: 54, left: 50, width: 34, height: 34, scaleX: 1, scaleY: 1 },
  goldShorts:  { label: "🩳 Spodenki piłkarskie (goldShorts)", top: 54, left: 50, width: 32, height: 19, scaleX: 1, scaleY: 1 }
};

function mergeAvatarCalibWithDefaults(raw) {
  const merged = {};
  Object.keys(DEFAULT_AVATAR_CALIBRATION).forEach(k => {
    const def = DEFAULT_AVATAR_CALIBRATION[k];
    const src = (raw && raw[k]) || {};
    merged[k] = {
      label: def.label,
      top: Number.isFinite(Number(src.top)) ? Number(src.top) : (Number.isFinite(Number(src.y)) ? Number(src.y) : def.top),
      left: Number.isFinite(Number(src.left)) ? Number(src.left) : (Number.isFinite(Number(src.x)) ? Number(src.x) : def.left),
      width: Number.isFinite(Number(src.width)) ? Number(src.width) : (Number.isFinite(Number(src.w)) ? Number(src.w) : def.width),
      height: Number.isFinite(Number(src.height)) ? Number(src.height) : (Number.isFinite(Number(src.h)) ? Number(src.h) : def.height),
      scaleX: Number.isFinite(Number(src.scaleX)) ? Number(src.scaleX) : (Number.isFinite(Number(src.scale)) ? Number(src.scale) : def.scaleX),
      scaleY: Number.isFinite(Number(src.scaleY)) ? Number(src.scaleY) : (Number.isFinite(Number(src.scale)) ? Number(src.scale) : def.scaleY)
    };
  });
  return merged;
}

function getAvatarCalibration() {
  const st = (typeof state !== "undefined" && state && state.stats) ? state.stats : {};
  const fromCloud = (st.tata && st.tata.equipped && st.tata.equipped.avatarCalib) ||
                    (st.igor && st.igor.equipped && st.igor.equipped.avatarCalib) ||
                    (st.hubert && st.hubert.equipped && st.hubert.equipped.avatarCalib);
  if (fromCloud) return mergeAvatarCalibWithDefaults(fromCloud);
  try {
    const saved = localStorage.getItem("akademia_avatar_calib_v1");
    if (saved) return mergeAvatarCalibWithDefaults(JSON.parse(saved));
  } catch (e) {}
  return mergeAvatarCalibWithDefaults(null);
}

function saveAvatarCalibration(cal) {
  const merged = mergeAvatarCalibWithDefaults(cal);
  if (typeof state !== "undefined" && state && state.stats) {
    ["igor", "hubert", "tata"].forEach(k => {
      if (state.stats[k]) {
        if (!state.stats[k].equipped || typeof state.stats[k].equipped !== "object") {
          state.stats[k].equipped = {};
        }
        state.stats[k].equipped.avatarCalib = merged;
      }
    });
  }
  try {
    localStorage.setItem("akademia_avatar_calib_v1", JSON.stringify(merged));
  } catch (e) {}
  if (typeof saveCloudData === "function") saveCloudData();
}

const WARDROBE_ITEMS = [
  // BRĄZOWE (PODSTAWOWE)
  { id: "grafiki/cap_red.png",              slot: "head",  tier: "bronze", name: "Czerwona Czapka",       calibType: "cap" },
  { id: "grafiki/cap_blue.png",             slot: "head",  tier: "bronze", name: "Niebieska Czapka",      calibType: "cap" },
  { id: "grafiki/cap_green.png",            slot: "head",  tier: "bronze", name: "Zielona Czapka",        calibType: "cap" },
  { id: "grafiki/shirt_blue.png",           slot: "torso", tier: "bronze", name: "Niebieska Koszulka",    calibType: "shirt" },
  { id: "grafiki/shirt_red.png",            slot: "torso", tier: "bronze", name: "Czerwona Koszulka",     calibType: "shirt" },
  { id: "grafiki/shirt_green.png",          slot: "torso", tier: "bronze", name: "Zielona Koszulka",      calibType: "shirt" },
  { id: "grafiki/shirt_yellow.png",         slot: "torso", tier: "bronze", name: "Żółta Koszulka",        calibType: "shirt" },
  { id: "grafiki/jeans_blue.png",           slot: "legs",  tier: "bronze", name: "Niebieskie Jeansy",     calibType: "jeans" },
  { id: "grafiki/shorts_blue.png",          slot: "legs",  tier: "bronze", name: "Niebieskie Spodenki",   calibType: "shorts" },
  { id: "grafiki/shorts_red.png",           slot: "legs",  tier: "bronze", name: "Czerwone Spodenki",     calibType: "shorts" },

  // SREBRNE (RZADKIE)
  { id: "grafiki/srebrna/cap_pirate.png",   slot: "head",  tier: "silver", name: "Czapka Pirata",         calibType: "cap" },
  { id: "grafiki/srebrna/cap_police.png",   slot: "head",  tier: "silver", name: "Czapka Policjanta",     calibType: "cap" },
  { id: "grafiki/srebrna/cap_wizard.png",   slot: "head",  tier: "silver", name: "Kapelusz Czarodzieja",  calibType: "cap" },
  { id: "grafiki/srebrna/shirt_pigeon.png", slot: "torso", tier: "silver", name: "Koszulka z Gołębiem",   calibType: "shirt" },
  { id: "grafiki/srebrna/shirt_T-Rex.png",  slot: "torso", tier: "silver", name: "Koszulka T-Rex",        calibType: "shirt" },
  { id: "grafiki/srebrna/shirt_space.png",  slot: "torso", tier: "silver", name: "Koszulka Kosmos",       calibType: "shirt" },
  { id: "grafiki/srebrna/shirt_hero.png",   slot: "torso", tier: "silver", name: "Koszulka Superbohatera",calibType: "shirt" },
  { id: "grafiki/srebrna/pants_cargo.png",  slot: "legs",  tier: "silver", name: "Spodnie Bojówki",       calibType: "silverPants" },
  { id: "grafiki/srebrna/pants_sport.png",  slot: "legs",  tier: "silver", name: "Spodnie Sportowe",      calibType: "silverPants" },

  // ZŁOTE (LEGENDARNE)
  { id: "grafiki/zlota/crown_gold.png",       slot: "head",  tier: "gold", name: "Złota Korona Króla",    calibType: "goldCap" },
  { id: "grafiki/zlota/helmet_astronaut.png", slot: "head",  tier: "gold", name: "Hełm Astronauty",       calibType: "helmet" },
  { id: "grafiki/zlota/helmet_knight.png",    slot: "head",  tier: "gold", name: "Hełm Rycerza",          calibType: "helmet" },
  { id: "grafiki/zlota/helmet_fire.png",      slot: "head",  tier: "gold", name: "Hełm Strażaka",         calibType: "openHelmet" },
  { id: "grafiki/zlota/armor_knight.png",     slot: "torso", tier: "gold", name: "Zbroja Rycerza",        calibType: "armor" },
  { id: "grafiki/zlota/suit_astronaut.png",   slot: "torso", tier: "gold", name: "Skafander Astronauty",  calibType: "armor" },
  { id: "grafiki/zlota/jacket_fire.png",      slot: "torso", tier: "gold", name: "Kurtka Strażaka",       calibType: "armor" },
  { id: "grafiki/zlota/shirt_football.png",   slot: "torso", tier: "gold", name: "Koszulka Piłkarza",     calibType: "shirt" },
  { id: "grafiki/zlota/pants_knight.png",     slot: "legs",  tier: "gold", name: "Nogawice Rycerza",      calibType: "goldPants" },
  { id: "grafiki/zlota/pants_astronaut.png",  slot: "legs",  tier: "gold", name: "Spodnie Astronauty",    calibType: "goldPants" },
  { id: "grafiki/zlota/shorts_football.png",  slot: "legs",  tier: "gold", name: "Spodenki Piłkarskie",   calibType: "goldShorts" }
];

const COMPANION_PETS = [
  { id: "p_owl",     en: "Owl",     pl: "Mądra Sówka",   icon: "🦉", tier: "bronze" },
  { id: "p_dog",     en: "Dog",     pl: "Wierny Piesek", icon: "🐶", tier: "bronze" },
  { id: "p_cat",     en: "Cat",     pl: "Kotek Mruczek", icon: "🐱", tier: "bronze" },
  { id: "p_rabbit",  en: "Rabbit",  pl: "Króliczek",     icon: "🐰", tier: "bronze" },
  { id: "p_fox",     en: "Fox",     pl: "Sprytny Lisek", icon: "🦊", tier: "silver" },
  { id: "p_bear",    en: "Bear",    pl: "Miś Polarny",   icon: "🐻‍❄️", tier: "silver" },
  { id: "p_penguin", en: "Penguin", pl: "Pingwinek",     icon: "🐧", tier: "silver" },
  { id: "p_lion",    en: "Lion",    pl: "Lew Król",      icon: "🦁", tier: "gold" },
  { id: "p_dino",    en: "T-Rex",   pl: "Dino T-Rex",    icon: "🦖", tier: "gold" },
  { id: "p_dragon",  en: "Dragon",  pl: "Mały Smok",     icon: "🐉", tier: "gold" },
  { id: "p_unicorn", en: "Unicorn", pl: "Jednorożec",    icon: "🦄", tier: "gold" },
  { id: "p_reindeer",en: "Reindeer",pl: "Renifer",       icon: "🦌", tier: "gold" }
];

const PET_FOOD_ITEMS = [
  { id: "apple",      en: "Apple",      pl: "Jabłko",    icon: "🍎", cost: 5,  xp: 2 },
  { id: "carrot",     en: "Carrot",     pl: "Marchewka", icon: "🥕", cost: 5,  xp: 2 },
  { id: "banana",     en: "Banana",     pl: "Banan",     icon: "🍌", cost: 8,  xp: 3 },
  { id: "strawberry", en: "Strawberry", pl: "Truskawka", icon: "🍓", cost: 10, xp: 4 },
  { id: "honey",      en: "Honey",      pl: "Miód",      icon: "🍯", cost: 15, xp: 6 }
];

const STICKERS_DATABASE = (() => {
  const cats = [
    { cat: "animals",  icons: ["🐶","🐱","🐭","🐹","🐰","🦊","🐻","🐼","🐨","🐯","🦁","🐮","🐷","🐸","🐵","🐔","🐧","🐦","🦉","🐺"] },
    { cat: "dinos",    icons: ["🦖","🦕","🐊","🐢","🦎","🐍","🐉","🦈","🐙","🦑","🦀","🦞","🐡","🐠","🐟","🐬","🐳","🐋","🦭","🦦"] },
    { cat: "vehicles", icons: ["🚗","🚕","🚙","🚌","🚎","🏎️","🚓","🚑","🚒","🚐","🚚","🚛","🚜","🚂","🚆","✈️","🚀","🛸","🚁","⛵"] },
    { cat: "food",     icons: ["🍎","🍐","🍊","🍋","🍌","🍉","🍇","🍓","🫐","🍒","🍑","🥭","🍍","🥥","🥝","🍅","🥕","🌽","🥞","🍪"] },
    { cat: "magic",    icons: ["⭐","🌟","✨","⚡","🔥","🌈","☀️","🌙","❄️","⛄","🎄","🎅","🎁","👑","💎","🏆","🎯","🎨","🎸","🎮"] }
  ];
  const list = [];
  let idx = 1;
  cats.forEach(group => {
    group.icons.forEach(ic => {
      list.push({
        id: `st_${idx}`,
        cat: group.cat,
        icon: ic,
        name: `Naklejka #${idx}`
      });
      idx++;
    });
  });
  return list;
})();

const ACHIEVEMENTS_DATABASE = [
  { id: "ach_stars_10",   cat: "stars",      icon: "⭐", name: "Pierwsze 10 Gwiazdek",       desc: "Zdobądź 10 złotych gwiazdek",        tier: 1, chestType: "bronze", check: p => (p.stars || 0) >= 10 },
  { id: "ach_stars_50",   cat: "stars",      icon: "🌟", name: "Kolekcjoner 50 Gwiazdek",    desc: "Zdobądź 50 złotych gwiazdek",        tier: 2, chestType: "silver", check: p => (p.stars || 0) >= 50 },
  { id: "ach_stars_150",  cat: "stars",      icon: "💫", name: "Mistrz 150 Gwiazdek",        desc: "Zdobądź 150 złotych gwiazdek",       tier: 3, chestType: "silver", check: p => (p.stars || 0) >= 150 },
  { id: "ach_stars_300",  cat: "stars",      icon: "👑", name: "Legenda 300 Gwiazdek",       desc: "Zdobądź 300 złotych gwiazdek",       tier: 4, chestType: "gold",   check: p => (p.stars || 0) >= 300 },
  { id: "ach_cups_1",     cat: "lessons",    icon: "🏆", name: "Pierwszy Puchar",            desc: "Ukończ pierwszą lekcję lub walkę",   tier: 1, chestType: "bronze", check: p => (p.cups || 0) >= 1 },
  { id: "ach_cups_5",     cat: "lessons",    icon: "🥇", name: "Pięć Pucharów",              desc: "Zdobądź 5 pucharów",                 tier: 2, chestType: "silver", check: p => (p.cups || 0) >= 5 },
  { id: "ach_cups_15",    cat: "lessons",    icon: "🏅", name: "Piętnaście Pucharów",        desc: "Zdobądź 15 pucharów",                tier: 3, chestType: "silver", check: p => (p.cups || 0) >= 15 },
  { id: "ach_cups_30",    cat: "lessons",    icon: "🎖️", name: "Wielki Mistrz 30 Pucharów",  desc: "Zdobądź 30 pucharów",                tier: 4, chestType: "gold",   check: p => (p.cups || 0) >= 30 },
  { id: "ach_perfect_1",  cat: "lessons",    icon: "🎯", name: "Bezbłędna Runda",            desc: "Ukończ lekcję bez ani jednego błędu",tier: 2, chestType: "silver", check: p => (p.perfectRounds || 0) >= 1 },
  { id: "ach_perfect_5",  cat: "lessons",    icon: "💎", name: "5 Bezbłędnych Rund",         desc: "Ukończ 5 lekcji bez błędu",          tier: 4, chestType: "gold",   check: p => (p.perfectRounds || 0) >= 5 },
  { id: "ach_mic_5",      cat: "lessons",    icon: "🎤", name: "Młody Mówca",                desc: "Zalicz 5 zadań głosowych mikrofonem",tier: 1, chestType: "bronze", check: p => (p.micCount || 0) >= 5 },
  { id: "ach_mic_20",     cat: "lessons",    icon: "🎙️", name: "Mistrz Wymowy",              desc: "Zalicz 20 zadań głosowych mikrofonem",tier: 3, chestType: "silver", check: p => (p.micCount || 0) >= 20 },
  { id: "ach_streak_3",   cat: "lessons",    icon: "🔥", name: "3 Dni Nauki z Rzędu",        desc: "Graj przez 3 kolejne dni",            tier: 2, chestType: "silver", check: p => (p.streakDays || 0) >= 3 },
  { id: "ach_streak_7",   cat: "lessons",    icon: "🚀", name: "Tydzień Nauki z Rzędu",      desc: "Graj przez 7 kolejnych dni",          tier: 4, chestType: "gold",   check: p => (p.streakDays || 0) >= 7 },
  { id: "ach_dragon_1",   cat: "battles",    icon: "🐉", name: "Pogromca Smoka",             desc: "Pokonaj Smoka (Solo lub we Dwóch)",  tier: 2, chestType: "silver", check: p => ((p.soloDragonsDefeated || 0) + (p.coopDragonsDefeated || 0)) >= 1 },
  { id: "ach_robot_1",    cat: "battles",    icon: "🤖", name: "Pogromca Potężnego Robota",  desc: "Pokonaj Potężnego Robota (20 HP)",   tier: 4, chestType: "gold",   check: p => (p.robotsDefeated || 0) >= 1 },
  { id: "ach_snowman_1",  cat: "battles",    icon: "⛄", name: "Zimowy Budowniczy",          desc: "Ulep Bałwanka po angielsku",         tier: 1, chestType: "bronze", check: p => (p.snowmenBuilt || 0) >= 1 },
  { id: "ach_items_3",    cat: "collection", icon: "👕", name: "Mała Garderoba",             desc: "Zdobądź 3 elementy ubrania",         tier: 1, chestType: "bronze", check: p => (p.unlockedItems || []).length >= 3 },
  { id: "ach_items_10",   cat: "collection", icon: "👑", name: "Królewska Garderoba",         desc: "Zdobądź 10 elementów ubrania",       tier: 4, chestType: "gold",   check: p => (p.unlockedItems || []).length >= 10 },
  { id: "ach_pets_2",     cat: "collection", icon: "🐾", name: "Przyjaciel Zwierząt",         desc: "Odblokuj 2 zwierzaki towarzysze",    tier: 2, chestType: "silver", check: p => (p.memoryAnimals || []).length >= 2 }
];

// ------------------------------------------------------------------------
// RENDEROWANIE AWATARA BOHATERA (UBRANIA + ZWIERZAK + NAKLEJKA OBOK AWATARA)
// ------------------------------------------------------------------------
function renderBoyAvatarSvg(profKey, size = 90) {
  const key = (profKey === "hubert" || profKey === "tata") ? profKey : "igor";
  const p = (typeof ensurePlayerStructure === "function" && state && state.stats)
    ? ensurePlayerStructure(state.stats[key])
    : { avatar: { head: "", torso: "", legs: "", pet: "", sticker: "" } };
  const av = p.avatar || {};
  const cal = getAvatarCalibration();

  const renderLayer = (rawPath, defaultCalibType, zIndex) => {
    if (!rawPath) return "";
    const resolved = typeof resolveOutfitPath === "function" ? resolveOutfitPath(rawPath) : rawPath;
    const fallback = typeof getFallbackOutfitPath === "function" ? getFallbackOutfitPath(resolved) : resolved;
    const meta = WARDROBE_ITEMS.find(it => it.id === resolved || it.id === fallback);
    const cType = (meta && meta.calibType) || defaultCalibType;
    const cfg = cal[cType] || DEFAULT_AVATAR_CALIBRATION[cType] || DEFAULT_AVATAR_CALIBRATION.shirt;
    const safeFb = String(fallback || "").replace(/'/g, "\\'");

    return `
      <img src="${resolved}"
           onerror="if(this.dataset.triedFb!=='1'){this.dataset.triedFb='1';this.src='${safeFb}';}else{this.style.display='none';}"
           class="absolute pointer-events-none object-contain"
           style="top:${cfg.top}%; left:${cfg.left || 50}%; width:${cfg.width}%; height:${cfg.height}%; transform:translateX(-50%) scale(${cfg.scaleX || 1}, ${cfg.scaleY || 1}); z-index:${zIndex};"
           alt="" />
    `;
  };

  const petObj = av.pet ? COMPANION_PETS.find(x => x.id === av.pet) : null;
  const stickerObj = av.sticker ? STICKERS_DATABASE.find(x => x.id === av.sticker) : null;
  const badgeFontPx = Math.max(12, Math.round(size * 0.28));

  const ringBorder = key === "igor"
    ? "border-amber-400 bg-gradient-to-b from-amber-50 to-sky-100"
    : (key === "hubert"
      ? "border-sky-400 bg-gradient-to-b from-sky-50 to-indigo-100"
      : "border-emerald-400 bg-gradient-to-b from-emerald-50 to-teal-100");

  const petBadgeHtml = petObj
    ? `<span class="absolute -bottom-1 -right-1 drop-shadow-md select-none pointer-events-none leading-none" style="font-size:${badgeFontPx}px; z-index:40;" title="${petObj.pl}">${petObj.icon}</span>`
    : "";

  const stickerBadgeHtml = stickerObj
    ? `<span class="absolute bottom-0.5 -left-1.5 drop-shadow-md select-none pointer-events-none leading-none bg-white/85 rounded-full px-0.5 border border-pink-300" style="font-size:${Math.max(11, Math.round(size * 0.25))}px; z-index:40;" title="${stickerObj.name}">${stickerObj.icon}</span>`
    : "";

  return `
    <div class="relative inline-flex items-center justify-center rounded-2xl border-2 ${ringBorder} shadow-sm overflow-visible shrink-0 select-none"
         style="width:${size}px; height:${size}px;">
      <img src="grafiki/boy_base.png"
           onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
           class="w-full h-full object-contain pointer-events-none rounded-2xl"
           style="z-index:10;"
           alt="${key}" />
      <div style="display:none; font-size:${Math.round(size * 0.55)}px;" class="w-full h-full items-center justify-center">${key === "tata" ? "👨‍💻" : (key === "hubert" ? "🧑" : "👦")}</div>
      ${renderLayer(av.legs, "jeans", 15)}
      ${renderLayer(av.torso, "shirt", 20)}
      ${renderLayer(av.head, "cap", 25)}
      ${stickerBadgeHtml}
      ${petBadgeHtml}
    </div>
  `;
}

// ------------------------------------------------------------------------
// SYSTEM OSIĄGNIĘĆ I OTWIERANIA SKRZYŃ (BRĄZOWA / SREBRNA / ZŁOTA)
// ------------------------------------------------------------------------
function checkAndUnlockAchievements(profKey) {
  if (!PROFILE_META[profKey] || !state || !state.stats) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!Array.isArray(p.badges)) p.badges = [];

  ACHIEVEMENTS_DATABASE.forEach(ach => {
    if (!p.badges.includes(ach.id) && typeof ach.check === "function" && ach.check(p, profKey)) {
      p.badges.push(ach.id);
      if (profKey !== "tata") {
        state.rewardQueue.push({
          profKey,
          achievement: { name: ach.name, tier: ach.tier },
          chestType: ach.chestType || "bronze"
        });
      }
    }
  });

  state.stats[profKey] = p;
}

function processNextRewardInQueue() {
  if (!Array.isArray(state.rewardQueue) || state.rewardQueue.length === 0) return;
  const modal = document.getElementById("rewardPopupModal");
  if (modal && !modal.classList.contains("hidden")) return;

  const next = state.rewardQueue.shift();
  if (!next) return;
  const profKey = next.profKey || getActiveProfileKey();
  const title = (next.achievement && next.achievement.name) || "Nagroda!";
  const chestType = next.chestType || "bronze";
  renderChestOpeningInsidePopup(profKey, chestType, title);
}

function grantRandomChestLoot(profKey, chestType) {
  const p = ensurePlayerStructure(state.stats[profKey]);
  const tier = chestType === "gold" ? "gold" : (chestType === "silver" ? "silver" : "bronze");
  const lootLines = [];

  const allowedTiers = tier === "gold" ? ["gold", "silver"] : (tier === "silver" ? ["silver", "bronze"] : ["bronze"]);
  const unownedItems = WARDROBE_ITEMS.filter(it => allowedTiers.includes(it.tier) && !p.unlockedItems.includes(it.id));
  const fallbackUnowned = WARDROBE_ITEMS.filter(it => !p.unlockedItems.includes(it.id));
  const itemPool = unownedItems.length > 0 ? unownedItems : fallbackUnowned;

  if (itemPool.length > 0) {
    const pickedItem = itemPool[Math.floor(Math.random() * itemPool.length)];
    p.unlockedItems.push(pickedItem.id);
    p.wardrobeUpdatedAt = Date.now();
    lootLines.push(`👕 Nowe ubranie: <strong>${pickedItem.name}</strong>!`);
  } else {
    const bonus = tier === "gold" ? 40 : (tier === "silver" ? 25 : 15);
    p.stars = (p.stars || 0) + bonus;
    lootLines.push(`⭐ Bonusowe gwiazdki (cała garderoba zebrana!): <strong>+${bonus} ⭐</strong>!`);
  }

  if (tier === "gold" || tier === "silver") {
    const unownedPets = COMPANION_PETS.filter(pet => !p.memoryAnimals.includes(pet.id));
    if (unownedPets.length > 0) {
      const pickedPet = unownedPets[Math.floor(Math.random() * unownedPets.length)];
      p.memoryAnimals.push(pickedPet.id);
      p.wardrobeUpdatedAt = Date.now();
      lootLines.push(`${pickedPet.icon} Nowy zwierzak towarzysz: <strong>${pickedPet.pl}</strong>!`);
    }
  }

  const stickersCount = tier === "gold" ? 2 : 1;
  if (!Array.isArray(state.stats.stickers)) state.stats.stickers = [];
  const unownedStickers = STICKERS_DATABASE.filter(s => !state.stats.stickers.includes(s.id));
  for (let i = 0; i < stickersCount && unownedStickers.length > 0; i++) {
    const idx = Math.floor(Math.random() * unownedStickers.length);
    const st = unownedStickers.splice(idx, 1)[0];
    state.stats.stickers.push(st.id);
    lootLines.push(`${st.icon} Nowa naklejka do Klasera: <strong>${st.name}</strong>!`);
  }

  const starGift = tier === "gold" ? 25 : (tier === "silver" ? 15 : 10);
  p.stars = (p.stars || 0) + starGift;
  lootLines.push(`⭐ Dodatkowe gwiazdki: <strong>+${starGift} ⭐</strong>!`);

  state.stats[profKey] = p;
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  return lootLines;
}

function renderChestOpeningInsidePopup(profKey, chestType, titleText = "Nagroda!") {
  const modal = document.getElementById("rewardPopupModal");
  const box = document.getElementById("rewardPopupContent");
  if (!modal || !box) return;

  const playerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
  const chestMeta = chestType === "gold"
    ? { icon: "👑🎁", label: "ZŁOTA SKRZYNIA", border: "border-amber-400", bg: "from-amber-100 to-yellow-200" }
    : (chestType === "silver"
      ? { icon: "🥈🎁", label: "SREBRNA SKRZYNIA", border: "border-slate-400", bg: "from-slate-100 to-sky-100" }
      : { icon: "📦🎁", label: "BRĄZOWA SKRZYNIA", border: "border-amber-700", bg: "from-orange-50 to-amber-100" });

  const lootLines = grantRandomChestLoot(profKey, chestType);
  playEffect("fanfare");

  box.className = `bg-gradient-to-b ${chestMeta.bg} rounded-3xl max-w-md w-full p-6 border-4 ${chestMeta.border} shadow-2xl text-center`;
  box.innerHTML = `
    <div class="inline-block px-3 py-1 rounded-full bg-white/90 text-slate-900 font-extrabold text-xs mb-2 border border-slate-300">
      🎁 Dla: ${playerName} • ${chestMeta.label}
    </div>
    <div class="text-6xl my-2 float-anim">${chestMeta.icon}</div>
    <h3 class="text-xl md:text-2xl font-extrabold text-slate-950 mb-1">${titleText}</h3>
    <div class="my-4 p-3.5 rounded-2xl bg-white/95 border-2 border-amber-300 text-left space-y-2 text-xs md:text-sm text-slate-800 shadow-inner">
      ${lootLines.map(line => `<div class="flex items-center gap-2"><span>✨</span><span>${line}</span></div>`).join("")}
    </div>
    <button onclick="closeRewardPopupModal()" class="kid-card w-full py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-base shadow-lg">
      Super! Odbieram nagrody ▶
    </button>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeRewardPopupModal() {
  const modal = document.getElementById("rewardPopupModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  if (Array.isArray(state.rewardQueue) && state.rewardQueue.length > 0) {
    setTimeout(processNextRewardInQueue, 250);
  }
}
/* ============================================================================
   PLIK: js/05-rewards-wardrobe.js (CZĘŚĆ 2/2)
   SKLEPIK ZE SKRZYNIAMI, GARDEROBA (ULUBIONY STRÓJ, NAKLEJKA, SPIŻARNIA ZWIERZAKA),
   KLASER NAKLEJEK ORAZ ODZNAKI OSIĄGNIĘĆ
   ============================================================================ */

const CHEST_SHOP_TIERS = [
  {
    tier: "bronze",
    name: "Brązowa Skrzynia",
    icon: "📦",
    cost: 50,
    border: "border-amber-700",
    bg: "from-orange-50 to-amber-100",
    desc: "Podstawowe czapki, koszulki i spodenki + naklejka do Klasera i +10 ⭐!"
  },
  {
    tier: "silver",
    name: "Srebrna Skrzynia",
    icon: "🥈",
    cost: 120,
    border: "border-slate-400",
    bg: "from-slate-50 to-sky-100",
    desc: "Rzadkie stroje (Pirat, Policjant, Czarodziej, T-Rex), szansa na zwierzaka + naklejka i +15 ⭐!"
  },
  {
    tier: "gold",
    name: "Złota Skrzynia",
    icon: "👑",
    cost: 250,
    border: "border-amber-400",
    bg: "from-amber-100 to-yellow-200",
    desc: "Legendarne zbroje (Rycerz, Astronauta, Strażak, Piłkarz), zwierzak + 2 naklejki i +25 ⭐!"
  }
];

function openChestShopModal() {
  if (!state.profile || state.profile === "duel") return;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;

  const modal = document.getElementById("chestShopModal");
  const nameEl = document.getElementById("chestShopPlayerName");
  const box = document.getElementById("chestShopContentBox");
  if (!modal || !box) return;

  const playerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
  if (nameEl) nameEl.textContent = `${playerName} (⭐ ${p.stars || 0})`;

  box.innerHTML = `
    <div class="p-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-xs md:text-sm font-bold text-amber-950 text-center">
      Masz teraz <strong>${p.stars || 0} ⭐</strong>. Wymień złote gwiazdki na skrzynię ze skarbami!
    </div>
    <div class="space-y-3">
      ${CHEST_SHOP_TIERS.map(ch => {
        const canAfford = (p.stars || 0) >= ch.cost;
        return `
          <div class="p-4 rounded-3xl border-3 ${ch.border} bg-gradient-to-r ${ch.bg} flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
            <div class="flex items-center gap-3 text-left">
              <div class="text-5xl shrink-0">${ch.icon}</div>
              <div>
                <h3 class="font-extrabold text-slate-950 text-base md:text-lg">${ch.name}</h3>
                <p class="text-xs font-bold text-slate-700 mt-0.5">${ch.desc}</p>
              </div>
            </div>
            <button onclick="buyChestFromShop('${ch.tier}')" ${canAfford ? "" : "disabled"}
              class="shrink-0 px-4 py-2.5 rounded-2xl font-extrabold text-xs md:text-sm shadow ${
                canAfford
                  ? "kid-card bg-emerald-600 hover:bg-emerald-700 text-white"
                  : "bg-slate-200 text-slate-500 cursor-not-allowed"
              }">
              ${canAfford ? `🛒 Kup za ${ch.cost} ⭐` : `🔒 Brakuje ${ch.cost - (p.stars || 0)} ⭐`}
            </button>
          </div>
        `;
      }).join("")}
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeChestShopModal() {
  const modal = document.getElementById("chestShopModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

function buyChestFromShop(tier) {
  const profKey = getActiveProfileKey();
  const cfg = CHEST_SHOP_TIERS.find(c => c.tier === tier);
  if (!cfg) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  if ((p.stars || 0) < cfg.cost) return;

  p.stars -= cfg.cost;
  state.stats[profKey] = p;
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  closeChestShopModal();
  renderChestOpeningInsidePopup(profKey, cfg.tier, `🛒 Zakupiono: ${cfg.name}!`);
}

// ------------------------------------------------------------------------
// GARDEROBA BOHATERA, ULUBIONY STRÓJ, NAKLEJKA OBOK AWATARA I SPIŻARNIA
// ------------------------------------------------------------------------
function openAvatarModal() {
  if (!state.profile || state.profile === "duel") return;
  const modal = document.getElementById("avatarModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  renderAvatarWardrobeContent();
}

function closeAvatarModal() {
  const modal = document.getElementById("avatarModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  if (!state.currentLessonId && state.profile && typeof showLessonMenu === "function") {
    showLessonMenu();
  }
}

function renderAvatarWardrobeContent() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;

  const nameEl = document.getElementById("avatarModalPlayerName");
  const previewBox = document.getElementById("avatarPreviewBox");
  const itemsBox = document.getElementById("avatarItemsContainer");
  if (!previewBox || !itemsBox) return;

  const playerName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";
  if (nameEl) nameEl.textContent = playerName;

  const fav = p.favoriteOutfit || { head: "", torso: "", legs: "", pet: "", sticker: "" };
  const hasFav = Boolean(fav.head || fav.torso || fav.legs || fav.pet || fav.sticker);

  const calibToggleHtml = profKey === "tata"
    ? `<button onclick="window._calibOpen = !window._calibOpen; renderAvatarWardrobeContent();" class="mt-2 w-full py-1.5 px-3 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-950 font-bold text-xs border border-indigo-300">
         🔧 Kalibracja pozycji ubrań (Tata)
       </button>`
    : "";

  previewBox.innerHTML = `
    <div class="my-1">${renderBoyAvatarSvg(profKey, 155)}</div>
    <div class="mt-2 text-xs font-extrabold text-indigo-950">⭐ ${p.stars || 0} &nbsp;|&nbsp; 🏆 ${p.cups || 0}</div>
    <div class="mt-2.5 w-full grid grid-cols-2 gap-1.5">
      <button onclick="saveCurrentOutfitAsFavorite()" class="kid-card py-2 px-2 rounded-xl bg-pink-500 hover:bg-pink-600 text-white font-extrabold text-[11px] shadow">
        💖 Zapisz ulubiony
      </button>
      <button onclick="equipFavoriteOutfit()" ${hasFav ? "" : "disabled"} class="py-2 px-2 rounded-xl font-extrabold text-[11px] shadow ${hasFav ? 'kid-card bg-emerald-600 hover:bg-emerald-700 text-white' : 'bg-slate-200 text-slate-400 cursor-not-allowed'}">
        ✨ Załóż ulubiony
      </button>
    </div>
    <button onclick="clearAllAvatarSlots()" class="mt-1.5 w-full py-1.5 px-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-[11px] border border-slate-300">
      🔄 Zdejmij wszystko
    </button>
    ${calibToggleHtml}
  `;

  const selectedTier = state.selectedWardrobeTier || "all";
  const tierFilters = [
    { id: "all",    label: "Wszystkie" },
    { id: "bronze", label: "📦 Brązowe" },
    { id: "silver", label: "🥈 Srebrne" },
    { id: "gold",   label: "👑 Złote" }
  ];

  const renderSlotSection = (slotKey, title) => {
    const list = WARDROBE_ITEMS.filter(it => it.slot === slotKey && (selectedTier === "all" || it.tier === selectedTier));
    return `
      <div class="p-3 rounded-2xl bg-slate-50 border-2 border-slate-200">
        <div class="font-extrabold text-slate-900 text-xs md:text-sm mb-2">${title}</div>
        <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
          ${list.map(it => {
            const owned = profKey === "tata" || p.unlockedItems.includes(it.id);
            const equipped = p.avatar[slotKey] === it.id;
            const fb = typeof getFallbackOutfitPath === "function" ? getFallbackOutfitPath(it.id) : it.id;
            const tierBadge = it.tier === "gold" ? "👑" : (it.tier === "silver" ? "🥈" : "📦");
            return `
              <button onclick="${owned ? `toggleEquipWardrobeItem('${slotKey}','${it.id}')` : ""}" ${owned ? "" : "disabled"}
                class="p-2 rounded-2xl border-2 text-center flex flex-col items-center justify-between transition-all ${
                  equipped
                    ? "border-emerald-500 bg-emerald-100 ring-2 ring-emerald-400"
                    : (owned ? "kid-card border-slate-300 bg-white hover:border-indigo-400" : "border-slate-200 bg-slate-100 opacity-50 cursor-not-allowed")
                }">
                <div class="w-12 h-12 flex items-center justify-center relative">
                  <img src="${it.id}" onerror="if(this.dataset.fb!=='1'){this.dataset.fb='1';this.src='${fb}';}" class="max-w-full max-h-full object-contain" alt="" />
                  <span class="absolute -top-1 -right-1 text-xs">${owned ? tierBadge : "🔒"}</span>
                </div>
                <span class="text-[10px] font-extrabold text-slate-800 mt-1 leading-tight">${it.name}</span>
                <span class="text-[9px] font-bold mt-0.5 ${equipped ? 'text-emerald-700' : (owned ? 'text-indigo-600' : 'text-slate-400')}">
                  ${equipped ? "✓ Założone" : (owned ? "Załóż" : "W skrzyni")}
                </span>
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;
  };

  const ownedStickers = STICKERS_DATABASE.filter(s => (state.stats.stickers || []).includes(s.id));
  const stickerSelectorHtml = `
    <div class="p-3 rounded-2xl bg-pink-50/70 border-2 border-pink-200">
      <div class="flex items-center justify-between mb-2">
        <span class="font-extrabold text-pink-950 text-xs md:text-sm">✨ Odznaka / Naklejka obok awatara (${ownedStickers.length}/100)</span>
        ${p.avatar.sticker ? `<button onclick="selectAvatarSticker('')" class="px-2 py-0.5 rounded-lg bg-white border border-pink-300 text-[10px] font-bold text-pink-800">Zdejmij naklejkę</button>` : ""}
      </div>
      ${ownedStickers.length === 0
        ? `<p class="text-xs font-bold text-slate-500">Zdobywaj naklejki w skrzyniach, aby przypiąć ulubioną obok swojego bohatera!</p>`
        : `<div class="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto p-1">
             ${ownedStickers.map(st => {
               const active = p.avatar.sticker === st.id;
               return `<button onclick="selectAvatarSticker('${st.id}')" class="w-10 h-10 rounded-xl border-2 text-2xl flex items-center justify-center ${active ? 'border-pink-600 bg-pink-200 ring-2 ring-pink-400' : 'border-pink-200 bg-white hover:bg-pink-100'}" title="${st.name}">${st.icon}</button>`;
             }).join("")}
           </div>`}
    </div>
  `;

  const activePetId = p.avatar.pet;
  const activePetObj = activePetId ? COMPANION_PETS.find(x => x.id === activePetId) : null;
  const activePetXp = activePetId ? ((p.petXp && p.petXp[activePetId]) || 0) : 0;

  const petsSectionHtml = `
    <div class="p-3 rounded-2xl bg-amber-50/70 border-2 border-amber-200 space-y-2.5">
      <div class="font-extrabold text-amber-950 text-xs md:text-sm">🐾 Zwierzaki Towarzysze</div>
      <div class="grid grid-cols-3 sm:grid-cols-6 gap-2">
        ${COMPANION_PETS.map(pet => {
          const owned = profKey === "tata" || p.memoryAnimals.includes(pet.id);
          const equipped = p.avatar.pet === pet.id;
          const xp = (p.petXp && p.petXp[pet.id]) || 0;
          return `
            <button onclick="${owned ? `toggleEquipPet('${pet.id}')` : ""}" ${owned ? "" : "disabled"}
              class="p-2 rounded-2xl border-2 text-center flex flex-col items-center ${
                equipped
                  ? "border-emerald-500 bg-emerald-100 ring-2 ring-emerald-400"
                  : (owned ? "kid-card border-amber-300 bg-white hover:border-amber-500" : "border-slate-200 bg-slate-100 opacity-50 cursor-not-allowed")
              }">
              <span class="text-3xl">${owned ? pet.icon : "🔒"}</span>
              <span class="text-[10px] font-extrabold text-slate-900 mt-0.5">${pet.pl}</span>
              ${owned ? `<span class="text-[9px] font-bold text-amber-800">❤️ ${xp} XP</span>` : `<span class="text-[9px] text-slate-400">W skrzyni</span>`}
            </button>
          `;
        }).join("")}
      </div>

      ${activePetObj ? `
        <div class="p-2.5 rounded-2xl bg-white border-2 border-emerald-300">
          <div class="text-xs font-extrabold text-emerald-950 mb-1.5">
            🍎 Spiżarnia: Nakarm ${activePetObj.icon} ${activePetObj.pl} (Poziom przyjaźni: ${activePetXp} XP):
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${PET_FOOD_ITEMS.map(f => {
              const canBuy = (p.stars || 0) >= f.cost;
              return `
                <button onclick="feedCompanionPet('${f.id}')" ${canBuy ? "" : "disabled"}
                  class="px-2.5 py-1.5 rounded-xl border text-xs font-extrabold flex items-center gap-1 ${
                    canBuy ? "kid-card bg-emerald-50 hover:bg-emerald-100 border-emerald-400 text-emerald-950" : "bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed"
                  }">
                  <span>${f.icon}</span> <span>${f.pl}</span> <span class="text-[10px]">(${f.cost} ⭐ ➔ +${f.xp} XP)</span>
                </button>
              `;
            }).join("")}
          </div>
        </div>
      ` : `<div class="text-[11px] font-bold text-amber-800">Wybierz zwierzaka powyżej, aby go nakarmić w Spiżarni!</div>`}
    </div>
  `;

  let calibPanelHtml = "";
  if (profKey === "tata" && window._calibOpen) {
    const cal = getAvatarCalibration();
    const actType = window._calibActiveType || "shirt";
    const c = cal[actType] || cal.shirt;
    calibPanelHtml = `
      <div class="p-3 rounded-2xl bg-indigo-50 border-2 border-indigo-400 text-xs space-y-2">
        <div class="font-extrabold text-indigo-950">🔧 Kalibracja warstwy ubrania (Tylko Tata):</div>
        <select onchange="window._calibActiveType=this.value; renderAvatarWardrobeContent();" class="w-full p-1.5 rounded-xl border border-indigo-300 font-bold bg-white">
          ${Object.keys(cal).map(k => `<option value="${k}" ${k === actType ? "selected" : ""}>${cal[k].label}</option>`).join("")}
        </select>
        <div>⬆️⬇️ Góra/Dół (top): <strong>${c.top}%</strong> <input type="range" min="-20" max="85" step="1" value="${c.top}" oninput="updateAvatarCalibProp('${actType}','top',this.value)" class="w-full" /></div>
        <div>⬅️➡️ Lewo/Prawo (left): <strong>${c.left}%</strong> <input type="range" min="25" max="75" step="1" value="${c.left}" oninput="updateAvatarCalibProp('${actType}','left',this.value)" class="w-full" /></div>
        <div>↔️ Szerokość (width): <strong>${c.width}%</strong> <input type="range" min="15" max="110" step="1" value="${c.width}" oninput="updateAvatarCalibProp('${actType}','width',this.value)" class="w-full" /></div>
        <div>↕️ Wysokość (height): <strong>${c.height}%</strong> <input type="range" min="10" max="110" step="1" value="${c.height}" oninput="updateAvatarCalibProp('${actType}','height',this.value)" class="w-full" /></div>
        <div class="flex flex-wrap gap-2 pt-1">
          <button onclick="resetSingleAvatarCalib('${actType}')" class="px-3 py-1 rounded-lg bg-amber-100 text-amber-900 font-bold text-[11px] border border-amber-300">Resetuj tę warstwę</button>
          <button onclick="resetAllAvatarCalib()" class="px-3 py-1 rounded-lg bg-rose-100 text-rose-800 font-bold text-[11px] border border-rose-300">Przywróć wszystkie domyślne</button>
        </div>
      </div>
    `;
  }

  itemsBox.innerHTML = `
    <div class="flex flex-wrap gap-1.5">
      ${tierFilters.map(tf => `
        <button onclick="state.selectedWardrobeTier='${tf.id}'; renderAvatarWardrobeContent();"
          class="px-3 py-1 rounded-xl text-xs font-extrabold border-2 ${selectedTier === tf.id ? 'bg-indigo-600 text-white border-indigo-800' : 'bg-white text-slate-700 border-slate-300'}">
          ${tf.label}
        </button>
      `).join("")}
    </div>
    ${calibPanelHtml}
    ${renderSlotSection("head", "👑 Nakrycia głowy")}
    ${renderSlotSection("torso", "👕 Koszulki i Zbroje")}
    ${renderSlotSection("legs", "👖 Spodnie i Spodenki")}
    ${stickerSelectorHtml}
    ${petsSectionHtml}
  `;
}

function updateAvatarCalibProp(typeKey, prop, val) {
  if (getActiveProfileKey() !== "tata") return;
  const cal = getAvatarCalibration();
  if (!cal[typeKey]) return;
  cal[typeKey][prop] = parseFloat(val);
  saveAvatarCalibration(cal);
  renderAvatarWardrobeContent();
}

function resetSingleAvatarCalib(typeKey) {
  if (getActiveProfileKey() !== "tata") return;
  const cal = getAvatarCalibration();
  if (!DEFAULT_AVATAR_CALIBRATION[typeKey]) return;
  cal[typeKey] = { ...DEFAULT_AVATAR_CALIBRATION[typeKey] };
  saveAvatarCalibration(cal);
  renderAvatarWardrobeContent();
}

function resetAllAvatarCalib() {
  if (getActiveProfileKey() !== "tata") return;
  localStorage.removeItem("akademia_avatar_calib_v1");
  saveAvatarCalibration(DEFAULT_AVATAR_CALIBRATION);
  renderAvatarWardrobeContent();
}

function toggleEquipWardrobeItem(slotKey, itemId) {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.avatar[slotKey] = (p.avatar[slotKey] === itemId) ? "" : itemId;
  state.stats[profKey] = p;
  playEffect("beep");
  saveCloudData();
  renderAvatarWardrobeContent();
}

function toggleEquipPet(petId) {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.avatar.pet = (p.avatar.pet === petId) ? "" : petId;
  state.stats[profKey] = p;
  playEffect("beep");
  saveCloudData();
  renderAvatarWardrobeContent();
}

function selectAvatarSticker(stickerId) {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.avatar.sticker = (p.avatar.sticker === stickerId) ? "" : stickerId;
  state.stats[profKey] = p;
  playEffect("beep");
  saveCloudData();
  renderAvatarWardrobeContent();
}

function saveCurrentOutfitAsFavorite() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.favoriteOutfit = { ...p.avatar };
  state.stats[profKey] = p;
  playEffect("success");
  saveCloudData();
  renderAvatarWardrobeContent();
  speakSequence([{ lang: "pl", text: "Zapisano Twój ulubiony zestaw ubrań!" }]);
}

function equipFavoriteOutfit() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!p.favoriteOutfit) return;
  p.avatar = { ...p.favoriteOutfit };
  state.stats[profKey] = p;
  playEffect("success");
  saveCloudData();
  renderAvatarWardrobeContent();
  speakSequence([{ lang: "pl", text: "Założono Twój ulubiony strój!" }]);
}

function clearAllAvatarSlots() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };
  state.stats[profKey] = p;
  playEffect("beep");
  saveCloudData();
  renderAvatarWardrobeContent();
}

function feedCompanionPet(foodId) {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const petId = p.avatar && p.avatar.pet;
  const food = PET_FOOD_ITEMS.find(f => f.id === foodId);
  const pet = COMPANION_PETS.find(x => x.id === petId);
  if (!petId || !food || !pet || (p.stars || 0) < food.cost) return;

  p.stars -= food.cost;
  if (!p.petXp) p.petXp = {};
  p.petXp[petId] = (p.petXp[petId] || 0) + food.xp;
  state.stats[profKey] = p;

  if (typeof advanceDailyQuestProgress === "function") {
    advanceDailyQuestProgress(profKey, "feed_pet", 1);
  }
  playEffect("success");
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  renderAvatarWardrobeContent();
  speakSequence([
    { lang: "en", text: `Yummy ${food.en.toLowerCase()}! Thank you!` },
    { lang: "pl", text: `${pet.pl} zjadł ${food.pl.toLowerCase()} i bardzo się cieszy!` }
  ]);
}

// ------------------------------------------------------------------------
// KLASER NAKLEJEK (100 SZTUK)
// ------------------------------------------------------------------------
function openStickersModal() {
  const modal = document.getElementById("stickersModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  renderStickersModalContent();
}

function closeStickersModal() {
  const modal = document.getElementById("stickersModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

function renderStickersModalContent() {
  const tabsBox = document.getElementById("stickerCategoryTabs");
  const grid = document.getElementById("stickersGrid");
  const totalEl = document.getElementById("stickerModalTotal");
  if (!tabsBox || !grid) return;

  const ownedSet = new Set(Array.isArray(state.stats.stickers) ? state.stats.stickers : []);
  if (totalEl) totalEl.textContent = ownedSet.size;

  const cats = [
    { id: "all",      label: "Wszystkie (100)" },
    { id: "animals",  label: "🐾 Zwierzęta" },
    { id: "dinos",    label: "🦖 Dinozaury i Woda" },
    { id: "vehicles", label: "🚀 Pojazdy" },
    { id: "food",     label: "🍓 Jedzenie" },
    { id: "magic",    label: "🎄 Magia i Święta" }
  ];

  const activeCat = state.selectedStickerCat || "all";
  tabsBox.innerHTML = cats.map(c => `
    <button onclick="state.selectedStickerCat='${c.id}'; renderStickersModalContent();"
      class="px-3 py-1 rounded-xl text-xs font-extrabold border-2 ${activeCat === c.id ? 'bg-pink-600 text-white border-pink-800' : 'bg-white text-slate-700 border-pink-200'}">
      ${c.label}
    </button>
  `).join("");

  const filtered = STICKERS_DATABASE.filter(s => activeCat === "all" || s.cat === activeCat);
  grid.innerHTML = filtered.map(st => {
    const owned = ownedSet.has(st.id);
    return `
      <div class="p-3 rounded-2xl border-2 ${owned ? 'border-pink-400 bg-white shadow-sm' : 'border-slate-200 bg-slate-100/80 opacity-50'} flex flex-col items-center justify-center">
        <div class="text-4xl mb-1">${owned ? st.icon : "❓"}</div>
        <div class="text-[10px] font-extrabold text-slate-800">${owned ? st.name : "Zablokowana"}</div>
      </div>
    `;
  }).join("");
}

// ------------------------------------------------------------------------
// ODZNAKI I OSIĄGNIĘCIA
// ------------------------------------------------------------------------
function openBadgesModal() {
  const modal = document.getElementById("badgesModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  renderBadgesModalContent();
}

function closeBadgesModal() {
  const modal = document.getElementById("badgesModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

function renderBadgesModalContent() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const nameEl = document.getElementById("badgesModalPlayerName");
  const tabsBox = document.getElementById("badgeCategoryTabs");
  const grid = document.getElementById("badgesGrid");
  if (!tabsBox || !grid) return;

  if (nameEl) nameEl.textContent = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "BOHATER";

  const cats = [
    { id: "all",        label: `Wszystkie (${(p.badges || []).length}/${ACHIEVEMENTS_DATABASE.length})` },
    { id: "stars",      label: "⭐ Gwiazdki" },
    { id: "lessons",    label: "🏆 Lekcje" },
    { id: "battles",    label: "🐉🤖 Walki i Gry" },
    { id: "collection", label: "👑 Kolekcja" }
  ];

  const activeCat = state.selectedBadgeCat || "all";
  tabsBox.innerHTML = cats.map(c => `
    <button onclick="state.selectedBadgeCat='${c.id}'; renderBadgesModalContent();"
      class="px-3 py-1 rounded-xl text-xs font-extrabold border-2 ${activeCat === c.id ? 'bg-amber-500 text-slate-950 border-amber-700' : 'bg-white text-slate-700 border-amber-200'}">
      ${c.label}
    </button>
  `).join("");

  const ownedSet = new Set(p.badges || []);
  const filtered = ACHIEVEMENTS_DATABASE.filter(a => activeCat === "all" || a.cat === activeCat);

  grid.innerHTML = `
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
      ${filtered.map(ach => {
        const unlocked = ownedSet.has(ach.id);
        return `
          <div class="p-3.5 rounded-2xl border-2 ${unlocked ? 'border-amber-400 bg-white shadow-sm' : 'border-slate-200 bg-slate-100/80 opacity-60'} flex items-center gap-3">
            <div class="text-4xl shrink-0">${unlocked ? ach.icon : "🔒"}</div>
            <div>
              <div class="font-extrabold text-slate-900 text-sm">${ach.name}</div>
              <div class="text-xs font-bold text-slate-600">${ach.desc}</div>
              <div class="text-[10px] font-extrabold mt-1 ${unlocked ? 'text-emerald-700' : 'text-slate-400'}">
                ${unlocked ? "✅ Zdobyto!" : "Do odblokowania"}
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}
