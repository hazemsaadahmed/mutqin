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
      chooseTrack: "اختر المنهج",
      chooseTerm: "اختر الفصل",
      comingSoon: "قريبًا",
      freeBadge: "مجاني",
      start: "ابدأ التدريب",
      practice: "وضع التدريب",
      practiceHint: "١٠٠ سؤال تدريبي مع تلميحات متدرجة وتصحيح فوري.",
      timed: "محاكاة مؤقتة",
      timedHint: (n) => (n ? `محاكاة من ${n} سؤالًا تُختار عشوائيًا من البنك، بوقت محدد. الشرح يظهر في النهاية.` : "اختبار كامل بوقت محدد. الشرح يظهر في النهاية."),
      hundredPractice: "١٠٠ سؤال تدريبي لكل مادة",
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
      leadTitle: "اعرض التقرير المفصّل لولي الأمر",
      leadIntro: "ظهرت نتيجتك أعلاه. أكمل هذه البيانات القصيرة لفتح بطاقة فجوات المهارات، ومراجعة الإجابات، وملخص يمكن مشاركته عبر واتساب.",
      leadName: "اسم ولي الأمر",
      leadWhatsapp: "رقم واتساب",
      leadWhatsappHint: "يبدأ عادة بـ 5، تسعة أرقام بعد مفتاح +966.",
      leadGrade: "الصف",
      leadCity: "المدينة",
      leadCityOther: "المدينة (إن اخترت أخرى)",
      leadEmail: "البريد الإلكتروني (اختياري)",
      leadConsent: "أوافق على أن تتواصل معي مُتقِن عبر واتساب بشأن حزم الدراسة.",
      leadPrivacy: "نستخدم هذه البيانات للتواصل حول نتيجة التشخيص وحزم التدريب. لا نبيع بياناتك، وتُحفظ في سجل خاص لدى مُتقِن.",
      leadSubmit: "عرض التقرير المفصّل",
      leadSending: "جارٍ الحفظ…",
      leadErrName: "اكتب اسم ولي الأمر.",
      leadErrPhone: "أدخل رقم واتساب سعودي صحيحًا (مثال: 5xxxxxxxx).",
      leadErrGrade: "اختر الصف.",
      leadErrCity: "اختر المدينة أو اكتب اسمها.",
      leadErrConsent: "يلزم الموافقة على التواصل عبر واتساب للمتابعة.",
      leadErrEmail: "صيغة البريد غير صحيحة.",
      cityOther: "أخرى",
      mute: "كتم الصوت",
      unmute: "تشغيل الصوت",
      xpLabel: "نقاط",
      streakLabel: "سلسلة",
      dayStreak: (n) => `${n} يوم`,
      questionsLabel: (n) => `${n} أسئلة`,
      celebrateTitle: "أحسنت!",
      celebratePerfect: "إتقان تام",
      celebrateGood: "تقدم ممتاز",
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
      chooseTrack: "Choose a curriculum",
      chooseTerm: "Choose a term",
      comingSoon: "Coming soon",
      freeBadge: "Free",
      start: "Start practice",
      practice: "Practice mode",
      practiceHint: "100 practice questions with stepped hints and instant feedback.",
      timed: "Timed simulation",
      timedHint: (n) => (n ? `A timed mock of ${n} questions drawn at random from the bank. Explanations appear at the end.` : "A full timed run. Explanations appear at the end."),
      hundredPractice: "100 practice questions per subject",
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
      leadTitle: "Unlock the detailed parent report",
      leadIntro: "Your score is above. Fill in this short form to open the skill-gap scorecard, the answer review, and a summary you can share on WhatsApp.",
      leadName: "Parent's name",
      leadWhatsapp: "WhatsApp number",
      leadWhatsappHint: "Usually starts with 5 — nine digits after the +966 country code.",
      leadGrade: "Grade",
      leadCity: "City",
      leadCityOther: "City name (if you chose Other)",
      leadEmail: "Email (optional)",
      leadConsent: "I agree Mutqin may contact me on WhatsApp about study packs.",
      leadPrivacy: "We use this information to follow up on the diagnostic and study packs. We do not sell your data; it is kept in Mutqin's private record.",
      leadSubmit: "Show the detailed report",
      leadSending: "Saving…",
      leadErrName: "Enter the parent's name.",
      leadErrPhone: "Enter a valid Saudi WhatsApp number (for example 5xxxxxxxx).",
      leadErrGrade: "Choose a grade.",
      leadErrCity: "Choose a city, or type its name.",
      leadErrConsent: "Consent to WhatsApp contact is required to continue.",
      leadErrEmail: "That email address does not look valid.",
      cityOther: "Other",
      mute: "Mute sound",
      unmute: "Sound on",
      xpLabel: "XP",
      streakLabel: "Streak",
      dayStreak: (n) => (n === 1 ? "1 day" : `${n} days`),
      questionsLabel: (n) => (n === 1 ? "1 question" : `${n} questions`),
      celebrateTitle: "Well done!",
      celebratePerfect: "Perfect mastery",
      celebrateGood: "Great progress",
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
    leadUnlocked: false,
    leadError: "",
    leadSending: false,
    leadResent: false,
    leadCityOther: "",
    lastView: null,
    bonusXp: 0,
    celebrate: false,
    quizSet: null,
  };

  const app = document.getElementById("app");

  function t(key, ...args) {
    const table = I18N[state.lang] || I18N.ar;
    const val = table[key];
    return typeof val === "function" ? val(...args) : val;
  }

  function isolateLtrRuns(text) {
    // Keep English words and phrases in logical LTR order inside Arabic UI.
    return String(text).replace(
      /[A-Za-z0-9](?:[A-Za-z0-9'’.,\/:\_+\-?!]|[ \u00A0]+(?=[A-Za-z0-9]))*/g,
      (run) => "\u2066" + run + "\u2069"
    );
  }

  function bi(obj) {
    if (!obj || typeof obj !== "object") return obj || "";
    const raw = obj[state.lang] || obj.ar || obj.en || "";
    if (state.lang === "ar" && typeof raw === "string") return isolateLtrRuns(raw);
    return raw;
  }

  function escapeHtml(s) {
    return String(s || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function wrapLtrHtml(text) {
    const re = /[A-Za-z0-9](?:[A-Za-z0-9'’.,\/:_+\-?!]|[ \u00A0]+(?=[A-Za-z0-9]))*/g;
    const s = String(text || "");
    let out = "";
    let last = 0;
    for (const m of s.matchAll(re)) {
      out += escapeHtml(s.slice(last, m.index));
      out += `<span dir="ltr" class="ltr-run">${escapeHtml(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    out += escapeHtml(s.slice(last));
    return out;
  }

  function biHtml(obj) {
    if (!obj || typeof obj !== "object") return escapeHtml(obj || "");
    const raw = obj[state.lang] || obj.ar || obj.en || "";
    if (typeof raw !== "string") return "";
    if (state.lang === "ar") return wrapLtrHtml(raw);
    return escapeHtml(raw);
  }

  function imageTag(img, className) {
    if (!img || !img.src) return "";
    const src = escapeAttr(img.src);
    const alt = escapeAttr(bi(img.alt) || "");
    return `<img class="${className}" src="${src}" alt="${alt}" loading="lazy" decoding="async">`;
  }

  function figureHtml(img, className) {
    if (!img || !img.src) return "";
    return `<figure class="${className}">${imageTag(img, className + "__img")}</figure>`;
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

  function langToggle() {
    return `<div class="lang-toggle" role="group" aria-label="Language">
      <button type="button" data-lang="ar" aria-pressed="${state.lang === "ar"}">${t("langAr")}</button>
      <button type="button" data-lang="en" aria-pressed="${state.lang === "en"}">${t("langEn")}</button>
    </div>`;
  }

  function muteButton(onDark) {
    const xp = window.MutqinExperience;
    const muted = xp ? xp.isMuted() : false;
    const cls = onDark ? "icon-btn icon-btn-on-dark" : "icon-btn";
    const label = muted ? t("unmute") : t("mute");
    const icon = muted
      ? `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 10v4h3.5L14 18V6l-5.5 4H5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m16 10 5 5M21 10l-5 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`
      : `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 10v4h3.5L14 18V6l-5.5 4H5Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M17 9.5a4.5 4.5 0 0 1 0 5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M19.2 7.5a7 7 0 0 1 0 9" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`;
    return `<button class="${cls}" type="button" data-act="mute" aria-pressed="${muted}" aria-label="${label}" title="${label}">${icon}</button>`;
  }

  function statPills() {
    const xp = window.MutqinExperience ? MutqinExperience.getXp() : 0;
    const streak = window.MutqinExperience ? MutqinExperience.getStreak() : 0;
    return `<div class="hero-stats">
      <span class="stat-pill" title="${t("streakLabel")}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3c3 4 1.6 6.6 1.6 9a4.4 4.4 0 1 1-8.8 0c0-3.6 2.6-6 7.2-9Z" fill="#14B8A6"/><path d="M10.4 16.2c.4 1.5 1.5 2.3 2.5 2.3" stroke="#FEF3C7" stroke-width="1.5" stroke-linecap="round"/></svg>
        <span class="lbl">${t("streakLabel")}</span> ${t("dayStreak", streak)}
      </span>
      <span class="stat-pill" title="${t("xpLabel")}">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3.5 14.6 9l6 .6-4.5 4 1.3 5.9L12 16.8 6.6 19.5 7.9 13.6 3.4 9.6l6-.6L12 3.5Z" fill="#FEF3C7" stroke="#B45309" stroke-width="1.2" stroke-linejoin="round"/></svg>
        <span class="lbl">${t("xpLabel")}</span> ${xp}
      </span>
    </div>`;
  }

  function heroArt() {
    return `<svg class="hero-art" viewBox="0 0 280 200" fill="none" aria-hidden="true">
      <circle cx="200" cy="90" r="72" stroke="#14B8A6" stroke-opacity="0.35" stroke-width="2"/>
      <circle cx="200" cy="90" r="48" stroke="#14B8A6" stroke-opacity="0.25" stroke-width="2"/>
      <path d="M40 150c30-40 70-44 110-18" stroke="#1D4ED8" stroke-opacity="0.35" stroke-width="2" stroke-linecap="round"/>
      <circle cx="86" cy="108" r="5" fill="#14B8A6"/>
      <circle cx="148" cy="126" r="4" fill="#FEF3C7"/>
      <circle cx="230" cy="48" r="6" fill="#14B8A6" fill-opacity="0.7"/>
    </svg>`;
  }

  function subjectIcon(subject) {
    const icons = {
      diagnostic: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><circle cx="11" cy="11" r="6.5" stroke="#fff" stroke-width="1.8"/><path d="m16 16 4 4" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="11" cy="11" r="2" fill="#fff"/></svg>`,
      math: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19V6M5 19h14" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/><path d="M7 15c2.2-6 5.2-8 10-10" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="15.2" cy="7.2" r="1.3" fill="#fff"/></svg>`,
      science: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3h6M10 3v5.2L5.8 18a3.2 3.2 0 0 0 2.8 4.6h6.8a3.2 3.2 0 0 0 2.8-4.6L14 8.2V3" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M8.5 14h7" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      arabic: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 19V6.5A2.5 2.5 0 0 1 7.5 4H19v12.5A2.5 2.5 0 0 1 16.5 19H5Z" stroke="#fff" stroke-width="1.8"/><path d="M9 9.5h6M9 13h4" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/></svg>`,
      english: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 7.5h9a3 3 0 0 1 3 3V16H8a3 3 0 0 1-3-3V7.5Z" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/><path d="M10 19h9a0 0 0 0 0 0 0v-6" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><circle cx="9.5" cy="11.5" r="1" fill="#fff"/><circle cx="12.5" cy="11.5" r="1" fill="#fff"/></svg>`,
    };
    const key = icons[subject] ? subject : "diagnostic";
    return `<span class="subject-icon ${key}">${icons[key]}</span>`;
  }

  function progressRing(pct, label, size, radius, track, fgClass) {
    const s = size || 48;
    const r = radius || 18;
    const c = 2 * Math.PI * r;
    const offset = c - (Math.max(0, Math.min(100, pct)) / 100) * c;
    const mid = s / 2;
    return `<div class="progress-ring" style="width:${s}px;height:${s}px">
      <svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}" aria-hidden="true">
        <circle cx="${mid}" cy="${mid}" r="${r}" fill="none" stroke="${track || "rgba(255,255,255,0.2)"}" stroke-width="${s > 80 ? 10 : 5}"/>
        <circle class="${fgClass || "ring-fg"}" cx="${mid}" cy="${mid}" r="${r}" fill="none" stroke-width="${s > 80 ? 10 : 5}" stroke-linecap="round"
          stroke-dasharray="${c}" stroke-dashoffset="${offset}" transform="rotate(-90 ${mid} ${mid})"/>
      </svg>
      <span class="ring-label">${label}</span>
    </div>`;
  }

  function svgMark() {
    return `<img class="mark" src="brand/mark.svg" width="36" height="36" alt="">`;
  }

  function topbar(extra = "") {
    return `
      <header class="topbar">
        <button class="brand" type="button" data-act="home">${svgMark()}
          <span><span class="brand-name">${t("brand")}</span></span>
        </button>
        ${extra || ""}
        <div class="top-actions">
          ${muteButton(true)}
          ${langToggle()}
        </div>
      </header>`;
  }


  function shuffled(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function sampleQuiz(all, n) {
    if (!all.length) return [];
    if (all.length <= n) return shuffled(all);
    const want = {
      easy: Math.round(n * 0.3),
      medium: Math.round(n * 0.5),
      hard: Math.round(n * 0.2),
    };
    let sum = want.easy + want.medium + want.hard;
    if (sum > n) want.medium -= sum - n;
    if (sum < n) want.medium += n - sum;
    const buckets = { easy: [], medium: [], hard: [] };
    all.forEach((q) => {
      const key = buckets[q.difficulty] ? q.difficulty : "medium";
      buckets[key].push(q);
    });
    ["easy", "medium", "hard"].forEach((k) => { buckets[k] = shuffled(buckets[k]); });
    const picked = [];
    const leftover = [];
    ["easy", "medium", "hard"].forEach((k) => {
      picked.push.apply(picked, buckets[k].slice(0, want[k]));
      leftover.push.apply(leftover, buckets[k].slice(want[k]));
    });
    const rest = shuffled(leftover);
    while (picked.length < n && rest.length) picked.push(rest.shift());
    return shuffled(picked).slice(0, n);
  }

  function questions() {
    const all = (state.bank && state.bank.questions) || [];
    if ((state.view === "quiz" || state.view === "results") && Array.isArray(state.quizSet) && state.quizSet.length) {
      return state.quizSet;
    }
    return all;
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
    if (window.MutqinTelemetry && state.view === "quiz") {
      MutqinTelemetry.quizDropoff(state.index);
    }
    state.view = "quiz";
    state.index = 0;
    state.answers = {};
    state.hintLevel = 0;
    state.showSolution = false;
    state.graded = false;
    state.leadUnlocked = false;
    state.leadError = "";
    state.leadResent = false;
    state.startedAt = Date.now();
    const all = (state.bank && state.bank.questions) || [];
    if (state.mode === "timed") {
      const cap = (state.bank.settings && state.bank.settings.timedSampleSize) || all.length;
      state.quizSet = sampleQuiz(all, Math.min(cap, all.length));
    } else {
      state.quizSet = all.slice();
    }
    const total = (state.bank.settings && state.bank.settings.timedDefaultSeconds) || 480;
    state.remaining = state.mode === "timed" ? total : null;
    if (state.mode === "timed") startTimer();
    else stopTimer();
    if (window.MutqinTelemetry) MutqinTelemetry.quizStart(state.bank && state.bank.bankId);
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
    if (window.MutqinTelemetry) {
      MutqinTelemetry.questionAnswered(state.index, q.id, rec.correct);
    }
    if (window.MutqinExperience) {
      if (rec.correct) {
        MutqinExperience.play("correct");
        state.bonusXp = (state.bonusXp || 0) + 5;
        MutqinExperience.addXp(5);
      } else {
        MutqinExperience.play("wrong");
      }
    }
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
    const { got, total, percent } = score();
    let bonus = got * 10;
    if (percent >= 80) bonus += 25;
    if (percent === 100) bonus += 25;
    state.bonusXp = (state.bonusXp || 0) + bonus;
    state.celebrate = percent >= 80;
    if (window.MutqinExperience) {
      MutqinExperience.addXp(bonus);
      MutqinExperience.checkInStreak();
      MutqinExperience.play("complete");
    }
    if (window.MutqinTelemetry) {
      MutqinTelemetry.quizComplete(Math.max(0, questions().length - 1));
    }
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
    if (window.MutqinTelemetry) MutqinTelemetry.setBank(state.bank.bankId || entry.id);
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
        return `<button type="button" class="pick" data-grade="${g.id}" aria-pressed="${on}" ${disabled ? "disabled" : ""}>${biHtml(g.label)}${disabled ? ` <small>${t("comingSoon")}</small>` : ""}</button>`;
      })
      .join("");
    const banks = (grade && grade.banks) || [];
    const groups = groupBanks(banks);
    const current = currentBankEntry() || {};
    const bankBtns = groups
      .map((group) => {
        const multi = group.banks.length > 1;
        const on = group.banks.some((b) => b.id === state.selectedBankId);
        const lead = on ? group.banks.find((b) => b.id === state.selectedBankId) : group.banks[0];
        const free = lead.free ? `<span class="free-badge">${t("freeBadge")}</span>` : "";
        const count = lead.questionCount || 0;
        const featured = lead.free || lead.subject === "diagnostic" ? " is-featured" : "";
        const label = multi ? subjectGroupLabel(lead.subject) : biHtml(lead.label);
        const bankAttr = multi ? `data-subject="${lead.subject}"` : `data-bank="${lead.id}"`;
        return `<button type="button" class="subject-card${featured}" ${bankAttr} aria-pressed="${on}">
          ${subjectIcon(lead.subject)}
          <span class="subject-copy"><strong>${label}</strong>${free}<span class="subject-meta">${t("questionsLabel", count)}</span></span>
          <span class="pick-count">${count}</span>
        </button>`;
      })
      .join("");
    const trackGroup = groups.find((g) => g.banks.some((b) => b.id === state.selectedBankId) && g.banks.length > 1);
    let trackRow = "";
    if (trackGroup) {
      const tracks = [];
      const seen = new Set();
      for (const b of trackGroup.banks) {
        const tid = b.track || b.id;
        if (seen.has(tid)) continue;
        seen.add(tid);
        tracks.push({
          id: tid,
          label: b.trackLabel || b.label,
          banks: trackGroup.banks.filter((x) => (x.track || x.id) === tid),
        });
      }
      const currentTrack = current.track || current.id;
      const termBanks = trackGroup.banks.filter((b) => (b.track || b.id) === currentTrack);
      const showTracks = tracks.length > 1;
      const showTerms = termBanks.length > 1;
      const trackBtns = showTracks
        ? `<p class="picker-label">${t("chooseTrack")}</p>
        <div class="pick-row tracks">${tracks
          .map((tr) => {
            const on = tr.id === currentTrack;
            return `<button type="button" class="pick" data-track="${tr.id}" data-subject-track="${trackGroup.banks[0].subject}" aria-pressed="${on}">${biHtml(tr.label)}</button>`;
          })
          .join("")}</div>`
        : "";
      const termBtns = showTerms
        ? `<p class="picker-label">${t("chooseTerm")}</p>
        <div class="pick-row terms">${termBanks
          .map((b) => {
            const on = b.id === state.selectedBankId;
            const label = b.termLabel || (b.term === 2
              ? { ar: "الفصل الثاني", en: "Term 2" }
              : b.term === 1
                ? { ar: "الفصل الأول", en: "Term 1" }
                : b.label);
            return `<button type="button" class="pick" data-bank="${b.id}" aria-pressed="${on}">${biHtml(label)}</button>`;
          })
          .join("")}</div>`
        : (!showTracks
            ? `<p class="picker-label">${t("chooseTrack")}</p>
        <div class="pick-row tracks">${trackGroup.banks
          .map((b) => {
            const on = b.id === state.selectedBankId;
            const label = biHtml(b.trackLabel || b.label);
            return `<button type="button" class="pick" data-bank="${b.id}" aria-pressed="${on}">${label}</button>`;
          })
          .join("")}</div>`
            : "");
      trackRow = `${trackBtns}${termBtns}`;
    }
    const note = grade && grade.available === false && grade.note ? `<p class="picker-note">${biHtml(grade.note)}</p>` : "";
    return `
      <div class="picker">
        <p class="picker-label">${t("chooseGrade")}</p>
        <div class="pick-row grades">${gradeBtns}</div>
        <p class="picker-label">${t("chooseSubject")}</p>
        <div class="pick-row subjects">${bankBtns || note}</div>
        ${trackRow}
        ${note && banks.length ? note : ""}
      </div>`;
  }

  function groupBanks(banks) {
    const groups = [];
    const bySubject = new Map();
    for (const b of banks) {
      if (!b.track && !b.trackLabel) {
        groups.push({ subject: b.subject, banks: [b] });
        continue;
      }
      if (!bySubject.has(b.subject)) {
        const g = { subject: b.subject, banks: [] };
        bySubject.set(b.subject, g);
        groups.push(g);
      }
      bySubject.get(b.subject).banks.push(b);
    }
    return groups;
  }

  function subjectGroupLabel(subject) {
    const labels = {
      english: { ar: "الإنجليزية", en: "English" },
      math: { ar: "الرياضيات", en: "Mathematics" },
      science: { ar: "العلوم", en: "Science" },
      arabic: { ar: "لغتي", en: "Arabic" },
      diagnostic: { ar: "تشخيص مختلط (مجاني)", en: "Mixed diagnostic (free)" },
    };
    return biHtml(labels[subject] || { ar: subject, en: subject });
  }

  function renderHome() {
    const m = state.bank.meta;
    app.innerHTML = `
      <div class="app-shell">
        <header class="hero-header">
          <div class="hero-top">
            <button class="brand" type="button" data-act="home">${svgMark()}
              <span><span class="brand-name">${t("brand")}</span><span class="brand-sub">${t("brandSub")}</span></span>
            </button>
            <div class="top-actions">
              ${muteButton(true)}
              ${langToggle()}
            </div>
          </div>
          ${statPills()}
          <p class="hero-tagline">${t("brandSub")}</p>
          ${heroArt()}
        </header>
        <main class="main is-home">
          <p class="eyebrow">${t("brand")}</p>
          <h1 class="screen-title">${biHtml(m.title)}</h1>
          <p class="lede">${biHtml(m.description || m.subtitle)}</p>
          ${renderPicker()}
          <div class="mode-grid">
            <button class="mode" type="button" data-mode="practice" aria-pressed="${state.mode === "practice"}">
              <strong>${t("practice")}</strong><span>${t("practiceHint")}</span>
            </button>
            <button class="mode" type="button" data-mode="timed" aria-pressed="${state.mode === "timed"}">
              <strong>${t("timed")}</strong><span>${t("timedHint", Math.min((state.bank.settings && state.bank.settings.timedSampleSize) || questions().length, questions().length))}</span>
            </button>
          </div>
          <button class="primary-btn" type="button" data-act="start">${t("start")}</button>
          <div class="meta-row">
            <span class="chip">${biHtml(m.gradeLabel)}</span>
            <span class="chip">${biHtml(m.subjectLabel)}</span>
            <span class="chip year-chip" dir="ltr">${t("yearChip")}</span>
            <span class="chip">${t("questionsLabel", questions().length)}</span>
          </div>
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
            ? `<div class="trap"><strong>${t("trapWhy")}</strong><div class="mix-text" dir="auto">${biHtml(opt.trapExplanation)}</div></div>`
            : "";
        const optImg = opt.image && opt.image.src ? imageTag(opt.image, "opt-image") : "";
        return `<button class="${cls}" type="button" data-option="${opt.id}" ${locked && practice ? "disabled" : ""}>
          <span class="letter">${optionLetter(idx)}</span>
          <span class="opt-body">${optImg}<span class="opt-copy"><span class="opt-text" dir="auto">${biHtml(opt.text)}</span>${trap}</span></span>
        </button>`;
      })
      .join("");
    const hasOptImgs = (q.options || []).some((o) => o.image && o.image.src);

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
      .map((h) => `<div class="hint-panel"><strong>${t("hint", h.level)}</strong><div class="mix-text" dir="auto">${biHtml(h.text)}</div></div>`)
      .join("");
    const solutionPanel =
      practice && (state.showSolution || (state.graded && state.showSolution))
        ? `<div class="solution-panel"><strong>${t("solution")}</strong><div class="mix-text" dir="auto">${biHtml(q.workedSolution).replace(/\n/g, "<br>")}</div>${state.graded ? "" : figureHtml(q.explainImage, "explain-figure")}</div>`
        : "";
    const stemImage = figureHtml(q.image, "q-figure");
    const explainAfterGrade = practice && state.graded ? figureHtml(q.explainImage, "explain-figure") : "";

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

    const ring = progressRing(pct, `${i}/${n}`);
    app.innerHTML = `
      <div class="app-shell">
        ${topbar(`<div class="quiz-top">${ring}${timerHtml}</div>`)}
        <main class="main">
          <div class="progress-wrap">
            <div class="progress-top"><span>${t("questionOf", i, n)}</span></div>
          </div>
          <article class="card q-card">
            ${outcome ? `<div class="outcome-tag">${biHtml(outcome.label)}</div>` : ""}
            <div class="q-tools">
              <button class="icon-btn" type="button" data-act="speak" title="${t("listen")}" aria-label="${t("listen")}">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path d="M4 10v4h4l5 4V6l-5 4H4Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/>
                  <path d="M16.2 8.5a4.5 4.5 0 0 1 0 7" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
                </svg>
              </button>
            </div>
            <p class="stem">${biHtml(q.stem)}</p>
            ${stemImage}
            <div class="options${hasOptImgs ? " has-pictures" : ""}">${optionsHtml}</div>
            ${explainAfterGrade}
            ${practice ? `<div class="hints"><div class="hint-row">${hintBtns}</div>${hintPanels}${solutionPanel}</div>` : ""}
            ${feedback}
          </article>
          <div class="footer-actions">${action}</div>
        </main>
      </div>`;
    renderMath(app);
    if (state.mode === "practice") {
      const footer = app.querySelector(".footer-actions");
      const fh = footer ? footer.getBoundingClientRect().height : 96;
      const limit = window.innerHeight - fh - 12;
      const anchor = app.querySelector(".feedback") || app.querySelector(".solution-panel") || app.querySelector(".hint-panel:last-of-type");
      const keep = app.querySelector(".option.wrong") || app.querySelector(".trap") || app.querySelector(".option.correct") || app.querySelector(".q-card");
      if (anchor) {
        const need = anchor.getBoundingClientRect().bottom - limit;
        if (need > 0) {
          let dy = need;
          if (keep) {
            const topbar = app.querySelector(".topbar");
            const minTop = (topbar ? topbar.getBoundingClientRect().bottom : 56) + 8;
            dy = Math.min(dy, Math.max(0, keep.getBoundingClientRect().top - minTop));
          }
          if (dy > 0) window.scrollBy({ top: dy, left: 0, behavior: "instant" });
        }
      }
    }
  }

  const CITIES = [
    { id: "riyadh", ar: "الرياض", en: "Riyadh" },
    { id: "jeddah", ar: "جدة", en: "Jeddah" },
    { id: "makkah", ar: "مكة المكرمة", en: "Makkah" },
    { id: "madinah", ar: "المدينة المنورة", en: "Madinah" },
    { id: "dammam", ar: "الدمام", en: "Dammam" },
    { id: "khobar", ar: "الخبر", en: "Khobar" },
    { id: "dhahran", ar: "الظهران", en: "Dhahran" },
    { id: "ahsa", ar: "الأحساء", en: "Al-Ahsa" },
    { id: "taif", ar: "الطائف", en: "Taif" },
    { id: "abha", ar: "أبها", en: "Abha" },
    { id: "khamis", ar: "خميس مشيط", en: "Khamis Mushait" },
    { id: "tabuk", ar: "تبوك", en: "Tabuk" },
    { id: "hail", ar: "حائل", en: "Hail" },
    { id: "buraydah", ar: "بريدة", en: "Buraydah" },
    { id: "unayzah", ar: "عنيزة", en: "Unayzah" },
    { id: "najran", ar: "نجران", en: "Najran" },
    { id: "jazan", ar: "جازان", en: "Jazan" },
    { id: "yanbu", ar: "ينبع", en: "Yanbu" },
    { id: "jubail", ar: "الجبيل", en: "Jubail" },
    { id: "qatif", ar: "القطيف", en: "Qatif" },
    { id: "sakaka", ar: "سكاكا", en: "Sakaka" },
    { id: "arar", ar: "عرعر", en: "Arar" },
    { id: "other", ar: "أخرى", en: "Other" },
  ];

  const GRADE_OPTIONS = [
    { id: "3", ar: "الصف الثالث الابتدائي", en: "Grade 3" },
    { id: "4", ar: "الصف الرابع الابتدائي", en: "Grade 4" },
    { id: "5", ar: "الصف الخامس الابتدائي", en: "Grade 5" },
    { id: "6", ar: "الصف السادس الابتدائي", en: "Grade 6" },
    { id: "7", ar: "الصف الأول المتوسط", en: "Grade 7 (1st Intermediate)" },
    { id: "8", ar: "الصف الثاني المتوسط", en: "Grade 8 (2nd Intermediate)" },
    { id: "9", ar: "الصف الثالث المتوسط", en: "Grade 9 (3rd Intermediate)" },
  ];

  function isDiagnosticBank() {
    const bank = state.bank || {};
    const id = bank.bankId || "";
    const subject = (bank.meta && bank.meta.subject) || "";
    return subject === "diagnostic" || /diagnostic/i.test(id);
  }

  function normalizeWhatsapp(raw) {
    const digits = String(raw || "").replace(/[^\d]/g, "");
    let rest = digits;
    if (rest.startsWith("00966")) rest = rest.slice(5);
    else if (rest.startsWith("966")) rest = rest.slice(3);
    if (rest.startsWith("0")) rest = rest.slice(1);
    return rest;
  }

  function formatWhatsapp(rest) {
    return "+966" + rest;
  }

  function validateLead(fields) {
    if (!fields.parent_name || fields.parent_name.trim().length < 2) return t("leadErrName");
    const phone = normalizeWhatsapp(fields.whatsapp_local);
    if (!/^5\d{8}$/.test(phone)) return t("leadErrPhone");
    if (!fields.grade) return t("leadErrGrade");
    if (!fields.city) return t("leadErrCity");
    if (fields.city_id === "other") {
      if (!fields.city_other || !fields.city_other.trim()) return t("leadErrCity");
    }
    if (fields.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) return t("leadErrEmail");
    if (!fields.consent) return t("leadErrConsent");
    return "";
  }

  function cityLabel(id) {
    const row = CITIES.find((c) => c.id === id);
    return row ? (state.lang === "ar" ? row.ar : row.en) : id;
  }

  function leadSnapshot() {
    const { got, total, percent } = score();
    const gaps = scorecard();
    const strong_ar = gaps.filter((g) => g.correct === g.total).map((g) => g.outcome.label.ar);
    const strong_en = gaps.filter((g) => g.correct === g.total).map((g) => g.outcome.label.en);
    const weak_ar = gaps.filter((g) => g.correct < g.total).map((g) => g.outcome.label.ar);
    const weak_en = gaps.filter((g) => g.correct < g.total).map((g) => g.outcome.label.en);
    return {
      bank_id: (state.bank && state.bank.bankId) || "",
      score: got,
      total,
      percent,
      strong_skills_ar: strong_ar,
      strong_skills_en: strong_en,
      weak_skills_ar: weak_ar,
      weak_skills_en: weak_en,
      lang: state.lang,
    };
  }

  function maybeResendSavedLead() {
    if (!isDiagnosticBank() || state.leadResent || !window.MutqinTelemetry) return;
    const saved = MutqinTelemetry.savedLead();
    if (!saved) return;
    state.leadResent = true;
    state.leadUnlocked = true;
    MutqinTelemetry.submitLead(Object.assign({}, saved, leadSnapshot(), { consent: true }));
  }

  function readLeadForm() {
    const root = document.getElementById("lead-form");
    if (!root) return null;
    const val = (name) => {
      const el = root.querySelector(`[name="${name}"]`);
      if (!el) return "";
      if (el.type === "checkbox") return el.checked;
      return el.value;
    };
    return {
      parent_name: val("parent_name"),
      whatsapp_local: val("whatsapp_local"),
      email: val("email"),
      grade: val("grade"),
      city: val("city"),
      city_id: val("city"),
      city_other: val("city_other"),
      consent: !!val("consent"),
    };
  }

  function submitLeadForm() {
    const fields = readLeadForm();
    if (!fields) return;
    const err = validateLead(fields);
    if (err) {
      state.leadError = err;
      state.leadCityOther = (fields.city_id === "other") ? fields.city_other : "";
      render();
      return;
    }
    const phone = formatWhatsapp(normalizeWhatsapp(fields.whatsapp_local));
    const cityRow = CITIES.find((c) => c.id === fields.city_id);
    const city = fields.city_id === "other" ? fields.city_other.trim() : (cityRow ? cityRow.ar : fields.city_id);
    const payload = Object.assign(leadSnapshot(), {
      parent_name: fields.parent_name.trim(),
      whatsapp: phone,
      email: (fields.email || "").trim(),
      grade: fields.grade,
      city,
      consent: true,
    });
    state.leadSending = true;
    state.leadError = "";
    render();
    if (window.MutqinTelemetry) MutqinTelemetry.submitLead(payload);
    state.leadSending = false;
    state.leadUnlocked = true;
    state.leadResent = true;
    render();
    const report = document.getElementById("detailed-report");
    if (report) report.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function escapeAttr(s) {
    return String(s || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
  }

  function leadFormHtml() {
    const saved = window.MutqinTelemetry ? MutqinTelemetry.savedLead() : null;
    const defaultGrade = String(state.selectedGrade || 6);
    const gradeOpts = GRADE_OPTIONS.map((g) => {
      const label = state.lang === "ar" ? g.ar : g.en;
      const sel = g.id === defaultGrade ? " selected" : "";
      return `<option value="${g.id}"${sel}>${label}</option>`;
    }).join("");
    const cityOpts = [`<option value="">${t("leadCity")}</option>`]
      .concat(CITIES.map((c) => `<option value="${c.id}">${state.lang === "ar" ? c.ar : c.en}</option>`))
      .join("");
    const otherOpen = state.leadCityOther ? "block" : "none";
    const err = state.leadError ? `<p class="form-error" role="alert">${state.leadError}</p>` : "";
    const nameVal = saved && saved.parent_name ? saved.parent_name : "";
    const phoneVal = saved && saved.whatsapp ? normalizeWhatsapp(saved.whatsapp) : "";
    const emailVal = saved && saved.email ? saved.email : "";
    return `<form class="card lead-card" id="lead-form" novalidate>
      <h3>${t("leadTitle")}</h3>
      <p class="lede">${t("leadIntro")}</p>
      ${err}
      <label class="field">
        <span>${t("leadName")}</span>
        <input type="text" name="parent_name" autocomplete="name" value="${escapeAttr(nameVal)}">
      </label>
      <label class="field">
        <span>${t("leadWhatsapp")}</span>
        <div class="phone-row">
          <span class="phone-prefix" dir="ltr">+966</span>
          <input type="tel" name="whatsapp_local" inputmode="numeric" autocomplete="tel-national" placeholder="5xxxxxxxx" dir="ltr" value="${escapeAttr(phoneVal)}">
        </div>
        <small class="field-hint">${t("leadWhatsappHint")}</small>
      </label>
      <label class="field">
        <span>${t("leadGrade")}</span>
        <select name="grade">${gradeOpts}</select>
      </label>
      <label class="field">
        <span>${t("leadCity")}</span>
        <select name="city">${cityOpts}</select>
      </label>
      <label class="field city-other" style="display:${otherOpen}">
        <span>${t("leadCityOther")}</span>
        <input type="text" name="city_other" value="${escapeAttr(state.leadCityOther || "")}">
      </label>
      <label class="field">
        <span>${t("leadEmail")}</span>
        <input type="email" name="email" autocomplete="email" dir="ltr" value="${escapeAttr(emailVal)}">
      </label>
      <label class="consent">
        <input type="checkbox" name="consent">
        <span>${t("leadConsent")}</span>
      </label>
      <p class="privacy-note">${t("leadPrivacy")}</p>
      <button class="primary-btn" type="submit"${state.leadSending ? " disabled" : ""}>${state.leadSending ? t("leadSending") : t("leadSubmit")}</button>
    </form>`;
  }

  function renderResults() {
    maybeResendSavedLead();
    const { got, total, percent } = score();
    const gaps = scorecard();
    const summary = parentSummary();
    const diagnostic = isDiagnosticBank();
    const unlocked = !diagnostic || state.leadUnlocked || !!(window.MutqinTelemetry && MutqinTelemetry.savedLead());
    const gapHtml = gaps
      .map((g) => {
        const mastered = g.correct === g.total;
        const barPct = g.total ? Math.round((g.correct / g.total) * 100) : 0;
        return `<div class="gap ${mastered ? "mastered" : "practice"}">
          <div><strong>${biHtml(g.outcome.label)}</strong><div class="sub">${g.outcome.chapter ? biHtml(g.outcome.chapter) : ""}</div></div>
          <div>${g.correct}/${g.total}<div class="sub">${mastered ? t("mastered") : t("needsPractice")}</div></div>
          <div class="gap-bar" style="--p:${barPct}%"><i></i></div>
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
            ? `<p class="trap"><strong>${t("trapWhy")}:</strong> ${biHtml(chosen.trapExplanation)}</p>`
            : "";
        return `<article class="review-item">
          <div class="muted">${t("questionOf", idx + 1, questions().length)} — ${status}</div>
          <p class="stem">${biHtml(q.stem)}</p>
          ${figureHtml(q.image, "q-figure q-figure--review")}
          <p>${state.lang === "ar" ? "إجابتك" : "Your answer"}: ${chosen ? biHtml(chosen.text) : "—"}</p>
          <p>${state.lang === "ar" ? "الإجابة الصحيحة" : "Correct answer"}: ${correct ? biHtml(correct.text) : "—"}</p>
          ${traps}
          ${figureHtml(q.explainImage, "explain-figure")}
          <div class="solution-panel"><strong>${t("solution")}.</strong> ${biHtml(q.workedSolution).replace(/\n/g, "<br>")}</div>
        </article>`;
      })
      .join("");

    const waText = encodeURIComponent(`مُتقِن / Mutqin\nرفيق التدريب الذكي والتشخيص التفاعلي للاختبارات\nYour smart practice companion and interactive exam diagnostic\n\n${summary.ar}\n\n${summary.en}`);
    const waHref = `https://wa.me/?text=${waText}`;

    const kicker = percent === 100 ? t("celebratePerfect") : percent >= 80 ? t("celebrateGood") : t("celebrateTitle");
    const ring = progressRing(percent, `${percent}%`, 132, 54, "rgba(255,255,255,0.2)");
    app.innerHTML = `
      <div class="app-shell">
        <header class="results-hero">
          <div class="hero-top">
            <button class="brand" type="button" data-act="home">${svgMark()}
              <span><span class="brand-name">${t("brand")}</span></span>
            </button>
            <div class="top-actions">
              ${muteButton(true)}
              ${langToggle()}
            </div>
          </div>
          ${state.timedOut ? `<p class="feedback no">${t("timeUp")}</p>` : ""}
          <span class="celebrate-kicker">${kicker}</span>
          <div class="ring-wrap" role="img" aria-label="${t("percent", percent)}">${ring}</div>
          <h2>${t("resultsTitle")}</h2>
          <p class="muted">${t("ofPoints", got, total)}</p>
        </header>
        <main class="main">
          ${diagnostic && !unlocked ? leadFormHtml() : ""}
          ${unlocked ? `
          <div id="detailed-report">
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
          </div>` : `<div class="actions-row"><button class="ghost-btn" type="button" data-act="retry">${t("tryAgain")}</button></div>`}
        </main>
      </div>`;
    renderMath(app);
  }

  function afterPaint() {
    const shell = app.querySelector(".app-shell") || app;
    shell.classList.add("screen-enter");
    const viewChanged = state.lastView !== state.view;
    if (viewChanged) window.scrollTo(0, 0);
    if (window.MutqinExperience) {
      MutqinExperience.enterScreen(shell, viewChanged);
      if (state.view === "results" && state.celebrate) {
        MutqinExperience.confetti(app.querySelector(".results-hero") || shell);
        state.celebrate = false;
      }
      if (state.bonusXp) {
        MutqinExperience.toastXp(state.bonusXp);
        state.bonusXp = 0;
      }
    }
    state.lastView = state.view;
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
    afterPaint();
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
    const subjectBtn = e.target.closest("[data-subject]");
    if (subjectBtn) {
      const subject = subjectBtn.getAttribute("data-subject");
      const g = currentGrade();
      const group = ((g && g.banks) || []).filter((b) => b.subject === subject);
      const already = group.find((b) => b.id === state.selectedBankId);
      const remembered = localStorage.getItem(`mutqin-track-${state.selectedGrade}-${subject}`);
      const entry = already || group.find((b) => b.track === remembered || b.id === remembered) || group[0];
      if (entry && entry.id !== state.selectedBankId) {
        loadBankEntry(entry).catch((err) => console.error(err));
      }
      return;
    }
    const trackBtn = e.target.closest("[data-track]");
    if (trackBtn) {
      const track = trackBtn.getAttribute("data-track");
      const subject = trackBtn.getAttribute("data-subject-track");
      const g = currentGrade();
      const group = ((g && g.banks) || []).filter((b) => b.subject === subject && (b.track || b.id) === track);
      const remembered = localStorage.getItem(`mutqin-term-${state.selectedGrade}-${subject}-${track}`);
      const entry = group.find((b) => b.id === remembered) || group[0];
      if (entry) {
        localStorage.setItem(`mutqin-track-${state.selectedGrade}-${subject}`, track);
        if (entry.id !== state.selectedBankId) {
          loadBankEntry(entry).catch((err) => console.error(err));
        } else {
          render();
        }
      }
      return;
    }
    const bankBtn = e.target.closest("[data-bank]");
    if (bankBtn) {
      const id = bankBtn.getAttribute("data-bank");
      const g = currentGrade();
      const entry = ((g && g.banks) || []).find((b) => b.id === id);
      if (entry) {
        if (entry.track || entry.trackLabel) {
          localStorage.setItem(`mutqin-track-${state.selectedGrade}-${entry.subject}`, entry.track || entry.id);
          localStorage.setItem(`mutqin-term-${state.selectedGrade}-${entry.subject}-${entry.track || entry.id}`, entry.id);
        }
        if (entry.id !== state.selectedBankId) {
          loadBankEntry(entry).catch((err) => console.error(err));
        }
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
      if (a === "mute") {
        if (window.MutqinExperience) MutqinExperience.toggleMute();
        render();
      } else if (a === "home") {
        if (window.MutqinTelemetry && state.view === "quiz") {
          MutqinTelemetry.quizDropoff(state.index);
        }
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
      if (window.MutqinExperience) MutqinExperience.play("tap");
      render();
      return;
    }
    const hint = e.target.closest("[data-hint]");
    if (hint) {
      const level = Number(hint.getAttribute("data-hint"));
      state.hintLevel = Math.max(state.hintLevel, level);
      if (window.MutqinExperience) MutqinExperience.play("hint");
      render();
    }
  });

  app.addEventListener("change", (e) => {
    const city = e.target.closest('select[name="city"]');
    if (city) {
      const other = document.querySelector(".city-other");
      if (other) other.style.display = city.value === "other" ? "block" : "none";
    }
  });

  app.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "lead-form") {
      e.preventDefault();
      submitLeadForm();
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
