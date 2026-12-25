/* ==========================================================================
   LINGO Lessons Engine — Course Tabs, Reader, Alphabet & Speaking Practice
   ========================================================================== */

window.LINGO_LESSONS = (function () {
  function getCourse(courseKey) {
    return courseKey === "german" ? window.LINGO_GERMAN : window.LINGO_ENGLISH;
  }

  function findLessonById(lessonId) {
    const en = window.LINGO_ENGLISH.lessons.find((l) => l.id === lessonId);
    if (en) return { courseKey: "english", course: window.LINGO_ENGLISH, lesson: en };
    const de = window.LINGO_GERMAN.lessons.find((l) => l.id === lessonId);
    if (de) return { courseKey: "german", course: window.LINGO_GERMAN, lesson: de };
    return null;
  }

  function getCourseProgress(courseKey) {
    const course = getCourse(courseKey);
    const completed = window.LINGO_PROGRESS.getState().completedLessons;
    const total = course.lessons.length;
    const done = course.lessons.filter((l) => completed.includes(l.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    return { done, total, pct };
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderCourseView(courseKey, activeLevel, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const course = getCourse(courseKey);
    const completed = window.LINGO_PROGRESS.getState().completedLessons;
    const levels = course.levels;
    const chosenLevel = activeLevel || "ALL";
    const filtered =
      chosenLevel === "ALL"
        ? course.lessons
        : course.lessons.filter((l) => l.level === chosenLevel);

    const tabsHtml = [
      `<button class="level-chip ${chosenLevel === "ALL" ? "active" : ""}" data-level="ALL">All Levels</button>`,
      ...levels.map(
        (lv) =>
          `<button class="level-chip ${chosenLevel === lv.id ? "active" : ""}" data-level="${escapeHtml(lv.id)}">${escapeHtml(lv.label)}</button>`
      )
    ].join("");

    let extraGermanHtml = "";
    if (courseKey === "german" && (chosenLevel === "ALL" || chosenLevel === "A1")) {
      const tiles = course.alphabet
        .map(
          (item) => `
          <button class="alpha-tile" type="button" data-speak="${escapeHtml(item.l)}" data-lang="de-DE" title="Listen ${escapeHtml(item.l)}">
            <div class="alpha-letter">${escapeHtml(item.l)}</div>
            <div class="alpha-hi">${escapeHtml(item.s)}</div>
          </button>`
        )
        .join("");

      const roadmapItems = course.roadmap
        .map(
          (r) => `
          <div class="card" style="padding:12px;">
            <span class="badge badge-de">${escapeHtml(r.level)}</span>
            <p class="text-small mt-1" style="margin-bottom:0;">${escapeHtml(r.goal)}</p>
          </div>`
        )
        .join("");

      extraGermanHtml = `
        <div class="card mt-2 mb-2">
          <div class="flex-between">
            <h3 style="margin:0;">German Alphabet (वर्णमाला)</h3>
            <span class="badge badge-de">Tap to Hear</span>
          </div>
          <p class="text-small text-muted mt-1">किसी भी अक्षर पर टैप करें और उसकी सही जर्मन आवाज़ सुनें।</p>
          <div class="alpha-grid">${tiles}</div>
        </div>
        <div class="card mb-2">
          <h3 style="margin:0 0 10px;">A1 → C2 Learning Roadmap</h3>
          <div class="grid-3">${roadmapItems}</div>
        </div>`;
    }

    const cardsHtml = filtered
      .map((lesson) => {
        const isDone = completed.includes(lesson.id);
        return `
        <div class="card card-interactive lesson-card">
          <div class="lesson-top">
            <div>
              <span class="badge ${courseKey === "german" ? "badge-de" : "badge-en"}">${escapeHtml(lesson.level)}</span>
              ${isDone ? `<span class="badge badge-success">Done</span>` : ""}
            </div>
            <span class="text-small text-muted">${escapeHtml(lesson.duration)}</span>
          </div>
          <div>
            <h3 class="lesson-title">${escapeHtml(lesson.title)}</h3>
            <div class="lesson-hindi">${escapeHtml(lesson.hindiTitle)}</div>
          </div>
          <p class="text-small text-muted" style="margin:0;">${escapeHtml(lesson.summary)}</p>
          <div class="flex-between mt-1">
            <span class="text-small text-muted">${lesson.phrases.length} phrases</span>
            <button class="btn ${isDone ? "btn-soft" : "btn-primary"} btn-sm" data-open-lesson="${escapeHtml(lesson.id)}">
              ${isDone ? "Revise Lesson" : "Start Lesson"}
            </button>
          </div>
        </div>`;
      })
      .join("");

    container.innerHTML = `
      <div class="level-tabs" data-level-tabs="${courseKey}">${tabsHtml}</div>
      ${extraGermanHtml}
      <div class="grid-2">${cardsHtml}</div>
      <div id="${courseKey}-reader" class="lesson-reader"></div>
    `;

    // Bind tabs
    container.querySelectorAll("[data-level]").forEach((btn) => {
      btn.addEventListener("click", () => {
        renderCourseView(courseKey, btn.getAttribute("data-level"), containerId);
      });
    });

    // Bind alphabet pronunciation buttons
    container.querySelectorAll("[data-speak]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.LINGO_SPEECH.speak(
          btn.getAttribute("data-speak"),
          btn.getAttribute("data-lang"),
          0.85
        );
      });
    });

    // Bind open lesson buttons
    container.querySelectorAll("[data-open-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lid = btn.getAttribute("data-open-lesson");
        openLessonReader(lid, `${courseKey}-reader`, () => {
          renderCourseView(courseKey, chosenLevel, containerId);
        });
      });
    });
  }

  function openLessonReader(lessonId, readerContainerId, onCompleteRefresh) {
    const found = findLessonById(lessonId);
    const reader = document.getElementById(readerContainerId);
    if (!found || !reader) return;
    const { courseKey, course, lesson } = found;
    const langCode = course.langCode;
    const isDone = window.LINGO_PROGRESS.getState().completedLessons.includes(lesson.id);

    window.LINGO_PROGRESS.setLastLesson(lesson.id, courseKey);

    const phrasesHtml = lesson.phrases
      .map(
        (p, idx) => `
        <div class="phrase-item">
          <div class="phrase-main">${escapeHtml(p.text)}</div>
          <div class="phrase-pron">उच्चारण: ${escapeHtml(p.pron)}</div>
          <div class="phrase-hi">हिंदी: ${escapeHtml(p.hi)}</div>
          <div class="phrase-actions">
            <button class="btn btn-soft btn-sm" type="button" data-read-text="${escapeHtml(p.text)}" data-read-rate="0.92">Listen</button>
            <button class="btn btn-outline btn-sm" type="button" data-read-text="${escapeHtml(p.text)}" data-read-rate="0.65">Slow</button>
            <button class="btn btn-secondary btn-sm" type="button" data-repeat-idx="${idx}" data-expected="${escapeHtml(p.text)}">Repeat (Mic)</button>
          </div>
          <div class="text-small mt-1" id="repeat-result-${lesson.id}-${idx}"></div>
        </div>`
      )
      .join("");

    const dialogueHtml = (lesson.dialogue || [])
      .map(
        (line) => `
        <div class="phrase-item" style="background:var(--bg-elevated);">
          <div class="flex-between">
            <strong>${escapeHtml(line.speaker)}:</strong>
            <button class="btn btn-soft btn-sm" type="button" data-read-text="${escapeHtml(line.text)}" data-read-rate="0.9">Play</button>
          </div>
          <div class="mt-1">${escapeHtml(line.text)}</div>
          <div class="text-small text-muted">${escapeHtml(line.hi)}</div>
        </div>`
      )
      .join("");

    reader.innerHTML = `
      <div class="card mt-2" style="border-color:var(--primary);">
        <div class="flex-between">
          <div>
            <span class="badge ${courseKey === "german" ? "badge-de" : "badge-en"}">${escapeHtml(course.name)} • ${escapeHtml(lesson.level)}</span>
            <h2 class="mt-1" style="margin-bottom:4px;">${escapeHtml(lesson.title)}</h2>
            <div class="text-small text-muted">${escapeHtml(lesson.hindiTitle)}</div>
          </div>
          <button class="btn btn-outline btn-sm" id="close-reader-${lesson.id}">Close</button>
        </div>
        <div class="tip-box"><strong>Teacher Tip (हिंदी में):</strong> ${escapeHtml(lesson.hindiTip)}</div>
        <h3 class="mt-2 mb-1">Key Phrases (बोलने का अभ्यास)</h3>
        ${phrasesHtml}
        ${dialogueHtml ? `<h3 class="mt-2 mb-1">Real-life Dialogue (बातचीत)</h3>${dialogueHtml}` : ""}
        <div class="flex-between mt-3">
          <span class="text-small text-muted">Complete karne par streak aur progress update hoga.</span>
          <button class="btn ${isDone ? "btn-soft" : "btn-primary"}" id="mark-done-${lesson.id}">
            ${isDone ? "Completed — Revise Again" : "Mark Lesson Complete"}
          </button>
        </div>
      </div>
    `;

    reader.scrollIntoView({ behavior: "smooth", block: "start" });

    reader.querySelector(`#close-reader-${lesson.id}`).addEventListener("click", () => {
      reader.innerHTML = "";
    });

    reader.querySelector(`#mark-done-${lesson.id}`).addEventListener("click", () => {
      window.LINGO_PROGRESS.markLessonComplete(lesson.id, courseKey);
      if (window.LINGO_APP) {
        window.LINGO_APP.showToast("Badhai ho! Lesson complete ho gaya (+5 min).");
        window.LINGO_APP.refreshStats();
      }
      if (onCompleteRefresh) onCompleteRefresh();
    });

    reader.querySelectorAll("[data-read-text]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.LINGO_SPEECH.speak(
          btn.getAttribute("data-read-text"),
          langCode,
          parseFloat(btn.getAttribute("data-read-rate")) || 0.92
        );
      });
    });

    reader.querySelectorAll("[data-repeat-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-repeat-idx");
        const expected = btn.getAttribute("data-expected");
        const out = document.getElementById(`repeat-result-${lesson.id}-${idx}`);
        if (out) out.textContent = "Sun raha hoon... boliye!";
        window.LINGO_SPEECH.listen(langCode, {
          onResult: (spoken) => {
            const score = window.LINGO_SPEECH.similarityScore(expected, spoken);
            if (out) {
              out.innerHTML = `Aapne bola: <strong>"${escapeHtml(spoken)}"</strong> — Match: <strong>${score}%</strong> ${
                score >= 70 ? "(Bahut achha!)" : "(Dobara koshish karein!)"
              }`;
            }
          },
          onError: (msg) => {
            if (out) out.textContent = msg;
          },
          onUnsupported: (msg) => {
            if (out) out.textContent = msg;
          }
        });
      });
    });
  }

  return {
    getCourse,
    findLessonById,
    getCourseProgress,
    renderCourseView,
    openLessonReader
  };
})();
