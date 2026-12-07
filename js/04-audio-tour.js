/* ============================================================================
   PLIK: js/04-audio-tour.js
   LEKTOR (PL/EN), EFEKTY DŹWIĘKOWE, AUTOMATYCZNE "CO NOWEGO?" I PRZEWODNIK SÓWKI
   ============================================================================ */

const WHATS_NEW_V16_1_ANNOUNCEMENTS = [
  {
    id: "wn_christmas_game",
    icon: "🎄🎅",
    title: "Nowa gra i lekcja: Święta i Choinka (Christmas)!",
    desc: "Ubierz choinkę ozdobami, wybierz foremkę, upiecz i pomaluj piernika palcem kolorowymi pisakami, a na koniec przygotuj mleko dla Mikołaja i marchewkę dla renifera!",
    speechPl: "Po pierwsze: powstała zupełnie nowa świąteczna gra i lekcja Święta i Choinka, w której ubieramy choinkę, malujemy piernika palcem kolorowymi pisakami oraz częstujemy Mikołaja mlekiem i renifera marchewką!",
    badgeColor: "bg-red-100 text-red-900 border-red-300"
  },
  {
    id: "wn_shop_seller",
    icon: "🧑‍💼🛍️",
    title: "Nowa opcja w lekcji „Sklep i Piekarnia”: Sprzedawca!",
    desc: "Teraz to Ty stajesz za ladą sklepową! Sówka podchodzi i zamawia produkty po angielsku, a Ty wyszukujesz je na półce i podajesz!",
    speechPl: "Po drugie: w lekcji Sklep i Piekarnia doszła nowa opcja Sprzedawca, w której stajesz za ladą sklepową i podajesz Sówce zakupy, o które poprosi po angielsku!",
    badgeColor: "bg-emerald-100 text-emerald-900 border-emerald-300"
  },
  {
    id: "wn_snowman_nose",
    icon: "⛄🥕",
    title: "Poprawka w lepieniu Bałwanka",
    desc: "Przy marchewce jest teraz podpis „Nos” zamiast „Nos (marchewka)”, żeby wszystko zgadzało się dokładnie z angielskim słówkiem „Nose”.",
    speechPl: "Po trzecie: w lepieniu Bałwanka poprawiliśmy podpis przy marchewce na sam Nos!",
    badgeColor: "bg-sky-100 text-sky-900 border-sky-300"
  }
];

function getActiveProfileKey() {
  if (typeof state === "undefined" || !state) return "igor";
  if (state.profile === "hubert" || state.profile === "tata") return state.profile;
  return "igor";
}

function plCount(n, one, few, many) {
  const num = Math.abs(Number(n) || 0);
  if (num === 1) return `${num} ${one}`;
  const mod10 = num % 10;
  const mod100 = num % 100;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    return `${num} ${few}`;
  }
  return `${num} ${many}`;
}

function syncVersionLabelsInDom() {
  const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? String(CURRENT_GAME_VERSION) : "16.1";
  document.querySelectorAll("[data-app-version]").forEach(el => {
    el.textContent = `Wersja ${ver}`;
  });
  if (typeof document !== "undefined" && document.title) {
    document.title = `Akademia Angielskiego: Igor i Hubert - Wersja ${ver}`;
  }
}

