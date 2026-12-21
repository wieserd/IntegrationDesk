(() => {
  const DATA = window.ID_DATA;
  const STORE_KEY = "integration_desk_state_v1";

  const defaultState = {
    favorites: ["emarsys-auth-oidc", "fund-http-status"],
    recent: [],
    notes: [],
    checklist: DATA.defaultChecklist.map((c) => ({ ...c })),
    masteredIq: [],
    activeRefId: DATA.references[0].id,
    activeRecipeId: DATA.recipes[0].id
  };

  let state = loadState();

  function loadState() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return structuredClone(defaultState);
      const parsed = JSON.parse(raw);
      return {
        ...structuredClone(defaultState),
        ...parsed,
        checklist: Array.isArray(parsed.checklist) && parsed.checklist.length
          ? parsed.checklist
          : structuredClone(defaultState.checklist)
      };
    } catch {
      return structuredClone(defaultState);
    }
  }

  function saveState() {
    localStorage.setItem(STORE_KEY, JSON.stringify(state));
  }

  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function addRecent(type, id, title) {
    state.recent = [
      { type, id, title },
      ...state.recent.filter((r) => !(r.type === type && r.id === id))
    ].slice(0, 6);
    saveState();
    renderHomeLists();
  }

  function toggleFavorite(id) {
    if (state.favorites.includes(id)) {
      state.favorites = state.favorites.filter((f) => f !== id);
    } else {
      state.favorites = [id, ...state.favorites];
    }
    saveState();
    renderHomeLists();
  }

  // ---- TABS ----
  function switchTab(tabName) {
    document.querySelectorAll(".tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tabName);
    });
    document.querySelectorAll(".tab-view").forEach((view) => {
      view.classList.toggle("active", view.id === `view-${tabName}`);
    });
  }

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.querySelectorAll("[data-jump-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.jumpTab;
      const id = btn.dataset.jumpId;
      switchTab(tab);
      if (tab === "reference" && id) selectReference(id);
      if (tab === "cookbook" && id) selectRecipe(id);
    });
  });

  // ---- HOME LISTS ----
  function findItemById(id) {
    const ref = DATA.references.find((r) => r.id === id);
    if (ref) return { type: "reference", id: ref.id, title: ref.title, meta: ref.category };
    const rec = DATA.recipes.find((r) => r.id === id);
    if (rec) return { type: "cookbook", id: rec.id, title: rec.title, meta: rec.language };
    return null;
  }

  function renderHomeLists() {
    const favEl = document.getElementById("home-favorites");
    const recEl = document.getElementById("home-recent");

    const favItems = state.favorites.map(findItemById).filter(Boolean);
    favEl.innerHTML = favItems.length
      ? favItems
          .map(
            (i) =>
              `<button class="card-list-item" data-open-type="${i.type}" data-open-id="${esc(i.id)}">
                 <span>${esc(i.title)}</span>
                 <span class="muted">${esc(i.meta)}</span>
               </button>`
          )
          .join("")
      : `<p class="muted">No favorites pinned yet.</p>`;

    recEl.innerHTML = state.recent.length
      ? state.recent
          .map(
            (i) =>
              `<button class="card-list-item" data-open-type="${i.type}" data-open-id="${esc(i.id)}">
                 <span>${esc(i.title)}</span>
                 <span class="muted">${esc(i.type)}</span>
               </button>`
          )
          .join("")
      : `<p class="muted">Open any reference or recipe to see it here.</p>`;

    document.querySelectorAll("[data-open-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.openType;
        const id = btn.dataset.openId;
        switchTab(type);
        if (type === "reference") selectReference(id);
        if (type === "cookbook") selectRecipe(id);
      });
    });
  }

  // ---- REFERENCE ----
  function renderRefList(filter = "") {
    const q = filter.trim().toLowerCase();
    const listEl = document.getElementById("ref-list");
    const grouped = {};

    DATA.references
      .filter((r) => !q || `${r.title} ${r.category} ${r.tags.join(" ")} ${r.summary}`.toLowerCase().includes(q))
      .forEach((r) => {
        if (!grouped[r.category]) grouped[r.category] = [];
        grouped[r.category].push(r);
      });

    listEl.innerHTML = Object.entries(grouped)
      .map(
        ([cat, items]) => `
        <div class="category-group">
          <div class="category-label">${esc(cat)}</div>
          ${items
            .map(
              (r) => `
              <button class="lesson-item ${r.id === state.activeRefId ? "active" : ""}" data-ref-id="${esc(r.id)}">
                <span class="item-title">${esc(r.title)}</span>
              </button>`
            )
            .join("")}
        </div>`
      )
      .join("") || `<p class="muted" style="padding:12px;">No matching references.</p>`;

    listEl.querySelectorAll("[data-ref-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectReference(btn.dataset.refId));
    });
  }

  function selectReference(id) {
    const ref = DATA.references.find((r) => r.id === id);
    if (!ref) return;
    state.activeRefId = id;
    saveState();
    renderRefList(document.getElementById("ref-filter").value);
    addRecent("reference", ref.id, ref.title);

    const isFav = state.favorites.includes(ref.id);
    const el = document.getElementById("ref-content");
    el.innerHTML = `
      <div class="doc-header-row">
        <div>
          <div class="manual-meta">
            <span class="category-pill">${esc(ref.category)}</span>
            <span class="trust-badge ${esc(ref.source_type)}">${esc(ref.source_type)}</span>
            <span class="muted">Verified: ${esc(ref.verified_date)}</span>
          </div>
          <h2>${esc(ref.title)}</h2>
        </div>
        <button id="btn-toggle-fav-ref" class="btn btn-ghost">${isFav ? "★ Saved" : "☆ Save"}</button>
      </div>
      <p class="manual-overview">${esc(ref.summary)}</p>
      <p class="muted" style="margin-bottom:18px;font-size:12px;">Scope: ${esc(ref.version_scope)} • Source: ${esc(ref.source_title)}</p>
      ${ref.sections
        .map(
          (s) => `
          <div class="manual-section">
            <h3>${esc(s.heading)}</h3>
            ${s.body ? `<p>${esc(s.body)}</p>` : ""}
            ${s.code ? `<pre><code>${esc(s.code)}</code></pre>` : ""}
          </div>`
        )
        .join("")}
    `;
    document.getElementById("btn-toggle-fav-ref").addEventListener("click", () => {
      toggleFavorite(ref.id);
      selectReference(ref.id);
    });
  }

  document.getElementById("ref-filter").addEventListener("input", (e) => renderRefList(e.target.value));

  // ---- COOKBOOK ----
  function renderCookbookList(filter = "") {
    const q = filter.trim().toLowerCase();
    const listEl = document.getElementById("cookbook-list");
    const items = DATA.recipes.filter(
      (r) => !q || `${r.title} ${r.language} ${r.tags.join(" ")}`.toLowerCase().includes(q)
    );

    listEl.innerHTML = items
      .map(
        (r) => `
        <button class="lesson-item ${r.id === state.activeRecipeId ? "active" : ""}" data-rec-id="${esc(r.id)}">
          <span class="item-title">${esc(r.title)}</span>
          <span class="category-pill">${esc(r.language)}</span>
        </button>`
      )
      .join("") || `<p class="muted" style="padding:12px;">No matching recipes.</p>`;

    listEl.querySelectorAll("[data-rec-id]").forEach((btn) => {
      btn.addEventListener("click", () => selectRecipe(btn.dataset.recId));
    });
  }

  function selectRecipe(id) {
    const rec = DATA.recipes.find((r) => r.id === id);
    if (!rec) return;
    state.activeRecipeId = id;
    saveState();
    renderCookbookList(document.getElementById("cookbook-filter").value);
    addRecent("cookbook", rec.id, rec.title);

    const isFav = state.favorites.includes(rec.id);
    const el = document.getElementById("cookbook-content");
    el.innerHTML = `
      <div class="doc-header-row">
        <div>
          <div class="manual-meta">
            <span class="category-pill">${esc(rec.language)}</span>
            <span class="trust-badge ${esc(rec.source_type)}">${esc(rec.source_type)}</span>
            <span class="muted">${esc(rec.runtime)}</span>
          </div>
          <h2>${esc(rec.title)}</h2>
        </div>
        <div style="display:flex;gap:8px;">
          <button id="btn-copy-recipe" class="btn btn-primary">Copy Code</button>
          <button id="btn-toggle-fav-rec" class="btn btn-ghost">${isFav ? "★" : "☆"}</button>
        </div>
      </div>
      <div class="warning-banner">⚠ Runtime note: ${esc(rec.warning)}</div>
      <div class="manual-section">
        <h3>Code</h3>
        <pre><code>${esc(rec.code)}</code></pre>
      </div>
      <div class="manual-section">
        <h3>Sample Input</h3>
        <pre><code>${esc(rec.input)}</code></pre>
      </div>
      <div class="manual-section">
        <h3>Expected Output</h3>
        <pre><code>${esc(rec.expected)}</code></pre>
      </div>
      <div class="manual-section">
        <h3>Explanation</h3>
        <p>${esc(rec.explanation)}</p>
      </div>
    `;
    document.getElementById("btn-copy-recipe").addEventListener("click", () => {
      navigator.clipboard?.writeText(rec.code);
      const btn = document.getElementById("btn-copy-recipe");
      btn.textContent = "Copied!";
      setTimeout(() => (btn.textContent = "Copy Code"), 1200);
    });
    document.getElementById("btn-toggle-fav-rec").addEventListener("click", () => {
      toggleFavorite(rec.id);
      selectRecipe(rec.id);
    });
  }

  document.getElementById("cookbook-filter").addEventListener("input", (e) => renderCookbookList(e.target.value));

  // ---- PAYLOAD LAB ----
  const payloadA = document.getElementById("payload-a");
  const payloadB = document.getElementById("payload-b");
  const payloadOut = document.getElementById("payload-output");
  const payloadBadge = document.getElementById("payload-badge");
  const payloadStatus = document.getElementById("payload-status");

  function setPayloadResult(status, text, isError = false) {
    payloadBadge.textContent = status;
    payloadBadge.className = `output-badge ${isError ? "fail" : "pass"}`;
    payloadStatus.textContent = status;
    payloadOut.innerHTML = `<pre class="payload-output-pre">${esc(text)}</pre>`;
  }

  function sortDeep(val) {
    if (Array.isArray(val)) return val.map(sortDeep);
    if (val && typeof val === "object") {
      return Object.keys(val)
        .sort()
        .reduce((acc, k) => {
          acc[k] = sortDeep(val[k]);
          return acc;
        }, {});
    }
    return val;
  }

  function findNullOrEmpty(obj, path = "$", found = []) {
    if (obj === null) {
      found.push(`${path}: null`);
    } else if (typeof obj === "string" && obj.trim() === "") {
      found.push(`${path}: "" (empty string)`);
    } else if (Array.isArray(obj)) {
      if (obj.length === 0) found.push(`${path}: [] (empty array)`);
      obj.forEach((item, idx) => findNullOrEmpty(item, `${path}[${idx}]`, found));
    } else if (typeof obj === "object") {
      Object.entries(obj).forEach(([k, v]) => findNullOrEmpty(v, `${path}.${k}`, found));
    }
    return found;
  }

  function diffObjects(a, b, path = "$", diffs = []) {
    if (a === b) return diffs;
    if (typeof a !== typeof b || a === null || b === null || typeof a !== "object") {
      diffs.push(`${path}\n  A: ${JSON.stringify(a)}\n  B: ${JSON.stringify(b)}`);
      return diffs;
    }
    const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
    keys.forEach((k) => {
      if (!(k in a)) diffs.push(`${path}.${k} — added in B: ${JSON.stringify(b[k])}`);
      else if (!(k in b)) diffs.push(`${path}.${k} — removed in B: ${JSON.stringify(a[k])}`);
      else diffObjects(a[k], b[k], `${path}.${k}`, diffs);
    });
    return diffs;
  }

  document.getElementById("btn-json-pretty").addEventListener("click", () => {
    try {
      const parsed = JSON.parse(payloadA.value);
      const formatted = JSON.stringify(parsed, null, 2);
      payloadA.value = formatted;
      setPayloadResult("Valid JSON", formatted);
    } catch (e) {
      setPayloadResult("Invalid JSON", e.message, true);
    }
  });

  document.getElementById("btn-json-minify").addEventListener("click", () => {
    try {
      const min = JSON.stringify(JSON.parse(payloadA.value));
      payloadA.value = min;
      setPayloadResult("Minified", min);
    } catch (e) {
      setPayloadResult("Invalid JSON", e.message, true);
    }
  });

  document.getElementById("btn-json-sort").addEventListener("click", () => {
    try {
      const sorted = JSON.stringify(sortDeep(JSON.parse(payloadA.value)), null, 2);
      payloadA.value = sorted;
      setPayloadResult("Keys Sorted", sorted);
    } catch (e) {
      setPayloadResult("Invalid JSON", e.message, true);
    }
  });

  document.getElementById("btn-json-nulls").addEventListener("click", () => {
    try {
      const issues = findNullOrEmpty(JSON.parse(payloadA.value));
      setPayloadResult(
        issues.length ? `${issues.length} Empty/Null` : "Clean",
        issues.length ? issues.join("\n") : "No null, empty string, or empty array fields found."
      );
    } catch (e) {
      setPayloadResult("Invalid JSON", e.message, true);
    }
  });

  document.getElementById("btn-json-diff").addEventListener("click", () => {
    try {
      const a = JSON.parse(payloadA.value);
      const b = JSON.parse(payloadB.value);
      const diffs = diffObjects(a, b);
      setPayloadResult(
        diffs.length ? `${diffs.length} Diffs` : "Identical",
        diffs.length ? diffs.join("\n\n") : "Both JSON documents are structurally identical."
      );
    } catch (e) {
      setPayloadResult("Parse Error", e.message, true);
    }
  });

  document.getElementById("btn-xml-validate").addEventListener("click", () => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(payloadA.value, "application/xml");
    const err = doc.querySelector("parsererror");
    if (err) setPayloadResult("Invalid XML", err.textContent, true);
    else setPayloadResult("Valid XML", "XML is well-formed.");
  });

  document.getElementById("btn-xpath-run").addEventListener("click", () => {
    const expr = document.getElementById("xpath-input").value.trim();
    if (!expr) return setPayloadResult("No XPath", "Enter an XPath expression first.", true);
    const parser = new DOMParser();
    const doc = parser.parseFromString(payloadA.value, "application/xml");
    const err = doc.querySelector("parsererror");
    if (err) return setPayloadResult("Invalid XML", err.textContent, true);
    try {
      const result = doc.evaluate(expr, doc, null, XPathResult.ANY_TYPE, null);
      const matches = [];
      if (result.resultType === XPathResult.STRING_TYPE) matches.push(result.stringValue);
      else if (result.resultType === XPathResult.NUMBER_TYPE) matches.push(String(result.numberValue));
      else if (result.resultType === XPathResult.BOOLEAN_TYPE) matches.push(String(result.booleanValue));
      else {
        let node = result.iterateNext();
        while (node) {
          matches.push(node.textContent ?? String(node));
          node = result.iterateNext();
        }
      }
      setPayloadResult(
        matches.length ? `${matches.length} Match(es)` : "No Match",
        matches.length ? matches.join("\n") : "XPath returned 0 nodes."
      );
    } catch (e) {
      setPayloadResult("XPath Error", e.message, true);
    }
  });

  document.getElementById("btn-payload-clear").addEventListener("click", () => {
    payloadA.value = "";
    payloadB.value = "";
    payloadBadge.textContent = "Ready";
    payloadBadge.className = "output-badge";
    payloadOut.innerHTML = `<p class="muted">Cleared.</p>`;
  });

  document.getElementById("btn-copy-a").addEventListener("click", () => navigator.clipboard?.writeText(payloadA.value));
  document.getElementById("btn-copy-b").addEventListener("click", () => navigator.clipboard?.writeText(payloadB.value));

  // ---- TROUBLESHOOT ----
  function renderTroubleshooting(query = "") {
    const q = query.trim().toLowerCase();
    const items = DATA.troubleshooting.filter(
      (t) =>
        !q ||
        `${t.code} ${t.title} ${t.symptoms} ${t.keywords.join(" ")}`.toLowerCase().includes(q)
    );
    document.getElementById("ts-results").innerHTML = items.length
      ? items
          .map(
            (t) => `
            <div class="quiz-card">
              <div class="manual-meta">
                <span class="category-pill">${esc(t.code)}</span>
                <span class="muted">${esc(t.symptoms)}</span>
              </div>
              <div class="quiz-q">${esc(t.title)}</div>
              <p class="muted" style="margin-bottom:8px;"><strong>Likely causes:</strong> ${esc(t.causes.join(" • "))}</p>
              <p class="muted" style="margin-bottom:8px;"><strong>Diagnostic checks:</strong> ${esc(t.checks.join(" "))}</p>
              <p style="font-size:13px;"><strong>Resolution:</strong> ${esc(t.resolution)}</p>
            </div>`
          )
          .join("")
      : `<p class="muted">No matching diagnostic articles. Try searching 401, 403, 429, 500, or JSON.</p>`;
  }

  document.getElementById("ts-input").addEventListener("input", (e) => renderTroubleshooting(e.target.value));

  // ---- NOTES & CHECKLISTS ----
  function renderNotes() {
    const el = document.getElementById("notes-list");
    el.innerHTML = state.notes.length
      ? state.notes
          .map(
            (n) => `
            <div class="note-item">
              <div class="note-item-head">
                <strong>${esc(n.title)}</strong>
                <button class="btn btn-small btn-ghost" data-del-note="${esc(n.id)}">Delete</button>
              </div>
              <p class="muted" style="white-space:pre-wrap;font-size:12.5px;">${esc(n.body)}</p>
            </div>`
          )
          .join("")
      : `<p class="muted">No notes saved yet.</p>`;

    el.querySelectorAll("[data-del-note]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.notes = state.notes.filter((n) => n.id !== btn.dataset.delNote);
        saveState();
        renderNotes();
      });
    });
  }

  document.getElementById("btn-save-note").addEventListener("click", () => {
    const titleEl = document.getElementById("note-title");
    const bodyEl = document.getElementById("note-body");
    const title = titleEl.value.trim();
    const body = bodyEl.value.trim();
    if (!title && !body) return;
    state.notes.unshift({ id: String(Date.now()), title: title || "Untitled Note", body });
    titleEl.value = "";
    bodyEl.value = "";
    saveState();
    renderNotes();
  });

  document.getElementById("btn-export-notes").addEventListener("click", () => {
    const md = state.notes.map((n) => `## ${n.title}\n\n${n.body}\n`).join("\n---\n\n");
    const blob = new Blob([md || "# Integration Desk Notes\n"], { type: "text/markdown" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "integration-desk-notes.md";
    a.click();
  });

  function renderChecklist() {
    const el = document.getElementById("checklist-items");
    el.innerHTML = state.checklist
      .map(
        (c) => `
        <li class="checklist-li ${c.done ? "done" : ""}" data-chk-id="${esc(c.id)}">
          <input type="checkbox" ${c.done ? "checked" : ""} />
          <span>${esc(c.text)}</span>
        </li>`
      )
      .join("");

    el.querySelectorAll("[data-chk-id]").forEach((li) => {
      li.addEventListener("click", () => {
        const item = state.checklist.find((c) => c.id === li.dataset.chkId);
        if (item) item.done = !item.done;
        saveState();
        renderChecklist();
      });
    });
  }

  document.getElementById("btn-reset-checklist").addEventListener("click", () => {
    state.checklist = DATA.defaultChecklist.map((c) => ({ ...c, done: false }));
    saveState();
    renderChecklist();
  });

  // ---- GLOBAL SEARCH MODAL (⌘K / Ctrl+K) ----
  const modal = document.getElementById("search-modal");
  const globalInput = document.getElementById("global-search-input");
  const globalResults = document.getElementById("global-search-results");

  function openSearch(prefill = "") {
    modal.classList.remove("hidden");
    globalInput.value = prefill;
    globalInput.focus();
    runGlobalSearch(prefill);
  }

  function closeSearch() {
    modal.classList.add("hidden");
  }

  function runGlobalSearch(q) {
    const rawTokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const filters = {};
    const freeTerms = [];
    rawTokens.forEach((tok) => {
      const m = tok.match(/^(tag|product|language|type|source):(.+)$/);
      if (m) filters[m[1]] = m[2];
      else freeTerms.push(tok);
    });

    const pool = [
      ...DATA.references.map((r) => ({
        type: "reference",
        kind: "reference",
        id: r.id,
        title: r.title,
        sub: r.category,
        product: r.product.toLowerCase(),
        language: "",
        source: r.source_type.toLowerCase(),
        tags: r.tags.map((t) => t.toLowerCase()),
        text: `${r.title} ${r.summary} ${r.tags.join(" ")}`.toLowerCase()
      })),
      ...DATA.recipes.map((r) => ({
        type: "cookbook",
        kind: "recipe",
        id: r.id,
        title: r.title,
        sub: r.language,
        product: "",
        language: r.language.toLowerCase(),
        source: r.source_type.toLowerCase(),
        tags: r.tags.map((t) => t.toLowerCase()),
        text: `${r.title} ${r.language} ${r.tags.join(" ")}`.toLowerCase()
      })),
      ...DATA.troubleshooting.map((t) => ({
        type: "troubleshoot",
        kind: "troubleshoot",
        id: t.id,
        title: t.title,
        sub: "error",
        product: "",
        language: "",
        source: "verified",
        tags: t.keywords.map((k) => k.toLowerCase()),
        text: `${t.code} ${t.title} ${t.keywords.join(" ")}`.toLowerCase()
      })),
      ...state.notes.map((n) => ({
        type: "notes",
        kind: "note",
        id: n.id,
        title: n.title,
        sub: "note",
        product: "",
        language: "",
        source: "note",
        tags: [],
        text: `${n.title} ${n.body}`.toLowerCase()
      }))
    ];

    const hits = pool
      .filter((item) => {
        if (filters.tag && !item.tags.some((t) => t.includes(filters.tag))) return false;
        if (filters.product && !item.product.includes(filters.product)) return false;
        if (filters.language && !item.language.includes(filters.language)) return false;
        if (filters.type && item.kind !== filters.type && item.type !== filters.type) return false;
        if (filters.source && !item.source.includes(filters.source)) return false;
        return freeTerms.every((term) => item.text.includes(term));
      })
      .slice(0, 14);
    globalResults.innerHTML = hits.length
      ? hits
          .map(
            (h) => `
            <button class="search-result-btn" data-hit-type="${h.type}" data-hit-id="${esc(h.id)}">
              <span>${esc(h.title)}</span>
              <span class="category-pill">${esc(h.sub)}</span>
            </button>`
          )
          .join("")
      : `<p class="muted" style="padding:12px;">No results found for "${esc(q)}".</p>`;

    globalResults.querySelectorAll("[data-hit-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const type = btn.dataset.hitType;
        const id = btn.dataset.hitId;
        closeSearch();
        switchTab(type);
        if (type === "reference") selectReference(id);
        if (type === "cookbook") selectRecipe(id);
      });
    });
  }

  document.getElementById("btn-open-search").addEventListener("click", () => openSearch());
  document.getElementById("btn-close-search").addEventListener("click", closeSearch);
  document.getElementById("search-backdrop").addEventListener("click", closeSearch);
  globalInput.addEventListener("input", (e) => runGlobalSearch(e.target.value));
  document.getElementById("home-search-input").addEventListener("focus", (e) => {
    const val = e.target.value;
    e.target.blur();
    openSearch(val);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch();
    } else if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closeSearch();
    }
  });

  // ---- OPENAPI 3.x EXPLORER ----
  let loadedEndpoints = [];

  function renderOpenApiEndpoints(filter = "") {
    const q = filter.trim().toLowerCase();
    const listEl = document.getElementById("openapi-list");
    const items = loadedEndpoints.filter(
      (ep) => !q || `${ep.method} ${ep.path} ${ep.summary} ${ep.tags.join(" ")}`.toLowerCase().includes(q)
    );
    listEl.innerHTML = items.length
      ? items
          .map(
            (ep) => `
            <div class="quiz-card">
              <div class="manual-meta">
                <span class="category-pill">${esc(ep.method.toUpperCase())}</span>
                <code style="color:var(--accent);font-family:var(--font-mono);font-size:13px;">${esc(ep.path)}</code>
                ${ep.tags.map((t) => `<span class="muted" style="font-size:11px;">#${esc(t)}</span>`).join(" ")}
              </div>
              <div class="quiz-q" style="margin-bottom:4px;">${esc(ep.summary || "No summary")}</div>
              <p class="muted" style="font-size:12px;">Responses: ${esc(ep.responses.join(", ") || "none")}</p>
            </div>`
          )
          .join("")
      : `<p class="muted">No endpoints loaded or matching filter.</p>`;
  }

  function parseOpenApiSpec(jsonText) {
    const summaryEl = document.getElementById("openapi-summary");
    try {
      const spec = JSON.parse(jsonText);
      const paths = spec.paths || {};
      loadedEndpoints = [];
      Object.entries(paths).forEach(([path, methods]) => {
        Object.entries(methods || {}).forEach(([method, op]) => {
          if (!["get", "post", "put", "patch", "delete", "head", "options"].includes(method.toLowerCase())) return;
          loadedEndpoints.push({
            method,
            path,
            summary: op.summary || op.operationId || "",
            tags: Array.isArray(op.tags) ? op.tags : [],
            responses: op.responses ? Object.keys(op.responses) : []
          });
        });
      });
      summaryEl.textContent = `${spec.info?.title || "OpenAPI Spec"} (v${spec.info?.version || "?"}) — ${loadedEndpoints.length} endpoint(s) parsed locally.`;
      renderOpenApiEndpoints(document.getElementById("openapi-filter").value);
    } catch (e) {
      summaryEl.textContent = `Parse error: ${e.message}`;
      loadedEndpoints = [];
      renderOpenApiEndpoints();
    }
  }

  document.getElementById("btn-openapi-parse").addEventListener("click", () => {
    parseOpenApiSpec(document.getElementById("openapi-paste").value);
  });

  document.getElementById("openapi-file").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      document.getElementById("openapi-paste").value = String(reader.result || "");
      parseOpenApiSpec(String(reader.result || ""));
    };
    reader.readAsText(file);
  });

  document.getElementById("openapi-filter").addEventListener("input", (e) => {
    renderOpenApiEndpoints(e.target.value);
  });

  // ---- SETTINGS ----
  document.getElementById("btn-clear-all-data").addEventListener("click", () => {
    localStorage.removeItem(STORE_KEY);
    state = structuredClone(defaultState);
    renderHomeLists();
    renderNotes();
    renderChecklist();
  });

  // ---- INTERVIEW DRILL ----
  let activeIqCat = "All";

  function renderInterviewDrill() {
    const mastered = new Set(state.masteredIq || []);
    const all = DATA.interviewQuestions || [];
    document.getElementById("iq-score").textContent = `Mastered: ${mastered.size} / ${all.length}`;

    const filtered = activeIqCat === "All" ? all : all.filter((q) => q.cat === activeIqCat);
    const listEl = document.getElementById("iq-list");
    listEl.innerHTML = filtered
      .map((item) => {
        const isDone = mastered.has(item.id);
        return `
          <div class="quiz-card">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
              <span class="category-pill">${esc(item.cat)}</span>
              <button class="btn btn-small ${isDone ? "btn-primary" : "btn-ghost"}" data-iq-done="${esc(item.id)}">
                ${isDone ? "✓ Mastered" : "Mark Mastered"}
              </button>
            </div>
            <div class="quiz-q">${esc(item.q)}</div>
            <details style="margin-top:6px;">
              <summary class="muted" style="cursor:pointer;font-size:12.5px;">Show model answer</summary>
              <p style="margin-top:8px;font-size:13px;color:#d6e2ff;line-height:1.55;">${esc(item.a)}</p>
            </details>
          </div>`;
      })
      .join("");

    listEl.querySelectorAll("[data-iq-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.iqDone;
        state.masteredIq = state.masteredIq || [];
        if (state.masteredIq.includes(id)) state.masteredIq = state.masteredIq.filter((x) => x !== id);
        else state.masteredIq.push(id);
        saveState();
        renderInterviewDrill();
      });
    });
  }

  document.querySelectorAll("[data-iq-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeIqCat = btn.dataset.iqCat;
      document.querySelectorAll("[data-iq-cat]").forEach((b) => {
        b.classList.toggle("btn-primary", b === btn);
        b.classList.toggle("btn-ghost", b !== btn);
      });
      renderInterviewDrill();
    });
  });

  // ---- INIT ----
  renderHomeLists();
  renderRefList();
  selectReference(state.activeRefId);
  renderCookbookList();
  selectRecipe(state.activeRecipeId);
  renderTroubleshooting();
  renderNotes();
  renderChecklist();
  renderInterviewDrill();
})();
