/* ============================================================================
   PLIK: js/03-state-cloud.js (v16.35)
   STAN GRY, SLOTY GOŚCIA 1:1, LIMITY, KALIBRACJA, CHMURA I BACKUP 14 DNI
   ============================================================================ */

const PROFILE_META = {
  igor:   { name: "IGOR",   birthDate: "2022-06-29", icon: "👦" },
  hubert: { name: "HUBERT", birthDate: "2020-08-17", icon: "🧑" },
  tata:   { name: "TATA",   birthDate: "1989-08-06", icon: "👨‍💻" }
};

function getLocalTodayDateStr() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function getPlayerAge(profKey) {
  const meta = PROFILE_META[profKey];
  if (!meta || !meta.birthDate) return 0;
  const today = new Date();
  const [y, m, d] = meta.birthDate.split("-").map(Number);
  let age = today.getFullYear() - y;
  const mDiff = (today.getMonth() + 1) - m;
  if (mDiff < 0 || (mDiff === 0 && today.getDate() < d)) age--;
  return age;
}

function isPlayerBirthdayToday(profKey) {
  const meta = PROFILE_META[profKey];
  if (!meta || !meta.birthDate) return false;
  const today = new Date();
  const [, m, d] = meta.birthDate.split("-").map(Number);
  return (today.getMonth() + 1) === m && today.getDate() === d;
}

function checkAndAwardBirthdayChest(profKey) {
  if (!PROFILE_META[profKey]) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  const currentYear = new Date().getFullYear();
  if (isPlayerBirthdayToday(profKey) && p.lastBirthdayRewardYear !== currentYear) {
    p.lastBirthdayRewardYear = currentYear;
    saveCloudData();
    const age = getPlayerAge(profKey);
    const name = PROFILE_META[profKey].name;
    const ageLabel = typeof plCount === "function" ? plCount(age, "rok", "lata", "lat") : `${age} lat`;
    setTimeout(() => {
      if (typeof renderChestOpeningInsidePopup === "function") {
        renderChestOpeningInsidePopup(profKey, "gold", `🎂 Sto lat ${name}! Dziś kończysz ${ageLabel}! Oto Urodzinowa Złota Skrzynia!`);
      }
      speakSequence([
        { lang: "pl", text: `Sto lat, sto lat! Wszystkiego najlepszego z okazji ${age} urodzin, ${name}! W nagrodę otrzymujesz urodzinową złotą skrzynię!` }
      ]);
    }, 550);
  }
}

function checkPendingDadChestsForPlayer(profKey) {
  if (!PROFILE_META[profKey]) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!Array.isArray(p.pendingChests) || p.pendingChests.length === 0) return;

  const chestsToQueue = [...p.pendingChests];
  p.pendingChests = [];
  p.pendingChestsUpdatedAt = Date.now();
  state.stats[profKey] = p;
  saveCloudData();

  chestsToQueue.forEach(item => {
    const tier = typeof item === "string" ? item : (item.tier || "bronze");
    const reason = (typeof item === "object" && item.reason) ? item.reason : "Nagroda od Taty!";
    state.rewardQueue.push({
      profKey,
      achievement: { name: reason, tier: tier === "gold" ? 4 : tier === "silver" ? 2 : 1 },
      chestType: tier,
      fromDad: true
    });
  });

  setTimeout(() => {
    if (typeof processNextRewardInQueue === "function") processNextRewardInQueue();
  }, 450);
}

// ------------------------------------------------------------------------
// DZIENNE LIMITY: POJEDYNEK VS, SMOK WE DWÓCH, SMOK SOLO I POTĘŻNY ROBOT
// ------------------------------------------------------------------------
function getDailySpecialChestStatus(mode) {
  const limit = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.dailySpecialChestLimit) ? APP_CONFIG.dailySpecialChestLimit : 3;
  const today = getLocalTodayDateStr();
  const field = mode === "dragon" ? "dragonChestDaily" : "duelChestDaily";
  let maxUsed = 0;
  ["igor", "hubert"].forEach(k => {
    const p = ensurePlayerStructure(state.stats[k]);
    state.stats[k] = p;
    const rec = p[field];
    if (rec && rec.date === today) maxUsed = Math.max(maxUsed, rec.count || 0);
  });
  return { limit, used: maxUsed, remaining: Math.max(0, limit - maxUsed), canEarn: maxUsed < limit };
}

function recordDailySpecialChestAwarded(mode) {
  const today = getLocalTodayDateStr();
  const field = mode === "dragon" ? "dragonChestDaily" : "duelChestDaily";
  const nextCount = getDailySpecialChestStatus(mode).used + 1;
  ["igor", "hubert"].forEach(k => {
    const p = ensurePlayerStructure(state.stats[k]);
    p[field] = { date: today, count: nextCount };
    state.stats[k] = p;
  });
  saveCloudData();
}

function getDailySoloDragonChestStatus(profKey) {
  const key = PROFILE_META[profKey] ? profKey : "igor";
  const limit = (typeof APP_CONFIG !== "undefined" && APP_CONFIG.dailySpecialChestLimit) ? APP_CONFIG.dailySpecialChestLimit : 3;
  const today = getLocalTodayDateStr();
  const p = ensurePlayerStructure(state.stats[key]);
  state.stats[key] = p;
  const rec = p.soloDragonChestDaily;
  const used = (rec && rec.date === today) ? (Number(rec.count) || 0) : 0;
  return { limit, used, remaining: Math.max(0, limit - used), canEarn: key === "tata" ? true : used < limit };
}

function recordDailySoloDragonChestAwarded(profKey) {
  const key = PROFILE_META[profKey] ? profKey : "igor";
  if (key === "tata") return;
  const today = getLocalTodayDateStr();
  const status = getDailySoloDragonChestStatus(key);
  const p = ensurePlayerStructure(state.stats[key]);
  p.soloDragonChestDaily = { date: today, count: status.used + 1 };
  state.stats[key] = p;
  saveCloudData();
}

function getDailyRobotBossStatus() {
  const today = getLocalTodayDateStr();
  let defeated = false;
  try { if (localStorage.getItem("akademia_robot_boss_defeated") === today) defeated = true; } catch (e) {}
  ["igor", "hubert"].forEach(k => {
    const p = ensurePlayerStructure(state.stats[k]);
    state.stats[k] = p;
    if (p.robotBossDaily && p.robotBossDaily.date === today && p.robotBossDaily.defeated) defeated = true;
  });
  return { date: today, defeatedToday: defeated, canFight: !defeated };
}

function recordDailyRobotBossDefeated() {
  const today = getLocalTodayDateStr();
  try { localStorage.setItem("akademia_robot_boss_defeated", today); } catch (e) {}
  ["igor", "hubert"].forEach(k => {
    const p = ensurePlayerStructure(state.stats[k]);
    p.robotBossDaily = { date: today, defeated: true };
    state.stats[k] = p;
  });
  saveCloudData();
}

// ------------------------------------------------------------------------
// KOŁO FORTUNY I PUBLIKACJA NOWOŚCI V16
// ------------------------------------------------------------------------
function hasSpunFortuneWheelToday(profKey) {
  if (!PROFILE_META[profKey]) return false;
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  return p.lastWheelSpinDate === getLocalTodayDateStr();
}

function canSpinFortuneWheelToday(profKey) {
  if (!PROFILE_META[profKey]) return false;
  if (profKey === "tata") return true;
  return !hasSpunFortuneWheelToday(profKey);
}

function markFortuneWheelSpunToday(profKey) {
  if (!PROFILE_META[profKey]) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.lastWheelSpinDate = getLocalTodayDateStr();
  state.stats[profKey] = p;
}

