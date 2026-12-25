/* ==========================================================================
   LINGO Progress Manager — LocalStorage Persistence & Analytics
   ========================================================================== */

window.LINGO_PROGRESS = (function () {
  const STORAGE_KEY = "lingo_user_progress_v1";

  function getTodayKey() {
    const d = new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${day}`;
  }

  function getDefaultState() {
    return {
      theme: "light",
      dailyGoalMinutes: 15,
      dailyVocabTarget: 5,
      streak: 0,
      lastActiveDate: null,
      totalMinutes: 0,
      todayMinutes: 0,
      todayDate: getTodayKey(),
      todayVocabLearned: [],
      completedLessons: [],
      lastLessonId: null,
      lastCourse: "english",
      favoriteWords: [],
      learnedWords: [],
      quizHistory: [],
      topicStats: {}, // { topicKey: { right: n, wrong: n } }
      dailyChallengeDoneDate: null,
      aiBackendUrl: ""
    };
  }

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return getDefaultState();
      const parsed = JSON.parse(raw);
      const state = Object.assign(getDefaultState(), parsed);
      const today = getTodayKey();
      if (state.todayDate !== today) {
        state.todayDate = today;
        state.todayMinutes = 0;
        state.todayVocabLearned = [];
      }
      return state;
    } catch (err) {
      console.warn("Could not read local progress:", err);
      return getDefaultState();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (err) {
      console.warn("Could not save local progress:", err);
    }
  }

  function touchStreak() {
    const today = getTodayKey();
    if (state.lastActiveDate === today) return;
    if (state.lastActiveDate) {
      const prev = new Date(state.lastActiveDate + "T00:00:00");
      const curr = new Date(today + "T00:00:00");
      const diffDays = Math.round((curr - prev) / 86400000);
      state.streak = diffDays === 1 ? state.streak + 1 : 1;
    } else {
      state.streak = 1;
    }
    state.lastActiveDate = today;
    save();
  }

  function addLearningMinutes(mins) {
    const add = Math.max(0.5, Number(mins) || 0);
    state.totalMinutes = Math.round((state.totalMinutes + add) * 10) / 10;
    state.todayMinutes = Math.round((state.todayMinutes + add) * 10) / 10;
    touchStreak();
    save();
  }

  function markLessonComplete(lessonId, course) {
    if (!state.completedLessons.includes(lessonId)) {
      state.completedLessons.push(lessonId);
      addLearningMinutes(5);
    } else {
      touchStreak();
    }
    state.lastLessonId = lessonId;
    if (course) state.lastCourse = course;
    save();
  }

  function setLastLesson(lessonId, course) {
    state.lastLessonId = lessonId;
    if (course) state.lastCourse = course;
    save();
  }

  function toggleFavoriteWord(wordId) {
    const idx = state.favoriteWords.indexOf(wordId);
    if (idx === -1) {
      state.favoriteWords.push(wordId);
    } else {
      state.favoriteWords.splice(idx, 1);
    }
    save();
    return idx === -1;
  }

  function markWordLearned(wordId) {
    if (!state.learnedWords.includes(wordId)) {
      state.learnedWords.push(wordId);
    }
    if (!state.todayVocabLearned.includes(wordId)) {
      state.todayVocabLearned.push(wordId);
      addLearningMinutes(1);
    }
    save();
  }

  function recordQuizResult(result) {
    state.quizHistory.unshift({
      date: getTodayKey(),
      lang: result.lang,
      level: result.level,
      score: result.score,
      total: result.total,
      percent: Math.round((result.score / Math.max(1, result.total)) * 100)
    });
    if (state.quizHistory.length > 30) {
      state.quizHistory = state.quizHistory.slice(0, 30);
    }
    addLearningMinutes(3);
    save();
  }

  function recordTopicAnswer(topicKey, isCorrect) {
    if (!topicKey) return;
    if (!state.topicStats[topicKey]) {
      state.topicStats[topicKey] = { right: 0, wrong: 0 };
    }
    if (isCorrect) state.topicStats[topicKey].right += 1;
    else state.topicStats[topicKey].wrong += 1;
    save();
  }

  function getWeakTopics() {
    return Object.entries(state.topicStats)
      .map(([topic, s]) => {
        const total = s.right + s.wrong;
        const acc = total > 0 ? Math.round((s.right / total) * 100) : 100;
        return { topic, right: s.right, wrong: s.wrong, total, accuracy: acc };
      })
      .filter((t) => t.wrong > 0 && t.accuracy < 75)
      .sort((a, b) => a.accuracy - b.accuracy)
      .slice(0, 4);
  }

  function completeDailyChallenge() {
    state.dailyChallengeDoneDate = getTodayKey();
    addLearningMinutes(2);
    save();
  }

  function isDailyChallengeDone() {
    return state.dailyChallengeDoneDate === getTodayKey();
  }

  function setTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", state.theme);
    save();
  }

  function setDailyGoal(minutes, vocabTarget) {
    if (minutes) state.dailyGoalMinutes = Number(minutes);
    if (vocabTarget) state.dailyVocabTarget = Number(vocabTarget);
    save();
  }

  function setAiBackendUrl(url) {
    state.aiBackendUrl = (url || "").trim();
    save();
  }

  function exportData() {
    return JSON.stringify(state, null, 2);
  }

  function resetAll() {
    state = getDefaultState();
    save();
    return state;
  }

  return {
    getState: () => state,
    save,
    getTodayKey,
    touchStreak,
    addLearningMinutes,
    markLessonComplete,
    setLastLesson,
    toggleFavoriteWord,
    markWordLearned,
    recordQuizResult,
    recordTopicAnswer,
    getWeakTopics,
    completeDailyChallenge,
    isDailyChallengeDone,
    setTheme,
    setDailyGoal,
    setAiBackendUrl,
    exportData,
    resetAll
  };
})();
