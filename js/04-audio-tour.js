/* ============================================================================
   PLIK: js/04-audio-tour.js
   DŹWIĘKI (SMOK + ROBOT), LEKTOR + BLOKADA MIKROFONU, "CO NOWEGO?" I AWATAR SVG
   ============================================================================ */

function stopAllActiveMicrophonesSafely() {
  try {
    if (typeof stopActiveSpeechRecSafely === "function") stopActiveSpeechRecSafely();
  } catch (e) {}
  try {
    if (typeof stopSnowmanSpeechRec === "function") stopSnowmanSpeechRec();
  } catch (e) {}
  try {
    if (typeof stopXmasSpeechRec === "function") stopXmasSpeechRec();
  } catch (e) {}
  try {
    if (typeof stopGrinchSpeechRec === "function") stopGrinchSpeechRec();
  } catch (e) {}
  try {
    if (window._activeSpeechRec) {
      try { window._activeSpeechRec.onresult = null; window._activeSpeechRec.onend = null; window._activeSpeechRec.onerror = null; } catch (err) {}
      try { window._activeSpeechRec.abort(); } catch (err) {}
      window._activeSpeechRec = null;
    }
  } catch (e) {}
  try {
    if (window._pancakeSpeechRec) {
      try { window._pancakeSpeechRec.onresult = null; window._pancakeSpeechRec.onend = null; window._pancakeSpeechRec.onerror = null; } catch (err) {}
      try { window._pancakeSpeechRec.abort(); } catch (err) {}
      window._pancakeSpeechRec = null;
    }
  } catch (e) {}
}