function getStoredFortuneWheelPublished() {
  try { return localStorage.getItem("akademia_fw_published_v1") === "true"; } catch (e) { return false; }
}
function isFortuneWheelPublishedForKids() {
  return Boolean(state.fortuneWheelPublishedForKids || (state.stats && state.stats.fortuneWheelPublishedForKids) || getStoredFortuneWheelPublished());
}
function setFortuneWheelPublishedForKids(published) {
  const val = Boolean(published);
  state.fortuneWheelPublishedForKids = val;
  state.stats.fortuneWheelPublishedForKids = val;
  try { localStorage.setItem("akademia_fw_published_v1", val ? "true" : "false"); } catch (e) {}
  saveCloudData();
}

function getStoredV16Published() {
  try { return localStorage.getItem("akademia_v16_published_v1") === "true"; } catch (e) { return false; }
}
function isV16PublishedForKids() {
  return Boolean(state.v16PublishedForKids || (state.stats && state.stats.v16PublishedForKids) || getStoredV16Published());
}
function setV16PublishedForKids(published) {
  const val = Boolean(published);
  state.v16PublishedForKids = val;
  state.stats.v16PublishedForKids = val;
  try { localStorage.setItem("akademia_v16_published_v1", val ? "true" : "false"); } catch (e) {}
  saveCloudData();
}
function isV16ActiveForCurrentProfile() {
  if (state.profile === "tata" || state.returnProfileAfterBrothers === "tata") return true;
  return isV16PublishedForKids();
}

const DEFAULT_AVATAR_CALIBRATION = {
  cap:         { label: "🧢 Czapki (Brązowa i Srebrna)", top: 2,  width: 34, height: 22, scaleX: 1.00, scaleY: 1.00 },
  goldCap:     { label: "👑 Czapki (Złota)",             top: -3, width: 48, height: 31, scaleX: 1.06, scaleY: 1.06 },
  helmet:      { label: "🪖 Pełne Maski (Złote)",        top: -2, width: 52, height: 36, scaleX: 1.08, scaleY: 1.08 },
  openHelmet:  { label: "👷 Hełmy otwarte (Strażak)",    top: -5, width: 50, height: 35, scaleX: 1.04, scaleY: 1.04 },
  shirt:       { label: "👕 Wszystkie Koszulki",         top: 31, width: 37, height: 27, scaleX: 0.88, scaleY: 0.92 },
  armor:       { label: "🛡️ Kurtki i Zbroje (Złote)",    top: 28, width: 45, height: 33, scaleX: 0.96, scaleY: 0.98 },
  jeans:       { label: "👖 Jeansy (Brązowa - 1:1)",     top: 0,  width: 100, height: 100, scaleX: 1.00, scaleY: 1.00 },
  silverPants: { label: "👖 Długie spodnie (Srebrna)",   top: 49, width: 54, height: 42, scaleX: 1.00, scaleY: 1.00 },
  shorts:      { label: "🩳 Krótkie spodenki",           top: 51, width: 42, height: 27, scaleX: 0.95, scaleY: 1.00 },
  goldShorts:  { label: "🩳 Spodenki piłkarskie",        top: 49, width: 50, height: 31, scaleX: 1.00, scaleY: 1.00 },
  goldPants:   { label: "🥾 Spodnie z butami",           top: 48, width: 56, height: 50, scaleX: 1.00, scaleY: 1.00 }
};

window._calibOpen = false;
window._calibActiveType = "shirt";

function mergeCalibrationWithDefaults(rawCal) {
  const merged = {};
  Object.keys(DEFAULT_AVATAR_CALIBRATION).forEach(k => {
    merged[k] = { ...DEFAULT_AVATAR_CALIBRATION[k], ...((rawCal && rawCal[k]) || {}) };
  });
  return merged;
}

function loadInitialCalibrationFromStorage() {
  try {
    const saved = localStorage.getItem("akademia_avatar_calib_v4");
    if (saved) return mergeCalibrationWithDefaults(JSON.parse(saved));
  } catch (e) {}
  return mergeCalibrationWithDefaults(null);
}

const PARENT_PIN = APP_CONFIG.parentPin;
const GAS_API_URL = APP_CONFIG.gasApiUrl;
const DAILY_BACKUP_STORAGE_KEY = "akademia_daily_backups_v1";

let audioCtx = null;
let activeSpeechToken = 0;
let pendingAdvanceTimer = null;
let cloudSyncReady = false;

// ------------------------------------------------------------------------
// NORMALIZACJA IKON (DNI TYGODNIA, PRZYIMKI, KOLORY, CIAŁO, PANKEJKI, WARSZTAT)
// ------------------------------------------------------------------------
const DAYS_OF_WEEK_WORDS_SET = new Set([
  "monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday",
  "weekend", "today", "tomorrow", "yesterday"
]);

const PREP_CONTAINER_ICONS = { box: "📦", bag: "🎒", table: "🪑", chair: "🪑", basket: "🧺", bed: "🛏️", tree: "🌳" };
const PREP_CONTAINER_PL = {
  box:    { in: "w pudełku", on: "na pudełku", under: "pod pudełkiem" },
  bag:    { in: "w plecaku", on: "na plecaku", under: "pod plecakiem" },
  table:  { in: "w stole",   on: "na stole",   under: "pod stołem" },
  chair:  { in: "w krześle", on: "na krześle", under: "pod krzesłem" },
  basket: { in: "w koszyku", on: "na koszyku", under: "pod koszykiem" },
  bed:    { in: "w łóżku",   on: "na łóżku",   under: "pod łóżkiem" },
  tree:   { in: "w drzewie", on: "na drzewie", under: "pod drzewem" }
};
const NORM_COLOR_MIX_COLORS = {
  red:    { en: "Red",    dot: "🔴", bg: "#fee2e2", border: "#ef4444" },
  blue:   { en: "Blue",   dot: "🔵", bg: "#dbeafe", border: "#3b82f6" },
  green:  { en: "Green",  dot: "🟢", bg: "#dcfce7", border: "#22c55e" },
  yellow: { en: "Yellow", dot: "🟡", bg: "#fef9c3", border: "#eab308" },
  orange: { en: "Orange", dot: "🟠", bg: "#ffedd5", border: "#f97316" },
  purple: { en: "Purple", dot: "🟣", bg: "#f3e8ff", border: "#a855f7" },
  pink:   { en: "Pink",   dot: "🌸", bg: "#fce7f3", border: "#ec4899" },
  brown:  { en: "Brown",  dot: "🟤", bg: "#f5ebe6", border: "#78350f" },
  black:  { en: "Black",  dot: "⚫", bg: "#e2e8f0", border: "#1e293b" },
  white:  { en: "White",  dot: "⚪", bg: "#f8fafc", border: "#94a3b8" }
};
const NORM_COLOR_MIX_OBJECTS = {
  carrot: "🥕", apple: "🍎", banana: "🍌", strawberry: "🍓", broccoli: "🥦",
  tomato: "🍅", cucumber: "🥒", pear: "🍐", watermelon: "🍉", grapes: "🍇",
  frog: "🐸", bear: "🐻", pig: "🐷", whale: "🐳"
};

function isDaysOfWeekWord(itemOrEn) {
  const en = typeof itemOrEn === "string" ? itemOrEn : (itemOrEn && itemOrEn.en);
  return Boolean(en && DAYS_OF_WEEK_WORDS_SET.has(String(en).trim().toLowerCase()));
}

