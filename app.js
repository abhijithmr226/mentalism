(function () {
  const STORAGE_COMPLETED = "mentalism_completed_lessons_v1";
  const STORAGE_NOTES = "mentalism_lesson_notes_v1";
  const STORAGE_WEEKS = "mentalism_study_weeks_v1";
  const STORAGE_CHECKS = "mentalism_mastery_checks_v1";
  const STORAGE_TASKS = "mentalism_completed_tasks_v1";
  const STORAGE_GIGS = "mentalism_live_gigs_v1";
  const STORAGE_SETLIST = "mentalism_setlist_v1";

  let completed = new Set(JSON.parse(localStorage.getItem(STORAGE_COMPLETED) || "[]"));
  let notes = JSON.parse(localStorage.getItem(STORAGE_NOTES) || "{}");
  let completedWeeks = new Set(JSON.parse(localStorage.getItem(STORAGE_WEEKS) || "[]"));
  let masteryChecks = JSON.parse(localStorage.getItem(STORAGE_CHECKS) || "{}");
  let completedTasks = JSON.parse(localStorage.getItem(STORAGE_TASKS) || "{}");
  let liveGigs = JSON.parse(localStorage.getItem(STORAGE_GIGS) || "[]");
  let setlist = JSON.parse(localStorage.getItem(STORAGE_SETLIST) || '{"opener":"r-01","middle":"r-02","closer":"r-04"}');
  let roomFilter = "All";
  let currentView = "dashboard"; // 'dashboard' | 'lesson' | 'library' | 'quiz' | 'trainers' | 'glossary'
  let currentLessonId = null;
  let searchQuery = "";
  let bookFilter = "All";
  let activeTrainer = "memory"; // 'memory' | 'equivoque' | 'cold' | 'stebbins' | 'flashcards'
  let activeLessonTab = "learn"; // 'learn' | 'practice' | 'skills'
  let dashTab = "home"; // 'home' | 'rooms' | 'plan'

  function showToast(msg) {
    const existing = document.querySelector(".toast");
    if (existing) existing.remove();
    const div = document.createElement("div");
    div.className = "toast";
    div.textContent = msg;
    document.body.appendChild(div);
    setTimeout(() => div.remove(), 3000);
  }

  const allLessons = COURSE_DATA.sections.flatMap((s) =>
    s.lessons.map((l) => ({ ...l, sectionTitle: s.title, sectionId: s.id }))
  );

  const el = (id) => document.getElementById(id);

  function saveCompleted() {
    localStorage.setItem(STORAGE_COMPLETED, JSON.stringify([...completed]));
    updateProgressUI();
  }

  function saveNote(lessonId, text) {
    notes[lessonId] = text;
    localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes));
  }

  function getRank(pct) {
    if (pct >= 90) return "Grandmaster";
    if (pct >= 60) return "Mentalist";
    if (pct >= 40) return "Reader";
    if (pct >= 20) return "Observer";
    return "Novice";
  }

  function updateProgressUI() {
    const total = allLessons.length;
    const done = allLessons.filter((l) => completed.has(l.id)).length;
    const pct = total ? Math.round((done / total) * 100) : 0;
    el("progressPercent").textContent = `${pct}%`;
    el("progressFill").style.width = `${pct}%`;
    el("progressCount").textContent = `${done} of ${total} lessons completed`;
    if (el("rankBadge")) el("rankBadge").textContent = getRank(pct);
  }

  function badgeClass(level) {
    if (level === "Beginner") return "badge-beginner";
    if (level === "Intermediate") return "badge-intermediate";
    return "badge-advanced";
  }

  function renderSidebar() {
    const nav = el("navTree");
    const q = searchQuery.trim().toLowerCase();
    let html = "";

    COURSE_DATA.sections.forEach((section) => {
      const filtered = section.lessons.filter(
        (l) =>
          !q ||
          l.title.toLowerCase().includes(q) ||
          l.summary.toLowerCase().includes(q) ||
          l.source.toLowerCase().includes(q)
      );
      if (!filtered.length) return;

      html += `<div class="nav-section"><div class="nav-section-title">${section.title}</div>`;
      filtered.forEach((lesson) => {
        const isActive = currentView === "lesson" && currentLessonId === lesson.id;
        const isDone = completed.has(lesson.id);
        html += `<button class="nav-item ${isActive ? "active" : ""}" data-lesson="${lesson.id}">
          <span>${lesson.title}</span>
          ${isDone ? '<span class="nav-check">✓</span>' : ""}
        </button>`;
      });
      html += `</div>`;
    });

    nav.innerHTML = html || `<p style="padding:12px;color:var(--text-muted);font-size:13px;">No matching lessons found.</p>`;

    nav.querySelectorAll("[data-lesson]").forEach((btn) => {
      btn.addEventListener("click", () => {
        openLesson(btn.getAttribute("data-lesson"));
        el("sidebar").classList.remove("open");
      });
    });
  }

  function openDashboard() {
    currentView = "dashboard";
    currentLessonId = null;
    el("breadcrumb").textContent = "Dashboard";
    renderSidebar();

    const total = allLessons.length;
    const done = allLessons.filter((l) => completed.has(l.id)).length;
    const nextLesson = allLessons.find((l) => !completed.has(l.id)) || allLessons[0];
    const unlockedPerformances = [];
    const unlockedSkills = new Set();
    allLessons.forEach((l) => {
      if (completed.has(l.id) && COURSE_DATA.benefits && COURSE_DATA.benefits[l.id]) {
        COURSE_DATA.benefits[l.id].performable.forEach((p) => unlockedPerformances.push(p));
        COURSE_DATA.benefits[l.id].skills.forEach((s) => unlockedSkills.add(s));
      }
    });

    el("contentContainer").innerHTML = `
      <div class="hero-banner">
        <h2>Mentalism Mastery Academy</h2>
        <p>Learn real mind reading, body language, cold reading, and psychological influence—by <strong>experiencing and practicing</strong>, not reading dry textbooks.</p>
        <div class="trainer-tabs" style="margin-top:18px;margin-bottom:0;">
          <button class="btn ${dashTab === "home" ? "btn-primary" : "btn-ghost"}" data-dtab="home">✨ Live Mind-Reader & Start</button>
          <button class="btn ${dashTab === "rooms" ? "btn-primary" : "btn-ghost"}" data-dtab="rooms">📚 All ${total} Rooms</button>
          <button class="btn ${dashTab === "plan" ? "btn-primary" : "btn-ghost"}" data-dtab="plan">📅 12-Week Plan & Backup</button>
        </div>
      </div>

      <div style="display:${dashTab === "home" ? "block" : "none"};">
        <div class="grid-3">
          <div class="stat-card">
            <h3>Rooms Completed</h3>
            <div class="stat-value">${done} / ${total}</div>
          </div>
          <div class="stat-card">
            <h3>Total XP</h3>
            <div class="stat-value">${done * 100} XP</div>
          </div>
          <div class="stat-card">
            <h3>Rank</h3>
            <div class="stat-value">${getRank(total ? Math.round((done / total) * 100) : 0)}</div>
          </div>
        </div>

        <h3 style="margin-bottom:12px;color:var(--gold);font-size:16px;">Learning Paths (Choose Your Track)</h3>
        <div class="stage-grid">
          ${COURSE_DATA.sections
            .map((sec) => {
              const secDone = sec.lessons.filter((l) => completed.has(l.id)).length;
              const secPct = Math.round((secDone / sec.lessons.length) * 100);
              const firstOpen = sec.lessons.find((l) => !completed.has(l.id)) || sec.lessons[0];
              return `
                <div class="stage-card" data-jump="${firstOpen.id}">
                  <div>
                    <div class="stage-meta">${secDone} / ${sec.lessons.length} Rooms Done • ${secPct}%</div>
                    <h4 style="margin-top:6px;">${sec.title}</h4>
                  </div>
                  <div class="progress-bar"><div class="progress-fill" style="width:${secPct}%"></div></div>
                </div>`;
            })
            .join("")}
        </div>

        <div class="lesson-section" style="border-color:rgba(46,204,113,0.4);">
          <div style="font-size:11.5px;text-transform:uppercase;color:var(--success);font-weight:700;letter-spacing:0.6px;">▶ Next Recommended Room</div>
          <h3 style="margin:6px 0;">${nextLesson.title}</h3>
          <p style="font-size:14px;color:var(--text-secondary);margin-bottom:14px;">${nextLesson.summary}</p>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-primary" id="continueBtn">${done === 0 ? "Join Room 1 →" : "Continue Room →"}</button>
            <button class="btn btn-ghost" id="dashLibraryBtn">Books (${COURSE_DATA.books.length})</button>
          </div>
        </div>
      </div>

      <div style="display:${dashTab === "rooms" ? "block" : "none"};">
        <div class="filter-row" style="margin-bottom:16px;">
          ${["All", "Beginner", "Intermediate", "Advanced"]
            .map((lvl) => `<button class="btn ${roomFilter === lvl ? "btn-primary" : "btn-ghost"}" data-rfilter="${lvl}">${lvl}</button>`)
            .join("")}
        </div>
        <div class="room-grid">
          ${allLessons
            .filter((l) => roomFilter === "All" || l.level === roomFilter)
            .map((l) => {
              const totalTasks = l.blocks.length + 2;
              const doneTasks = (completedTasks[l.id] || []).length;
              const pct = completed.has(l.id) ? 100 : Math.round((doneTasks / totalTasks) * 100);
              const isRoomDone = completed.has(l.id);
              return `
                <div class="room-card ${isRoomDone ? "room-done" : ""}" data-jump="${l.id}">
                  <div>
                    <div class="room-card-top">
                      <span class="room-part-tag">${l.sectionTitle.split(":")[0]}</span>
                      <span class="badge ${badgeClass(l.level)}">${l.level}</span>
                    </div>
                    <h4 style="margin-top:8px;">${l.title}</h4>
                    <p style="margin-top:6px;">${l.summary}</p>
                  </div>
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:12px;color:var(--text-secondary);margin-bottom:6px;">
                      <span>${isRoomDone ? "✓ Room Completed" : `${doneTasks} / ${totalTasks} Tasks`}</span>
                      <span>${pct}%</span>
                    </div>
                    <div class="progress-bar"><div class="progress-fill" style="width:${pct}%"></div></div>
                  </div>
                </div>`;
            })
            .join("")}
        </div>
      </div>

      <div style="display:${dashTab === "plan" ? "block" : "none"};">
        <div class="lesson-section">
          <h3>Unlocked Performance Skills (${unlockedPerformances.length} Abilities • ${unlockedSkills.size} Core Skills)</h3>
          ${unlockedPerformances.length
          ? `<ul>${unlockedPerformances.slice(-8).map((p) => `<li>${p}</li>`).join("")}</ul>
             <div style="margin-top:10px;display:flex;flex-wrap:wrap;gap:6px;">
               ${[...unlockedSkills].map((s) => `<span class="badge badge-advanced">${s}</span>`).join("")}
             </div>`
          : `<p style="font-size:13.5px;color:var(--text-secondary);">Complete your first lesson to unlock real-world performance abilities here.</p>`
          }
        </div>

        <div class="lesson-section">
          <h3>12-Week Beginner-to-Advanced Study Plan</h3>
          <div style="display:flex;flex-direction:column;gap:8px;">
            ${COURSE_DATA.studyPlan
            .map((w) => {
              const checked = completedWeeks.has(w.week) ? "checked" : "";
              return `<label style="display:flex;gap:10px;align-items:flex-start;padding:10px;background:var(--bg-primary);border:1px solid var(--border);border-radius:8px;cursor:pointer;">
                  <input type="checkbox" data-week="${w.week}" ${checked} style="margin-top:4px;accent-color:var(--accent);" />
                  <span><strong>Week ${w.week}: ${w.title}</strong><br><span style="font-size:13px;color:var(--text-secondary);">${w.goal}</span></span>
                </label>`;
            })
            .join("")}
          </div>
        </div>

        <div class="lesson-section">
          <h3>Backup & Restore Your Study Progress</h3>
          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button class="btn btn-primary" id="exportBackupBtn">Export Progress (.json)</button>
            <label class="btn btn-ghost" style="cursor:pointer;">
              Import Backup (.json)
              <input type="file" id="importBackupInput" accept=".json" style="display:none;" />
            </label>
          </div>
        </div>
      </div>
    `;

    el("contentContainer").querySelectorAll("[data-dtab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        dashTab = btn.getAttribute("data-dtab");
        openDashboard();
      });
    });

    el("exportBackupBtn").addEventListener("click", () => {
      const payload = {
        completed: [...completed],
        notes,
        completedWeeks: [...completedWeeks],
        masteryChecks,
        completedTasks,
        liveGigs,
        setlist,
        exportedAt: new Date().toISOString()
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "mentalism-study-backup.json";
      a.click();
    });

    el("importBackupInput").addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const data = JSON.parse(reader.result);
          if (Array.isArray(data.completed)) completed = new Set(data.completed);
          if (data.notes) notes = data.notes;
          if (Array.isArray(data.completedWeeks)) completedWeeks = new Set(data.completedWeeks);
          if (data.masteryChecks) masteryChecks = data.masteryChecks;
          if (data.completedTasks) completedTasks = data.completedTasks;
          if (Array.isArray(data.liveGigs)) liveGigs = data.liveGigs;
          if (data.setlist) setlist = data.setlist;
          localStorage.setItem(STORAGE_COMPLETED, JSON.stringify([...completed]));
          localStorage.setItem(STORAGE_NOTES, JSON.stringify(notes));
          localStorage.setItem(STORAGE_WEEKS, JSON.stringify([...completedWeeks]));
          localStorage.setItem(STORAGE_CHECKS, JSON.stringify(masteryChecks));
          localStorage.setItem(STORAGE_TASKS, JSON.stringify(completedTasks));
          localStorage.setItem(STORAGE_GIGS, JSON.stringify(liveGigs));
          localStorage.setItem(STORAGE_SETLIST, JSON.stringify(setlist));
          updateProgressUI();
          openDashboard();
        } catch {
          alert("Invalid backup JSON file.");
        }
      };
      reader.readAsText(file);
    });

    el("contentContainer")
      .querySelectorAll("[data-week]")
      .forEach((cb) => {
        cb.addEventListener("change", () => {
          const wk = Number(cb.getAttribute("data-week"));
          if (cb.checked) completedWeeks.add(wk);
          else completedWeeks.delete(wk);
          localStorage.setItem(STORAGE_WEEKS, JSON.stringify([...completedWeeks]));
        });
      });

    el("continueBtn").addEventListener("click", () => openLesson(nextLesson.id));
    el("dashLibraryBtn").addEventListener("click", openLibrary);
    el("contentContainer").querySelectorAll("[data-rfilter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        roomFilter = btn.getAttribute("data-rfilter");
        openDashboard();
      });
    });
    el("contentContainer").querySelectorAll("[data-jump]").forEach((card) => {
      card.addEventListener("click", () => openLesson(card.getAttribute("data-jump")));
    });
  }

  function openLesson(lessonId) {
    const idx = allLessons.findIndex((l) => l.id === lessonId);
    if (idx === -1) return;
    const lesson = allLessons[idx];
    const prev = idx > 0 ? allLessons[idx - 1] : null;
    const next = idx < allLessons.length - 1 ? allLessons[idx + 1] : null;
    const isDone = completed.has(lesson.id);

    currentView = "lesson";
    currentLessonId = lesson.id;
    el("breadcrumb").textContent = `${lesson.sectionTitle} / ${lesson.title}`;
    renderSidebar();

    const blocksHtml = lesson.blocks
      .map(
        (b) => `
      <div class="lesson-section">
        <h3>${b.heading}</h3>
        ${b.html}
      </div>`
      )
      .join("");

    const lessonTasks = [
      ...lesson.blocks.map((b, i) => ({ idx: i, title: b.heading, body: b.html })),
      {
        idx: lesson.blocks.length,
        title: "Practical Exercise & Script Notes",
        body: `<p><strong>Mission:</strong> ${lesson.exercise}</p>
          <p style="font-size:13px;color:var(--text-secondary);margin-top:12px;">Your personal script & practice notes (auto-saved):</p>
          <textarea class="notes-area" id="lessonNotes" placeholder="Write your script ideas, practice observations, or questions here...">${notes[lesson.id] || ""}</textarea>`
      },
      {
        idx: lesson.blocks.length + 1,
        title: "Skills Unlocked & Readiness Self-Check",
        body: (() => {
          const b = COURSE_DATA.benefits && COURSE_DATA.benefits[lesson.id];
          if (!b) return "<p>Review what you practiced and mark this room complete.</p>";
          const savedChecks = masteryChecks[lesson.id] || [];
          return `
            <p><strong>What You Can Now Perform:</strong></p>
            <ul>${b.performable.map((p) => `<li>${p}</li>`).join("")}</ul>
            <p style="margin-top:12px;"><strong>Core Skills Developed:</strong></p>
            <div style="margin:6px 0 12px;display:flex;flex-wrap:wrap;gap:6px;">
              ${b.skills.map((s) => `<span class="badge badge-intermediate">${s}</span>`).join("")}
            </div>
            <p><strong>Readiness Self-Check:</strong></p>
            <div style="display:flex;flex-direction:column;gap:8px;margin-top:8px;">
              ${b.checks
                .map((c, ci) => {
                  const isChecked = savedChecks.includes(ci) ? "checked" : "";
                  return `<label style="display:flex;gap:8px;align-items:center;font-size:13.5px;cursor:pointer;">
                    <input type="checkbox" data-mcheck="${ci}" ${isChecked} style="accent-color:var(--success);" />
                    <span>${c}</span>
                  </label>`;
                })
                .join("")}
            </div>`;
        })()
      }
    ];

    const doneTaskSet = new Set(completedTasks[lesson.id] || []);
    const roomPct = Math.round((doneTaskSet.size / lessonTasks.length) * 100);
    const firstIncomplete = lessonTasks.find((t) => !doneTaskSet.has(t.idx));
    const defaultOpenIdx = firstIncomplete ? firstIncomplete.idx : 0;

    el("contentContainer").innerHTML = `
      <div class="lesson-hero">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
          <div>
            <span class="badge ${badgeClass(lesson.level)}">${lesson.level}</span>
            <span class="lesson-meta">Sources: ${lesson.source}</span>
          </div>
          <span class="badge ${isDone ? "badge-beginner" : "badge-intermediate"}">${doneTaskSet.size} / ${lessonTasks.length} Tasks Done</span>
        </div>
        <h2>${lesson.title}</h2>
        <div class="callout" style="margin:10px 0 14px;"><strong>In Simple Words:</strong> ${lesson.summary}</div>
        <div class="progress-bar"><div class="progress-fill" style="width:${isDone ? 100 : roomPct}%"></div></div>
      </div>

      ${typeof LESSON_VISUALS !== "undefined" && LESSON_VISUALS[lesson.id] ? `
        <div style="position:relative;">
          ${LESSON_VISUALS[lesson.id]}
          <div style="display:flex;justify-content:flex-end;margin:-10px 0 16px;">
            <button class="btn btn-ghost" id="playVisualAnimBtn" style="font-size:12px;">▶ Animate Steps</button>
          </div>
        </div>` : ""}

      <div id="taskList">
        ${lessonTasks
          .map((t) => {
            const tDone = doneTaskSet.has(t.idx);
            const isOpen = t.idx === defaultOpenIdx ? "open" : "";
            return `
            <div class="task-accordion ${tDone ? "task-done" : ""} ${isOpen}" data-tbox="${t.idx}">
              <button class="task-header" data-ttoggle="${t.idx}">
                <span><span class="task-badge">${tDone ? "✓ Task " + (t.idx + 1) : "Task " + (t.idx + 1)}</span>${t.title}</span>
                <span style="font-size:12px;color:var(--text-secondary);">${tDone ? "Completed" : "Open ▾"}</span>
              </button>
              <div class="task-body">
                ${t.body}
                <div class="task-footer" style="flex-direction:column;align-items:stretch;gap:8px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">
                    <span style="font-size:12.5px;color:var(--text-secondary);"><strong>Answer the question below to complete:</strong> Did you understand & practice <em>${t.title}</em>?</span>
                    <button class="btn ${tDone ? "btn-success" : "btn-primary"}" data-tcomplete="${t.idx}">
                      ${tDone ? "✓ Completed (Undo)" : "Submit & Complete Task (+25 XP) →"}
                    </button>
                  </div>
                </div>
              </div>
            </div>`;
          })
          .join("")}
      </div>

      <div class="lesson-footer">
        <div style="display:flex;gap:10px;">
          ${prev ? `<button class="btn btn-ghost" id="prevBtn">← Previous Room</button>` : ""}
          ${next ? `<button class="btn btn-ghost" id="nextBtn">Next Room →</button>` : ""}
        </div>
        <button class="btn ${isDone ? "btn-success" : "btn-primary"}" id="toggleDoneBtn">
          ${isDone ? "✓ Room Completed (Undo)" : "Complete Entire Room (+100 XP)"}
        </button>
      </div>
    `;

    if (el("playVisualAnimBtn")) {
      el("playVisualAnimBtn").addEventListener("click", () => {
        const cards = el("contentContainer").querySelectorAll(".visual-stage .v-card");
        if (cards.length) {
          let ci = 0;
          cards.forEach((c) => c.classList.remove("v-active-step"));
          const stepInt = setInterval(() => {
            cards.forEach((c) => c.classList.remove("v-active-step"));
            if (ci < cards.length) {
              cards[ci].classList.add("v-active-step");
              ci++;
            } else {
              clearInterval(stepInt);
            }
          }, 950);
        } else {
          const stage = el("contentContainer").querySelector(".visual-stage");
          if (stage) {
            const clone = stage.cloneNode(true);
            stage.parentNode.replaceChild(clone, stage);
          }
        }
      });
    }

    el("contentContainer").querySelectorAll("[data-ttoggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idxVal = btn.getAttribute("data-ttoggle");
        const box = el("contentContainer").querySelector(`[data-tbox="${idxVal}"]`);
        box.classList.toggle("open");
      });
    });

    el("contentContainer").querySelectorAll("[data-tcomplete]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const tIdx = Number(btn.getAttribute("data-tcomplete"));
        const set = new Set(completedTasks[lesson.id] || []);
        if (set.has(tIdx)) {
          set.delete(tIdx);
        } else {
          set.add(tIdx);
          showToast(`Task ${tIdx + 1} Completed! +25 XP`);
          if (set.size === lessonTasks.length && !completed.has(lesson.id)) {
            completed.add(lesson.id);
            saveCompleted();
            showToast(`Room Mastered! +100 XP`);
          }
        }
        completedTasks[lesson.id] = [...set];
        localStorage.setItem(STORAGE_TASKS, JSON.stringify(completedTasks));
        openLesson(lesson.id);
      });
    });

    if (el("lessonNotes")) {
      el("lessonNotes").addEventListener("input", (e) => saveNote(lesson.id, e.target.value));
    }
    el("contentContainer")
      .querySelectorAll("[data-mcheck]")
      .forEach((cb) => {
        cb.addEventListener("change", () => {
          const ci = Number(cb.getAttribute("data-mcheck"));
          const arr = new Set(masteryChecks[lesson.id] || []);
          if (cb.checked) arr.add(ci);
          else arr.delete(ci);
          masteryChecks[lesson.id] = [...arr];
          localStorage.setItem(STORAGE_CHECKS, JSON.stringify(masteryChecks));
        });
      });
    el("toggleDoneBtn").addEventListener("click", () => {
      if (completed.has(lesson.id)) {
        completed.delete(lesson.id);
      } else {
        completed.add(lesson.id);
        showToast(`Room Mastered! +100 XP`);
      }
      saveCompleted();
      openLesson(lesson.id);
    });
    if (prev) el("prevBtn").addEventListener("click", () => openLesson(prev.id));
    if (next) el("nextBtn").addEventListener("click", () => openLesson(next.id));
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openLibrary() {
    currentView = "library";
    currentLessonId = null;
    el("breadcrumb").textContent = "Complete Book & Reference Library";
    renderSidebar();

    const levels = ["All", "Beginner", "Intermediate", "Advanced"];
    const filtered = COURSE_DATA.books.filter((b) => bookFilter === "All" || b.level === bookFilter);

    el("contentContainer").innerHTML = `
      <div class="lesson-header">
        <h2>Complete Mentalism Book Library</h2>
        <p class="lesson-meta">Every foundational and modern classic referenced in this course, organized by skill level.</p>
      </div>

      <div class="filter-row">
        ${levels
        .map(
          (lvl) =>
            `<button class="btn ${bookFilter === lvl ? "btn-primary" : "btn-ghost"}" data-filter="${lvl}">${lvl}</button>`
        )
        .join("")}
      </div>

      <div class="book-grid">
        ${filtered
        .map(
          (b) => `
          <div class="book-card">
            <div><span class="badge ${badgeClass(b.level)}">${b.level}</span></div>
            <h4>${b.title}</h4>
            <div class="book-author">${b.author}</div>
            <p style="font-size:13.5px;color:var(--text-secondary);">${b.focus}</p>
          </div>`
        )
        .join("")}
      </div>
    `;

    el("contentContainer")
      .querySelectorAll("[data-filter]")
      .forEach((btn) =>
        btn.addEventListener("click", () => {
          bookFilter = btn.getAttribute("data-filter");
          openLibrary();
        })
      );
  }

  function openQuiz() {
    currentView = "quiz";
    currentLessonId = null;
    el("breadcrumb").textContent = "Practice Quiz";
    renderSidebar();

    let qIdx = 0;
    let score = 0;

    function renderQuestion() {
      if (qIdx >= COURSE_DATA.quiz.length) {
        el("contentContainer").innerHTML = `
          <div class="hero-banner">
            <h2>Quiz Complete!</h2>
            <p>You scored <strong>${score} out of ${COURSE_DATA.quiz.length}</strong>.</p>
            <div style="margin-top:16px;display:flex;gap:10px;">
              <button class="btn btn-primary" id="retryQuiz">Retake Quiz</button>
              <button class="btn btn-ghost" id="backDash">Back to Dashboard</button>
            </div>
          </div>`;
        el("retryQuiz").addEventListener("click", openQuiz);
        el("backDash").addEventListener("click", openDashboard);
        return;
      }

      const item = COURSE_DATA.quiz[qIdx];
      el("contentContainer").innerHTML = `
        <div class="lesson-header">
          <span class="lesson-meta">Question ${qIdx + 1} of ${COURSE_DATA.quiz.length}</span>
          <h2>${item.q}</h2>
        </div>
        <div class="lesson-section" id="quizOptions">
          ${item.options
          .map((opt, i) => `<button class="quiz-option" data-opt="${i}">${opt}</button>`)
          .join("")}
          <div id="quizFeedback" style="margin-top:14px;"></div>
        </div>
      `;

      const opts = el("quizOptions").querySelectorAll("[data-opt]");
      opts.forEach((btn) => {
        btn.addEventListener("click", () => {
          const chosen = Number(btn.getAttribute("data-opt"));
          opts.forEach((b) => (b.disabled = true));
          if (chosen === item.answer) {
            btn.classList.add("correct");
            score++;
          } else {
            btn.classList.add("wrong");
            opts[item.answer].classList.add("correct");
          }
          el("quizFeedback").innerHTML = `
            <div class="callout">${item.explain}</div>
            <button class="btn btn-primary" id="nextQBtn" style="margin-top:10px;">Next Question →</button>
          `;
          el("nextQBtn").addEventListener("click", () => {
            qIdx++;
            renderQuestion();
          });
        });
      });
    }

    renderQuestion();
  }

  function openTrainers() {
    currentView = "trainers";
    currentLessonId = null;
    el("breadcrumb").textContent = "Interactive Practice Lab";
    renderSidebar();

    el("contentContainer").innerHTML = `
      <div class="lesson-header">
        <h2>Interactive Practice Lab</h2>
        <p class="lesson-meta">Train your memory, equivoque decision-making, and cold reading fluency interactively.</p>
      </div>
      <div class="trainer-tabs">
        <button class="btn ${activeTrainer === "memory" ? "btn-primary" : "btn-ghost"}" data-tr="memory">Major System Memory</button>
        <button class="btn ${activeTrainer === "equivoque" ? "btn-primary" : "btn-ghost"}" data-tr="equivoque">Equivoque Simulator</button>
        <button class="btn ${activeTrainer === "cold" ? "btn-primary" : "btn-ghost"}" data-tr="cold">Cold Reading</button>
        <button class="btn ${activeTrainer === "stebbins" ? "btn-primary" : "btn-ghost"}" data-tr="stebbins">Si Stebbins Cards</button>
        <button class="btn ${activeTrainer === "flashcards" ? "btn-primary" : "btn-ghost"}" data-tr="flashcards">Glossary Flashcards</button>
        <button class="btn ${activeTrainer === "recovery" ? "btn-primary" : "btn-ghost"}" data-tr="recovery">Recovery Simulator</button>
        <button class="btn ${activeTrainer === "teleprompter" ? "btn-primary" : "btn-ghost"}" data-tr="teleprompter">Pacing Teleprompter</button>
      </div>
      <div id="trainerBody"></div>
    `;

    el("contentContainer").querySelectorAll("[data-tr]").forEach((b) => {
      b.addEventListener("click", () => {
        activeTrainer = b.getAttribute("data-tr");
        openTrainers();
      });
    });

    if (activeTrainer === "memory") renderMemoryTrainer();
    else if (activeTrainer === "equivoque") renderEquivoqueTrainer();
    else if (activeTrainer === "cold") renderColdReadingTrainer();
    else if (activeTrainer === "stebbins") renderStebbinsTrainer();
    else if (activeTrainer === "flashcards") renderFlashcardsTrainer();
    else if (activeTrainer === "recovery") renderRecoveryTrainer();
    else renderTeleprompterTrainer();
  }

  function renderMemoryTrainer() {
    const map = {
      0: ["S / Z", "Zoo / Saw"], 1: ["T / D", "Tie / Toe"], 2: ["N", "Noah / Knee"],
      3: ["M", "Ma / Mow"], 4: ["R", "Rye / Row"], 5: ["L", "Law / Lee"],
      6: ["J / SH / CH", "Shoe / Jaw"], 7: ["K / G", "Key / Cow"], 8: ["F / V", "Ivy / Fee"], 9: ["P / B", "Bee / Pie"]
    };
    const samplePegs = {
      12: "Tin", 14: "Tire", 17: "Tack", 21: "Net", 25: "Nail", 32: "Moon", 37: "Mug",
      42: "Rain", 47: "Rock", 52: "Lion", 57: "Lock", 62: "Chain", 72: "Can", 82: "Fan", 92: "Pen"
    };
    let num = Math.floor(Math.random() * 90) + 10;

    function draw() {
      const d1 = Math.floor(num / 10);
      const d2 = num % 10;
      const hint = `${map[d1][0]} + ${map[d2][0]}` + (samplePegs[num] ? ` (e.g., "${samplePegs[num]}")` : "");
      el("trainerBody").innerHTML = `
        <div class="trainer-box">
          <h3>Major System Flash Trainer</h3>
          <p style="color:var(--text-secondary);font-size:14px;">Convert this 2-digit number into consonant sounds and picture a vivid Peg Word:</p>
          <div class="flash-number">${num}</div>
          <div id="pegReveal" class="callout" style="display:none;"><strong>Consonants:</strong> ${hint}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-ghost" id="revealPegBtn">Reveal Consonants</button>
            <button class="btn btn-primary" id="nextNumBtn">New Random Number →</button>
          </div>
        </div>
        <div class="trainer-box">
          <h3>Major System Reference (0–9)</h3>
          <div class="peg-grid">
            ${Object.entries(map).map(([k, v]) => `<div class="peg-cell"><strong>${k}</strong>${v[0]}<br><span style="color:var(--text-muted)">${v[1]}</span></div>`).join("")}
          </div>
        </div>
      `;
      el("revealPegBtn").addEventListener("click", () => { el("pegReveal").style.display = "block"; });
      el("nextNumBtn").addEventListener("click", () => { num = Math.floor(Math.random() * 90) + 10; draw(); });
    }
    draw();
  }

  function renderEquivoqueTrainer() {
    el("trainerBody").innerHTML = `
      <div class="trainer-box">
        <h3>3-Object Equivoque Simulator (Force: Key)</h3>
        <p style="color:var(--text-secondary);font-size:14px;">Objects on table: <strong>Key (Target)</strong>, <strong>Coin</strong>, <strong>Pen</strong>. Ask: <em>"Point to any two objects."</em> Click what the spectator chooses:</p>
        <div style="display:flex;gap:10px;flex-wrap:wrap;margin:16px 0;">
          <button class="btn btn-ghost" data-eq="bc">They point to Coin & Pen</button>
          <button class="btn btn-ghost" data-eq="ab">They point to Key & Coin</button>
          <button class="btn btn-ghost" data-eq="ac">They point to Key & Pen</button>
        </div>
        <div id="eqResult"></div>
      </div>
    `;
    el("trainerBody").querySelectorAll("[data-eq]").forEach((b) => {
      b.addEventListener("click", () => {
        const c = b.getAttribute("data-eq");
        if (c === "bc") {
          el("eqResult").innerHTML = `<div class="callout"><strong>Say:</strong> "Great, we'll eliminate those two and push them aside—leaving you with the <strong>Key</strong>." (Done!)</div>`;
        } else {
          const other = c === "ab" ? "Coin" : "Pen";
          const third = c === "ab" ? "Pen" : "Coin";
          el("eqResult").innerHTML = `
            <div class="callout"><strong>Step 1 — Say:</strong> "Great, we'll keep those two in play and push the ${third} aside. Now point to one of the remaining two."</div>
            <p style="margin-top:10px;font-size:14px;"><strong>Step 2:</strong>
              If they point to <strong>Key</strong>: <em>"You chose the Key."</em><br>
              If they point to <strong>${other}</strong>: <em>"Push the ${other} aside—leaving you with the Key."</em>
            </p>`;
        }
      });
    });
  }

  function renderColdReadingTrainer() {
    const lines = [
      { type: "Rainbow Ruse", text: "On the outside you come across as practical and grounded, yet there's a creative, daydreaming side you only show to a few people." },
      { type: "Rainbow Ruse", text: "You can be very sociable and warm when you want to be, though at times you need your own quiet space to recharge." },
      { type: "Rainbow Ruse", text: "You're usually patient with people, but once someone crosses a line of disrespect, you shut that door very quickly." },
      { type: "Barnum (Self-Critique)", text: "You tend to be your own harshest critic—even when others think you handled something well, you replay what you could have done better." },
      { type: "Barnum (Unused Potential)", text: "You have a great deal of unused creative capacity that you haven't fully turned to your advantage yet." },
      { type: "Fine Flattery", text: "You're the kind of person who notices tiny details and body language that most people walk right past." },
      { type: "Warm Reading (Keepsake)", text: "There's a small keepsake or box of old photos you rarely open, yet you'd never throw it away." },
      { type: "Warm Reading (Childhood)", text: "You still have a faint mark or scar from a childhood fall—probably on a knee, elbow, or hand—that you rarely think about." },
      { type: "Shotgun Hook (Crossroads)", text: "I'm getting a strong sense of a recent crossroads—either a change in work, living space, or a relationship where you had to trust your gut." },
      { type: "Shotgun Hook (Mentor/Family)", text: "I feel a connection to an older figure—a relative or mentor—whose advice still echoes when you make big decisions." },
      { type: "Miss-to-Hit Pivot", text: "(If they shake their head on 'brother'): Not a literal brother—someone close who felt like family or an older sibling figure growing up." },
      { type: "Vanishing Negative", text: "You're not someone who holds grudges easily—wait, actually you DO forgive slowly when trust is broken, don't you?" }
    ];
    let idx = 0;
    function draw() {
      const item = lines[idx];
      el("trainerBody").innerHTML = `
        <div class="trainer-box">
          <span class="badge badge-intermediate">${item.type}</span>
          <div class="script-box" style="margin-top:14px;">"${item.text}"</div>
          <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px;"><strong>Practice Tip:</strong> Deliver this slowly, watch their eyes/nod, and pause 2 seconds afterward so they fill in their own memory.</p>
          <button class="btn btn-primary" id="nextColdBtn">Next Statement →</button>
        </div>
      `;
      el("nextColdBtn").addEventListener("click", () => { idx = (idx + 1) % lines.length; draw(); });
    }
    draw();
  }

  function renderStebbinsTrainer() {
    const suits = ["Clubs ♣", "Hearts ♥", "Spades ♠", "Diamonds ♦"];
    const names = { 1: "Ace", 11: "Jack", 12: "Queen", 13: "King" };
    let val = Math.floor(Math.random() * 13) + 1;
    let suitIdx = Math.floor(Math.random() * 4);

    function cardName(v, s) {
      return `${names[v] || v} of ${suits[s]}`;
    }

    function draw() {
      const nextVal = ((val + 3 - 1) % 13) + 1;
      const nextSuit = (suitIdx + 1) % 4;
      el("trainerBody").innerHTML = `
        <div class="trainer-box">
          <h3>Si Stebbins Card Stack Trainer (+3, CHaSeD)</h3>
          <p style="color:var(--text-secondary);font-size:14px;">You glimpse this card at the bottom of the deck. Calculate the <strong>next card</strong> (+3 value, CHaSeD suit order):</p>
          <div class="flash-number" style="font-size:36px;">${cardName(val, suitIdx)}</div>
          <div id="stebbinsReveal" class="callout" style="display:none;"><strong>Next Card:</strong> ${cardName(nextVal, nextSuit)}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-ghost" id="revealCardBtn">Reveal Next Card</button>
            <button class="btn btn-primary" id="nextCardBtn">Random Card →</button>
          </div>
        </div>
      `;
      el("revealCardBtn").addEventListener("click", () => { el("stebbinsReveal").style.display = "block"; });
      el("nextCardBtn").addEventListener("click", () => {
        val = Math.floor(Math.random() * 13) + 1;
        suitIdx = Math.floor(Math.random() * 4);
        draw();
      });
    }
    draw();
  }

  function renderFlashcardsTrainer() {
    let idx = Math.floor(Math.random() * COURSE_DATA.glossary.length);
    function draw() {
      const item = COURSE_DATA.glossary[idx];
      el("trainerBody").innerHTML = `
        <div class="trainer-box">
          <h3>Glossary Flashcards (${COURSE_DATA.glossary.length} Terms)</h3>
          <div class="flash-number" style="font-size:32px;">${item.term}</div>
          <div id="flashDef" class="callout" style="display:none;">${item.def}</div>
          <div style="display:flex;gap:10px;flex-wrap:wrap;">
            <button class="btn btn-ghost" id="flipCardBtn">Flip / Show Definition</button>
            <button class="btn btn-primary" id="nextFlashBtn">Next Term →</button>
          </div>
        </div>
      `;
      el("flipCardBtn").addEventListener("click", () => { el("flashDef").style.display = "block"; });
      el("nextFlashBtn").addEventListener("click", () => {
        idx = (idx + 1) % COURSE_DATA.glossary.length;
        draw();
      });
    }
    draw();
  }

  // Reference view combining Glossary & Books cleanly
  function openReference() {
    currentView = "glossary";
    currentLessonId = null;
    el("breadcrumb").textContent = "Reference: Glossary & Books";
    renderSidebar();

    el("contentContainer").innerHTML = `
      <div class="lesson-hero">
        <h2>📖 Mentalism Reference</h2>
        <p class="lesson-meta">Search all 30 terms or browse the 23 essential books.</p>
        <div class="trainer-tabs" style="margin-top:14px;margin-bottom:0;">
          <button class="btn btn-primary" id="refGlossaryTab">Glossary (${COURSE_DATA.glossary.length} Terms)</button>
          <button class="btn btn-ghost" id="refBooksTab">Book Library (${COURSE_DATA.books.length} Books)</button>
        </div>
      </div>
      <div id="refBody"></div>
    `;

    const showGlossary = () => {
      el("refGlossaryTab").className = "btn btn-primary";
      el("refBooksTab").className = "btn btn-ghost";
      el("refBody").innerHTML = `
        <div class="search-box" style="padding:0 0 18px;"><input type="text" id="glossaryFilter" placeholder="Filter terms..." autocomplete="off" /></div>
        <div class="glossary-grid" id="glossaryGrid"></div>`;
      const renderG = (q = "") => {
        el("glossaryGrid").innerHTML = COURSE_DATA.glossary
          .filter((g) => !q || g.term.toLowerCase().includes(q) || g.def.toLowerCase().includes(q))
          .map((g) => `<div class="glossary-card"><h4>${g.term}</h4><p style="font-size:13.5px;color:var(--text-secondary);">${g.def}</p></div>`)
          .join("");
      };
      renderG();
      el("glossaryFilter").addEventListener("input", (e) => renderG(e.target.value.trim().toLowerCase()));
    };

    const showBooks = () => {
      el("refGlossaryTab").className = "btn btn-ghost";
      el("refBooksTab").className = "btn btn-primary";
      el("refBody").innerHTML = `
        <div class="filter-row">${["All", "Beginner", "Intermediate", "Advanced"].map((lvl) => `<button class="btn ${bookFilter === lvl ? "btn-primary" : "btn-ghost"}" data-filter="${lvl}">${lvl}</button>`).join("")}</div>
        <div class="book-grid">${COURSE_DATA.books.filter((b) => bookFilter === "All" || b.level === bookFilter).map((b) => `<div class="book-card"><div><span class="badge ${badgeClass(b.level)}">${b.level}</span></div><h4>${b.title}</h4><div class="book-author">${b.author}</div><p style="font-size:13.5px;color:var(--text-secondary);">${b.focus}</p></div>`).join("")}</div>`;
      el("refBody").querySelectorAll("[data-filter]").forEach((b) => b.addEventListener("click", () => { bookFilter = b.getAttribute("data-filter"); showBooks(); }));
    };

    el("refGlossaryTab").addEventListener("click", showGlossary);
    el("refBooksTab").addEventListener("click", showBooks);
    showGlossary();
  }

  function openGlossary() { openReference(); }

  function openRoadmap() {
    currentView = "roadmap";
    currentLessonId = null;
    el("breadcrumb").textContent = "Interactive Mentalism Roadmap";
    renderSidebar();

    const rows = [
      { center: "Foundations & Mindset", left: ["f-01", "f-02"], right: ["f-03"] },
      { center: "Sensory & Blindfold", left: ["c-01", "c-02"], right: ["c-05", "c-13"] },
      { center: "Memory & Prediction", left: ["c-03", "c-04"], right: ["b-05", "c-10"] },
      { center: "Billets & Book Tests", left: ["c-06", "c-07"], right: ["b-01", "r-02"] },
      { center: "Telepathy & Séance", left: ["c-08", "c-09"], right: ["c-11", "c-12"] },
      { center: "Psychological Subtleties", left: ["m-01", "m-02"], right: ["b-03", "m-04"] },
      { center: "Stage & Routine Mastery", left: ["m-03", "m-05"], right: ["r-01", "r-03", "r-04", "r-05"] },
      { center: "Classic Book Synthesis", left: ["b-02", "b-04"], right: ["b-06"] }
    ];

    const byId = Object.fromEntries(allLessons.map((l) => [l.id, l]));

    const renderLeaf = (id) => {
      const l = byId[id];
      if (!l) return "";
      const done = completed.has(id);
      return `<button class="roadmap-leaf ${done ? "leaf-done" : ""}" data-rm="${id}">${done ? "✓ " : ""}${l.title}</button>`;
    };

    el("contentContainer").innerHTML = `
      <div class="lesson-hero">
        <h2>Mentalism Interactive Roadmap</h2>
        <p class="lesson-meta">Follow the central spine from top to bottom. Click any topic node on the left or right to open its Room directly—completed nodes turn green.</p>
      </div>
      <div class="roadmap-container">
        <div class="roadmap-spine"></div>
        ${rows
          .map(
            (r) => `
          <div class="roadmap-row">
            <div class="roadmap-branches left">${r.left.map(renderLeaf).join("")}</div>
            <div class="roadmap-center-node" data-rm="${r.left[0]}">${r.center}</div>
            <div class="roadmap-branches right">${r.right.map(renderLeaf).join("")}</div>
          </div>`
          )
          .join("")}
      </div>
    `;

    el("contentContainer")
      .querySelectorAll("[data-rm]")
      .forEach((btn) => btn.addEventListener("click", () => openLesson(btn.getAttribute("data-rm"))));
  }

  function renderRecoveryTrainer() {
    const scenarios = [
      {
        situation: "You try a 1–50 psychological number force (37), and the spectator says '41!'",
        options: [
          "Panic and say 'Wait, I meant an odd number!'",
          "Smile calmly: '41—interesting, you went just past 37. That tells me how your mind jumps ahead—let's lock that in for something deeper,' and pivot to a billet/Swami effect.",
          "Tell them they did it wrong and restart."
        ],
        best: 1,
        why: "Never blame the spectator or expose that 37 was the target. Frame their answer as useful calibration and move smoothly to your Plan B."
      },
      {
        situation: "A spectator writes a word, folds the billet, and forgets what they wrote when you ask them to picture it.",
        options: [
          "Say 'You forgot?! Then the trick is ruined.'",
          "Since you already peeked it (or have the billet), gently prompt with a sensory clue: 'Picture the first letter—was it something outdoors or near water?' to jog their memory naturally.",
          "Open their paper and show everyone."
        ],
        best: 1,
        why: "If you already gained the info, a gentle sensory clue helps them remember without ever revealing you knew it."
      },
      {
        situation: "A loud skeptic says: 'Let me shuffle those envelopes and check your pen!'",
        options: [
          "Argue with them and refuse to let them touch anything.",
          "Smile warmly: 'I love a healthy skeptic—you're actually the best person to test this,' and switch immediately to a 100% hands-off routine (like Which Hand? or 1089).",
          "Walk off stage."
        ],
        best: 1,
        why: "Never fight a skeptic. Welcome them warmly and use a routine with zero gimmicks to win the entire room over."
      },
      {
        situation: "In 'Which Hand?', you miss Phase 1 because they switched hands at the last second.",
        options: [
          "Say 'Wait, you cheated!'",
          "Smile: 'Interesting—you switched at the last microsecond, which actually gave me your baseline! Let's do it for real now,' and nail Phases 2 & 3.",
          "End the trick immediately."
        ],
        best: 1,
        why: "Treating Phase 1 as 'calibration' turns an early miss into a realistic psychological build-up."
      },
      {
        situation: "During a Book Test, you name a word and the spectator says 'No, that's not my word.'",
        options: [
          "Grab the book and check the page yourself.",
          "Stay calm: 'Wait—you're looking at the line right above/below it, or did you pick the second word instead of the first? Lock onto the exact letters...' and read their reaction to adjust.",
          "Blame them for opening to the wrong page."
        ],
        best: 1,
        why: "Most Book Test misses happen because the spectator looked one line off or skipped a short word like 'the'."
      },
      {
        situation: "Your Swami lead breaks mid-write while holding a folded card.",
        options: [
          "Keep pressing harder until it rips the paper.",
          "Stop writing immediately, ditch the card casually in your pocket, and switch to a pure verbal/Equivoque routine without missing a beat.",
          "Tell the audience your gimmick broke."
        ],
        best: 1,
        why: "Never fight a broken gimmick. Pivot smoothly—the audience doesn't know what you were going to do!"
      },
      {
        situation: "A volunteer on stage freezes from nervousness and can't think of a word.",
        options: [
          "Stare at them in silence until they panic.",
          "Take the pressure off warmly: 'No rush at all—just picture your favorite color or a place you'd love to visit on vacation,' and smile.",
          "Send them back to their seat immediately."
        ],
        best: 1,
        why: "Making a volunteer feel safe makes the whole audience like you and keeps the show flowing."
      },
      {
        situation: "After your set, someone whispers 'I know how you did that!'",
        options: [
          "Explain the real secret to prove how clever it is.",
          "Smile mysteriously: 'Really? Keep that to yourself—half the fun is wondering!' and change the subject.",
          "Argue that their theory is wrong."
        ],
        best: 1,
        why: "Never confirm, deny, or debate methods after a show. Protect the mystery politely."
      },
      {
        situation: "During a Center Tear, the spectator unfolds their own paper or refuses to hand it over.",
        options: [
          "Snatch it out of their hand.",
          "Say: 'Perfect—keep it locked in your own hand! We don't even need the paper,' and pivot to a pure verbal force or Which Hand? routine.",
          "Insist they must give it to you."
        ],
        best: 1,
        why: "Letting them keep it looks ultra-fair, and pivoting cleanly shows total confidence."
      },
      {
        situation: "Two spectators shout out different numbers at the same time in a group opener.",
        options: [
          "Get annoyed and tell them to be quiet.",
          "Point to the clearer one: 'I heard 27 first—let's lock that in, and hold onto yours for the next part!'",
          "Start over from scratch."
        ],
        best: 1,
        why: "Acknowledge both with energy so everyone feels included while you stay in control."
      }
    ];
    let sIdx = 0;

    function draw() {
      const sc = scenarios[sIdx];
      el("trainerBody").innerHTML = `
        <div class="trainer-box">
          <span class="badge badge-advanced">Live Scenario ${sIdx + 1} / ${scenarios.length}</span>
          <h3 style="margin-top:10px;">${sc.situation}</h3>
          <div style="margin-top:14px;">
            ${sc.options.map((o, i) => `<button class="quiz-option" data-rec="${i}">${o}</button>`).join("")}
          </div>
          <div id="recFeedback"></div>
        </div>
      `;
      const btns = el("trainerBody").querySelectorAll("[data-rec]");
      btns.forEach((b) => {
        b.addEventListener("click", () => {
          const c = Number(b.getAttribute("data-rec"));
          btns.forEach((x) => (x.disabled = true));
          if (c === sc.best) b.classList.add("correct");
          else {
            b.classList.add("wrong");
            btns[sc.best].classList.add("correct");
          }
          el("recFeedback").innerHTML = `
            <div class="callout">${sc.why}</div>
            <button class="btn btn-primary" id="nextRecBtn" style="margin-top:10px;">Next Scenario →</button>
          `;
          el("nextRecBtn").addEventListener("click", () => {
            sIdx = (sIdx + 1) % scenarios.length;
            draw();
          });
        });
      });
    }
    draw();
  }

  function renderTeleprompterTrainer() {
    const presets = {
      drawing: `Take a slow breath and picture the drawing clearly in your mind.\n[PAUSE 3s]\nDon't say anything yet—just see the lines in bright neon.\n[PAUSE 3s]\nI'm getting something sharp... almost like corners or a roof...\n[PAUSE 3s]\nHold that image... you drew a HOUSE.`,
      whichHand: `Hide the coin behind your back and bring both fists forward.\n[PAUSE 3s]\nDon't try to trick me—just stare straight at me.\n[PAUSE 3s]\nNow mentally scream 'THIS ONE!' inside your head.\n[PAUSE 3s]\nIt's in your LEFT hand.`,
      equivoque: `Three ordinary objects: a Key, a Coin, and a Pen.\n[PAUSE 3s]\nTouch any two of them.\n[PAUSE 3s]\nNotice how every choice narrows down to one...\n[PAUSE 3s]\nOpen the prediction—it says KEY.`
    };
    let playTimer = null;

    el("trainerBody").innerHTML = `
      <div class="trainer-box">
        <h3>Pacing & Silence Teleprompter</h3>
        <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:10px;">Load a sample routine or paste your own script. Use <code>[PAUSE 3s]</code> before reveals to train calm timing.</p>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <button class="btn btn-ghost" data-preset="drawing">Load: Drawing Duplication</button>
          <button class="btn btn-ghost" data-preset="whichHand">Load: Which Hand?</button>
          <button class="btn btn-ghost" data-preset="equivoque">Load: Equivoque</button>
        </div>
        <textarea class="notes-area" id="tpInput">${presets.drawing}</textarea>
        <div style="margin:12px 0;display:flex;gap:10px;">
          <button class="btn btn-primary" id="tpPlayBtn">▶ Start Paced Walkthrough</button>
          <button class="btn btn-ghost" id="tpStopBtn">Stop</button>
        </div>
        <div id="tpDisplay" class="script-box" style="min-height:80px;font-style:normal;font-size:16px;">Click Start to practice line-by-line with 3-second silence cues.</div>
      </div>
    `;

    el("trainerBody").querySelectorAll("[data-preset]").forEach((b) => {
      b.addEventListener("click", () => {
        el("tpInput").value = presets[b.getAttribute("data-preset")];
      });
    });

    el("tpPlayBtn").addEventListener("click", () => {
      if (playTimer) clearTimeout(playTimer);
      const lines = el("tpInput").value.split("\n").map((s) => s.trim()).filter(Boolean);
      let i = 0;
      function step() {
        if (i >= lines.length) {
          el("tpDisplay").innerHTML = `<strong style="color:var(--success);">✓ Script Complete! Notice how calm that pacing felt.</strong>`;
          return;
        }
        const line = lines[i++];
        const isPause = line.toUpperCase().includes("PAUSE");
        el("tpDisplay").innerHTML = isPause
          ? `<strong style="color:var(--gold);font-size:20px;">⏳ SILENCE — Hold eye contact (3 seconds)...</strong>`
          : `<span>${line}</span>`;
        playTimer = setTimeout(step, isPause ? 3000 : 3500);
      }
      step();
    });

    el("tpStopBtn").addEventListener("click", () => {
      if (playTimer) clearTimeout(playTimer);
      el("tpDisplay").textContent = "Stopped.";
    });
  }

  function openShowKit() {
    currentView = "showkit";
    currentLessonId = null;
    el("breadcrumb").textContent = "Performer Show Kit & Flight Time Log";
    renderSidebar();

    const byId = Object.fromEntries(allLessons.map((l) => [l.id, l]));
    const optionsHtml = (selectedId) =>
      allLessons.map((l) => `<option value="${l.id}" ${l.id === selectedId ? "selected" : ""}>${l.title}</option>`).join("");

    const avgScore = liveGigs.length
      ? (liveGigs.reduce((a, g) => a + Number(g.score || 0), 0) / liveGigs.length).toFixed(1)
      : "—";

    el("contentContainer").innerHTML = `
      <div class="lesson-hero">
        <h2>🎭 Performer Show Kit</h2>
        <p class="lesson-meta">Build your tight 3-routine setlist and log real-world performances ("Flight Time") to turn study into stage confidence.</p>
      </div>

      <div class="lesson-section">
        <h3>1. My 3-Routine Setlist Builder (15-Minute Set)</h3>
        <div class="grid-3" style="margin-top:12px;">
          <div>
            <label style="font-size:12px;color:var(--gold);font-weight:700;">OPENER (2–3 min)</label>
            <select id="selOpener" class="notes-area" style="min-height:auto;padding:10px;">${optionsHtml(setlist.opener)}</select>
          </div>
          <div>
            <label style="font-size:12px;color:var(--gold);font-weight:700;">MIDDLE PIECE (5 min)</label>
            <select id="selMiddle" class="notes-area" style="min-height:auto;padding:10px;">${optionsHtml(setlist.middle)}</select>
          </div>
          <div>
            <label style="font-size:12px;color:var(--gold);font-weight:700;">CLOSER (5–6 min)</label>
            <select id="selCloser" class="notes-area" style="min-height:auto;padding:10px;">${optionsHtml(setlist.closer)}</select>
          </div>
        </div>
        <div class="callout" style="margin-top:14px;">
          <strong>Show Cheat-Sheet:</strong><br>
          1. <strong>Opener:</strong> ${byId[setlist.opener]?.title || ""} ${notes[setlist.opener] ? `— <em>Note: ${notes[setlist.opener]}</em>` : ""}<br>
          2. <strong>Middle:</strong> ${byId[setlist.middle]?.title || ""} ${notes[setlist.middle] ? `— <em>Note: ${notes[setlist.middle]}</em>` : ""}<br>
          3. <strong>Closer:</strong> ${byId[setlist.closer]?.title || ""} ${notes[setlist.closer] ? `— <em>Note: ${notes[setlist.closer]}</em>` : ""}
        </div>
      </div>

      <div class="lesson-section">
        <h3>2. Live Performance Log ("Flight Time": ${liveGigs.length} Shows • Avg Reaction: ${avgScore}/10)</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;margin-top:10px;">
          <input id="gigRoutine" class="notes-area" style="min-height:auto;padding:10px;" placeholder="Routine performed (e.g. Which Hand?)" />
          <input id="gigAudience" class="notes-area" style="min-height:auto;padding:10px;" placeholder="Audience (e.g. 3 friends, party)" />
          <input id="gigScore" type="number" min="1" max="10" class="notes-area" style="min-height:auto;padding:10px;" placeholder="Reaction (1–10)" />
        </div>
        <textarea id="gigNotes" class="notes-area" style="min-height:70px;" placeholder="What worked? What felt awkward? What to fix next time?"></textarea>
        <button class="btn btn-primary" id="addGigBtn" style="margin-top:10px;">+ Log Live Performance</button>

        <div style="margin-top:16px;display:flex;flex-direction:column;gap:8px;">
          ${liveGigs.length ? liveGigs.slice().reverse().map((g, i) => `
            <div style="padding:12px;background:rgba(0,0,0,0.3);border:1px solid var(--border);border-radius:8px;">
              <div style="display:flex;justify-content:space-between;font-size:13px;">
                <strong style="color:var(--gold);">${g.routine} (${g.audience})</strong>
                <span>Reaction: <strong>${g.score}/10</strong> • ${g.date}</span>
              </div>
              <p style="font-size:13px;color:var(--text-secondary);margin-top:4px;">${g.notes || "No notes"}</p>
            </div>`).join("") : `<p style="font-size:13px;color:var(--text-muted);">No live performances logged yet. Perform one routine for 1–3 friends today and log it here!</p>`}
        </div>
      </div>
    `;

    const saveSet = () => {
      setlist = {
        opener: el("selOpener").value,
        middle: el("selMiddle").value,
        closer: el("selCloser").value
      };
      localStorage.setItem(STORAGE_SETLIST, JSON.stringify(setlist));
      openShowKit();
    };
    el("selOpener").addEventListener("change", saveSet);
    el("selMiddle").addEventListener("change", saveSet);
    el("selCloser").addEventListener("change", saveSet);

    el("addGigBtn").addEventListener("click", () => {
      const routine = el("gigRoutine").value.trim();
      if (!routine) return;
      liveGigs.push({
        routine,
        audience: el("gigAudience").value.trim() || "Friends",
        score: Math.min(10, Math.max(1, Number(el("gigScore").value) || 8)),
        notes: el("gigNotes").value.trim(),
        date: new Date().toISOString().slice(0, 10)
      });
      localStorage.setItem(STORAGE_GIGS, JSON.stringify(liveGigs));
      showToast("Live Performance Logged!");
      openShowKit();
    });
  }

  // 20-Minute Rehearsal Timer
  let timerSeconds = 20 * 60;
  let timerInterval = null;
  function renderTimer() {
    const m = String(Math.floor(timerSeconds / 60)).padStart(2, "0");
    const s = String(timerSeconds % 60).padStart(2, "0");
    el("timerBtn").textContent = `${timerInterval ? "⏸" : "⏱"} ${m}:${s}`;
  }
  el("timerBtn").addEventListener("click", () => {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    } else {
      timerInterval = setInterval(() => {
        if (timerSeconds > 0) {
          timerSeconds--;
          renderTimer();
        } else {
          clearInterval(timerInterval);
          timerInterval = null;
          renderTimer();
          alert("20-minute rehearsal session complete!");
        }
      }, 1000);
    }
    renderTimer();
  });
  el("timerBtn").addEventListener("dblclick", () => {
    clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 20 * 60;
    renderTimer();
  });

  // Event wiring
  el("searchInput").addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderSidebar();
  });
  el("btnDashboard").addEventListener("click", openDashboard);
  el("btnRoadmap").addEventListener("click", openRoadmap);
  el("btnShowKit").addEventListener("click", openShowKit);
  el("btnTrainers").addEventListener("click", openTrainers);
  el("btnGlossary").addEventListener("click", openGlossary);
  if (el("btnLibrary")) el("btnLibrary").addEventListener("click", openLibrary);
  el("btnQuiz").addEventListener("click", openQuiz);
  el("openSidebarBtn").addEventListener("click", () => el("sidebar").classList.add("open"));
  el("closeSidebarBtn").addEventListener("click", () => el("sidebar").classList.remove("open"));

  // Init
  updateProgressUI();
  openDashboard();
})();
