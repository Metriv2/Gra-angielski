/* ============================================================================
   PLIK: js/15-sentence-builder.js
   LEKCJA I MINI-GRA: "🧩 BUDOWNICZY ZDAŃ" (IGOR: 1 BRAKUJĄCY OBRAZEK Z 4 OPCJI,
   HUBERT: UKŁADANIE ZDANIA Z 3–4 KLOCKÓW, NA START testOnly: true U TATY)
   ============================================================================ */

const SENTENCE_BUILDER_LESSON_DEF = {
  id: "sentence_builder",
  title: "🧩 Budowniczy Zdań (Sentences)",
  subtitle: "Ułóż proste angielskie zdania ze słówek, które już znasz!",
  icon: "🧩💬",
  color: "from-violet-500 to-indigo-700",
  borderColor: "border-violet-400",
  type: "sentence_builder",
  testOnly: true,
  items: []
};

const SENTENCE_BUILDER_POOL = [
  {
    id: "sb_cat_box",
    en: "The cat is in the box.",
    pl: "Kot jest w pudełku.",
    sceneIcon: "🐱📦",
    blocks: ["The cat", "is in", "the box"],
    igorPrefix: "The cat is in the",
    igorTarget: { en: "box", pl: "pudełko", icon: "📦" },
    igorDistractors: [
      { en: "bed", pl: "łóżko", icon: "🛏️" },
      { en: "bag", pl: "plecak", icon: "🎒" },
      { en: "tree", pl: "drzewo", icon: "🌳" }
    ]
  },
  {
    id: "sb_dog_bag",
    en: "The dog is in the bag.",
    pl: "Piesek jest w plecaku.",
    sceneIcon: "🐶🎒",
    blocks: ["The dog", "is in", "the bag"],
    igorPrefix: "The dog is in the",
    igorTarget: { en: "bag", pl: "plecak", icon: "🎒" },
    igorDistractors: [
      { en: "box", pl: "pudełko", icon: "📦" },
      { en: "chair", pl: "krzesło", icon: "🪑" },
      { en: "basket", pl: "koszyk", icon: "🧺" }
    ]
  },
  {
    id: "sb_red_apple",
    en: "I like red apples.",
    pl: "Lubię czerwone jabłka.",
    sceneIcon: "❤️🍎",
    blocks: ["I like", "red", "apples"],
    igorPrefix: "I like red",
    igorTarget: { en: "apples", pl: "jabłka", icon: "🍎" },
    igorDistractors: [
      { en: "bananas", pl: "banany", icon: "🍌" },
      { en: "carrots", pl: "marchewki", icon: "🥕" },
      { en: "pears", pl: "gruszki", icon: "🍐" }
    ]
  },
  {
    id: "sb_yellow_banana",
    en: "I eat a yellow banana.",
    pl: "Jem żółtego banana.",
    sceneIcon: "😋🍌",
    blocks: ["I eat", "a yellow", "banana"],
    igorPrefix: "I eat a yellow",
    igorTarget: { en: "banana", pl: "banan", icon: "🍌" },
    igorDistractors: [
      { en: "strawberry", pl: "truskawka", icon: "🍓" },
      { en: "tomato", pl: "pomidor", icon: "🍅" },
      { en: "grapes", pl: "winogrona", icon: "🍇" }
    ]
  },
  {
    id: "sb_give_milk",
    en: "Please give me milk.",
    pl: "Poproszę mleko.",
    sceneIcon: "🙏🥛",
    blocks: ["Please", "give me", "milk"],
    igorPrefix: "Please give me",
    igorTarget: { en: "milk", pl: "mleko", icon: "🥛" },
    igorDistractors: [
      { en: "bread", pl: "chleb", icon: "🍞" },
      { en: "cheese", pl: "ser", icon: "🧀" },
      { en: "cake", pl: "ciasto", icon: "🍰" }
    ]
  },
  {
    id: "sb_give_bread",
    en: "Please give me bread.",
    pl: "Poproszę chleb.",
    sceneIcon: "🙏🍞",
    blocks: ["Please", "give me", "bread"],
    igorPrefix: "Please give me",
    igorTarget: { en: "bread", pl: "chleb", icon: "🍞" },
    igorDistractors: [
      { en: "cookie", pl: "ciastko", icon: "🍪" },
      { en: "milk", pl: "mleko", icon: "🥛" },
      { en: "honey", pl: "miód", icon: "🍯" }
    ]
  },
  {
    id: "sb_knee_hurts",
    en: "Ouch! My leg hurts.",
    pl: "Ała! Boli mnie noga.",
    sceneIcon: "🩹🦵",
    blocks: ["Ouch!", "My leg", "hurts"],
    igorPrefix: "Ouch! My ... hurts:",
    igorTarget: { en: "leg", pl: "noga", icon: "🦵" },
    igorDistractors: [
      { en: "nose", pl: "nos", icon: "👃" },
      { en: "arm", pl: "ręka", icon: "💪" },
      { en: "foot", pl: "stopa", icon: "🦶" }
    ]
  },
  {
    id: "sb_nose_hurts",
    en: "Ouch! My nose hurts.",
    pl: "Ała! Boli mnie nos.",
    sceneIcon: "🩹👃",
    blocks: ["Ouch!", "My nose", "hurts"],
    igorPrefix: "Ouch! My ... hurts:",
    igorTarget: { en: "nose", pl: "nos", icon: "👃" },
    igorDistractors: [
      { en: "eyes", pl: "oczy", icon: "👀" },
      { en: "ears", pl: "uszy", icon: "👂" },
      { en: "mouth", pl: "usta", icon: "👄" }
    ]
  },
  {
    id: "sb_green_frog",
    en: "The frog is green.",
    pl: "Żabka jest zielona.",
    sceneIcon: "🐸🟢",
    blocks: ["The frog", "is", "green"],
    igorPrefix: "The frog is",
    igorTarget: { en: "green", pl: "zielona", icon: "🟢" },
    igorDistractors: [
      { en: "red", pl: "czerwona", icon: "🔴" },
      { en: "blue", pl: "niebieska", icon: "🔵" },
      { en: "yellow", pl: "żółta", icon: "🟡" }
    ]
  },
  {
    id: "sb_big_lion",
    en: "I see a big lion.",
    pl: "Widzę dużego lwa.",
    sceneIcon: "👀🦁",
    blocks: ["I see", "a big", "lion"],
    igorPrefix: "I see a big",
    igorTarget: { en: "lion", pl: "lew", icon: "🦁" },
    igorDistractors: [
      { en: "monkey", pl: "małpka", icon: "🐒" },
      { en: "elephant", pl: "słoń", icon: "🐘" },
      { en: "zebra", pl: "zebra", icon: "🦓" }
    ]
  },
  {
    id: "sb_make_pancakes",
    en: "Let's make yummy pancakes.",
    pl: "Zróbmy pyszne pankejki.",
    sceneIcon: "👨‍🍳🥞",
    blocks: ["Let's make", "yummy", "pancakes"],
    igorPrefix: "Let's make yummy",
    igorTarget: { en: "pancakes", pl: "pankejki", icon: "🥞" },
    igorDistractors: [
      { en: "egg", pl: "jajko", icon: "🥚" },
      { en: "carrot", pl: "marchewka", icon: "🥕" },
      { en: "cheese", pl: "ser", icon: "🧀" }
    ]
  },
  {
    id: "sb_wear_hat",
    en: "The snowman wears a hat.",
    pl: "Bałwanek nosi czapkę.",
    sceneIcon: "⛄🎩",
    blocks: ["The snowman", "wears", "a hat"],
    igorPrefix: "The snowman wears a",
    igorTarget: { en: "hat", pl: "czapka", icon: "🎩" },
    igorDistractors: [
      { en: "scarf", pl: "szalik", icon: "🧣" },
      { en: "carrot", pl: "marchewka", icon: "🥕" },
      { en: "snowflake", pl: "płatek śniegu", icon: "❄️" }
    ]
  },
  {
    id: "sb_happy_grinch",
    en: "Grinch has a big heart.",
    pl: "Grinch ma wielkie serce.",
    sceneIcon: "💚❤️",
    blocks: ["Grinch", "has a", "big heart"],
    igorPrefix: "Grinch has a big",
    igorTarget: { en: "heart", pl: "serce", icon: "❤️" },
    igorDistractors: [
      { en: "star", pl: "gwiazda", icon: "⭐" },
      { en: "bell", pl: "dzwonek", icon: "🔔" },
      { en: "present", pl: "prezent", icon: "🎁" }
    ]
  },
  {
    id: "sb_blue_car",
    en: "I have a blue car.",
    pl: "Mam niebieski samochód.",
    sceneIcon: "🔵🚗",
    blocks: ["I have", "a blue", "car"],
    igorPrefix: "I have a blue",
    igorTarget: { en: "car", pl: "samochód", icon: "🚗" },
    igorDistractors: [
      { en: "bus", pl: "autobus", icon: "🚌" },
      { en: "train", pl: "pociąg", icon: "🚂" },
      { en: "rocket", pl: "rakieta", icon: "🚀" }
    ]
  }
];