function normalizeCustomIconForWord(item, inlineEm = false) {
  if (!item || !item.en) return item;
  const k = String(item.en).trim().toLowerCase();

  if (DAYS_OF_WEEK_WORDS_SET.has(k)) { item.icon = "🔊"; item.audioOnly = true; return item; }
  if (k === "neck" && typeof getCustomBodySvg === "function") { item.icon = getCustomBodySvg("neck", "1em"); return item; }
  if ((k === "tummy" || k === "stomach") && typeof getCustomBodySvg === "function") { item.icon = getCustomBodySvg("tummy", "1em"); return item; }
  if (k === "knee" && typeof getCustomBodySvg === "function") { item.icon = getCustomBodySvg("knee", "1em"); return item; }
  if (k === "flour" && typeof getCustomPancakeSvg === "function") { item.icon = getCustomPancakeSvg("flour", "1em"); return item; }
  if ((k === "yoghurt" || k === "yogurt") && typeof getCustomPancakeSvg === "function") { item.icon = getCustomPancakeSvg("yoghurt", "1em"); return item; }
  if (k === "oil" && typeof getCustomPancakeSvg === "function") { item.icon = getCustomPancakeSvg("oil", "1em"); return item; }
  if (k === "hot chocolate" && typeof getCustomWorkshopSvg === "function") { item.icon = getCustomWorkshopSvg("hot_chocolate", "1em"); return item; }
  if (k === "firework" && typeof getCustomWorkshopSvg === "function") { item.icon = getCustomWorkshopSvg("firework", "1em"); return item; }

  const prepMatch = k.match(/^(in|on|under)\s+the\s+([a-z]+)$/);
  if (prepMatch) {
    const prepCap = prepMatch[1] === "in" ? "In" : (prepMatch[1] === "on" ? "On" : "Under");
    const containerKey = prepMatch[2];
    const basePrepLesson = (typeof FULL_LESSONS_DATABASE !== "undefined") ? FULL_LESSONS_DATABASE.find(l => l.id === "prepositions") : null;
    const baseEntry = basePrepLesson && Array.isArray(basePrepLesson.items) ? basePrepLesson.items.find(x => String(x.en || "").toLowerCase() === k) : null;
    if (!item.prep) item.prep = (baseEntry && baseEntry.prep) || prepCap;
    if (!item.container) item.container = (baseEntry && baseEntry.container) || (PREP_CONTAINER_ICONS[containerKey] ? containerKey : "box");
    if (!item.animal) {
      const cleanOldIcon = String(item.icon || "").trim();
      const isSimpleEmoji = cleanOldIcon && !cleanOldIcon.includes("<svg") && cleanOldIcon.length <= 4 && !Object.values(PREP_CONTAINER_ICONS).includes(cleanOldIcon);
      item.animal = isSimpleEmoji ? cleanOldIcon : ((baseEntry && baseEntry.animal) || "🐱");
    }
    const cIcon = PREP_CONTAINER_ICONS[item.container] || "📦";
    if (!item.fullEn) {
      if (baseEntry && baseEntry.fullEn && baseEntry.animal === item.animal) item.fullEn = baseEntry.fullEn;
      else {
        const subjectEn = item.animal === "⚽" ? "The ball" : (item.animal === "🧸" ? "The bear" : (item.animal === "🐶" ? "The dog" : (item.animal === "🐸" ? "The frog" : (item.animal === "🐰" ? "The rabbit" : (item.animal === "🦊" ? "The fox" : "The cat")))));
        item.fullEn = `${subjectEn} is ${item.prep.toLowerCase()} the ${item.container}.`;
      }
    }
    if (!item.plDesc) {
      if (baseEntry && baseEntry.plDesc && baseEntry.animal === item.animal) item.plDesc = baseEntry.plDesc;
      else {
        const subjectPl = item.animal === "⚽" ? "Piłka" : (item.animal === "🧸" ? "Miś" : (item.animal === "🐶" ? "Piesek" : (item.animal === "🐸" ? "Żaba" : (item.animal === "🐰" ? "Królik" : (item.animal === "🦊" ? "Lis" : "Kotek")))));
        const locPl = (PREP_CONTAINER_PL[item.container] && PREP_CONTAINER_PL[item.container][item.prep.toLowerCase()]) || (item.pl || "").toLowerCase();
        item.plDesc = `${subjectPl} jest ${locPl}`;
      }
    }
    item.icon = item.prep === "Under" ? `${cIcon}⬇️${item.animal}` : `${item.animal}${cIcon}`;
    return item;
  }

  const cmMatch = k.match(/^([a-z]+)\s+([a-z]+)$/);
  if (cmMatch && NORM_COLOR_MIX_COLORS[cmMatch[1]] && NORM_COLOR_MIX_OBJECTS[cmMatch[2]]) {
    const col = NORM_COLOR_MIX_COLORS[cmMatch[1]];
    const objIcon = NORM_COLOR_MIX_OBJECTS[cmMatch[2]];
    item.colorEn = col.en; item.objEn = cmMatch[2];
    item.colorBg = col.bg; item.colorBorder = col.border; item.colorDot = col.dot;
    item.objIcon = objIcon; item.icon = `${col.dot}${objIcon}`;
    return item;
  }
  return item;
}

// ------------------------------------------------------------------------
// STRUKTURA GRACZA, SCALANIE CHMURY I TRYB GOŚCIA (SLOTY 1:1)
// ------------------------------------------------------------------------
function createDefaultPlayerStats() {
  return {
    stars: 0, cups: 0, perfectRounds: 0, examsDone: 0, duelsWon: 0, streakDays: 0, lastPlayDate: "", micCount: 0,
    soloDragonsDefeated: 0, coopDragonsDefeated: 0, robotsDefeated: 0, snowmenBuilt: 0,
    shopSellersCompleted: 0, christmasTreesDone: 0, grinchCaughtCount: 0, grinchCheeredCount: 0, sentencesBuilt: 0,
    lastBirthdayRewardYear: 0, lastWheelSpinDate: "", lastSnowmanChestDate: "",
    lastXmasChestDate: "", lastShopSellerChestDate: "", lastGrinchChestDate: "", lastWorkshopChestDate: "",
    nakedStartMigrated: true, seenVersion: "", lastSeenWhatsNewV2: "",
    wardrobeUpdatedAt: 0, pendingChestsUpdatedAt: 0,
    badges: [], avatar: { head: "", torso: "", legs: "", pet: "", sticker: "" },
    favoriteOutfit: { head: "", torso: "", legs: "", pet: "", sticker: "" },
    unlockedItems: [], memoryAnimals: [], hardWords: [], pendingChests: [],
    dragonChestDaily: { date: "", count: 0 },
    soloDragonChestDaily: { date: "", count: 0 },
    duelChestDaily: { date: "", count: 0 },
    robotBossDaily: { date: "", defeated: false },
    petFood: {}, petXp: {}, petCravingFoodId: "",
    dailyQuest: { date: "", type: "", title: "", target: 1, progress: 0, rewardStars: 30, claimed: false },
    lessonCounts: {}, activityLog: {}, equipped: {}
  };
}

function resolveOutfitPath(pathOrId) {
  if (!pathOrId) return "";
  const legacyMap = {
    red_cap: "grafiki/cap_red.png",
    hero_shirt: "grafiki/shirt_blue.png",
    "grafiki/Shirt_blue.png": "grafiki/shirt_blue.png",
    "grafiki/srebrna/Shirt_pigeon.png": "grafiki/srebrna/shirt_pigeon.png",
    "grafiki/srebrna/Shirt_T-Rex.png": "grafiki/srebrna/shirt_T-Rex.png",
    jeans: "grafiki/jeans_blue.png",
    space_helmet: "grafiki/zlota/helmet_astronaut.png"
  };
  if (legacyMap[pathOrId]) return legacyMap[pathOrId];
  if (pathOrId.includes("/")) return pathOrId;
  return "grafiki/" + pathOrId.replace(/\.png$/i, "") + ".png";
}

function getFallbackOutfitPath(src) {
  if (!src) return "";
  if (src.startsWith("grafiki/zlota/")) return src.replace("grafiki/zlota/", "grafiki/srebrna/zlota/");
  return src;
}

