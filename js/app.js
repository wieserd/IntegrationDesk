const STORAGE_KEY = "java-dojo-progress-v1";
const DRAFT_KEY = "java-dojo-drafts-v1";
const LEVEL_KEY = "java-dojo-level-v1";
const LANG_KEY = "dojo-language-v1";

const state = {
  activeLanguage: localStorage.getItem(LANG_KEY) || "java",
  lessons: [],
  activeLevel: localStorage.getItem(LEVEL_KEY) || "beginner",
  activeLessonId: null,
  completed: loadJson(STORAGE_KEY, {}),
  drafts: loadJson(DRAFT_KEY, {}),
  revealedHints: 0,
  editor: null,
  filter: ""
};

const els = {
  lessonList: document.getElementById("lesson-list"),
  searchInput: document.getElementById("search-input"),
  progressText: document.getElementById("progress-text"),
  progressFill: document.getElementById("progress-fill"),
  lessonCategory: document.getElementById("lesson-category"),
  lessonTitle: document.getElementById("lesson-title"),
  lessonDifficulty: document.getElementById("lesson-difficulty"),
  lessonSummary: document.getElementById("lesson-summary"),
  lessonPrompt: document.getElementById("lesson-prompt"),
  requirementsList: document.getElementById("requirements-list"),
  hintBox: document.getElementById("hint-box"),
  hintList: document.getElementById("hint-list"),
  solutionBox: document.getElementById("solution-box"),
  solutionCode: document.getElementById("solution-code"),
  fileTab: document.getElementById("file-tab"),
  editorStatus: document.getElementById("editor-status"),
  editorContainer: document.getElementById("editor-container"),
  outputBadge: document.getElementById("output-badge"),
  outputBody: document.getElementById("output-body"),
  btnHint: document.getElementById("btn-hint"),
  btnSolution: document.getElementById("btn-solution"),
  btnReset: document.getElementById("btn-reset"),
  btnCheck: document.getElementById("btn-check"),
  btnApplySolution: document.getElementById("btn-apply-solution")
};

function loadJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore storage errors
  }
}

async function createEditor(initialValue, onChange) {
  try {
    const [{ EditorView, basicSetup }, { java }, { oneDark }] = await Promise.all([
      import("https://esm.sh/codemirror@6.0.1"),
      import("https://esm.sh/@codemirror/lang-java@6.0.1"),
      import("https://esm.sh/@codemirror/theme-one-dark@6.1.2")
    ]);

    const view = new EditorView({
      doc: initialValue,
      extensions: [
        basicSetup,
        java(),
        oneDark,
        EditorView.updateListener.of((update) => {
          if (update.docChanged) {
            onChange(update.state.doc.toString());
          }
        })
      ],
      parent: els.editorContainer
    });

    els.editorStatus.textContent = "CodeMirror 6";
    return {
      getValue: () => view.state.doc.toString(),
      setValue: (text) => {
        view.dispatch({
          changes: { from: 0, to: view.state.doc.length, insert: text }
        });
      }
    };
  } catch {
    const textarea = document.createElement("textarea");
    textarea.className = "fallback-textarea";
    textarea.spellcheck = false;
    textarea.value = initialValue;
    textarea.addEventListener("input", () => onChange(textarea.value));
    textarea.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const start = textarea.selectionStart;
        const end = textarea.selectionEnd;
        textarea.setRangeText("    ", start, end, "end");
        onChange(textarea.value);
      }
    });
    els.editorContainer.innerHTML = "";
    els.editorContainer.appendChild(textarea);
    els.editorStatus.textContent = "Offline editor";
    return {
      getValue: () => textarea.value,
      setValue: (text) => {
        textarea.value = text;
      }
    };
  }
}

function getActiveLevelMeta() {
  const levels = window.JAVA_DOJO_LEVELS || [];
  return levels.find((l) => l.id === state.activeLevel) || levels[0] || {
    id: "beginner", label: "Beginner", range: "Levels 1–4", focus: "", modules: []
  };
}

function getLevelItems(items) {
  const fn = window.getJavaDojoLevel || (() => "beginner");
  return (items || []).filter((item) => fn(item) === state.activeLevel);
}

function getActiveLesson() {
  const levelLessons = getLevelItems(state.lessons);
  return levelLessons.find((l) => l.id === state.activeLessonId) || levelLessons[0] || null;
}