(function registerSentenceBuilderIntoDatabases() {
  const insertInto = (arr) => {
    if (!Array.isArray(arr)) return;
    if (arr.some(l => l && l.id === SENTENCE_BUILDER_LESSON_DEF.id)) return;
    const memIdx = arr.findIndex(l => l && l.id === "memory_game");
    const copy = JSON.parse(JSON.stringify(SENTENCE_BUILDER_LESSON_DEF));
    if (memIdx >= 0) arr.splice(memIdx, 0, copy);
    else arr.push(copy);
  };
  if (typeof FULL_LESSONS_DATABASE !== "undefined") insertInto(FULL_LESSONS_DATABASE);
  if (typeof state !== "undefined" && state && Array.isArray(state.lessons)) insertInto(state.lessons);
})();

function startSentenceBuilderGame() {
  cancelAllSpeechAndTimers();
  if (typeof resetBrothersAndOverlayState === "function") resetBrothersAndOverlayState(true);
  if (!state.profile || state.profile === "duel") return showLessonMenu();

  state.currentLessonId = "sentence_builder";
  state.lastPlayedLessonId = "sentence_builder";
  state.currentSubMode = "sentence_builder";
  state.lastPlayedSubMode = "sentence_builder";
  state.isExamMode = false;
  state.isHardWordsMode = false;
  state.isSoloDragonMode = false;
  state.isRobotBossMode = false;
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  const totalQ = Math.min(state.questionsPerRound || 8, 8);
  const questions = shuffleArray(SENTENCE_BUILDER_POOL).slice(0, totalQ);

  state.sentenceGame = {
    questions,
    idx: 0,
    score: 0,
    mistakes: 0,
    results: [],
    builtBlocks: [],
    poolBlocks: [],
    igorChoices: [],
    answered: false
  };

  prepareSentenceQuestionState();
  renderSentenceBuilderQuestion(false);
}