function ensurePlayerStructure(p) {
  const def = createDefaultPlayerStats();
  if (!p) return def;

  if (!p.nakedStartMigrated) {
    const oldStarter = ["grafiki/cap_red.png", "grafiki/shirt_blue.png", "grafiki/Shirt_blue.png", "grafiki/jeans_blue.png"];
    p.unlockedItems = (p.unlockedItems || []).filter(it => !oldStarter.includes(it));
    p.memoryAnimals = (p.memoryAnimals || []).filter(id => !["mem_dog", "mem_cat", "mem_rabbit", "mem_fox", "p_dog", "p_cat", "p_rabbit", "p_fox"].includes(id));
    p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };
    p.nakedStartMigrated = true;
  }

  const rawUnlocked = Array.isArray(p.unlockedItems) ? p.unlockedItems.map(resolveOutfitPath).filter(Boolean) : [];
  const rawAnimals = Array.isArray(p.memoryAnimals) ? p.memoryAnimals.map(id => String(id).replace(/^mem_/, "p_")).filter(Boolean) : [];
  const rawAvatar = p.avatar || def.avatar;
  const rawFav = (p.favoriteOutfit && typeof p.favoriteOutfit === "object") ? p.favoriteOutfit : def.favoriteOutfit;
  const normalizedHardWords = Array.isArray(p.hardWords) ? p.hardWords.map(w => normalizeCustomIconForWord({ ...w }, true)) : [];

  return {
    ...def, ...p, lessonCounts: p.lessonCounts || {},
    activityLog: (p.activityLog && typeof p.activityLog === "object") ? p.activityLog : {},
    soloDragonsDefeated: Number(p.soloDragonsDefeated) || 0,
    coopDragonsDefeated: Number(p.coopDragonsDefeated) || 0,
    robotsDefeated: Number(p.robotsDefeated) || 0,
    snowmenBuilt: Number(p.snowmenBuilt) || 0,
    shopSellersCompleted: Number(p.shopSellersCompleted) || 0,
    christmasTreesDone: Number(p.christmasTreesDone) || 0,
    grinchCaughtCount: Number(p.grinchCaughtCount) || 0,
    grinchCheeredCount: Number(p.grinchCheeredCount) || 0,
    sentencesBuilt: Number(p.sentencesBuilt) || 0,
    lastBirthdayRewardYear: p.lastBirthdayRewardYear || 0,
    lastWheelSpinDate: p.lastWheelSpinDate || "",
    lastSnowmanChestDate: p.lastSnowmanChestDate || (p.equipped && p.equipped.lastSnowmanChestDate) || "",
    lastXmasChestDate: p.lastXmasChestDate || (p.equipped && p.equipped.lastXmasChestDate) || "",
    lastShopSellerChestDate: p.lastShopSellerChestDate || (p.equipped && p.equipped.lastShopSellerChestDate) || "",
    lastGrinchChestDate: p.lastGrinchChestDate || (p.equipped && p.equipped.lastGrinchChestDate) || "",
    lastWorkshopChestDate: p.lastWorkshopChestDate || (p.equipped && p.equipped.lastWorkshopChestDate) || "",
    petCravingFoodId: p.petCravingFoodId || "",
    nakedStartMigrated: true,
    seenVersion: p.seenVersion || "",
    lastSeenWhatsNewV2: p.lastSeenWhatsNewV2 || (p.equipped && p.equipped.lastSeenWhatsNewV2) || "",
    wardrobeUpdatedAt: Number(p.wardrobeUpdatedAt) || 0,
    pendingChestsUpdatedAt: Number(p.pendingChestsUpdatedAt) || 0,
    badges: Array.isArray(p.badges) ? p.badges : [],
    unlockedItems: Array.from(new Set(rawUnlocked)),
    memoryAnimals: Array.from(new Set(rawAnimals)),
    hardWords: normalizedHardWords,
    pendingChests: Array.isArray(p.pendingChests) ? p.pendingChests : [],
    dragonChestDaily: (p.dragonChestDaily && typeof p.dragonChestDaily === "object") ? { ...def.dragonChestDaily, ...p.dragonChestDaily } : def.dragonChestDaily,
    soloDragonChestDaily: (p.soloDragonChestDaily && typeof p.soloDragonChestDaily === "object") ? { ...def.soloDragonChestDaily, ...p.soloDragonChestDaily } : def.soloDragonChestDaily,
    duelChestDaily: (p.duelChestDaily && typeof p.duelChestDaily === "object") ? { ...def.duelChestDaily, ...p.duelChestDaily } : def.duelChestDaily,
    robotBossDaily: (p.robotBossDaily && typeof p.robotBossDaily === "object") ? { ...def.robotBossDaily, ...p.robotBossDaily } : def.robotBossDaily,
    petFood: (p.petFood && typeof p.petFood === "object") ? p.petFood : {},
    petXp: (p.petXp && typeof p.petXp === "object") ? p.petXp : {},
    dailyQuest: (p.dailyQuest && typeof p.dailyQuest === "object") ? { ...def.dailyQuest, ...p.dailyQuest } : def.dailyQuest,
    avatar: {
      head: rawAvatar.head ? resolveOutfitPath(rawAvatar.head) : "",
      torso: rawAvatar.torso ? resolveOutfitPath(rawAvatar.torso) : "",
      legs: rawAvatar.legs ? resolveOutfitPath(rawAvatar.legs) : "",
      pet: rawAvatar.pet ? String(rawAvatar.pet).replace(/^mem_/, "p_") : "",
      sticker: rawAvatar.sticker ? String(rawAvatar.sticker) : ""
    },
    favoriteOutfit: {
      head: rawFav.head ? resolveOutfitPath(rawFav.head) : "",
      torso: rawFav.torso ? resolveOutfitPath(rawFav.torso) : "",
      legs: rawFav.legs ? resolveOutfitPath(rawFav.legs) : "",
      pet: rawFav.pet ? String(rawFav.pet).replace(/^mem_/, "p_") : "",
      sticker: rawFav.sticker ? String(rawFav.sticker) : ""
    },
    equipped: { ...def.equipped, ...(p.equipped || {}) }
  };
}

function mergeDailyCounterSafe(locRec, cldRec) {
  const l = locRec || { date: "", count: 0 }, c = cldRec || { date: "", count: 0 };
  if (l.date === c.date) return { date: l.date, count: Math.max(l.count || 0, c.count || 0) };
  return (c.date || "") >= (l.date || "") ? c : l;
}

function mergeDailyBoolSafe(locRec, cldRec) {
  const l = locRec || { date: "", defeated: false }, c = cldRec || { date: "", defeated: false };
  if (l.date === c.date) return { date: l.date, defeated: Boolean(l.defeated || c.defeated) };
  return (c.date || "") >= (l.date || "") ? c : l;
}

function compareSemverLoose(v1, v2) {
  const a = String(v1 || "0").split(".").map(n => parseInt(n, 10) || 0);
  const b = String(v2 || "0").split(".").map(n => parseInt(n, 10) || 0);
  for (let i = 0; i < Math.max(a.length, b.length); i++) {
    if ((a[i] || 0) !== (b[i] || 0)) return (a[i] || 0) - (b[i] || 0);
  }
  return 0;
}

function pickNewerResumeRec(candidates) {
  const valid = candidates.filter(r => r && typeof r === "object");
  if (valid.length === 0) return null;
  valid.sort((a, b) => Number(b.clearedAt || b.savedAt || 0) - Number(a.clearedAt || a.savedAt || 0));
  return valid[0];
}

function mergeActivityLogsSafe(locLog, cldLog) {
  const merged = {};
  const keys = new Set([...Object.keys(locLog || {}), ...Object.keys(cldLog || {})]);
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 14);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  keys.forEach(dateKey => {
    if (dateKey < cutoffStr) return;
    const l = (locLog && locLog[dateKey]) || { rounds: 0, lessons: {} };
    const c = (cldLog && cldLog[dateKey]) || { rounds: 0, lessons: {} };
    const lessons = { ...(l.lessons || {}) };
    Object.keys(c.lessons || {}).forEach(lid => { lessons[lid] = Math.max(Number(lessons[lid]) || 0, Number(c.lessons[lid]) || 0); });
    const sumLessons = Object.values(lessons).reduce((a, b) => a + (Number(b) || 0), 0);
    merged[dateKey] = { rounds: Math.max(Number(l.rounds) || 0, Number(c.rounds) || 0, sumLessons), lessons };
  });
  return merged;
}