function updateProgress() {
  const levelLessons = getLevelItems(state.lessons);
  const total = levelLessons.length;
  const done = levelLessons.filter((l) => state.completed[l.id]).length;
  const labelEl = document.getElementById("progress-label");
  if (labelEl) labelEl.textContent = getActiveLevelMeta().label;
  els.progressText.textContent = `${done} / ${total}`;
  els.progressFill.style.width = total ? `${(done / total) * 100}%` : "0%";
}

function renderSidebar() {
  const q = state.filter.trim().toLowerCase();
  const grouped = new Map();
  const levelLessons = getLevelItems(state.lessons);

  for (const lesson of levelLessons) {
    const matches =
      !q ||
      lesson.title.toLowerCase().includes(q) ||
      lesson.category.toLowerCase().includes(q) ||
      lesson.summary.toLowerCase().includes(q);
    if (!matches) continue;
    if (!grouped.has(lesson.category)) grouped.set(lesson.category, []);
    grouped.get(lesson.category).push(lesson);
  }

  els.lessonList.innerHTML = "";

  for (const [category, items] of grouped) {
    const groupEl = document.createElement("div");
    groupEl.className = "category-group";

    const labelEl = document.createElement("div");
    labelEl.className = "category-label";
    labelEl.textContent = category;
    groupEl.appendChild(labelEl);

    for (const lesson of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lesson-item";
      if (lesson.id === state.activeLessonId) btn.classList.add("active");
      if (state.completed[lesson.id]) btn.classList.add("completed");

      btn.innerHTML = `<span class="status-dot"></span><span class="item-title"></span>`;
      btn.querySelector(".item-title").textContent = lesson.title;
      btn.addEventListener("click", () => selectLesson(lesson.id));
      groupEl.appendChild(btn);
    }

    els.lessonList.appendChild(groupEl);
  }
}

function renderChecklist(lesson, results = null) {
  els.requirementsList.innerHTML = "";
  const checks = lesson.checks || [];
  checks.forEach((check, idx) => {
    const res = results ? results[idx] : null;
    const li = document.createElement("li");
    if (res) li.classList.add(res.passed ? "pass" : "fail");

    const icon = document.createElement("span");
    icon.className = `req-icon ${res ? (res.passed ? "pass" : "fail") : "pending"}`;
    icon.textContent = res ? (res.passed ? "✓" : "✗") : "○";

    const text = document.createElement("span");
    text.textContent = check.label;

    li.append(icon, text);
    els.requirementsList.appendChild(li);
  });
}

function selectLesson(lessonId) {
  state.activeLessonId = lessonId;
  state.revealedHints = 0;

  const lesson = getActiveLesson();
  if (!lesson) return;

  els.lessonCategory.textContent = lesson.category;
  els.lessonTitle.textContent = lesson.title;
  els.lessonDifficulty.textContent = lesson.difficulty;
  els.lessonDifficulty.className = `difficulty-pill ${lesson.difficulty}`;
  els.lessonSummary.textContent = lesson.summary;
  els.lessonPrompt.textContent = lesson.prompt;
  els.fileTab.textContent = lesson.fileName || "Solution.java";
  els.solutionCode.textContent = lesson.solution || "";

  els.hintBox.classList.add("hidden");
  els.hintList.innerHTML = "";
  els.solutionBox.classList.add("hidden");

  renderChecklist(lesson);

  const code = state.drafts[lesson.id] ?? lesson.starterCode;
  if (state.editor) {
    state.editor.setValue(code);
  }

  els.outputBadge.textContent = "Ready";
  els.outputBadge.className = "output-badge";
  els.outputBody.innerHTML = `<p class="muted">Click <strong>Check Code</strong> or press ⌘Enter to validate your implementation.</p>`;

  renderSidebar();
}