function prepareSentenceQuestionState() {
  const sg = state.sentenceGame;
  if (!sg || sg.idx >= sg.questions.length) return;
  const q = sg.questions[sg.idx];
  sg.answered = false;
  sg.builtBlocks = [];
  sg.poolBlocks = shuffleArray(q.blocks.map((txt, i) => ({ id: i, text: txt, used: false })));
  sg.igorChoices = shuffleArray([q.igorTarget, ...q.igorDistractors]);
}

function renderSentenceBuilderTopBar() {
  const sg = state.sentenceGame;
  const totalQ = sg ? sg.questions.length : 1;
  const tataSwitchBar = state.profile === "tata"
    ? `<button onclick="toggleTataPreviewAge()" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'}">${state.tataPreviewAsIgor ? '👦 Widok: IGOR (4 l.) 🔄' : '🧑 Widok: HUBERT (6 l.) 🔄'}</button>`
    : "";

  let dotsHtml = "";
  for (let i = 0; i < totalQ; i++) {
    let txt = `${i + 1}`;
    let cls = "bg-slate-200 text-slate-600 border-slate-300";
    if (i < sg.idx) {
      cls = sg.results[i] === "correct" ? "bg-emerald-500 text-white border-emerald-600" : "bg-amber-500 text-white border-amber-600";
      txt = sg.results[i] === "correct" ? "✓" : "✗";
    } else if (i === sg.idx) {
      cls = "bg-amber-400 text-amber-950 border-amber-600 ring-2 ring-amber-600 animate-pulse font-extrabold";
    }
    dotsHtml += `<div class="w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${cls}">${txt}</div>`;
  }

  return `
    <div class="bg-white/95 rounded-2xl p-3 mb-3 border-2 border-violet-300 flex flex-col gap-2 shadow-sm">
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="flex flex-wrap items-center gap-2">
          <span class="px-3 py-1 rounded-xl bg-violet-600 text-white font-extrabold text-xs">🧩 Budowniczy Zdań</span>
          ${tataSwitchBar}
        </div>
        <button onclick="showLessonMenu()" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
        <span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}
      </div>
    </div>
  `;
}

