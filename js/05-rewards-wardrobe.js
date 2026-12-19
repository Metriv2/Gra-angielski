/* ============================================================================
   PLIK: js/05-rewards-wardrobe.js (CZĘŚĆ 1/2)
   BAZA 131 PRZEBRAŃ, TŁUMACZENIA PL, ZESTAWY, NAKLEJKA OBOK AWATARA I ULUBIONY STRÓJ
   ============================================================================ */

const OUTFITS_DB = {
  bronze: {
    head: [
      "cap_black.png", "cap_blue.png", "cap_green.png", "cap_orange.png",
      "cap_purple.png", "cap_red.png", "cap_white.png", "cap_yellow.png"
    ],
    torso: [
      "shirt_black.png", "shirt_blue.png", "shirt_green.png", "shirt_pink.png",
      "shirt_red.png", "shirt_white.png", "shirt_yellow.png"
    ],
    legs: [
      "jeans_black.png", "jeans_blue.png", "jeans_braun.png", "jeans_green.png",
      "jeans_orange.png", "jeans_red.png", "jeans_seledin.png", "jeans_yellow.png",
      "short_black.png", "short_blue.png", "short_green.png", "short_pink.png",
      "short_red.png", "short_white.png", "short_yellow.png"
    ]
  },
  silver: {
    head: [
      "cap_bastetball.png", "cap_batman.png", "cap_captain.png", "cap_cat.png",
      "cap_handball.png", "cap_pigeon.png", "cap_pikachu.png", "cap_pokeball.png",
      "cap_poop.png", "cap_pterodactyl.png", "cap_soccer.png", "cap_superman.png",
      "cap_T-Rex.png", "cap_volleyball.png"
    ],
    torso: [
      "shirt_basktetball.png", "shirt_batman.png", "shirt_captain.png", "shirt_cat.png",
      "shirt_handball.png", "shirt_pigeon.png", "shirt_pikachu.png", "shirt_pobeball.png",
      "shirt_poop.png", "shirt_pterodactyl.png", "shirt_soccer.png", "shirt_superman.png",
      "shirt_T-Rex.png", "shirt_volleyball.png"
    ],
    legs: [
      "pants_basketball.png", "pants_batman.png", "pants_captain.png", "pants_cat.png",
      "pants_handball.png", "pants_pigeon.png", "pants_pikachu.png", "pants_pokeball.png",
      "pants_poop.png", "pants_pterodactyl.png", "pants_soccer.png", "pants_superman.png",
      "pants_volleyball.png", "pants-T-Rex.png",
      "shorts_basketball.png", "shorts_batman.png", "shorts_captain.png", "shorts_cat.png",
      "shorts_handball.png", "shorts_pigeon.png", "shorts_pikachu.png", "shorts_pokeball.png",
      "shorts_poop.png", "shorts_pterodactyl.png", "shorts_soccer.png", "shorts_superman.png",
      "shorts_T-Rex.png", "shorts_volleyball.png"
    ]
  },
  gold: {
    head: [
      "cap_barcelona.png", "cap_hot-dog.png", "cap_paramedic.png", "cap_poland.png",
      "cap_police.png", "cap_soldier.png", "helmet_astronaut.png", "helmet_commando.png",
      "helmet_cyberdragon.png", "helmet_diver.png", "helmet_electrician.png",
      "helmet_firefighter.png", "helmet_knight.png", "mask_batman.png", "mask_skeleton.png"
    ],
    torso: [
      "armor_batman.png", "armor_cyberdragon.png", "armor_knight.png",
      "jacket_diver.png", "jacket_electician.png", "jacket_firefighter.png", "jacket_paramedic.png",
      "shirt_barcelona.png", "shirt_commando.png", "shirt_poland.png", "shirt_police.png",
      "shirt_soldier.png", "suit_astronaut.png", "suit_hot-dog.png", "suit_skeleton.png"
    ],
    legs: [
      "pants_austronaut.png", "pants_barcelona.png", "pants_batman2.png", "pants_commando.png",
      "pants_cyberdragon.png", "pants_diver.png", "pants_electrician.png", "pants_firefighter.png",
      "pants_hot-dog.png", "pants_knight.png", "pants_paramedic.png", "pants_poland.png",
      "pants_police.png", "pants_skeleton.png", "pants_soldier.png"
    ]
  }
};

const OUTFIT_TYPES_PL = {
  cap:    { gender: "f", nom: "czapka",   acc: "czapkę" },
  shirt:  { gender: "f", nom: "koszulka", acc: "koszulkę" },
  jacket: { gender: "f", nom: "kurtka",   acc: "kurtkę" },
  mask:   { gender: "f", nom: "maska",    acc: "maskę" },
  armor:  { gender: "f", nom: "zbroja",   acc: "zbroję" },
  helmet: { gender: "m", nom: "hełm",     acc: "hełm" },
  suit:   { gender: "m", nom: "strój",    acc: "strój" },
  jeans:  { gender: "p", nom: "dżinsy",   acc: "dżinsy" },
  short:  { gender: "p", nom: "spodenki", acc: "spodenki" },
  shorts: { gender: "p", nom: "spodenki", acc: "spodenki" },
  pants:  { gender: "p", nom: "spodnie",  acc: "spodnie" }
};

const OUTFIT_COLORS_PL = {
  black:     { fNom: "Czarna",       fAcc: "czarną",       mNom: "Czarny",       mAcc: "czarny",       pNom: "Czarne",       pAcc: "czarne" },
  blue:      { fNom: "Niebieska",    fAcc: "niebieską",    mNom: "Niebieski",    mAcc: "niebieski",    pNom: "Niebieskie",   pAcc: "niebieskie" },
  green:     { fNom: "Zielona",      fAcc: "zieloną",      mNom: "Zielony",      mAcc: "zielony",      pNom: "Zielone",      pAcc: "zielone" },
  orange:    { fNom: "Pomarańczowa", fAcc: "pomarańczową", mNom: "Pomarańczowy", mAcc: "pomarańczowy", pNom: "Pomarańczowe", pAcc: "pomarańczowe" },
  purple:    { fNom: "Fioletowa",    fAcc: "fioletową",    mNom: "Fioletowy",    mAcc: "fioletowy",    pNom: "Fioletowe",    pAcc: "fioletowe" },
  red:       { fNom: "Czerwona",     fAcc: "czerwoną",     mNom: "Czerwony",     mAcc: "czerwony",     pNom: "Czerwone",     pAcc: "czerwone" },
  white:     { fNom: "Biała",        fAcc: "białą",        mNom: "Biały",        mAcc: "biały",        pNom: "Białe",        pAcc: "białe" },
  yellow:    { fNom: "Żółta",        fAcc: "żółtą",        mNom: "Żółty",        mAcc: "żółty",        pNom: "Żółte",        pAcc: "żółte" },
  pink:      { fNom: "Różowa",       fAcc: "różową",       mNom: "Różowy",       mAcc: "różowy",       pNom: "Różowe",       pAcc: "różowe" },
  brown:     { fNom: "Brązowa",      fAcc: "brązową",      mNom: "Brązowy",      mAcc: "brązowy",      pNom: "Brązowe",      pAcc: "brązowe" },
  braun:     { fNom: "Brązowa",      fAcc: "brązową",      mNom: "Brązowy",      mAcc: "brązowy",      pNom: "Brązowe",      pAcc: "brązowe" },
  seledin:   { fNom: "Seledynowa",   fAcc: "seledynową",   mNom: "Seledynowy",   mAcc: "seledynowy",   pNom: "Seledynowe",   pAcc: "seledynowe" },
  grey:      { fNom: "Szara",        fAcc: "szarą",        mNom: "Szary",        mAcc: "szary",        pNom: "Szare",        pAcc: "szare" },
  gray:      { fNom: "Szara",        fAcc: "szarą",        mNom: "Szary",        mAcc: "szary",        pNom: "Szare",        pAcc: "szare" },
  gold:      { fNom: "Złota",        fAcc: "złotą",        mNom: "Złoty",        mAcc: "złoty",        pNom: "Złote",        pAcc: "złote" },
  silver:    { fNom: "Srebrna",      fAcc: "srebrną",      mNom: "Srebrny",      mAcc: "srebrny",      pNom: "Srebrne",      pAcc: "srebrne" }
};

const OUTFIT_THEMES_PL = {
  basketball:  "do koszykówki",
  handball:    "do piłki ręcznej",
  soccer:      "do piłki nożnej",
  football:    "do piłki nożnej",
  volleyball:  "do siatkówki",
  batman:      "Batmana",
  captain:     "Kapitana Ameryki",
  cat:         "z kotkiem",
  pigeon:      "z gołębiem",
  pikachu:     "z Pikachu",
  pokeball:    "z Pokeballem",
  poop:        "z kupką",
  pterodactyl: "z pterodaktylem",
  superman:    "Supermana",
  "t-rex":     "z Tyranozaurem",
  trex:        "z Tyranozaurem",
  barcelona:   "Barcelony",
  "hot-dog":   "hot-doga",
  hotdog:      "hot-doga",
  paramedic:   "ratownika medycznego",
  poland:      "Polski",
  police:      "policjanta",
  soldier:     "żołnierza",
  astronaut:   "kosmonauty",
  commando:    "komandosa",
  cyberdragon: "cybersmoka",
  diver:       "nurka",
  electrician: "elektryka",
  firefighter: "strażaka",
  knight:      "rycerza",
  skeleton:    "szkieletu",
  pirate:      "pirata",
  ninja:       "ninja",
  viking:      "wikinga",
  robot:       "robota",
  dragon:      "ze smokiem",
  dino:        "z dinozaurem",
  shark:       "z rekinem",
  tiger:       "z tygrysem",
  lion:        "z lwem",
  rocket:      "z rakietą",
  pilot:       "pilota",
  chef:        "kucharza",
  cowboy:      "kowboja",
  king:        "króla",
  wizard:      "czarodzieja",
  superhero:   "superbohatera",
  spiderman:   "Spidermana"
};

const OUTFIT_SET_LABELS_PL = {
  firefighter: { name: "Strażak",          icon: "🧑‍🚒" },
  police:      { name: "Policjant",        icon: "👮" },
  astronaut:   { name: "Kosmonauta",       icon: "👨‍🚀" },
  knight:      { name: "Rycerz",           icon: "🛡️" },
  batman:      { name: "Batman",           icon: "🦇" },
  cyberdragon: { name: "Cybersmok",        icon: "🐉" },
  commando:    { name: "Komandos",         icon: "🪖" },
  diver:       { name: "Nurek",            icon: "🤿" },
  electrician: { name: "Elektryk",         icon: "⚡" },
  paramedic:   { name: "Ratownik",         icon: "🚑" },
  skeleton:    { name: "Szkielet",         icon: "💀" },
  soldier:     { name: "Żołnierz",         icon: "🎖️" },
  "hot-dog":   { name: "Hot-Dog",          icon: "🌭" },
  poland:      { name: "Reprezentacja PL", icon: "🇵🇱" },
  barcelona:   { name: "Barcelona",        icon: "⚽" },
  superman:    { name: "Superman",         icon: "🦸" },
  captain:     { name: "Kapitan Ameryka",  icon: "🛡️" },
  pikachu:     { name: "Pikachu",          icon: "⚡" },
  pokeball:    { name: "Pokeball",         icon: "🔴" },
  "t-rex":     { name: "Tyranozaur",       icon: "🦖" },
  pterodactyl: { name: "Pterodaktyl",      icon: "🦅" },
  cat:         { name: "Kotek",            icon: "🐱" },
  pigeon:      { name: "Gołąb",            icon: "🐦" },
  poop:        { name: "Śmieszna Kupka",   icon: "💩" },
  basketball:  { name: "Koszykarz",        icon: "🏀" },
  soccer:      { name: "Piłkarz",          icon: "⚽" },
  volleyball:  { name: "Siatkarz",         icon: "🏐" },
  handball:    { name: "Piłka ręczna",     icon: "🤾" },
  black:       { name: "Czarny komplet",   icon: "⚫" },
  blue:        { name: "Niebieski komplet",icon: "🔵" },
  green:       { name: "Zielony komplet",  icon: "🟢" },
  red:         { name: "Czerwony komplet", icon: "🔴" },
  white:       { name: "Biały komplet",    icon: "⚪" },
  yellow:      { name: "Żółty komplet",    icon: "🟡" }
};

window._wardrobeSetPickerOpen = false;
window._lastEquippedSetKey = "";

function getStringEditDistance(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0));
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[m][n];
}

function findBestOutfitDictKey(key, dictObj) {
  if (dictObj[key]) return key;
  if (key.length < 5) return null;
  const maxDist = key.length >= 7 ? 2 : 1;
  let bestKey = null;
  let bestDist = maxDist + 1;
  Object.keys(dictObj).forEach(candidate => {
    if (Math.abs(candidate.length - key.length) > maxDist) return;
    const d = getStringEditDistance(key, candidate);
    if (d < bestDist) {
      bestDist = d;
      bestKey = candidate;
    }
  });
  return bestKey;
}

function findBestOutfitDictMatch(key, dictObj) {
  const k = findBestOutfitDictKey(key, dictObj);
  return k ? dictObj[k] : null;
}

function capitalizeFirstPl(str) {
  return str ? str.charAt(0).toUpperCase() + str.slice(1) : "";
}

function getCanonicalOutfitTheme(srcOrName) {
  const rawBase = String(srcOrName || "").split("/").pop().replace(/\.png$/i, "");
  const clean = rawBase.toLowerCase();
  const match = clean.match(/^(cap|shirt|jacket|mask|armor|helmet|suit|jeans|shorts|short|pants)[_-](.+)$/);
  if (!match) return "";
  const rawTheme = match[2].replace(/\d+$/, "").replace(/_/g, "-");
  if (rawTheme === "braun") return "brown";
  const matchedTheme = findBestOutfitDictKey(rawTheme, OUTFIT_THEMES_PL);
  if (matchedTheme) return matchedTheme;
  const matchedColor = findBestOutfitDictKey(rawTheme, OUTFIT_COLORS_PL);
  if (matchedColor) return matchedColor;
  return rawTheme;
}

