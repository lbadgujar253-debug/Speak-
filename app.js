/* ==========================================================================
   LINGO Main Application Controller
   ========================================================================== */

window.LINGO_APP = (function () {
  let activeView = "home";
  let toastTimer = null;

  function showToast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function navigate(viewName) {
    activeView = viewName;
    document.querySelectorAll(".view").forEach((v) => {
      v.classList.toggle("active", v.id === `view-${viewName}`);
    });
    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-nav") === viewName);
    });

    if (viewName === "home") renderHome();
    if (viewName === "english") {
      window.LINGO_LESSONS.renderCourseView("english", "ALL", "english-container");
    }
    if (viewName === "german") {
      window.LINGO_LESSONS.renderCourseView("german", "ALL", "german-container");
    }
    if (viewName === "ai") window.LINGO_AI.render("ai-container");
    if (viewName === "vocab") window.LINGO_VOCAB.render("vocab-container");
    if (viewName === "quiz") window.LINGO_QUIZZES.render("quiz-container");
    if (viewName === "progress") renderProgress();

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshStats() {
    const s = window.LINGO_PROGRESS.getState();
    const streakEl = document.getElementById("topbar-streak");
    if (streakEl) streakEl.textContent = `${s.streak}`;
  }

  function renderHome() {
    const s = window.LINGO_PROGRESS.getState();
    const enProg = window.LINGO_LESSONS.getCourseProgress("english");
    const deProg = window.LINGO_LESSONS.getCourseProgress("german");
    const todayWord = window.LINGO_VOCAB.getTodayWord();
    const goalPct = Math.min(100, Math.round((s.todayMinutes / Math.max(1, s.dailyGoalMinutes)) * 100));
    const challengeDone = window.LINGO_PROGRESS.isDailyChallengeDone();

    const enBar = document.getElementById("home-en-progress");
    const deBar = document.getElementById("home-de-progress");
    const enMeta = document.getElementById("home-en-meta");
    const deMeta = document.getElementById("home-de-meta");
    if (enBar) enBar.style.width = `${enProg.pct}%`;
    if (deBar) deBar.style.width = `${deProg.pct}%`;
    if (enMeta) enMeta.textContent = `${enProg.done}/${enProg.total} lessons • ${enProg.pct}%`;
    if (deMeta) deMeta.textContent = `${deProg.done}/${deProg.total} lessons • ${deProg.pct}%`;

    const statLessons = document.getElementById("stat-lessons");
    const statVocab = document.getElementById("stat-vocab");
    const statTime = document.getElementById("stat-time");
    const statStreak = document.getElementById("stat-streak");
    if (statLessons) statLessons.textContent = s.completedLessons.length;
    if (statVocab) statVocab.textContent = s.learnedWords.length;
    if (statTime) statTime.textContent = `${Math.round(s.totalMinutes)}m`;
    if (statStreak) statStreak.textContent = `${s.streak}d`;

    const goalBar = document.getElementById("home-goal-bar");
    const goalText = document.getElementById("home-goal-text");
    if (goalBar) goalBar.style.width = `${goalPct}%`;
    if (goalText) goalText.textContent = `${Math.round(s.todayMinutes)} / ${s.dailyGoalMinutes} min (${goalPct}%)`;

    const wordBox = document.getElementById("home-today-word");
    if (wordBox && todayWord) {
      const langCode = todayWord.lang === "german" ? "de-DE" : "en-US";
      wordBox.innerHTML = `
        <div class="flex-between">
          <span class="badge ${todayWord.lang === "german" ? "badge-de" : "badge-en"}">Today's ${todayWord.lang} Word</span>
          <button class="btn btn-soft btn-sm" id="home-word-listen">🔊 Listen</button>
        </div>
        <div style="font-size:1.35rem;font-weight:800;margin-top:8px;">${todayWord.word}</div>
        <div class="text-small" style="color:var(--primary);font-weight:600;">${todayWord.pron}</div>
        <div class="mt-1"><strong>हिंदी:</strong> ${todayWord.hi}</div>
        <div class="text-small text-muted mt-1">"${todayWord.example}"</div>
      `;
      wordBox.querySelector("#home-word-listen").addEventListener("click", () => {
        window.LINGO_SPEECH.speak(todayWord.word, langCode, 0.9);
      });
    }

    const challengeBox = document.getElementById("home-daily-challenge");
    if (challengeBox) {
      challengeBox.innerHTML = challengeDone
        ? `<div class="badge badge-success">Completed Today!</div>
           <p class="text-small text-muted mt-1" style="margin-bottom:0;">Shabaash! Kal phir naya challenge milega.</p>`
        : `<p class="text-small" style="margin:0 0 10px;">Aaj ka bolne ka task: Apna parichay English ya German mein 3 baar zor se bolein!</p>
           <button class="btn btn-secondary btn-sm" id="btn-complete-challenge">Mark Challenge Done (+2 min)</button>`;
      const btn = challengeBox.querySelector("#btn-complete-challenge");
      if (btn) {
        btn.addEventListener("click", () => {
          window.LINGO_PROGRESS.completeDailyChallenge();
          showToast("Daily challenge complete! +2 min add ho gaya.");
          refreshStats();
          renderHome();
        });
      }
    }

    refreshStats();
  }

  function renderProgress() {
    const container = document.getElementById("progress-container");
    if (!container) return;
    const s = window.LINGO_PROGRESS.getState();
    const enProg = window.LINGO_LESSONS.getCourseProgress("english");
    const deProg = window.LINGO_LESSONS.getCourseProgress("german");
    const weakTopics = window.LINGO_PROGRESS.getWeakTopics();

    const quizRows = s.quizHistory.length
      ? s.quizHistory
          .slice(0, 8)
          .map(
            (q) => `
          <div class="flex-between" style="padding:8px 0;border-bottom:1px solid var(--border);">
            <span class="text-small"><strong>${q.lang.toUpperCase()}</strong> • ${q.date}</span>
            <span class="badge ${q.percent >= 70 ? "badge-success" : "badge-de"}">${q.score}/${q.total} (${q.percent}%)</span>
          </div>`
          )
          .join("")
      : `<p class="text-small text-muted">Abhi koi quiz nahi diya gaya hai.</p>`;

    const weakHtml = weakTopics.length
      ? weakTopics
          .map(
            (w) => `
          <div class="phrase-item" style="margin-bottom:8px;">
            <div class="flex-between">
              <strong>${w.topic}</strong>
              <span class="badge badge-de">${w.accuracy}% accuracy</span>
            </div>
            <div class="text-small text-muted">Sahi: ${w.right}, Galat: ${w.wrong} — Is topic ko dobara revise karein.</div>
          </div>`
          )
          .join("")
      : `<div class="tip-box" style="margin:0;">Abhi koi weak topic nahi mila! Quiz dekar apni progress check karein.</div>`;

    container.innerHTML = `
      <div class="stats-row" style="margin-top:0;">
        <div class="stat-card"><div class="stat-value">${s.completedLessons.length}</div><div class="stat-label">Lessons Completed</div></div>
        <div class="stat-card"><div class="stat-value">${s.learnedWords.length}</div><div class="stat-label">Vocab Learned</div></div>
        <div class="stat-card"><div class="stat-value">${Math.round(s.totalMinutes)}m</div><div class="stat-label">Total Learning Time</div></div>
        <div class="stat-card"><div class="stat-value">${s.streak}d</div><div class="stat-label">Daily Streak</div></div>
      </div>

      <div class="grid-2 mt-2">
        <div class="card">
          <h3 style="margin:0 0 8px;">English Course Progress</h3>
          <div class="text-small text-muted">${enProg.done} of ${enProg.total} lessons completed (${enProg.pct}%)</div>
          <div class="progress-track"><div class="progress-fill en" style="width:${enProg.pct}%;"></div></div>
        </div>
        <div class="card">
          <h3 style="margin:0 0 8px;">German Course Progress</h3>
          <div class="text-small text-muted">${deProg.done} of ${deProg.total} lessons completed (${deProg.pct}%)</div>
          <div class="progress-track"><div class="progress-fill de" style="width:${deProg.pct}%;"></div></div>
        </div>
      </div>

      <div class="grid-2 mt-2">
        <div class="card">
          <h3 style="margin:0 0 10px;">Weak-Topic Revision Suggestions</h3>
          ${weakHtml}
        </div>
        <div class="card">
          <h3 style="margin:0 0 10px;">Recent Quiz Scores</h3>
          ${quizRows}
        </div>
      </div>

      <div class="card mt-2">
        <h3 style="margin:0 0 10px;">Daily Goals & Preferences</h3>
        <div class="form-row">
          <div>
            <label class="text-small text-muted">Daily Learning Goal (minutes)</label>
            <input class="form-control" type="number" min="5" max="120" id="pref-goal-min" value="${s.dailyGoalMinutes}" />
          </div>
          <div>
            <label class="text-small text-muted">Daily Vocabulary Target (words)</label>
            <input class="form-control" type="number" min="1" max="50" id="pref-goal-vocab" value="${s.dailyVocabTarget}" />
          </div>
        </div>
        <button class="btn btn-primary btn-sm" id="btn-save-goals">Save Goals</button>
      </div>

      <div class="note-box">
        <strong>Important Notice (Local Storage):</strong> Aapka saara progress is device ke browser mein locally save hota hai. App band karke kholne par data safe rehta hai, lekin alag-alag devices (phone/laptop) ke beech automatic sync nahi hota. Backup ke liye Export button use karein.
      </div>

      <div class="flex-wrap">
        <button class="btn btn-outline btn-sm" id="btn-export-progress">Export Progress (JSON)</button>
        <button class="btn btn-danger btn-sm" id="btn-reset-progress">Reset Local Progress</button>
      </div>
    `;

    container.querySelector("#btn-save-goals").addEventListener("click", () => {
      const m = parseInt(container.querySelector("#pref-goal-min").value, 10) || 15;
      const v = parseInt(container.querySelector("#pref-goal-vocab").value, 10) || 5;
      window.LINGO_PROGRESS.setDailyGoal(m, v);
      showToast("Daily goals save ho gaye!");
    });

    container.querySelector("#btn-export-progress").addEventListener("click", () => {
      const blob = new Blob([window.LINGO_PROGRESS.exportData()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "lingo-progress-backup.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Progress backup downloaded!");
    });

    container.querySelector("#btn-reset-progress").addEventListener("click", () => {
      if (confirm("Kya aap sach mein apna saara local progress reset karna chahte hain?")) {
        window.LINGO_PROGRESS.resetAll();
        refreshStats();
        renderProgress();
        showToast("Progress reset ho gaya.");
      }
    });
  }

  function updateOnlineBanner() {
    const banner = document.getElementById("offline-banner");
    if (!banner) return;
    banner.classList.toggle("visible", !navigator.onLine);
  }

  function initTheme() {
    const theme = window.LINGO_PROGRESS.getState().theme || "light";
    document.documentElement.setAttribute("data-theme", theme);
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
        window.LINGO_PROGRESS.setTheme(next);
        btn.textContent = next === "dark" ? "☀️" : "🌙";
      });
    }
  }

  function registerSW() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      navigator.serviceWorker.register("./sw.js").catch((err) => {
        console.warn("SW registration skipped:", err);
      });
    }
  }

  function init() {
    initTheme();
    registerSW();
    updateOnlineBanner();
    window.addEventListener("online", updateOnlineBanner);
    window.addEventListener("offline", updateOnlineBanner);

    document.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => navigate(btn.getAttribute("data-nav")));
    });

    const continueBtn = document.getElementById("btn-continue-learning");
    if (continueBtn) {
      continueBtn.addEventListener("click", () => {
        const s = window.LINGO_PROGRESS.getState();
        const targetCourse = s.lastCourse || "english";
        navigate(targetCourse);
        if (s.lastLessonId) {
          window.LINGO_LESSONS.openLessonReader(
            s.lastLessonId,
            `${targetCourse}-reader`,
            () => window.LINGO_LESSONS.renderCourseView(targetCourse, "ALL", `${targetCourse}-container`)
          );
        }
      });
    }

    const deviceNote = document.getElementById("speech-support-note");
    if (deviceNote) {
      const tts = window.LINGO_SPEECH.isTTSSupported();
      const stt = window.LINGO_SPEECH.isSTTSupported();
      if (!tts || !stt) {
        deviceNote.innerHTML =
          "Note: Is browser mein kuch voice features limited hain (" +
          (!tts ? "Audio output off. " : "") +
          (!stt ? "Mic input off — aap type karke practice kar sakte hain." : "") +
          ") Best experience ke liye Android Chrome use karein.";
        deviceNote.style.display = "block";
      }
    }

    navigate("home");
  }

  document.addEventListener("DOMContentLoaded", init);

  return {
    navigate,
    showToast,
    refreshStats
  };
})();