function renderSentenceBuilderQuestion(skipSpeech = false) {
  const sg = state.sentenceGame;
  const mc = document.getElementById("mainContainer");
  if (!mc || !sg) return;

  if (sg.idx >= sg.questions.length) {
    return renderSentenceBuilderEndScreen();
  }

  const q = sg.questions[sg.idx];
  const isIgor = isEffectiveIgorMode("sentence_builder");
  const safeEn = q.en.replace(/'/g, "\\'");

  if (isIgor) {
    mc.innerHTML = `
      ${renderSentenceBuilderTopBar()}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-violet-400 p-4 md:p-6 text-center max-w-2xl mx-auto w-full">
        <div class="text-xs font-extrabold text-violet-700 uppercase mb-1">👦 Tryb Igora (4 l.) • Uzupełnij brakujący obrazek w zdaniu!</div>
        <div class="bg-violet-50 p-3.5 rounded-2xl border-2 border-violet-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="speakSequence([{lang:'en',text:'${safeEn}'}])" class="kid-card w-12 h-12 rounded-2xl bg-violet-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">„${q.igorPrefix} <span class="px-2 py-0.5 rounded-xl bg-amber-200 text-amber-950">___</span>”</div>
            <div class="text-xs font-bold text-slate-600 mt-0.5">${q.pl}</div>
          </div>
          <div class="text-4xl">${q.sceneIcon}</div>
        </div>
        <div id="sbFeedback" class="min-h-[30px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>
        <div class="grid grid-cols-2 gap-3.5 max-w-xl mx-auto">
          ${sg.igorChoices.map((ch, idx) => `
            <button id="sbIgorCard_${idx}" type="button" onclick="pickSentenceIgorChoice(${idx})"
              class="kid-card rounded-3xl border-4 border-violet-200 bg-slate-50 hover:border-violet-500 p-4 shadow flex flex-col items-center justify-between">
              <span class="text-6xl my-1 float-anim">${ch.icon}</span>
              <span class="w-full py-1.5 px-2 mt-2 rounded-xl bg-white border border-violet-200 font-extrabold text-sm text-slate-800">${ch.en}</span>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    mc.innerHTML = `
      ${renderSentenceBuilderTopBar()}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-violet-400 p-4 md:p-6 text-center max-w-2xl mx-auto w-full">
        <div class="text-xs font-extrabold text-violet-700 uppercase mb-1">🧑 Tryb Huberta (6 l.) • Ułóż zdanie z klocków w dobrej kolejności!</div>
        <div class="bg-violet-50 p-3.5 rounded-2xl border-2 border-violet-200 mb-3 flex items-center justify-between gap-2">
          <button onclick="speakSequence([{lang:'en',text:'${safeEn}'}])" class="kid-card w-12 h-12 rounded-2xl bg-violet-600 text-white text-2xl shadow flex items-center justify-center shrink-0">🔊</button>
          <div class="flex-1 text-left px-2">
            <div class="text-lg md:text-2xl font-extrabold text-slate-900">„${q.pl}”</div>
            <div class="text-xs font-bold text-slate-600">Posłuchaj po angielsku i kliknij klocki po kolei!</div>
          </div>
          <div class="text-5xl float-anim">${q.sceneIcon}</div>
        </div>

        <div class="min-h-[66px] p-3 rounded-2xl bg-indigo-50/80 border-3 border-dashed border-violet-300 flex flex-wrap items-center justify-center gap-2 mb-3">
          ${q.blocks.map((_, i) => {
            const placed = sg.builtBlocks[i];
            return placed
              ? `<span class="px-4 py-2 rounded-2xl bg-emerald-500 text-white font-extrabold text-base md:text-lg shadow pop-correct">${placed}</span>`
              : `<span class="px-4 py-2 rounded-2xl bg-white border-2 border-violet-200 text-violet-300 font-extrabold text-base">...</span>`;
          }).join("")}
        </div>

        <div id="sbFeedback" class="min-h-[30px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>

        <div class="flex flex-wrap justify-center gap-2.5 mt-2">
          ${sg.poolBlocks.map((blk, idx) => `
            <button id="sbBlock_${idx}" type="button" onclick="pickSentenceHubertBlock(${idx})" ${blk.used ? "disabled" : ""}
              class="kid-card px-5 py-3 rounded-2xl border-4 font-extrabold text-lg shadow-md ${
                blk.used
                  ? "border-slate-200 bg-slate-100 text-slate-300 opacity-40 cursor-not-allowed"
                  : "border-violet-400 bg-white hover:bg-violet-50 text-violet-950"
              }">
              ${blk.text}
            </button>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (!skipSpeech) {
    if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(550);
    speakSequence([{ lang: "en", text: q.en }]);
  }
}

function completeCurrentSentenceSuccess(q) {
  const sg = state.sentenceGame;
  sg.answered = true;
  sg.score++;
  sg.results.push(sg._hadMistake ? "wrong" : "correct");
  sg._hadMistake = false;

  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.stars = (p.stars || 0) + 1;
  p.sentencesBuilt = (p.sentencesBuilt || 0) + 1;
  state.stats[profKey] = p;
  if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "stars", 1);
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();

  playEffect("success");
  const fb = document.getElementById("sbFeedback");
  if (fb) fb.innerHTML = `<span class="text-emerald-600">🌟 Brawo! „${q.en}” (${q.pl})!</span>`;

  speakSequence([
    { lang: "en", text: q.en },
    { lang: "pl", text: `Świetnie! ${q.pl}` }
  ], () => {
    sg.idx++;
    prepareSentenceQuestionState();
    renderSentenceBuilderQuestion(false);
  });
}