function getOutfitPolishInfo(srcOrName) {
  const rawBase = String(srcOrName || "").split("/").pop().replace(/\.png$/i, "");
  const clean = rawBase.toLowerCase();
  const match = clean.match(/^(cap|shirt|jacket|mask|armor|helmet|suit|jeans|shorts|short|pants)[_-](.+)$/);

  if (!match) {
    const fallback = rawBase.replace(/[_-]+/g, " ").trim() || "nowe przebranie";
    return { display: capitalizeFirstPl(fallback), acc: fallback };
  }

  const typeInfo = OUTFIT_TYPES_PL[match[1]];
  const themeKey = match[2].replace(/\d+$/, "").replace(/_/g, "-");

  const colorObj = findBestOutfitDictMatch(themeKey, OUTFIT_COLORS_PL);
  if (colorObj) {
    const adjNom = typeInfo.gender === "f" ? colorObj.fNom : (typeInfo.gender === "m" ? colorObj.mNom : colorObj.pNom);
    const adjAcc = typeInfo.gender === "f" ? colorObj.fAcc : (typeInfo.gender === "m" ? colorObj.mAcc : colorObj.pAcc);
    return {
      display: `${adjNom} ${typeInfo.nom}`,
      acc: `${adjAcc} ${typeInfo.acc}`
    };
  }

  const themePl = findBestOutfitDictMatch(themeKey, OUTFIT_THEMES_PL);
  if (themePl) {
    return {
      display: `${capitalizeFirstPl(typeInfo.nom)} ${themePl}`,
      acc: `${typeInfo.acc} ${themePl}`
    };
  }

  const cleanTheme = themeKey.replace(/-/g, " ");
  return {
    display: `${capitalizeFirstPl(typeInfo.nom)} ${cleanTheme}`,
    acc: `${typeInfo.acc} ${cleanTheme}`
  };
}

function getAvailableCompleteSets(profKey = null) {
  const key = profKey || getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[key]);
  const ownedSet = new Set(p.unlockedItems || []);
  const all131 = getAll131OutfitsFlat();

  const groups = {};
  all131.forEach(item => {
    if (!ownedSet.has(item.src)) return;
    const theme = getCanonicalOutfitTheme(item.src);
    if (!theme) return;
    const groupKey = `${item.tier}::${theme}`;
    if (!groups[groupKey]) {
      groups[groupKey] = { key: groupKey, tier: item.tier, theme, head: [], torso: [], legs: [] };
    }
    groups[groupKey][item.slot].push(item.src);
  });

  const tierPriority = { gold: 0, silver: 1, bronze: 2 };
  const result = [];
  Object.values(groups).forEach(g => {
    if (g.head.length > 0 && g.torso.length > 0 && g.legs.length > 0) {
      const meta = OUTFIT_SET_LABELS_PL[g.theme];
      const baseName = meta ? meta.name : capitalizeFirstPl(g.theme.replace(/-/g, " "));
      const tierSuffix = (g.theme === "batman")
        ? (g.tier === "gold" ? " (Złoty)" : " (Srebrny)")
        : "";
      result.push({
        key: g.key,
        tier: g.tier,
        theme: g.theme,
        name: `${baseName}${tierSuffix}`,
        icon: meta ? meta.icon : (g.tier === "gold" ? "👑" : g.tier === "silver" ? "🥈" : "📦"),
        head: g.head[0],
        torso: g.torso[0],
        legs: g.legs[0]
      });
    }
  });

  result.sort((a, b) => {
    const td = (tierPriority[a.tier] ?? 9) - (tierPriority[b.tier] ?? 9);
    if (td !== 0) return td;
    return a.name.localeCompare(b.name, "pl");
  });

  return result;
}

function randomizeAvatarOutfit() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const all131 = getAll131OutfitsFlat();
  const ownedSet = new Set(p.unlockedItems || []);

  const ownedHead = all131.filter(i => i.slot === "head" && ownedSet.has(i.src));
  const ownedTorso = all131.filter(i => i.slot === "torso" && ownedSet.has(i.src));
  const ownedLegs = all131.filter(i => i.slot === "legs" && ownedSet.has(i.src));
  const ownedPets = (p.memoryAnimals || []).filter(Boolean);

  if (ownedHead.length === 0 && ownedTorso.length === 0 && ownedLegs.length === 0) {
    playEffect("wrong");
    speakSequence([{ lang: "pl", text: "Najpierw otwórz skrzynie z nagrodami, żeby zdobyć pierwsze ubrania do losowania!" }]);
    return;
  }

  const pickOther = (list, currentVal) => {
    if (list.length === 0) return "";
    if (list.length === 1) return list[0].src;
    const filtered = list.filter(x => x.src !== currentVal);
    const pool = filtered.length > 0 ? filtered : list;
    return pool[Math.floor(Math.random() * pool.length)].src;
  };

  if (!p.avatar) p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };
  p.avatar.head = pickOther(ownedHead, p.avatar.head);
  p.avatar.torso = pickOther(ownedTorso, p.avatar.torso);
  p.avatar.legs = pickOther(ownedLegs, p.avatar.legs);
  if (ownedPets.length > 0) {
    const petPool = ownedPets.length > 1 ? ownedPets.filter(id => id !== p.avatar.pet) : ownedPets;
    p.avatar.pet = petPool[Math.floor(Math.random() * petPool.length)];
  }

  state.stats[profKey] = p;
  playEffect("fanfare");
  saveCloudData();
  updateAvatarPreviewWithCalibrator();
  renderAvatarItems();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const partsSpoken = [];
  if (p.avatar.head) partsSpoken.push(getOutfitPolishInfo(p.avatar.head).acc);
  if (p.avatar.torso) partsSpoken.push(getOutfitPolishInfo(p.avatar.torso).acc);
  if (p.avatar.legs) partsSpoken.push(getOutfitPolishInfo(p.avatar.legs).acc);

  if (partsSpoken.length > 0) {
    speakSequence([{ lang: "pl", text: `Ale fajny miks! Wylosowano: ${partsSpoken.join(", ")}!` }]);
  }
}

function equipSpecificOutfitSet(setKey) {
  const profKey = getActiveProfileKey();
  const sets = getAvailableCompleteSets(profKey);
  const target = sets.find(s => s.key === setKey);
  if (!target) return;

  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!p.avatar) p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };
  p.avatar.head = target.head;
  p.avatar.torso = target.torso;
  p.avatar.legs = target.legs;
  window._lastEquippedSetKey = target.key;

  state.stats[profKey] = p;
  playEffect("fanfare");
  saveCloudData();
  updateAvatarPreviewWithCalibrator();
  renderAvatarItems();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  speakSequence([{ lang: "pl", text: `Super! Założyłeś cały zestaw: ${target.name}!` }]);
}

function equipNextCompleteOutfitSet() {
  const profKey = getActiveProfileKey();
  const sets = getAvailableCompleteSets(profKey);

  if (sets.length === 0) {
    playEffect("wrong");
    speakSequence([{ lang: "pl", text: "Jeszcze nie masz kompletu trzech części z tego samego przebrania! Zbieraj skrzynie, a gdy zdobędziesz czapkę, koszulkę i spodnie z jednego zestawu, ten przycisk ubierze Cię jednym kliknięciem!" }]);
    return;
  }

  const p = ensurePlayerStructure(state.stats[profKey]);
  let curIdx = sets.findIndex(s =>
    s.key === window._lastEquippedSetKey ||
    (p.avatar && p.avatar.head === s.head && p.avatar.torso === s.torso && p.avatar.legs === s.legs)
  );
  const nextSet = sets[(curIdx + 1) % sets.length];
  window._wardrobeSetPickerOpen = true;
  equipSpecificOutfitSet(nextSet.key);
}

function equipAvatarSticker(stickerId) {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!p.avatar) p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };

  const nextVal = p.avatar.sticker === stickerId ? "" : stickerId;
  p.avatar.sticker = nextVal;
  state.stats[profKey] = p;
  playEffect(nextVal ? "success" : "beep");
  saveCloudData();
  updateAvatarPreviewWithCalibrator();
  renderAvatarItems();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const stObj = nextVal && typeof STICKER_POOL !== "undefined"
    ? STICKER_POOL.find(s => s.id === nextVal)
    : null;
  if (stObj) {
    speakSequence([{ lang: "pl", text: `Super! Dodano naklejkę obok awatara: ${stObj.name}!` }]);
  }
}

function hasSavedFavoriteOutfit(p) {
  const fav = p && p.favoriteOutfit;
  return Boolean(fav && (fav.head || fav.torso || fav.legs || fav.pet || fav.sticker));
}

function saveFavoriteAvatarOutfit() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const av = p.avatar || {};
  if (!av.head && !av.torso && !av.legs && !av.pet && !av.sticker) {
    playEffect("wrong");
    speakSequence([{ lang: "pl", text: "Najpierw ubierz swojego bohatera lub wybierz zwierzaka, a potem kliknij Zapisz ulubiony!" }]);
    return;
  }
  p.favoriteOutfit = {
    head: av.head || "",
    torso: av.torso || "",
    legs: av.legs || "",
    pet: av.pet || "",
    sticker: av.sticker || ""
  };
  state.stats[profKey] = p;
  playEffect("success");
  saveCloudData();
  updateAvatarPreviewWithCalibrator();
  speakSequence([{ lang: "pl", text: "Zapisano Twój ulubiony strój! Teraz jednym kliknięciem zawsze do niego wrócisz!" }]);
}

function equipFavoriteAvatarOutfit() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!hasSavedFavoriteOutfit(p)) {
    playEffect("wrong");
    speakSequence([{ lang: "pl", text: "Nie masz jeszcze zapisanego ulubionego stroju! Ubierz bohatera tak, jak lubisz najbardziej, i kliknij Zapisz ulubiony!" }]);
    return;
  }
  const fav = p.favoriteOutfit;
  const ownedOutfits = new Set(p.unlockedItems || []);
  const ownedPets = new Set(p.memoryAnimals || []);
  const ownedStickers = new Set(state.stats.stickers || []);

  p.avatar = {
    head: fav.head && ownedOutfits.has(fav.head) ? fav.head : "",
    torso: fav.torso && ownedOutfits.has(fav.torso) ? fav.torso : "",
    legs: fav.legs && ownedOutfits.has(fav.legs) ? fav.legs : "",
    pet: fav.pet && ownedPets.has(fav.pet) ? fav.pet : "",
    sticker: fav.sticker && ownedStickers.has(fav.sticker) ? fav.sticker : ""
  };
  state.stats[profKey] = p;
  playEffect("fanfare");
  saveCloudData();
  updateAvatarPreviewWithCalibrator();
  renderAvatarItems();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  speakSequence([{ lang: "pl", text: "Super! Założono Twój ulubiony strój!" }]);
}

function setWardrobeButtonHighlight(btnId, active) {
  const el = document.getElementById(btnId);
  if (!el) return;
  el.classList.toggle("tutorial-highlight", Boolean(active));
  if (active) {
    el.scrollIntoView({ behavior: "smooth", block: "center" });
  }
}

function runChestShopNewPlaceTour() {
  if (!state.profile || state.profile === "duel") return;
  if (typeof hideModalSilently === "function") {
    hideModalSilently("whatsNewModal");
    hideModalSilently("avatarModal");
  }
  openChestShopModal();

  const kidName = PROFILE_META[getActiveProfileKey()] ? PROFILE_META[getActiveProfileKey()].name : "Bohaterze";
  setTimeout(() => {
    speakSequence([
      {
        lang: "pl",
        text: `Cześć ${kidName}! Witaj w Sklepiku ze Skrzyniami! Klikasz u góry złoty przycisk Skrzynki i masz wszystko od razu przed sobą!`,
        onStart: () => setShopStarsHighlight(true),
        onEnd: () => setShopStarsHighlight(false)
      },
      {
        lang: "pl",
        text: "Tutaj świeci przycisk Sówki: Ile mam gwiazdek i na co wystarczy! Kliknij go w każdej chwili, a powiem Ci, ile brakuje do skrzyń!",
        onStart: () => setWardrobeButtonHighlight("shopAdvisorBtn", true),
        onEnd: () => setWardrobeButtonHighlight("shopAdvisorBtn", false)
      },
      {
        lang: "pl",
        text: "A pod spodem stoją trzy skrzynie: Brązowa za 50, Srebrna za 120 i Złota za 250 gwiazdek!",
        onStart: () => setShopChestHighlight(["bronze", "silver", "gold"]),
        onEnd: () => setShopChestHighlight([])
      }
    ], () => {
      setShopStarsHighlight(false);
      setWardrobeButtonHighlight("shopAdvisorBtn", false);
      setShopChestHighlight([]);
    });
  }, 220);
}

function runWardrobeNewButtonsTour() {
  if (!state.profile || state.profile === "duel") return;
  if (typeof hideModalSilently === "function") {
    hideModalSilently("whatsNewModal");
    hideModalSilently("chestShopModal");
  }

  const avModal = document.getElementById("avatarModal");
  if (avModal && avModal.classList.contains("hidden")) {
    openAvatarModal();
  } else {
    updateAvatarPreviewWithCalibrator();
  }

  const kidName = PROFILE_META[getActiveProfileKey()] ? PROFILE_META[getActiveProfileKey()].name : "Bohaterze";
  setTimeout(() => {
    speakSequence([
      {
        lang: "pl",
        text: `Cześć ${kidName}! Zobacz na magiczne przyciski w Twojej Garderobie!`,
        onStart: () => {
          setWardrobeButtonHighlight("avatarRandomOutfitBtn", false);
          setWardrobeButtonHighlight("avatarFullSetBtn", false);
        }
      },
      {
        lang: "pl",
        text: "Tutaj pod Twoim bohaterem świeci się zielony przycisk z kostką: Wylosuj strój!",
        onStart: () => {
          setWardrobeButtonHighlight("avatarFullSetBtn", false);
          setWardrobeButtonHighlight("avatarRandomOutfitBtn", true);
        },
        onEnd: () => setWardrobeButtonHighlight("avatarRandomOutfitBtn", false)
      },
      {
        lang: "pl",
        text: "A obok świeci fioletowy przycisk: Cały zestaw! Jednym kliknięciem założysz pełny strój!",
        onStart: () => {
          setWardrobeButtonHighlight("avatarRandomOutfitBtn", false);
          setWardrobeButtonHighlight("avatarFullSetBtn", true);
        },
        onEnd: () => setWardrobeButtonHighlight("avatarFullSetBtn", false)
      }
    ], () => {
      setWardrobeButtonHighlight("avatarRandomOutfitBtn", false);
      setWardrobeButtonHighlight("avatarFullSetBtn", false);
    });
  }, 220);
}

function toggleFilenameFirstLetterCase(path) {
  const idx = path.lastIndexOf("/");
  const dir = idx >= 0 ? path.slice(0, idx + 1) : "";
  const file = idx >= 0 ? path.slice(idx + 1) : path;
  if (!file) return path;
  const first = file[0];
  const swapped = first === first.toUpperCase() ? first.toLowerCase() : first.toUpperCase();
  return dir + swapped + file.slice(1);
}

