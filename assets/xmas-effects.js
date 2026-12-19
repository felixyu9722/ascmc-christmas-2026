(function () {
  "use strict";

  const THEME_KEY = "ascmc_xmas2026_theme";
  const VALID_THEMES = new Set(["light", "dark", "snow"]);
  const darkMql = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  const segBtns = Array.from(document.querySelectorAll("[data-theme-btn]"));
  const themeListeners = [];

  function getActiveTheme() {
    const t = document.documentElement.getAttribute("data-theme");
    return VALID_THEMES.has(t) ? t : "light";
  }

  function applyTheme(theme, persist) {
    const safe = VALID_THEMES.has(theme) ? theme : "light";
    document.documentElement.setAttribute("data-theme", safe);
    segBtns.forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-theme-btn") === safe));
    });
    if (persist) {
      try {
        sessionStorage.setItem(THEME_KEY, safe);
      } catch (e) {}
    }
    themeListeners.forEach((fn) => fn(safe));
  }

  applyTheme(getActiveTheme(), false);

  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      applyTheme(btn.getAttribute("data-theme-btn"), true);
    });
  });

  if (darkMql) {
    const onSysChange = (e) => {
      try { sessionStorage.removeItem(THEME_KEY); } catch (err) {}
      applyTheme(e.matches ? "dark" : "light", false);
    };
    if (typeof darkMql.addEventListener === "function") darkMql.addEventListener("change", onSysChange);
  }

  /* 2. Sticky Header Scroll Separation */
  const header = document.querySelector(".site-header");
  if (header && !header.classList.contains("solid")) {
    const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 18);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  /* 3. Gentle Scroll Reveal */
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-ready");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -24px 0px" }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  }

  /* 4. Live Countdown to 2026-12-25 11:00 AM MYT (Christmas Thanksgiving Service) */
  const i18n = window.ASCMC_I18N;
  const isEn = () => Boolean(i18n && i18n.getLang() === "en");

  const cdGrid = document.getElementById("countdown-grid");
  if (cdGrid) {
    const targetMs = new Date("2026-12-25T11:00:00+08:00").getTime();
    const dEl = document.getElementById("cd-days");
    const hEl = document.getElementById("cd-hours");
    const mEl = document.getElementById("cd-mins");
    const sEl = document.getElementById("cd-secs");
    const lbl = document.getElementById("countdown-date-label");

    const tick = () => {
      const now = Date.now();
      const diff = targetMs - now;
      if (diff <= 0) {
        if (lbl) lbl.textContent = isEn() ? i18n.t("cd.done") : "普世欢腾！2026 圣诞感恩崇拜 · 愿主平安与您同在";
        if (dEl) dEl.textContent = "0";
        if (hEl) hEl.textContent = "00";
        if (mEl) mEl.textContent = "00";
        if (sEl) sEl.textContent = "00";
        return;
      }
      if (dEl) dEl.textContent = String(Math.floor(diff / 86400000));
      if (hEl) hEl.textContent = String(Math.floor((diff % 86400000) / 3600000)).padStart(2, "0");
      if (mEl) mEl.textContent = String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0");
      if (sEl) sEl.textContent = String(Math.floor((diff % 60000) / 1000)).padStart(2, "0");
    };
    tick();
    window.setInterval(tick, 1000);
  }

  /* 4b. Aman Central Caroling Mini Countdown & One-Click Calendar Reminder (.ics) */
  const carolCd = document.getElementById("carol-countdown");
  if (carolCd) {
    const carolStartMs = new Date("2026-12-23T20:00:00+08:00").getTime();
    const carolEndMs = new Date("2026-12-23T21:00:00+08:00").getTime();
    const updateCarolCd = () => {
      const now = Date.now();
      if (now >= carolEndMs) {
        carolCd.textContent = isEn() ? i18n.t("ev.cdDone") : "感恩圆满完成！感谢弟兄姐妹与亲友同来欢庆 🎶";
      } else if (now >= carolStartMs) {
        carolCd.textContent = isEn() ? i18n.t("ev.cdLive") : "🎶 献唱正在 Aman Central 中央大厅进行中！欢迎前来聆听";
      } else {
        const diff = carolStartMs - now;
        const d = Math.floor(diff / 86400000);
        const h = Math.floor((diff % 86400000) / 3600000);
        const m = Math.floor((diff % 3600000) / 60000);
        carolCd.textContent = isEn()
          ? i18n.t("ev.cdPrefix").replace("{d}", d).replace("{h}", h).replace("{m}", m)
          : `距离报佳音献唱还有 ${d} 天 ${h} 小时 ${m} 分钟`;
      }
    };
    updateCarolCd();
    window.setInterval(updateCarolCd, 30000);
    if (i18n) i18n.onChange(updateCarolCd);
  }

  const calBtn = document.getElementById("btn-add-calendar");
  if (calBtn) {
    calBtn.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ASCMC//Christmas 2026//ZH",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:ascmc-caroling-20261223@ascmc-christmas-2026.vercel.app",
        "DTSTAMP:20261219T120000Z",
        "DTSTART:20261223T120000Z",
        "DTEND:20261223T130000Z",
        "SUMMARY:ASCMC 圣诞报佳音诗班献唱（Aman Central）",
        "LOCATION:Aman Central Central Atrium, Alor Setar, Kedah, Malaysia",
        "DESCRIPTION:亚罗士打华人卫理公会（ASCMC）2026年圣诞报佳音献唱！大字歌本：https://ascmc-christmas-2026.vercel.app/choir.html",
        "BEGIN:VALARM",
        "TRIGGER:-PT60M",
        "ACTION:DISPLAY",
        "DESCRIPTION:提醒：今晚 8:00 PM ASCMC 在 Aman Central 圣诞报佳音献唱！",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ASCMC_2026_AmanCentral_圣诞报佳音.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
  }

  const serviceCalBtn = document.getElementById("btn-add-service-cal");
  if (serviceCalBtn) {
    serviceCalBtn.addEventListener("click", () => {
      const ics = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//ASCMC//Christmas 2026//ZH",
        "CALSCALE:GREGORIAN",
        "BEGIN:VEVENT",
        "UID:ascmc-service-20261225@ascmc-christmas-2026.vercel.app",
        "DTSTAMP:20261219T144500Z",
        "DTSTART:20261225T030000Z",
        "DTEND:20261225T043000Z",
        "SUMMARY:ASCMC 2026 圣诞感恩崇拜",
        "LOCATION:Alor Setar Chinese Methodist Church, 36-A Lebuhraya Darul Aman, 05100 Alor Setar, Kedah",
        "DESCRIPTION:亚罗士打华人卫理公会（ASCMC）2026年圣诞感恩崇拜，早上 11:00 AM。诚邀弟兄姐妹与亲友一同出席！",
        "BEGIN:VALARM",
        "TRIGGER:-PT60M",
        "ACTION:DISPLAY",
        "DESCRIPTION:提醒：今早 11:00 AM 亚罗士打华人卫理公会圣诞感恩崇拜！",
        "END:VALARM",
        "END:VEVENT",
        "END:VCALENDAR"
      ].join("\r\n");
      const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "ASCMC_2026_圣诞感恩崇拜_11AM.ics";
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1200);
    });
  }

  /* 5. Layered Parallax Relief Effect (Mouse on Desktop + Scroll on Mobile) */
  const heroSection = document.getElementById("hero-section");
  const prefersReduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (heroSection && !prefersReduced) {
    let targetX = 0, targetY = 0, targetS = 0;
    let curX = 0, curY = 0, curS = 0;
    let rafRunning = false;

    function tickParallax() {
      curX += (targetX - curX) * 0.085;
      curY += (targetY - curY) * 0.085;
      curS += (targetS - curS) * 0.1;
      heroSection.style.setProperty("--px", curX.toFixed(4));
      heroSection.style.setProperty("--py", curY.toFixed(4));
      heroSection.style.setProperty("--ps", curS.toFixed(4));
      if (Math.abs(targetX - curX) > 0.001 || Math.abs(targetY - curY) > 0.001 || Math.abs(targetS - curS) > 0.001) {
        requestAnimationFrame(tickParallax);
      } else {
        rafRunning = false;
      }
    }

    function kickParallax() {
      if (!rafRunning) {
        rafRunning = true;
        requestAnimationFrame(tickParallax);
      }
    }

    heroSection.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const r = heroSection.getBoundingClientRect();
      targetX = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2));
      targetY = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2));
      kickParallax();
    }, { passive: true });

    heroSection.addEventListener("pointerleave", () => {
      targetX = 0;
      targetY = 0;
      kickParallax();
    }, { passive: true });

    const onScrollParallax = () => {
      const progress = Math.max(0, Math.min(1, window.scrollY / 620));
      targetS = progress;
      kickParallax();
    };
    window.addEventListener("scroll", onScrollParallax, { passive: true });
  }

  /* 6. Ambient Snowfall / Golden Sparkles (Intensity scales up in "snow" mode) */
  const isHome = Boolean(document.getElementById("hero-artwork"));
  if (isHome) {
    let snowLoopId = null;
    const spawnFlake = (mode) => {
      if (document.hidden) return;
      const isSnow = mode === "snow";
      const isDark = mode === "dark";
      const flake = document.createElement("span");
      flake.className = "snow-flake";
      const size = isSnow ? (2.8 + Math.random() * 5.8) : (3 + Math.random() * 4.2);
      const startX = Math.random() * window.innerWidth;
      const drift = isSnow ? ((Math.random() - 0.35) * 140) : ((Math.random() - 0.5) * 85);
      const dur = isSnow ? (6200 + Math.random() * 5200) : (7800 + Math.random() * 5200);
      flake.style.width = `${size.toFixed(1)}px`;
      flake.style.height = `${size.toFixed(1)}px`;
      flake.style.backgroundColor = isSnow
        ? "rgba(255, 255, 255, 0.92)"
        : isDark
          ? "rgba(255, 250, 232, 0.78)"
          : "rgba(218, 174, 72, 0.42)";
      flake.style.boxShadow = isSnow
        ? "0 0 8px rgba(210, 236, 255, 0.85)"
        : isDark
          ? "0 0 6px rgba(255, 245, 210, 0.65)"
          : "none";
      document.body.appendChild(flake);

      const t0 = performance.now();
      const swayFreq = isSnow ? (2 + Math.random() * 1.5) : 2.5;
      const swayAmp = isSnow ? (14 + Math.random() * 16) : 14;
      const maxOp = isSnow ? (0.62 + Math.random() * 0.32) : (isDark ? 0.74 : 0.50);
      const step = (ts) => {
        const t = Math.min(1, (ts - t0) / dur);
        const x = startX + drift * t + Math.sin(t * Math.PI * swayFreq) * swayAmp;
        const y = -12 + t * (window.innerHeight + 30);
        const op = t < 0.08 ? t / 0.08 : (t > 0.88 ? (1 - t) / 0.12 : 1);
        flake.style.opacity = (op * maxOp).toFixed(2);
        flake.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
        if (t < 1) requestAnimationFrame(step);
        else flake.remove();
      };
      requestAnimationFrame(step);
    };

    const restartSnowLoop = (mode) => {
      if (snowLoopId) window.clearInterval(snowLoopId);
      const intervalMs = mode === "snow" ? 190 : 560;
      if (mode === "snow") {
        // Seed a cozy burst immediately when user switches into "下雪了"
        for (let i = 0; i < 10; i++) {
          window.setTimeout(() => spawnFlake("snow"), i * 65);
        }
      }
      snowLoopId = window.setInterval(() => spawnFlake(getActiveTheme()), intervalMs);
    };

    restartSnowLoop(getActiveTheme());
    themeListeners.push(restartSnowLoop);
  }

  /* 6. Hero Sky FX: Day Roof-Arcing Birds (L→R then R→L) & Night Twinkling / Shooting Stars */
  const heroSky = document.getElementById("hero-sky-fx");
  if (heroSky) {
    const dayLayer = document.createElement("div");
    dayLayer.className = "sky-layer sky-layer-day";
    const nightLayer = document.createElement("div");
    nightLayer.className = "sky-layer sky-layer-night";
    heroSky.appendChild(dayLayer);
    heroSky.appendChild(nightLayer);

    [
      [13, 14, 2.2, 0.2], [24, 9, 1.8, 1.1], [34, 15, 2.4, 2.3],
      [67, 12, 2.0, 0.7], [78, 17, 2.5, 1.8], [88, 9, 1.9, 2.9],
      [18, 26, 1.7, 1.4], [83, 27, 2.1, 0.9]
    ].forEach(([lx, ty, sz, delay]) => {
      const s = document.createElement("span");
      s.className = "sky-twinkle-star";
      s.style.left = `${lx}%`;
      s.style.top = `${ty}%`;
      s.style.width = `${sz}px`;
      s.style.height = `${sz}px`;
      s.style.animationDelay = `${delay}s`;
      nightLayer.appendChild(s);
    });

    // Gentle daytime bird flock arcing slowly above the church roof peak (L→R then R→L)
    const BIRD_SVG = (flapDur, flapDelay) =>
      `<svg class="sky-bird-svg" viewBox="0 0 32 20" fill="none" xmlns="http://www.w3.org/2000/svg">` +
      `<path class="bird-wing bird-wing-l" style="animation-duration:${flapDur}s;animation-delay:${flapDelay}s" d="M16 12.5 C11.5 6.2, 5.5 4.8, 1.2 8.2 C6.2 7.6, 11.2 9.4, 16 14.2 Z" fill="currentColor"/>` +
      `<path class="bird-wing bird-wing-r" style="animation-duration:${flapDur}s;animation-delay:${flapDelay}s" d="M16 12.5 C20.5 6.2, 26.5 4.8, 30.8 8.2 C25.8 7.6, 20.8 9.4, 16 14.2 Z" fill="currentColor"/>` +
      `</svg>`;

    let birdCycleToken = 0;
    let nextBirdLeftToRight = true;
    let birdPauseTimer = null;

    function clearDayBirds() {
      dayLayer.querySelectorAll(".sky-bird").forEach((el) => el.remove());
    }

    function launchBirdFlockSequential(leftToRight, token, onAllFinished) {
      if (token !== birdCycleToken || getActiveTheme() !== "light") return;
      if (document.hidden) {
        window.setTimeout(() => launchBirdFlockSequential(leftToRight, token, onAllFinished), 1500);
        return;
      }

      const flockSize = 3;
      const baseDur = 17200;
      let finishedCount = 0;

      for (let i = 0; i < flockSize; i++) {
        const bird = document.createElement("span");
        bird.className = "sky-bird";
        const size = (19 - i * 2.2).toFixed(1);
        const flapDur = (0.98 + i * 0.11).toFixed(2);
        const flapDelay = (i * 0.22).toFixed(2);
        bird.style.width = `${size}px`;
        bird.style.height = `${(Number(size) * 0.62).toFixed(1)}px`;
        bird.innerHTML = BIRD_SVG(flapDur, flapDelay);
        dayLayer.appendChild(bird);

        const trailU = i * 0.032;
        const vertOffsetRatio = i === 1 ? 0.022 : (i === 2 ? -0.012 : 0);
        const dur = baseDur + i * 320;
        const startTs = performance.now() + i * 280;

        const evalArchYRatio = (u) => {
          const clampedU = Math.max(0, Math.min(1, u));
          const wingY = 0.255 - 0.01 * clampedU;
          const archLift = 0.212 * Math.pow(Math.sin(clampedU * Math.PI), 1.15);
          return wingY - archLift + vertOffsetRatio;
        };

        const animateBird = (ts) => {
          if (token !== birdCycleToken) {
            bird.remove();
            return;
          }
          const elapsed = ts - startTs;
          if (elapsed < 0) {
            bird.style.opacity = "0";
            requestAnimationFrame(animateBird);
            return;
          }
          const t = Math.min(1, elapsed / dur);
          const w = heroSky.clientWidth || 960;
          const h = heroSky.clientHeight || 480;
          const uLead = leftToRight ? 0.03 + t * 0.94 : 0.97 - t * 0.94;
          const u = leftToRight ? uLead - trailU : uLead + trailU;
          const px = u * w;
          const py = evalArchYRatio(u) * h + Math.sin(t * Math.PI * 3.0 + i) * 3.2;

          const du = leftToRight ? 0.02 : -0.02;
          const dyPx = (evalArchYRatio(u + du) - evalArchYRatio(u)) * h;
          const dxPx = Math.abs(du * w) || 1;
          const pitchDeg = Math.max(-12, Math.min(10, (Math.atan2(dyPx, dxPx) * 180) / Math.PI * 0.65));

          let op = 0.76;
          if (t < 0.12) op = (t / 0.12) * 0.76;
          else if (t > 0.88) op = ((1 - t) / 0.12) * 0.76;

          const flip = leftToRight ? 1 : -1;
          bird.style.opacity = Math.max(0, op).toFixed(3);
          bird.style.transform = `translate3d(${px.toFixed(1)}px, ${py.toFixed(1)}px, 0) scaleX(${flip}) rotate(${pitchDeg.toFixed(1)}deg)`;

          if (t < 1) {
            requestAnimationFrame(animateBird);
          } else {
            bird.remove();
            finishedCount += 1;
            if (finishedCount === flockSize && typeof onAllFinished === "function") {
              onAllFinished();
            }
          }
        };
        requestAnimationFrame(animateBird);
      }
    }

    function runNextBirdPass(token) {
      if (token !== birdCycleToken || getActiveTheme() !== "light") return;
      const dir = nextBirdLeftToRight;
      nextBirdLeftToRight = !nextBirdLeftToRight;
      launchBirdFlockSequential(dir, token, () => {
        birdPauseTimer = window.setTimeout(() => runNextBirdPass(token), 2400);
      });
    }

    function syncSkyForTheme(mode) {
      birdCycleToken += 1;
      if (birdPauseTimer) window.clearTimeout(birdPauseTimer);
      clearDayBirds();
      if (mode === "light") {
        nextBirdLeftToRight = true;
        birdPauseTimer = window.setTimeout(() => runNextBirdPass(birdCycleToken), 700);
      }
    }

    syncSkyForTheme(getActiveTheme());
    themeListeners.push(syncSkyForTheme);

    const lanes = [
      { x0: 0.10, y0: 0.07, x1: 0.42, y1: 0.065 },
      { x0: 0.06, y0: 0.22, x1: 0.35, y1: 0.12 },
      { x0: 0.58, y0: 0.09, x1: 0.92, y1: 0.06 },
      { x0: 0.92, y0: 0.24, x1: 0.66, y1: 0.14 }
    ];
    let lastLane = -1;

    function launchMeteor() {
      if (document.hidden || getActiveTheme() !== "dark") return;
      const m = document.createElement("span");
      m.className = "sky-meteor";
      const len = 36 + Math.random() * 20;
      m.style.width = `${len.toFixed(0)}px`;
      nightLayer.appendChild(m);

      let idx = Math.floor(Math.random() * lanes.length);
      if (idx === lastLane) idx = (idx + 1) % lanes.length;
      lastLane = idx;
      const l = lanes[idx];
      const dur = 2800 + Math.random() * 1000;
      const t0 = performance.now();

      const step = (ts) => {
        const t = Math.min(1, (ts - t0) / dur);
        const w = heroSky.clientWidth || 960;
        const h = heroSky.clientHeight || 480;
        const x0 = l.x0 * w, y0 = l.y0 * h;
        const dx = (l.x1 - l.x0) * w, dy = (l.y1 - l.y0) * h;
        const deg = (Math.atan2(dy, dx) * 180) / Math.PI;
        const rad = (deg * Math.PI) / 180;
        const p = t * (2 - t) * 0.35 + t * 0.65;
        const op = Math.pow(Math.sin(t * Math.PI), 1.35) * 0.8;
        const sx = 0.55 + Math.sin(t * Math.PI) * 0.45;
        const hx = x0 + dx * p, hy = y0 + dy * p;
        const tx = hx - Math.cos(rad) * len * sx, ty = hy - Math.sin(rad) * len * sx;
        m.style.opacity = op.toFixed(3);
        m.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0) rotate(${deg.toFixed(1)}deg) scaleX(${sx.toFixed(2)})`;
        if (t < 1) requestAnimationFrame(step);
        else m.remove();
      };
      requestAnimationFrame(step);
    }

    window.setInterval(launchMeteor, 5200);
    window.setTimeout(launchMeteor, 900);
  }

  /* 7. Interactive Clickable Christmas Tree (5 Rotating Light + Sound + Particle Effects) */
  const treeBtn = document.getElementById("tree-hotspot");
  const treeOverlay = document.getElementById("tree-fx-overlay");
  const treeLabel = document.getElementById("tree-effect-label");
  const treeHint = document.getElementById("tree-hint-pill");
  const soundBtn = document.getElementById("sound-toggle-btn");
  const soundLabel = document.getElementById("sound-label");

  let soundEnabled = true;
  if (soundBtn) {
    const syncSoundLabel = () => {
      if (!soundLabel) return;
      if (soundEnabled) soundLabel.textContent = isEn() ? i18n.t("sound.on") : "铃声已开";
      else soundLabel.textContent = isEn() ? i18n.t("sound.off") : "已静音";
    };
    soundBtn.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      soundBtn.setAttribute("aria-pressed", String(soundEnabled));
      syncSoundLabel();
    });
    if (i18n) i18n.onChange(syncSoundLabel);
  }

  // Gentle synthesized music-box chime using Web Audio API (no external MP3 needed)
  let audioCtx = null;
  function playChristmasChime(modeIdx) {
    if (!soundEnabled) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const melodies = [
        [523.25, 659.25, 783.99], // C-E-G
        [659.25, 783.99, 1046.5], // E-G-C
        [587.33, 739.99, 880.0],  // D-F#-A
        [783.99, 659.25, 1046.5], // G-E-C
        [523.25, 659.25, 783.99, 1046.5]
      ];
      const notes = melodies[modeIdx % melodies.length];
      notes.forEach((freq, i) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = audioCtx.currentTime + i * 0.11;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.09, start + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(start);
        osc.stop(start + 0.75);
      });
    } catch (e) {}
  }

  // Shared particle layer for blank-area clicks & Christmas tree bursts
  const pLayer = document.createElement("div");
  pLayer.className = "sparkle-layer no-print";
  pLayer.setAttribute("aria-hidden", "true");
  document.body.appendChild(pLayer);

  const SVGS = {
    heart: (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
    cross: (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M10.1 2.2h3.8v6.2h5.7v3.8h-5.7v9.4h-3.8v-9.4H4.4V8.4h5.7V2.2z"/></svg>`,
    star: (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 2l2.9 6.26L22 9.27l-5 4.87L18.18 22 12 18.27 5.82 22 7 14.14 2 9.27l7.1-1.01L12 2z"/></svg>`,
    snow: (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><line x1="4.9" y1="4.9" x2="19.1" y2="19.1"/><line x1="19.1" y1="4.9" x2="4.9" y2="19.1"/></svg>`,
    note: (c, s) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="${c}"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>`
  };

  function spawnParticles(x, y, kinds, colors, count, spread) {
    const t0 = performance.now();
    for (let i = 0; i < count; i++) {
      const kind = kinds[i % kinds.length];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const size = 16 + Math.random() * 11;
      const el = document.createElement("span");
      el.className = "sparkle-particle";
      el.innerHTML = SVGS[kind](color, size.toFixed(1));
      pLayer.appendChild(el);

      const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.9;
      const dist = (spread || 65) * (0.45 + Math.random() * 0.85);
      const rise = 68 + Math.random() * 90;
      const dur = 1150 + Math.random() * 520;
      const delay = i * 24;
      const rot0 = (Math.random() - 0.5) * 28;
      const rotD = (Math.random() - 0.5) * 50;

      const step = (ts) => {
        const elapsed = ts - t0 - delay;
        if (elapsed < 0) {
          el.style.opacity = "0";
          requestAnimationFrame(step);
          return;
        }
        const t = Math.min(1, elapsed / dur);
        const e = 1 - Math.pow(1 - t, 3);
        const cx = x + Math.cos(angle) * dist * e + Math.sin(t * Math.PI * 2.2) * 14 * t;
        const cy = y - rise * e;
        const sc = t < 0.16 ? 0.3 + (t / 0.16) * 0.9 : 1.0 - (t - 0.16) * 0.25;
        const op = t < 0.12 ? t / 0.12 : (t > 0.58 ? Math.max(0, 1 - (t - 0.58) / 0.42) : 0.96);
        el.style.opacity = op.toFixed(3);
        el.style.transform = `translate3d(${(cx - size / 2).toFixed(1)}px, ${(cy - size / 2).toFixed(1)}px, 0) scale(${sc.toFixed(2)}) rotate(${(rot0 + rotD * e).toFixed(1)}deg)`;
        if (t < 1) requestAnimationFrame(step);
        else el.remove();
      };
      requestAnimationFrame(step);
    }
  }

  function showBlessingToast(x, y, text) {
    const el = document.createElement("div");
    el.className = "tree-blessing-toast no-print";
    el.textContent = text;
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    document.body.appendChild(el);
    window.setTimeout(() => el.remove(), 1950);
  }

  if (treeBtn && treeOverlay) {
    // Pinpoint bauble centers measured directly inside assets/xmas-tree-cutout.png (580x900)
    const BULB_COORDS = [
      [42.2, 25.0], [57.8, 24.0], [62.5, 32.5], [40.0, 36.8],
      [52.2, 40.5], [65.0, 42.0], [32.0, 46.8], [41.8, 50.8],
      [67.2, 51.8], [72.2, 56.0], [60.5, 57.5], [47.8, 60.5],
      [26.5, 64.0], [73.8, 67.2], [43.8, 76.5], [63.0, 76.0],
      [25.0, 84.0], [68.2, 82.0], [81.8, 81.2]
    ];

    const TREE_MODES = [
      {
        name: "暖金星光 · 伯利恒之星",
        blessing: "✦ 平安喜乐 · 以马内利 ✦",
        kinds: ["star", "heart"],
        colors: ["#F5CB5C", "#FFE89A", "#E67E45", "#D94B4B"]
      },
      {
        name: "七彩圣诞灯串 · 普世欢腾",
        blessing: "🎄 圣诞快乐 · 满有盼望 🎄",
        kinds: ["star", "heart", "cross"],
        colors: ["#FF5E5B", "#FFD166", "#06D6A0", "#4EA8DE", "#F78FB3"]
      },
      {
        name: "圣洁雪花飘落 · 平安夜",
        blessing: "❄️ 静享天赐安眠 ❄️",
        kinds: ["snow", "star"],
        colors: ["#FFFFFF", "#BEE3F8", "#F5D78E", "#90CDF4"]
      },
      {
        name: "欢庆诗班音符 · 天使高歌",
        blessing: "♪ 荣耀归于至高神 ♪",
        kinds: ["note", "star", "heart"],
        colors: ["#F5CB5C", "#E05A47", "#3B82B6", "#4AA882"]
      },
      {
        name: "璀璨十字星芒 · 主爱常存",
        blessing: "✝ 愿主恩典常与您同在 ✝",
        kinds: ["cross", "star", "heart"],
        colors: ["#F2C94C", "#D64545", "#E98B9E", "#5B9BD5"]
      }
    ];

    let treeModeIdx = -1;

    function renderTreeLights(modeIdx) {
      treeOverlay.innerHTML = "";
      const halo = document.createElement("span");
      halo.className = "tree-star-halo";
      treeOverlay.appendChild(halo);

      const mode = TREE_MODES[modeIdx];
      BULB_COORDS.forEach(([bx, by], i) => {
        const bulb = document.createElement("span");
        bulb.className = "tree-bulb";
        const c = mode.colors[i % mode.colors.length];
        bulb.style.left = `${bx}%`;
        bulb.style.top = `${by}%`;
        bulb.style.backgroundColor = c;
        bulb.style.boxShadow = `0 0 10px 3px ${c}`;
        bulb.style.animationDelay = `${(i * 0.13).toFixed(2)}s`;
        treeOverlay.appendChild(bulb);
      });
    }

    const syncTreeCopy = () => {
      if (treeModeIdx < 0) {
        if (treeHint) treeHint.textContent = isEn() ? i18n.t("hero.hint") : "点我点灯 ✨";
        if (treeLabel) treeLabel.textContent = isEn() ? i18n.t("hero.statusDefault") : "轻点左侧圣诞树，切换 5 种圣诞灯饰与祝福效果";
        return;
      }
      const mode = TREE_MODES[treeModeIdx];
      const name = isEn() ? i18n.t(`tree.${treeModeIdx}.name`) : mode.name;
      if (treeHint) treeHint.textContent = isEn() ? i18n.t("hero.hintCount").replace("{n}", treeModeIdx + 1) : `切换效果 (${treeModeIdx + 1}/5)`;
      if (treeLabel) treeLabel.textContent = isEn() ? i18n.t("hero.statusActive").replace("{name}", name) : `当前灯饰：${name}（再点圣诞树可继续切换）`;
    };
    if (i18n) i18n.onChange(syncTreeCopy);

    treeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      treeModeIdx = (treeModeIdx + 1) % TREE_MODES.length;
      const mode = TREE_MODES[treeModeIdx];
      renderTreeLights(treeModeIdx);
      playChristmasChime(treeModeIdx);
      syncTreeCopy();

      const rect = treeBtn.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.35;
      spawnParticles(cx, cy, mode.kinds, mode.colors, 14, 110);
      const blessing = isEn() ? i18n.t(`tree.${treeModeIdx}.blessing`) : mode.blessing;
      showBlessingToast(cx, Math.max(76, rect.top - 4), blessing);
    });
  }

  /* 8. Blank-Area Click Festive Burst (Hearts + Crosses + Stars + Snowflakes) */
  const INTERACTIVE_SEL =
    "a, button, input, textarea, select, label, summary, iframe, [role='button'], [role='tab'], .no-sparkle";

  window.addEventListener("click", (e) => {
    if (e.detail === 0) return;
    if (e.target && e.target.closest && e.target.closest(INTERACTIVE_SEL)) return;
    const theme = getActiveTheme();
    const colors = theme === "snow"
      ? ["#FFFFFF", "#BEE3F8", "#F4C97A", "#90CDF4", "#E2F2FF"]
      : theme === "dark"
        ? ["#FF7568", "#F5CB6E", "#FF9BB3", "#7CC0F5", "#7CE0AC"]
        : ["#C42E36", "#C99332", "#1F6B52", "#E26A85", "#2F70A8"];
    spawnParticles(e.clientX, e.clientY, ["heart", "cross", "star", "snow"], colors, 8, 64);
  }, { passive: true });

  /* 9. Sequential Low-Volume Background Music Player (1 → 2 → 3 → 4 → loop) */
  const BGM_TRACKS = [
    { src: "assets/bgm/bgm-1.mp3", title: "Christmas Morning Bells" },
    { src: "assets/bgm/bgm-2.mp3", title: "Malaysian Christmas Joy" },
    { src: "assets/bgm/bgm-3.mp3", title: "Sleigh Bell Joy" },
    { src: "assets/bgm/bgm-4.mp3", title: "Hush, Little Church" }
  ];
  const BGM_VOL = 0.20; // Gentle, soft background-music volume
  const BGM_IDX_KEY = "ascmc_xmas2026_bgm_idx";
  const BGM_PAUSE_KEY = "ascmc_xmas2026_bgm_paused";

  let bgmIdx = 0;
  let userPaused = false;
  try {
    const savedIdx = parseInt(sessionStorage.getItem(BGM_IDX_KEY) || "0", 10);
    if (!Number.isNaN(savedIdx) && savedIdx >= 0 && savedIdx < BGM_TRACKS.length) bgmIdx = savedIdx;
    userPaused = sessionStorage.getItem(BGM_PAUSE_KEY) === "1";
  } catch (e) {}

  const audio = new Audio();
  audio.preload = "metadata";
  audio.volume = BGM_VOL;
  audio.src = BGM_TRACKS[bgmIdx].src;

  const bgmBar = document.createElement("div");
  bgmBar.className = "bgm-player no-print no-sparkle";
  bgmBar.setAttribute("role", "region");
  bgmBar.setAttribute("aria-label", "圣诞背景音乐播放器");
  bgmBar.innerHTML =
    `<button type="button" class="bgm-btn" id="bgm-toggle" aria-label="播放或暂停背景音乐" title="播放 / 暂停背景音乐">` +
      `<span id="bgm-icon" aria-hidden="true">▶</span>` +
    `</button>` +
    `<div class="bgm-meta">` +
      `<span class="bgm-dot" aria-hidden="true"></span>` +
      `<span id="bgm-count">1/4</span>` +
      `<span class="bgm-track-name" id="bgm-title"></span>` +
    `</div>` +
    `<button type="button" class="bgm-btn bgm-btn-next" id="bgm-next" aria-label="下一首背景音乐" title="切换下一首">` +
      `<svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M5 4l10 8-10 8V4zm12 0h2v16h-2V4z"/></svg>` +
    `</button>`;
  document.body.appendChild(bgmBar);

  const bgmToggle = bgmBar.querySelector("#bgm-toggle");
  const bgmIcon = bgmBar.querySelector("#bgm-icon");
  const bgmNext = bgmBar.querySelector("#bgm-next");
  const bgmCount = bgmBar.querySelector("#bgm-count");
  const bgmTitle = bgmBar.querySelector("#bgm-title");

  function syncBgmUI() {
    const playing = !audio.paused && !audio.ended;
    bgmBar.classList.toggle("is-playing", playing);
    bgmIcon.textContent = playing ? "⏸" : "▶";
    bgmCount.textContent = `${bgmIdx + 1}/${BGM_TRACKS.length}`;
    bgmTitle.textContent = BGM_TRACKS[bgmIdx].title;
    bgmToggle.setAttribute("aria-label", playing ? "暂停背景音乐" : "播放背景音乐");
  }

  function loadAndPlayTrack(idx, autoStart) {
    bgmIdx = ((idx % BGM_TRACKS.length) + BGM_TRACKS.length) % BGM_TRACKS.length;
    try { sessionStorage.setItem(BGM_IDX_KEY, String(bgmIdx)); } catch (e) {}
    audio.src = BGM_TRACKS[bgmIdx].src;
    audio.volume = BGM_VOL;
    syncBgmUI();
    if (autoStart) {
      const p = audio.play();
      if (p && typeof p.then === "function") {
        p.then(syncBgmUI).catch(() => syncBgmUI());
      }
    }
  }

  audio.addEventListener("play", syncBgmUI);
  audio.addEventListener("pause", syncBgmUI);
  audio.addEventListener("ended", () => {
    loadAndPlayTrack(bgmIdx + 1, true);
  });

  bgmToggle.addEventListener("click", (e) => {
    e.stopPropagation();
    if (audio.paused) {
      userPaused = false;
      try { sessionStorage.setItem(BGM_PAUSE_KEY, "0"); } catch (err) {}
      audio.volume = BGM_VOL;
      const p = audio.play();
      if (p && typeof p.then === "function") p.then(syncBgmUI).catch(() => syncBgmUI());
    } else {
      userPaused = true;
      try { sessionStorage.setItem(BGM_PAUSE_KEY, "1"); } catch (err) {}
      audio.pause();
      syncBgmUI();
    }
  });

  bgmNext.addEventListener("click", (e) => {
    e.stopPropagation();
    userPaused = false;
    try { sessionStorage.setItem(BGM_PAUSE_KEY, "0"); } catch (err) {}
    loadAndPlayTrack(bgmIdx + 1, true);
  });

  // Attempt soft autoplay immediately; if browser blocks unmuted autoplay,
  // smoothly start on the very first user click/touch anywhere on the page.
  function tryAutoPlay() {
    if (userPaused) { syncBgmUI(); return; }
    audio.volume = BGM_VOL;
    const p = audio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        syncBgmUI();
      }).catch(() => {
        syncBgmUI();
        const unlock = () => {
          if (!userPaused && audio.paused) {
            audio.volume = BGM_VOL;
            const p2 = audio.play();
            if (p2 && typeof p2.then === "function") p2.then(syncBgmUI).catch(() => {});
          }
          window.removeEventListener("pointerdown", unlock);
          window.removeEventListener("keydown", unlock);
        };
        window.addEventListener("pointerdown", unlock, { passive: true });
        window.addEventListener("keydown", unlock, { passive: true });
      });
    }
  }

  syncBgmUI();
  tryAutoPlay();

  /* 10. One-Click Copy Bank Account Number */
  const copyBankBtn = document.getElementById("btn-copy-bank");
  const bankAcctEl = document.getElementById("bank-acct-num");
  if (copyBankBtn && bankAcctEl) {
    copyBankBtn.addEventListener("click", () => {
      const acct = bankAcctEl.textContent.trim();
      const done = () => {
        copyBankBtn.textContent = isEn() ? i18n.t("off.copied") : "已复制 ✓";
        window.setTimeout(() => {
          copyBankBtn.textContent = isEn() ? i18n.t("off.copy") : "复制";
        }, 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(acct).then(done).catch(() => done());
      } else {
        done();
      }
    });
  }
})();