function playEffect(type) {
  if (type === "wrong") {
    window._armWrongSpeechLockAt = Date.now();
    if (typeof state !== "undefined" && state) {
      state.inputLockedUntil = Math.max(state.inputLockedUntil || 0, Date.now() + 900);
    }
  }
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;

    const compressor = audioCtx.createDynamicsCompressor();
    compressor.threshold.setValueAtTime(-12, now);
    compressor.knee.setValueAtTime(18, now);
    compressor.ratio.setValueAtTime(6, now);
    compressor.attack.setValueAtTime(0.005, now);
    compressor.release.setValueAtTime(0.2, now);
    compressor.connect(audioCtx.destination);

    if (type === "robot_alarm") {
      [0, 0.34, 0.68].forEach((offset, idx) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = "square";
        osc.frequency.setValueAtTime(idx % 2 === 0 ? 220 : 330, now + offset);
        osc.frequency.exponentialRampToValueAtTime(idx % 2 === 0 ? 520 : 190, now + offset + 0.28);
        g.gain.setValueAtTime(0.02, now + offset);
        g.gain.linearRampToValueAtTime(0.45, now + offset + 0.05);
        g.gain.exponentialRampToValueAtTime(0.001, now + offset + 0.3);
        osc.connect(g);
        g.connect(compressor);
        osc.start(now + offset);
        osc.stop(now + offset + 0.31);
      });
      const sub = audioCtx.createOscillator();
      const subG = audioCtx.createGain();
      sub.type = "sawtooth";
      sub.frequency.setValueAtTime(92, now);
      sub.frequency.linearRampToValueAtTime(58, now + 1.05);
      subG.gain.setValueAtTime(0.42, now);
      subG.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
      sub.connect(subG);
      subG.connect(compressor);
      sub.start(now);
      sub.stop(now + 1.1);
      return;
    }

    if (type === "robot_hit") {
      const bufferSize = Math.floor(audioCtx.sampleRate * 0.42);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = (Math.random() * 2 - 1) * (i % 14 < 7 ? 1 : 0.2);

      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;
      const bp = audioCtx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1900, now);
      bp.frequency.exponentialRampToValueAtTime(420, now + 0.4);
      bp.Q.value = 2.4;
      const nGain = audioCtx.createGain();
      nGain.gain.setValueAtTime(0.75, now);
      nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.41);
      noise.connect(bp);
      bp.connect(nGain);
      nGain.connect(compressor);
      noise.start(now);
      noise.stop(now + 0.42);

      [523.25, 659.25, 880, 1174.66].forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = i === 0 ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(freq, now + 0.12 + i * 0.04);
        g.gain.setValueAtTime(0.35, now + 0.12 + i * 0.04);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.72);
        osc.connect(g);
        g.connect(compressor);
        osc.start(now + 0.12 + i * 0.04);
        osc.stop(now + 0.75);
      });
      return;
    }

    if (type === "robot_laser") {
      const laser = audioCtx.createOscillator();
      const lGain = audioCtx.createGain();
      laser.type = "sawtooth";
      laser.frequency.setValueAtTime(1650, now);
      laser.frequency.exponentialRampToValueAtTime(140, now + 0.75);
      lGain.gain.setValueAtTime(0.7, now);
      lGain.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
      laser.connect(lGain);
      lGain.connect(compressor);
      laser.start(now);
      laser.stop(now + 0.8);

      const laser2 = audioCtx.createOscillator();
      const l2Gain = audioCtx.createGain();
      laser2.type = "square";
      laser2.frequency.setValueAtTime(840, now + 0.18);
      laser2.frequency.exponentialRampToValueAtTime(85, now + 1.05);
      l2Gain.gain.setValueAtTime(0.55, now + 0.18);
      l2Gain.gain.exponentialRampToValueAtTime(0.001, now + 1.08);
      laser2.connect(l2Gain);
      l2Gain.connect(compressor);
      laser2.start(now + 0.18);
      laser2.stop(now + 1.1);
      return;
    }

    if (type === "dragon_roar") {
      const filter = audioCtx.createBiquadFilter();
      filter.type = "lowpass";
      filter.frequency.setValueAtTime(620, now);
      filter.frequency.exponentialRampToValueAtTime(240, now + 1.15);
      filter.connect(compressor);

      const osc1 = audioCtx.createOscillator();
      const osc2 = audioCtx.createOscillator();
      const osc3 = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc1.type = "sawtooth";
      osc2.type = "triangle";
      osc3.type = "sawtooth";

      osc1.frequency.setValueAtTime(150, now);
      osc1.frequency.linearRampToValueAtTime(195, now + 0.28);
      osc1.frequency.exponentialRampToValueAtTime(68, now + 1.15);

      osc2.frequency.setValueAtTime(75, now);
      osc2.frequency.exponentialRampToValueAtTime(40, now + 1.15);

      osc3.frequency.setValueAtTime(112, now);
      osc3.frequency.exponentialRampToValueAtTime(52, now + 1.15);

      gain.gain.setValueAtTime(0.02, now);
      gain.gain.linearRampToValueAtTime(0.72, now + 0.14);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.18);

      osc1.connect(gain);
      osc2.connect(gain);
      osc3.connect(gain);
      gain.connect(filter);

      osc1.start(now); osc2.start(now); osc3.start(now);
      osc1.stop(now + 1.2); osc2.stop(now + 1.2); osc3.stop(now + 1.2);
      return;
    }

    if (type === "sword_hit") {
      const swoosh = audioCtx.createOscillator();
      const swooshGain = audioCtx.createGain();
      swoosh.type = "triangle";
      swoosh.frequency.setValueAtTime(540, now);
      swoosh.frequency.exponentialRampToValueAtTime(1600, now + 0.14);
      swoosh.frequency.exponentialRampToValueAtTime(180, now + 0.34);
      swooshGain.gain.setValueAtTime(0.65, now);
      swooshGain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
      swoosh.connect(swooshGain);
      swooshGain.connect(compressor);
      swoosh.start(now);
      swoosh.stop(now + 0.36);

      [95, 523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = idx === 0 ? "sawtooth" : "triangle";
        osc.frequency.setValueAtTime(freq, now + 0.15);
        if (idx === 0) osc.frequency.exponentialRampToValueAtTime(38, now + 0.7);
        g.gain.setValueAtTime(idx === 0 ? 0.75 : 0.36, now + 0.15);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
        osc.connect(g);
        g.connect(compressor);
        osc.start(now + 0.15);
        osc.stop(now + 0.8);
      });
      return;
    }

    if (type === "dragon_fire") {
      const bufferSize = Math.floor(audioCtx.sampleRate * 1.25);
      const noiseBuffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
      const data = noiseBuffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) data[i] = Math.random() * 2 - 1;

      const noise = audioCtx.createBufferSource();
      noise.buffer = noiseBuffer;

      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(920, now);
      filter.frequency.exponentialRampToValueAtTime(220, now + 1.2);
      filter.Q.value = 1.2;

      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.03, now);
      gain.gain.linearRampToValueAtTime(0.85, now + 0.15);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 1.22);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(compressor);
      noise.start(now);
      noise.stop(now + 1.24);

      const rumble = audioCtx.createOscillator();
      const rGain = audioCtx.createGain();
      rumble.type = "sawtooth";
      rumble.frequency.setValueAtTime(95, now);
      rumble.frequency.exponentialRampToValueAtTime(40, now + 1.15);
      rGain.gain.setValueAtTime(0.62, now);
      rGain.gain.exponentialRampToValueAtTime(0.001, now + 1.18);
      rumble.connect(rGain);
      rGain.connect(compressor);
      rumble.start(now);
      rumble.stop(now + 1.2);
      return;
    }

    const notes = type === "success" ? [523.25, 659.25, 783.99, 1046.5] : type === "wrong" ? [240, 180] : type === "beep" ? [880] : [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator(), gain = audioCtx.createGain();
      osc.type = type === "wrong" ? "sawtooth" : "triangle";
      osc.frequency.setValueAtTime(freq, now + idx * 0.09);
      gain.gain.setValueAtTime(0.24, now + idx * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.09 + 0.24);
      osc.connect(gain); gain.connect(compressor);
      osc.start(now + idx * 0.09); osc.stop(now + idx * 0.09 + 0.25);
    });
  } catch (e) {}
}