function handleOutfitImgError(imgEl, primarySrc, fallbackSrc) {
  if (!imgEl) return;
  const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.1";
  const attempt = parseInt(imgEl.dataset.retry || "0", 10);

  if (attempt === 0) {
    imgEl.dataset.retry = "1";
    const swappedSrc = toggleFilenameFirstLetterCase(primarySrc);
    if (swappedSrc !== primarySrc) {
      imgEl.src = `${swappedSrc}?v=${ver}`;
      return;
    }
    if (fallbackSrc && fallbackSrc !== primarySrc) {
      imgEl.src = `${fallbackSrc}?v=${ver}`;
      return;
    }
  }

  if (attempt === 1 && fallbackSrc && fallbackSrc !== primarySrc && imgEl.src.indexOf("srebrna/zlota") === -1) {
    imgEl.dataset.retry = "2";
    imgEl.src = `${fallbackSrc}?v=${ver}`;
    return;
  }

  if (attempt < 3) {
    imgEl.dataset.retry = String(attempt + 1);
    setTimeout(() => {
      const sep = primarySrc.includes("?") ? "&" : "?";
      imgEl.src = `${primarySrc}${sep}v=${ver}&r=${attempt + 1}`;
    }, 700 * (attempt + 1));
    return;
  }

  imgEl.style.display = "none";
}
/* ============================================================================
   PLIK: js/05-rewards-wardrobe.js (CZĘŚĆ 2/3)
   ZWIERZAKI, NAKLEJKI, SKLEPIK ZE SKRZYNIAMI ORAZ NOWE ODZNAKI (V16.1)
   ============================================================================ */

const COMPANION_PETS = [
  { id: "p_dog", pl: "Piesek", en: "Dog", icon: "🐶" },
  { id: "p_cat", pl: "Kotek", en: "Cat", icon: "🐱" },
  { id: "p_rabbit", pl: "Królik", en: "Rabbit", icon: "🐰" },
  { id: "p_hamster", pl: "Chomik", en: "Hamster", icon: "🐹" },
  { id: "p_parrot", pl: "Papuga", en: "Parrot", icon: "🦜" },
  { id: "p_fish", pl: "Rybka", en: "Fish", icon: "🐠" },
  { id: "p_turtle", pl: "Żółwik", en: "Turtle", icon: "🐢" },
  { id: "p_mouse", pl: "Myszka", en: "Mouse", icon: "🐭" },
  { id: "p_canary", pl: "Kanarek", en: "Canary", icon: "🐤" },
  { id: "p_guinea", pl: "Świnka morska", en: "Guinea pig", icon: "🐹" },
  { id: "p_cow", pl: "Krówka", en: "Cow", icon: "🐮" },
  { id: "p_pig", pl: "Świnka", en: "Pig", icon: "🐷" },
  { id: "p_horse", pl: "Konik", en: "Horse", icon: "🐴" },
  { id: "p_sheep", pl: "Owieczka", en: "Sheep", icon: "🐑" },
  { id: "p_goat", pl: "Kózka", en: "Goat", icon: "🐐" },
  { id: "p_chicken", pl: "Kurka", en: "Chicken", icon: "🐔" },
  { id: "p_duck", pl: "Kaczuszka", en: "Duck", icon: "🦆" },
  { id: "p_goose", pl: "Gąska", en: "Goose", icon: "🪿" },
  { id: "p_turkey", pl: "Indyk", en: "Turkey", icon: "🦃" },
  { id: "p_donkey", pl: "Osiołek", en: "Donkey", icon: "🫏" },
  { id: "p_bear", pl: "Miś", en: "Bear", icon: "🐻" },
  { id: "p_wolf", pl: "Wilk", en: "Wolf", icon: "🐺" },
  { id: "p_fox", pl: "Lisek", en: "Fox", icon: "🦊" },
  { id: "p_boar", pl: "Dzik", en: "Boar", icon: "🐗" },
  { id: "p_deer", pl: "Jeleń", en: "Deer", icon: "🦌" },
  { id: "p_owl", pl: "Sówka", en: "Owl", icon: "🦉" },
  { id: "p_squirrel", pl: "Wiewiórka", en: "Squirrel", icon: "🐿️" },
  { id: "p_hedgehog", pl: "Jeżyk", en: "Hedgehog", icon: "🦔" },
  { id: "p_badger", pl: "Borsuk", en: "Badger", icon: "🦡" },
  { id: "p_frog", pl: "Żabka", en: "Frog", icon: "🐸" },
  { id: "p_lion", pl: "Lew", en: "Lion", icon: "🦁" },
  { id: "p_tiger", pl: "Tygrysek", en: "Tiger", icon: "🐯" },
  { id: "p_elephant", pl: "Słonik", en: "Elephant", icon: "🐘" },
  { id: "p_monkey", pl: "Małpka", en: "Monkey", icon: "🐵" },
  { id: "p_giraffe", pl: "Żyrafa", en: "Giraffe", icon: "🦒" },
  { id: "p_zebra", pl: "Zebra", en: "Zebra", icon: "🦓" },
  { id: "p_hippo", pl: "Hipopotam", en: "Hippo", icon: "🦛" },
  { id: "p_rhino", pl: "Nosorożec", en: "Rhino", icon: "🦏" },
  { id: "p_croc", pl: "Krokodyl", en: "Crocodile", icon: "🐊" },
  { id: "p_snake", pl: "Wąż", en: "Snake", icon: "🐍" },
  { id: "p_dragon", pl: "Smoczek", en: "Dragon", icon: "🐲" },
  { id: "p_unicorn", pl: "Jednorożec", en: "Unicorn", icon: "🦄" },
  { id: "p_alien", pl: "Kosmita", en: "Alien", icon: "👽" },
  { id: "p_ghost", pl: "Duszek", en: "Ghost", icon: "👻" },
  { id: "p_robot", pl: "Robot", en: "Robot", icon: "🤖" },
  { id: "p_monster", pl: "Stworek", en: "Monster", icon: "👾" },
  { id: "p_fairy", pl: "Wróżka", en: "Fairy", icon: "🧚" },
  { id: "p_troll", pl: "Troll", en: "Troll", icon: "🧌" },
  { id: "p_phoenix", pl: "Feniks", en: "Phoenix", icon: "🐦‍🔥" },
  { id: "p_genie", pl: "Dżin", en: "Genie", icon: "🧞" }
];

const PET_FOOD_POOL = [
  { id: "food_apple",      pl: "Jabłko",     en: "Apple",      icon: "🍎" },
  { id: "food_banana",     pl: "Banan",      en: "Banana",     icon: "🍌" },
  { id: "food_pear",       pl: "Gruszka",    en: "Pear",       icon: "🍐" },
  { id: "food_strawberry", pl: "Truskawka",  en: "Strawberry", icon: "🍓" },
  { id: "food_watermelon", pl: "Arbuz",      en: "Watermelon", icon: "🍉" },
  { id: "food_grapes",     pl: "Winogrona",  en: "Grapes",     icon: "🍇" },
  { id: "food_cherry",     pl: "Wiśnia",     en: "Cherry",     icon: "🍒" },
  { id: "food_carrot",     pl: "Marchewka",  en: "Carrot",     icon: "🥕" },
  { id: "food_tomato",     pl: "Pomidor",    en: "Tomato",     icon: "🍅" },
  { id: "food_broccoli",   pl: "Brokuł",     en: "Broccoli",   icon: "🥦" },
  { id: "food_corn",       pl: "Kukurydza",  en: "Corn",       icon: "🌽" },
  { id: "food_cucumber",   pl: "Ogórek",     en: "Cucumber",   icon: "🥒" },
  { id: "food_honey",      pl: "Miód",       en: "Honey",      icon: "🍯" }
];

const STICKER_CATEGORIES = [
  { id: "all",       name: "Wszystkie",  icon: "🎁" },
  { id: "animals",   name: "Zwierzęta",  icon: "🦁" },
  { id: "dinos",     name: "Dinozaury",  icon: "🦖" },
  { id: "vehicles",  name: "Pojazdy",    icon: "🚒" },
  { id: "space",     name: "Kosmos",     icon: "🚀" },
  { id: "sport",     name: "Sport",      icon: "⚽" },
  { id: "fruits",    name: "Owoce",      icon: "🍓" },
  { id: "veggies",   name: "Warzywa",    icon: "🥕" },
  { id: "sweets",    name: "Słodycze",   icon: "🍩" },
  { id: "nature",    name: "Natura",     icon: "🌈" },
  { id: "magic",     name: "Magia",      icon: "👑" }
];

const STICKER_POOL = (() => {
  const defs = [
    { cat: "animals",  prefix: "st_an", suffix: "",   items: [["Lew","🦁"],["Tygrys","🐯"],["Słoń","🐘"],["Żyrafa","🦒"],["Zebra","🦓"],["Małpka","🐒"],["Rekin","🦈"],["Delfin","🐬"],["Sowa","🦉"],["Panda","🐼"]] },
    { cat: "dinos",    prefix: "st_dn", suffix: "",   items: [["Tyranozaur","🦖"],["Brontozaur","🦕"],["Jajo dino","🥚"],["Wulkan","🌋"],["Skamieniałość","🦴"],["Krokodyl","🐊"],["Jaszczurka","🦎"],["Żółw","🐢"],["Smok","🐉"],["Pterodaktyl","🦅"]] },
    { cat: "vehicles", prefix: "st_vh", suffix: "",   items: [["Samochód","🚗"],["Radiowóz","🚓"],["Wóz strażacki","🚒"],["Karetka","🚑"],["Traktor","🚜"],["Pociąg","🚂"],["Samolot","✈️"],["Helikopter","🚁"],["Rower","🚲"],["Statek","🚢"]] },
    { cat: "space",    prefix: "st_sp", suffix: "",   items: [["Rakieta","🚀"],["UFO","🛸"],["Planeta","🪐"],["Ziemia","🌍"],["Księżyc","🌕"],["Gwiazda","⭐"],["Kometa","☄️"],["Astronauta","👨‍🚀"],["Kosmita","👽"],["Teleskop","🔭"]] },
    { cat: "sport",    prefix: "st_sp", suffix: "_s", items: [["Piłka nożna","⚽"],["Koszykówka","🏀"],["Siatkówka","🏐"],["Tenis","🎾"],["Puchar","🏆"],["Złoty medal","🥇"],["Rowerzysta","🚴"],["Deskorolka","🛹"],["Łyżwy","⛸️"],["Boks","🥊"]] },
    { cat: "fruits",   prefix: "st_fr", suffix: "",   items: [["Jabłko","🍎"],["Gruszka","🍐"],["Banan","🍌"],["Truskawka","🍓"],["Arbuz","🍉"],["Winogrona","🍇"],["Wiśnia","🍒"],["Brzoskwinia","🍑"],["Ananas","🍍"],["Pomarańcza","🍊"]] },
    { cat: "veggies",  prefix: "st_vg", suffix: "",   items: [["Marchewka","🥕"],["Pomidor","🍅"],["Ogórek","🥒"],["Brokuł","🥦"],["Kukurydza","🌽"],["Ziemniak","🥔"],["Papryka","🫑"],["Sałata","🥬"],["Cebula","🧅"],["Czosnek","🧄"]] },
    { cat: "sweets",   prefix: "st_sw", suffix: "",   items: [["Lody","🍦"],["Pączek","🍩"],["Ciastko","🍪"],["Tort","🎂"],["Babeczka","🧁"],["Czekolada","🍫"],["Cukierek","🍬"],["Lizak","🍭"],["Naleśniki","🥞"],["Miód","🍯"]] },
    { cat: "nature",   prefix: "st_nt", suffix: "",   items: [["Słońce","☀️"],["Tęcza","🌈"],["Drzewo","🌳"],["Kwiatek","🌻"],["Grzybek","🍄"],["Góra","⛰️"],["Fala","🌊"],["Śnieżynka","❄️"],["Błyskawica","⚡"],["Motyl","🦋"]] },
    { cat: "magic",    prefix: "st_mg", suffix: "",   items: [["Korona","👑"],["Diament","💎"],["Jednorożec","🦄"],["Czarodziej","🧙"],["Różdżka","🪄"],["Zamek","🏰"],["Skrzynia","🎁"],["Tarcza","🛡️"],["Miecz","⚔️"],["Klucz","🗝️"]] }
  ];
  const out = [];
  defs.forEach(g => {
    g.items.forEach((pair, i) => {
      out.push({ id: `${g.prefix}${i + 1}${g.suffix}`, cat: g.cat, name: pair[0], icon: pair[1] });
    });
  });
  return out;
})();

function getActiveProfileKey() {
  if (state.profile === "hubert" || state.profile === "tata") return state.profile;
  if (state.profile === "igor") return "igor";
  if (state.returnProfileAfterBrothers && PROFILE_META[state.returnProfileAfterBrothers]) {
    return state.returnProfileAfterBrothers;
  }
  return "igor";
}

function getActiveProfileLabel() {
  const k = getActiveProfileKey();
  if (k === "hubert") return "HUBERT";
  if (k === "tata") return "TATA (TESTOWY)";
  return "IGOR";
}

function setShopChestHighlight(tiersArr) {
  let scrolled = false;
  ["bronze", "silver", "gold"].forEach(t => {
    const el = document.getElementById(`avatarShopChest_${t}`);
    if (el) {
      const active = Array.isArray(tiersArr) && tiersArr.includes(t);
      el.classList.toggle("tutorial-highlight", active);
      if (active && !scrolled) {
        scrolled = true;
        el.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }
  });
}

function setShopStarsHighlight(on) {
  const sb = document.getElementById("avatarShopStarsBadge");
  if (sb) sb.classList.toggle("tutorial-highlight", Boolean(on));
}

function getAvatarShoppingAdvisorSummary(profKey = null) {
  const key = profKey || getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[key]);
  const kidName = PROFILE_META[key] ? PROFILE_META[key].name : "Bohaterze";
  const stars = p.stars || 0;

  let canBuyText = "";
  let missingText = "";

  if (stars >= 250) {
    canBuyText = "Możesz kupić każdą skrzynię: Brązową za 50, Srebrną za 120 albo najlepszą Złotą Skrzynię za 250 gwiazdek!";
    missingText = "Masz już wystarczająco dużo gwiazdek nawet na najdroższą Złotą Skrzynię!";
  } else if (stars >= 120) {
    const missGold = 250 - stars;
    canBuyText = "Możesz już kupić Brązową Skrzynię za 50 gwiazdek albo Srebrną Skrzynię za 120 gwiazdek!";
    missingText = `Do najdroższej Złotej Skrzyni brakuje Ci jeszcze ${plGenitiveCount(missGold, "gwiazdki", "gwiazdek")}.`;
  } else if (stars >= 50) {
    const missSilver = 120 - stars;
    const missGold = 250 - stars;
    canBuyText = "Możesz już kupić Brązową Skrzynię za 50 gwiazdek!";
    missingText = `Do Srebrnej Skrzyni brakuje Ci ${plGenitiveCount(missSilver, "gwiazdki", "gwiazdek")}, a do Złotej ${plGenitiveCount(missGold, "gwiazdki", "gwiazdek")}.`;
  } else {
    const missBronze = 50 - stars;
    const missSilver = 120 - stars;
    const missGold = 250 - stars;
    canBuyText = "Na razie zbierasz gwiazdki i jeszcze nie możesz kupić skrzyni.";
    missingText = `Do Brązowej Skrzyni brakuje Ci ${plGenitiveCount(missBronze, "gwiazdki", "gwiazdek")}, do Srebrnej ${plGenitiveCount(missSilver, "gwiazdki", "gwiazdek")}, a do Złotej ${plGenitiveCount(missGold, "gwiazdki", "gwiazdek")}.`;
  }

  return {
    kidName,
    stars,
    canBuyText,
    missingText,
    fullSpeech: `Cześć ${kidName}! Masz teraz ${plCount(stars, "złotą gwiazdkę", "złote gwiazdki", "złotych gwiazdek")}. ${canBuyText} ${missingText}`
  };
}

