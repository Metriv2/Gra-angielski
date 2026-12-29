/* ============================================================================
   PLIK: js/15-sentence-builder.js
   LEKCJA I MINI-GRA: "🧩 BUDOWNICZY ZDAŃ (BEZ CZYTANIA)"
   IGOR (4 L.): SCENKI ZE SŁUCHU BEZ PODPOWIEDZI (4 OBRAZKI)
   HUBERT (6 L.): 3 OBRAZKOWE KLOCKI Z GŁOŚNIKIEM + 1 ZADANIE DO MIKROFONU
   NA START: testOnly: true (TYLKO KONTO TATA)
   ============================================================================ */

const SENTENCE_BUILDER_LESSON_DEF = {
  id: "sentence_builder",
  title: "🧩 Historyjki i Zdania (Sentences)",
  subtitle: "Posłuchaj zdania po angielsku i wskaż scenkę lub ułóż obrazkowe klocki (bez czytania)!",
  icon: "🧩🎧",
  color: "from-violet-500 to-indigo-700",
  borderColor: "border-violet-400",
  type: "sentence_builder",
  testOnly: true,
  items: []
};

function getSentenceBuilderPool() {
  const grinchSvg = typeof getCustomGrinchSvg === "function" ? getCustomGrinchSvg("grinch", 46) : "💚";
  return [
    {
      id: "sb_red_apple",
      en: "I like red apples",
      pl: "Lubię czerwone jabłka",
      micKeyword: "apple",
      blocks: [
        { icon: "💖", speakEn: "I like" },
        { icon: "🔴", speakEn: "red" },
        { icon: "🍎", speakEn: "apples" }
      ],
      sceneCorrect: { icons: "💖 🔴 🍎", labelPl: "Lubię czerwone jabłka" },
      sceneDistractors: [
        { icons: "💖 🟢 🍎", labelPl: "Zielone jabłko" },
        { icons: "💖 🔴 🍓", labelPl: "Czerwona truskawka" },
        { icons: "💖 🟡 🍌", labelPl: "Żółty banan" }
      ]
    },
    {
      id: "sb_yellow_banana",
      en: "I eat a yellow banana",
      pl: "Jem żółtego banana",
      micKeyword: "banana",
      blocks: [
        { icon: "😋", speakEn: "I eat" },
        { icon: "🟡", speakEn: "a yellow" },
        { icon: "🍌", speakEn: "banana" }
      ],
      sceneCorrect: { icons: "😋 🟡 🍌", labelPl: "Jem żółtego banana" },
      sceneDistractors: [
        { icons: "😋 🔴 🍎", labelPl: "Czerwone jabłko" },
        { icons: "😋 🟢 🍐", labelPl: "Zielona gruszka" },
        { icons: "😋 🟠 🥕", labelPl: "Pomarańczowa marchewka" }
      ]
    },
    {
      id: "sb_blue_car",
      en: "I have a blue car",
      pl: "Mam niebieski samochód",
      micKeyword: "blue car",
      blocks: [
        { icon: "🙋", speakEn: "I have" },
        { icon: "🔵", speakEn: "a blue" },
        { icon: "🚗", speakEn: "car" }
      ],
      sceneCorrect: { icons: "🙋 🔵 🚗", labelPl: "Niebieski samochód" },
      sceneDistractors: [
        { icons: "🙋 🔴 🚗", labelPl: "Czerwony samochód" },
        { icons: "🙋 🔵 🚌", labelPl: "Niebieski autobus" },
        { icons: "🙋 🟡 🚂", labelPl: "Żółty pociąg" }
      ]
    },
    {
      id: "sb_green_frog",
      en: "I see a green frog",
      pl: "Widzę zieloną żabkę",
      micKeyword: "green frog",
      blocks: [
        { icon: "👀", speakEn: "I see" },
        { icon: "🟢", speakEn: "a green" },
        { icon: "🐸", speakEn: "frog" }
      ],
      sceneCorrect: { icons: "👀 🟢 🐸", labelPl: "Zielona żabka" },
      sceneDistractors: [
        { icons: "👀 🟡 🦁", labelPl: "Żółty lew" },
        { icons: "👀 🟤 🐻", labelPl: "Brązowy miś" },
        { icons: "👀 🟢 🐊", labelPl: "Zielony krokodyl" }
      ]
    },
    {
      id: "sb_yellow_lion",
      en: "I see a yellow lion",
      pl: "Widzę żółtego lwa",
      micKeyword: "lion",
      blocks: [
        { icon: "👀", speakEn: "I see" },
        { icon: "🟡", speakEn: "a yellow" },
        { icon: "🦁", speakEn: "lion" }
      ],
      sceneCorrect: { icons: "👀 🟡 🦁", labelPl: "Żółty lew" },
      sceneDistractors: [
        { icons: "👀 🟤 🐒", labelPl: "Brązowa małpka" },
        { icons: "👀 ⚪ 🦓", labelPl: "Zebra" },
        { icons: "👀 🟠 🐯", labelPl: "Tygrys" }
      ]
    },
    {
      id: "sb_give_milk",
      en: "Please give me milk",
      pl: "Poproszę mleko",
      micKeyword: "milk",
      blocks: [
        { icon: "🙏", speakEn: "Please" },
        { icon: "🤲", speakEn: "give me" },
        { icon: "🥛", speakEn: "milk" }
      ],
      sceneCorrect: { icons: "🙏 🥛", labelPl: "Poproszę mleko" },
      sceneDistractors: [
        { icons: "🙏 🍞", labelPl: "Poproszę chleb" },
        { icons: "🙏 🧀", labelPl: "Poproszę ser" },
        { icons: "🙏 🍰", labelPl: "Poproszę ciasto" }
      ]
    },
    {
      id: "sb_give_bread",
      en: "Please give me bread",
      pl: "Poproszę chleb",
      micKeyword: "bread",
      blocks: [
        { icon: "🙏", speakEn: "Please" },
        { icon: "🤲", speakEn: "give me" },
        { icon: "🍞", speakEn: "bread" }
      ],
      sceneCorrect: { icons: "🙏 🍞", labelPl: "Poproszę chleb" },
      sceneDistractors: [
        { icons: "🙏 🍪", labelPl: "Poproszę ciasteczko" },
        { icons: "🙏 🥛", labelPl: "Poproszę mleko" },
        { icons: "🙏 🍯", labelPl: "Poproszę miód" }
      ]
    },
    {
      id: "sb_nose_hurts",
      en: "Ouch! My nose hurts",
      pl: "Ała! Boli mnie nos",
      micKeyword: "nose",
      blocks: [
        { icon: "🤕", speakEn: "Ouch!" },
        { icon: "👃", speakEn: "my nose" },
        { icon: "🩹", speakEn: "hurts" }
      ],
      sceneCorrect: { icons: "🩹 👃", labelPl: "Boli mnie nos" },
      sceneDistractors: [
        { icons: "🩹 👀", labelPl: "Bolą mnie oczy" },
        { icons: "🩹 👂", labelPl: "Bolą mnie uszy" },
        { icons: "🩹 👄", labelPl: "Bolą mnie usta" }
      ]
    },
    {
      id: "sb_leg_hurts",
      en: "Ouch! My leg hurts",
      pl: "Ała! Boli mnie noga",
      micKeyword: "leg",
      blocks: [
        { icon: "🤕", speakEn: "Ouch!" },
        { icon: "🦵", speakEn: "my leg" },
        { icon: "🩹", speakEn: "hurts" }
      ],
      sceneCorrect: { icons: "🩹 🦵", labelPl: "Boli mnie noga" },
      sceneDistractors: [
        { icons: "🩹 💪", labelPl: "Boli mnie ręka" },
        { icons: "🩹 🦶", labelPl: "Boli mnie stopa" },
        { icons: "🩹 👦", labelPl: "Boli mnie głowa" }
      ]
    },
    {
      id: "sb_yummy_pancakes",
      en: "I eat yummy pancakes",
      pl: "Jem pyszne pankejki",
      micKeyword: "pancakes",
      blocks: [
        { icon: "😋", speakEn: "I eat" },
        { icon: "⭐", speakEn: "yummy" },
        { icon: "🥞", speakEn: "pancakes" }
      ],
      sceneCorrect: { icons: "😋 🥞", labelPl: "Jem pyszne pankejki" },
      sceneDistractors: [
        { icons: "😋 🥚", labelPl: "Jem jajko" },
        { icons: "😋 🧀", labelPl: "Jem ser" },
        { icons: "😋 🥕", labelPl: "Jem marchewkę" }
      ]
    },
    {
      id: "sb_white_snowman",
      en: "I see a white snowman",
      pl: "Widzę białego bałwanka",
      micKeyword: "snowman",
      blocks: [
        { icon: "👀", speakEn: "I see" },
        { icon: "⚪", speakEn: "a white" },
        { icon: "⛄", speakEn: "snowman" }
      ],
      sceneCorrect: { icons: "👀 ⚪ ⛄", labelPl: "Biały bałwanek" },
      sceneDistractors: [
        { icons: "👀 🟢 🎄", labelPl: "Zielona choinka" },
        { icons: "👀 🟡 ⭐", labelPl: "Żółta gwiazda" },
        { icons: "👀 🔴 🎁", labelPl: "Czerwony prezent" }
      ]
    },
    {
      id: "sb_happy_grinch",
      en: "I like green Grinch",
      pl: "Lubię zielonego Grincha",
      micKeyword: "grinch",
      blocks: [
        { icon: "💖", speakEn: "I like" },
        { icon: "🟢", speakEn: "green" },
        { icon: grinchSvg, speakEn: "Grinch" }
      ],
      sceneCorrect: { icons: `💖 🟢 ${grinchSvg}`, labelPl: "Zielony Grinch" },
      sceneDistractors: [
        { icons: "💖 🔴 🎅", labelPl: "Czerwony Mikołaj" },
        { icons: "💖 ⚪ ⛄", labelPl: "Biały bałwanek" },
        { icons: "💖 🟤 🦌", labelPl: "Brązowy renifer" }
      ]
    }
  ];
}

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