function pickSentenceIgorChoice(idx) {
  const sg = state.sentenceGame;
  if (!sg || sg.answered) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const q = sg.questions[sg.idx];
  const chosen = sg.igorChoices[idx];
  const card = document.getElementById(`sbIgorCard_${idx}`);
  const fb = document.getElementById("sbFeedback");

  if (chosen.en === q.igorTarget.en) {
    if (card) card.classList.add("pop-correct");
    completeCurrentSentenceSuccess(q);
  } else {
    sg.mistakes++;
    sg._hadMistake = true;
    playEffect("wrong");
    if (card) { card.classList.add("shake-wrong"); setTimeout(() => card.classList.remove("shake-wrong"), 500); }
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ To jest ${chosen.pl} (${chosen.en}). Posłuchaj zdania jeszcze raz!</span>`;
    speakSequence([{ lang: "pl", text: `Oj nie, to jest ${chosen.pl}. Posłuchaj zdania:` }, { lang: "en", text: q.en }]);
  }
}

function pickSentenceHubertBlock(poolIdx) {
  const sg = state.sentenceGame;
  if (!sg || sg.answered) return;
  if (typeof isQuestionInputLocked === "function" && isQuestionInputLocked()) return;

  const q = sg.questions[sg.idx];
  const blk = sg.poolBlocks[poolIdx];
  if (!blk || blk.used) return;

  const expected = q.blocks[sg.builtBlocks.length];
  const btn = document.getElementById(`sbBlock_${poolIdx}`);
  const fb = document.getElementById("sbFeedback");

  if (blk.text === expected) {
    blk.used = true;
    sg.builtBlocks.push(blk.text);
    playEffect("beep");
    renderSentenceBuilderQuestion(true);
    if (sg.builtBlocks.length >= q.blocks.length) {
      completeCurrentSentenceSuccess(q);
    }
  } else {
    sg.mistakes++;
    sg._hadMistake = true;
    playEffect("wrong");
    if (btn) { btn.classList.add("shake-wrong"); setTimeout(() => btn.classList.remove("shake-wrong"), 500); }
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ Najpierw inny klocek! Kliknij 🔊 i posłuchaj początku zdania!</span>`;
    speakSequence([{ lang: "pl", text: "Posłuchaj uważnie zdania:" }, { lang: "en", text: q.en }]);
  }
}