// ------------------------------------------------------------------------
// OSOBNY SKLEPIK ZE SKRZYNIAMI (KOMPAKTOWY NA TELEFON)
// ------------------------------------------------------------------------
function ensureChestShopModalExists() {
  let m = document.getElementById("chestShopModal");
  if (!m) {
    m = document.createElement("div");
    m.id = "chestShopModal";
    m.className = "fixed inset-0 bg-black/60 backdrop-blur-sm hidden items-center justify-center z-50 p-3";
    m.innerHTML = `
      <div class="bg-white rounded-3xl max-w-2xl w-full p-4 md:p-6 border-4 border-amber-400 shadow-2xl text-center max-h-[92vh] flex flex-col">
        <div class="flex justify-between items-center pb-2.5 border-b border-amber-100 mb-3">
          <h2 class="text-lg md:text-2xl font-extrabold text-amber-950 flex items-center gap-2"><span>🛒🎁</span> Sklepik ze Skrzyniami – <span id="chestShopPlayerName" class="text-indigo-700"></span></h2>
          <button onclick="closeChestShopModal()" class="text-xl bg-slate-100 hover:bg-slate-200 w-9 h-9 rounded-full font-bold text-slate-600">✖</button>
        </div>
        <div id="chestShopContentBox" class="space-y-2.5 overflow-y-auto pr-1 flex-1 text-left"></div>
      </div>
    `;
    document.body.appendChild(m);
  }
  return m;
}

function openChestShopModal() {
  if (!state.profile || state.profile === "duel") return;
  const m = ensureChestShopModalExists();
  const nameEl = document.getElementById("chestShopPlayerName");
  if (nameEl) nameEl.textContent = getActiveProfileLabel();
  renderChestShopModal();
  m.classList.remove("hidden");
  m.classList.add("flex");
}

function closeChestShopModal() {
  cancelAllSpeechAndTimers();
  const m = document.getElementById("chestShopModal");
  if (m) {
    m.classList.add("hidden");
    m.classList.remove("flex");
  }
  if (typeof updateHeaderUI === "function") updateHeaderUI();
}

function renderChestShopModal() {
  ensureChestShopModalExists();
  const box = document.getElementById("chestShopContentBox");
  if (!box || !state.profile) return;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  const stars = p.stars || 0;
  const advisor = getAvatarShoppingAdvisorSummary(profKey);

  const pendingList = Array.isArray(p.pendingChests) ? p.pendingChests : [];
  const pendingHtml = pendingList.length > 0
    ? `<div class="p-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 shadow-sm">
         <div class="text-xs font-extrabold text-emerald-950 uppercase mb-1.5">🎁 Skrzynie oczekujące od Taty (${pendingList.length})</div>
         <div class="flex flex-wrap gap-1.5">
           ${pendingList.map((c, idx) => {
             const t = typeof c === "string" ? c : (c.tier || "bronze");
             const r = (typeof c === "object" && c.reason) ? c.reason : "Nagroda od Taty!";
             const lbl = t === "gold" ? "👑 Złota Skrzynia" : t === "silver" ? "🥈 Srebrna Skrzynia" : "📦 Brązowa Skrzynia";
             return `<button onclick="openPendingChestByIndex('${profKey}', ${idx})" class="kid-card px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs shadow">Otwórz: ${lbl} (${r})</button>`;
           }).join("")}
         </div>
       </div>`
    : "";

  box.innerHTML = `
    ${pendingHtml}

    <div class="p-3.5 rounded-3xl bg-gradient-to-r from-amber-50 via-yellow-50 to-orange-50 border-3 border-amber-300 shadow-sm space-y-2.5">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div id="avatarShopStarsBadge" class="px-3.5 py-1.5 rounded-2xl bg-white border-2 border-amber-400 text-amber-950 font-extrabold text-sm md:text-lg shadow-sm">
          ⭐ Masz: ${plCount(stars, "gwiazdkę", "gwiazdki", "gwiazdek")}
        </div>
        <button id="shopAdvisorBtn" onclick="speakAvatarShoppingAdvisor()" class="kid-card py-2 px-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-500 hover:to-yellow-600 text-amber-950 font-extrabold text-xs md:text-sm border-2 border-amber-600 shadow-md flex items-center gap-1.5">
          <span>🦉🔊</span> Ile mam ⭐ i na co wystarczy?
        </button>
      </div>

      <div class="p-2.5 rounded-2xl bg-white/95 border border-amber-200 text-xs md:text-sm shadow-sm">
        <div class="font-extrabold text-emerald-700">${advisor.canBuyText}</div>
        <div class="text-slate-600 font-bold mt-0.5">${advisor.missingText}</div>
      </div>

      <div class="grid grid-cols-3 gap-2 pt-0.5">
        <button id="avatarShopChest_bronze" onclick="buyChestWithStars('bronze', 50)" class="kid-card py-3 px-1.5 rounded-2xl ${stars >= 50 ? 'bg-amber-700 hover:bg-amber-800 text-white ring-2 ring-amber-400' : 'bg-amber-700/65 text-amber-100'} font-extrabold text-[11px] md:text-sm shadow-md flex flex-col items-center justify-center gap-0.5">
          <span class="text-3xl md:text-4xl">🧰</span>
          <span>Brązowa</span>
          <span class="px-2 py-0.5 rounded-full bg-black/20 text-[10px] md:text-xs">50 ⭐</span>
          <span class="text-[9px] md:text-[11px] mt-0.5 leading-tight">${stars >= 50 ? '✅ Kup teraz!' : `Brak: ${50 - stars} ⭐`}</span>
        </button>

        <button id="avatarShopChest_silver" onclick="buyChestWithStars('silver', 120)" class="kid-card py-3 px-1.5 rounded-2xl ${stars >= 120 ? 'bg-slate-600 hover:bg-slate-700 text-white ring-2 ring-slate-300' : 'bg-slate-500/65 text-slate-100'} font-extrabold text-[11px] md:text-sm shadow-md flex flex-col items-center justify-center gap-0.5">
          <span class="text-3xl md:text-4xl">🥈🎁</span>
          <span>Srebrna</span>
          <span class="px-2 py-0.5 rounded-full bg-black/20 text-[10px] md:text-xs">120 ⭐</span>
          <span class="text-[9px] md:text-[11px] mt-0.5 leading-tight">${stars >= 120 ? '✅ Kup teraz!' : `Brak: ${120 - stars} ⭐`}</span>
        </button>

        <button id="avatarShopChest_gold" onclick="buyChestWithStars('gold', 250)" class="kid-card py-3 px-1.5 rounded-2xl ${stars >= 250 ? 'bg-amber-400 hover:bg-amber-500 text-amber-950 ring-2 ring-yellow-300' : 'bg-amber-300/65 text-amber-900'} font-extrabold text-[11px] md:text-sm shadow-md border-2 border-amber-600 flex flex-col items-center justify-center gap-0.5">
          <span class="text-3xl md:text-4xl">👑🎁</span>
          <span>Złota</span>
          <span class="px-2 py-0.5 rounded-full bg-white/50 text-[10px] md:text-xs">250 ⭐</span>
          <span class="text-[9px] md:text-[11px] mt-0.5 leading-tight">${stars >= 250 ? '✅ Kup teraz!' : `Brak: ${250 - stars} ⭐`}</span>
        </button>
      </div>
    </div>

    <div class="flex flex-wrap items-center justify-between gap-2 pt-0.5">
      <button onclick="closeChestShopModal(); openAvatarModal();" class="kid-card px-4 py-2 rounded-2xl bg-indigo-100 hover:bg-indigo-200 text-indigo-950 font-extrabold text-xs border-2 border-indigo-300">
        👕 Garderoba (Awatar) ➔
      </button>
      <button onclick="closeChestShopModal()" class="kid-card px-5 py-2 rounded-2xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-extrabold text-xs">
        Zamknij
      </button>
    </div>
  `;
}

function speakAvatarShoppingAdvisor() {
  if (!state.profile || state.profile === "duel") return;

  const shopModal = ensureChestShopModalExists();
  if (shopModal.classList.contains("hidden")) {
    openChestShopModal();
  } else {
    renderChestShopModal();
  }

  const profKey = getActiveProfileKey();
  const info = getAvatarShoppingAdvisorSummary(profKey);
  const stars = info.stars;
  playEffect("success");

  const segments = [
    {
      lang: "pl",
      text: `Cześć ${info.kidName}! Masz teraz ${plCount(stars, "złotą gwiazdkę", "złote gwiazdki", "złotych gwiazdek")}.`,
      onStart: () => { setShopChestHighlight([]); setShopStarsHighlight(true); },
      onEnd: () => setShopStarsHighlight(false)
    }
  ];

  if (stars >= 250) {
    segments.push({
      lang: "pl",
      text: "Masz już wystarczająco gwiazdek na każdą skrzynię! Możesz kupić Brązową za 50, Srebrną za 120 albo najlepszą Złotą Skrzynię za 250 gwiazdek!",
      onStart: () => setShopChestHighlight(["bronze", "silver", "gold"]),
      onEnd: () => setShopChestHighlight([])
    });
  } else if (stars >= 120) {
    segments.push({
      lang: "pl",
      text: "Możesz już kupić Brązową Skrzynię za 50 gwiazdek albo Srebrną Skrzynię za 120 gwiazdek!",
      onStart: () => setShopChestHighlight(["bronze", "silver"]),
      onEnd: () => setShopChestHighlight([])
    });
    segments.push({
      lang: "pl",
      text: `Do najdroższej Złotej Skrzyni brakuje Ci jeszcze ${plGenitiveCount(250 - stars, "gwiazdki", "gwiazdek")}.`,
      onStart: () => setShopChestHighlight(["gold"]),
      onEnd: () => setShopChestHighlight([])
    });
  } else if (stars >= 50) {
    segments.push({
      lang: "pl",
      text: "Możesz już kupić Brązową Skrzynię za 50 gwiazdek!",
      onStart: () => setShopChestHighlight(["bronze"]),
      onEnd: () => setShopChestHighlight([])
    });
    segments.push({
      lang: "pl",
      text: `Do Srebrnej Skrzyni brakuje Ci jeszcze ${plGenitiveCount(120 - stars, "gwiazdki", "gwiazdek")}.`,
      onStart: () => setShopChestHighlight(["silver"]),
      onEnd: () => setShopChestHighlight([])
    });
    segments.push({
      lang: "pl",
      text: `A do Złotej Skrzyni brakuje Ci ${plGenitiveCount(250 - stars, "gwiazdki", "gwiazdek")}.`,
      onStart: () => setShopChestHighlight(["gold"]),
      onEnd: () => setShopChestHighlight([])
    });
  } else {
    segments.push({
      lang: "pl",
      text: `Na razie zbierasz gwiazdki. Do Brązowej Skrzyni brakuje Ci jeszcze ${plGenitiveCount(50 - stars, "gwiazdki", "gwiazdek")}.`,
      onStart: () => setShopChestHighlight(["bronze"]),
      onEnd: () => setShopChestHighlight([])
    });
    segments.push({
      lang: "pl",
      text: `Do Srebrnej Skrzyni brakuje Ci jeszcze ${plGenitiveCount(120 - stars, "gwiazdki", "gwiazdek")}.`,
      onStart: () => setShopChestHighlight(["silver"]),
      onEnd: () => setShopChestHighlight([])
    });
    segments.push({
      lang: "pl",
      text: `A do Złotej Skrzyni brakuje Ci ${plGenitiveCount(250 - stars, "gwiazdki", "gwiazdek")}.`,
      onStart: () => setShopChestHighlight(["gold"]),
      onEnd: () => setShopChestHighlight([])
    });
  }

  speakSequence(segments, () => {
    setShopStarsHighlight(false);
    setShopChestHighlight([]);
  });
}

function speakAvatarWardrobeGreeting() {
  if (!state.profile || state.profile === "duel") return;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const kidName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "Bohaterze";
  const av = p.avatar || {};
  const segments = [{ lang: "pl", text: `Cześć ${kidName}! Wyglądasz super!` }];
  if (av.pet) {
    const petObj = (typeof COMPANION_PETS !== "undefined" ? COMPANION_PETS : []).find(a => a.id === av.pet);
    if (petObj) {
      const lvInfo = getPetLevelInfo((p.petXp && p.petXp[av.pet]) || 0);
      segments.push({ lang: "pl", text: `Twój towarzysz to ${petObj.pl}, poziom przyjaźni ${lvInfo.level}. Po angielsku:` });
      segments.push({ lang: "en", text: `My friend is a ${petObj.en}!` });
    }
  }
  playEffect("success");
  speakSequence(segments);
}

function speakAvatarGreeting() {
  openChestShopModal();
}

function getAll131OutfitsFlat() {
  const flat = [];
  ["bronze", "silver", "gold"].forEach(tier => {
    ["head", "torso", "legs"].forEach(slot => {
      if (OUTFITS_DB[tier] && OUTFITS_DB[tier][slot]) {
        OUTFITS_DB[tier][slot].forEach(file => {
          const fn = file.replace(/\.png$/i, "");
          const tierLabel = tier === "gold" ? "Złota" : tier === "silver" ? "Srebrna" : "Brązowa";
          const src = `grafiki/${tier === 'bronze' ? '' : (tier === 'silver' ? 'srebrna/' : 'zlota/')}${file}`;
          const plInfo = getOutfitPolishInfo(src);
          flat.push({
            src,
            fallbackSrc: tier === "gold" ? `grafiki/srebrna/zlota/${file}` : "",
            name: fn,
            displayName: plInfo.display,
            speechAcc: plInfo.acc,
            tier, tierLabel, slot
          });
        });
      }
    });
  });
  return flat;
}