function stopSentenceSpeechRec() {
  clearTimeout(window._sbMicSafetyTimer);
  window._sbMicSafetyTimer = null;
  window._sbMicListening = false;
  if (window._sbSpeechRec) {
    try { window._sbSpeechRec.onresult = null; window._sbSpeechRec.onend = null; window._sbSpeechRec.onerror = null; } catch (e) {}
    try { window._sbSpeechRec.abort(); } catch (e) {}
    window._sbSpeechRec = null;
  }
}

function startSentenceBuilderGame() {
  stopSentenceSpeechRec();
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

  const totalQ = Math.min(state.questionsPerRound || 6, 6);
  const questions = shuffleArray(getSentenceBuilderPool()).slice(0, totalQ);
  const allowVoice = !isEffectiveIgorMode("sentence_builder");
const voiceIdx = Math.max(1, Math.min(questions.length - 1, 2));
questions.forEach((q, i) => { q._isVoiceQuestion = allowVoice && (i === voiceIdx); });

  state.sentenceGame = {
    questions,
    idx: 0,
    score: 0,
    mistakes: 0,
    results: [],
    builtBlocks: [],
    poolBlocks: [],
    igorChoices: [],
    answered: false,
    introSpoken: false
  };

  prepareSentenceQuestionState();
  renderSentenceBuilderQuestion(false);
}