// ------------------------------------------------------------------------
// EFEKTY DŹWIĘKOWE (WEB AUDIO API)
// ------------------------------------------------------------------------
function playEffect(type) {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;

    const playTone = (freq, startOffset, dur, wave = "sine", vol = 0.2, endFreq = null) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      if (endFreq) osc.frequency.exponentialRampToValueAtTime(endFreq, now + startOffset + dur);
      gain.gain.setValueAtTime(vol, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.02);
    };

    if (type === "beep") {
      playTone(620, 0, 0.09, "sine", 0.14);
    } else if (type === "success") {
      playTone(523.25, 0.00, 0.14, "triangle", 0.22);
      playTone(659.25, 0.11, 0.14, "triangle", 0.22);
      playTone(783.99, 0.22, 0.24, "triangle", 0.25);
    } else if (type === "wrong") {
      playTone(230, 0.00, 0.18, "sawtooth", 0.16, 170);
      playTone(175, 0.16, 0.24, "sawtooth", 0.16, 130);
    } else if (type === "fanfare") {
      playTone(523.25, 0.00, 0.15, "triangle", 0.24);
      playTone(659.25, 0.14, 0.15, "triangle", 0.24);
      playTone(783.99, 0.28, 0.15, "triangle", 0.24);
      playTone(1046.5, 0.42, 0.42, "triangle", 0.28);
    } else if (type === "sword_hit") {
      playTone(920, 0.00, 0.10, "sawtooth", 0.22, 320);
      playTone(680, 0.08, 0.18, "triangle", 0.24, 180);
    } else if (type === "dragon_roar" || type === "dragon_fire") {
      playTone(150, 0.00, 0.35, "sawtooth", 0.22, 65);
      playTone(110, 0.15, 0.40, "sawtooth", 0.20, 52);
    } else if (type === "robot_alarm" || type === "robot_laser") {
      playTone(880, 0.00, 0.12, "square", 0.16, 440);
      playTone(980, 0.14, 0.14, "square", 0.16, 360);
    } else if (type === "robot_hit") {
      playTone(760, 0.00, 0.12, "square", 0.18, 220);
      playTone(540, 0.10, 0.18, "sawtooth", 0.20, 140);
    }
  } catch (e) {}
}

// ------------------------------------------------------------------------
// LEKTOR (WEB SPEECH API) + TRYB ŻÓŁWIKA
// ------------------------------------------------------------------------
function cancelAllSpeechAndTimers() {
  activeSpeechToken++;
  clearTimeout(pendingAdvanceTimer);
  pendingAdvanceTimer = null;
  try {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  } catch (e) {}
}

function toggleTurtle() {
  state.turtleMode = !state.turtleMode;
  const lbl = document.getElementById("turtleLabel");
  if (lbl) lbl.textContent = state.turtleMode ? "Żółwik (wolno)" : "Normalnie";
  playEffect("beep");
  speakSequence([
    { lang: "pl", text: state.turtleMode ? "Włączono tryb żółwika. Będę mówić powoli po angielsku." : "Wyłączono tryb żółwika." }
  ]);
}

function pickBestVoiceForLang(langCode) {
  try {
    const voices = window.speechSynthesis ? window.speechSynthesis.getVoices() : [];
    if (!voices || !voices.length) return null;
    const prefix = langCode === "en" ? "en" : "pl";
    const exact = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix) && (v.name.includes("Google") || v.name.includes("Natural") || v.name.includes("Premium")));
    if (exact) return exact;
    return voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix)) || null;
  } catch (e) {
    return null;
  }
}

function speakSequence(segments, onComplete = null) {
  cancelAllSpeechAndTimers();
  const token = activeSpeechToken;

  if (!Array.isArray(segments) || segments.length === 0) {
    if (typeof onComplete === "function") onComplete();
    return;
  }

  if (typeof window === "undefined" || !window.speechSynthesis) {
    if (typeof onComplete === "function") {
      pendingAdvanceTimer = setTimeout(() => {
        if (token === activeSpeechToken) onComplete();
      }, 600);
    }
    return;
  }

  let idx = 0;
  let completed = false;

  const finishAll = () => {
    if (completed || token !== activeSpeechToken) return;
    completed = true;
    if (typeof onComplete === "function") onComplete();
  };

  const speakNext = () => {
    if (token !== activeSpeechToken || completed) return;
    if (idx >= segments.length) {
      finishAll();
      return;
    }

    const seg = segments[idx++];
    if (!seg || !seg.text) {
      speakNext();
      return;
    }

    if (typeof seg.onStart === "function") {
      try { seg.onStart(); } catch (e) {}
    }

    const utter = new SpeechSynthesisUtterance(String(seg.text));
    const isEn = seg.lang === "en";
    utter.lang = isEn ? "en-US" : "pl-PL";
    const voice = pickBestVoiceForLang(isEn ? "en" : "pl");
    if (voice) utter.voice = voice;

    utter.rate = isEn ? (state.turtleMode ? 0.62 : 0.94) : 1.02;
    utter.pitch = isEn ? 1.04 : 1.06;

    let segDone = false;
    const estimatedMs = Math.max(2600, String(seg.text).length * (isEn && state.turtleMode ? 135 : 95) + 1200);
    const guardTimer = setTimeout(() => {
      if (segDone || token !== activeSpeechToken) return;
      segDone = true;
      if (typeof seg.onEnd === "function") {
        try { seg.onEnd(); } catch (e) {}
      }
      speakNext();
    }, estimatedMs);

    utter.onend = () => {
      if (segDone || token !== activeSpeechToken) return;
      segDone = true;
      clearTimeout(guardTimer);
      if (typeof seg.onEnd === "function") {
        try { seg.onEnd(); } catch (e) {}
      }
      speakNext();
    };

    utter.onerror = () => {
      if (segDone || token !== activeSpeechToken) return;
      segDone = true;
      clearTimeout(guardTimer);
      if (typeof seg.onEnd === "function") {
        try { seg.onEnd(); } catch (e) {}
      }
      speakNext();
    };

    try {
      window.speechSynthesis.speak(utter);
    } catch (e) {
      clearTimeout(guardTimer);
      speakNext();
    }
  };

  speakNext();
}

