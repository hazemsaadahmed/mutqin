/* مُتقِن / Mutqin — static quiz app */
(() => {
  const LETTERS = {
    ar: ["أ", "ب", "ج", "د", "هـ", "و"],
    en: ["A", "B", "C", "D", "E", "F"],
  };

  const I18N = {
    ar: {
      brand: "مُتقِن",
      brandSub: "رفيق التدريب الذكي والتشخيص التفاعلي للاختبارات",
      docTitle: "مُتقِن — رفيق التدريب الذكي والتشخيص التفاعلي للاختبارات",
      loading: "جاري التحميل…",
      loadError: "تعذّر تحميل بنك الأسئلة. حدّث الصفحة أو تأكد من تشغيل التطبيق عبر خادم محلي.",
      langAr: "عربي",
      langEn: "EN",
      yearChip: "١٤٤٨–١٤٤٩",
      chooseGrade: "اختر الصف",
      chooseSubject: "اختر المادة",
      comingSoon: "قريبًا",
      freeBadge: "مجاني",
      start: "ابدأ التدريب",
      practice: "وضع التدريب",
      practiceHint: "تلميحات متدرجة بعد كل سؤال، مع تصحيح فوري.",
      timed: "محاكاة مؤقتة",
      timedHint: "اختبار كامل بوقت محدد. الشرح يظهر في النهاية.",
      questionOf: (i, n) => `السؤال ${i} من ${n}`,
      listen: "استمع إلى نص السؤال",
      confirm: "تأكيد الإجابة",
      next: "السؤال التالي",
      seeResults: "عرض النتيجة",
      hint: (n) => `تلميح ${n}`,
      solution: "الحل النموذجي",
      correct: "إجابة صحيحة",
      incorrect: "إجابة غير صحيحة",
      unanswered: "بلا إجابة",
      trapWhy: "لماذا هذا الخيار فخ؟",
      resultsTitle: "نتيجة التشخيص",
      ofPoints: (s, t) => `${s} من ${t}`,
      percent: (p) => `${p}٪`,
      scorecard: "بطاقة فجوات المهارات",
      mastered: "متقن",
      needsPractice: "يحتاج تعزيزًا",
      parentTitle: "ملخص لولي الأمر",
      shareWa: "مشاركة الملخص عبر واتساب",
      tryAgain: "إعادة التدريب",
      review: "مراجعة الإجابات",
      timeUp: "انتهى الوقت",
      emptySelect: "اختر إجابة أولًا",
    },
    en: {
      brand: "Mutqin",
      brandSub: "Your smart practice companion and interactive exam diagnostic",
      docTitle: "Mutqin — Your smart practice companion and interactive exam diagnostic",
      loading: "Loading…",
      loadError: "Could not load the question bank. Refresh, or serve the app over local HTTP.",
      langAr: "عربي",
      langEn: "EN",
      yearChip: "1448–1449",
      chooseGrade: "Choose a grade",
      chooseSubject: "Choose a subject",
      comingSoon: "Coming soon",
      freeBadge: "Free",
      start: "Start practice",
      practice: "Practice mode",
      practiceHint: "Stepped hints and instant feedback after each question.",
      timed: "Timed simulation",
      timedHint: "A full timed run. Explanations appear at the end.",
      questionOf: (i, n) => `Question ${i} of ${n}`,
      listen: "Listen to the question",
      confirm: "Confirm answer",
      next: "Next question",
      seeResults: "See results",
      hint: (n) => `Hint ${n}`,
      solution: "Worked solution",
      correct: "Correct",
      incorrect: "Not quite",
      unanswered: "No answer",
      trapWhy: "Why this option is a trap",
      resultsTitle: "Diagnostic results",
      ofPoints: (s, t) => `${s} of ${t}`,
      percent: (p) => `${p}%`,
      scorecard: "Skill-gap scorecard",
      mastered: "Secure",
      needsPractice: "Needs practice",
      parentTitle: "Parent summary",
      shareWa: "Share summary on WhatsApp",
      tryAgain: "Try again",
      review: "Review answers",
      timeUp: "Time is up",
      emptySelect: "Choose an answer first",
    },
  };

  const state = {
    lang: localStorage.getItem("mutqin-lang") || localStorage.getItem("qabas-lang") || "ar",
    manifest: null,
    selectedGrade: Number(localStorage.getItem("mutqin-grade") || localStorage.getItem("qabas-grade") || 6),
    selectedBankId: localStorage.getItem("mutqin-bank") || localStorage.getItem("qabas-bank") || "g6-diagnostic",
    bank: null,
    view: "home", // home | quiz | results
    mode: "practice",
    index: 0,
    answers: {}, // id -> { optionId, correct, hintsUsed, revealedSolution, timeSpent }
    hintLevel: 0,
    showSolution: false,
    graded: false,
    remaining: null,
    timerId: null,
    startedAt: null,
  };

  const app = document.getElementById("app");

  function t(key, ...args) {
    const table = I18N[state.lang] || I18N.ar;
    const val = table[key];
    return typeof val === "function" ? val(...args) : val;
  }

  function bi(obj) {
    if (!obj || typeof obj !== "object") return obj || "";
    return obj[state.lang] || obj.ar || obj.en || "";
  }

  function setLang(lang) {
    state.lang = lang;
    localStorage.setItem("mutqin-lang", lang);
    const rtl = lang === "ar";
    document.documentElement.lang = lang === "ar" ? "ar" : "en";
    document.documentElement.dir = rtl ? "rtl" : "ltr";
    document.title = t("docTitle");
    render();
  }

  function stripTex(s) {
    return String(s || "")
      .replace(/\\\[(.+?)\\\]/gs, " $1 ")
      .replace(/\\\((.+?)\\\)/gs, " $1 ")
      .replace(/\$\$([\s\S]+?)\$\$/g, " $1 ")
      .replace(/\$([^$]+)\$/g, " $1 ")
      .replace(/\\[a-zA-Z]+/g, " ")
      .replace(/[{}]/g, "")
      .replace(/\s+/g, " ")
      .trim();
  }

  function renderMath(root) {
    if (!window.katex || !root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const pattern = /(\\\[[\s\S]+?\\\]|\\\([\s\S]+?\\\)|\$\$[\s\S]+?\$\$|\$[^$]+\$)/g;
    for (const node of nodes) {
      const text = node.nodeValue;
      if (!text || !pattern.test(text)) continue;
      pattern.lastIndex = 0;
      const frag = document.createDocumentFragment();
      let last = 0;
      let m;
      while ((m = pattern.exec(text))) {
        if (m.index > last) frag.appendChild(document.createTextNode(text.slice(last, m.index)));
        const raw = m[0];
        const display = raw.startsWith("\\[") || raw.startsWith("$$");
        const tex = raw
          .replace(/^\\\[/, "")
          .replace(/\\\]$/, "")
          .replace(/^\\\(/, "")
          .replace(/\\\)$/, "")
          .replace(/^\$\$/, "")
          .replace(/\$\$$/, "")
          .replace(/^\$/, "")
          .replace(/\$$/, "");
        const span = document.createElement("span");
        span.className = "math-ltr";
        span.setAttribute("dir", "ltr");
        try {
          window.katex.render(tex, span, { throwOnError: false, displayMode: display });
        } catch {
          span.textContent = tex;
        }
        frag.appendChild(span);
        last = m.index + raw.length;
      }
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      node.parentNode.replaceChild(frag, node);
    }
  }

  function svgMark() {
    return `<img class="mark" src="brand/mark.svg" width="36" height="36" alt="">`;
  }

  function topbar(extra = "") {
    return `
      <header class="topbar">
        <button class="brand" type="button" data-act="home">${svgMark()}
          <span><span class="brand-name">${t("brand")}</span><span class="brand-sub">${t("brandSub")}</span></span>
        </button>
        <div class="top-actions">
          ${extra}
          <div class="lang-toggle" role="group" aria-label="Language">
            <button type="button" data-lang="ar" aria-pressed="${state.lang === "ar"}">${t("langAr")}</button>
            <button type="button" data-lang="en" aria-pressed="${state.lang === "en"}">${t("langEn")}</button>
          </div>
        </div>
      </header>`;
  }

  function questions() {
    return (state.bank && state.bank.questions) || [];
  }

  function outcomeById(id) {
    return ((state.bank && state.bank.outcomes) || []).find((o) => o.id === id);
  }

  function optionLetter(i) {
    return (LETTERS[state.lang] || LETTERS.ar)[i] || String(i + 1);
  }

  function stopTimer() {
    if (state.timerId) {
      clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function startTimer() {
    stopTimer();
    const total = (state.bank.settings && state.bank.settings.timedDefaultSeconds) || 480;
    if (state.remaining == null) state.remaining = total;
    state.timerId = setInterval(() => {
      state.remaining -= 1;
      const el = document.querySelector("[data-timer]");
      if (el) {
        el.textContent = formatTime(state.remaining);
        el.classList.toggle("warn", state.remaining <= 60 && state.remaining > 20);
        el.classList.toggle("danger", state.remaining <= 20);
      }
      if (state.remaining <= 0) {
        stopTimer();
        finishQuiz(true);
      }
    }, 1000);
  }

  function formatTime(sec) {
    const s = Math.max(0, sec | 0);
    const m = Math.floor(s / 60);
    const r = String(s % 60).padStart(2, "0");
    return `${m}:${r}`;
  }

  function startQuiz() {
    state.view = "quiz";
    state.index = 0;
    state.answers = {};
    state.hintLevel = 0;
    state.showSolution = false;
    state.graded = false;
    state.startedAt = Date.now();
    const total = (state.bank.settings && state.bank.settings.timedDefaultSeconds) || 480;
    state.remaining = state.mode === "timed" ? total : null;
    if (state.mode === "timed") startTimer();
    else stopTimer();
    render();
  }

  function currentQuestion() {
    return questions()[state.index];
  }

  function confirmAnswer() {
    const q = currentQuestion();
    if (!q) return;
    const rec = state.answers[q.id];
    if (!rec || !rec.optionId) {
      const btn = document.querySelector("[data-act='confirm']");
      if (btn) {
        btn.textContent = t("emptySelect");
        setTimeout(() => { if (btn) btn.textContent = t("confirm"); }, 1200);
      }
      return;
    }
    const chosen = (q.options || []).find((o) => o.id === rec.optionId);
    rec.correct = !!(chosen && chosen.isCorrect);
    rec.hintsUsed = state.hintLevel;
    rec.revealedSolution = state.showSolution;
    state.graded = true;
    if (state.mode === "practice") state.showSolution = true;
    render();
  }

  function goNext() {
    if (state.index < questions().length - 1) {
      state.index += 1;
      const q = currentQuestion();
      const rec = state.answers[q.id];
      state.graded = !!(rec && rec.optionId && rec.correct !== undefined && state.mode === "practice");
      state.hintLevel = rec && rec.hintsUsed ? rec.hintsUsed : 0;
      state.showSolution = !!(rec && rec.revealedSolution && state.mode === "practice");
      if (state.mode === "timed") {
        state.graded = false;
        state.hintLevel = 0;
        state.showSolution = false;
      }
      render();
    } else {
      finishQuiz(false);
    }
  }

  function finishQuiz(fromTimer) {
    stopTimer();
    questions().forEach((q) => {
      if (!state.answers[q.id]) state.answers[q.id] = { optionId: null, correct: false, hintsUsed: 0 };
      const rec = state.answers[q.id];
      if (rec.correct === undefined) {
        const chosen = (q.options || []).find((o) => o.id === rec.optionId);
        rec.correct = !!(chosen && chosen.isCorrect);
      }
    });
    state.timedOut = fromTimer;
    state.view = "results";
    render();
  }

  function score() {
    const qs = questions();
    let got = 0;
    let total = 0;
    qs.forEach((q) => {
      const pts = q.points || (state.bank.settings && state.bank.settings.pointsDefault) || 1;
      total += pts;
      if (state.answers[q.id] && state.answers[q.id].correct) got += pts;
    });
    const percent = total ? Math.round((got / total) * 100) : 0;
    return { got, total, percent };
  }

  function scorecard() {
    const map = {};
    (state.bank.outcomes || []).forEach((o) => {
      map[o.id] = { outcome: o, correct: 0, total: 0 };
    });
    questions().forEach((q) => {
      const ok = !!(state.answers[q.id] && state.answers[q.id].correct);
      (q.outcomeIds || []).forEach((id) => {
        if (!map[id]) return;
        map[id].total += 1;
        if (ok) map[id].correct += 1;
      });
    });
    return Object.values(map).filter((x) => x.total > 0);
  }

  function parentSummary() {
    const { got, total, percent } = score();
    const gaps = scorecard();
    const weak = gaps.filter((g) => g.correct < g.total).map((g) => bi(g.outcome.label));
    const strong = gaps.filter((g) => g.correct === g.total).map((g) => bi(g.outcome.label));
    const meta = state.bank.meta;
    const arWeak = gaps.filter((g) => g.correct < g.total).map((g) => g.outcome.label.ar);
    const arStrong = gaps.filter((g) => g.correct === g.total).map((g) => g.outcome.label.ar);
    const enWeak = gaps.filter((g) => g.correct < g.total).map((g) => g.outcome.label.en);
    const enStrong = gaps.filter((g) => g.correct === g.total).map((g) => g.outcome.label.en);
    const ar = [
      `أنهى الطالب تدريب «${meta.title.ar}».`,
      `النتيجة: ${got} من ${total} (${percent}٪).`,
      arStrong.length ? `نقاط القوة: ${arStrong.join("، ")}.` : "لم تُتقن المهارات في هذه الجولة بعد.",
      arWeak.length ? `يحتاج تعزيزًا في: ${arWeak.join("، ")}.` : "أداء متوازن في المهارات التي شملها التدريب.",
      "الأسئلة أصلية للتدريب، وليست نسخة من الاختبار الرسمي.",
    ].join(" ");
    const en = [
      `The student finished “${meta.title.en}”.`,
      `Score: ${got} of ${total} (${percent}%).`,
      enStrong.length ? `Strengths: ${enStrong.join(", ")}.` : "No skill was fully secure in this run yet.",
      enWeak.length ? `Needs practice in: ${enWeak.join(", ")}.` : "Performance was balanced across the skills in this set.",
      "These are original practice items, not a copy of the official exam.",
    ].join(" ");
    return { ar, en, weak, strong };
  }

  function speakQuestion(q) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const text = q.audioText ? bi(q.audioText) : stripTex(bi(q.stem));
    const u = new SpeechSynthesisUtterance(text);
    u.lang = state.lang === "ar" ? "ar-SA" : "en-US";
    const voices = window.speechSynthesis.getVoices() || [];
    const prefix = state.lang === "ar" ? "ar" : "en";
    const voice = voices.find((v) => (v.lang || "").toLowerCase().startsWith(prefix));
    if (voice) u.voice = voice;
    window.speechSynthesis.speak(u);
  }

  function grades() {
    return (state.manifest && state.manifest.grades) || [];
  }

  function currentGrade() {
    return grades().find((g) => g.id === state.selectedGrade) || grades()[0];
  }

  function currentBankEntry() {
    const g = currentGrade();
    const banks = (g && g.banks) || [];
    return banks.find((b) => b.id === state.selectedBankId) || banks[0] || null;
  }

  async function loadBankEntry(entry) {
    if (!entry) return;
    state.selectedBankId = entry.id;
    localStorage.setItem("mutqin-bank", entry.id);
    const res = await fetch(entry.file);
    if (!res.ok) throw new Error(res.status);
    state.bank = await res.json();
    state.view = "home";
    state.index = 0;
    state.answers = {};
    state.hintLevel = 0;
    state.showSolution = false;
    state.graded = false;
    render();
  }

  function renderPicker() {
    const grade = currentGrade();
    const gradeBtns = grades()
      .map((g) => {
        const on = g.id === state.selectedGrade;
        const disabled = g.available === false;
        return `<button type="button" class="pick" data-grade="${g.id}" aria-pressed="${on}" ${disabled ? "disabled" : ""}>${bi(g.label)}${disabled ? ` <small>${t("comingSoon")}</small>` : ""}</button>`;
      })
      .join("");
    const banks = (grade && grade.banks) || [];
    const bankBtns = banks
      .map((b) => {
        const on = b.id === state.selectedBankId;
        const free = b.free ? `<span class="free-badge">${t("freeBadge")}</span>` : "";
        const count = b.questionCount ? `<span class="pick-count">${b.questionCount}</span>` : "";
        return `<button type="button" class="pick subject-pick" data-bank="${b.id}" aria-pressed="${on}"><span>${bi(b.label)}${free}</span>${count}</button>`;
      })
      .join("");
    const note = grade && grade.available === false && grade.note ? `<p class="picker-note">${bi(grade.note)}</p>` : "";
    return `
      <div class="picker">
        <p class="picker-label">${t("chooseGrade")}</p>
        <div class="pick-row">${gradeBtns}</div>
        <p class="picker-label">${t("chooseSubject")}</p>
        <div class="pick-row subjects">${bankBtns || note}</div>
        ${note && banks.length ? note : ""}
      </div>`;
  }

  function renderHome() {
    const m = state.bank.meta;
    app.innerHTML = `
      <div class="app-shell">
        ${topbar()}
        <main class="main">
          <section class="hero">
            <p class="eyebrow">${t("brand")}</p>
            <h1>${bi(m.title)}</h1>
            <p class="lede">${bi(m.description || m.subtitle)}</p>
            ${renderPicker()}
            <div class="mode-grid">
              <button class="mode" type="button" data-mode="practice" aria-pressed="${state.mode === "practice"}">
                <strong>${t("practice")}</strong><span>${t("practiceHint")}</span>
              </button>
              <button class="mode" type="button" data-mode="timed" aria-pressed="${state.mode === "timed"}">
                <strong>${t("timed")}</strong><span>${t("timedHint")}</span>
              </button>
            </div>
            <button class="primary-btn" type="button" data-act="start">${t("start")}</button>
            <div class="meta-row">
              <span class="chip">${bi(m.gradeLabel)}</span>
              <span class="chip">${bi(m.subjectLabel)}</span>
              <span class="chip year-chip" dir="ltr">${t("yearChip")}</span>
              <span class="chip">${questions().length} ${state.lang === "ar" ? "أسئلة" : "questions"}</span>
            </div>
          </section>
        </main>
      </div>`;
  }

  function renderQuiz() {
    const qs = questions();
    const q = currentQuestion();
    const n = qs.length;
    const i = state.index + 1;
    const rec = state.answers[q.id] || {};
    const practice = state.mode === "practice";
    const locked = state.graded;
    const outcome = outcomeById((q.outcomeIds || [])[0]);
    const hints = (q.hints || []).slice().sort((a, b) => a.level - b.level);
    const pct = Math.round((i / n) * 100);
    const timerHtml =
      state.mode === "timed" && state.remaining != null
        ? `<span class="timer${state.remaining <= 20 ? " danger" : state.remaining <= 60 ? " warn" : ""}" data-timer>${formatTime(state.remaining)}</span>`
        : "";

    const optionsHtml = (q.options || [])
      .map((opt, idx) => {
        const selected = rec.optionId === opt.id;
        let cls = "option";
        if (selected) cls += " selected";
        if (locked && practice) {
          if (opt.isCorrect) cls += " correct";
          else if (selected && !opt.isCorrect) cls += " wrong";
        }
        const trap =
          locked && practice && selected && !opt.isCorrect && opt.trapExplanation
            ? `<div class="trap"><strong>${t("trapWhy")}</strong><div class="mix-text" dir="auto">${bi(opt.trapExplanation)}</div></div>`
            : "";
        return `<button class="${cls}" type="button" data-option="${opt.id}" ${locked && practice ? "disabled" : ""}>
          <span class="letter">${optionLetter(idx)}</span>
          <span><span class="opt-text" dir="auto">${bi(opt.text)}</span>${trap}</span>
        </button>`;
      })
      .join("");

    let hintBtns = "";
    if (practice) {
      hintBtns = hints
        .map((h, idx) => {
          const unlocked = idx === 0 || state.hintLevel >= h.level - 1 || state.hintLevel >= idx;
          const opened = state.hintLevel >= h.level;
          return `<button class="hint-btn" type="button" data-hint="${h.level}" ${unlocked ? "" : "disabled"} aria-pressed="${opened}">${t("hint", h.level)}</button>`;
        })
        .join("") +
        `<button class="hint-btn" type="button" data-act="solution" ${state.graded || state.hintLevel >= (hints[hints.length - 1] || {}).level ? "" : "disabled"}>${t("solution")}</button>`;
    }

    const openedHints = hints.filter((h) => state.hintLevel >= h.level);
    const hintPanels = openedHints
      .map((h) => `<div class="hint-panel"><strong>${t("hint", h.level)}</strong><div class="mix-text" dir="auto">${bi(h.text)}</div></div>`)
      .join("");
    const solutionPanel =
      practice && (state.showSolution || (state.graded && state.showSolution))
        ? `<div class="solution-panel"><strong>${t("solution")}</strong><div class="mix-text" dir="auto">${bi(q.workedSolution).replace(/\n/g, "<br>")}</div></div>`
        : "";

    let feedback = "";
    if (practice && state.graded) {
      feedback = rec.correct
        ? `<div class="feedback ok">${t("correct")}</div>`
        : `<div class="feedback no">${t("incorrect")}</div>`;
    }

    const last = state.index === n - 1;
    const action = practice && !state.graded
      ? `<button class="primary-btn" type="button" data-act="confirm">${t("confirm")}</button>`
      : `<button class="primary-btn" type="button" data-act="next">${last ? t("seeResults") : t("next")}</button>`;

    app.innerHTML = `
      <div class="app-shell">
        ${topbar(timerHtml)}
        <main class="main">
          <div class="progress-wrap">
            <div class="progress-top"><span>${t("questionOf", i, n)}</span></div>
            <div class="bar" aria-hidden="true"><i style="width:${pct}%"></i></div>
          </div>
          <article class="card q-card">
            ${outcome ? `<div class="outcome-tag">${bi(outcome.label)}</div>` : ""}
            <div class="q-tools">
              <button class="icon-btn" type="button" data-act="speak" title="${t("listen")}" aria-label="${t("listen")}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
                  <path d="M16.2 8.5a4.5 4.5 0 0 1 0 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
            <p class="stem">${bi(q.stem)}</p>
            <div class="options">${optionsHtml}</div>
            ${practice ? `<div class="hints"><div class="hint-row">${hintBtns}</div>${hintPanels}${solutionPanel}</div>` : ""}
            ${feedback}
          </article>
          <div class="footer-actions">${action}</div>
        </main>
      </div>`;
    renderMath(app);
    const lastHint = app.querySelector(".hint-panel:last-of-type");
    if (lastHint && state.mode === "practice") {
      const footer = app.querySelector(".footer-actions");
      const fh = footer ? footer.getBoundingClientRect().height : 96;
      const r = lastHint.getBoundingClientRect();
      const need = r.bottom - (window.innerHeight - fh - 12);
      if (need > 0) window.scrollBy({ top: need, left: 0, behavior: "instant" });
    }
  }

  function renderResults() {
    const { got, total, percent } = score();
    const gaps = scorecard();
    const summary = parentSummary();
    const size = 118;
    const r = 52;
    const c = 2 * Math.PI * r;
    const offset = c - (percent / 100) * c;
    const gapHtml = gaps
      .map((g) => {
        const mastered = g.correct === g.total;
        return `<div class="gap ${mastered ? "mastered" : "practice"}">
          <div><strong>${bi(g.outcome.label)}</strong><div class="sub">${g.outcome.chapter ? bi(g.outcome.chapter) : ""}</div></div>
          <div>${g.correct}/${g.total}<div class="sub">${mastered ? t("mastered") : t("needsPractice")}</div></div>
        </div>`;
      })
      .join("");

    const reviewHtml = questions()
      .map((q, idx) => {
        const rec = state.answers[q.id] || {};
        const chosen = (q.options || []).find((o) => o.id === rec.optionId);
        const correct = (q.options || []).find((o) => o.isCorrect);
        const status = rec.optionId == null ? t("unanswered") : rec.correct ? t("correct") : t("incorrect");
        const traps =
          chosen && !chosen.isCorrect && chosen.trapExplanation
            ? `<p class="trap"><strong>${t("trapWhy")}:</strong> ${bi(chosen.trapExplanation)}</p>`
            : "";
        return `<article class="review-item">
          <div class="muted">${t("questionOf", idx + 1, questions().length)} — ${status}</div>
          <p class="stem">${bi(q.stem)}</p>
          <p>${state.lang === "ar" ? "إجابتك" : "Your answer"}: ${chosen ? bi(chosen.text) : "—"}</p>
          <p>${state.lang === "ar" ? "الإجابة الصحيحة" : "Correct answer"}: ${correct ? bi(correct.text) : "—"}</p>
          ${traps}
          <div class="solution-panel"><strong>${t("solution")}.</strong> ${bi(q.workedSolution).replace(/\n/g, "<br>")}</div>
        </article>`;
      })
      .join("");

    const waText = encodeURIComponent(`مُتقِن / Mutqin\nرفيق التدريب الذكي والتشخيص التفاعلي للاختبارات\nYour smart practice companion and interactive exam diagnostic\n\n${summary.ar}\n\n${summary.en}`);
    const waHref = `https://wa.me/?text=${waText}`;

    app.innerHTML = `
      <div class="app-shell">
        ${topbar()}
        <main class="main">
          ${state.timedOut ? `<p class="feedback no">${t("timeUp")}</p>` : ""}
          <section class="card score-hero">
            <div class="ring-wrap">
              <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" role="img" aria-label="${t("percent", percent)}">
                <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="10"/>
                <circle cx="${size / 2}" cy="${size / 2}" r="${r}" fill="none" stroke="#0F766E" stroke-width="10"
                  stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${offset}"
                  transform="rotate(-90 ${size / 2} ${size / 2})"/>
                <text x="50%" y="54%" text-anchor="middle" font-size="22" font-weight="800" fill="#14221f" font-family="Cairo, sans-serif">${percent}%</text>
              </svg>
            </div>
            <h2>${t("resultsTitle")}</h2>
            <p class="muted">${t("ofPoints", got, total)}</p>
          </section>
          <h3 class="screen-title" style="margin-top:22px">${t("scorecard")}</h3>
          <div class="gaps">${gapHtml}</div>
          <section class="parent-card">
            <h3>${t("parentTitle")}</h3>
            <p class="parent-block" lang="ar" dir="rtl">${summary.ar}</p>
            <p class="parent-block" lang="en" dir="ltr">${summary.en}</p>
          </section>
          <div class="actions-row">
            <a class="primary-btn wa-btn" href="${waHref}" target="_blank" rel="noopener">${t("shareWa")}</a>
            <button class="ghost-btn" type="button" data-act="retry">${t("tryAgain")}</button>
          </div>
          <div class="review">
            <h3>${t("review")}</h3>
            ${reviewHtml}
          </div>
        </main>
      </div>`;
    renderMath(app);
  }

  function render() {
    if (!state.bank) {
      app.innerHTML = `<div class="boot">${t("loading")}</div>`;
      return;
    }
    document.title = `${t("brand")} — ${bi(state.bank.meta.title)}`;
    if (state.view === "home") renderHome();
    else if (state.view === "quiz") renderQuiz();
    else renderResults();
  }

  app.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) {
      setLang(langBtn.getAttribute("data-lang"));
      return;
    }
    const gradeBtn = e.target.closest("[data-grade]");
    if (gradeBtn && !gradeBtn.disabled) {
      const gid = Number(gradeBtn.getAttribute("data-grade"));
      state.selectedGrade = gid;
      localStorage.setItem("mutqin-grade", String(gid));
      const g = currentGrade();
      const first = g && g.banks && g.banks[0];
      if (first && first.id !== state.selectedBankId) {
        loadBankEntry(first).catch((err) => console.error(err));
      } else {
        render();
      }
      return;
    }
    const bankBtn = e.target.closest("[data-bank]");
    if (bankBtn) {
      const id = bankBtn.getAttribute("data-bank");
      const g = currentGrade();
      const entry = ((g && g.banks) || []).find((b) => b.id === id);
      if (entry && entry.id !== state.selectedBankId) {
        loadBankEntry(entry).catch((err) => console.error(err));
      }
      return;
    }
    const modeBtn = e.target.closest("[data-mode]");
    if (modeBtn) {
      state.mode = modeBtn.getAttribute("data-mode");
      render();
      return;
    }
    const act = e.target.closest("[data-act]");
    if (act) {
      const a = act.getAttribute("data-act");
      if (a === "home") {
        stopTimer();
        state.view = "home";
        render();
      } else if (a === "start") startQuiz();
      else if (a === "confirm") confirmAnswer();
      else if (a === "next") goNext();
      else if (a === "retry") {
        state.view = "home";
        render();
      } else if (a === "speak") speakQuestion(currentQuestion());
      else if (a === "solution") {
        state.showSolution = true;
        render();
      }
      return;
    }
    const opt = e.target.closest("[data-option]");
    if (opt && state.view === "quiz") {
      const q = currentQuestion();
      if (state.mode === "practice" && state.graded) return;
      if (!state.answers[q.id]) state.answers[q.id] = {};
      state.answers[q.id].optionId = opt.getAttribute("data-option");
      render();
      return;
    }
    const hint = e.target.closest("[data-hint]");
    if (hint) {
      const level = Number(hint.getAttribute("data-hint"));
      state.hintLevel = Math.max(state.hintLevel, level);
      render();
    }
  });

  async function boot() {
    setLang(state.lang);
    try {
      const manRes = await fetch("data/manifest.json");
      if (!manRes.ok) throw new Error(manRes.status);
      state.manifest = await manRes.json();
      const saved = state.selectedBankId || state.manifest.defaultBankId;
      let entry = null;
      for (const g of state.manifest.grades || []) {
        const found = (g.banks || []).find((b) => b.id === saved);
        if (found) {
          entry = found;
          state.selectedGrade = g.id;
          break;
        }
      }
      if (!entry) {
        const g = (state.manifest.grades || []).find((x) => x.available) || state.manifest.grades[0];
        state.selectedGrade = g.id;
        entry = (g.banks || [])[0];
      }
      await loadBankEntry(entry);
    } catch (err) {
      app.innerHTML = `<div class="boot">${t("loadError")}</div>`;
      console.error(err);
    }
  }

  boot();
})();
