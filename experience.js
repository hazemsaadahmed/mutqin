/* Mutqin — local XP/streak, muteable Web Audio cues, confetti, motion helpers. */
(function () {
  const XP_KEY = "mutqin-xp";
  const STREAK_KEY = "mutqin-streak";
  const STREAK_DATE_KEY = "mutqin-streak-date";
  const MUTE_KEY = "mutqin-muted";

  let audioCtx = null;

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function todayKey() {
    try {
      return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Riyadh" });
    } catch (err) {
      return new Date().toISOString().slice(0, 10);
    }
  }

  function yesterdayKey() {
    try {
      const fmt = new Intl.DateTimeFormat("en-CA", {
        timeZone: "Asia/Riyadh",
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
      });
      const parts = fmt.formatToParts(new Date());
      const obj = {};
      parts.forEach((p) => { if (p.type !== "literal") obj[p.type] = p.value; });
      const d = new Date(Date.UTC(Number(obj.year), Number(obj.month) - 1, Number(obj.day)));
      d.setUTCDate(d.getUTCDate() - 1);
      return d.toISOString().slice(0, 10);
    } catch (err) {
      const d = new Date();
      d.setDate(d.getDate() - 1);
      return d.toISOString().slice(0, 10);
    }
  }

  function isMuted() {
    return localStorage.getItem(MUTE_KEY) === "1";
  }

  function setMuted(v) {
    localStorage.setItem(MUTE_KEY, v ? "1" : "0");
  }

  function toggleMute() {
    setMuted(!isMuted());
    return isMuted();
  }

  function getXp() {
    return Number(localStorage.getItem(XP_KEY) || 0) || 0;
  }

  function addXp(n) {
    const next = getXp() + Math.max(0, n | 0);
    localStorage.setItem(XP_KEY, String(next));
    return next;
  }

  function getStreak() {
    return Number(localStorage.getItem(STREAK_KEY) || 0) || 0;
  }

  function checkInStreak() {
    const today = todayKey();
    const last = localStorage.getItem(STREAK_DATE_KEY) || "";
    let streak = getStreak();
    if (last === today) return streak;
    if (last === yesterdayKey()) streak += 1;
    else streak = 1;
    localStorage.setItem(STREAK_KEY, String(streak));
    localStorage.setItem(STREAK_DATE_KEY, today);
    return streak;
  }

  function ctx() {
    if (isMuted()) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  }

  function tone(frequency, start, duration, type, gain) {
    const c = ctx();
    if (!c) return;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type || "sine";
    osc.frequency.value = frequency;
    const t0 = c.currentTime + start;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.08, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
    osc.connect(g);
    g.connect(c.destination);
    osc.start(t0);
    osc.stop(t0 + duration + 0.02);
  }

  function play(kind) {
    if (isMuted()) return;
    if (kind === "correct") {
      tone(523.25, 0, 0.12, "triangle", 0.07);
      tone(659.25, 0.09, 0.16, "triangle", 0.08);
    } else if (kind === "wrong") {
      tone(196, 0, 0.18, "square", 0.04);
    } else if (kind === "complete") {
      tone(523.25, 0, 0.12, "triangle", 0.07);
      tone(659.25, 0.1, 0.12, "triangle", 0.07);
      tone(783.99, 0.2, 0.22, "triangle", 0.08);
    } else if (kind === "tap") {
      tone(880, 0, 0.04, "sine", 0.03);
    } else if (kind === "hint") {
      tone(440, 0, 0.08, "sine", 0.04);
    }
  }

  function confetti(root) {
    if (prefersReducedMotion()) return;
    const host = root || document.body;
    const canvas = document.createElement("canvas");
    canvas.className = "confetti-layer";
    canvas.setAttribute("aria-hidden", "true");
    host.appendChild(canvas);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = host.clientWidth || window.innerWidth;
    const h = Math.min(host.clientHeight || window.innerHeight, 640);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + "px";
    canvas.style.height = h + "px";
    const c = canvas.getContext("2d");
    c.scale(dpr, dpr);
    const colors = ["#14B8A6", "#0F766E", "#B45309", "#1D4ED8", "#FEF3C7", "#FFFFFF"];
    const bits = Array.from({ length: 56 }, () => ({
      x: Math.random() * w,
      y: -12 - Math.random() * 80,
      s: 4 + Math.random() * 6,
      vx: -1.4 + Math.random() * 2.8,
      vy: 2.2 + Math.random() * 3.4,
      r: Math.random() * Math.PI,
      vr: -0.2 + Math.random() * 0.4,
      color: colors[(Math.random() * colors.length) | 0],
    }));
    const t0 = performance.now();
    function frame(now) {
      const elapsed = now - t0;
      c.clearRect(0, 0, w, h);
      bits.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
        b.vy += 0.04;
        b.r += b.vr;
        c.save();
        c.translate(b.x, b.y);
        c.rotate(b.r);
        c.fillStyle = b.color;
        c.globalAlpha = Math.max(0, 1 - elapsed / 1400);
        c.fillRect(-b.s / 2, -b.s / 3, b.s, b.s * 0.6);
        c.restore();
      });
      if (elapsed < 1400) requestAnimationFrame(frame);
      else canvas.remove();
    }
    requestAnimationFrame(frame);
  }

  function toastXp(amount, root) {
    if (!amount) return;
    const host = root || document.body;
    const el = document.createElement("div");
    el.className = "xp-toast";
    el.setAttribute("role", "status");
    el.setAttribute("dir", "ltr");
    el.textContent = "+" + amount + " XP";
    host.appendChild(el);
    requestAnimationFrame(() => el.classList.add("is-in"));
    setTimeout(() => {
      el.classList.remove("is-in");
      setTimeout(() => el.remove(), 400);
    }, prefersReducedMotion() ? 200 : 1400);
  }

  function enterScreen(root, viewChanged) {
    if (!root) return;
    if (!viewChanged || prefersReducedMotion()) {
      root.classList.add("is-in");
      return;
    }
    root.classList.remove("is-in");
    requestAnimationFrame(() => root.classList.add("is-in"));
  }

  window.MutqinExperience = {
    prefersReducedMotion,
    isMuted,
    setMuted,
    toggleMute,
    play,
    getXp,
    addXp,
    getStreak,
    checkInStreak,
    todayKey,
    confetti,
    toastXp,
    enterScreen,
  };
})();