function cancelAllSpeechAndTimers() {
  stopAllActiveMicrophonesSafely();
  activeSpeechToken++;
  if (pendingAdvanceTimer) { clearTimeout(pendingAdvanceTimer); pendingAdvanceTimer = null; }
  if (window._wrongAnswerLocked) {
    window._wrongAnswerLocked = false;
    if (typeof state !== "undefined" && state) state.inputLockedUntil = 0;
  }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".tutorial-highlight").forEach(el => el.classList.remove("tutorial-highlight", "word-glow"));
  setOwlFloatingGuide(false);
  updateWhatsNewButtonGlow();
}

function speakSequence(segments, onComplete = null) {
  const lockUntilSpeechDone = Boolean(window._armWrongSpeechLockAt && (Date.now() - window._armWrongSpeechLockAt) < 400);
  window._armWrongSpeechLockAt = 0;

  stopAllActiveMicrophonesSafely();
  cancelAllSpeechAndTimers();
  const myToken = activeSpeechToken;

  const releaseWrongLock = () => {
    if (lockUntilSpeechDone && myToken === activeSpeechToken) {
      window._wrongAnswerLocked = false;
      if (typeof state !== "undefined" && state) state.inputLockedUntil = 0;
    }
  };

  if (lockUntilSpeechDone) {
    const totalChars = (Array.isArray(segments) ? segments : []).reduce(
      (acc, s) => acc + ((s && s.text) ? String(s.text).length : 0),
      0
    );
    const maxLockMs = Math.min(14000, Math.max(4500, totalChars * 140 + 1800));
    window._wrongAnswerLocked = true;
    if (typeof state !== "undefined" && state) state.inputLockedUntil = Date.now() + maxLockMs;
  }

  if (!("speechSynthesis" in window) || !segments || !segments.length) {
    pendingAdvanceTimer = setTimeout(() => {
      releaseWrongLock();
      if (onComplete && myToken === activeSpeechToken) onComplete();
    }, 800);
    return;
  }
  let idx = 0;
  let lastLang = "";

  function next() {
    if (myToken !== activeSpeechToken) return;
    if (idx >= segments.length) {
      releaseWrongLock();
      if (onComplete) pendingAdvanceTimer = setTimeout(() => { if (myToken === activeSpeechToken) onComplete(); }, 450);
      return;
    }
    const seg = segments[idx++];
    if (!seg || !seg.text) { next(); return; }
    if (seg.onStart) seg.onStart();

    const voices = window.speechSynthesis.getVoices();
    const utter = new SpeechSynthesisUtterance(String(seg.text).toLowerCase());
    window._activeUtterance = utter;

    if (seg.lang === "en") {
      utter.lang = "en-GB";
      const enV = voices.find(v => v.lang.startsWith("en-GB") || v.lang.startsWith("en-US") || v.lang.startsWith("en"));
      if (enV) utter.voice = enV;
      utter.rate = state.turtleMode ? 0.6 : 0.85;
    } else {
      utter.lang = "pl-PL";
      const plV = voices.find(v => v.lang.startsWith("pl"));
      if (plV) utter.voice = plV;
      utter.rate = 1.02;
    }

    const switchDelay = (lastLang && lastLang !== seg.lang) ? 90 : 0;
    lastLang = seg.lang;

    let done = false;
    const finish = () => {
      if (done || myToken !== activeSpeechToken) return;
      done = true;
      if (seg.onEnd) seg.onEnd();
      next();
    };
    const safety = setTimeout(finish, Math.max(4500, seg.text.length * 150) + switchDelay);
    utter.onend = () => { clearTimeout(safety); finish(); };
    utter.onerror = () => { clearTimeout(safety); finish(); };

    setTimeout(() => {
      if (myToken !== activeSpeechToken || done) return;
      try {
        window.speechSynthesis.speak(utter);
      } catch (e) {
        clearTimeout(safety);
        finish();
      }
    }, switchDelay);
  }

  setTimeout(() => {
    if (myToken === activeSpeechToken) next();
  }, 70);
}