function recordPlayerActivity(profKey, lessonId = "") {
  if (!PROFILE_META[profKey]) return;
  const p = ensurePlayerStructure(state.stats[profKey]);
  const today = getLocalTodayDateStr();
  if (!p.activityLog || typeof p.activityLog !== "object") p.activityLog = {};
  if (!p.activityLog[today]) p.activityLog[today] = { rounds: 0, lessons: {} };
  p.activityLog[today].rounds = (Number(p.activityLog[today].rounds) || 0) + 1;
  if (lessonId) {
    if (!p.activityLog[today].lessons) p.activityLog[today].lessons = {};
    p.activityLog[today].lessons[lessonId] = (Number(p.activityLog[today].lessons[lessonId]) || 0) + 1;
  }
  const cutoff = new Date(); cutoff.setDate(cutoff.getDate() - 14);
  const cutoffStr = cutoff.toISOString().slice(0, 10);
  Object.keys(p.activityLog).forEach(dk => { if (dk < cutoffStr) delete p.activityLog[dk]; });
  state.stats[profKey] = p;
}

function mergePlayerProgressSafe(localRaw, cloudRaw) {
  const loc = ensurePlayerStructure(localRaw);
  const cld = ensurePlayerStructure(cloudRaw);
  if (!cloudRaw) return loc;
  if (!localRaw) return cld;

  const mergedLessonCounts = { ...loc.lessonCounts };
  Object.keys(cld.lessonCounts || {}).forEach(k => { mergedLessonCounts[k] = Math.max(mergedLessonCounts[k] || 0, cld.lessonCounts[k] || 0); });
  const mergedPetXp = { ...loc.petXp };
  Object.keys(cld.petXp || {}).forEach(k => { mergedPetXp[k] = Math.max(mergedPetXp[k] || 0, cld.petXp[k] || 0); });
  const mergedPetFood = { ...cld.petFood };
  Object.keys(loc.petFood || {}).forEach(k => { if (mergedPetFood[k] === undefined) mergedPetFood[k] = loc.petFood[k]; });

  const locWTime = Number(loc.wardrobeUpdatedAt) || 0, cldWTime = Number(cld.wardrobeUpdatedAt) || 0;
  let finalUnlockedItems, finalMemoryAnimals;
  if (cldWTime > locWTime) { finalUnlockedItems = [...(cld.unlockedItems || [])]; finalMemoryAnimals = [...(cld.memoryAnimals || [])]; }
  else if (locWTime > cldWTime) { finalUnlockedItems = [...(loc.unlockedItems || [])]; finalMemoryAnimals = [...(loc.memoryAnimals || [])]; }
  else {
    finalUnlockedItems = Array.from(new Set([...(loc.unlockedItems || []), ...(cld.unlockedItems || [])]));
    finalMemoryAnimals = Array.from(new Set([...(loc.memoryAnimals || []), ...(cld.memoryAnimals || [])]));
  }

  const locCTime = Number(loc.pendingChestsUpdatedAt) || 0, cldCTime = Number(cld.pendingChestsUpdatedAt) || 0;
  const finalPendingChests = locCTime > cldCTime ? [...(loc.pendingChests || [])] : [...(cld.pendingChests || [])];

  const pickMaxDate = (d1, d2) => ((d2 || "") >= (d1 || "") ? (d2 || "") : (d1 || ""));
  const pickMaxVer = (v1, v2) => (compareSemverLoose(v2, v1) >= 0 ? (v2 || "") : (v1 || ""));

  const mergedSeenVer = pickMaxVer(loc.seenVersion, cld.seenVersion);
  const mergedWhatsNewV2 = pickMaxVer(loc.lastSeenWhatsNewV2, cld.lastSeenWhatsNewV2);
  const mergedWorkshopDate = pickMaxDate(loc.lastWorkshopChestDate, cld.lastWorkshopChestDate);
  const mergedSnowmanDate = pickMaxDate(loc.lastSnowmanChestDate, cld.lastSnowmanChestDate);
  const mergedXmasDate = pickMaxDate(loc.lastXmasChestDate, cld.lastXmasChestDate);
  const mergedShopDate = pickMaxDate(loc.lastShopSellerChestDate, cld.lastShopSellerChestDate);
  const mergedGrinchDate = pickMaxDate(loc.lastGrinchChestDate, cld.lastGrinchChestDate);
  const newestResume = pickNewerResumeRec([
    loc.savedResumeSession, cld.savedResumeSession,
    loc.equipped && loc.equipped.savedResumeSession, cld.equipped && cld.equipped.savedResumeSession
  ]);

  const mergedEquipped = { ...(loc.equipped || {}), ...(cld.equipped || {}) };
  if (mergedWorkshopDate) mergedEquipped.lastWorkshopChestDate = mergedWorkshopDate;
  if (mergedSnowmanDate) mergedEquipped.lastSnowmanChestDate = mergedSnowmanDate;
  if (mergedXmasDate) mergedEquipped.lastXmasChestDate = mergedXmasDate;
  if (mergedShopDate) mergedEquipped.lastShopSellerChestDate = mergedShopDate;
  if (mergedGrinchDate) mergedEquipped.lastGrinchChestDate = mergedGrinchDate;
  if (mergedWhatsNewV2) mergedEquipped.lastSeenWhatsNewV2 = mergedWhatsNewV2;
  if (newestResume) mergedEquipped.savedResumeSession = newestResume;

  return {
    ...loc, ...cld,
    stars: Math.max(loc.stars || 0, cld.stars || 0),
    cups: Math.max(loc.cups || 0, cld.cups || 0),
    perfectRounds: Math.max(loc.perfectRounds || 0, cld.perfectRounds || 0),
    examsDone: Math.max(loc.examsDone || 0, cld.examsDone || 0),
    duelsWon: Math.max(loc.duelsWon || 0, cld.duelsWon || 0),
    streakDays: Math.max(loc.streakDays || 0, cld.streakDays || 0),
    micCount: Math.max(loc.micCount || 0, cld.micCount || 0),
    soloDragonsDefeated: Math.max(loc.soloDragonsDefeated || 0, cld.soloDragonsDefeated || 0),
    coopDragonsDefeated: Math.max(loc.coopDragonsDefeated || 0, cld.coopDragonsDefeated || 0),
    robotsDefeated: Math.max(loc.robotsDefeated || 0, cld.robotsDefeated || 0),
    snowmenBuilt: Math.max(loc.snowmenBuilt || 0, cld.snowmenBuilt || 0),
    shopSellersCompleted: Math.max(loc.shopSellersCompleted || 0, cld.shopSellersCompleted || 0),
    christmasTreesDone: Math.max(loc.christmasTreesDone || 0, cld.christmasTreesDone || 0),
    grinchCaughtCount: Math.max(loc.grinchCaughtCount || 0, cld.grinchCaughtCount || 0),
    grinchCheeredCount: Math.max(loc.grinchCheeredCount || 0, cld.grinchCheeredCount || 0),
    sentencesBuilt: Math.max(loc.sentencesBuilt || 0, cld.sentencesBuilt || 0),
    lastPlayDate: pickMaxDate(loc.lastPlayDate, cld.lastPlayDate),
    lastWheelSpinDate: pickMaxDate(loc.lastWheelSpinDate, cld.lastWheelSpinDate),
    lastSnowmanChestDate: mergedSnowmanDate,
    lastXmasChestDate: mergedXmasDate,
    lastShopSellerChestDate: mergedShopDate,
    lastGrinchChestDate: mergedGrinchDate,
    lastWorkshopChestDate: mergedWorkshopDate,
    lastBirthdayRewardYear: Math.max(loc.lastBirthdayRewardYear || 0, cld.lastBirthdayRewardYear || 0),
    seenVersion: mergedSeenVer,
    lastSeenWhatsNewV2: mergedWhatsNewV2,
    savedResumeSession: newestResume || undefined,
    petCravingFoodId: cld.petCravingFoodId || loc.petCravingFoodId || "",
    wardrobeUpdatedAt: Math.max(locWTime, cldWTime),
    pendingChestsUpdatedAt: Math.max(locCTime, cldCTime),
    badges: Array.from(new Set([...(loc.badges || []), ...(cld.badges || [])])),
    unlockedItems: finalUnlockedItems,
    memoryAnimals: finalMemoryAnimals,
    hardWords: (cld.hardWords && cld.hardWords.length > 0) ? cld.hardWords : (loc.hardWords || []),
    pendingChests: finalPendingChests,
    dragonChestDaily: mergeDailyCounterSafe(loc.dragonChestDaily, cld.dragonChestDaily),
    soloDragonChestDaily: mergeDailyCounterSafe(loc.soloDragonChestDaily, cld.soloDragonChestDaily),
    duelChestDaily: mergeDailyCounterSafe(loc.duelChestDaily, cld.duelChestDaily),
    robotBossDaily: mergeDailyBoolSafe(loc.robotBossDaily, cld.robotBossDaily),
    petFood: mergedPetFood, petXp: mergedPetXp, lessonCounts: mergedLessonCounts,
    activityLog: mergeActivityLogsSafe(loc.activityLog, cld.activityLog),
    avatar: {
      head: cld.avatar.head || loc.avatar.head || "",
      torso: cld.avatar.torso || loc.avatar.torso || "",
      legs: cld.avatar.legs || loc.avatar.legs || "",
      pet: cld.avatar.pet || loc.avatar.pet || "",
      sticker: cld.avatar.sticker !== undefined ? (cld.avatar.sticker || loc.avatar.sticker || "") : (loc.avatar.sticker || "")
    },
    favoriteOutfit: (cld.favoriteOutfit && (cld.favoriteOutfit.head || cld.favoriteOutfit.torso || cld.favoriteOutfit.legs || cld.favoriteOutfit.pet || cld.favoriteOutfit.sticker))
      ? cld.favoriteOutfit : (loc.favoriteOutfit || { head: "", torso: "", legs: "", pet: "", sticker: "" }),
    equipped: mergedEquipped
  };
}