// ------------------------------------------------------------------------
// MODAL "CO NOWEGO?" + AUTOMATYCZNE POWIADOMIENIE SÓWKI PRZY ZMIANIE WERSJI
// ------------------------------------------------------------------------
function shouldGlowWhatsNew() {
  if (typeof state === "undefined" || !state.profile || state.profile === "duel") return false;
  const profKey = getActiveProfileKey();
  const p = state.stats && state.stats[profKey];
  const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? String(CURRENT_GAME_VERSION) : "16.1";
  return Boolean(p && p.seenVersion !== ver);
}

function updateWhatsNewButtonGlow() {
  const glow = shouldGlowWhatsNew();
  ["navWhatsNewBtn", "menuWhatsNewBtn"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("tutorial-highlight", glow);
  });
}

function checkAutoShowWhatsNewOnVersionChange(profKey) {
  if (!PROFILE_META[profKey]) return false;
  const p = ensurePlayerStructure(state.stats[profKey]);
  state.stats[profKey] = p;
  const ver = typeof CURRENT_GAME_VERSION !== "undefined" ? String(CURRENT_GAME_VERSION) : "16.1";
  if (p.seenVersion !== ver) {
    setTimeout(() => {
      openWhatsNewModal(true);
    }, 450);
    return true;
  }
  return false;
}

function openWhatsNewModal(autoSpeak = false) {
  const modal = document.getElementById("whatsNewModal");
  const box = document.getElementById("whatsNewContentBox");
  if (!modal || !box) return;

  syncVersionLabelsInDom();

  if (state.profile && state.profile !== "duel") {
    const profKey = getActiveProfileKey();
    const p = ensurePlayerStructure(state.stats[profKey]);
    p.seenVersion = typeof CURRENT_GAME_VERSION !== "undefined" ? String(CURRENT_GAME_VERSION) : "16.1";
    state.stats[profKey] = p;
    saveCloudData();
    updateWhatsNewButtonGlow();
  }

  const xmasLesson = Array.isArray(state.lessons) ? state.lessons.find(l => l.id === "christmas_santa") : null;
  const isXmasTestOnly = Boolean(xmasLesson && xmasLesson.testOnly && state.profile !== "tata");

  box.innerHTML = WHATS_NEW_V16_1_ANNOUNCEMENTS.map((item, idx) => {
    const testNote = (item.id === "wn_christmas_game" && isXmasTestOnly)
      ? `<div class="mt-1.5 inline-block px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-400 font-extrabold text-[11px]">🧪 Tata już testuje nową grę i zaraz Wam ją udostępni!</div>`
      : "";
    return `
      <div id="wnCard_${idx}" class="p-4 rounded-2xl border-2 ${item.badgeColor} bg-white shadow-sm transition-all">
        <div class="flex items-start gap-3">
          <div class="text-4xl shrink-0">${item.icon}</div>
          <div class="flex-1">
            <h3 class="font-extrabold text-slate-950 text-base md:text-lg leading-snug">${item.title}</h3>
            <p class="text-xs md:text-sm font-bold text-slate-700 mt-1">${item.desc}</p>
            ${testNote}
          </div>
        </div>
      </div>
    `;
  }).join("");

  modal.classList.remove("hidden");
  modal.classList.add("flex");

  if (autoSpeak) {
    setTimeout(() => {
      speakWhatsNewTour();
    }, 250);
  }
}

function closeWhatsNewModal() {
  cancelAllSpeechAndTimers();
  const modal = document.getElementById("whatsNewModal");
  if (modal) {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
  }
  if (state.profile && state.profile !== "duel" && typeof checkPendingDadChestsForPlayer === "function") {
    checkPendingDadChestsForPlayer(getActiveProfileKey());
  }
}

