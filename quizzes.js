/* ==========================================================================
   LINGO Quizzes & Listening Tests — MCQ, Fill Blank, Translation, Audio
   ========================================================================== */

window.LINGO_QUIZZES = (function () {
  const QUESTIONS = [
    {
      id: "q-en-1",
      lang: "english",
      level: "Beginner",
      type: "mcq",
      topic: "English Greetings",
      question: "'नमस्ते, आप कैसे हैं?' को English में कैसे बोलेंगे?",
      options: ["Hello, how are you?", "Where are you going?", "See you yesterday.", "What is your job?"],
      answer: "Hello, how are you?",
      hindiExplain: "अभिवादन और हाल-चाल पूछने के लिए 'Hello, how are you?' सबसे सही वाक्य है।"
    },
    {
      id: "q-en-2",
      lang: "english",
      level: "Elementary",
      type: "fill",
      topic: "English Daily Conversation",
      question: "Fill in the blank: I ______ a cup of tea, please.",
      answer: "would like",
      hint: "polite way to say 'want' (2 words)",
      hindiExplain: "विनम्र ऑर्डर देने के लिए 'I would like' का उपयोग करते हैं — जैसे 'I would like a cup of tea, please.'"
    },
    {
      id: "q-en-3",
      lang: "english",
      level: "Pre-Intermediate",
      type: "listen",
      topic: "English Listening",
      audioText: "I usually wake up at seven in the morning.",
      question: "Audio सुनकर सही अर्थ चुनें:",
      options: [
        "मैं आमतौर पर सुबह 7 बजे उठता हूँ।",
        "मैं रात 7 बजे सोता हूँ।",
        "मैं सुबह 9 बजे ऑफिस जाता हूँ।",
        "मैं रोज़ शाम को टहलता हूँ।"
      ],
      answer: "मैं आमतौर पर सुबह 7 बजे उठता हूँ।",
      hindiExplain: "'Usually' का मतलब है आमतौर पर, और 'wake up' का मतलब है जागना/उठना।"
    },
    {
      id: "q-en-4",
      lang: "english",
      level: "Intermediate",
      type: "mcq",
      topic: "English Speaking",
      question: "मीटिंग में सहमति जताने के लिए कौन-सा वाक्य ज़्यादा natural है?",
      options: ["That makes sense.", "You no wrong.", "I am agree to you.", "Do same thing."],
      answer: "That makes sense.",
      hindiExplain: "कभी 'I am agree' नहीं बोलते — सही है 'I agree' या ज़्यादा natural: 'That makes sense.'"
    },
    {
      id: "q-de-1",
      lang: "german",
      level: "A1",
      type: "mcq",
      topic: "German A1 Greetings",
      question: "German में 'मेरा नाम राहुल है' कैसे कहेंगे?",
      options: ["Ich heiße Rahul.", "Wie geht es dir?", "Guten Abend!", "Auf Wiedersehen!"],
      answer: "Ich heiße Rahul.",
      hindiExplain: "'Ich heiße...' (इख़ हाइसे...) का अर्थ होता है 'मेरा नाम ... है'।"
    },
    {
      id: "q-de-2",
      lang: "german",
      level: "A1",
      type: "listen",
      topic: "German Listening",
      audioText: "Guten Morgen! Wie geht es Ihnen?",
      question: "German Audio सुनकर सही हिंदी अर्थ चुनें:",
      options: [
        "सुप्रभात! आप कैसे हैं?",
        "शुभ रात्रि! फिर मिलेंगे।",
        "यह कितने का है?",
        "एक पानी, कृपया।"
      ],
      answer: "सुप्रभात! आप कैसे हैं?",
      hindiExplain: "'Guten Morgen' = सुप्रभात, और 'Wie geht es Ihnen?' = आप कैसे हैं? (सम्मानजनक रूप)"
    },
    {
      id: "q-de-3",
      lang: "german",
      level: "A1",
      type: "mcq",
      topic: "German Articles",
      question: "'पानी' (Wasser) के साथ कौन-सा German article सही है?",
      options: ["das Wasser", "der Wasser", "die Wasser", "einem Wasser"],
      answer: "das Wasser",
      hindiExplain: "'Wasser' neutral noun है, इसलिए इसका सही article 'das Wasser' होता है।"
    },
    {
      id: "q-de-4",
      lang: "german",
      level: "B1",
      type: "fill",
      topic: "German Sentence Structure",
      question: "German translation पूरा करें: Ich lerne Deutsch, ____ ich in Deutschland arbeiten möchte. (क्योंकि)",
      answer: "weil",
      hint: "क्योंकि का जर्मन शब्द (w से शुरू)",
      hindiExplain: "'क्योंकि' के लिए जर्मन में 'weil' (वाइल) का उपयोग होता है, और क्रिया (möchte) वाक्य के अंत में जाती है।"
    }
  ];

  let selectedLang = "all";
  let quizList = [];
  let currentIndex = 0;
  let score = 0;
  let answered = false;

  function startQuiz(lang) {
    selectedLang = lang || "all";
    quizList =
      selectedLang === "all"
        ? QUESTIONS.slice()
        : QUESTIONS.filter((q) => q.lang === selectedLang);
    currentIndex = 0;
    score = 0;
    answered = false;
  }

  function render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (!quizList.length) startQuiz(selectedLang);

    const headerHtml = `
      <div class="flex-between mb-2">
        <div class="flex-wrap">
          <button class="level-chip ${selectedLang === "all" ? "active" : ""}" data-ql="all">Mixed Quiz</button>
          <button class="level-chip ${selectedLang === "english" ? "active" : ""}" data-ql="english">English</button>
          <button class="level-chip ${selectedLang === "german" ? "active" : ""}" data-ql="german">German</button>
        </div>
        <span class="badge badge-primary">Score: ${score} / ${quizList.length}</span>
      </div>`;

    if (currentIndex >= quizList.length) {
      const pct = Math.round((score / Math.max(1, quizList.length)) * 100);
      container.innerHTML = `
        ${headerHtml}
        <div class="card" style="text-align:center;padding:28px;">
          <div style="font-size:2.4rem;">${pct >= 75 ? "🎉" : "💪"}</div>
          <h2>Quiz Complete!</h2>
          <p style="font-size:1.25rem;font-weight:800;color:var(--primary);">${score} / ${quizList.length} (${pct}%)</p>
          <p class="text-muted">${
            pct >= 75
              ? "Shabaash! Aapki samajh badhiya hai."
              : "Bahut achhi koshish! Weak topics ko Progress tab mein revise karein."
          }</p>
          <button class="btn btn-primary mt-2" id="quiz-restart">Restart Quiz</button>
        </div>`;

      bindFilterButtons(container, containerId);
      container.querySelector("#quiz-restart").addEventListener("click", () => {
        startQuiz(selectedLang);
        render(containerId);
      });
      return;
    }

    const q = quizList[currentIndex];
    const langCode = q.lang === "german" ? "de-DE" : "en-US";
    const pctDone = Math.round((currentIndex / quizList.length) * 100);

    let bodyHtml = "";
    if (q.type === "listen") {
      bodyHtml += `
        <div class="mb-2">
          <button class="btn btn-soft" id="quiz-play-audio">🔊 Play Audio (${q.lang.toUpperCase()})</button>
          <button class="btn btn-outline btn-sm" id="quiz-play-slow">Slow</button>
        </div>`;
    }

    if (q.type === "fill") {
      bodyHtml += `
        <input class="form-control mb-1" id="quiz-fill-input" type="text" placeholder="Apna jawab yahan type karein..." />
        <div class="text-small text-muted mb-2">Hint: ${q.hint || ""}</div>
        <button class="btn btn-primary" id="quiz-check-fill">Check Answer</button>`;
    } else {
      bodyHtml += q.options
        .map(
          (opt) =>
            `<button class="quiz-option" type="button" data-qopt="${opt.replace(/"/g, "&quot;")}">${opt}</button>`
        )
        .join("");
    }

    container.innerHTML = `
      ${headerHtml}
      <div class="card">
        <div class="flex-between">
          <span class="badge ${q.lang === "german" ? "badge-de" : "badge-en"}">${q.lang.toUpperCase()} • ${q.level}</span>
          <span class="text-small text-muted">Question ${currentIndex + 1} of ${quizList.length}</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${pctDone}%;"></div></div>
        <h3 class="mt-2 mb-2">${q.question}</h3>
        <div id="quiz-body">${bodyHtml}</div>
        <div id="quiz-feedback" class="mt-2"></div>
      </div>
    `;

    bindFilterButtons(container, containerId);

    const playAudio = container.querySelector("#quiz-play-audio");
    if (playAudio) {
      playAudio.addEventListener("click", () => window.LINGO_SPEECH.speak(q.audioText, langCode, 0.9));
    }
    const playSlow = container.querySelector("#quiz-play-slow");
    if (playSlow) {
      playSlow.addEventListener("click", () => window.LINGO_SPEECH.speak(q.audioText, langCode, 0.65));
    }

    const showFeedback = (isCorrect) => {
      answered = true;
      if (isCorrect) score += 1;
      window.LINGO_PROGRESS.recordTopicAnswer(q.topic, isCorrect);
      const fb = container.querySelector("#quiz-feedback");
      fb.innerHTML = `
        <div class="tip-box" style="border-color:${isCorrect ? "var(--success)" : "var(--danger)"};background:${
        isCorrect ? "var(--success-soft)" : "var(--danger-soft)"
      };">
          <strong>${isCorrect ? "Sahi jawab!" : `Galat! Sahi jawab: ${q.answer}`}</strong>
          <div class="mt-1">${q.hindiExplain}</div>
        </div>
        <button class="btn btn-primary" id="quiz-next-btn">
          ${currentIndex + 1 < quizList.length ? "Next Question →" : "See Final Score"}
        </button>`;
      container.querySelector("#quiz-next-btn").addEventListener("click", () => {
        currentIndex += 1;
        answered = false;
        if (currentIndex >= quizList.length) {
          window.LINGO_PROGRESS.recordQuizResult({
            lang: selectedLang,
            level: "Mixed",
            score,
            total: quizList.length
          });
          if (window.LINGO_APP) window.LINGO_APP.refreshStats();
        }
        render(containerId);
      });
    };

    container.querySelectorAll("[data-qopt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (answered) return;
        const chosen = btn.getAttribute("data-qopt");
        const isCorrect = chosen === q.answer;
        container.querySelectorAll("[data-qopt]").forEach((b) => {
          b.disabled = true;
          if (b.getAttribute("data-qopt") === q.answer) b.classList.add("correct");
          else if (b === btn && !isCorrect) b.classList.add("wrong");
        });
        showFeedback(isCorrect);
      });
    });

    const fillBtn = container.querySelector("#quiz-check-fill");
    if (fillBtn) {
      fillBtn.addEventListener("click", () => {
        if (answered) return;
        const val = (container.querySelector("#quiz-fill-input").value || "").trim().toLowerCase();
        if (!val) {
          if (window.LINGO_APP) window.LINGO_APP.showToast("Pehle jawab type karein.");
          return;
        }
        fillBtn.disabled = true;
        const isCorrect = val === q.answer.toLowerCase();
        showFeedback(isCorrect);
      });
    }
  }

  function bindFilterButtons(container, containerId) {
    container.querySelectorAll("[data-ql]").forEach((btn) => {
      btn.addEventListener("click", () => {
        startQuiz(btn.getAttribute("data-ql"));
        render(containerId);
      });
    });
  }

  return {
    render,
    startQuiz
  };
})();