function prepareSentenceQuestionState() {
  const sg = state.sentenceGame;
  if (!sg || sg.idx >= sg.questions.length) return;
  const q = sg.questions[sg.idx];
  sg.answered = false;
  sg._hadMistake = false;
  sg.builtBlocks = [];
  sg.poolBlocks = shuffleArray(q.blocks.map((blk, i) => ({
    id: i,
    icon: blk.icon,
    speakEn: blk.speakEn,
    used: false
  })));
  sg.igorChoices = shuffleArray([
    { ...q.sceneCorrect, isCorrect: true },
    ...q.sceneDistractors.map(d => ({ ...d, isCorrect: false }))
  ]);
}

function renderSentenceBuilderTopBar() {
  const sg = state.sentenceGame;
  const totalQ = sg ? sg.questions.length : 1;
  const tataSwitchBar = state.profile === "tata"
    ? `<button onclick="stopSentenceSpeechRec(); toggleTataPreviewAge()" class="px-2.5 py-1 rounded-xl font-extrabold text-xs border-2 ${state.tataPreviewAsIgor ? 'bg-amber-400 text-amber-950 border-amber-600' : 'bg-sky-600 text-white border-sky-800'}">${state.tataPreviewAsIgor ? '👦 Widok: IGOR (4 l.) 🔄' : '🧑 Widok: HUBERT (6 l.) 🔄'}</button>`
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
          <span class="px-3 py-1 rounded-xl bg-violet-600 text-white font-extrabold text-xs">🧩 Historyjki i Zdania (bez czytania)</span>
          ${tataSwitchBar}
        </div>
        <button onclick="stopSentenceSpeechRec(); showLessonMenu();" class="px-3 py-1 rounded-xl bg-slate-100 text-xs font-bold hover:bg-slate-200">Menu 🏠</button>
      </div>
      <div class="flex flex-wrap items-center justify-center gap-1.5 pt-2 border-t border-slate-100">
        <span class="text-[10px] font-bold text-slate-500 mr-2 uppercase">Postęp:</span>${dotsHtml}
      </div>
    </div>
  `;
}

function speakSentencePrompt(withIntro = false) {
  const sg = state.sentenceGame;
  if (!sg || sg.idx >= sg.questions.length) return;
  const q = sg.questions[sg.idx];
  const isIgor = isEffectiveIgorMode("sentence_builder");
  const segs = [];

  if (withIntro) {
    segs.push({
      lang: "pl",
      text: isIgor
        ? "Posłuchaj całego zdania po angielsku i wybierz pasujący obrazek!"
        : "Posłuchaj zdania po angielsku i ułóż je po kolei z trzech obrazkowych klocków! Możesz odsłuchać każdy klocek małym głośnikiem!"
    });
  }

  if (q._isVoiceQuestion) {
    segs.push({ lang: "pl", text: "Uwaga! Teraz zadanie do mikrofonu! Posłuchaj i powtórz zdanie po angielsku:" });
    segs.push({ lang: "en", text: q.en });
  } else {
    segs.push({ lang: "en", text: q.en });
  }
  speakSequence(segs);
}

function previewSentenceBlockAudio(poolIdx) {
  stopSentenceSpeechRec();
  const sg = state.sentenceGame;
  if (!sg || sg.answered) return;
  const blk = sg.poolBlocks[poolIdx];
  if (!blk) return;
  speakSequence([{ lang: "en", text: blk.speakEn }]);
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

  // ZADANIE GŁOSOWE (1x W RUNDZIE — POWTÓRZ KRÓTKIE ZDANIE DO MIKROFONU)
  if (q._isVoiceQuestion) {
    mc.innerHTML = `
      ${renderSentenceBuilderTopBar()}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-rose-400 p-5 text-center max-w-2xl mx-auto w-full">
        <div class="text-xs font-extrabold text-rose-700 uppercase mb-2">🎤 Zadanie głosowe • Powtórz zdanie po angielsku!</div>
        <div class="text-5xl md:text-6xl my-3 flex items-center justify-center gap-3 float-anim">${q.sceneCorrect.icons}</div>
        <div class="text-sm font-bold text-slate-600 mb-3">Kliknij 🔊, posłuchaj uważnie, a potem kliknij 🎤 i powtórz!</div>
        <div id="sbFeedback" class="min-h-[32px] font-extrabold text-sm mb-3 flex items-center justify-center"></div>
        <div class="flex flex-wrap justify-center gap-2.5">
          <button type="button" onclick="stopSentenceSpeechRec(); speakSequence([{lang:'en',text:'${q.en.replace(/'/g,"\\'")}'}])"
            class="kid-card px-5 py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-extrabold text-sm shadow">
            🔊 Posłuchaj zdania
          </button>
          <button id="sbVoiceBtn" type="button" onclick="startSentenceVoiceCheck()"
            class="kid-card px-6 py-3 rounded-2xl ${window._sbMicListening ? 'bg-emerald-600 ring-4 ring-emerald-300' : 'bg-rose-600 hover:bg-rose-700'} text-white font-extrabold text-base shadow-lg">
            ${window._sbMicListening ? "🔴 Słucham... Mów!" : "🎤 Mów teraz!"}
          </button>
          <button type="button" onclick="approveSentenceVoiceStep('Zatwierdzone przez Tatę!')"
            class="kid-card px-4 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-emerald-950 font-extrabold text-xs border-2 border-emerald-700 shadow">
            🔒 Zalicz (Tata)
          </button>
        </div>
      </div>
    `;
  } else if (isIgor) {
    // IGOR (4 L.): CZYSTE SCENKI ZE SŁUCHU — ZERO TEKSTU I ZERO PODPOWIEDZI OBRAZKOWEJ U GÓRY
    mc.innerHTML = `
      ${renderSentenceBuilderTopBar()}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-violet-400 p-4 md:p-6 text-center max-w-2xl mx-auto w-full">
        <div class="text-xs font-extrabold text-violet-700 uppercase mb-2">👦 Tryb Igora (4 l.) • Posłuchaj zdania i wybierz pasującą scenkę!</div>
        <div class="bg-violet-50 p-4 rounded-2xl border-2 border-violet-200 mb-3 flex items-center justify-center gap-4">
          <span class="text-5xl float-anim">🦉</span>
          <button type="button" onclick="speakSentencePrompt(false)"
            class="kid-card px-6 py-3.5 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-lg shadow-lg flex items-center gap-2">
            <span class="text-2xl">🔊</span> Posłuchaj zdania!
          </button>
        </div>
        <div id="sbFeedback" class="min-h-[30px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>
        <div class="grid grid-cols-2 gap-3.5 max-w-xl mx-auto">
          ${sg.igorChoices.map((ch, idx) => `
            <button id="sbIgorCard_${idx}" type="button" onclick="pickSentenceIgorChoice(${idx})"
              class="kid-card rounded-3xl border-4 border-violet-200 bg-slate-50 hover:border-violet-500 p-5 shadow flex flex-col items-center justify-center min-h-[126px]">
              <div class="text-4xl md:text-5xl flex items-center justify-center gap-1.5 float-anim">${ch.icons}</div>
            </button>
          `).join("")}
        </div>
      </div>
    `;
  } else {
    // HUBERT (6 L.): 3 OBRAZKOWE KLOCKI Z GŁOŚNIKIEM — ZERO CZYTANIA
    mc.innerHTML = `
      ${renderSentenceBuilderTopBar()}
      <div class="bg-white rounded-3xl shadow-xl border-4 border-violet-400 p-4 md:p-6 text-center max-w-2xl mx-auto w-full">
        <div class="text-xs font-extrabold text-violet-700 uppercase mb-2">🧑 Tryb Huberta (6 l.) • Posłuchaj i ułóż po kolei 3 obrazkowe klocki!</div>
        <div class="bg-violet-50 p-3.5 rounded-2xl border-2 border-violet-200 mb-3 flex items-center justify-center gap-4">
          <span class="text-5xl float-anim">🦉</span>
          <button type="button" onclick="speakSentencePrompt(false)"
            class="kid-card px-6 py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-base md:text-lg shadow-lg flex items-center gap-2">
            <span class="text-2xl">🔊</span> Posłuchaj całego zdania!
          </button>
        </div>

        <div class="min-h-[78px] p-3 rounded-2xl bg-indigo-50/80 border-3 border-dashed border-violet-300 flex items-center justify-center gap-3 mb-3">
          ${q.blocks.map((_, i) => {
            const placed = sg.builtBlocks[i];
            return placed
              ? `<div class="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-emerald-100 border-3 border-emerald-500 flex items-center justify-center text-4xl shadow pop-correct">${placed.icon}</div>`
              : `<div class="w-16 h-16 md:w-20 md:h-20 rounded-2xl bg-white border-2 border-violet-200 text-violet-300 font-extrabold text-2xl flex items-center justify-center">${i + 1}</div>`;
          }).join("")}
        </div>

        <div id="sbFeedback" class="min-h-[30px] font-extrabold text-sm mb-2 flex items-center justify-center"></div>

        <div class="grid grid-cols-3 gap-3 max-w-lg mx-auto mt-2">
          ${sg.poolBlocks.map((blk, idx) => `
            <div id="sbBlock_${idx}" class="relative rounded-3xl border-4 p-3 flex flex-col items-center justify-between gap-2 shadow-md transition-all ${
              blk.used
                ? "border-slate-200 bg-slate-100 opacity-35"
                : "border-violet-400 bg-white hover:bg-violet-50"
            }">
              <button type="button" onclick="pickSentenceHubertBlock(${idx})" ${blk.used ? "disabled" : ""}
                class="kid-card w-full py-2 flex items-center justify-center text-5xl md:text-6xl">
                ${blk.icon}
              </button>
              <button type="button" onclick="event.stopPropagation(); previewSentenceBlockAudio(${idx})" ${blk.used ? "disabled" : ""}
                class="w-full py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 font-extrabold text-xs border border-sky-300">
                🔊 Odsłuchaj
              </button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  }

  if (!skipSpeech) {
    if (typeof lockQuestionInputBriefly === "function") lockQuestionInputBriefly(550);
    const shouldIntro = !sg.introSpoken && sg.idx === 0;
    if (shouldIntro) sg.introSpoken = true;
    speakSentencePrompt(shouldIntro);
  }
}

function completeCurrentSentenceSuccess(q, customPrefix = "") {
  stopSentenceSpeechRec();
  const sg = state.sentenceGame;
  if (!sg || sg.answered) return;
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
  if (fb) fb.innerHTML = `<span class="text-emerald-600">🌟 ${customPrefix ? customPrefix + " " : ""}Brawo! „${q.en}” (${q.pl})!</span>`;

  speakSequence([
    { lang: "en", text: q.en },
    { lang: "pl", text: `Świetnie! ${q.pl}!` }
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

  if (chosen && chosen.isCorrect) {
    if (card) card.classList.add("pop-correct");
    completeCurrentSentenceSuccess(q);
  } else {
    sg.mistakes++;
    sg._hadMistake = true;
    playEffect("wrong");
    if (card) { card.classList.add("shake-wrong"); setTimeout(() => card.classList.remove("shake-wrong"), 500); }
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ Nie ta scenka! Posłuchaj uważnie jeszcze raz!</span>`;
    speakSequence([{ lang: "pl", text: "Oj nie ta scenka! Posłuchaj uważnie zdania:" }, { lang: "en", text: q.en }]);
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
  const card = document.getElementById(`sbBlock_${poolIdx}`);
  const fb = document.getElementById("sbFeedback");

  if (expected && blk.speakEn === expected.speakEn) {
    blk.used = true;
    sg.builtBlocks.push(blk);
    playEffect("beep");
    renderSentenceBuilderQuestion(true);
    if (sg.builtBlocks.length >= q.blocks.length) {
      completeCurrentSentenceSuccess(q);
    } else {
      speakSequence([{ lang: "en", text: blk.speakEn }]);
    }
  } else {
    sg.mistakes++;
    sg._hadMistake = true;
    playEffect("wrong");
    if (card) { card.classList.add("shake-wrong"); setTimeout(() => card.classList.remove("shake-wrong"), 500); }
    if (fb) fb.innerHTML = `<span class="text-rose-600">❌ Ten klocek jest w innym miejscu zdania! Odsłuchaj całe zdanie 🔊!</span>`;
    speakSequence([{ lang: "pl", text: "Nie ten klocek na początek! Posłuchaj zdania:" }, { lang: "en", text: q.en }]);
  }
}

function approveSentenceVoiceStep(msg = "") {
  stopSentenceSpeechRec();
  const sg = state.sentenceGame;
  if (!sg || sg.answered) return;
  const q = sg.questions[sg.idx];
  if (!q) return;

  const profKey = getActiveProfileKey();
  if (state.stats && state.stats[profKey]) {
    state.stats[profKey].micCount = (state.stats[profKey].micCount || 0) + 1;
  }
  completeCurrentSentenceSuccess(q, msg);
}

function startSentenceVoiceCheck() {
  const sg = state.sentenceGame;
  if (!sg || sg.answered) return;
  const q = sg.questions[sg.idx];
  if (!q) return;

  if (window._sbMicListening) {
    stopSentenceSpeechRec();
    renderSentenceBuilderQuestion(true);
    return;
  }

  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  const fb = document.getElementById("sbFeedback");
  if (!SpeechRec) {
    if (fb) fb.innerHTML = `<span class="text-amber-700">Brak mikrofonu — kliknij 🔒 Zalicz (Tata)!</span>`;
    return;
  }

  stopSentenceSpeechRec();
  cancelAllSpeechAndTimers();
  playEffect("beep");
  window._sbMicListening = true;
  renderSentenceBuilderQuestion(true);
  const fbNow = document.getElementById("sbFeedback");
  if (fbNow) fbNow.innerHTML = `<span class="text-emerald-700">🎙️ SŁUCHAM! Powiedz głośno zdanie po angielsku!</span>`;

  let done = false;
  let lastHeard = "";
  setTimeout(() => {
    if (!window._sbMicListening || state.sentenceGame !== sg) return;
    try {
      const rec = new SpeechRec();
      window._sbSpeechRec = rec;
      rec.lang = "en-US";
      rec.interimResults = true;
      rec.maxAlternatives = 10;

      rec.onresult = (e) => {
        if (done) return;
        for (let i = e.resultIndex; i < e.results.length; i++) {
          for (let a = 0; a < e.results[i].length; a++) {
            const heard = (e.results[i][a].transcript || "").trim();
            if (heard) lastHeard = heard;
            const matchFull = typeof isSpeechMatchForWord === "function" && isSpeechMatchForWord(heard, q.en);
            const matchKey = q.micKeyword && typeof isSpeechMatchForWord === "function" && isSpeechMatchForWord(heard, q.micKeyword);
            if (matchFull || matchKey) {
              done = true;
              stopSentenceSpeechRec();
              setTimeout(() => approveSentenceVoiceStep(`Super wymowa („${heard}”)!`), 140);
              return;
            }
          }
        }
      };

      rec.onerror = () => {
        if (!done) {
          done = true;
          stopSentenceSpeechRec();
          if (state.sentenceGame === sg) renderSentenceBuilderQuestion(true);
        }
      };
      rec.onend = () => {
        if (!done) {
          done = true;
          stopSentenceSpeechRec();
          if (state.sentenceGame === sg) {
            renderSentenceBuilderQuestion(true);
            const fbEnd = document.getElementById("sbFeedback");
            if (fbEnd) {
              fbEnd.innerHTML = lastHeard
                ? `<span class="text-amber-800">🎧 Usłyszałem: „${lastHeard}”. Spróbuj jeszcze raz lub kliknij 🔒 Zalicz (Tata)!</span>`
                : `<span class="text-amber-800">🎧 Nic nie usłyszałem. Kliknij 🎤 Mów teraz jeszcze raz!</span>`;
            }
          }
        }
      };

      rec.start();
      window._sbMicSafetyTimer = setTimeout(() => { if (!done) { try { rec.stop(); } catch (err) {} } }, 7500);
    } catch (e) {
      stopSentenceSpeechRec();
      renderSentenceBuilderQuestion(true);
    }
  }, 160);
}

function renderSentenceBuilderEndScreen() {
  stopSentenceSpeechRec();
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
      <p class="text-slate-700 font-bold mb-4">Ukończyłeś <strong>${sg.score}/${sg.questions.length}</strong> zadań bez czytania (błędy: ${sg.mistakes})!</p>
      <div class="flex flex-col gap-2.5">
        <button onclick="startSentenceBuilderGame()" class="kid-card w-full py-3 rounded-2xl bg-violet-600 hover:bg-violet-700 text-white font-extrabold text-base shadow">🔄 Zagraj jeszcze raz</button>
        <button onclick="showLessonMenu()" class="kid-card w-full py-3 rounded-2xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-base shadow">🏠 Wróć do Lekcji</button>
      </div>
    </div>
  `;
  speakSequence([{ lang: "pl", text: "Brawo! Świetnie rozumiesz całe angielskie zdania! Zdobywasz puchar!" }]);
}