function speakWhatsNewTour() {
  const hl = (idx, active) => {
    const el = document.getElementById(`wnCard_${idx}`);
    if (el) el.classList.toggle("word-glow", active);
  };

  const segments = [
    { lang: "pl", text: "Cześć! Mam świetną wiadomość! W Akademii Angielskiego mamy nowości!" }
  ];

  WHATS_NEW_V16_1_ANNOUNCEMENTS.forEach((item, idx) => {
    segments.push({
      lang: "pl",
      text: item.speechPl,
      onStart: () => hl(idx, true),
      onEnd: () => hl(idx, false)
    });
  });

  segments.push({
    lang: "pl",
    text: "Kliknij Super, zaczynamy i wypróbuj nowości!"
  });

  speakSequence(segments);
}

// ------------------------------------------------------------------------
// PRZEWODNIK GŁOSOWY SÓWKI PO EKRANIE (PRZYCISK "🦉🔊 POMOC")
// ------------------------------------------------------------------------
function setOwlFloatingGuide(visible, text = "") {
  let bar = document.getElementById("owlFloatingGuideBar");
  if (!visible) {
    if (bar) bar.remove();
    document.querySelectorAll(".tutorial-highlight").forEach(el => {
      if (el.id !== "navWhatsNewBtn" && el.id !== "menuWhatsNewBtn" && el.id !== "menuFortuneWheelBtn") {
        el.classList.remove("tutorial-highlight");
      }
    });
    return;
  }

  if (!bar) {
    bar = document.createElement("div");
    bar.id = "owlFloatingGuideBar";
    bar.className = "fixed bottom-3 left-1/2 -translate-x-1/2 z-[65] max-w-lg w-[94%] bg-amber-100 border-4 border-amber-500 rounded-3xl p-3.5 shadow-2xl flex items-center justify-between gap-3";
    document.body.appendChild(bar);
  }

  bar.innerHTML = `
    <div class="flex items-center gap-2.5 text-left">
      <span class="text-3xl shrink-0">🦉</span>
      <span class="text-xs md:text-sm font-extrabold text-amber-950">${text}</span>
    </div>
    <button onclick="cancelAllSpeechAndTimers(); setOwlFloatingGuide(false);" class="shrink-0 px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white font-extrabold text-xs">✖ Zamknij</button>
  `;
}

function startKidVoiceTour() {
  if (state.currentLessonId && typeof showLessonMenu === "function") {
    showLessonMenu();
  }

  const hl = (id, on) => {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("tutorial-highlight", on);
  };

  const steps = [
    {
      id: "activeProfileBadge",
      label: "Tutaj sprawdzasz swoje złote gwiazdki i otwierasz Sklepik ze Skrzyniami!",
      speech: "U góry masz przycisk ze swoimi złotymi gwiazdkami. Gdy zbierzesz pięćdziesiąt gwiazdek, kliknij go i kup skrzynię z ubraniami!"
    },
    {
      id: "navAvatarBtn",
      label: "W Garderobie przebierasz swojego bohatera i karmisz zwierzaka!",
      speech: "Obok jest przycisk Awatar. Tam zakładasz zdobyte czapki, koszulki, spodnie i karmisz swojego zwierzaka!"
    },
    {
      id: "menuTabArenaBtn",
      label: "W Arenie Walk czekają Potężny Robot, Smok oraz Pojedynek Braci!",
      speech: "W zakładce Arena Walk możecie walczyć z Potężnym Robotem, Smokiem albo zmierzyć się w Pojedynku Braci!"
    },
    {
      id: "navWhatsNewBtn",
      label: "Kliknij Nowości, aby zobaczyć nową grę Świąteczną i tryb Sprzedawcy!",
      speech: "A pod przyciskiem Nowości zawsze zobaczysz, jakie nowe gry i lekcje dodaliśmy!"
    }
  ];

  const seq = steps.map(st => ({
    lang: "pl",
    text: st.speech,
    onStart: () => {
      setOwlFloatingGuide(true, st.label);
      hl(st.id, true);
    },
    onEnd: () => {
      hl(st.id, false);
    }
  }));

  speakSequence(seq, () => {
    setOwlFloatingGuide(false);
  });
}
