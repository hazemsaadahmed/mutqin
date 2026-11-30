/* Mutqin anonymous usage telemetry + lead POST helper. */
(function () {
  const DEVICE_KEY = "mutqin-device-id";
  const VISIT_KEY = "mutqin-visit-count";
  const QUEUE_KEY = "mutqin-event-queue";
  const LEAD_KEY = "mutqin-lead-profile";
  const FLUSH_MS = 8000;
  const FLUSH_AT = 8;

  function uuid() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
    return "m-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
  }

  function deviceId() {
    let id = localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = uuid();
      localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  }

  function visitCount() {
    const n = Number(localStorage.getItem(VISIT_KEY) || 0) + 1;
    localStorage.setItem(VISIT_KEY, String(n));
    return n;
  }

  function endpoint() {
    const cfg = window.MUTQIN_CONFIG || {};
    return String(cfg.endpoint || localStorage.getItem("mutqin-endpoint") || "").trim();
  }

  function loadQueue() {
    try {
      const raw = localStorage.getItem(QUEUE_KEY);
      const arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (err) {
      return [];
    }
  }

  function saveQueue(q) {
    try {
      localStorage.setItem(QUEUE_KEY, JSON.stringify(q.slice(-200)));
    } catch (err) { /* quota */ }
  }

  const state = {
    deviceId: deviceId(),
    sessionId: uuid(),
    visitCount: 1,
    startedAt: Date.now(),
    activeMs: 0,
    lastTick: Date.now(),
    visible: typeof document === "undefined" ? true : !document.hidden,
    timer: null,
    flushTimer: null,
    queue: loadQueue(),
    started: false,
    quiz: {
      bankId: "",
      started: false,
      completed: false,
      answered: 0,
      lastIndex: 0,
      lastQuestionId: "",
    },
  };

  function tick() {
    const now = Date.now();
    if (state.visible) state.activeMs += Math.max(0, now - state.lastTick);
    state.lastTick = now;
  }

  function setVisible(v) {
    tick();
    state.visible = v;
    state.lastTick = Date.now();
    if (!v) flush(true);
  }

  function eventPayload(name, extra) {
    tick();
    return Object.assign({
      name,
      timestamp: new Date().toISOString(),
      device_id: state.deviceId,
      session_id: state.sessionId,
      visit_count: state.visitCount,
      bank_id: (extra && extra.bank_id) || state.quiz.bankId || "",
      question_index: extra && extra.question_index != null ? extra.question_index : state.quiz.lastIndex,
      question_id: (extra && extra.question_id) || state.quiz.lastQuestionId || "",
      completed: !!(extra && extra.completed != null ? extra.completed : state.quiz.completed),
      drop_off_index: extra && extra.drop_off_index != null ? extra.drop_off_index : (state.quiz.completed ? "" : state.quiz.lastIndex),
      questions_answered: extra && extra.questions_answered != null ? extra.questions_answered : state.quiz.answered,
      active_ms: state.activeMs,
      path: (location && location.pathname) || "/",
      lang: document.documentElement.lang || "ar",
      payload: extra && extra.payload ? extra.payload : {},
    }, extra && extra.fields ? extra.fields : {});
  }

  function enqueue(name, extra) {
    state.queue.push(eventPayload(name, extra));
    saveQueue(state.queue);
    if (state.queue.length >= FLUSH_AT) flush(false);
  }

  function postBody(payload, useBeacon) {
    const url = endpoint();
    const body = JSON.stringify(payload);
    if (!url) return false;
    try {
      if (useBeacon && navigator.sendBeacon) {
        const blob = new Blob([body], { type: "text/plain;charset=UTF-8" });
        return navigator.sendBeacon(url, blob);
      }
      fetch(url, {
        method: "POST",
        mode: "no-cors",
        keepalive: true,
        headers: { "Content-Type": "text/plain;charset=UTF-8" },
        body,
      }).catch(function () { /* queued locally already */ });
      return true;
    } catch (err) {
      return false;
    }
  }

  function flush(useBeacon) {
    tick();
    if (!state.queue.length) return;
    const url = endpoint();
    if (!url) return; // keep queued until an endpoint is configured
    const batch = state.queue.slice();
    const ok = postBody({
      type: "events",
      device_id: state.deviceId,
      session_id: state.sessionId,
      events: batch,
    }, useBeacon);
    if (ok) {
      state.queue = [];
      saveQueue(state.queue);
    }
  }

  function start() {
    if (state.started) return;
    state.started = true;
    state.visitCount = visitCount();
    state.lastTick = Date.now();
    state.visible = !document.hidden;
    enqueue("session_start", { payload: { repeat: state.visitCount > 1, referrer: document.referrer || "" } });
    document.addEventListener("visibilitychange", function () {
      setVisible(!document.hidden);
    });
    window.addEventListener("pagehide", function () {
      tick();
      if (state.quiz.started && !state.quiz.completed) {
        enqueue("quiz_dropoff", {
          drop_off_index: state.quiz.lastIndex,
          questions_answered: state.quiz.answered,
          completed: false,
        });
      }
      enqueue("session_end", { payload: { active_ms: state.activeMs } });
      flush(true);
    });
    window.addEventListener("beforeunload", function () {
      flush(true);
    });
    state.timer = setInterval(tick, 1000);
    state.flushTimer = setInterval(function () { flush(false); }, FLUSH_MS);
  }

  function setBank(bankId) {
    state.quiz.bankId = bankId || "";
  }

  function quizStart(bankId) {
    state.quiz = {
      bankId: bankId || state.quiz.bankId,
      started: true,
      completed: false,
      answered: 0,
      lastIndex: 0,
      lastQuestionId: "",
    };
    enqueue("quiz_start", { bank_id: state.quiz.bankId });
  }

  function questionAnswered(index, questionId, correct) {
    state.quiz.lastIndex = index;
    state.quiz.lastQuestionId = questionId || "";
    state.quiz.answered += 1;
    enqueue("question_answered", {
      question_index: index,
      question_id: questionId,
      questions_answered: state.quiz.answered,
      payload: { correct: !!correct },
    });
  }

  function quizComplete(index) {
    state.quiz.completed = true;
    state.quiz.lastIndex = index;
    enqueue("quiz_complete", {
      question_index: index,
      completed: true,
      drop_off_index: "",
      questions_answered: state.quiz.answered,
    });
    flush(false);
  }

  function quizDropoff(index) {
    if (!state.quiz.started || state.quiz.completed) return;
    enqueue("quiz_dropoff", {
      drop_off_index: index,
      question_index: index,
      completed: false,
      questions_answered: state.quiz.answered,
    });
    state.quiz.started = false;
    flush(false);
  }

  function submitLead(lead) {
    const payload = Object.assign({
      type: "lead",
      timestamp: new Date().toISOString(),
      device_id: state.deviceId,
      session_id: state.sessionId,
      source: "web",
    }, lead);
    try {
      localStorage.setItem(LEAD_KEY, JSON.stringify({
        parent_name: payload.parent_name,
        whatsapp: payload.whatsapp,
        email: payload.email || "",
        grade: payload.grade,
        city: payload.city,
        saved_at: payload.timestamp,
      }));
    } catch (err) { /* ignore */ }
    const url = endpoint();
    if (url) postBody(payload, false);
    return payload;
  }

  function savedLead() {
    try {
      const raw = localStorage.getItem(LEAD_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  }

  window.MutqinTelemetry = {
    start,
    flush,
    track: enqueue,
    setBank,
    quizStart,
    questionAnswered,
    quizComplete,
    quizDropoff,
    submitLead,
    savedLead,
    deviceId: function () { return state.deviceId; },
    sessionId: function () { return state.sessionId; },
    visitCount: function () { return state.visitCount; },
    activeMs: function () { tick(); return state.activeMs; },
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", start);
  } else {
    start();
  }
})();