function getPetLevelInfo(xp) {
  const fed = xp || 0;
  const level = Math.floor(fed / 3) + 1;
  const inLevel = fed % 3;
  return { level, fed, inLevel, nextTarget: 3 };
}

function getEffectiveAnnouncementVersion() {
  const v16On = typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true;
  if (v16On) return typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.1";
  return "15.2";
}

function shouldGlowWhatsNew() {
  if (!state.profile || state.profile === "duel") return false;
  const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
  const p = state.stats[profKey];
  const ver = getEffectiveAnnouncementVersion();
  return !p || p.seenVersion !== ver;
}

function updateWhatsNewButtonGlow() {
  const btn = document.getElementById("navWhatsNewBtn");
  if (!btn) return;
  const inRound = Boolean(
    state.currentLessonId || state.isExamMode || state.isHardWordsMode ||
    (typeof isAnyBossBattleMode === "function" && isAnyBossBattleMode()) || state.profile === "duel"
  );
  if (inRound) {
    btn.classList.add("hidden");
    btn.classList.remove("tutorial-highlight");
    return;
  }
  btn.classList.remove("hidden");
  btn.classList.toggle("tutorial-highlight", shouldGlowWhatsNew());
}

function checkAutoShowWhatsNewOnVersionChange(profKey) {
  if (!PROFILE_META[profKey]) return false;
  const p = ensurePlayerStructure(state.stats[profKey]);
  const ver = getEffectiveAnnouncementVersion();
  if (p.seenVersion === ver) return false;
  setTimeout(() => {
    openWhatsNewModal(false);
  }, 350);
  return true;
}

function setOwlFloatingGuide(visible, titleText = "", stepText = "") {
  let bar = document.getElementById("owlTourFloatingBanner");
  if (!bar) {
    bar = document.createElement("div");
    bar.id = "owlTourFloatingBanner";
    bar.className = "fixed bottom-3 left-1/2 -translate-x-1/2 z-[80] max-w-2xl w-[95%] bg-gradient-to-r from-amber-100 via-yellow-50 to-amber-100 border-4 border-amber-500 rounded-3xl p-3.5 shadow-2xl hidden";
    document.body.appendChild(bar);
  }
  if (!visible) { bar.classList.add("hidden"); return; }
  bar.classList.remove("hidden");
  bar.innerHTML = `
    <div class="flex items-center justify-between gap-3">
      <div class="flex items-center gap-3 text-left">
        <span class="text-4xl float-anim shrink-0">🦉👉</span>
        <div>
          <div class="text-xs font-extrabold uppercase text-amber-900">${titleText}</div>
          <div class="text-xs md:text-sm font-bold text-slate-900 leading-snug mt-0.5">${stepText}</div>
        </div>
      </div>
      <button onclick="stopWhatsNewLiveTour()" class="shrink-0 px-3.5 py-2 rounded-2xl bg-rose-600 hover:bg-rose-700 text-white font-extrabold text-xs shadow">
        ⏹️ Zakończ pokaz
      </button>
    </div>
  `;
}

function hideModalSilently(modalId) {
  const m = document.getElementById(modalId);
  if (m) {
    m.classList.add("hidden");
    m.classList.remove("flex");
  }
}

function stopWhatsNewLiveTour() {
  cancelAllSpeechAndTimers();
  setOwlFloatingGuide(false);
  hideModalSilently("avatarModal");
  hideModalSilently("chestShopModal");
  hideModalSilently("badgesModal");
  if (state.profile && typeof showLessonMenu === "function") showLessonMenu();
}

function launchShopSellerFromWhatsNew() {
  closeWhatsNewModal();
  const shopLesson = Array.isArray(state.lessons)
    ? state.lessons.find(l => l && l.type === "vocab_and_shop")
    : null;
  if (shopLesson && typeof startLesson === "function") {
    startLesson(shopLesson.id, "shop_seller_game");
  }
}