function runCheck() {
  const lesson = getActiveLesson();
  if (!lesson || !state.editor) return;

  const code = state.editor.getValue();
  const report = checkJavaCode(code, lesson, state.activeLanguage);

  renderChecklist(lesson, report.results);

  els.outputBadge.textContent = report.passed ? "Passed" : "Needs Work";
  els.outputBadge.className = `output-badge ${report.passed ? "pass" : "fail"}`;

  const lines = [];
  if (report.passed) {
    state.completed[lesson.id] = true;
    saveJson(STORAGE_KEY, state.completed);
    updateProgress();
    renderSidebar();
    lines.push(`<div class="diag-item ok">✓ ${escapeHtml(report.summary)}</div>`);
  } else {
    lines.push(`<div class="diag-item warn">• ${escapeHtml(report.summary)}</div>`);
  }

  for (const diag of report.syntaxDiagnostics) {
    lines.push(`<div class="diag-item error">✗ [Syntax] ${escapeHtml(diag.message)}</div>`);
  }

  for (const res of report.results) {
    if (!res.passed) {
      lines.push(`<div class="diag-item error">✗ ${escapeHtml(res.message)}</div>`);
    }
  }

  els.outputBody.innerHTML = lines.join("");
}

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function bindEvents() {
  els.searchInput.addEventListener("input", (e) => {
    state.filter = e.target.value;
    renderSidebar();
  });

  els.btnCheck.addEventListener("click", runCheck);

  els.btnReset.addEventListener("click", () => {
    const lesson = getActiveLesson();
    if (!lesson || !state.editor) return;
    delete state.drafts[lesson.id];
    saveJson(DRAFT_KEY, state.drafts);
    state.editor.setValue(lesson.starterCode);
    renderChecklist(lesson);
  });

  els.btnHint.addEventListener("click", () => {
    const lesson = getActiveLesson();
    if (!lesson || !lesson.hints || !lesson.hints.length) return;
    if (state.revealedHints < lesson.hints.length) {
      const hint = lesson.hints[state.revealedHints++];
      const li = document.createElement("li");
      li.textContent = hint;
      els.hintList.appendChild(li);
      els.hintBox.classList.remove("hidden");
    }
  });

  els.btnSolution.addEventListener("click", () => {
    els.solutionBox.classList.toggle("hidden");
  });

  els.btnApplySolution.addEventListener("click", () => {
    const lesson = getActiveLesson();
    if (!lesson || !state.editor) return;
    state.editor.setValue(lesson.solution);
    state.drafts[lesson.id] = lesson.solution;
    saveJson(DRAFT_KEY, state.drafts);
  });

  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      runCheck();
    }
  });
}

function getActiveLangMeta() {
  const langs = window.DOJO_LANGUAGES || {};
  return langs[state.activeLanguage] || langs.java || { id: "java", name: "Java", badge: "☕", tagline: "Learn • Practice • Master", description: "" };
}

function getLangManual() {
  if (state.activeLanguage === "java") {
    return Array.isArray(window.JAVA_DOJO_MANUAL) ? window.JAVA_DOJO_MANUAL : [];
  }
  return getActiveLangMeta().manual || [];
}

function getLangLessons() {
  if (state.activeLanguage === "java") {
    return Array.isArray(window.JAVA_DOJO_LESSONS) ? window.JAVA_DOJO_LESSONS : [];
  }
  return getActiveLangMeta().lessons || [];
}

function getLangQuiz() {
  if (state.activeLanguage === "java") {
    return Array.isArray(window.JAVA_DOJO_QUIZ) ? window.JAVA_DOJO_QUIZ : [];
  }
  return getActiveLangMeta().quiz || [];
}

function applyLanguageChange(langId, updateEditor = true) {
  state.activeLanguage = langId;
  try { localStorage.setItem(LANG_KEY, langId); } catch {}

  const meta = getActiveLangMeta();
  const badgeEl = document.getElementById("brand-badge");
  const titleEl = document.getElementById("brand-title");
  const subEl = document.getElementById("brand-subtitle");
  const descEl = document.getElementById("language-description");
  const selectEl = document.getElementById("language-select");

  if (badgeEl) badgeEl.textContent = meta.badge;
  if (titleEl) titleEl.textContent = `${meta.name} Dojo`;
  if (subEl) subEl.textContent = meta.tagline;
  if (descEl) descEl.textContent = meta.description || "";
  if (selectEl) selectEl.value = meta.id;

  state.lessons = getLangLessons();
  applyLevelChange(state.activeLevel, updateEditor);
}

function initSettings() {
  const selectEl = document.getElementById("language-select");
  const resetBtn = document.getElementById("btn-reset-progress");

  if (selectEl) {
    selectEl.value = state.activeLanguage;
    selectEl.addEventListener("change", (e) => {
      applyLanguageChange(e.target.value, true);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      state.lessons.forEach((l) => {
        delete state.completed[l.id];
        delete state.drafts[l.id];
      });
      saveJson(STORAGE_KEY, state.completed);
      saveJson(DRAFT_KEY, state.drafts);
      applyLevelChange(state.activeLevel, true);
    });
  }
}