var state = {
  profile: null, tataPreviewAsIgor: false, activeMenuTab: "lessons",
  turtleMode: false, questionsPerRound: 8, currentLessonId: null, currentSubMode: "listen_pick",
  isExamMode: false, isHardWordsMode: false, isCoopDragonMode: false, isSoloDragonMode: false, isRobotBossMode: false,
  guestSession: null, // { active: true, hostKey: 'igor'|'hubert'|'tata', guestName: 'Gość', guestLevel: 'igor'|'hubert', guestAvatar: '🦊' }
  roundIndex: 0, roundQuestions: [], roundResults: [], currentQuestionMistakes: 0,
  roundScore: 0, roundMistakes: 0, answeredCurrent: false, flashcardIndex: 0, shopCart: [], riddleHintShown: false,
  roundCombo: 0, roundBonusStars: 0, isRematchPhase: false, rematchQueue: [], inputLockedUntil: 0,
  isSkippedReplayPhase: false, skippedQueue: [], skippedCount: 0,
  robotMistakes: [], battleMistakes: [], arenaSelectedLessonIds: [],
  letterBuilt: "", letterPool: [],
  duelScores: { igor: 0, hubert: 0 }, duelTurn: "igor", duelReadyWaiting: false,
  dragonBattle: { dragonHp: 10, maxDragonHp: 10, teamHp: 4, maxTeamHp: 4, statusText: "", animClass: "" },
  selectedStickerCat: "all", selectedBadgeCat: "all", selectedWardrobeTier: "all", rewardQueue: [],
  featuresPublishedForKids: true,
  fortuneWheelPublishedForKids: getStoredFortuneWheelPublished(),
  v16PublishedForKids: getStoredV16Published(),
  approvedLessonIds: [], hiddenLessonIds: [], lessonVisibilityUpdatedAt: 0, equalizedLessonsForIgor: [],
  lessons: JSON.parse(JSON.stringify(FULL_LESSONS_DATABASE)),
  calibration: loadInitialCalibrationFromStorage(),
  stats: { igor: createDefaultPlayerStats(), hubert: createDefaultPlayerStats(), tata: createDefaultPlayerStats(), stickers: [] },
  memoryGameCards: [], memoryFlippedIndexes: [], memoryMatchedPairs: 0
};

// ------------------------------------------------------------------------
// WSPÓLNE HELPERY DLA TRYBU 2 GRACZY (BRACIA LUB Z GOŚCIEM — 1:1 NA SILNIKU)
// ------------------------------------------------------------------------
function isGuestPartyActive() {
  return Boolean(state && state.guestSession && state.guestSession.active);
}

function getBattleSlotPlayer(slot) {
  const isSlot1 = slot !== "hubert";
  if (isGuestPartyActive()) {
    const gs = state.guestSession;
    if (isSlot1) {
      const hostKey = PROFILE_META[gs.hostKey] ? gs.hostKey : "hubert";
      const level = hostKey === "igor" ? "igor" : (hostKey === "tata" && state.tataPreviewAsIgor ? "igor" : "hubert");
      const name = hostKey === "igor" ? "Igor" : (hostKey === "hubert" ? "Hubert" : "Tata");
      const genitive = hostKey === "igor" ? "Igora" : (hostKey === "hubert" ? "Huberta" : "Taty");
      return {
        slot: "igor", key: hostKey, name, nameUpper: name.toUpperCase(), genitive,
        level, isGuest: false, icon: PROFILE_META[hostKey].icon
      };
    }
    const cleanName = String(gs.guestName || "").replace(/[<>]/g, "").trim() || "Gość";
    const genitive = cleanName.toLowerCase() === "gość" ? "Gościa" : cleanName;
    const level = gs.guestLevel === "igor" ? "igor" : "hubert";
    return {
      slot: "hubert", key: "guest", name: cleanName, nameUpper: cleanName.toUpperCase(), genitive,
      level, isGuest: true, icon: gs.guestAvatar || "🦊"
    };
  }
  if (isSlot1) {
    return { slot: "igor", key: "igor", name: "Igor", nameUpper: "IGOR", genitive: "Igora", level: "igor", isGuest: false, icon: "👦" };
  }
  return { slot: "hubert", key: "hubert", name: "Hubert", nameUpper: "HUBERT", genitive: "Huberta", level: "hubert", isGuest: false, icon: "🧑" };
}

function renderBattleSlotAvatarHtml(slot, size = 80) {
  const p = getBattleSlotPlayer(slot);
  if (!p.isGuest && typeof renderBoyAvatarSvg === "function") {
    return renderBoyAvatarSvg(p.key, size);
  }
  const fontPx = Math.max(20, Math.round(size * 0.56));
  return `<div class="inline-flex items-center justify-center rounded-3xl bg-gradient-to-br from-fuchsia-200 via-purple-200 to-amber-100 border-3 border-fuchsia-400 shadow-md shrink-0 select-none" style="width:${size}px;height:${size}px;min-width:${size}px;min-height:${size}px;font-size:${fontPx}px;line-height:1;"><span>${p.icon}</span></div>`;
}