function getAllAchievements() {
  const list = [];
  [10, 25, 50, 100, 200, 350, 500, 750, 1000].forEach(t => {
    const tier = t <= 25 ? 1 : t <= 100 ? 2 : t <= 500 ? 3 : 4;
    list.push({
      id: `stars_${t}`, cat: "stars", tier, icon: t >= 350 ? "🌟" : "⭐",
      name: `${t} Gwiazdek`,
      desc: `Zbierz łącznie ${plCount(t, "złotą gwiazdkę", "złote gwiazdki", "złotych gwiazdek")}.`,
      targetVal: t,
      currentVal: p => Math.min(p.stars || 0, t),
      check: p => (p.stars || 0) >= t,
      progress: p => `${Math.min(p.stars || 0, t)}/${t}`
    });
  });
  [
    { d: 2, n: "2 dni z rzędu", tier: 1 },
    { d: 3, n: "3 dni z rzędu", tier: 1 },
    { d: 5, n: "5 dni z rzędu", tier: 2 },
    { d: 7, n: "Tydzień (7 dni)", tier: 2 },
    { d: 14, n: "2 tygodnie (14 dni)", tier: 3 },
    { d: 21, n: "3 tygodnie (21 dni)", tier: 3 },
    { d: 30, n: "Miesiąc (30 dni)", tier: 3 },
    { d: 60, n: "2 miesiące (60 dni)", tier: 4 },
    { d: 90, n: "3 miesiące (90 dni)", tier: 4 }
  ].forEach(st => {
    list.push({
      id: `streak_${st.d}`, cat: "streak", tier: st.tier, icon: "🔥",
      name: st.n,
      desc: `Ćwicz angielski przez ${plCount(st.d, "dzień", "dni", "dni")} pod rząd!`,
      targetVal: st.d,
      currentVal: p => Math.min(p.streakDays || 0, st.d),
      check: p => (p.streakDays || 0) >= st.d,
      progress: p => `${Math.min(p.streakDays || 0, st.d)}/${st.d}`
    });
  });
  const visibleLessons = (state.lessons || []).filter(l => !l.testOnly || state.profile === "tata");
  [1, 2, 3, 5, 8, 13, 21, 35].forEach(cnt => {
    const tier = cnt <= 2 ? 1 : cnt <= 5 ? 2 : cnt <= 21 ? 3 : 4;
    visibleLessons.forEach(lesson => {
      const shortTitle = lesson.title.replace(/^\d+\.\s*/, "");
      list.push({
        id: `lesson_${lesson.id}_${cnt}`, cat: "lessons", tier,
        icon: lesson.icon ? Array.from(lesson.icon)[0] : "📘",
        name: `${shortTitle} (${cnt}x)`,
        desc: `Ukończ lekcję „${shortTitle}” ${plCount(cnt, "raz", "razy", "razy")}!`,
        targetVal: cnt,
        currentVal: p => Math.min((p.lessonCounts && p.lessonCounts[lesson.id]) || 0, cnt),
        check: p => ((p.lessonCounts && p.lessonCounts[lesson.id]) || 0) >= cnt,
        progress: p => `${Math.min((p.lessonCounts && p.lessonCounts[lesson.id]) || 0, cnt)}/${cnt}`
      });
    });
  });
  [1, 3, 7, 15, 30].forEach(n => {
    const tier = n === 1 ? 1 : n <= 7 ? 2 : n === 15 ? 3 : 4;
    list.push({
      id: `perf_${n}`, cat: "special", tier, icon: "🎯",
      name: `Snajper 100% (${n}x)`,
      desc: `Ukończ ${plCount(n, "rundę", "rundy", "rund")} bez żadnego błędu!`,
      targetVal: n,
      currentVal: p => Math.min(p.perfectRounds || 0, n),
      check: p => (p.perfectRounds || 0) >= n,
      progress: p => `${Math.min(p.perfectRounds || 0, n)}/${n}`
    });
  });
  [5, 15, 30, 60, 100].forEach(n => {
    const tier = n === 5 ? 1 : n === 15 ? 2 : n <= 60 ? 3 : 4;
    list.push({
      id: `mic_${n}`, cat: "special", tier, icon: "🎤",
      name: `Mistrz Wymowy (${n}x)`,
      desc: `Powiedz poprawnie ${plCount(n, "słówko", "słówka", "słówek")} do mikrofonu!`,
      targetVal: n,
      currentVal: p => Math.min(p.micCount || 0, n),
      check: p => (p.micCount || 0) >= n,
      progress: p => `${Math.min(p.micCount || 0, n)}/${n}`
    });
  });
  [1, 3, 7, 15].forEach(n => {
    const tier = n === 1 ? 1 : n === 3 ? 2 : n === 7 ? 3 : 4;
    list.push({
      id: `ex_${n}`, cat: "special", tier, icon: "🎓",
      name: `Bohater Sprawdzianu (${n}x)`,
      desc: `Ukończ Wielki Sprawdzian ${plCount(n, "raz", "razy", "razy")}!`,
      targetVal: n,
      currentVal: p => Math.min(p.examsDone || 0, n),
      check: p => (p.examsDone || 0) >= n,
      progress: p => `${Math.min(p.examsDone || 0, n)}/${n}`
    });
  });
  [1, 5, 10, 20].forEach(n => {
    const tier = n === 1 ? 1 : n === 5 ? 2 : n === 10 ? 3 : 4;
    list.push({
      id: `duel_${n}`, cat: "special", tier, icon: "⚔️",
      name: `Mistrz Pojedynków (${n}x)`,
      desc: `Wygraj Pojedynek Braci ${plCount(n, "raz", "razy", "razy")}!`,
      targetVal: n,
      currentVal: p => Math.min(p.duelsWon || 0, n),
      check: p => (p.duelsWon || 0) >= n,
      progress: p => `${Math.min(p.duelsWon || 0, n)}/${n}`
    });
  });
  [10, 25, 45, 60].forEach(n => {
    const tier = n === 10 ? 1 : n === 25 ? 2 : n === 45 ? 3 : 4;
    list.push({
      id: `st_${n}`, cat: "special", tier, icon: "🎁",
      name: `Kolekcjoner Naklejek (${n})`,
      desc: `Zbierz ${plCount(n, "naklejkę", "naklejki", "naklejek")}!`,
      targetVal: n,
      currentVal: () => Math.min((state.stats.stickers || []).length, n),
      check: () => (state.stats.stickers || []).length >= n,
      progress: () => `${Math.min((state.stats.stickers || []).length, n)}/${n}`
    });
  });
  [
    { key: "soloDragonsDefeated",  idPref: "solo_dragon",  icon: "🐉", name: "Pogromca Smoka Solo", steps: [1, 3, 7, 15], desc: n => `Pokonaj Smoka Solo ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "coopDragonsDefeated",  idPref: "coop_dragon",  icon: "🛡️", name: "Drużyna Smoka",       steps: [1, 3, 7, 15], desc: n => `Pokonaj Groźnego Smoka we dwóch ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "robotsDefeated",       idPref: "robot_boss",   icon: "🤖", name: "Łowca Robotów",       steps: [1, 3, 7, 15], desc: n => `Pokonaj Potężnego Robota ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "snowmenBuilt",         idPref: "snowman",      icon: "⛄", name: "Mistrz Bałwanków",    steps: [1, 3, 7, 15], desc: n => `Ulep i ubierz bałwanka ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "shopSellersCompleted", idPref: "shop_seller",  icon: "🧑‍💼", name: "Super Sprzedawca",    steps: [1, 3, 7, 15], desc: n => `Obsłuż Sówkę w trybie Sprzedawca ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "christmasTreesDone",   idPref: "xmas_tree",    icon: "🎄", name: "Mistrz Choinki",      steps: [1, 3, 7, 15], desc: n => `Ubierz choinkę i ugość Mikołaja ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "grinchCaughtCount",    idPref: "grinch_catch", icon: "🚨", name: "Łowca Grincha",       steps: [1, 3, 7],     desc: n => `Złap psotnego Grincha za 0 błędów ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "grinchCheeredCount",   idPref: "grinch_cheer", icon: "💚", name: "Przyjaciel Grincha",  steps: [1, 3, 7],     desc: n => `Rozwesel Grincha w mini-grze ${plCount(n, "raz", "razy", "razy")}!` },
    { key: "sentencesBuilt",       idPref: "sentences",    icon: "🧩", name: "Budowniczy Zdań",     steps: [5, 15, 30, 60], desc: n => `Ułóż poprawnie ${plCount(n, "zdanie", "zdania", "zdań")} w Budowniczym Zdań!` }
  ].forEach(cfg => {
    cfg.steps.forEach((n, idx) => {
      const tier = idx === 0 ? 1 : idx === 1 ? 2 : idx === 2 ? 3 : 4;
      list.push({
        id: `${cfg.idPref}_${n}`, cat: "special", tier, icon: cfg.icon,
        name: `${cfg.name} (${n}x)`,
        desc: cfg.desc(n),
        targetVal: n,
        currentVal: p => Math.min(p[cfg.key] || 0, n),
        check: p => (p[cfg.key] || 0) >= n,
        progress: p => `${Math.min(p[cfg.key] || 0, n)}/${n}`
      });
    });
  });
  [
    { k: "stars", n: "Arcymistrz Gwiazdek", d: "Zbierz wszystkie odznaki za Gwiazdki!" },
    { k: "streak", n: "Arcymistrz Systematyczności", d: "Zbierz wszystkie odznaki za dni z rzędu!" },
    { k: "lessons", n: "Arcymistrz Lekcji", d: "Zbierz wszystkie odznaki za powtórki lekcji!" },
    { k: "special", n: "Arcymistrz Wyzwań", d: "Zbierz wszystkie odznaki w kategorii Wyzwania!" }
  ].forEach(mc => {
    const subIds = list.filter(a => a.cat === mc.k).map(a => a.id);
    list.push({
      id: `master_${mc.k}`, cat: "masters", tier: 5, icon: "👑",
      name: mc.n, desc: mc.d,
      targetVal: Math.max(1, subIds.length),
      currentVal: p => subIds.filter(id => (p.badges || []).includes(id)).length,
      check: p => subIds.length > 0 && subIds.every(id => (p.badges || []).includes(id)),
      progress: p => `${subIds.filter(id => (p.badges || []).includes(id)).length}/${subIds.length}`
    });
  });
  return list;
}

function rollChestForAchievement(ach) {
  const tier = ach.tier || 1;
  if (tier >= 5 || ach.cat === "masters") return "gold";
  const rnd = Math.random() * 100;
  if (tier === 4) return rnd < 65 ? "gold" : "silver";
  if (tier === 3) { if (rnd < 30) return "gold"; if (rnd < 80) return "silver"; return "bronze"; }
  if (tier === 2) { if (rnd < 15) return "gold"; if (rnd < 55) return "silver"; return "bronze"; }
  if (rnd < 5) return "gold";
  if (rnd < 30) return "silver";
  return "bronze";
}

function checkAndUnlockAchievements(profKey) {
  const p = state.stats[profKey];
  if (!p) return;
  const allAch = getAllAchievements();
  let newly = [];
  for (let pass = 0; pass < 2; pass++) {
    allAch.forEach(ach => {
      if (!p.badges.includes(ach.id) && ach.check(p)) { p.badges.push(ach.id); newly.push(ach); }
    });
  }
  if (newly.length > 0) {
    newly.forEach(ach => {
      const rolledChest = rollChestForAchievement(ach);
      state.rewardQueue.push({ profKey, achievement: ach, chestType: rolledChest });
    });
    saveCloudData();
    processNextRewardInQueue();
  }
}
/* ============================================================================
   PLIK: js/05-rewards-wardrobe.js (CZĘŚĆ 3/3)
   SKRZYNIE, KLASER, ODZNAKI, GARDEROBA I GŁODNY TOWARZYSZ W SPIŻARNI
   ============================================================================ */

function buyChestWithStars(tier, cost) {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;

  if ((p.stars || 0) < cost) {
    playEffect("wrong");
    const missing = cost - (p.stars || 0);
    speakSequence([{ lang: "pl", text: `Masz za mało gwiazdek! Masz ${plCount(p.stars || 0, "gwiazdkę", "gwiazdki", "gwiazdek")}, więc brakuje Ci jeszcze ${plGenitiveCount(missing, "gwiazdki", "gwiazdek")}. Rozwiąż więcej zadań!` }]);
    return;
  }

  p.stars -= cost;
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  renderChestShopModal();
  const avModal = document.getElementById("avatarModal");
  if (avModal && !avModal.classList.contains("hidden")) {
    updateAvatarPreviewWithCalibrator();
    renderAvatarItems();
  }

  const tierLabel = tier === "gold" ? "👑 Złota Skrzynia" : tier === "silver" ? "🥈 Srebrna Skrzynia" : "📦 Brązowa Skrzynia";
  const tierSpeak = tier === "gold" ? "złotą skrzynię" : tier === "silver" ? "srebrną skrzynię" : "brązową skrzynię";
  renderChestOpeningInsidePopup(profKey, tier, `🛒 Kupiono za ${cost} ⭐: ${tierLabel}`);
  setTimeout(() => {
    speakSequence([{ lang: "pl", text: `Super! Wymieniono ${cost} gwiazdek na ${tierSpeak}! Kliknij skrzynię, aby ją otworzyć!` }]);
  }, 120);
}

function openPendingChestByIndex(profKey, idx) {
  const p = ensurePlayerStructure(state.stats[profKey]);
  if (!Array.isArray(p.pendingChests) || !p.pendingChests[idx]) return;
  const item = p.pendingChests.splice(idx, 1)[0];
  p.pendingChestsUpdatedAt = Date.now();
  state.stats[profKey] = p;
  saveCloudData();
  const tier = typeof item === "string" ? item : (item.tier || "bronze");
  const reason = (typeof item === "object" && item.reason) ? item.reason : "Nagroda od Taty!";
  const kidName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "Bohater";
  const chestLabel = tier === "gold" ? "👑 Złota Skrzynia!" : tier === "silver" ? "🥈 Srebrna Skrzynia!" : "📦 Brązowa Skrzynia!";
  renderChestOpeningInsidePopup(profKey, tier, `🎁 Nagroda dla: ${kidName} (${reason}) • ${chestLabel}`);
}

function processNextRewardInQueue() {
  if (state.rewardQueue.length === 0) return;
  const reward = state.rewardQueue[0];
  const chestType = reward.chestType || rollChestForAchievement(reward.achievement);
  const kidName = PROFILE_META[reward.profKey] ? PROFILE_META[reward.profKey].name : "Bohater";
  const chestLabel = chestType === "gold" ? "👑 Złota Skrzynia!" : chestType === "silver" ? "🥈 Srebrna Skrzynia!" : "📦 Brązowa Skrzynia!";
  const chestSpeak = chestType === "gold" ? "złota skrzynia" : chestType === "silver" ? "srebrna skrzynia" : "brązowa skrzynia";
  const prefixTitle = reward.fromDad ? `🎁 Nagroda dla: ${kidName} (${reward.achievement.name})` : `Zdobyto: ${reward.achievement.name} (${kidName})`;
  renderChestOpeningInsidePopup(reward.profKey, chestType, `${prefixTitle} • ${chestLabel}`);
  setTimeout(() => {
    if (typeof speakSequence === "function") {
      const introSpeak = reward.fromDad
        ? `${kidName}! Czeka na Ciebie prezent od Taty: ${chestSpeak}! Kliknij skrzynię, aby ją otworzyć!`
        : `Gratulacje ${kidName}! Nagroda: ${reward.achievement.name}! Twoja nagroda to ${chestSpeak}! Kliknij skrzynię, aby ją otworzyć!`;
      speakSequence([{ lang: "pl", text: introSpeak }]);
    }
  }, 150);
}

function renderChestOpeningInsidePopup(profKey, tier, title) {
  const modal = document.getElementById("rewardPopupModal");
  const content = document.getElementById("rewardPopupContent");
  if (!modal || !content) return;
  modal.classList.remove("hidden"); modal.classList.add("flex");
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  const bg = tier === "gold" ? "from-amber-200 to-yellow-500" : tier === "silver" ? "from-slate-200 to-slate-400" : "from-orange-200 to-amber-700";
  const border = tier === "gold" ? "border-amber-400" : tier === "silver" ? "border-slate-400" : "border-amber-800";
  content.className = `bg-gradient-to-b ${bg} rounded-3xl max-w-md w-full p-6 border-4 ${border} shadow-2xl text-center transform transition-all duration-500 scale-95`;
  content.innerHTML = `
    <h3 class="text-xl font-extrabold text-white drop-shadow-md mb-2">${title}</h3>
    <div class="text-8xl my-6 float-anim cursor-pointer drop-shadow-2xl hover:scale-110 transition-transform" onclick="openChestReal('${profKey}','${tier}')">
      ${tier === 'gold' ? '🎁' : tier === 'silver' ? '🎁' : '🧰'}
    </div>
    <p class="text-white font-bold text-lg drop-shadow">Kliknij skrzynię, aby ją otworzyć!</p>
  `;
  setTimeout(() => content.classList.replace("scale-95", "scale-100"), 50);
  playEffect("success");
}

function openChestReal(profKey, tier) {
  const content = document.getElementById("rewardPopupContent");
  const p = ensurePlayerStructure(state.stats[profKey]);
  const kidName = PROFILE_META[profKey] ? PROFILE_META[profKey].name : "Bohater";

  const missingStickers = STICKER_POOL.filter(s => !(state.stats.stickers || []).includes(s.id));
  const missingPets = COMPANION_PETS.filter(a => !(p.memoryAnimals || []).includes(a.id));
  const foodPool = typeof PET_FOOD_POOL !== "undefined" ? PET_FOOD_POOL : [];

  let outfitTier = "bronze";
  const rnd = Math.random() * 100;
  if (tier === "bronze") { if (rnd < 5) outfitTier = "gold"; else if (rnd < 20) outfitTier = "silver"; }
  else if (tier === "silver") { if (rnd < 10) outfitTier = "gold"; else if (rnd < 45) outfitTier = "silver"; }
  else if (tier === "gold") { if (rnd < 15) outfitTier = "gold"; else if (rnd < 60) outfitTier = "silver"; }

  const allOutfits = typeof getAll131OutfitsFlat === "function" ? getAll131OutfitsFlat() : [];
  let unownedOutfits = allOutfits.filter(o => o.tier === outfitTier && !p.unlockedItems.includes(o.src));
  if (unownedOutfits.length === 0) unownedOutfits = allOutfits.filter(o => !p.unlockedItems.includes(o.src));

  const canDropOutfit = unownedOutfits.length > 0;
  const canDropPet = missingPets.length > 0;
  const canDropSticker = missingStickers.length > 0;

  let poolChoices = [];
  if (canDropOutfit) poolChoices.push(...Array(45).fill("outfit"));
  if (canDropPet) poolChoices.push(...Array(30).fill("pet"));
  if (canDropSticker) poolChoices.push(...Array(25).fill("sticker"));

  let dropType = poolChoices.length > 0 ? poolChoices[Math.floor(Math.random() * poolChoices.length)] : "coins";
  let rewardHtml = ""; let rewardName = "";
  let speechSegments = [];

  if (dropType === "pet") {
    const animal = missingPets[Math.floor(Math.random() * missingPets.length)];
    p.memoryAnimals.push(animal.id);
    p.wardrobeUpdatedAt = Date.now();
    rewardName = `Towarzysz: ${animal.pl}`;
    rewardHtml = `<div class="my-2 drop-shadow-lg pop-correct bg-white/70 rounded-full w-28 h-28 mx-auto flex items-center justify-center" style="font-size: 62px;">${animal.icon}</div>`;
    speechSegments.push({ lang: "pl", text: `Brawo ${kidName}! Ze skrzynki wylosowano nowego towarzysza! To jest ${animal.pl}, po angielsku` }, { lang: "en", text: animal.en });
  } else if (dropType === "sticker") {
    const sticker = missingStickers[Math.floor(Math.random() * missingStickers.length)];
    if (!state.stats.stickers) state.stats.stickers = [];
    state.stats.stickers.push(sticker.id);
    rewardName = `Naklejka: ${sticker.name}`;
    rewardHtml = `<div class="my-2 drop-shadow-lg pop-correct bg-white/70 rounded-full w-28 h-28 mx-auto flex items-center justify-center" style="font-size: 62px;">${sticker.icon}</div>`;
    speechSegments.push({ lang: "pl", text: `Super ${kidName}! Wylosowano nową naklejkę do klasera: ${sticker.name}!` });
  } else if (dropType === "outfit") {
    const outfit = unownedOutfits[Math.floor(Math.random() * unownedOutfits.length)];
    p.unlockedItems.push(outfit.src);
    p.wardrobeUpdatedAt = Date.now();
    const plInfo = getOutfitPolishInfo(outfit.src);
    rewardName = plInfo.display;
    const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.1";
    rewardHtml = `<img src="${outfit.src}?v=${ver}" decoding="async" class="w-28 h-28 object-contain mx-auto my-2 drop-shadow-xl pop-correct bg-white/70 rounded-full p-2" onerror="handleOutfitImgError(this, '${outfit.src}', '${outfit.fallbackSrc}')" />`;
    speechSegments.push({ lang: "pl", text: `Gratulacje ${kidName}! Dostałeś ${plInfo.acc}!` });
  } else {
    p.stars = (p.stars || 0) + 25;
    rewardName = "Bonus: +25 złotych gwiazdek!";
    rewardHtml = `<div class="my-2 drop-shadow-lg pop-correct bg-white/70 rounded-full w-28 h-28 mx-auto flex items-center justify-center" style="font-size: 62px;">⭐</div>`;
    speechSegments.push({ lang: "pl", text: `Brawo ${kidName}! Masz już całą kolekcję, więc otrzymujesz dwadzieścia pięć złotych gwiazdek!` });
  }

  let bonusFoodHtml = "";
  if (foodPool.length > 0) {
    const food = foodPool[Math.floor(Math.random() * foodPool.length)];
    const qty = Math.floor(Math.random() * 5) + 1;
    if (!p.petFood) p.petFood = {};
    p.petFood[food.id] = (p.petFood[food.id] || 0) + qty;
    bonusFoodHtml = `
      <div class="my-3 p-2.5 rounded-2xl bg-emerald-600/90 border-2 border-emerald-200 text-white flex items-center justify-center gap-3 shadow-md">
        <span class="text-4xl">${food.icon}</span>
        <div class="text-left">
          <div class="text-[10px] font-extrabold uppercase text-emerald-100">🍎 Dodatek do Spiżarni Zwierzaka:</div>
          <div class="text-sm font-extrabold">+${qty}x ${food.pl} (${food.en})</div>
        </div>
      </div>
    `;
    speechSegments.push({ lang: "pl", text: `Oraz dodatkowo do spiżarni wpada jedzenie dla zwierzaka: ${food.pl}, ${plCount(qty, "sztuka", "sztuki", "sztuk")}!` });
  }

  state.stats[profKey] = p;
  saveCloudData();
  playEffect("fanfare");

  content.innerHTML = `
    <h3 class="text-2xl font-extrabold text-white drop-shadow-md mb-1">${kidName} zdobywa:</h3>
    ${rewardHtml}
    <p class="text-white font-extrabold text-lg drop-shadow mb-2">${rewardName}</p>
    ${bonusFoodHtml}
    <button onclick="closeRewardPopup()" class="w-full py-3 mt-1 bg-white text-slate-800 font-extrabold text-lg rounded-2xl shadow-lg hover:bg-slate-100">Super! Odbierz</button>
  `;

  if (typeof speakSequence === "function" && speechSegments.length > 0) speakSequence(speechSegments);
}

function closeRewardPopup() {
  if (typeof cancelAllSpeechAndTimers === "function") cancelAllSpeechAndTimers();
  const modal = document.getElementById("rewardPopupModal");
  if (modal) { modal.classList.remove("flex"); modal.classList.add("hidden"); }
  const shopModal = document.getElementById("chestShopModal");
  if (shopModal && !shopModal.classList.contains("hidden")) { renderChestShopModal(); }
  const avModal = document.getElementById("avatarModal");
  if (avModal && !avModal.classList.contains("hidden")) { updateAvatarPreviewWithCalibrator(); renderAvatarItems(); }
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  if (state.rewardQueue.length > 0) {
    state.rewardQueue.shift();
    if (state.rewardQueue.length > 0) setTimeout(processNextRewardInQueue, 500);
  }
}

function openStickersModal() { if (!state.profile || state.profile === "duel") return; state.selectedStickerCat = "all"; renderStickers(); const m = document.getElementById("stickersModal"); if (m) { m.classList.remove("hidden"); m.classList.add("flex"); } }
function closeStickersModal() { const m = document.getElementById("stickersModal"); if (m) { m.classList.add("hidden"); m.classList.remove("flex"); } }
function renderStickers() {
  const tabs = document.getElementById("stickerCategoryTabs"), grid = document.getElementById("stickersGrid"), total = document.getElementById("stickerModalTotal");
  if (!tabs || !grid || !total) return;
  const ownedSet = new Set(state.stats.stickers || []);
  total.textContent = STICKER_POOL.filter(s => ownedSet.has(s.id)).length;
  tabs.innerHTML = STICKER_CATEGORIES.map(c => `<button onclick="state.selectedStickerCat='${c.id}'; renderStickers();" class="px-3 py-1.5 rounded-xl font-bold text-xs border-2 ${state.selectedStickerCat === c.id ? 'bg-pink-500 text-white border-pink-600' : 'bg-white text-pink-700 border-pink-200'} shadow-sm">${c.icon} ${c.name}</button>`).join("");
  const filtered = state.selectedStickerCat === "all" ? STICKER_POOL : STICKER_POOL.filter(s => s.cat === state.selectedStickerCat);
  grid.innerHTML = filtered.map(s => {
    const owns = ownedSet.has(s.id);
    if (owns) return `<div class="bg-white rounded-2xl p-2 flex flex-col items-center justify-center border-2 border-pink-300 shadow-sm"><div class="text-4xl drop-shadow-md float-anim">${s.icon}</div><div class="text-[9px] font-bold text-pink-800 mt-2 text-center leading-tight">${s.name}</div></div>`;
    return `<div class="bg-slate-200/50 rounded-2xl p-2 flex flex-col items-center justify-center border-2 border-dashed border-slate-300 opacity-60"><div class="text-3xl grayscale">❓</div><div class="text-[9px] font-bold text-slate-500 mt-2 text-center leading-tight">Nieodkryta</div></div>`;
  }).join("");
}

function openBadgesModal() { if (!state.profile || state.profile === "duel") return; state.selectedBadgeCat = "all"; document.getElementById("badgesModalPlayerName").textContent = getActiveProfileLabel(); renderBadges(); const m = document.getElementById("badgesModal"); if (m) { m.classList.remove("hidden"); m.classList.add("flex"); } }
function closeBadgesModal() { const m = document.getElementById("badgesModal"); if (m) { m.classList.add("hidden"); m.classList.remove("flex"); } }

function renderBadges() {
  const tabs = document.getElementById("badgeCategoryTabs"), grid = document.getElementById("badgesGrid");
  if (!tabs || !grid) return;
  const p = ensurePlayerStructure(state.stats[getActiveProfileKey()]);
  if (!p) return;

  const cats = [
    { id: "all", n: "Wszystkie" },
    { id: "stars", n: "⭐ Gwiazdki" },
    { id: "streak", n: "🔥 Dni" },
    { id: "lessons", n: "📘 Lekcje" },
    { id: "special", n: "🏆 Wyzwania" },
    { id: "masters", n: "👑 Arcymistrz" }
  ];
  tabs.innerHTML = cats.map(c => `<button onclick="state.selectedBadgeCat='${c.id}'; renderBadges();" class="px-3 py-1.5 rounded-xl font-bold text-xs border-2 ${state.selectedBadgeCat === c.id ? 'bg-amber-500 text-white border-amber-600' : 'bg-white text-amber-800 border-amber-200'} shadow-sm">${c.n}</button>`).join("");

  const allAch = getAllAchievements();
  const filtered = state.selectedBadgeCat === "all" ? allAch : allAch.filter(a => a.cat === state.selectedBadgeCat);
  const v16On = typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true;

  if (!v16On) {
    grid.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">${filtered.map(a => {
      const owns = p.badges.includes(a.id);
      if (owns) return `<div onclick="speakSequence([{lang:'pl', text:'Odznaka zdobyta! ${a.name}. ${a.desc}'}])" class="cursor-pointer hover:scale-105 transition-transform bg-gradient-to-br from-amber-100 to-yellow-50 rounded-2xl p-3 border-2 border-amber-400 shadow-sm flex items-center gap-3"><div class="text-4xl drop-shadow-md float-anim">${a.icon}</div><div><div class="font-extrabold text-amber-900 text-sm leading-tight">${a.name}</div><div class="text-[10px] text-amber-700 mt-0.5 leading-tight">${a.desc}</div></div></div>`;
      return `<div onclick="speakSequence([{lang:'pl', text:'Zablokowana odznaka. Co musisz zrobić? ${a.desc}'}])" class="cursor-pointer hover:scale-105 transition-transform bg-slate-100 rounded-2xl p-3 border-2 border-dashed border-slate-300 opacity-70 flex items-center gap-3"><div class="text-3xl grayscale opacity-50">🔒</div><div><div class="font-bold text-slate-600 text-sm leading-tight">${a.name}</div><div class="text-[10px] text-slate-500 mt-0.5 leading-tight">Postęp: ${a.progress(p)}</div></div></div>`;
    }).join("")}</div>`;
    return;
  }

  const totalEarnedAll = allAch.filter(a => p.badges.includes(a.id)).length;
  const remaining = filtered
    .filter(a => !p.badges.includes(a.id))
    .map(a => {
      const cur = typeof a.currentVal === "function" ? a.currentVal(p) : 0;
      const target = Math.max(1, a.targetVal || 1);
      const pct = Math.min(99, Math.round((cur / target) * 100));
      return { ach: a, cur, target, pct };
    });

  const started = remaining
    .filter(x => x.cur > 0)
    .sort((a, b) => b.pct - a.pct || (a.target - a.cur) - (b.target - b.cur));
  const waiting = remaining.filter(x => x.cur === 0);

  const renderBadgeProgressCard = (item, isStarted) => {
    const a = item.ach;
    const safeSpeak = `${a.name}. ${a.desc} Twój postęp to ${item.cur} z ${item.target}.`.replace(/'/g, "\\'");
    const barCls = item.pct >= 75 ? "bg-emerald-500" : (item.pct >= 40 ? "bg-amber-500" : "bg-sky-500");
    return `
      <div onclick="speakSequence([{lang:'pl', text:'${safeSpeak}'}])"
           class="cursor-pointer hover:scale-[1.02] transition-transform rounded-2xl p-3 border-2 shadow-sm flex flex-col justify-between gap-2 ${
             isStarted ? 'bg-white border-amber-400' : 'bg-slate-50/90 border-dashed border-slate-300 opacity-85'
           }">
        <div class="flex items-start gap-2.5">
          <div class="text-3xl shrink-0 ${isStarted ? '' : 'grayscale opacity-55'}">${isStarted ? a.icon : '🔒'}</div>
          <div class="flex-1 min-w-0">
            <div class="font-extrabold text-sm leading-tight ${isStarted ? 'text-slate-900' : 'text-slate-600'}">${a.name}</div>
            <div class="text-[11px] text-slate-600 mt-0.5 leading-snug">${a.desc}</div>
          </div>
        </div>
        <div>
          <div class="flex justify-between items-center text-[10px] font-extrabold mb-1 ${isStarted ? 'text-amber-900' : 'text-slate-500'}">
            <span>Postęp: ${item.cur} / ${item.target}</span>
            <span>${item.pct}%</span>
          </div>
          <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
            <div class="${isStarted ? barCls : 'bg-slate-300'} h-full rounded-full transition-all" style="width:${item.pct}%"></div>
          </div>
        </div>
      </div>
    `;
  };

  let html = `
    <div class="mb-3 px-3.5 py-2 rounded-2xl bg-white border-2 border-amber-300 flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-amber-950 shadow-sm">
      <span>🏆 Masz już zdobytych odznak: <strong>${totalEarnedAll} / ${allAch.length}</strong></span>
      <span class="text-slate-600">Zaczęte: ${started.length} • Czekają: ${waiting.length}</span>
    </div>
  `;

  if (remaining.length === 0) {
    html += `
      <div class="p-6 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-center font-extrabold text-emerald-900">
        👑 Brawo! Wszystkie odznaki w tej kategorii zostały już zdobyte!
      </div>
    `;
  } else {
    if (started.length > 0) {
      html += `
        <div class="mb-4">
          <div class="text-xs font-extrabold uppercase tracking-wide text-emerald-800 mb-2 flex items-center gap-1.5">
            <span>🚀</span> Już zaczęte — blisko nagrody! (${started.length})
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${started.map(it => renderBadgeProgressCard(it, true)).join("")}
          </div>
        </div>
      `;
    }
    if (waiting.length > 0) {
      html += `
        <div>
          <div class="text-xs font-extrabold uppercase tracking-wide text-slate-600 mb-2 flex items-center gap-1.5">
            <span>⏳</span> Jeszcze czekają na start (${waiting.length})
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            ${waiting.map(it => renderBadgeProgressCard(it, false)).join("")}
          </div>
        </div>
      `;
    }
  }

  grid.innerHTML = html;
}

function openAvatarModal() { if (!state.profile || state.profile === "duel") return; document.getElementById("avatarModalPlayerName").textContent = getActiveProfileLabel(); updateAvatarPreviewWithCalibrator(); renderAvatarItems(); const m = document.getElementById("avatarModal"); if (m) { m.classList.remove("hidden"); m.classList.add("flex"); } }
function closeAvatarModal() { cancelAllSpeechAndTimers(); saveCloudData(); updateHeaderUI(); const m = document.getElementById("avatarModal"); if (m) { m.classList.add("hidden"); m.classList.remove("flex"); } }

function updateAvatarPreviewWithCalibrator() {
  const box = document.getElementById("avatarPreviewBox");
  if (!box || !state.profile) return;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const hasFav = hasSavedFavoriteOutfit(p);
  const cal = getAvatarCalibration(), activeKey = window._calibActiveType || "shirt", cfg = cal[activeKey];
  const ownedSets = getAvailableCompleteSets(profKey);
  const isTataProfile = state.profile === "tata";

  box.innerHTML = `
    <div class="flex flex-col items-center w-full">
      <div onclick="speakAvatarWardrobeGreeting()" class="cursor-pointer hover:scale-105 transition-transform" title="Kliknij bohatera!">${renderBoyAvatarSvg(profKey, 155)}</div>

      <div class="grid grid-cols-2 gap-2 w-full mt-3">
        <button id="avatarRandomOutfitBtn" onclick="randomizeAvatarOutfit()" class="kid-card py-2.5 px-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-extrabold text-xs border-2 border-emerald-700 shadow-md flex items-center justify-center gap-1">
          <span>🎲</span> Wylosuj strój
        </button>
        <button id="avatarFullSetBtn" onclick="equipNextCompleteOutfitSet()" class="kid-card py-2.5 px-2 rounded-2xl bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white font-extrabold text-xs border-2 border-purple-700 shadow-md flex items-center justify-center gap-1">
          <span>⚡</span> Cały zestaw (${ownedSets.length})
        </button>
      </div>

      <div class="grid grid-cols-2 gap-2 w-full mt-2">
        <button id="avatarSaveFavBtn" onclick="saveFavoriteAvatarOutfit()" class="kid-card py-2 px-2 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 font-extrabold text-[11px] border-2 border-amber-400 shadow-sm flex items-center justify-center gap-1">
          <span>⭐</span> Zapisz ulubiony
        </button>
        <button id="avatarEquipFavBtn" onclick="equipFavoriteAvatarOutfit()" class="kid-card py-2 px-2 rounded-2xl ${hasFav ? 'bg-gradient-to-r from-pink-500 to-rose-500 hover:opacity-95 text-white border-rose-700 shadow-md' : 'bg-slate-100 text-slate-500 border-slate-300'} font-extrabold text-[11px] border-2 flex items-center justify-center gap-1">
          <span>💖</span> Załóż ulubiony
        </button>
      </div>

      ${ownedSets.length > 0 ? `
        <div class="w-full mt-2">
          <button onclick="window._wardrobeSetPickerOpen=!window._wardrobeSetPickerOpen; updateAvatarPreviewWithCalibrator();" class="w-full py-1.5 px-2 rounded-xl bg-purple-50 hover:bg-purple-100 text-purple-900 font-extrabold text-[11px] border border-purple-300">
            ${window._wardrobeSetPickerOpen ? "▲ Ukryj listę zestawów" : `▼ Wybierz konkretny zestaw (${ownedSets.length})`}
          </button>
          ${window._wardrobeSetPickerOpen ? `
            <div class="mt-1.5 p-2 rounded-2xl bg-white border-2 border-purple-200 max-h-36 overflow-y-auto flex flex-wrap gap-1.5 justify-center shadow-inner">
              ${ownedSets.map(s => `
                <button onclick="equipSpecificOutfitSet('${s.key}')" class="px-2 py-1 rounded-xl text-[10px] font-extrabold border ${window._lastEquippedSetKey === s.key ? 'bg-purple-600 text-white border-purple-800' : 'bg-purple-50 hover:bg-purple-100 text-purple-950 border-purple-300'}">
                  ${s.icon} ${s.name}
                </button>
              `).join("")}
            </div>
          ` : ""}
        </div>
      ` : ""}

      ${isTataProfile ? `
        <button onclick="window._calibOpen=!window._calibOpen;updateAvatarPreviewWithCalibrator();" class="mt-3 px-3 py-1.5 rounded-xl bg-indigo-100 hover:bg-indigo-200 text-indigo-900 font-bold text-xs border border-indigo-300">🔧 ${window._calibOpen ? "Ukryj suwaki dopasowania" : "Dopasuj wymiary (Suwaki Taty)"}</button>
        ${window._calibOpen ? `
          <div class="w-full mt-2 p-2.5 bg-white rounded-2xl border-2 border-indigo-300 text-left text-[11px] space-y-1.5 shadow-sm">
            <div class="font-extrabold text-indigo-950 mb-1">Wybierz typ ubrania do regulacji:</div>
            <select onchange="window._calibActiveType=this.value;updateAvatarPreviewWithCalibrator();" class="w-full p-1 rounded-lg border border-slate-300 font-bold text-xs mb-1 bg-slate-50">${Object.keys(cal).map(k => `<option value="${k}" ${k === activeKey ? "selected" : ""}>${cal[k].label}</option>`).join("")}</select>
            <div><div class="flex justify-between font-bold"><span>⬆️⬇️ Pozycja Góra/Dół (top):</span><span>${cfg.top}%</span></div><input type="range" min="-15" max="75" step="1" value="${cfg.top}" oninput="changeCalibVal('${activeKey}','top',this.value)" class="w-full accent-indigo-600" /></div>
            <div><div class="flex justify-between font-bold"><span>↔️ Szerokość (scaleX):</span><span>${cfg.scaleX}</span></div><input type="range" min="0.45" max="1.60" step="0.02" value="${cfg.scaleX}" oninput="changeCalibVal('${activeKey}','scaleX',this.value)" class="w-full accent-indigo-600" /></div>
            <div><div class="flex justify-between font-bold"><span>↕️ Wysokość (scaleY):</span><span>${cfg.scaleY}</span></div><input type="range" min="0.50" max="1.60" step="0.02" value="${cfg.scaleY}" oninput="changeCalibVal('${activeKey}','scaleY',this.value)" class="w-full accent-indigo-600" /></div>
            <div class="pt-1 flex justify-between gap-1"><button onclick="resetCalibDefaults()" class="px-2 py-1 bg-rose-100 hover:bg-rose-200 text-rose-800 font-bold rounded-lg text-[10px]">Resetuj wymiary</button><span class="text-[10px] text-emerald-700 font-bold self-center">✓ Zapisano w chmurze</span></div>
          </div>
        ` : ""}
      ` : ""}
    </div>
  `;
}

function changeCalibVal(typeKey, prop, val) { const cal = getAvatarCalibration(); cal[typeKey][prop] = parseFloat(val); saveAvatarCalibration(cal); updateAvatarPreviewWithCalibrator(); if (typeof updateHeaderUI === "function") updateHeaderUI(); }
function resetCalibDefaults() { state.calibration = JSON.parse(JSON.stringify(DEFAULT_AVATAR_CALIBRATION)); localStorage.removeItem("akademia_avatar_calib_v4"); saveCloudData(); updateAvatarPreviewWithCalibrator(); if (typeof updateHeaderUI === "function") updateHeaderUI(); }

// ------------------------------------------------------------------------
// GŁODNY TOWARZYSZ W SPIŻARNI (PROŚBA PO ANGIELSKU -> BONUS 2x XP + 2 ⭐)
// ------------------------------------------------------------------------
function formatEnglishFoodPhrase(enName) {
  const clean = String(enName || "").trim().toLowerCase();
  if (!clean) return "some food";
  if (["honey", "broccoli", "corn", "grapes"].includes(clean)) return `some ${clean}`;
  if (/^[aeiou]/.test(clean)) return `an ${clean}`;
  return `a ${clean}`;
}

function ensurePetCravingFood(p, ownedFoods, avoidId = "") {
  if (!p || !Array.isArray(ownedFoods) || ownedFoods.length === 0) {
    if (p) p.petCravingFoodId = "";
    return null;
  }
  const existing = ownedFoods.find(f => f.id === p.petCravingFoodId && f.id !== avoidId);
  if (existing) return existing;

  const pool = ownedFoods.length > 1 && avoidId
    ? ownedFoods.filter(f => f.id !== avoidId)
    : ownedFoods;
  const pick = pool[Math.floor(Math.random() * pool.length)];
  p.petCravingFoodId = pick ? pick.id : "";
  return pick || null;
}

function speakPetCravingPrompt() {
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  const ownedFoods = PET_FOOD_POOL.filter(f => (p.petFood && p.petFood[f.id]) > 0);
  const petObj = COMPANION_PETS.find(a => a.id === (p.avatar && p.avatar.pet));
  const craving = ensurePetCravingFood(p, ownedFoods);
  if (!petObj || !craving) return;
  const phrase = `I'm hungry! Please give me ${formatEnglishFoodPhrase(craving.en)}!`;
  speakSequence([{ lang: "en", text: phrase }]);
}

function feedCompanionPet(foodId) {
  const profKey = getActiveProfileKey(), p = ensurePlayerStructure(state.stats[profKey]), petId = p.avatar && p.avatar.pet;
  if (!petId) { playEffect("wrong"); speakSequence([{ lang: "pl", text: "Najpierw wybierz swojego zwierzaka towarzysza z listy powyżej!" }]); return; }
  const currentQty = (p.petFood && p.petFood[foodId]) || 0;
  if (currentQty <= 0) return;
  const foodObj = (typeof PET_FOOD_POOL !== "undefined" ? PET_FOOD_POOL : []).find(f => f.id === foodId);
  const petObj = (typeof COMPANION_PETS !== "undefined" ? COMPANION_PETS : []).find(a => a.id === petId);
  if (!foodObj || !petObj) return;

  const matchedCraving = Boolean(p.petCravingFoodId && p.petCravingFoodId === foodId);
  const xpGain = matchedCraving ? 2 : 1;

  p.petFood[foodId] = currentQty - 1;
  if (p.petFood[foodId] <= 0) delete p.petFood[foodId];
  if (!p.petXp) p.petXp = {};
  const oldLv = getPetLevelInfo(p.petXp[petId] || 0).level;
  p.petXp[petId] = (p.petXp[petId] || 0) + xpGain;
  const newLvInfo = getPetLevelInfo(p.petXp[petId]);

  if (matchedCraving) {
    p.stars = (p.stars || 0) + 2;
    if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "stars", 2);
  }

  const remainingFoods = PET_FOOD_POOL.filter(f => (p.petFood && p.petFood[f.id]) > 0);
  if (matchedCraving || !remainingFoods.some(f => f.id === p.petCravingFoodId)) {
    ensurePetCravingFood(p, remainingFoods, foodId);
  }

  state.stats[profKey] = p;
  if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "feed_pet", 1);
  saveCloudData();
  playEffect(matchedCraving ? "fanfare" : "success");
  updateAvatarPreviewWithCalibrator();
  renderAvatarItems();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const segs = matchedCraving
    ? [
        { lang: "en", text: `Yummy ${foodObj.en}! Thank you!` },
        { lang: "pl", text: `Super! Dokładnie o to prosił ${petObj.pl}! Bonus: podwójna przyjaźń i dwie złote gwiazdki!` }
      ]
    : [
        { lang: "pl", text: `Mniam, mniam! ${petObj.pl} zjada ze smakiem: ${foodObj.pl}!` },
        { lang: "en", text: `Yummy ${foodObj.en}!` }
      ];
  if (newLvInfo.level > oldLv) segs.push({ lang: "pl", text: `Brawo! ${petObj.pl} awansuje na poziom przyjaźni ${newLvInfo.level}!` });
  speakSequence(segs);
}