function openWhatsNewModal(startTourAfter = false) {
  cancelAllSpeechAndTimers();
  const v16On = typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true;
  const ver = getEffectiveAnnouncementVersion();

  if (state.profile && state.profile !== "duel") {
    const profKey = (state.profile === "hubert" || state.profile === "tata") ? state.profile : "igor";
    state.stats[profKey] = ensurePlayerStructure(state.stats[profKey]);
    if (state.stats[profKey].seenVersion !== ver) {
      state.stats[profKey].seenVersion = ver;
      saveCloudData();
    }
  }
  updateWhatsNewButtonGlow();
  const menuBtn = document.getElementById("menuWhatsNewBtn");
  if (menuBtn) menuBtn.classList.remove("tutorial-highlight");

  const xmasLesson = Array.isArray(state.lessons) ? state.lessons.find(l => l && l.id === "christmas_santa") : null;
  const grinchLesson = Array.isArray(state.lessons) ? state.lessons.find(l => l && l.id === "grinch_story") : null;
  const canPlayXmas = Boolean(xmasLesson && (!xmasLesson.testOnly || state.profile === "tata"));
  const canPlayGrinch = Boolean(grinchLesson && (!grinchLesson.testOnly || state.profile === "tata"));

  const itemsList = v16On
    ? [
        {
          icon: "🎄🎅",
          title: "Powstała nowa świąteczna gra: Święta i Choinka!",
          desc: "Ubierz choinkę ozdobami po angielsku, wybierz foremkę, upiecz i pomaluj piernika palcem kolorowymi pisakami, a na koniec przygotuj mleko dla Mikołaja i marchewkę dla renifera!"
        },
        {
          icon: "🧑‍💼🛍️",
          title: "Nowa opcja w lekcji „Sklep i Piekarnia”: Sprzedawca!",
          desc: "W lekcji Sklep i Piekarnia doszła nowa opcja Sprzedawca! Teraz to Ty stajesz za ladą sklepową i podajesz Sówce produkty, o które poprosi po angielsku!"
        },
        {
          icon: "💚🏔️",
          title: "Nowa lekcja: Grinch i Emocje + tajna niespodzianka za 0 błędów!",
          desc: "Poznaj słówka o Grinchu i emocjach (Happy, Sad, Grumpy, Cave, Heart), a jeśli przejdziesz rundę bez ani jednego błędu — uważaj, bo Grinch spróbuje coś ukraść!"
        }
      ]
    : [
        {
          icon: "⛄🧣",
          title: "Lekcja i gra: Ulep i Ubierz Bałwana!",
          desc: "Kliknij zimowy kafelek ⛄ Bałwanek i Zima, ulep bałwanka z trzech kul i ubierz go po angielsku!"
        },
        {
          icon: "🛒🎁",
          title: "Osobny Sklepik ze Skrzyniami na samej górze!",
          desc: "Kliknij u góry złoty przycisk 🎁🛒 Skrzynki, żeby sprawdzić gwiazdki i kupić skrzynię!"
        }
      ];

  const box = document.getElementById("whatsNewContentBox");
  if (box) {
    const quickToursHtml = (state.profile && state.profile !== "duel" && v16On)
      ? `<div class="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
           ${canPlayXmas ? `
             <button onclick="closeWhatsNewModal(); startLesson('christmas_santa','christmas_tree_game');" class="kid-card py-3 px-3 rounded-2xl bg-gradient-to-r from-red-500 to-emerald-600 hover:opacity-95 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-1.5">
               <span>🎄🎅</span> Święta i Choinka!
             </button>
           ` : ""}
           <button onclick="launchShopSellerFromWhatsNew()" class="kid-card py-3 px-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:opacity-95 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-1.5">
             <span>🧑‍💼🛍️</span> Sprzedawca w Sklepie!
           </button>
           ${canPlayGrinch ? `
             <button onclick="closeWhatsNewModal(); startLesson('grinch_story');" class="kid-card py-3 px-3 rounded-2xl bg-gradient-to-r from-lime-500 to-emerald-700 hover:opacity-95 text-white font-extrabold text-xs shadow-lg flex items-center justify-center gap-1.5">
               <span>💚🏔️</span> Grinch i Emocje!
             </button>
           ` : ""}
         </div>`
      : "";

    box.innerHTML = itemsList.map(item => `
      <div class="p-3.5 rounded-2xl bg-rose-50/70 border-2 border-rose-200 flex items-start gap-3">
        <span class="text-3xl shrink-0">${item.icon}</span>
        <div>
          <div class="font-extrabold text-rose-950 text-sm md:text-base">${item.title}</div>
          <div class="text-xs md:text-sm font-bold text-slate-700 mt-0.5">${item.desc}</div>
        </div>
      </div>
    `).join("") + quickToursHtml;
  }

  const m = document.getElementById("whatsNewModal");
  if (m) {
    m.classList.remove("hidden");
    m.classList.add("flex");
  }
  if (typeof syncVersionLabelsInDom === "function") syncVersionLabelsInDom();

  const kidName = state.profile === "igor" ? "Igor" : state.profile === "hubert" ? "Hubert" : "Tato";
  const summaryText = itemsList.map((it, i) => `${i + 1}. ${it.title} ${it.desc}`).join(" ");
  speakSequence([
    { lang: "pl", text: `Huhu! Cześć ${kidName}! Pojawiła się nowa Wersja ${ver}! Posłuchaj, co nowego dla Ciebie: ${summaryText}` }
  ], () => {
    if (startTourAfter) speakWhatsNewTour(0);
  });
}