function renderSentenceBuilderEndScreen() {
  const sg = state.sentenceGame;
  const profKey = getActiveProfileKey();
  const p = ensurePlayerStructure(state.stats[profKey]);
  p.cups = (p.cups || 0) + 1;
  p.lessonCounts["sentence_builder"] = (p.lessonCounts["sentence_builder"] || 0) + 1;
  if (sg.mistakes === 0) {
    p.perfectRounds = (p.perfectRounds || 0) + 1;
    if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "perfect", 1);
  }
  state.stats[profKey] = p;

  if (typeof recordPlayerActivity === "function") recordPlayerActivity(profKey, "sentence_builder");
  if (typeof advanceDailyQuestProgress === "function") advanceDailyQuestProgress(profKey, "rounds", 1);
  if (typeof checkAndUnlockAchievements === "function") checkAndUnlockAchievements(profKey);
  saveCloudData();
  if (typeof updateHeaderUI === "function") updateHeaderUI();
  playEffect("fanfare");

  const mc = document.getElementById("mainContainer");
  if (!mc) return;
  mc.innerHTML = `
    <div class="bg-white rounded-3xl shadow-2xl border-4 border-violet-400 p-6 text-center max-w-xl mx-auto">
      <div class="text-6xl mb-2">🧩🏆🎉</div>
      <h2 class="text-3xl font-extrabold text-violet-950 mb-2">Mistrz Zdań!</h2>
      <p class="text-slate-700 font-bold mb-4">Ułożyłeś <strong>${sg.score}/${sg.questions.length}</strong> zdań po angielsku (błędy: ${sg.mistakes})!</p>
      <div class="flex flex-col gap-2.5">
        <button onclick="startSentenceBuilderGame()" class="kid-card w-full py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-base shadow">🔄 Zagraj jeszcze raz</button>
        <button onclick="showLessonMenu()" class="kid-card w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-base shadow">🏠 Wróć do Lekcji</button>
      </div>
    </div>
  `;
  speakSequence([{ lang: "pl", text: "Brawo! Świetnie układasz angielskie zdania! Zdobywasz puchar!" }]);
}