function renderAvatarItems() {
  const profKey = getActiveProfileKey(), p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  const container = document.getElementById("avatarItemsContainer");
  if (!container) return;
  const all131 = typeof getAll131OutfitsFlat === "function" ? getAll131OutfitsFlat() : [];
  const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.1";
  const countOwned = list => list.filter(it => p.unlockedItems.includes(it.src)).length;
  const tierTabs = [
    { id: "all", label: `Wszystkie (${countOwned(all131)}/${all131.length})` },
    { id: "bronze", label: `📦 Brązowa (${countOwned(all131.filter(i => i.tier === "bronze"))}/${all131.filter(i => i.tier === "bronze").length})` },
    { id: "silver", label: `🥈 Srebrna (${countOwned(all131.filter(i => i.tier === "silver"))}/${all131.filter(i => i.tier === "silver").length})` },
    { id: "gold", label: `👑 Złota (${countOwned(all131.filter(i => i.tier === "gold"))}/${all131.filter(i => i.tier === "gold").length})` }
  ];

  // SEKCJA V16.0: NAKLEJKA OBOK AWATARA (1 NAKLEJKA Z KLASERA)
  const v16On = typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true;
  let stickerOnClothesHtml = "";
  if (v16On) {
    const ownedStickerIds = new Set(state.stats.stickers || []);
    const ownedStickers = STICKER_POOL.filter(s => ownedStickerIds.has(s.id));
    const currentStickerId = (p.avatar && p.avatar.sticker) || "";
    const activeStickerObj = ownedStickers.find(s => s.id === currentStickerId);

    stickerOnClothesHtml = `
      <div id="wardrobeStickerSection" class="mb-4 p-3 rounded-2xl bg-pink-50/90 border-2 border-pink-300 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
          <h3 class="text-xs md:text-sm font-extrabold text-pink-900">✨ Naklejka obok awatara (1 sztuka) ${activeStickerObj ? `• Wybrana: ${activeStickerObj.icon} ${activeStickerObj.name}` : ""}</h3>
          <span class="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-white text-pink-800 border border-pink-300">W klaserze: ${ownedStickers.length}/100</span>
        </div>
        ${ownedStickers.length === 0
          ? `<div class="text-[11px] font-bold text-slate-500 bg-white/80 p-2.5 rounded-xl border border-pink-200">Otwieraj skrzynie, aby zdobyć naklejki — potem ustawisz ulubioną po lewej stronie obok bohatera!</div>`
          : `<div class="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto pr-1">
               <button type="button" onclick="equipAvatarSticker('')" class="kid-card px-2.5 py-1.5 rounded-xl border-2 text-xs font-extrabold ${!currentStickerId ? 'border-emerald-500 bg-emerald-50 text-emerald-900' : 'border-slate-200 bg-white text-slate-600'}">❌ Bez naklejki</button>
               ${ownedStickers.map(st => {
                 const isOn = currentStickerId === st.id;
                 return `<button type="button" onclick="equipAvatarSticker('${st.id}')" class="kid-card px-2 py-1 rounded-xl border-2 flex items-center gap-1 text-xs font-bold ${isOn ? 'border-pink-600 bg-pink-200 text-pink-950 ring-2 ring-pink-400' : 'border-pink-200 bg-white hover:bg-pink-100 text-slate-800'}" title="${st.name}">
                   <span class="text-lg">${st.icon}</span>
                   <span class="text-[10px]">${st.name}</span>
                 </button>`;
               }).join("")}
             </div>`}
      </div>
    `;
  }

  let html = `${stickerOnClothesHtml}<div class="flex flex-wrap gap-1.5 mb-3 pb-2 border-b border-indigo-100">${tierTabs.map(t => `<button onclick="setWardrobeTierFilter('${t.id}')" class="px-3 py-1.5 rounded-xl font-bold text-xs border-2 ${state.selectedWardrobeTier === t.id ? 'bg-indigo-600 text-white border-indigo-800' : 'bg-white text-slate-700 border-slate-200'}">${t.label}</button>`).join("")}</div>`;
  const categories = [{ key: "head", title: "🧢 Nakrycia głowy i Hełmy" }, { key: "torso", title: "👕 Koszulki, Kurtki i Zbroje" }, { key: "legs", title: "👖 Spodnie i Szorty" }];
  const filteredOutfits = state.selectedWardrobeTier === "all" ? all131 : all131.filter(it => it.tier === state.selectedWardrobeTier);
  categories.forEach(cat => {
    const rawCatItems = filteredOutfits.filter(it => it.slot === cat.key);
    const unlockedCatItems = rawCatItems.filter(it => p.unlockedItems.includes(it.src)).sort((a, b) => p.unlockedItems.indexOf(b.src) - p.unlockedItems.indexOf(a.src));
    const lockedCatItems = rawCatItems.filter(it => !p.unlockedItems.includes(it.src));
    const catItems = [...unlockedCatItems, ...lockedCatItems];

    html += `<div class="mb-4"><h3 class="text-sm font-extrabold text-slate-700 mb-2 border-b pb-1">${cat.title} (${unlockedCatItems.length}/${catItems.length})</h3><div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">`;
    catItems.forEach(item => {
      const isUnlocked = p.unlockedItems.includes(item.src), isEquipped = p.avatar && p.avatar[cat.key] === item.src;
      const tierBadgeColor = item.tier === "gold" ? "bg-amber-400 text-amber-950" : item.tier === "silver" ? "bg-slate-300 text-slate-800" : "bg-amber-700 text-white";
      const labelPl = item.displayName || item.name;
      html += isUnlocked
        ? `<div onclick="equipAvatarItem('${cat.key}', '${item.src}')" class="cursor-pointer rounded-2xl border-3 ${isEquipped ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400' : 'border-slate-200 bg-slate-50 hover:bg-white'} p-2 flex flex-col items-center justify-between text-center shadow-sm"><span class="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full ${tierBadgeColor} mb-1">${item.tierLabel}</span><img src="${item.src}?v=${ver}" loading="lazy" decoding="async" class="w-14 h-14 object-contain mb-1 drop-shadow" onerror="handleOutfitImgError(this, '${item.src}', '${item.fallbackSrc}')" /><div class="text-[10px] font-bold text-slate-700 leading-tight">${labelPl}</div>${isEquipped ? `<div class="text-[9px] mt-1 bg-emerald-500 text-white px-2 py-0.5 rounded-full font-extrabold">Założone ✓</div>` : ``}</div>`
        : `<div class="rounded-2xl border-2 border-slate-200 bg-slate-100 p-2 flex flex-col items-center justify-between text-center opacity-55"><span class="text-[9px] font-bold px-1.5 py-0.5 rounded-full ${tierBadgeColor} mb-1">${item.tierLabel}</span><div class="text-2xl my-2">🔒</div><div class="text-[10px] font-bold text-slate-500 leading-tight">${labelPl}</div></div>`;
    });
    html += `</div></div>`;
  });

  const allPets = typeof COMPANION_PETS !== "undefined" ? COMPANION_PETS : [];
  const unlockedPets = allPets.filter(a => (p.memoryAnimals || []).includes(a.id)).sort((a, b) => p.memoryAnimals.indexOf(b.id) - p.memoryAnimals.indexOf(a.id));
  const lockedPets = allPets.filter(a => !(p.memoryAnimals || []).includes(a.id));
  const sortedPets = [...unlockedPets, ...lockedPets];

  html += `<div id="companionPetsSection" class="mb-4 pt-2"><div class="flex items-center justify-between border-b border-amber-200 pb-1 mb-2"><h3 class="text-sm font-extrabold text-amber-800">🐾 Twój Towarzysz (Zwierzak)</h3><span class="text-xs font-extrabold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300">${unlockedPets.length}/${allPets.length}</span></div>`;
  const foodPool = typeof PET_FOOD_POOL !== "undefined" ? PET_FOOD_POOL : [];
  const ownedFoods = foodPool.filter(f => (p.petFood && p.petFood[f.id]) > 0);
  const activePetObj = allPets.find(a => a.id === (p.avatar && p.avatar.pet));
  const lvInfo = activePetObj ? getPetLevelInfo((p.petXp && p.petXp[activePetObj.id]) || 0) : null;
  const cravingFood = (activePetObj && ownedFoods.length > 0) ? ensurePetCravingFood(p, ownedFoods) : null;

  const cravingBannerHtml = (activePetObj && cravingFood)
    ? `<div class="mb-2.5 p-2.5 rounded-xl bg-amber-50 border-2 border-amber-300 flex items-center justify-between gap-2 shadow-sm">
         <div class="flex items-center gap-2 min-w-0">
           <span class="text-2xl shrink-0">${activePetObj.icon}</span>
           <div class="min-w-0">
             <div class="text-[11px] font-extrabold text-amber-950 truncate">„I'm hungry! Please give me ${formatEnglishFoodPhrase(cravingFood.en)}!”</div>
             <div class="text-[10px] font-bold text-emerald-700">🎁 Za podanie właściwego jedzenia: <strong>2x XP ❤️ oraz +2 ⭐</strong>!</div>
           </div>
         </div>
         <button type="button" onclick="speakPetCravingPrompt()" class="kid-card px-2.5 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-500 text-amber-950 font-extrabold text-xs shrink-0 shadow">🔊 Posłuchaj</button>
       </div>`
    : "";

  html += `<div id="petPantrySection" class="mb-3 p-3 rounded-2xl bg-emerald-50/90 border-2 border-emerald-300 shadow-sm"><div class="text-xs font-extrabold text-emerald-950 mb-2">🍎 Spiżarnia Zwierzaka ${activePetObj ? `• Karmisz: ${activePetObj.icon} ${activePetObj.pl} (Poziom ${lvInfo.level} • ${lvInfo.inLevel}/3 🍎)` : `• (Wybierz zwierzaka poniżej!)`}</div>${cravingBannerHtml}${ownedFoods.length === 0 ? `<div class="text-[11px] font-bold text-slate-500 bg-white/80 p-2.5 rounded-xl border border-emerald-200">Koszyk w spiżarni jest pusty! Otwieraj skrzynie z nagrodami, aby wylosować owoce i warzywa (po 1–5 sztuk)!</div>` : `<div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2">${ownedFoods.map(f => `<button onclick="feedCompanionPet('${f.id}')" class="kid-card cursor-pointer p-2 rounded-xl bg-white hover:bg-emerald-100 border-2 border-emerald-300 flex flex-col items-center shadow-sm"><div class="text-2xl">${f.icon}</div><div class="text-[10px] font-extrabold text-slate-800 mt-0.5">${f.pl}</div><span class="mt-0.5 px-2 py-0.5 rounded-full bg-emerald-600 text-white font-extrabold text-[9px]">Ilość: ${p.petFood[f.id]}x</span></button>`).join("")}</div>`}</div>`;
  html += `<div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2"><div onclick="equipAvatarItem('pet', '')" class="cursor-pointer rounded-2xl border-3 ${!p.avatar.pet ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400' : 'border-slate-200 bg-slate-50 hover:bg-white'} p-2 flex flex-col items-center justify-center text-center shadow-sm h-full min-h-[75px]"><div class="text-xl opacity-50 mb-1">❌</div><div class="text-[9px] font-bold text-slate-600">Schowaj</div></div>`;
  sortedPets.forEach(an => {
    const isUnlocked = (p.memoryAnimals || []).includes(an.id), isEquipped = p.avatar && p.avatar.pet === an.id, lv = getPetLevelInfo((p.petXp && p.petXp[an.id]) || 0);
    html += isUnlocked
      ? `<div onclick="equipAvatarItem('pet', '${an.id}')" class="cursor-pointer rounded-2xl border-3 ${isEquipped ? 'border-emerald-500 bg-emerald-50 ring-2 ring-emerald-400' : 'border-slate-200 bg-slate-50 hover:bg-white'} p-2 flex flex-col items-center justify-center text-center shadow-sm h-full min-h-[75px]"><div class="text-3xl float-anim mb-1">${an.icon}</div><div class="text-[10px] font-extrabold text-slate-800 leading-tight">${an.pl}</div><div class="text-[8px] font-bold text-amber-700">${lv.fed > 0 ? `❤️ Lv.${lv.level} (${lv.inLevel}/3)` : an.en}</div>${isEquipped ? `<div class="text-[8px] mt-1 bg-emerald-500 text-white px-2 py-0.5 rounded-full font-extrabold">Towarzyszy ✓</div>` : ``}</div>`
      : `<div class="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100/70 p-2 flex flex-col items-center justify-center text-center opacity-60 h-full min-h-[75px]"><div class="text-xl grayscale opacity-50 mb-1">🔒</div><div class="text-[10px] font-bold text-slate-500 leading-tight">${an.pl}</div><div class="text-[8px] text-slate-400">Ze skrzyni</div></div>`;
  });
  html += `</div></div>`;
  container.innerHTML = html;
}