async function init() {
  initTabs();
  initLevelSwitcher();
  initSettings();
  applyLanguageChange(state.activeLanguage, false);

  const initialLesson = getActiveLesson();
  const initialCode = initialLesson
    ? (state.drafts[initialLesson.id] ?? initialLesson.starterCode)
    : "// Select a task from the sidebar or switch levels above.\n";

  state.editor = await createEditor(initialCode, (value) => {
    const active = getActiveLesson();
    if (!active) return;
    state.drafts[active.id] = value;
    saveJson(DRAFT_KEY, state.drafts);
  });

  bindEvents();
  if (initialLesson) {
    selectLesson(initialLesson.id);
  }
}

function initLevelSwitcher() {
  const buttons = document.querySelectorAll(".level-btn");
  buttons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.level === state.activeLevel);
    btn.addEventListener("click", () => {
      applyLevelChange(btn.dataset.level, true);
    });
  });
}

function applyLevelChange(levelId, updateEditor = true) {
  state.activeLevel = levelId;
  try { localStorage.setItem(LEVEL_KEY, levelId); } catch {}

  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.level === levelId);
  });

  const meta = getActiveLevelMeta();
  const focusEl = document.getElementById("level-focus");
  if (focusEl) {
    focusEl.textContent = `${meta.range} • ${meta.focus}`;
  }

  initManual();
  initCheatSheet();
  initQuiz();
  updateProgress();
  renderSidebar();

  const levelLessons = getLevelItems(state.lessons);
  if (levelLessons.length > 0) {
    state.activeLessonId = levelLessons[0].id;
    if (updateEditor) selectLesson(levelLessons[0].id);
  } else {
    state.activeLessonId = null;
    els.lessonCategory.textContent = meta.label;
    els.lessonTitle.textContent = `${meta.label} Roadmap`;
    els.lessonDifficulty.textContent = meta.range;
    els.lessonSummary.textContent = meta.focus;
    els.lessonPrompt.textContent = `No interactive coding tasks yet for ${meta.label}. Upcoming modules: ${meta.modules.join(" • ")}`;
    els.requirementsList.innerHTML = "";
  }
}

function initTabs() {
  const buttons = document.querySelectorAll(".tab-btn");
  const views = document.querySelectorAll(".tab-view");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = btn.dataset.tab;
      buttons.forEach((b) => b.classList.toggle("active", b === btn));
      views.forEach((v) => v.classList.toggle("active", v.id === `view-${target}`));
    });
  });
}

function initManual() {
  const chapters = getLevelItems(getLangManual());
  const listEl = document.getElementById("manual-list");
  const contentEl = document.getElementById("manual-content");
  if (!listEl || !contentEl) return;

  if (!chapters.length) {
    const meta = getActiveLevelMeta();
    listEl.innerHTML = "";
    contentEl.innerHTML = `
      <div class="manual-meta">
        <span class="category-pill">${escapeHtml(meta.label)}</span>
        <span class="difficulty-pill intermediate">${escapeHtml(meta.range)}</span>
      </div>
      <h2>${escapeHtml(meta.label)} Curriculum</h2>
      <p class="manual-overview">${escapeHtml(meta.focus)}</p>
      <div class="empty-level-card">
        <h3>Planned Modules (from full curriculum)</h3>
        <p class="muted">Chapters for this tier are queued next.</p>
        <ul>${meta.modules.map((m) => `<li>${escapeHtml(m)}</li>`).join("")}</ul>
      </div>
    `;
    return;
  }

  let activeId = chapters[0].id;

  const renderChapter = (id) => {
    activeId = id;
    const ch = chapters.find((c) => c.id === id) || chapters[0];
    const sectionsHtml = (ch.sections || [])
      .map(
        (s) => `
          <div class="manual-section">
            <h3>${escapeHtml(s.heading)}</h3>
            <p>${escapeHtml(s.body)}</p>
            ${s.code ? `<pre><code>${escapeHtml(s.code)}</code></pre>` : ""}
          </div>`
      )
      .join("");

    const videosHtml =
      ch.videos && ch.videos.length
        ? `<div class="manual-section">
             <h3>Watch &amp; Deep Dive</h3>
             <div class="video-links">
               ${ch.videos
                 .map(
                   (v) =>
                     `<a class="video-link" href="${escapeHtml(v.url)}" target="_blank" rel="noopener">▶ ${escapeHtml(v.title)}</a>`
                 )
                 .join("")}
             </div>
           </div>`
        : "";

    contentEl.innerHTML = `
      <div class="manual-meta">
        <span class="category-pill">${escapeHtml(ch.category)}</span>
        <span class="difficulty-pill beginner">${escapeHtml(ch.readTime || "4 min")} read</span>
      </div>
      <h2>${escapeHtml(ch.title)}</h2>
      <p class="manual-overview">${escapeHtml(ch.overview)}</p>
      ${sectionsHtml}
      ${videosHtml}
    `;

    listEl.querySelectorAll(".lesson-item").forEach((el) => {
      el.classList.toggle("active", el.dataset.id === activeId);
    });
  };

  const grouped = new Map();
  for (const ch of chapters) {
    if (!grouped.has(ch.category)) grouped.set(ch.category, []);
    grouped.get(ch.category).push(ch);
  }

  listEl.innerHTML = "";
  for (const [cat, items] of grouped) {
    const group = document.createElement("div");
    group.className = "category-group";
    const label = document.createElement("div");
    label.className = "category-label";
    label.textContent = cat;
    group.appendChild(label);

    for (const ch of items) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "lesson-item";
      btn.dataset.id = ch.id;
      btn.innerHTML = `<span class="status-dot"></span><span class="item-title"></span>`;
      btn.querySelector(".item-title").textContent = ch.title;
      btn.addEventListener("click", () => renderChapter(ch.id));
      group.appendChild(btn);
    }
    listEl.appendChild(group);
  }

  renderChapter(activeId);
}