// ------------------------------------------------------------------------
// AUTOMATYCZNE CODZIENNE MIGAWKI LOKALNE (14 DNI) I WIDOCZNOŚĆ LEKCJI
// ------------------------------------------------------------------------
function getLocalDailyBackups() {
  try {
    const raw = localStorage.getItem(DAILY_BACKUP_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(b => b && b.date && b.data && b.data.stats).sort((a, b) => String(b.date).localeCompare(String(a.date)));
  } catch (e) { return []; }
}

function recordDailyLocalBackup() {
  try {
    const today = getLocalTodayDateStr();
    const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.35";
    let list = getLocalDailyBackups();
    const snapshot = {
      date: today, savedAt: new Date().toISOString(), version: ver,
      data: { version: ver, exportedAt: new Date().toISOString(), stats: state.stats, lessons: state.lessons, questionsPerRound: state.questionsPerRound, calibration: state.calibration }
    };
    const existingIdx = list.findIndex(b => b.date === today);
    if (existingIdx >= 0) list[existingIdx] = snapshot; else list.unshift(snapshot);
    list.sort((a, b) => String(b.date).localeCompare(String(a.date)));
    if (list.length > 14) list = list.slice(0, 14);
    while (list.length > 0) {
      try { localStorage.setItem(DAILY_BACKUP_STORAGE_KEY, JSON.stringify(list)); break; }
      catch (quotaErr) { if (list.length <= 1) break; list.pop(); }
    }
  } catch (e) {}
}

function getStoredApprovedLessonIds() {
  try { const raw = localStorage.getItem("akademia_approved_lessons_v1"); const p = raw ? JSON.parse(raw) : []; return Array.isArray(p) ? p : []; } catch (e) { return []; }
}
function getStoredHiddenLessonIds() {
  try { const raw = localStorage.getItem("akademia_hidden_lessons_v1"); const p = raw ? JSON.parse(raw) : []; return Array.isArray(p) ? p : []; } catch (e) { return []; }
}
function persistApprovedLessonIds(idsArr) {
  const unique = Array.from(new Set((idsArr || []).filter(Boolean)));
  state.approvedLessonIds = unique; state.stats.approvedLessonIds = unique;
  try { localStorage.setItem("akademia_approved_lessons_v1", JSON.stringify(unique)); } catch (e) {}
}
function persistHiddenLessonIds(idsArr) {
  const unique = Array.from(new Set((idsArr || []).filter(Boolean)));
  state.hiddenLessonIds = unique; state.stats.hiddenLessonIds = unique;
  try { localStorage.setItem("akademia_hidden_lessons_v1", JSON.stringify(unique)); } catch (e) {}
}

function applyApprovedLessonsPersistence(lessonsArr) {
  const hiddenSet = new Set([...(state.hiddenLessonIds || []), ...((state.stats && state.stats.hiddenLessonIds) || []), ...getStoredHiddenLessonIds()]);
  const approvedSet = new Set([...(state.approvedLessonIds || []), ...((state.stats && state.stats.approvedLessonIds) || []), ...getStoredApprovedLessonIds()]);
  hiddenSet.forEach(id => approvedSet.delete(id));
  persistApprovedLessonIds(Array.from(approvedSet));
  persistHiddenLessonIds(Array.from(hiddenSet));
  (lessonsArr || []).forEach(l => {
    if (!l || !l.id) return;
    if (hiddenSet.has(l.id)) l.testOnly = true;
    else if (approvedSet.has(l.id) && l.testOnly) delete l.testOnly;
    if (Array.isArray(l.items)) {
      l.items.forEach(it => { if (approvedSet.has(`${l.id}::${(it.en || "").toLowerCase()}`) && it.testOnly) delete it.testOnly; });
    }
  });
}

function normalizePancakesIconsInLessons(lessonsArr) {
  (lessonsArr || []).forEach(lesson => {
    if (!lesson || !Array.isArray(lesson.items)) return;
    lesson.items.forEach(it => normalizeCustomIconForWord(it, false));
  });
}
normalizePancakesIconsInLessons(state.lessons);

function isLegacyDuplicateLesson(cl) {
  if (!cl) return true;
  if (["shop", "shop_lesson", "bakery"].includes(cl.id)) return true;
  return String(cl.title || "").toLowerCase().includes("sklep i zakupy");
}

function isEffectiveIgorMode(lessonIdOverride = null) {
  const activeLid = lessonIdOverride || state.currentLessonId;
  const eqList = Array.isArray(state.equalizedLessonsForIgor)
    ? state.equalizedLessonsForIgor
    : ((state.stats && Array.isArray(state.stats.equalizedLessonsForIgor)) ? state.stats.equalizedLessonsForIgor : []);

  if (activeLid && eqList.includes(activeLid)) return false;
  if (state.profile === "duel" || state.isCoopDragonMode || state.isRobotBossMode) {
    const slotPlayer = getBattleSlotPlayer(state.duelTurn === "hubert" ? "hubert" : "igor");
    return slotPlayer.level === "igor";
  }
  if (state.profile === "igor") return true;
  if (state.profile === "tata" && state.tataPreviewAsIgor) return true;
  return false;
}

function toggleTataPreviewAge() {
  if (state.profile !== "tata") return;
  state.tataPreviewAsIgor = !state.tataPreviewAsIgor;
  playEffect("beep");
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  if (state.currentLessonId && typeof startLesson === "function" &&
      !["grand_exam", "hard_words_training", "dragon_coop", "dragon_solo", "robot_boss", "quick_daily_training"].includes(state.currentLessonId)) {
    startLesson(state.currentLessonId, state.currentSubMode);
  } else if (typeof showLessonMenu === "function") {
    showLessonMenu();
  }
}

function getAvatarCalibration() {
  if (typeof state !== "undefined" && state && state.calibration) return state.calibration;
  return loadInitialCalibrationFromStorage();
}
function saveAvatarCalibration(cal) {
  state.calibration = mergeCalibrationWithDefaults(cal);
  state.stats.calibration = state.calibration;
  try { localStorage.setItem("akademia_avatar_calib_v4", JSON.stringify(state.calibration)); } catch (e) {}
  saveCloudData();
}
function areNewFeaturesActive() { return true; }

function loadCloudData() {
  let localStatsCache = null, localLessonsCache = null;
  try {
    const localSaved = localStorage.getItem("akademia_save_v14") || localStorage.getItem("akademia_save_v12") || localStorage.getItem("akademia_save_v10");
    if (localSaved) {
      const parsed = JSON.parse(localSaved);
      if (parsed.stats) {
        localStatsCache = parsed.stats;
        state.stats.igor = ensurePlayerStructure(parsed.stats.igor);
        state.stats.hubert = ensurePlayerStructure(parsed.stats.hubert);
        state.stats.tata = ensurePlayerStructure(parsed.stats.tata);
        if (Array.isArray(parsed.stats.stickers)) state.stats.stickers = parsed.stats.stickers;
        if (Array.isArray(parsed.stats.approvedLessonIds)) persistApprovedLessonIds(parsed.stats.approvedLessonIds);
        if (Array.isArray(parsed.stats.hiddenLessonIds)) persistHiddenLessonIds(parsed.stats.hiddenLessonIds);
        if (parsed.stats.lessonVisibilityUpdatedAt) state.lessonVisibilityUpdatedAt = Number(parsed.stats.lessonVisibilityUpdatedAt) || 0;
        if (Array.isArray(parsed.stats.equalizedLessonsForIgor)) state.equalizedLessonsForIgor = parsed.stats.equalizedLessonsForIgor;
        if (typeof parsed.stats.fortuneWheelPublishedForKids === "boolean") state.fortuneWheelPublishedForKids = parsed.stats.fortuneWheelPublishedForKids;
        if (typeof parsed.stats.v16PublishedForKids === "boolean") state.v16PublishedForKids = parsed.stats.v16PublishedForKids;
        if (parsed.stats.calibration) state.calibration = mergeCalibrationWithDefaults(parsed.stats.calibration);
      }
      if (Array.isArray(parsed.lessons)) localLessonsCache = parsed.lessons;
      if (parsed.calibration) state.calibration = mergeCalibrationWithDefaults(parsed.calibration);
      if (parsed.questionsPerRound) state.questionsPerRound = parseInt(parsed.questionsPerRound) || 8;
    }
  } catch (e) {}

  const sep = GAS_API_URL.includes("?") ? "&" : "?";
  fetch(`${GAS_API_URL}${sep}t=${Date.now()}`, { cache: "no-store" })
    .then(res => res.json())
    .then(data => {
      if (data.stats) {
        const pStats = JSON.parse(data.stats);
        state.stats.igor = mergePlayerProgressSafe(localStatsCache && localStatsCache.igor, pStats.igor);
        state.stats.hubert = mergePlayerProgressSafe(localStatsCache && localStatsCache.hubert, pStats.hubert);
        state.stats.tata = mergePlayerProgressSafe(localStatsCache && localStatsCache.tata, pStats.tata);
        const localStickers = (localStatsCache && Array.isArray(localStatsCache.stickers)) ? localStatsCache.stickers : [];
        const cloudStickers = Array.isArray(pStats.stickers) ? pStats.stickers : [];
        state.stats.stickers = Array.from(new Set([...localStickers, ...cloudStickers]));

        const localVisTs = Number(state.lessonVisibilityUpdatedAt) || 0;
        const cloudVisTs = Number(pStats.lessonVisibilityUpdatedAt) || 0;
        const cloudApproved = Array.isArray(pStats.approvedLessonIds) ? pStats.approvedLessonIds : [];
        const cloudHidden = Array.isArray(pStats.hiddenLessonIds) ? pStats.hiddenLessonIds : [];

        if (cloudVisTs > localVisTs) {
          state.lessonVisibilityUpdatedAt = cloudVisTs;
          persistApprovedLessonIds(cloudApproved); persistHiddenLessonIds(cloudHidden);
        } else if (localVisTs > cloudVisTs) {
          persistApprovedLessonIds(state.approvedLessonIds); persistHiddenLessonIds(state.hiddenLessonIds);
        } else {
          persistApprovedLessonIds([...state.approvedLessonIds, ...cloudApproved, ...getStoredApprovedLessonIds()]);
          persistHiddenLessonIds([...state.hiddenLessonIds, ...cloudHidden, ...getStoredHiddenLessonIds()]);
        }

        const cloudEq = Array.isArray(pStats.equalizedLessonsForIgor) ? pStats.equalizedLessonsForIgor : [];
        state.equalizedLessonsForIgor = Array.from(new Set([...(state.equalizedLessonsForIgor || []), ...cloudEq]));

        if (typeof pStats.fortuneWheelPublishedForKids === "boolean") {
          state.fortuneWheelPublishedForKids = pStats.fortuneWheelPublishedForKids;
          try { localStorage.setItem("akademia_fw_published_v1", pStats.fortuneWheelPublishedForKids ? "true" : "false"); } catch (err) {}
        }
        if (typeof pStats.v16PublishedForKids === "boolean") {
          state.v16PublishedForKids = pStats.v16PublishedForKids;
          try { localStorage.setItem("akademia_v16_published_v1", pStats.v16PublishedForKids ? "true" : "false"); } catch (err) {}
        }
        if (pStats.calibration) {
          state.calibration = mergeCalibrationWithDefaults(pStats.calibration);
          state.stats.calibration = state.calibration;
          try { localStorage.setItem("akademia_avatar_calib_v4", JSON.stringify(state.calibration)); } catch (err) {}
        }
      }

      const mergeLessonLists = (incomingLessons) => {
        if (!Array.isArray(incomingLessons)) return;
        const baseIds = FULL_LESSONS_DATABASE.map(l => l.id);
        incomingLessons.forEach(cl => {
          if (isLegacyDuplicateLesson(cl)) return;
          if (baseIds.includes(cl.id)) {
            const target = state.lessons.find(l => l.id === cl.id);
            if (target && Array.isArray(cl.items)) {
              const knownEn = new Set(target.items.map(x => x.en.toLowerCase()));
              cl.items.forEach(it => { if (!knownEn.has(it.en.toLowerCase())) target.items.push(it); });
            }
          } else {
            const existingCustom = state.lessons.find(l => l.id === cl.id);
            if (!existingCustom) state.lessons.push(cl);
            else if (!cl.testOnly && existingCustom.testOnly) delete existingCustom.testOnly;
          }
        });
      };

      state.lessons = JSON.parse(JSON.stringify(FULL_LESSONS_DATABASE));
      if (localLessonsCache) mergeLessonLists(localLessonsCache);
      if (data.lessons) mergeLessonLists(JSON.parse(data.lessons));

      applyApprovedLessonsPersistence(state.lessons);
      normalizePancakesIconsInLessons(state.lessons);

      if (data.questionsPerRound) state.questionsPerRound = parseInt(data.questionsPerRound) || 8;
      cloudSyncReady = true;
      saveCloudData();
      if (typeof updateHeaderUI === "function") updateHeaderUI();
      if (state.profile && typeof showLessonMenu === "function") showLessonMenu();
      else if (typeof showStartScreen === "function") showStartScreen();
    })
    .catch(err => {
      console.error("Błąd pobierania danych:", err);
      applyApprovedLessonsPersistence(state.lessons);
      normalizePancakesIconsInLessons(state.lessons);
      cloudSyncReady = true;
      recordDailyLocalBackup();
      if (typeof updateHeaderUI === "function") updateHeaderUI();
      if (state.profile && typeof showLessonMenu === "function") showLessonMenu();
      else if (typeof showStartScreen === "function") showStartScreen();
    });
}

function saveCloudData() {
  state.stats.featuresPublishedForKids = true;
  state.stats.fortuneWheelPublishedForKids = isFortuneWheelPublishedForKids();
  state.stats.v16PublishedForKids = isV16PublishedForKids();
  state.stats.approvedLessonIds = Array.from(new Set([...(state.approvedLessonIds || []), ...getStoredApprovedLessonIds()]));
  state.stats.hiddenLessonIds = Array.from(new Set([...(state.hiddenLessonIds || []), ...getStoredHiddenLessonIds()]));
  state.stats.lessonVisibilityUpdatedAt = Number(state.lessonVisibilityUpdatedAt) || 0;
  state.stats.equalizedLessonsForIgor = Array.isArray(state.equalizedLessonsForIgor) ? state.equalizedLessonsForIgor : [];
  state.stats.calibration = state.calibration;
  try {
    const serialized = JSON.stringify({ stats: state.stats, lessons: state.lessons, questionsPerRound: state.questionsPerRound, calibration: state.calibration });
    localStorage.setItem("akademia_save_v14", serialized);
    localStorage.setItem("akademia_save_v12", serialized);
  } catch (e) {}

  recordDailyLocalBackup();
  if (!cloudSyncReady) return;
  const payload = {
    action: "save", dailyBackupDate: getLocalTodayDateStr(),
    version: typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.35",
    data: { stats: state.stats, calibration: state.calibration, lessons: state.lessons, questionsPerRound: state.questionsPerRound }
  };
  fetch(GAS_API_URL, { method: "POST", body: JSON.stringify(payload), headers: { "Content-Type": "text/plain;charset=utf-8" } })
    .catch(err => console.error("Błąd zapisu:", err));
}

function updateDailyStreakForPlayer(profKey) {
  const p = state.stats[profKey];
  if (!p) return;
  const today = getLocalTodayDateStr();
  if (p.lastPlayDate === today) return;
  if (!p.lastPlayDate) p.streakDays = 1;
  else {
    const diffDays = Math.round((new Date(today) - new Date(p.lastPlayDate)) / (1000 * 60 * 60 * 24));
    p.streakDays = diffDays === 1 ? (p.streakDays || 1) + 1 : (diffDays > 1 ? 1 : p.streakDays);
  }
  p.lastPlayDate = today;
}
