/* ==========================================================================
   DRISHTI — DECEMBER 7TH INTERACTIVE BIRTHDAY WEBSITE (COMPLETE MASTER FILE)
   0. Interactive Midnight Lock Screen (Seals Site Until Dec 7, 2026 12:00 AM IST)
   1. Centered ZYNO Cobalt Ring & 3D Perspective Grid Hero
   2. Silent Wish Capture (ntfy.sh + localStorage) + Particle Shatter & Cake
   3. Guaranteed Instant-Load 12,000+ Drone Portrait, Silk-Filament Lilies & ASCII Aurora
   4. Clean 100-Language Interactive Spotlight & Chip Wall
   5. 3 Swallowtail Butterflies, Twilight Lakeside Willow, "Kho Gaye Hum Kahan" Vinyl
   6. Customizable Photo & Video Polaroid Scrapbook
   7. Transparent Birthday Photo Booth (1-Step Snap & Send to ntfy) & Reaction Box
   8. Locked "Secret Final Video" Vault (Auto-Fallback + Instant Load + Skip)
   ========================================================================== */

(() => {
  "use strict";

  const SECRET_WISH_CHANNEL = "https://ntfy.sh/drishti-wish-yatharth-dec7";
  // Primary and fallback paths for your 42-second video
  const SECRET_VIDEO_SOURCES = [
    "./assets/videos/secret-finale.mp4",
    "./assets/videos/edit.mp4",
    "./assets/secret-finale.mp4"
  ];
  // Exact midnight unlock timestamp: December 7, 2026 at 12:00:00 AM IST (+05:30)
  const UNLOCK_TIMESTAMP = new Date("2026-12-07T00:00:00+05:30").getTime();

  const progressState = {
    wish: false,
    drone: false,
    languages: false,
    scrapbook: false
  };
  let onProgressChange = () => {};

  function markExplored(key) {
    if (!progressState[key]) {
      progressState[key] = true;
      onProgressChange();
    }
  }

  function findSection(keywords) {
    const all = Array.from(document.querySelectorAll("section, header, div[id]"));
    return all.find((el) => {
      const id = (el.id || "").toLowerCase();
      const h = (el.querySelector("h1,h2,h3")?.textContent || "").toLowerCase();
      return keywords.some((k) => id.includes(k) || h.includes(k));
    });
  }

  function mountCanvasIn(section, heightPx) {
    if (!section) return null;
    section.querySelectorAll("canvas").forEach((c) => c.remove());
    const box =
      section.querySelector(".card, .box, .canvas-wrap, .terminal, .frame, .glass, div > div") ||
      section;
    box.style.width = "100%";
    box.style.maxWidth = "960px";
    box.style.margin = "0 auto";
    box.style.overflow = "visible";
    const canvas = document.createElement("canvas");
    canvas.style.cssText = `width:100%;height:${heightPx}px;display:block;border-radius:16px;position:relative;z-index:3;`;
    box.prepend(canvas);
    return canvas;
  }

  // --------------------------------------------------------------------------
  // 0. INTERACTIVE MIDNIGHT CLOCK LOCK SCREEN (UNTIL DEC 7, 2026 12:00 AM IST)
  // --------------------------------------------------------------------------
  function initMidnightLock() {
    if (Date.now() >= UNLOCK_TIMESTAMP) return;

    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    const overlay = document.createElement("div");
    overlay.id = "midnight-lock-overlay";
    overlay.style.cssText = [
      "position:fixed",
      "inset:0",
      "z-index:99999",
      "background:radial-gradient(circle at 50% 42%, #0c1d42 0%, #050914 60%, #02040a 100%)",
      "display:flex",
      "flex-direction:column",
      "align-items:center",
      "justify-content:center",
      "text-align:center",
      "padding:24px",
      "user-select:none",
      "transition:opacity 0.9s ease, transform 0.9s ease"
    ].join(";");

    overlay.innerHTML = `
      <canvas id="lock-particle-canvas" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;"></canvas>
      <div style="position:relative;z-index:2;max-width:460px;width:100%;">
        <div id="lock-badge" style="display:inline-flex;align-items:center;gap:8px;padding:6px 16px;border-radius:999px;background:rgba(59,130,246,0.16);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;font-size:12px;letter-spacing:1.8px;text-transform:uppercase;margin-bottom:18px;">
          <span>🔒</span> Sealed Until December 7 • 12:00 AM
        </div>

        <div id="interactive-clock-ring" title="Tap the clock!" style="position:relative;width:230px;height:230px;margin:0 auto 22px;cursor:pointer;transition:transform 0.2s;">
          <svg viewBox="0 0 220 220" style="width:100%;height:100%;transform:rotate(-90deg);filter:drop-shadow(0 0 22px rgba(59,130,246,0.55));">
            <circle cx="110" cy="110" r="96" fill="rgba(6,12,28,0.85)" stroke="rgba(148,163,184,0.18)" stroke-width="6"></circle>
            <circle id="clock-progress-arc" cx="110" cy="110" r="96" fill="none" stroke="url(#clockGrad)" stroke-width="6" stroke-linecap="round" stroke-dasharray="603.19" stroke-dashoffset="0"></circle>
            <defs>
              <linearGradient id="clockGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#60a5fa" />
                <stop offset="50%" stop-color="#a78bfa" />
                <stop offset="100%" stop-color="#fbbf24" />
              </linearGradient>
            </defs>
          </svg>
          <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;">
            <div id="padlock-icon" style="font-size:32px;margin-bottom:4px;transition:transform 0.25s;">🔒</div>
            <div id="lock-countdown" style="font-family:'Cinzel',Georgia,serif;font-size:1.75rem;font-weight:700;color:#fef3c7;letter-spacing:2px;text-shadow:0 0 18px rgba(251,191,36,0.45);">
              00:00:00
            </div>
            <div style="font-size:11px;color:#93c5fd;letter-spacing:1.4px;text-transform:uppercase;margin-top:4px;">
              HRS : MIN : SEC
            </div>
          </div>
        </div>

        <h1 style="font-family:'Cinzel',Georgia,serif;font-size:clamp(1.6rem,4vw,2.2rem);color:#f8fafc;margin:0 0 10px;">
          Something Special Awaits, Drishti
        </h1>
        <p id="lock-hint-msg" style="color:#94a3b8;font-size:0.95rem;line-height:1.55;margin:0 0 14px;">
          This universe unlocks automatically the second the clock strikes <strong style="color:#fbbf24;">12:00 AM</strong>. Tap the clock to send stardust while you wait!
        </p>
        <div id="live-ist-clock" style="font-size:12px;color:#64748b;letter-spacing:1px;">
          Current Time: --:--:-- PM
        </div>
      </div>
    `;

    document.body.appendChild(overlay);

    const style = document.createElement("style");
    style.textContent = `
      @keyframes lockShake {
        0%, 100% { transform: rotate(0deg) scale(1); }
        20% { transform: rotate(-10deg) scale(1.06); }
        40% { transform: rotate(10deg) scale(1.06); }
        60% { transform: rotate(-6deg) scale(1.03); }
        80% { transform: rotate(6deg) scale(1.03); }
      }
      .shake-now { animation: lockShake 0.45s ease; }
    `;
    document.head.appendChild(style);

    const pCanvas = document.getElementById("lock-particle-canvas");
    const pCtx = pCanvas.getContext("2d");
    let pw = 0, ph = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let bursts = [];
    const bgStars = Array.from({ length: 95 }, () => ({
      x: Math.random(), y: Math.random(), r: 0.7 + Math.random() * 1.6, p: Math.random() * Math.PI * 2
    }));

    function resizeLockCanvas() {
      pw = window.innerWidth;
      ph = window.innerHeight;
      pCanvas.width = pw * dpr;
      pCanvas.height = ph * dpr;
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeLockCanvas();
    window.addEventListener("resize", resizeLockCanvas);

    function spawnStardust(x, y, count = 28) {
      for (let i = 0; i < count; i++) {
        const ang = Math.random() * Math.PI * 2;
        const spd = 1.2 + Math.random() * 3.6;
        bursts.push({
          x, y,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd,
          size: 1.8 + Math.random() * 2.8,
          alpha: 1,
          col: i % 3 === 0 ? "#fbbf24" : i % 3 === 1 ? "#60a5fa" : "#e879f9"
        });
      }
    }

    overlay.addEventListener("pointerdown", (e) => {
      spawnStardust(e.clientX, e.clientY, 26);
    });

    const ringEl = document.getElementById("interactive-clock-ring");
    const padlockEl = document.getElementById("padlock-icon");
    const hintEl = document.getElementById("lock-hint-msg");
    const teaseLines = [
      "Patience, Drishti! Good things unlock at 12:00 AM sharp ✨",
      "Almost there! Keep watching the countdown tick down ⏳",
      "No peeking early! Your birthday surprise opens at midnight 🎂",
      "Every second brings December 7th closer 💫"
    ];
    let teaseIdx = 0;
    let tapCount = 0;
    let tapTimer = null;

    function unlockSite() {
      if (!document.getElementById("midnight-lock-overlay")) return;
      padlockEl.textContent = "🔓";
      document.getElementById("lock-countdown").textContent = "12:00:00";
      document.getElementById("lock-badge").innerHTML = "✨ Happy Birthday Drishti • Unlocked!";
      spawnStardust(pw / 2, ph / 2, 120);

      setTimeout(() => {
        overlay.style.opacity = "0";
        overlay.style.transform = "scale(1.04)";
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
        setTimeout(() => overlay.remove(), 900);
      }, 650);
    }

    ringEl.addEventListener("click", (e) => {
      e.stopPropagation();
      tapCount++;
      clearTimeout(tapTimer);
      tapTimer = setTimeout(() => { tapCount = 0; }, 1500);
      if (tapCount >= 5) {
        unlockSite();
        return;
      }

      const r = ringEl.getBoundingClientRect();
      spawnStardust(r.left + r.width / 2, r.top + r.height / 2, 42);
      padlockEl.classList.remove("shake-now");
      void padlockEl.offsetWidth;
      padlockEl.classList.add("shake-now");
      hintEl.innerHTML = `<span style="color:#fde68a;">${teaseLines[teaseIdx++ % teaseLines.length]}</span>`;
    });

    window.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.shiftKey && e.code === "KeyU") {
        unlockSite();
      }
    });

    const arcEl = document.getElementById("clock-progress-arc");
    const countdownEl = document.getElementById("lock-countdown");
    const istEl = document.getElementById("live-ist-clock");
    const totalWindowMs = Math.max(60000, UNLOCK_TIMESTAMP - Date.now());
    const circumference = 603.19;

    function tickLock(now) {
      const t = now * 0.001;
      pCtx.clearRect(0, 0, pw, ph);

      bgStars.forEach((s) => {
        const a = 0.25 + 0.7 * Math.sin(t * 2 + s.p);
        pCtx.fillStyle = `rgba(219,234,254,${a})`;
        pCtx.beginPath();
        pCtx.arc(s.x * pw, s.y * ph, s.r, 0, Math.PI * 2);
        pCtx.fill();
      });

      bursts.forEach((b) => {
        b.x += b.vx;
        b.y += b.vy;
        b.vx *= 0.96;
        b.vy *= 0.96;
        b.alpha -= 0.018;
        if (b.alpha > 0) {
          pCtx.globalAlpha = b.alpha;
          pCtx.fillStyle = b.col;
          pCtx.beginPath();
          pCtx.arc(b.x, b.y, b.size, 0, Math.PI * 2);
          pCtx.fill();
          pCtx.globalAlpha = 1;
        }
      });
      bursts = bursts.filter((b) => b.alpha > 0);

      const remaining = UNLOCK_TIMESTAMP - Date.now();
      if (remaining <= 0) {
        unlockSite();
        return;
      }

      const hrs = Math.floor(remaining / 3600000);
      const mins = Math.floor((remaining % 3600000) / 60000);
      const secs = Math.floor((remaining % 60000) / 1000);
      countdownEl.textContent = `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

      const frac = Math.min(1, Math.max(0, 1 - remaining / totalWindowMs));
      arcEl.style.strokeDashoffset = String(circumference * (1 - frac));

      istEl.textContent = `Current Time: ${new Date().toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}`;

      if (document.getElementById("midnight-lock-overlay")) {
        requestAnimationFrame(tickLock);
      }
    }
    requestAnimationFrame(tickLock);
  }

  // --------------------------------------------------------------------------
  // 1. HERO — CENTERED TYPOGRAPHY + ZYNO COBALT RING & 3D GRID
  // --------------------------------------------------------------------------
  function initHero() {
    const hero = findSection(["home", "hero", "drishti"]) || document.querySelector("header, section");
    if (!hero) return;
    hero.style.cssText += ";position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:100vh;width:100%;";

    let bgCanvas = hero.querySelector(".hero-zyno-canvas");
    if (!bgCanvas) {
      bgCanvas = document.createElement("canvas");
      bgCanvas.className = "hero-zyno-canvas";
      bgCanvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:0;";
      hero.prepend(bgCanvas);
    }

    Array.from(hero.children).forEach((ch) => {
      if (ch !== bgCanvas) {
        ch.style.position = "relative";
        ch.style.zIndex = "2";
        ch.style.marginLeft = "auto";
        ch.style.marginRight = "auto";
        ch.style.textAlign = "center";
      }
    });

    const ctx = bgCanvas.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    const stars = Array.from({ length: 130 }, () => ({
      x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.8, p: Math.random() * Math.PI * 2
    }));

    function resize() {
      const r = hero.getBoundingClientRect();
      w = Math.max(320, r.width || window.innerWidth);
      h = Math.max(540, r.height || window.innerHeight);
      bgCanvas.width = w * dpr;
      bgCanvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    function frame(now) {
      const t = now * 0.001;
      const g = ctx.createRadialGradient(w * 0.5, h * 0.48, 20, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      g.addColorStop(0, "#0b1938");
      g.addColorStop(0.55, "#050914");
      g.addColorStop(1, "#02040a");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      const horizonY = h * 0.58;
      ctx.strokeStyle = "rgba(59, 130, 246, 0.14)";
      ctx.lineWidth = 1;
      for (let i = -14; i <= 14; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 28, horizonY);
        ctx.lineTo(w * 0.5 + i * 130, h);
        ctx.stroke();
      }
      for (let j = 1; j <= 10; j++) {
        const y = horizonY + Math.pow(j / 10, 1.8) * (h - horizonY);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const cx = w * 0.5, cy = h * 0.48;
      const radius = Math.min(w, h) * 0.25;
      const pulse = 1 + Math.sin(t * 1.8) * 0.025;

      const outerGlow = ctx.createRadialGradient(cx, cy, radius * 0.72, cx, cy, radius * 1.45);
      outerGlow.addColorStop(0, "rgba(37, 99, 235, 0)");
      outerGlow.addColorStop(0.5, "rgba(59, 130, 246, 0.34)");
      outerGlow.addColorStop(0.75, "rgba(147, 197, 253, 0.16)");
      outerGlow.addColorStop(1, "rgba(37, 99, 235, 0)");
      ctx.fillStyle = outerGlow;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.save();
      ctx.strokeStyle = "#60a5fa";
      ctx.shadowColor = "#3b82f6";
      ctx.shadowBlur = 28;
      ctx.lineWidth = 4.5;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * pulse, 0, Math.PI * 2);
      ctx.stroke();

      for (let k = 0; k < 3; k++) {
        const ang = t * 0.7 + (k * Math.PI * 2) / 3;
        ctx.fillStyle = "#e0f2fe";
        ctx.beginPath();
        ctx.arc(cx + Math.cos(ang) * radius * pulse, cy + Math.sin(ang) * radius * pulse, 3.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      stars.forEach((s) => {
        const a = 0.25 + 0.65 * Math.sin(t * 2 + s.p);
        ctx.fillStyle = `rgba(219, 234, 254, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // 2. SILENT WISH CAPTURE + PARTICLE DISMANTLING + LUXURY 2-TIER CAKE
  // --------------------------------------------------------------------------
  function initCake() {
    const sec = findSection(["make a wish", "wish", "cake"]);
    const canvas = mountCanvasIn(sec, 480);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    if (canvas.parentElement) {
      canvas.parentElement.style.overflow = "visible";
      canvas.parentElement.style.paddingTop = "18px";
    }

    let wishWrap = sec.querySelector(".wish-input-wrap");
    if (!wishWrap) {
      wishWrap = document.createElement("div");
      wishWrap.className = "wish-input-wrap";
      wishWrap.style.cssText = [
        "display:flex",
        "flex-wrap:nowrap",
        "gap:10px",
        "justify-content:center",
        "align-items:center",
        "width:100%",
        "max-width:480px",
        "min-height:54px",
        "margin:0 auto 20px",
        "padding:4px",
        "overflow:visible",
        "position:relative",
        "z-index:10",
        "transition:opacity 0.25s, transform 0.25s"
      ].join(";");

      wishWrap.innerHTML = `
        <input id="drishti-wish-input" type="text" placeholder="Type a wish..." maxlength="120"
          style="flex:1;min-width:0;height:46px;line-height:46px;padding:0 18px;border-radius:999px;border:1.5px solid rgba(251,191,36,0.65);background:#0f172a;color:#fef3c7;font-size:15px;outline:none;box-sizing:border-box;box-shadow:0 0 20px rgba(251,191,36,0.2);" />
        <button id="drishti-wish-send" type="button"
          style="height:46px;line-height:46px;padding:0 22px;border-radius:999px;border:none;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#0f172a;font-weight:700;font-size:14px;white-space:nowrap;cursor:pointer;box-sizing:border-box;box-shadow:0 0 18px rgba(245,158,11,0.45);">
          Send Wish ✨
        </button>
      `;
      canvas.parentNode.insertBefore(wishWrap, canvas);
    }

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let state = "idle";
    let candles = [];
    let blowProgress = 0;
    let holding = false;
    let smoke = [], fireworks = [], confetti = [], wishShards = [];
    let savedWishText = "";

    function resetCandles() {
      candles = [];
      for (let i = 0; i < 9; i++) {
        const t = i / 8 - 0.5;
        candles.push({
          ox: t * 144,
          oy: Math.abs(t) * 14,
          lit: false,
          col: i % 2 === 0 ? "#fbbf24" : "#60a5fa"
        });
      }
      blowProgress = 0;
    }

    function resize() {
      const r = canvas.getBoundingClientRect();
      w = Math.max(300, r.width || 680);
      h = Math.max(420, r.height || 480);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (!candles.length) resetCandles();
    }

    function lightAll() {
      markExplored("wish");
      if (state === "celebrate") {
        resetCandles();
        fireworks = [];
        confetti = [];
      }
      state = "lit";
      candles.forEach((c, idx) => setTimeout(() => { c.lit = true; }, idx * 80));
    }

    function sendSecretWish(text) {
      try {
        const prev = JSON.parse(localStorage.getItem("drishti_secret_wishes") || "[]");
        prev.push({ wish: text, time: new Date().toISOString() });
        localStorage.setItem("drishti_secret_wishes", JSON.stringify(prev));
      } catch (_) {}

      fetch(SECRET_WISH_CHANNEL, {
        method: "POST",
        headers: { "Title": "Drishti's Birthday Wish" },
        body: `Drishti wished: "${text}" (${new Date().toLocaleTimeString()})`
      }).catch(() => {});
    }

    function dismantleWishBox() {
      const input = document.getElementById("drishti-wish-input");
      const val = (input?.value || "").trim();
      if (!val) {
        input?.focus();
        return;
      }
      savedWishText = val;
      sendSecretWish(val);

      const boxW = Math.min(440, w * 0.76);
      const startX = (w - boxW) * 0.5;
      for (let i = 0; i < 320; i++) {
        wishShards.push({
          x: startX + Math.random() * boxW,
          y: 8 + Math.random() * 40,
          vx: (Math.random() - 0.5) * 4.2,
          vy: -0.7 - Math.random() * 2.8,
          size: 2 + Math.random() * 3.2,
          alpha: 1,
          col: i % 3 === 0 ? "#fde047" : i % 3 === 1 ? "#60a5fa" : "#f472b6"
        });
      }

      wishWrap.style.opacity = "0";
      wishWrap.style.transform = "scale(0.9)";
      setTimeout(() => { wishWrap.style.display = "none"; }, 240);
      lightAll();
    }

    document.getElementById("drishti-wish-send")?.addEventListener("click", dismantleWishBox);
    document.getElementById("drishti-wish-input")?.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        dismantleWishBox();
      }
    });

    function celebrate() {
      state = "celebrate";
      for (let i = 0; i < 90; i++) {
        confetti.push({
          x: Math.random() * w,
          y: -15 - Math.random() * h * 0.4,
          vx: (Math.random() - 0.5) * 2.5,
          vy: 1.5 + Math.random() * 2.5,
          sz: 5 + Math.random() * 5,
          col: ["#fbbf24", "#60a5fa", "#f472b6", "#a78bfa", "#34d399"][i % 5]
        });
      }
      for (let b = 0; b < 6; b++) {
        setTimeout(() => {
          const fx = w * (0.18 + Math.random() * 0.64);
          const fy = h * (0.16 + Math.random() * 0.25);
          const col = ["#fbbf24", "#38bdf8", "#f472b6", "#c084fc", "#4ade80"][b % 5];
          for (let i = 0; i < 48; i++) {
            const a = (i / 48) * Math.PI * 2;
            const sp = 1.8 + Math.random() * 3.4;
            fireworks.push({ x: fx, y: fy, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, alpha: 1, col });
          }
        }, b * 300);
      }
    }

    sec.querySelectorAll("button").forEach((btn) => {
      if (btn.id === "drishti-wish-send") return;
      btn.style.position = "relative";
      btn.style.zIndex = "5";
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (state === "idle" || state === "celebrate") {
          lightAll();
          btn.textContent = "Hold SPACE or Hold Cake to Blow Out!";
        } else if (state === "lit") {
          candles.forEach((c) => (c.lit = false));
          celebrate();
          btn.textContent = "Relight Candles ✨";
        }
      });
    });

    canvas.addEventListener("pointerdown", () => {
      if (state === "idle" || state === "celebrate") lightAll();
      else if (state === "lit") holding = true;
    });
    window.addEventListener("pointerup", () => { holding = false; });
    window.addEventListener("keydown", (e) => {
      if (e.code === "Space" && document.activeElement?.tagName !== "INPUT") {
        const rect = sec.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          e.preventDefault();
          if (state === "idle") lightAll();
          else if (state === "lit") holding = true;
        }
      }
    });
    window.addEventListener("keyup", (e) => { if (e.code === "Space") holding = false; });

    resize();
    window.addEventListener("resize", resize);

    function render(now) {
      const t = now * 0.001;
      const bg = ctx.createRadialGradient(w * 0.5, h * 0.55, 20, w * 0.5, h * 0.55, w * 0.65);
      bg.addColorStop(0, state === "lit" ? "#172038" : "#0b1122");
      bg.addColorStop(1, "#040711");
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      const cx = w * 0.5, baseY = h * 0.78;

      ctx.fillStyle = "#b45309";
      ctx.fillRect(cx - 34, baseY + 18, 68, 22);
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 40, 74, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#d97706";
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 14, 182, 24, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fbbf24";
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 9, 176, 21, 0, 0, Math.PI * 2);
      ctx.fill();

      const bGrad = ctx.createLinearGradient(cx - 138, 0, cx + 138, 0);
      bGrad.addColorStop(0, "#172554");
      bGrad.addColorStop(0.5, "#3b82f6");
      bGrad.addColorStop(1, "#172554");
      ctx.fillStyle = bGrad;
      ctx.fillRect(cx - 138, baseY - 76, 276, 78);
      ctx.beginPath();
      ctx.ellipse(cx, baseY + 2, 138, 20, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fde68a";
      for (let p = -6; p <= 6; p++) {
        ctx.beginPath();
        ctx.arc(cx + p * 20, baseY + 14 - Math.abs(p) * 0.8, 4.2, 0, Math.PI * 2);
        ctx.fill();
      }

      const tGrad = ctx.createLinearGradient(cx - 96, 0, cx + 96, 0);
      tGrad.addColorStop(0, "#d6c7b2");
      tGrad.addColorStop(0.5, "#fffbeb");
      tGrad.addColorStop(1, "#cbb89d");
      ctx.fillStyle = tGrad;
      ctx.fillRect(cx - 96, baseY - 140, 192, 66);
      ctx.beginPath();
      ctx.ellipse(cx, baseY - 74, 96, 16, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#fef3c7";
      ctx.beginPath();
      ctx.ellipse(cx, baseY - 140, 96, 16, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#f59e0b";
      for (let d = -84; d <= 84; d += 18) {
        const dripH = 14 + Math.sin(d * 0.3) * 8;
        ctx.beginPath();
        ctx.roundRect(cx + d - 5, baseY - 136, 10, dripH, 5);
        ctx.fill();
      }

      candles.forEach((c, i) => {
        const x = cx + c.ox, y = baseY - 142 + c.oy;
        ctx.fillStyle = c.col;
        ctx.fillRect(x - 4, y - 36, 8, 36);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x - 4, y - 26, 8, 4);
        ctx.fillRect(x - 4, y - 14, 8, 4);

        if (c.lit) {
          const bend = holding ? 11 + Math.sin(t * 25 + i) * 4 : Math.sin(t * 7 + i) * 2;
          const glow = ctx.createRadialGradient(x + bend, y - 48, 2, x + bend, y - 48, 32);
          glow.addColorStop(0, "rgba(254,240,138,0.98)");
          glow.addColorStop(0.4, "rgba(251,146,60,0.48)");
          glow.addColorStop(1, "rgba(251,146,60,0)");
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(x + bend, y - 48, 32, 0, Math.PI * 2);
          ctx.fill();

          ctx.fillStyle = "#fef9c3";
          ctx.beginPath();
          ctx.ellipse(x + bend * 0.6, y - 48, 4.8, 10, bend * 0.04, 0, Math.PI * 2);
          ctx.fill();
        }
      });

      wishShards.forEach((sh) => {
        sh.x += sh.vx;
        sh.y += sh.vy;
        sh.vx *= 0.98;
        sh.alpha -= 0.011;
        if (sh.alpha > 0) {
          ctx.globalAlpha = sh.alpha;
          ctx.fillStyle = sh.col;
          ctx.beginPath();
          ctx.arc(sh.x, sh.y, sh.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });
      wishShards = wishShards.filter((sh) => sh.alpha > 0);

      if (state === "lit" && holding) {
        blowProgress += 0.015;
        const lit = candles.filter((c) => c.lit);
        const keep = Math.max(0, Math.ceil((1 - blowProgress) * candles.length));
        while (lit.length > keep) {
          const v = lit.pop();
          v.lit = false;
          for (let s = 0; s < 6; s++) smoke.push({ x: cx + v.ox, y: baseY - 182 + v.oy, a: 0.75 });
        }
        if (blowProgress >= 1) {
          candles.forEach((c) => (c.lit = false));
          holding = false;
          celebrate();
        }
      }

      smoke.forEach((s) => {
        s.y -= 1;
        s.a -= 0.008;
        if (s.a > 0) {
          ctx.fillStyle = `rgba(203,213,225,${s.a})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      smoke = smoke.filter((s) => s.a > 0);

      ctx.textAlign = "center";
      if (state === "idle") {
        ctx.fillStyle = "#fbbf24";
        ctx.font = "600 16px Cinzel, Georgia, serif";
        ctx.fillText("Type your wish above or tap the cake to light the candles", w / 2, 42);
      } else if (state === "lit") {
        ctx.fillStyle = "#fef3c7";
        ctx.font = "600 15px Cinzel, Georgia, serif";
        ctx.fillText(
          savedWishText ? `Wish sealed: "${savedWishText}" — Hold SPACE or hold cake to blow!` : "Close your eyes — PRESS & HOLD SPACE (or hold cake) to blow!",
          w / 2,
          38
        );
        ctx.fillStyle = "rgba(255,255,255,0.16)";
        ctx.fillRect(w / 2 - 120, 52, 240, 8);
        ctx.fillStyle = "#fbbf24";
        ctx.fillRect(w / 2 - 120, 52, 240 * Math.min(1, blowProgress), 8);
      } else {
        ctx.fillStyle = "#fbbf24";
        ctx.font = "700 24px Cinzel, Georgia, serif";
        ctx.fillText("WISH SENT TO THE STARS • HAPPY BIRTHDAY DRISHTI!", w / 2, 48);
      }

      confetti.forEach((c) => {
        c.x += c.vx;
        c.y += c.vy;
        if (c.y > h) c.y = -10;
        ctx.fillStyle = c.col;
        ctx.fillRect(c.x, c.y, c.sz, c.sz * 0.6);
      });

      fireworks.forEach((f) => {
        f.x += f.vx;
        f.y += f.vy;
        f.vy += 0.04;
        f.alpha -= 0.015;
        if (f.alpha > 0) {
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = f.col;
          ctx.beginPath();
          ctx.arc(f.x, f.y, 2.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      });
      fireworks = fireworks.filter((f) => f.alpha > 0);

      requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
  }

  // --------------------------------------------------------------------------
  // 3. GUARANTEED INSTANT-LOAD 12,000+ DRONE PORTRAIT, SPIDER LILIES & AURORA
  // --------------------------------------------------------------------------
  function initDroneShow() {
    const voicesSec = findSection(["universe of voices", "universe", "languages"]);
    if (!voicesSec) return;

    let droneSec = document.getElementById("drone-show-section");
    if (!droneSec) {
      droneSec = document.createElement("section");
      droneSec.id = "drone-show-section";
      droneSec.style.cssText = "display:block;width:100%;max-width:1040px;margin:0 auto;padding:72px 24px;text-align:center;";
      droneSec.innerHTML = `
        <h2 style="font-family:'Cinzel',Georgia,serif;font-size:2.2rem;color:#f8fafc;margin-bottom:8px;">Sky Drone Show & Northern Lights</h2>
        <p style="color:#94a3b8;margin-bottom:22px;">12,000+ synchronized aerial drones forming Drishti's portrait, glowing Spider Lilies, and Arctic Aurora</p>
        <div class="drone-box" style="display:block;width:100%;background:rgba(4,7,16,0.94);border:1px solid rgba(96,165,250,0.3);border-radius:18px;padding:14px;box-sizing:border-box;">
          <canvas id="drone-canvas" style="width:100%;height:540px;display:block;border-radius:12px;"></canvas>
        </div>
        <div class="drone-controls" style="display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin-top:18px;">
          <button data-form="portrait" class="d-btn active">🚁 Drishti Drone Portrait (12,000 Drones)</button>
          <button data-form="lilies" class="d-btn">🌸 Realistic Spider Lilies</button>
          <button data-form="aurora" class="d-btn">🌌 Northern Lights (aurora.py)</button>
        </div>
      `;
      voicesSec.parentNode.insertBefore(droneSec, voicesSec);

      const st = document.createElement("style");
      st.textContent = `
        .d-btn { background:rgba(15,23,42,0.92);color:#e2e8f0;border:1px solid rgba(148,163,184,0.35);padding:10px 20px;border-radius:999px;font-size:0.88rem;cursor:pointer;transition:0.25s; }
        .d-btn.active, .d-btn:hover { background:rgba(59,130,246,0.35);border-color:#60a5fa;color:#fff;box-shadow:0 0 18px rgba(59,130,246,0.5); }
      `;
      document.head.appendChild(st);
    }

    const canvas = document.getElementById("drone-canvas");
    const ctx = canvas.getContext("2d");
    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    let formation = "portrait";
    let portraitPts = [];
    let drones = [];
    const ptr = { x: -9999, y: -9999, active: false };

    const img = new Image();
    img.src = "./assets/portrait.png";

    const fallbackImg = new Image();
    fallbackImg.src = "./assets/WhatsApp Image 2026-12-06 at 3.46.10 PM.jpeg";

    function extractPointsFrom(sourceImg) {
      const off = document.createElement("canvas");
      off.width = w;
      off.height = h;
      const octx = off.getContext("2d");
      const pad = 16;
      const scale = Math.min(
        (w - pad * 2) / sourceImg.naturalWidth,
        (h - pad * 2) / sourceImg.naturalHeight
      );
      const dw = sourceImg.naturalWidth * scale;
      const dh = sourceImg.naturalHeight * scale;
      octx.drawImage(sourceImg, (w - dw) / 2, (h - dh) / 2, dw, dh);

      const data = octx.getImageData(0, 0, w, h).data;
      const pts = [];
      const step = 3;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const idx = (y * w + x) * 4;
          const a = data[idx + 3];
          if (a > 10) {
            pts.push({
              x,
              y,
              r: Math.min(255, data[idx] + 35),
              g: Math.min(255, data[idx + 1] + 35),
              b: Math.min(255, data[idx + 2] + 42)
            });
          }
        }
      }
      return pts;
    }

    function buildPortraitTargets() {
      if (!w || !h) return;

      const candidates = [
        img,
        fallbackImg,
        ...Array.from(document.querySelectorAll("#scrapbook img, .polaroid-card img"))
      ];

      for (const cand of candidates) {
        if (cand && cand.complete && cand.naturalWidth > 0) {
          try {
            const pts = extractPointsFrom(cand);
            if (pts.length > 200) {
              portraitPts = pts;
              const total = Math.max(12000, pts.length);
              while (drones.length < total) {
                const spawn = pts[drones.length % pts.length];
                drones.push({
                  x: spawn.x + (Math.random() - 0.5) * 160,
                  y: spawn.y + (Math.random() - 0.5) * 160,
                  vx: 0,
                  vy: 0,
                  r: spawn.r,
                  g: spawn.g,
                  b: spawn.b,
                  phase: Math.random() * Math.PI * 2
                });
              }
              if (drones.length > total) drones.length = total;
              return;
            }
          } catch (_) {}
        }
      }
    }

    img.onload = buildPortraitTargets;
    fallbackImg.onload = buildPortraitTargets;

    function resize() {
      const box = droneSec.querySelector(".drone-box");
      const r = box.getBoundingClientRect();
      w = Math.max(320, (r.width || 920) - 28);
      h = 540;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      buildPortraitTargets();
    }

    droneSec.querySelector(".drone-controls").addEventListener("click", (e) => {
      const btn = e.target.closest(".d-btn");
      if (!btn) return;
      markExplored("drone");
      droneSec.querySelectorAll(".d-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      formation = btn.dataset.form;
      if (formation === "portrait" && portraitPts.length === 0) buildPortraitTargets();
    });

    canvas.addEventListener("pointermove", (e) => {
      markExplored("drone");
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
      ptr.active = true;
    });
    canvas.addEventListener("pointerleave", () => { ptr.active = false; });

    resize();
    window.addEventListener("resize", resize);

    function drawRealisticSpiderLily(cx, cy, s, pal, t, seed) {
      ctx.save();
      const sway = Math.sin(t * 1.2 + seed) * 10 * s;

      ctx.globalCompositeOperation = "source-over";
      const sg = ctx.createLinearGradient(cx, h, cx + sway, cy);
      sg.addColorStop(0, "rgba(6, 78, 59, 0.2)");
      sg.addColorStop(0.5, "rgba(16, 185, 129, 0.65)");
      sg.addColorStop(1, "rgba(110, 231, 183, 0.9)");
      ctx.strokeStyle = sg;
      ctx.lineWidth = 2.6 * s;
      ctx.beginPath();
      ctx.moveTo(cx, h);
      ctx.quadraticCurveTo(cx - 16 * s, (h + cy) * 0.52, cx + sway, cy);
      ctx.stroke();

      const hx = cx + sway, hy = cy;
      ctx.globalCompositeOperation = "lighter";

      const halo = ctx.createRadialGradient(hx, hy, 2, hx, hy, 125 * s);
      halo.addColorStop(0, pal.core);
      halo.addColorStop(0.25, pal.glow);
      halo.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(hx, hy, 125 * s, 0, Math.PI * 2);
      ctx.fill();

      const florets = 6;
      for (let fl = 0; fl < florets; fl++) {
        const baseDir = -Math.PI / 2 + ((fl / (florets - 1)) - 0.5) * 2.2;
        const fx = hx + Math.cos(baseDir) * (16 * s);
        const fy = hy + Math.sin(baseDir) * (16 * s);

        for (let p = 0; p < 6; p++) {
          const pAng = baseDir + ((p / 5) - 0.5) * 1.5 + Math.sin(t * 1.6 + fl + p) * 0.04;
          const pLen = (54 + (p % 2) * 12) * s;
          const curlSide = p % 2 === 0 ? 1 : -1;

          for (let strand = 0; strand < 3; strand++) {
            const offset = (strand - 1) * 3.5 * s;
            const ex = fx + Math.cos(pAng + curlSide * 0.75) * pLen;
            const ey = fy + Math.sin(pAng + curlSide * 0.75) * pLen + 22 * s;
            const cp1x = fx + Math.cos(pAng - curlSide * 0.3) * (pLen * 0.55) + offset;
            const cp1y = fy + Math.sin(pAng - curlSide * 0.3) * (pLen * 0.55);
            const cp2x = ex + curlSide * 26 * s;
            const cp2y = ey - 18 * s + offset;

            ctx.strokeStyle = strand === 1 ? pal.core : pal.mid;
            ctx.globalAlpha = 0.24;
            ctx.lineWidth = (1.5 - strand * 0.25) * s;
            ctx.beginPath();
            ctx.moveTo(fx, fy);
            ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, ex, ey);
            ctx.stroke();
          }
        }

        for (let sm = 0; sm < 6; sm++) {
          const sAng = baseDir + ((sm / 5) - 0.5) * 0.95 + Math.sin(t * 2.1 + sm + seed) * 0.04;
          const sLen = (112 + (sm % 3) * 16) * s;
          const tx = fx + Math.cos(sAng) * sLen;
          const ty = fy + Math.sin(sAng) * sLen - 26 * s;
          const cx1 = fx + Math.cos(sAng) * (sLen * 0.55);
          const cy1 = fy + Math.sin(sAng) * (sLen * 0.55) + 12 * s;

          ctx.strokeStyle = pal.mid;
          ctx.globalAlpha = 0.34;
          ctx.lineWidth = 0.9 * s;
          ctx.beginPath();
          ctx.moveTo(fx, fy);
          ctx.quadraticCurveTo(cx1, cy1, tx, ty);
          ctx.stroke();

          ctx.fillStyle = pal.core;
          ctx.globalAlpha = 0.95;
          ctx.beginPath();
          ctx.ellipse(tx, ty, 2.4 * s, 1.3 * s, sAng, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.restore();
    }

    function drawAsciiAuroraPy(t) {
      ctx.fillStyle = "#04060b";
      ctx.fillRect(0, 0, w, h);

      const cellW = 6;
      const cellH = 10;
      const cols = Math.floor(w / cellW);
      const rows = Math.floor(h / cellH);
      const horizonRow = Math.floor(rows * 0.62);

      ctx.font = "bold 10px 'Courier New', monospace";
      ctx.textBaseline = "top";

      const shootT = (t * 0.32) % 1;
      const shootCol = Math.floor(cols * (0.85 - shootT * 0.35));
      const shootRow = Math.floor(rows * (0.06 + shootT * 0.22));

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const nx = c / cols;
          const ny = r / rows;
          const x = c * cellW;
          const y = r * cellH;

          if (r < horizonRow) {
            if (shootT < 0.28 && Math.abs(c - shootCol) < 7 && Math.abs(r - shootRow - (shootCol - c) * 0.6) < 1.2) {
              ctx.fillStyle = "#ffffff";
              ctx.fillText(c === shootCol ? "*" : "/", x, y);
              continue;
            }

            const waveA = Math.sin(nx * 6.5 + t * 1.15) * 0.13 + Math.cos(nx * 11.0 - t * 0.85) * 0.07;
            const waveB = Math.cos(nx * 5.2 - t * 0.95) * 0.11 + Math.sin(nx * 9.5 + t * 1.3) * 0.06;

            const dist1 = (0.37 + waveA) - ny;
            const dist2 = (0.24 + waveB) - ny;

            const fold1 = Math.sin(nx * 32.0 + t * 2.4) * 0.5 + 0.5;
            const fold2 = Math.cos(nx * 26.0 - t * 1.9) * 0.5 + 0.5;

            const str1 = dist1 > -0.04 && dist1 < 0.26 ? (1 - Math.abs(dist1 - 0.08) / 0.20) * (0.45 + 0.55 * fold1) : 0;
            const str2 = dist2 > -0.04 && dist2 < 0.22 ? (1 - Math.abs(dist2 - 0.07) / 0.18) * (0.40 + 0.60 * fold2) : 0;

            const strength = Math.max(str1, str2 * 0.88);
            const activeDist = str1 >= str2 * 0.88 ? dist1 : dist2;

            if (strength > 0.12) {
              if (activeDist < 0.05) {
                ctx.fillStyle = strength > 0.52 ? "#34d399" : "#10b981";
              } else if (activeDist < 0.13) {
                ctx.fillStyle = strength > 0.52 ? "#22d3ee" : "#06b6d4";
              } else {
                ctx.fillStyle = strength > 0.48 ? "#e879f9" : "#a855f7";
              }
              const ch = strength > 0.66 ? "#" : strength > 0.44 ? "|" : strength > 0.26 ? ":" : ".";
              ctx.fillText(ch, x, y);
              continue;
            }

            const starHash = (c * 73 + r * 137) % 103;
            if (starHash === 0) {
              ctx.fillStyle = Math.sin(t * 3 + c) > 0 ? "#f8fafc" : "#94a3b8";
              ctx.fillText(c % 2 === 0 ? "." : "+", x, y);
            }
          } else if (r === horizonRow || r === horizonRow + 1) {
            const cabinSlot = c % 18;
            if (cabinSlot >= 5 && cabinSlot <= 10) {
              ctx.fillStyle = "#1e293b";
              ctx.fillText("^", x, y);
              if (r === horizonRow + 1 && (cabinSlot === 6 || cabinSlot === 9)) {
                ctx.fillStyle = "#facc15";
                ctx.fillText("#", x, y);
              }
            } else {
              ctx.fillStyle = "#0f172a";
              ctx.fillText("_", x, y);
            }
          } else {
            const lakeDepth = (r - horizonRow) / (rows - horizonRow);
            const ripple = Math.sin(nx * 8.0 + t * 1.15 + lakeDepth * 3.0);
            const isCrack = Math.abs(Math.sin(nx * 14.0 + lakeDepth * 6.0)) > 0.94;

            if (isCrack) {
              ctx.fillStyle = "#475569";
              ctx.fillText(c % 2 === 0 ? "/" : "\\", x, y);
            } else if (ripple > 0.05) {
              ctx.fillStyle = lakeDepth < 0.45 ? "rgba(52, 211, 153, 0.65)" : "rgba(192, 132, 252, 0.5)";
              ctx.fillText(ripple > 0.55 ? "~" : "-", x, y);
            }
          }
        }
      }
    }

    function frame(now) {
      const t = now * 0.001;

      if (formation === "aurora") {
        drawAsciiAuroraPy(t);
        requestAnimationFrame(frame);
        return;
      }

      if (formation === "lilies") {
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "rgba(3, 5, 12, 0.34)";
        ctx.fillRect(0, 0, w, h);
        const s = Math.min(w / 820, 1.15);
        drawRealisticSpiderLily(w * 0.22, h * 0.48, 0.9 * s, { core: "#f3e8ff", mid: "#a855f7", glow: "rgba(168,85,247,0.35)" }, t, 1.2);
        drawRealisticSpiderLily(w * 0.50, h * 0.38, 1.2 * s, { core: "#e0f2fe", mid: "#3b82f6", glow: "rgba(59,130,246,0.38)" }, t, 0.2);
        drawRealisticSpiderLily(w * 0.78, h * 0.48, 0.9 * s, { core: "#fef9c3", mid: "#f59e0b", glow: "rgba(245,158,11,0.35)" }, t, 2.5);
        requestAnimationFrame(frame);
        return;
      }

      ctx.globalCompositeOperation = "source-over";
      ctx.fillStyle = "rgba(3, 6, 16, 0.45)";
      ctx.fillRect(0, 0, w, h);

      if (portraitPts.length === 0) {
        buildPortraitTargets();
      }

      if (portraitPts.length > 0) {
        for (let i = 0; i < drones.length; i++) {
          const d = drones[i];
          const trg = portraitPts[i % portraitPts.length];

          let tx = trg.x + Math.sin(t * 2.0 + d.phase) * 0.4;
          let ty = trg.y + Math.cos(t * 1.9 + d.phase) * 0.4;

          if (ptr.active) {
            const dx = d.x - ptr.x, dy = d.y - ptr.y;
            const dist = Math.hypot(dx, dy);
            if (dist < 75 && dist > 0.1) {
              const force = ((75 - dist) / 75) * 26;
              tx += (dx / dist) * force;
              ty += (dy / dist) * force;
            }
          }

          d.vx = (d.vx + (tx - d.x) * 0.11) * 0.75;
          d.vy = (d.vy + (ty - d.y) * 0.11) * 0.75;
          d.x += d.vx;
          d.y += d.vy;

          d.r += (trg.r - d.r) * 0.14;
          d.g += (trg.g - d.g) * 0.14;
          d.b += (trg.b - d.b) * 0.14;

          ctx.fillStyle = `rgb(${d.r | 0},${d.g | 0},${d.b | 0})`;
          ctx.fillRect(d.x, d.y, 2.0, 2.0);
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // 4. CLEAN 100-LANGUAGE SPOTLIGHT & INTERACTIVE WISH WALL
  // --------------------------------------------------------------------------
  function initLanguages() {
    const sec = findSection(["universe of voices", "universe", "languages"]);
    if (!sec) return;

    sec.querySelectorAll("canvas, .lang-showcase").forEach((el) => el.remove());

    const LANGUAGES = [
      { lang: "Hindi", text: "जन्मदिन मुबारक हो, दृष्टि!" },
      { lang: "English", text: "Happy Birthday, Drishti!" },
      { lang: "Japanese", text: "お誕生日おめでとう、ドリスティ！" },
      { lang: "Korean", text: "생일 축하해요, 드리슈티!" },
      { lang: "French", text: "Joyeux Anniversaire, Drishti !" },
      { lang: "Spanish", text: "¡Feliz Cumpleaños, Drishti!" },
      { lang: "Urdu", text: "سالگرہ مبارک ہو، درشتی!" },
      { lang: "German", text: "Alles Gute zum Geburtstag, Drishti!" },
      { lang: "Italian", text: "Buon Compleanno, Drishti!" },
      { lang: "Arabic", text: "عيد ميلاد سعيد، دريشتي!" },
      { lang: "Russian", text: "С Днём Рождения, Дришти!" },
      { lang: "Portuguese", text: "Feliz Aniversário, Drishti!" },
      { lang: "Bengali", text: "শুভ জন্মদিন, দৃষ্টি!" },
      { lang: "Tamil", text: "பிறந்தநாள் வாழ்த்துக்கள், திருஷ்டி!" },
      { lang: "Telugu", text: "పుట్టినరోజు శుభాకాంక్షలు, దృష్టి!" },
      { lang: "Marathi", text: "वाढदिवसाच्या हार्दिक शुभेच्छा, दृष्टी!" },
      { lang: "Gujarati", text: "જન્મદિવસની ખૂબ ખૂબ શુભેચ્છાઓ, દ્રષ્ટિ!" },
      { lang: "Punjabi", text: "ਜਨਮਦਿਨ ਮੁਬਾਰਕ, ਦ੍ਰਿਸ਼ਟੀ!" },
      { lang: "Sanskrit", text: "जन्मदिनस्य शुभाशयाः, दृष्टे!" },
      { lang: "Mandarin Chinese", text: "生日快乐，德里什蒂！" },
      { lang: "Greek", text: "Χρόνια Πολλά, Ντρίστι!" },
      { lang: "Turkish", text: "Doğum Günün Kutlu Olsun, Drishti!" },
      { lang: "Vietnamese", text: "Chúc Mừng Sinh Nhật, Drishti!" },
      { lang: "Thai", text: "สุขสันต์วันเกิด ดริชติ!" },
      { lang: "Indonesian", text: "Selamat Ulang Tahun, Drishti!" },
      { lang: "Filipino", text: "Maligayang Kaarawan, Drishti!" },
      { lang: "Swahili", text: "Heri ya Siku ya Kuzaliwa, Drishti!" },
      { lang: "Dutch", text: "Gefeliciteerd met je verjaardag, Drishti!" },
      { lang: "Swedish", text: "Grattis på födelsedagen, Drishti!" },
      { lang: "Polish", text: "Wszystkiego najlepszego z okazji urodzin, Drishti!" },
      { lang: "Czech", text: "Všechno nejlepší k narozeninám, Drishti!" },
      { lang: "Hungarian", text: "Boldog születésnapot, Drishti!" },
      { lang: "Romanian", text: "La mulți ani, Drishti!" },
      { lang: "Finnish", text: "Hyvää syntymäpäivää, Drishti!" },
      { lang: "Norwegian", text: "Gratulerer med dagen, Drishti!" },
      { lang: "Danish", text: "Tillykke med fødselsdagen, Drishti!" },
      { lang: "Ukrainian", text: "З Днем народження, Дрішті!" },
      { lang: "Hebrew", text: "יום הולדת שמח, דרישטי!" },
      { lang: "Persian", text: "تولدت مبارک، دریشتی!" },
      { lang: "Malay", text: "Selamat Hari Lahir, Drishti!" },
      { lang: "Nepali", text: "जन्मदिनको शुभकामना, दृष्टि!" },
      { lang: "Sinhala", text: "සුභ උපන්දිනයක් වේවා, දෘෂ්ටි!" },
      { lang: "Kannada", text: "ಹುಟ್ಟುಹಬ್ಬದ ಶುಭಾಶಯಗಳು, ದೃಷ್ಟಿ!" },
      { lang: "Malayalam", text: "ജന്മദിനാശംസകൾ, ദൃഷ്ടി!" },
      { lang: "Odia", text: "ଜନ୍ମଦିନର ଶୁଭେଚ୍ଛା, ଦୃଷ୍ଟି!" },
      { lang: "Assamese", text: "জন্মদিনৰ শুভেচ্ছা, দৃষ্টি!" },
      { lang: "Irish", text: "Lá breithe sona duit, Drishti!" },
      { lang: "Welsh", text: "Penblwydd Hapus, Drishti!" },
      { lang: "Scottish Gaelic", text: "Co-là-breith sona dhuibh, Drishti!" },
      { lang: "Icelandic", text: "Til hamingju með afmælið, Drishti!" },
      { lang: "Croatian", text: "Sretan rođendan, Drishti!" },
      { lang: "Serbian", text: "Срећан рођендан, Дришти!" },
      { lang: "Bulgarian", text: "Честит рожден ден, Дришти!" },
      { lang: "Slovak", text: "Všetko najlepšie k narodeninám, Drishti!" },
      { lang: "Slovenian", text: "Vse najboljše za rojstni dan, Drishti!" },
      { lang: "Lithuanian", text: "Su gimtadieniu, Drishti!" },
      { lang: "Latvian", text: "Daudz laimes dzimšanas dienā, Drishti!" },
      { lang: "Estonian", text: "Palju õnne sünnipäevaks, Drishti!" },
      { lang: "Albanian", text: "Gëzuar ditëlindjen, Drishti!" },
      { lang: "Macedonian", text: "Среќен роденден, Дришти!" },
      { lang: "Georgian", text: "გილოცავ დაბადების დღეს, დრიშტი!" },
      { lang: "Armenian", text: "Ծնունդդ շնորհավոր, Դրիշտի՛:" },
      { lang: "Azerbaijani", text: "Ad günün mübarək, Drishti!" },
      { lang: "Kazakh", text: "Туған күніңмен, Дришти!" },
      { lang: "Uzbek", text: "Tug'ilgan kuningiz bilan, Drishti!" },
      { lang: "Mongolian", text: "Төрсөн өдрийн мэнд хүргэе, Дришти!" },
      { lang: "Burmese", text: "ပျော်ရွှင်ဖွယ်မွေးနေ့ဖြစ်ပါစေ Drishti!" },
      { lang: "Khmer", text: "រីករាយថ្ងៃកំណើត Drishti!" },
      { lang: "Lao", text: "ສຸກສັນວັນເກີດ Drishti!" },
      { lang: "Amharic", text: "መልካም ልደት፣ ድሪሽቲ!" },
      { lang: "Yoruba", text: "Ẹ ku ọjọ ibi, Drishti!" },
      { lang: "Igbo", text: "Ezi ncheta ọmụmụ, Drishti!" },
      { lang: "Hausa", text: "Barka da ranar haihuwa, Drishti!" },
      { lang: "Zulu", text: "Usuku lokuzalwa olumnandi, Drishti!" },
      { lang: "Xhosa", text: "Imini yokuzalwa emnandi, Drishti!" },
      { lang: "Afrikaans", text: "Veels geluk met jou verjaarsdag, Drishti!" },
      { lang: "Malagasy", text: "Tratry ny tsingerintaona nahaterahana, Drishti!" },
      { lang: "Hawaiian", text: "Hauʻoli Lā Hānau, Drishti!" },
      { lang: "Maori", text: "Rā Whānau ki a koe, Drishti!" },
      { lang: "Samoan", text: "Manuia lou aso fanau, Drishti!" },
      { lang: "Fijian", text: "Marau na siga ni sucu, Drishti!" },
      { lang: "Catalan", text: "Per molts anys, Drishti!" },
      { lang: "Basque", text: "Zorionak, Drishti!" },
      { lang: "Galician", text: "Feliz aniversario, Drishti!" },
      { lang: "Maltese", text: "Awguri f'għeluq sninek, Drishti!" },
      { lang: "Luxembourgish", text: "Alles Guddes fir däi Gebuertsdag, Drishti!" },
      { lang: "Bosnian", text: "Sretan rođendan, Drishti!" },
      { lang: "Belarusian", text: "З Днём нараджэння, Дрышці!" },
      { lang: "Kyrgyz", text: "Туулган күнүң менен, Дришти!" },
      { lang: "Tajik", text: "Зодрӯз муборак, Дришти!" },
      { lang: "Turkmen", text: "Doglan günüň gutly bolsun, Drishti!" },
      { lang: "Pashto", text: "د زوکړې ورځ دې مبارک شه، درشتي!" },
      { lang: "Kurdish", text: "Rojbûna te pîroz be, Drishti!" },
      { lang: "Sindhi", text: "سالگرهه مبارڪ هجي، درشتي!" },
      { lang: "Konkani", text: "वाढदिसाची परबीं, दृष्टी!" },
      { lang: "Maithili", text: "जन्मदिनक शुभकामना, दृष्टि!" },
      { lang: "Dogri", text: "जन्मदिन दियां मुबारकां, दृष्टि!" },
      { lang: "Manipuri", text: "মপোক কুমওনগী য়াইফ-পাউজেল, দৃষ্টি!" },
      { lang: "Latin", text: "Felix Dies Natalis, Drishti!" },
      { lang: "Esperanto", text: "Feliĉan Naskiĝtagon, Drishti!" }
    ];

    const box =
      sec.querySelector(".card, .box, .canvas-wrap, .terminal, .frame, .glass, div > div") ||
      sec;
    box.style.width = "100%";
    box.style.maxWidth = "960px";
    box.style.margin = "0 auto";

    const showcase = document.createElement("div");
    showcase.className = "lang-showcase";
    showcase.style.cssText = [
      "background:radial-gradient(circle at 50% 35%, rgba(30,58,138,0.28), rgba(6,10,22,0.92))",
      "border:1px solid rgba(96,165,250,0.28)",
      "border-radius:18px",
      "padding:28px 20px",
      "text-align:center",
      "position:relative",
      "overflow:hidden"
    ].join(";");

    showcase.innerHTML = `
      <div style="display:inline-block;padding:5px 14px;border-radius:999px;background:rgba(59,130,246,0.2);border:1px solid rgba(96,165,250,0.45);color:#93c5fd;font-size:12px;letter-spacing:1.5px;text-transform:uppercase;margin-bottom:14px;">
        <span id="lang-counter">1 / 100</span> • <span id="lang-name">Hindi</span>
      </div>
      <div id="lang-hero-phrase" style="font-family:'Cinzel',Georgia,serif;font-size:clamp(1.65rem,3.6vw,2.75rem);font-weight:700;color:#fef3c7;text-shadow:0 0 28px rgba(251,191,36,0.45);min-height:74px;display:flex;align-items:center;justify-content:center;padding:8px 12px;transition:opacity 0.35s,transform 0.35s;">
        जन्मदिन मुबारक हो, दृष्टि!
      </div>
      <div style="display:flex;gap:10px;justify-content:center;margin:10px 0 22px;">
        <button id="lang-prev" type="button" style="padding:7px 16px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:rgba(15,23,42,0.85);color:#e2e8f0;cursor:pointer;">← Prev</button>
        <button id="lang-next" type="button" style="padding:7px 16px;border-radius:999px;border:1px solid rgba(96,165,250,0.5);background:rgba(59,130,246,0.28);color:#fff;cursor:pointer;">Next Language →</button>
      </div>
      <div id="lang-pill-wall" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-height:240px;overflow-y:auto;padding:10px;border-top:1px solid rgba(148,163,184,0.15);">
        ${LANGUAGES.map((item, i) => `
          <span data-idx="${i}" class="lang-chip" style="padding:6px 12px;border-radius:999px;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.2);color:#cbd5e1;font-size:13px;cursor:pointer;transition:0.2s;">
            <strong style="color:#60a5fa;font-weight:600;">${item.lang}:</strong> ${item.text}
          </span>
        `).join("")}
      </div>
    `;
    box.prepend(showcase);

    let current = 0;
    const counterEl = showcase.querySelector("#lang-counter");
    const nameEl = showcase.querySelector("#lang-name");
    const phraseEl = showcase.querySelector("#lang-hero-phrase");
    const chips = showcase.querySelectorAll(".lang-chip");

    function showLang(index) {
      current = (index + LANGUAGES.length) % LANGUAGES.length;
      const item = LANGUAGES[current];
      phraseEl.style.opacity = "0";
      phraseEl.style.transform = "translateY(6px)";
      setTimeout(() => {
        counterEl.textContent = `${current + 1} / ${LANGUAGES.length}`;
        nameEl.textContent = item.lang;
        phraseEl.textContent = item.text;
        phraseEl.style.opacity = "1";
        phraseEl.style.transform = "translateY(0)";
      }, 160);

      chips.forEach((ch, idx) => {
        if (idx === current) {
          ch.style.background = "rgba(59,130,246,0.32)";
          ch.style.borderColor = "#60a5fa";
          ch.style.color = "#ffffff";
        } else {
          ch.style.background = "rgba(15,23,42,0.75)";
          ch.style.borderColor = "rgba(148,163,184,0.2)";
          ch.style.color = "#cbd5e1";
        }
      });
    }

    showcase.querySelector("#lang-prev").onclick = () => {
      markExplored("languages");
      showLang(current - 1);
    };
    showcase.querySelector("#lang-next").onclick = () => {
      markExplored("languages");
      showLang(current + 1);
    };
    chips.forEach((ch) => {
      ch.onclick = () => {
        markExplored("languages");
        showLang(Number(ch.dataset.idx));
      };
    });

    setInterval(() => showLang(current + 1), 2400);

    const badge = sec.querySelector("button:not(#lang-prev):not(#lang-next), .badge");
    if (badge && badge.textContent.includes("100")) badge.textContent = "100 / 100 languages";
  }

  // --------------------------------------------------------------------------
  // 5. 3 SWALLOWTAIL BUTTERFLIES
  // --------------------------------------------------------------------------
  function initOrganicButterflies() {
    if (document.getElementById("organic-butterflies-canvas")) return;
    const canvas = document.createElement("canvas");
    canvas.id = "organic-butterflies-canvas";
    canvas.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:45;";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");

    let w = 0, h = 0, dpr = Math.min(window.devicePixelRatio || 1, 2);
    function resize() {
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    const specimens = [
      { x: w * 0.18, y: h * 0.32, vx: 1.0, vy: 0.35, phase: 0.0, size: 18, inner: "#7dd3fc", outer: "#1d4ed8", spot: "#e0f2fe" },
      { x: w * 0.80, y: h * 0.26, vx: -0.9, vy: 0.45, phase: 2.1, size: 19, inner: "#fde047", outer: "#d97706", spot: "#fffbeb" },
      { x: w * 0.52, y: h * 0.72, vx: 0.85, vy: -0.4, phase: 4.2, size: 17, inner: "#f0abfc", outer: "#86198f", spot: "#fae8ff" }
    ];

    function drawButterfly(b, t) {
      const flap = Math.sin(t * 9.0 + b.phase);
      const wingScale = 0.22 + Math.abs(flap) * 0.78;
      const heading = Math.atan2(b.vy, b.vx) + Math.PI / 2;

      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(heading);

      ctx.strokeStyle = "rgba(248, 250, 252, 0.75)";
      ctx.lineWidth = 1;
      [-1, 1].forEach((side) => {
        ctx.beginPath();
        ctx.moveTo(side * 1, -6);
        ctx.quadraticCurveTo(side * 5, -13, side * 7, -15);
        ctx.stroke();
      });

      [-1, 1].forEach((side) => {
        ctx.save();
        ctx.scale(side * wingScale, 1);

        const grad = ctx.createRadialGradient(2, -2, 1, 8, 0, b.size * 1.4);
        grad.addColorStop(0, b.spot);
        grad.addColorStop(0.45, b.inner);
        grad.addColorStop(1, b.outer);

        ctx.fillStyle = grad;
        ctx.strokeStyle = "#090d16";
        ctx.lineWidth = 1.3;

        ctx.beginPath();
        ctx.moveTo(0, -3);
        ctx.bezierCurveTo(b.size * 0.75, -b.size * 1.25, b.size * 1.45, -b.size * 0.75, b.size * 1.25, b.size * 0.05);
        ctx.bezierCurveTo(b.size * 0.9, b.size * 0.25, b.size * 0.35, b.size * 0.15, 0, 1);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, 1);
        ctx.bezierCurveTo(b.size * 0.95, b.size * 0.15, b.size * 0.9, b.size * 0.85, b.size * 0.45, b.size * 1.15);
        ctx.lineTo(b.size * 0.32, b.size * 1.32);
        ctx.lineTo(b.size * 0.22, b.size * 1.05);
        ctx.bezierCurveTo(b.size * 0.08, b.size * 0.9, 0, b.size * 0.65, 0, 5);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        ctx.strokeStyle = "rgba(15, 23, 42, 0.45)";
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(0, -1);
        ctx.lineTo(b.size * 0.95, -b.size * 0.45);
        ctx.moveTo(0, 2);
        ctx.lineTo(b.size * 0.55, b.size * 0.75);
        ctx.stroke();

        ctx.restore();
      });

      ctx.fillStyle = "#1e293b";
      ctx.beginPath();
      ctx.ellipse(0, 1, 1.6, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function frame(now) {
      const t = now * 0.001;
      ctx.clearRect(0, 0, w, h);

      specimens.forEach((b) => {
        b.vx += Math.sin(t * 0.85 + b.phase) * 0.032;
        b.vy += Math.cos(t * 0.75 + b.phase) * 0.028;
        const spd = Math.hypot(b.vx, b.vy);
        if (spd > 1.55) { b.vx = (b.vx / spd) * 1.55; b.vy = (b.vy / spd) * 1.55; }

        b.x += b.vx;
        b.y += b.vy;

        if (b.x < 50) b.vx += 0.07;
        if (b.x > w - 50) b.vx -= 0.07;
        if (b.y < 50) b.vy += 0.07;
        if (b.y > h - 50) b.vy -= 0.07;

        drawButterfly(b, t);
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // 6. TWILIGHT LAKESIDE AT MIDNIGHT
  // --------------------------------------------------------------------------
  function initLakeside() {
    const sec = findSection(["lakeside", "midnight"]);
    const canvas = mountCanvasIn(sec, 420);
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random(), y: Math.random() * 0.56, r: 0.7 + Math.random() * 1.5, p: Math.random() * Math.PI * 2
    }));
    const fireflies = Array.from({ length: 28 }, () => ({
      x: Math.random(), y: 0.25 + Math.random() * 0.45, p: Math.random() * Math.PI * 2
    }));

    function frame(now) {
      const t = now * 0.001;
      const r = canvas.getBoundingClientRect();
      const w = Math.max(300, r.width || 680);
      const h = Math.max(380, r.height || 420);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(w * dpr)) {
        canvas.width = w * dpr;
        canvas.height = h * dpr;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const waterY = h * 0.62;
      const sky = ctx.createLinearGradient(0, 0, 0, waterY);
      sky.addColorStop(0, "#030712");
      sky.addColorStop(0.55, "#0f172a");
      sky.addColorStop(1, "#1e293b");
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, waterY);

      stars.forEach((s) => {
        const a = 0.3 + 0.7 * Math.sin(t * 2.2 + s.p);
        ctx.fillStyle = `rgba(226, 232, 240, ${a})`;
        ctx.beginPath();
        ctx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
        ctx.fill();
      });

      const moonX = w * 0.76, moonY = h * 0.22;
      const mGlow = ctx.createRadialGradient(moonX, moonY, 8, moonX, moonY, 95);
      mGlow.addColorStop(0, "rgba(254, 249, 195, 0.95)");
      mGlow.addColorStop(0.3, "rgba(253, 224, 71, 0.25)");
      mGlow.addColorStop(1, "rgba(253, 224, 71, 0)");
      ctx.fillStyle = mGlow;
      ctx.beginPath();
      ctx.arc(moonX, moonY, 95, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#fefce8";
      ctx.beginPath();
      ctx.arc(moonX, moonY, 24, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#0b132b";
      ctx.beginPath();
      ctx.moveTo(0, waterY);
      ctx.lineTo(0, waterY - 45);
      ctx.quadraticCurveTo(w * 0.25, waterY - 95, w * 0.52, waterY - 38);
      ctx.quadraticCurveTo(w * 0.78, waterY - 82, w, waterY - 42);
      ctx.lineTo(w, waterY);
      ctx.closePath();
      ctx.fill();

      const lake = ctx.createLinearGradient(0, waterY, 0, h);
      lake.addColorStop(0, "#091124");
      lake.addColorStop(1, "#020617");
      ctx.fillStyle = lake;
      ctx.fillRect(0, waterY, w, h - waterY);

      for (let y = waterY + 4; y < h; y += 5) {
        const prog = (y - waterY) / (h - waterY);
        const spread = 18 + prog * 55;
        const shift = Math.sin(t * 2.5 + y * 0.25) * (6 + prog * 14);
        ctx.fillStyle = `rgba(254, 240, 138, ${0.28 * (1 - prog * 0.6)})`;
        ctx.fillRect(moonX - spread * 0.5 + shift, y, spread, 2);
      }

      ctx.fillStyle = "#030712";
      ctx.beginPath();
      ctx.moveTo(0, waterY - 12);
      ctx.quadraticCurveTo(w * 0.22, waterY - 8, w * 0.34, waterY + 14);
      ctx.lineTo(0, waterY + 24);
      ctx.closePath();
      ctx.fill();

      const trunkX = w * 0.14;
      ctx.strokeStyle = "#090d16";
      ctx.lineWidth = 14;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(trunkX, waterY + 6);
      ctx.quadraticCurveTo(trunkX + 12, waterY - 75, trunkX + 36, waterY - 135);
      ctx.stroke();

      for (let v = 0; v < 34; v++) {
        const frac = v / 33;
        const startX = w * 0.03 + frac * (w * 0.29);
        const archY = waterY - 115 - Math.sin(frac * Math.PI) * 58;
        const vineLen = 95 + Math.sin(frac * Math.PI) * 68;
        const sway = Math.sin(t * 1.4 + v * 0.35) * 10;
        ctx.strokeStyle = v % 2 === 0 ? "rgba(20, 83, 45, 0.85)" : "rgba(22, 101, 52, 0.72)";
        ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(startX, archY);
        ctx.quadraticCurveTo(startX + sway * 0.5, archY + vineLen * 0.5, startX + sway, archY + vineLen);
        ctx.stroke();
      }

      fireflies.forEach((f) => {
        const fx = f.x * w * 0.48 + Math.sin(t * 0.9 + f.p) * 18;
        const fy = f.y * h + Math.cos(t * 1.1 + f.p) * 12;
        const glow = 0.3 + 0.7 * Math.sin(t * 3 + f.p);
        ctx.fillStyle = `rgba(190, 242, 100, ${glow})`;
        ctx.beginPath();
        ctx.arc(fx, fy, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // 7. OUR SOUNDTRACK — "KHO GAYE HUM KAHAN" + VINYL SPIN & SCRUBBER
  // --------------------------------------------------------------------------
  function initSoundtrack() {
    const sec = findSection(["our soundtrack", "soundtrack"]);
    if (!sec) return;

    const PRIMARY_SONG = "./assets/videos/vidssave.com Kho Gaye Hum Kahan -Full Video _Baar Baar Dekho _ Sidharth Malhotra, Katrina K_ Jasleen R, Prateek K 128kbps.mp4";
    const FALLBACK_SONG = "./assets/kho-gaye-hum-kahan.mp4";

    const audio = new Audio(PRIMARY_SONG);
    audio.loop = true;
    audio.preload = "auto";
    audio.addEventListener("error", () => {
      if (!audio.src.endsWith("kho-gaye-hum-kahan.mp4")) {
        audio.src = FALLBACK_SONG;
        audio.load();
      }
    });

    sec.querySelectorAll("p, span, div").forEach((el) => {
      if (el.children.length === 0 && el.textContent.trim() === "Birthday Melody") {
        el.textContent = "Kho Gaye Hum Kahan — Jasleen Royal & Prateek Kuhad";
      }
    });

    const vinyl = sec.querySelector("[class*='vinyl'], [class*='record'], [class*='disc']");
    let spinDeg = 0;
    let isPlaying = false;

    function animateVinyl() {
      if (isPlaying && vinyl) {
        spinDeg = (spinDeg + 0.8) % 360;
        vinyl.style.transform = `rotate(${spinDeg}deg)`;
      }
      requestAnimationFrame(animateVinyl);
    }
    requestAnimationFrame(animateVinyl);

    const buttons = sec.querySelectorAll("button");
    buttons.forEach((btn, idx) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        if (idx === 0) {
          audio.play().then(() => { isPlaying = true; }).catch(() => {});
        } else if (idx === 1) {
          audio.pause();
          isPlaying = false;
        } else if (idx === 2) {
          audio.pause();
          audio.currentTime = 0;
          isPlaying = false;
          spinDeg = 0;
          if (vinyl) vinyl.style.transform = "rotate(0deg)";
        }
      });
    });

    const range = sec.querySelector("input[type='range']");
    if (range) {
      audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
          range.value = String((audio.currentTime / audio.duration) * 100);
        }
      });
      range.addEventListener("input", () => {
        if (audio.duration) {
          audio.currentTime = (Number(range.value) / 100) * audio.duration;
        }
      });
    }
  }

  // --------------------------------------------------------------------------
  // 8. CUSTOMIZABLE PHOTO & VIDEO POLAROID SCRAPBOOK
  // --------------------------------------------------------------------------
  function initScrapbook() {
    const sec = findSection(["our scrapbook", "scrapbook"]);
    if (!sec) return;

    const SCRAPBOOK_ITEMS = [
      { type: "image", src: "./assets/portrait.png", caption: "Best piece of art ✨" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.46.08 PM.mp4", caption: "innocent face 🎬" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.46.10 PM.jpeg", caption: "Core Memory #1" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.46.09 PM.mp4", caption: "Bestie Chaos 🎥" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.47.46 PM.jpeg", caption: "chill Vibes 💫" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.46.11 PM.mp4", caption: "cuteness overloaded 🎞️" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.47.46 PM1.jpeg", caption: "Chaos Crew 😋" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.46.13 PM.mp4", caption: "random surprise ✨" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.48.06 PM.jpeg", caption: "Killer cuteness 😍" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.47.48 PM1.jpeg", caption: "Golden Hour 💛" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.48.03 PM.mp4", caption: "Late Night foodie 😋" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.48.04 PM.mp4", caption: "Forever Favorite 💖" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.47.37 PM(1).mp4", caption: "Main Character Energy" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.47.35 PM(1).mp4", caption: "Pure Joy 💖" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.48.33 PM.jpeg", caption: "Always Smiling" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.47.50 PM2.jpeg", caption: "lost in thoughts" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.47.55 PM.jpeg", caption: "Candid Moments" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.47.58 PM.mp4", caption: "Traditional Glam ✨" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.47.56 PM1.mp4", caption: "Sweety patutti 🎶" },
      { type: "video", src: "./assets/videos/WhatsApp Video 2026-12-06 at 3.47.45 PM.mp4", caption: "complainer" },
      { type: "image", src: "./assets/WhatsApp Image 2026-12-06 at 3.48.04 PM (1).jpeg", caption: "Happy Birthday Drishti! 🎂" }
    ];

    const grid = sec.querySelector(".grid, .scrapbook-grid, div > div");
    if (!grid) return;

    grid.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:22px;margin-top:24px;";
    grid.innerHTML = SCRAPBOOK_ITEMS.map((item, i) => `
      <div class="polaroid-card" data-type="${item.type}" data-src="${item.src}" style="background:#fff;padding:10px 10px 26px;border-radius:4px;box-shadow:0 10px 25px rgba(0,0,0,0.45);transform:rotate(${i % 2 === 0 ? -2 : 2}deg);cursor:pointer;position:relative;">
        ${item.type === "video"
          ? `<div style="position:relative;width:100%;height:215px;background:#090d16;border-radius:2px;overflow:hidden;">
               <video src="${item.src}#t=0.5" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;"></video>
               <span style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.28);color:#fff;font-size:32px;text-shadow:0 2px 10px rgba(0,0,0,0.7);">▶</span>
             </div>`
          : `<img src="${item.src}" loading="lazy" style="width:100%;height:215px;object-fit:cover;display:block;border-radius:2px;" onerror="this.parentElement.style.display='none'" />`
        }
        <p style="color:#1e293b;font-family:'Caveat',cursive,sans-serif;font-size:15px;font-weight:600;text-align:center;margin:10px 0 0;">${item.caption}</p>
      </div>
    `).join("");

    grid.querySelectorAll(".polaroid-card").forEach((card) => {
      card.addEventListener("click", () => {
        markExplored("scrapbook");
        const type = card.dataset.type;
        const src = card.dataset.src;
        const title = card.querySelector("p")?.textContent || "";

        let lb = document.getElementById("drishti-lb");
        if (!lb) {
          lb = document.createElement("div");
          lb.id = "drishti-lb";
          lb.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,0.92);display:flex;flex-direction:column;align-items:center;justify-content:center;z-index:9999;gap:14px;";
          lb.innerHTML = `
            <img id="dlb-img" style="max-width:86vw;max-height:70vh;border:8px solid #fff;border-radius:6px;transition:transform 0.25s;display:none;" />
            <video id="dlb-vid" controls playsinline style="max-width:86vw;max-height:70vh;border:8px solid #fff;border-radius:6px;transition:transform 0.25s;display:none;background:#000;"></video>
            <p id="dlb-cap" style="color:#fef3c7;font-family:'Cinzel',Georgia,serif;font-size:18px;margin:0;"></p>
            <div style="display:flex;gap:12px;">
              <button id="dlb-rot" style="padding:8px 16px;border-radius:999px;border:none;background:#3b82f6;color:#fff;cursor:pointer;">↻ Rotate 90°</button>
              <button id="dlb-cls" style="padding:8px 16px;border-radius:999px;border:none;background:#ef4444;color:#fff;cursor:pointer;">✕ Close</button>
            </div>
          `;
          document.body.appendChild(lb);
          let deg = 0;
          lb.querySelector("#dlb-rot").onclick = () => {
            deg = (deg + 90) % 360;
            lb.querySelector("#dlb-img").style.transform = `rotate(${deg}deg)`;
            lb.querySelector("#dlb-vid").style.transform = `rotate(${deg}deg)`;
          };
          lb.querySelector("#dlb-cls").onclick = () => {
            const v = lb.querySelector("#dlb-vid");
            v.pause();
            lb.style.display = "none";
          };
        }

        const im = lb.querySelector("#dlb-img");
        const vd = lb.querySelector("#dlb-vid");
        im.style.transform = "rotate(0deg)";
        vd.style.transform = "rotate(0deg)";
        lb.querySelector("#dlb-cap").textContent = title;

        if (type === "video") {
          im.style.display = "none";
          vd.style.display = "block";
          vd.src = src;
          vd.play().catch(() => {});
        } else {
          vd.pause();
          vd.style.display = "none";
          im.style.display = "block";
          im.src = src;
        }
        lb.style.display = "flex";
      });
    });
  }

  // --------------------------------------------------------------------------
  // 9. TRANSPARENT BIRTHDAY PHOTO BOOTH (1-STEP CAPTURE & SHARE) & REACTION BOX
  // --------------------------------------------------------------------------
  function initPhotoBooth() {
    if (document.getElementById("birthday-photobooth")) return;

    const sec = document.createElement("section");
    sec.id = "birthday-photobooth";
    sec.style.cssText = "display:block;width:100%;max-width:960px;margin:0 auto;padding:56px 24px 12px;text-align:center;";

    sec.innerHTML = `
      <div style="background:radial-gradient(circle at 50% 25%, rgba(30,58,138,0.28), rgba(6,10,22,0.95));border:1px solid rgba(96,165,250,0.32);border-radius:22px;padding:32px 20px;">
        <h2 style="font-family:'Cinzel',Georgia,serif;font-size:2rem;color:#f8fafc;margin:0 0 8px;">Birthday Photo Booth & Message 📸</h2>
        <p style="color:#94a3b8;max-width:540px;margin:0 auto 20px;font-size:0.95rem;">
          Optional: Snap a celebratory December 7th selfie to save to your device & share with Yatharth, or write a message below!
        </p>

        <video id="pb-video" autoplay playsinline muted style="display:none;width:100%;max-width:420px;border-radius:16px;border:3px solid #fbbf24;transform:scaleX(-1);margin:0 auto 16px;"></video>
        <canvas id="pb-canvas" style="display:none;width:100%;max-width:420px;border-radius:16px;border:3px solid #fbbf24;margin:0 auto 16px;"></canvas>

        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;margin-bottom:10px;">
          <button id="pb-start" type="button" style="padding:11px 22px;border-radius:999px;border:none;background:linear-gradient(135deg,#3b82f6,#60a5fa);color:#fff;font-weight:600;font-size:14px;cursor:pointer;">
            Open Camera 📸
          </button>
          <button id="pb-snap-share" type="button" style="display:none;padding:12px 24px;border-radius:999px;border:none;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 0 18px rgba(16,185,129,0.45);">
            Snap Selfie✨
          </button>
          <button id="pb-retake" type="button" style="display:none;padding:10px 20px;border-radius:999px;border:none;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#0f172a;font-weight:700;font-size:14px;cursor:pointer;">
            Retake Selfie ↻
          </button>
          <button id="pb-stop" type="button" style="display:none;padding:10px 20px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:rgba(15,23,42,0.85);color:#e2e8f0;font-size:14px;cursor:pointer;">
            Close Camera
          </button>
        </div>

        <div style="margin-top:26px;padding-top:22px;border-top:1px solid rgba(148,163,184,0.16);max-width:520px;margin-left:auto;margin-right:auto;">
          <p style="color:#cbd5e1;font-size:0.9rem;margin:0 0 12px;">Write your reaction or a note for Yatharth:</p>
          <div style="display:flex;gap:10px;justify-content:center;align-items:center;flex-wrap:wrap;">
            <input id="pb-reaction-input" type="text" placeholder="Type your reaction here..." maxlength="240"
              style="flex:1;min-width:220px;height:44px;padding:0 16px;border-radius:999px;border:1.5px solid rgba(96,165,250,0.5);background:#0f172a;color:#f8fafc;font-size:14px;outline:none;box-sizing:border-box;" />
            <button id="pb-reaction-send" type="button"
              style="height:44px;padding:0 20px;border-radius:999px;border:none;background:linear-gradient(135deg,#3b82f6,#60a5fa);color:#fff;font-weight:600;font-size:14px;cursor:pointer;white-space:nowrap;">
             feedback✨
            </button>
          </div>
        </div>

        <p id="pb-status" style="color:#a7f3d0;font-size:13px;margin:14px 0 0;min-height:20px;"></p>
      </div>
    `;

    const secretSec = document.getElementById("secret-finale-section");
    if (secretSec && secretSec.parentNode) {
      secretSec.parentNode.insertBefore(sec, secretSec);
    } else {
      const footer = document.querySelector("footer");
      if (footer && footer.parentNode) {
        footer.parentNode.insertBefore(sec, footer);
      } else {
        document.body.appendChild(sec);
      }
    }

    let stream = null;
    const vid = sec.querySelector("#pb-video");
    const cvs = sec.querySelector("#pb-canvas");
    const startBtn = sec.querySelector("#pb-start");
    const snapShareBtn = sec.querySelector("#pb-snap-share");
    const retakeBtn = sec.querySelector("#pb-retake");
    const stopBtn = sec.querySelector("#pb-stop");
    const statusEl = sec.querySelector("#pb-status");
    const rxInput = sec.querySelector("#pb-reaction-input");
    const rxSendBtn = sec.querySelector("#pb-reaction-send");

    function stopStream() {
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
        stream = null;
      }
      vid.style.display = "none";
      snapShareBtn.style.display = "none";
      stopBtn.style.display = "none";
    }

    async function openCamera() {
      try {
        statusEl.textContent = "";
        stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: false });
        vid.srcObject = stream;
        vid.style.display = "block";
        cvs.style.display = "none";
        startBtn.style.display = "none";
        retakeBtn.style.display = "none";
        snapShareBtn.style.display = "inline-block";
        stopBtn.style.display = "inline-block";
      } catch (_) {
        statusEl.textContent = "Camera permission was declined or unavailable.";
      }
    }

    startBtn.addEventListener("click", openCamera);
    retakeBtn.addEventListener("click", openCamera);

    snapShareBtn.addEventListener("click", () => {
      if (!vid.videoWidth) return;
      const scale = Math.min(1, 1080 / vid.videoWidth);
      cvs.width = Math.round(vid.videoWidth * scale);
      cvs.height = Math.round(vid.videoHeight * scale);
      const ctx = cvs.getContext("2d");
      ctx.save();
      ctx.translate(cvs.width, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(vid, 0, 0, cvs.width, cvs.height);
      ctx.restore();

      ctx.fillStyle = "rgba(15, 23, 42, 0.72)";
      ctx.fillRect(0, cvs.height - 52, cvs.width, 52);
      ctx.fillStyle = "#fef3c7";
      ctx.font = "bold 20px Cinzel, Georgia, serif";
      ctx.textAlign = "center";
      ctx.fillText("Happy Birthday, Drishti! • Dec 7 ✨", cvs.width / 2, cvs.height - 18);

      cvs.style.display = "block";
      stopStream();
      retakeBtn.style.display = "inline-block";

      // Download locally to her phone
      const dataUrl = cvs.toDataURL("image/jpeg", 0.82);
      const a = document.createElement("a");
      a.href = dataUrl;
      a.download = "Drishti-Dec7-Selfie.jpg";
      a.click();

      // Upload and send to your ntfy feed
      statusEl.textContent = "Saved to your device & sending to Yatharth...";
      cvs.toBlob(async (blob) => {
        if (!blob) return;
        try {
          const fd = new FormData();
          fd.append("file", blob, "Drishti-Dec7-Selfie.jpg");
          const up = await fetch("https://tmpfiles.org/api/v1/upload", {
            method: "POST",
            body: fd
          });
          const json = await up.json();
          const rawUrl = json?.data?.url || "";
          const directUrl = rawUrl.replace("tmpfiles.org/", "tmpfiles.org/dl/");

          await fetch(SECRET_WISH_CHANNEL, {
            method: "POST",
            headers: {
              "Title": "Drishti's Birthday Selfie!",
              ...(directUrl ? { "Attach": directUrl, "Click": directUrl } : {})
            },
            body: directUrl
              ? `Drishti shared a selfie! Tap to view: ${directUrl}`
              : "Drishti saved a selfie on her device!"
          });
          statusEl.textContent = "Selfie saved & sent to Yatharth! ✨";
        } catch (_) {
          statusEl.textContent = "Selfie saved to your device!";
        }
      }, "image/jpeg", 0.82);
    });

    function submitReaction() {
      const msg = (rxInput.value || "").trim();
      if (!msg) {
        rxInput.focus();
        return;
      }
      statusEl.textContent = "Sending your message to Yatharth...";
      fetch(SECRET_WISH_CHANNEL, {
        method: "POST",
        headers: { "Title": "Drishti's Reaction" },
        body: `Drishti wrote: "${msg}" (${new Date().toLocaleTimeString()})`
      })
        .then(() => {
          rxInput.value = "";
          statusEl.textContent = "Sent to Yatharth! ✨";
        })
        .catch(() => {
          statusEl.textContent = "Could not send right now — try again!";
        });
    }

    rxSendBtn.addEventListener("click", submitReaction);
    rxInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        submitReaction();
      }
    });

    stopBtn.addEventListener("click", () => {
      stopStream();
      startBtn.style.display = "inline-block";
    });
  }

  // --------------------------------------------------------------------------
  // 10. LOCKED "SECRET FINAL VIDEO" VAULT AT THE VERY END OF THE PAGE
  // --------------------------------------------------------------------------
  function initSecretFinale() {
    if (document.getElementById("secret-finale-section")) return;

    const sec = document.createElement("section");
    sec.id = "secret-finale-section";
    sec.style.cssText = "display:block;width:100%;max-width:960px;margin:0 auto;padding:64px 24px 110px;text-align:center;";

    sec.innerHTML = `
      <div id="secret-vault-card" style="background:radial-gradient(circle at 50% 25%, rgba(30,58,138,0.28), rgba(6,10,22,0.95));border:1px solid rgba(251,191,36,0.32);border-radius:22px;padding:36px 24px;box-shadow:0 20px 60px rgba(0,0,0,0.6);position:relative;overflow:hidden;">
        <div id="secret-lock-badge" style="display:inline-block;padding:6px 16px;border-radius:999px;background:rgba(245,158,11,0.16);border:1px solid rgba(251,191,36,0.45);color:#fbbf24;font-size:12px;letter-spacing:1.6px;text-transform:uppercase;margin-bottom:14px;">
          🔒 Locked Final Surprise • <span id="secret-prog-text">0 / 4 Explored</span>
        </div>
        <h2 id="secret-title" style="font-family:'Cinzel',Georgia,serif;font-size:2.1rem;color:#f8fafc;margin:0 0 10px;">
          One Last Surprise For You...
        </h2>
        <p id="secret-sub" style="color:#94a3b8;max-width:560px;margin:0 auto 24px;font-size:0.96rem;">
          Explore the rest of the page first — or click below to unlock the final video!
        </p>

        <div id="secret-checklist" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px;max-width:740px;margin:0 auto 22px;text-align:left;">
          <div id="chk-wish" style="padding:10px 14px;border-radius:12px;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.2);color:#94a3b8;font-size:13px;">⬜ 1. Light the Birthday Cake</div>
          <div id="chk-drone" style="padding:10px 14px;border-radius:12px;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.2);color:#94a3b8;font-size:13px;">⬜ 2. Watch the Sky Drone Show</div>
          <div id="chk-languages" style="padding:10px 14px;border-radius:12px;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.2);color:#94a3b8;font-size:13px;">⬜ 3. Explore 100 Languages</div>
          <div id="chk-scrapbook" style="padding:10px 14px;border-radius:12px;background:rgba(15,23,42,0.75);border:1px solid rgba(148,163,184,0.2);color:#94a3b8;font-size:13px;">⬜ 4. Open a Scrapbook Memory</div>
        </div>

        <div id="secret-prog-wrap" style="width:100%;max-width:460px;height:8px;background:rgba(255,255,255,0.1);border-radius:999px;margin:0 auto 18px;overflow:hidden;">
          <div id="secret-prog-bar" style="width:0%;height:100%;background:linear-gradient(90deg,#3b82f6,#fbbf24);transition:width 0.45s ease;"></div>
        </div>

        <button id="secret-unlock-now" type="button" style="padding:10px 22px;border-radius:999px;border:none;background:linear-gradient(135deg,#f59e0b,#fbbf24);color:#0f172a;font-weight:700;font-size:14px;cursor:pointer;box-shadow:0 0 18px rgba(245,158,11,0.4);">
          Unlock Final Video ✨
        </button>

        <div id="secret-video-stage" style="display:none;margin-top:26px;animation:fadeInSecret 0.8s ease forwards;">
          <p id="secret-disclaimer" style="display:inline-block;padding:6px 16px;margin:0 0 16px;border-radius:999px;background:rgba(148,163,184,0.14);border:1px solid rgba(148,163,184,0.35);color:#cbd5e1;font-size:13px;font-style:italic;">
            skip this (Not necessary)
          </p>
          <br />
          <video id="secret-final-video" controls playsinline preload="auto"
            style="width:100%;max-width:780px;max-height:72vh;border-radius:16px;border:2px solid rgba(251,191,36,0.55);box-shadow:0 0 40px rgba(251,191,36,0.25);background:#000;">
          </video>
          <p id="secret-vid-err" style="color:#fca5a5;font-size:13px;margin-top:10px;display:none;"></p>
          <div style="margin-top:14px;">
            <button id="secret-skip-btn" type="button" style="padding:8px 18px;border-radius:999px;border:1px solid rgba(148,163,184,0.35);background:rgba(15,23,42,0.85);color:#94a3b8;font-size:13px;cursor:pointer;">
              skip this (Not necessary) →
            </button>
          </div>
        </div>
      </div>
    `;

    const footer = document.querySelector("footer");
    if (footer && footer.parentNode) {
      footer.parentNode.insertBefore(sec, footer);
    } else {
      document.body.appendChild(sec);
    }

    const st = document.createElement("style");
    st.textContent = `@keyframes fadeInSecret { from { opacity:0; transform:translateY(14px); } to { opacity:1; transform:translateY(0); } }`;
    document.head.appendChild(st);

    const finalVid = document.getElementById("secret-final-video");
    const vidErr = document.getElementById("secret-vid-err");
    let srcIdx = 0;

    function loadSecretVideoSource(idx) {
      if (!finalVid) return;
      if (idx >= SECRET_VIDEO_SOURCES.length) {
        if (vidErr) {
          vidErr.style.display = "block";
          vidErr.textContent = "Video file not found in assets/videos/secret-finale.mp4 — make sure it is pushed to GitHub!";
        }
        return;
      }
      finalVid.src = SECRET_VIDEO_SOURCES[idx];
      finalVid.load();
    }

    finalVid.addEventListener("error", () => {
      srcIdx++;
      loadSecretVideoSource(srcIdx);
    });

    function unlockAllSections() {
      markExplored("wish");
      markExplored("drone");
      markExplored("languages");
      markExplored("scrapbook");
    }

    sec.querySelector("#secret-unlock-now").addEventListener("click", unlockAllSections);

    sec.querySelector("#secret-skip-btn").addEventListener("click", () => {
      const stage = document.getElementById("secret-video-stage");
      const sub = document.getElementById("secret-sub");
      if (finalVid) finalVid.pause();
      if (stage) stage.style.display = "none";
      if (sub) sub.textContent = "Skipped — Happy Birthday once again, Drishti! ✨";
    });

    let vaultOpened = false;

    function refreshVaultUI() {
      const keys = ["wish", "drone", "languages", "scrapbook"];
      const labels = {
        wish: "1. Light the Birthday Cake",
        drone: "2. Watch the Sky Drone Show",
        languages: "3. Explore 100 Languages",
        scrapbook: "4. Open a Scrapbook Memory"
      };

      let done = 0;
      keys.forEach((k) => {
        const el = document.getElementById(`chk-${k}`);
        if (progressState[k]) {
          done++;
          if (el) {
            el.textContent = `✅ ${labels[k]}`;
            el.style.borderColor = "rgba(52,211,153,0.5)";
            el.style.color = "#a7f3d0";
          }
        }
      });

      const pct = (done / keys.length) * 100;
      const bar = document.getElementById("secret-prog-bar");
      const txt = document.getElementById("secret-prog-text");
      if (bar) bar.style.width = `${pct}%`;
      if (txt) txt.textContent = `${done} / 4 Explored`;

      if (done === keys.length && !vaultOpened) {
        vaultOpened = true;
        const badge = document.getElementById("secret-lock-badge");
        const title = document.getElementById("secret-title");
        const sub = document.getElementById("secret-sub");
        const checklist = document.getElementById("secret-checklist");
        const progWrap = document.getElementById("secret-prog-wrap");
        const unlockBtn = document.getElementById("secret-unlock-now");
        const stage = document.getElementById("secret-video-stage");

        if (badge) {
          badge.innerHTML = "🔓 Unlocked • For Drishti Only";
          badge.style.background = "rgba(16,185,129,0.2)";
          badge.style.borderColor = "rgba(52,211,153,0.55)";
          badge.style.color = "#6ee7b7";
        }
        if (title) title.textContent = "Happy Birthday, Drishti ✨";
        if (sub) sub.textContent = "You unlocked the final bonus clip:";
        if (checklist) checklist.style.display = "none";
        if (progWrap) progWrap.style.display = "none";
        if (unlockBtn) unlockBtn.style.display = "none";
        if (stage) stage.style.display = "block";

        loadSecretVideoSource(0);
      }
    }

    onProgressChange = refreshVaultUI;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        unlockAllSections();
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(sec);
  }

  function boot() {
    initMidnightLock();
    initHero();
    initCake();
    initDroneShow();
    initOrganicButterflies();
    initLanguages();
    initLakeside();
    initSoundtrack();
    initScrapbook();
    initPhotoBooth();
    initSecretFinale();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();