function closeWhatsNewModal() {
  cancelAllSpeechAndTimers();
  setOwlFloatingGuide(false);
  hideModalSilently("whatsNewModal");
  if (state.profile && PROFILE_META[state.profile]) {
    checkPendingDadChestsForPlayer(state.profile);
  }
}

function speakWhatsNewTour(onlyStep = 0) {
  hideModalSilently("whatsNewModal");
  hideModalSilently("avatarModal");
  hideModalSilently("chestShopModal");
  hideModalSilently("badgesModal");
  hideModalSilently("stickersModal");
  const v16On = typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true;
  state.activeMenuTab = "lessons";
  if (typeof showLessonMenu === "function") showLessonMenu();

  const ver = getEffectiveAnnouncementVersion();
  const kidName = state.profile === "igor" ? "Igor" : state.profile === "hubert" ? "Hubert" : "Tato";
  const hl = (elOrId, on) => {
    const el = typeof elOrId === "string" ? document.getElementById(elOrId) : elOrId;
    if (el) {
      el.classList.toggle("tutorial-highlight", on);
      if (on) el.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };
  const shopLesson = Array.isArray(state.lessons) ? state.lessons.find(l => l && l.type === "vocab_and_shop") : null;
  const shopCardId = shopLesson ? `lessonCard_${shopLesson.id}` : "";

  const allSteps = v16On ? [
    {
      stepId: 1, lang: "pl",
      text: `Cześć ${kidName}! W wersji ${ver} powstała zupełnie nowa gra: Święta i Choinka! Możesz ubrać choinkę, pomalować piernika palcem kolorowymi pisakami i przygotować poczęstunek dla Mikołaja i renifera!`,
      onStart: () => {
        setOwlFloatingGuide(true, "🎄 Krok 1 z 3: Nowa gra — Święta i Choinka!", "Ubierz choinkę, pomaluj piernika palcem i ugość Mikołaja!");
        hl("lessonCard_christmas_santa", true);
      },
      onEnd: () => hl("lessonCard_christmas_santa", false)
    },
    {
      stepId: 2, lang: "pl",
      text: "W lekcji Sklep i Piekarnia doszła nowa opcja Sprzedawca! Teraz stajesz za ladą sklepową i podajesz Sówce zakupy po angielsku!",
      onStart: () => {
        setOwlFloatingGuide(true, "🧑‍💼 Krok 2 z 3: Nowa opcja — Sprzedawca!", "Wejdź w Sklep i Piekarnię i kliknij u góry przycisk Sprzedawca!");
        if (shopCardId) hl(shopCardId, true);
      },
      onEnd: () => { if (shopCardId) hl(shopCardId, false); }
    },
    {
      stepId: 3, lang: "pl",
      text: "A tutaj czeka lekcja Grinch i Emocje! Jeśli zrobisz całą rundę bez ani jednego błędu, czeka na Ciebie zabawna niespodzianka z Grinchem! Miłej zabawy!",
      onStart: () => {
        setOwlFloatingGuide(true, "💚 Krok 3 z 3: Grinch i Emocje!", "Zrób 0 błędów w lekcji Grincha i złap psotnika!");
        hl("lessonCard_grinch_story", true);
      },
      onEnd: () => hl("lessonCard_grinch_story", false)
    }
  ] : [
    {
      stepId: 1, lang: "pl",
      text: `Cześć ${kidName}! Kliknij u góry złoty przycisk Skrzynki, żeby sprawdzić gwiazdki i kupić skrzynię!`,
      onStart: () => {
        setOwlFloatingGuide(true, "🎁🛒 Sklepik ze Skrzyniami", "Klikaj u góry złoty przycisk „🎁🛒 Skrzynki”!");
        hl("activeProfileBadge", true);
      },
      onEnd: () => hl("activeProfileBadge", false)
    }
  ];

  const stepsToRun = onlyStep > 0 ? allSteps.filter(s => s.stepId === onlyStep) : allSteps;
  speakSequence(stepsToRun, () => {
    setOwlFloatingGuide(false);
    hideModalSilently("badgesModal");
  });
}

function toggleTurtle() {
  state.turtleMode = !state.turtleMode;
  const lbl = document.getElementById("turtleLabel");
  if (lbl) lbl.textContent = state.turtleMode ? "Żółwik" : "Normalnie";
}

function startKidVoiceTour() {
  if (!state.profile) return;
  hideModalSilently("badgesModal");
  hideModalSilently("stickersModal");
  hideModalSilently("avatarModal");
  hideModalSilently("chestShopModal");
  state.activeMenuTab = "lessons";
  if (state.currentLessonId && typeof showLessonMenu === "function") showLessonMenu();
  const kidName = state.profile === "igor" ? "Igor" : state.profile === "hubert" ? "Hubert" : "Tato";
  const hl = (id, on) => { const el = document.getElementById(id); if (el) { el.classList.toggle("tutorial-highlight", on); if (on) el.scrollIntoView({ behavior: "smooth", block: "center" }); } };
  speakSequence([
    { lang: "pl", text: `Cześć ${kidName}! Pokażę Ci, co gdzie jest! Na środku ekranu masz kolorowe kafelki z lekcjami. Kliknij dowolną lekcję, aby zbierać gwiazdki!`, onStart: () => hl("lessonsGridBox", true), onEnd: () => hl("lessonsGridBox", false) },
    { lang: "pl", text: "Tutaj u góry masz złoty przycisk Skrzynki! Tam od razu sprawdzisz, ile masz gwiazdek, i kupisz Brązową, Srebrną albo Złotą Skrzynię!", onStart: () => { hl("activeProfileBadge", true); if (state.profile !== "duel" && typeof openChestShopModal === "function") openChestShopModal(); }, onEnd: () => { hl("activeProfileBadge", false); hideModalSilently("chestShopModal"); } },
    { lang: "pl", text: "Teraz wchodzimy w Odznaki! Na samej górze widzisz wyzwania, które już rozpocząłeś, wraz z paskiem postępu!", onStart: () => { hl("navBadgesBtn", true); if (state.profile !== "duel" && typeof openBadgesModal === "function") openBadgesModal(); }, onEnd: () => { hl("navBadgesBtn", false); hideModalSilently("badgesModal"); } },
    { lang: "pl", text: "Obok świeci przycisk Naklejki! Tam zobaczysz swój klaser ze stoma naklejkami.", onStart: () => hl("navStickersBtn", true), onEnd: () => hl("navStickersBtn", false) },
    { lang: "pl", text: "A teraz wchodzimy w Awatar! Tutaj możesz ubierać swojego bohatera, zapisać swój ulubiony strój, ustawić naklejkę obok awatara oraz karmić zwierzaka!", onStart: () => { hl("navAvatarBtn", true); if (state.profile !== "duel" && typeof openAvatarModal === "function") openAvatarModal(); }, onEnd: () => { hl("navAvatarBtn", false); hideModalSilently("avatarModal"); } }
  ]);
}

function classifyHeadItem(src) {
  if (!src) return "none";
  const fn = src.split("/").pop().toLowerCase();
  if (fn === "helmet_firefighter.png" || fn === "helmet_electrician.png") return "openHelmet";
  if (fn.startsWith("helmet_") || fn.startsWith("mask_") || fn.includes("hot-dog")) return "helmet";
  if (src.includes("/zlota/")) return "goldCap";
  return "cap";
}
function classifyTorsoItem(src) {
  if (!src) return "none";
  const fn = src.split("/").pop().toLowerCase();
  if (fn.startsWith("armor_") || fn.startsWith("jacket_") || fn.startsWith("suit_") || fn === "shirt_commando.png" || fn === "shirt_soldier.png" || fn === "shirt_police.png") return "armor";
  return "shirt";
}
function classifyLegsItem(src) {
  if (!src) return "none";
  const fn = src.split("/").pop().toLowerCase();
  if (fn.startsWith("jeans_")) return "jeans";
  if (fn === "pants_barcelona.png" || fn === "pants_poland.png") return "goldShorts";
  if (fn.startsWith("short_") || fn.startsWith("shorts_")) return "shorts";
  if (fn === "pants_paramedic.png" || fn === "pants_police.png" || fn === "pants_firefighter.png") return "silverPants";
  if (src.includes("/zlota/")) return "goldPants";
  return "silverPants";
}

function renderBoyAvatarSvg(playerKey, size = 80) {
  const key = PROFILE_META[playerKey] ? playerKey : "igor";
  const p = ensurePlayerStructure(state.stats[key]);
  state.stats[key] = p;
  const avatar = p.avatar || {};
  const cal = getAvatarCalibration();
  const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? CURRENT_GAME_VERSION : "16.1";

  const headImg = resolveOutfitPath(avatar.head); const torsoImg = resolveOutfitPath(avatar.torso); const legsImg = resolveOutfitPath(avatar.legs);
  const headFb = getFallbackOutfitPath(headImg); const torsoFb = getFallbackOutfitPath(torsoImg); const legsFb = getFallbackOutfitPath(legsImg);
  const headType = classifyHeadItem(headImg); const torsoType = classifyTorsoItem(torsoImg); const legsType = classifyLegsItem(legsImg);
  const hCfg = cal[headType] || cal.cap; const tCfg = cal[torsoType] || cal.shirt; const lCfg = cal[legsType] || cal.jeans;

  let baseClip = "none";
  if (headType === "helmet") { if (headImg && !(headImg.includes("hot-dog"))) baseClip = "inset(28% 0% 0% 0%)"; }
  else if (headType === "openHelmet") baseClip = "inset(15% 0% 0% 0%)";
  else if (headType === "cap" || headType === "goldCap") baseClip = "inset(12% 0% 0% 0%)";

  let stickerHtml = "";
  const v16StickersOk = key === "tata" || !state.profile || (typeof isV16ActiveForCurrentProfile === "function" ? isV16ActiveForCurrentProfile() : true);
  if (v16StickersOk && avatar.sticker && size >= 42 && typeof STICKER_POOL !== "undefined") {
    const stObj = STICKER_POOL.find(s => s.id === avatar.sticker);
    if (stObj) {
      const boxPx = Math.max(20, Math.round(size * 0.28));
      const fontPx = Math.max(13, Math.round(size * 0.18));
      const sideOffsetPx = Math.max(8, Math.round(size * 0.18));
      stickerHtml = `
        <div class="absolute z-50 rounded-full flex items-center justify-center shadow-md float-anim"
             style="top: 18%; left: -${sideOffsetPx}px; width: ${boxPx}px; height: ${boxPx}px; background: rgba(255,255,255,0.96); border: 2px solid #f472b6; font-size: ${fontPx}px; line-height: 1;"
             title="Naklejka: ${stObj.name}">
          ${stObj.icon}
        </div>
      `;
    }
  }

  let petHtml = "";
  if (avatar.pet) {
    const memoryPool = typeof COMPANION_PETS !== "undefined" ? COMPANION_PETS : [];
    const petObj = memoryPool.find(a => a.id === avatar.pet);
    if (petObj) {
      const petSize = Math.max(16, Math.floor(size * 0.40));
      const lvInfo = getPetLevelInfo((p.petXp && p.petXp[avatar.pet]) || 0);
      const badgeHtml = size >= 65 && lvInfo.fed > 0
        ? `<span class="block text-[9px] font-extrabold bg-amber-400 text-amber-950 px-1 rounded-full border border-amber-600 leading-tight -mt-1">${lvInfo.level >= 3 ? '👑' : '❤️'} Lv.${lvInfo.level}</span>`
        : "";
      petHtml = `<div class="absolute bottom-0 -right-4 z-50 float-anim drop-shadow-md flex flex-col items-center" style="font-size: ${petSize}px; line-height: 1;"><span>${petObj.icon}</span>${badgeHtml}</div>`;
    }
  }

  const mkErr = (src, fb) => `if(typeof handleOutfitImgError==='function'){handleOutfitImgError(this,'${src}','${fb}');}else if(this.src.indexOf('srebrna/zlota')===-1&&'${fb}'!=='${src}'){this.src='${fb}';}else{this.style.display='none';}`;

  return `
    <div class="relative mx-auto select-none pointer-events-none overflow-visible shrink-0" style="width: ${size}px; height: ${size}px; min-width: ${size}px; min-height: ${size}px;">
      <img src="grafiki/boy_base.png" class="absolute inset-0 w-full h-full object-contain z-10" style="clip-path: ${baseClip};" onerror="this.style.display='none';" />
      ${legsImg ? `<img src="${legsImg}?v=${ver}" class="absolute left-1/2 object-fill z-20" style="top: ${lCfg.top}%; width: ${lCfg.width}%; height: ${lCfg.height}%; transform: translateX(-50%) scale(${lCfg.scaleX}, ${lCfg.scaleY});" onerror="${mkErr(legsImg, legsFb)}" />` : ""}
      ${torsoImg ? `<img src="${torsoImg}?v=${ver}" class="absolute left-1/2 object-fill z-30" style="top: ${tCfg.top}%; width: ${tCfg.width}%; height: ${tCfg.height}%; transform: translateX(-50%) scale(${tCfg.scaleX}, ${tCfg.scaleY});" onerror="${mkErr(torsoImg, torsoFb)}" />` : ""}
      ${stickerHtml}
      ${headImg ? `<img src="${headImg}?v=${ver}" class="absolute left-1/2 object-fill z-40" style="top: ${hCfg.top}%; width: ${hCfg.width}%; height: ${hCfg.height}%; transform: translateX(-50%) scale(${hCfg.scaleX}, ${hCfg.scaleY});" onerror="${mkErr(headImg, headFb)}" />` : ""}
      ${petHtml}
    </div>
  `;
}