function initCheatSheet() {
  const container = document.getElementById("cheatsheet-container");
  const byLang = window.DOJO_CHEATSHEETS || {};
  const groups = byLang[state.activeLanguage]
    || (Array.isArray(window.JAVA_DOJO_CHEATSHEET) ? window.JAVA_DOJO_CHEATSHEET : []);
  if (!container) return;

  container.innerHTML = groups
    .map(
      (g) => `
        <div class="cheat-card">
          <h3>${escapeHtml(g.title)}</h3>
          <table class="cheat-table">
            <tbody>
              ${g.rows
                .map(([k, v]) => `<tr><td>${escapeHtml(k)}</td><td>${escapeHtml(v)}</td></tr>`)
                .join("")}
            </tbody>
          </table>
        </div>`
    )
    .join("");
}

function initQuiz() {
  const container = document.getElementById("quiz-container");
  const scoreEl = document.getElementById("quiz-score");
  const questions = getLevelItems(getLangQuiz());
  if (!container || !scoreEl) return;

  if (!questions.length) {
    const meta = getActiveLevelMeta();
    scoreEl.textContent = "Score: 0 / 0";
    container.innerHTML = `<div class="empty-level-card"><h3>No ${escapeHtml(meta.label)} quizzes yet</h3><p class="muted">Switch levels above or add questions for this tier in <code>data/quiz.js</code>.</p></div>`;
    return;
  }

  const answered = {};
  const updateScore = () => {
    const correct = Object.values(answered).filter(Boolean).length;
    scoreEl.textContent = `Score: ${correct} / ${questions.length}`;
  };

  container.innerHTML = "";
  questions.forEach((q) => {
    const card = document.createElement("div");
    card.className = "quiz-card";
    card.innerHTML = `
      <span class="category-pill">${escapeHtml(q.topic)}</span>
      <div class="quiz-q">${escapeHtml(q.question)}</div>
      <div class="quiz-options"></div>
      <div class="quiz-explanation hidden"></div>
    `;
    const optsEl = card.querySelector(".quiz-options");
    const expEl = card.querySelector(".quiz-explanation");

    q.options.forEach((opt, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-opt";
      btn.textContent = opt;
      btn.addEventListener("click", () => {
        if (q.id in answered) return;
        const isCorrect = idx === q.answer;
        answered[q.id] = isCorrect;
        btn.classList.add(isCorrect ? "correct" : "wrong");
        if (!isCorrect) {
          optsEl.children[q.answer].classList.add("correct");
        }
        expEl.textContent = q.explanation;
        expEl.classList.remove("hidden");
        updateScore();
      });
      optsEl.appendChild(btn);
    });

    container.appendChild(card);
  });

  updateScore();
}

init();