function equipAvatarItem(category, itemSrc) {
  const profKey = getActiveProfileKey(), p = ensurePlayerStructure(state.stats[profKey]);
  if (!p.avatar) p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };
  p.avatar[category] = p.avatar[category] === itemSrc ? "" : itemSrc;
  state.stats[profKey] = p;
  if (typeof classifyHeadItem === "function" && category !== "pet") {
    if (category === "head") window._calibActiveType = classifyHeadItem(itemSrc);
    if (category === "torso") window._calibActiveType = classifyTorsoItem(itemSrc);
    if (category === "legs") window._calibActiveType = classifyLegsItem(itemSrc);
  }
  playEffect("beep"); updateAvatarPreviewWithCalibrator(); renderAvatarItems(); saveCloudData(); updateHeaderUI();
}
function setWardrobeTierFilter(tier) { state.selectedWardrobeTier = tier; renderAvatarItems(); }

function openGuideModal() {
  const modal = document.getElementById("guideModal");
  if (!modal) return;
  if (typeof syncVersionLabelsInDom === "function") syncVersionLabelsInDom();
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeGuideModal() {
  const modal = document.getElementById("guideModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
}

function unlockAllOutfitsForTesting() {
  const all131 = typeof getAll131OutfitsFlat === "function" ? getAll131OutfitsFlat().map(o => o.src) : [];
  const allPets = COMPANION_PETS.map(pet => pet.id);
  ["igor", "hubert", "tata"].forEach(k => {
    const p = ensurePlayerStructure(state.stats[k]);
    p.unlockedItems = Array.from(new Set([...p.unlockedItems, ...all131]));
    p.memoryAnimals = Array.from(new Set([...p.memoryAnimals, ...allPets]));
    p.wardrobeUpdatedAt = Date.now();
    state.stats[k] = p;
  });
  saveCloudData();
  if (typeof showParentStatus === "function") showParentStatus("🔓 Odblokowano wszystkie 131 przebrań i 50 zwierzaków dla testów!");
}

function lockAllOutfitsAfterTesting() {
  ["igor", "hubert", "tata"].forEach(k => {
    const p = ensurePlayerStructure(state.stats[k]);
    p.unlockedItems = [];
    p.memoryAnimals = [];
    p.avatar = { head: "", torso: "", legs: "", pet: "", sticker: "" };
    p.wardrobeUpdatedAt = Date.now();
    state.stats[k] = p;
  });
  saveCloudData();
  if (typeof showParentStatus === "function") showParentStatus("🔒 Zablokowano testowe ubranka i zwierzaki.");
}
