/* ==========================================================================
   LINGO Vocabulary Builder — Daily Words, Flashcards, Favorites & Revision
   ========================================================================== */

window.LINGO_VOCAB = (function () {
  const WORDS = [
    { id: "v-en-1", lang: "english", level: "Beginner", word: "Grateful", pron: "ग्रेटफ़ुल", hi: "आभारी / शुक्रगुज़ार", example: "I am grateful for your help." },
    { id: "v-en-2", lang: "english", level: "Beginner", word: "Practice", pron: "प्रैक्टिस", hi: "अभ्यास", example: "Daily practice builds confidence." },
    { id: "v-en-3", lang: "english", level: "Elementary", word: "Borrow", pron: "बॉरो", hi: "उधार लेना", example: "Can I borrow your pen?" },
    { id: "v-en-4", lang: "english", level: "Pre-Intermediate", word: "Schedule", pron: "शेड्यूल", hi: "समय-सारणी", example: "Let me check my schedule." },
    { id: "v-en-5", lang: "english", level: "Intermediate", word: "Confidence", pron: "कॉन्फ़िडेंस", hi: "आत्मविश्वास", example: "Speak slowly with confidence." },
    { id: "v-en-6", lang: "english", level: "Upper-Intermediate", word: "Priority", pron: "प्रायोरिटी", hi: "प्राथमिकता", example: "Learning to speak is my priority." },
    { id: "v-en-7", lang: "english", level: "Advanced", word: "Resilient", pron: "रिज़िलिएंट", hi: "मुश्किलों से उबरने वाला", example: "She stayed resilient under pressure." },
    { id: "v-de-1", lang: "german", level: "A1", word: "das Wasser", pron: "डास वासर", hi: "पानी", example: "Ein Glas Wasser, bitte." },
    { id: "v-de-2", lang: "german", level: "A1", word: "Danke schön", pron: "डाँके श्यॉन", hi: "बहुत धन्यवाद", example: "Danke schön für Ihre Hilfe!" },
    { id: "v-de-3", lang: "german", level: "A1", word: "Entschuldigung", pron: "एंटशुल्डिगुंग", hi: "माफ़ कीजिए", example: "Entschuldigung, wo ist der Bahnhof?" },
    { id: "v-de-4", lang: "german", level: "A1", word: "der Freund", pron: "डेयर फ़्रॉइंड", hi: "दोस्त (पुरुष)", example: "Das ist mein Freund Rahul." },
    { id: "v-de-5", lang: "german", level: "A2", word: "einkaufen", pron: "आइनकाउफ़ेन", hi: "खरीदारी करना", example: "Ich gehe heute einkaufen." },
    { id: "v-de-6", lang: "german", level: "B1", word: "die Erfahrung", pron: "डी एरफ़ारूंग", hi: "अनुभव", example: "Das war eine gute Erfahrung." },
    { id: "v-de-7", lang: "german", level: "B2", word: "zuverlässig", pron: "त्सुफ़ेरलैसिग", hi: "भरोसेमंद", example: "Er ist sehr zuverlässig." }
  ];

  let filterLang = "all";
  let showFavoritesOnly = false;
  let cardIndex = 0;
  let cardFlipped = false;

  function getTodayWord() {
    const day = new Date().getDate();
    return WORDS[day % WORDS.length];
  }

  function getFilteredWords() {
    const favs = window.LINGO_PROGRESS.getState().favoriteWords;
    return WORDS.filter((w) => {
      if (filterLang !== "all" && w.lang !== filterLang) return false;
      if (showFavoritesOnly && !favs.includes(w.id)) return false;
      return true;
    });
  }

  function render(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const state = window.LINGO_PROGRESS.getState();
    const list = getFilteredWords();
    if (cardIndex >= list.length) cardIndex = 0;
    const currentCard = list[cardIndex] || null;
    const targetPct = Math.min(
      100,
      Math.round((state.todayVocabLearned.length / Math.max(1, state.dailyVocabTarget)) * 100)
    );

    const flashHtml = currentCard
      ? `
      <div class="flashcard-stage">
        <div class="flashcard" id="vocab-flashcard" role="button" tabindex="0">
          <span class="badge ${currentCard.lang === "german" ? "badge-de" : "badge-en"}">
            ${currentCard.lang.toUpperCase()} • ${currentCard.level}
          </span>
          <div class="flashcard-word">${currentCard.word}</div>
          <div class="flashcard-pron">${currentCard.pron}</div>
          ${
            cardFlipped
              ? `<div class="flashcard-meaning">${currentCard.hi}</div>
                 <div class="text-small text-muted">"${currentCard.example}"</div>`
              : `<div class="text-small text-muted">Meaning देखने के लिए टैप करें (Tap to flip)</div>`
          }
        </div>
        <div class="flex-between mt-1">
          <button class="btn btn-outline btn-sm" id="vocab-prev">Prev</button>
          <div class="flex-wrap">
            <button class="btn btn-soft btn-sm" id="vocab-speak-card">Listen</button>
            <button class="btn btn-secondary btn-sm" id="vocab-mark-learned">Mark Learned</button>
          </div>
          <button class="btn btn-outline btn-sm" id="vocab-next">Next</button>
        </div>
      </div>`
      : `<div class="note-box">Is filter mein koi word nahi mila. Favorites off karke ya All choose karke dekhein.</div>`;

    const listHtml = list
      .map((w) => {
        const isFav = state.favoriteWords.includes(w.id);
        const isLearned = state.learnedWords.includes(w.id);
        const langCode = w.lang === "german" ? "de-DE" : "en-US";
        return `
        <div class="vocab-item">
          <div>
            <div class="flex-wrap">
              <strong style="font-size:1.02rem;">${w.word}</strong>
              <span class="badge ${w.lang === "german" ? "badge-de" : "badge-en"}">${w.level}</span>
              ${isLearned ? `<span class="badge badge-success">Learned</span>` : ""}
            </div>
            <div class="text-small" style="color:var(--primary);font-weight:600;">${w.pron}</div>
            <div class="text-small mt-1"><strong>हिंदी:</strong> ${w.hi}</div>
            <div class="text-small text-muted">${w.example}</div>
          </div>
          <div class="flex-wrap" style="justify-content:flex-end;">
            <button class="icon-btn" type="button" data-vocab-speak="${w.word}" data-vocab-lang="${langCode}" title="Listen">🔊</button>
            <button class="icon-btn" type="button" data-vocab-fav="${w.id}" title="Favorite">${isFav ? "★" : "☆"}</button>
          </div>
        </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="card mb-2">
        <div class="flex-between">
          <div>
            <strong>Daily Vocabulary Target</strong>
            <div class="text-small text-muted">Aaj ${state.todayVocabLearned.length} / ${state.dailyVocabTarget} words seekhe</div>
          </div>
          <span class="badge badge-primary">${targetPct}%</span>
        </div>
        <div class="progress-track"><div class="progress-fill" style="width:${targetPct}%;"></div></div>
      </div>

      <div class="flex-between mb-2">
        <div class="flex-wrap">
          <button class="level-chip ${filterLang === "all" ? "active" : ""}" data-vf="all">All</button>
          <button class="level-chip ${filterLang === "english" ? "active" : ""}" data-vf="english">English</button>
          <button class="level-chip ${filterLang === "german" ? "active" : ""}" data-vf="german">German</button>
        </div>
        <button class="btn ${showFavoritesOnly ? "btn-primary" : "btn-outline"} btn-sm" id="vocab-fav-toggle">
          ${showFavoritesOnly ? "★ Favorites Only" : "☆ Show Favorites"}
        </button>
      </div>

      ${flashHtml}

      <div class="section-header">
        <h3>Word List & Revision (${list.length})</h3>
      </div>
      <div class="grid-2">${listHtml}</div>
    `;

    container.querySelectorAll("[data-vf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filterLang = btn.getAttribute("data-vf");
        cardIndex = 0;
        cardFlipped = false;
        render(containerId);
      });
    });

    const favToggle = container.querySelector("#vocab-fav-toggle");
    if (favToggle) {
      favToggle.addEventListener("click", () => {
        showFavoritesOnly = !showFavoritesOnly;
        cardIndex = 0;
        cardFlipped = false;
        render(containerId);
      });
    }

    const fc = container.querySelector("#vocab-flashcard");
    if (fc) {
      fc.addEventListener("click", () => {
        cardFlipped = !cardFlipped;
        render(containerId);
      });
    }

    const prevBtn = container.querySelector("#vocab-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        cardIndex = (cardIndex - 1 + list.length) % list.length;
        cardFlipped = false;
        render(containerId);
      });
    }

    const nextBtn = container.querySelector("#vocab-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        cardIndex = (cardIndex + 1) % list.length;
        cardFlipped = false;
        render(containerId);
      });
    }

    const speakCard = container.querySelector("#vocab-speak-card");
    if (speakCard && currentCard) {
      speakCard.addEventListener("click", () => {
        window.LINGO_SPEECH.speak(
          currentCard.word,
          currentCard.lang === "german" ? "de-DE" : "en-US",
          0.9
        );
      });
    }

    const markBtn = container.querySelector("#vocab-mark-learned");
    if (markBtn && currentCard) {
      markBtn.addEventListener("click", () => {
        window.LINGO_PROGRESS.markWordLearned(currentCard.id);
        if (window.LINGO_APP) {
          window.LINGO_APP.showToast(`"${currentCard.word}" learned list mein jud gaya!`);
          window.LINGO_APP.refreshStats();
        }
        render(containerId);
      });
    }

    container.querySelectorAll("[data-vocab-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.LINGO_SPEECH.speak(
          btn.getAttribute("data-vocab-speak"),
          btn.getAttribute("data-vocab-lang"),
          0.9
        );
      });
    });

    container.querySelectorAll("[data-vocab-fav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const added = window.LINGO_PROGRESS.toggleFavoriteWord(btn.getAttribute("data-vocab-fav"));
        if (window.LINGO_APP) {
          window.LINGO_APP.showToast(added ? "Favorite mein save hua ★" : "Favorite se hata diya");
        }
        render(containerId);
      });
    });
  }

  return {
    getAllWords: () => WORDS,
    getTodayWord,
    render
  };
})();
