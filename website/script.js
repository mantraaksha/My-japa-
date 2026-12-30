/* My Japa website interactions — zero dependencies, zero tracking */
(function () {
  // Sticky header elegance on scroll
  const header = document.getElementById("site-header");
  if (header) {
    const syncHeader = () => {
      header.classList.toggle("scrolled", window.scrollY > 24);
    };
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  }

  // Mobile nav toggle
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(open));
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Interactive 108-bead Mala dial preview
  const countEl = document.getElementById("mock-count");
  const malaEl = document.getElementById("mock-mala");
  const ringEl = document.getElementById("ring-progress");
  const rippleEl = document.getElementById("ring-ripple");
  const haloEl = document.getElementById("phone-halo");
  const plusBtn = document.getElementById("mock-plus");
  const minusBtn = document.getElementById("mock-minus");
  const resetBtn = document.getElementById("mock-reset");
  const soundBtn = document.getElementById("sound-toggle");

  if (countEl && malaEl && ringEl && plusBtn && minusBtn && resetBtn) {
    const MALA_SIZE = 108;
    const CIRCUMFERENCE = 2 * Math.PI * 85;
    let count = 0;
    let soundOn = false;
    let audioCtx = null;

    function playChime(isComplete) {
      if (!soundOn) return;
      try {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextClass) return;
        if (!audioCtx) audioCtx = new AudioContextClass();
        if (audioCtx.state === "suspended") audioCtx.resume();

        const now = audioCtx.currentTime;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = isComplete ? "sine" : "triangle";
        osc.frequency.setValueAtTime(isComplete ? 432 : 528, now);
        if (isComplete) {
          osc.frequency.exponentialRampToValueAtTime(216, now + 1.15);
        }
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.linearRampToValueAtTime(isComplete ? 0.085 : 0.028, now + 0.022);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + (isComplete ? 1.25 : 0.1));
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now);
        osc.stop(now + (isComplete ? 1.3 : 0.11));
      } catch (_) {
        // Ignore audio restrictions silently
      }
    }

    function pulseRipple() {
      if (!rippleEl) return;
      rippleEl.classList.remove("pulse");
      void rippleEl.offsetWidth;
      rippleEl.classList.add("pulse");
    }

    function render(animate) {
      const malas = Math.floor(count / MALA_SIZE);
      const beads = count % MALA_SIZE;
      const fillRatio = count > 0 && beads === 0 ? 1 : beads / MALA_SIZE;
      ringEl.style.strokeDashoffset = String(CIRCUMFERENCE * (1 - fillRatio));
      countEl.textContent = String(count);

      if (count > 0 && beads === 0) {
        malaEl.textContent = `${malas} ${malas === 1 ? "Mala" : "Malas"} complete`;
        malaEl.classList.add("complete");
        if (haloEl) haloEl.classList.add("lit");
      } else {
        malaEl.textContent = `${malas}M · ${beads}/${MALA_SIZE}`;
        malaEl.classList.remove("complete");
        if (haloEl) haloEl.classList.toggle("lit", count >= 9);
      }

      if (animate) {
        countEl.classList.remove("bump");
        void countEl.offsetWidth;
        countEl.classList.add("bump");
        window.setTimeout(() => countEl.classList.remove("bump"), 170);
        pulseRipple();
      }
    }

    plusBtn.addEventListener("click", () => {
      count += 1;
      const hitMala = count > 0 && count % MALA_SIZE === 0;
      playChime(hitMala);
      render(true);
    });

    minusBtn.addEventListener("click", () => {
      if (count === 0) return;
      count -= 1;
      render(false);
    });

    resetBtn.addEventListener("click", () => {
      count = 0;
      render(false);
    });

    if (soundBtn) {
      soundBtn.addEventListener("click", () => {
        soundOn = !soundOn;
        soundBtn.classList.toggle("on", soundOn);
        soundBtn.setAttribute("aria-pressed", String(soundOn));
        soundBtn.textContent = soundOn ? "Chime: On" : "Chime: Off";
        if (soundOn) playChime(false);
      });
    }

    render(false);
  }

  // Interactive counting mode showcase tabs
  const modeTabs = document.querySelectorAll(".mode-tab");
  const modePanel = document.getElementById("mode-panel");
  const modeTitle = document.getElementById("mode-title");
  const modeDesc = document.getElementById("mode-desc");
  const modeEmblem = document.getElementById("mode-emblem");

  if (modeTabs.length && modePanel && modeTitle && modeDesc && modeEmblem) {
    const MODES = {
      tap: {
        title: "Tap-Anywhere Sanctuary",
        desc: "Lock the canvas so the entire screen becomes a single calm bead. Close your eyes, tap gently anywhere on the glass, and let refined haptic ticks mark every repetition with zero accidental mis-taps.",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/></svg>'
      },
      blackout: {
        title: "True-Black AMOLED Focus",
        desc: "Dim the display to serene obsidian stillness for pre-dawn or late-evening chanting. Saves battery on OLED phones and keeps light gentle on tired eyes while counting continues silently.",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>'
      },
      volume: {
        title: "Discreet Volume-Button Counting",
        desc: "Press your phone's physical volume keys while walking, commuting, or resting in stillness. Ideal when you want tactile clicker precision without looking at the screen.",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="2" width="10" height="20" rx="2"/><path d="M4 7v3M4 12v3M11 18h2"/></svg>'
      },
      voice: {
        title: "Private On-Device Voice Cadence",
        desc: "Hands-free chanting detects repetition rhythm strictly in temporary memory on your phone — zero recordings are saved or uploaded, and listening pauses automatically when you switch away.",
        icon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/></svg>'
      }
    };

    let swapTimer = null;
    modeTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const key = tab.getAttribute("data-mode");
        const data = key ? MODES[key] : null;
        if (!data) return;

        modeTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("active", active);
          t.setAttribute("aria-selected", String(active));
        });

        modePanel.classList.add("swapping");
        if (swapTimer) window.clearTimeout(swapTimer);
        swapTimer = window.setTimeout(() => {
          modeTitle.textContent = data.title;
          modeDesc.textContent = data.desc;
          modeEmblem.innerHTML = data.icon;
          modePanel.classList.remove("swapping");
        }, 140);
      });
    });
  }

  // Accessible FAQ accordion
  document.querySelectorAll(".faq-item").forEach((item) => {
    const trigger = item.querySelector(".faq-trigger");
    const panel = item.querySelector(".faq-panel");
    if (!trigger || !panel) return;
    trigger.addEventListener("click", () => {
      const isOpen = item.classList.toggle("open");
      trigger.setAttribute("aria-expanded", String(isOpen));
      panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0px";
    });
  });

  // Gentle scroll reveal choreography
  const revealEls = document.querySelectorAll(".reveal");
  if (revealEls.length) {
    const reduced = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
      );
      revealEls.forEach((el) => observer.observe(el));
    }
  }

  // Dynamic footer year
  document.querySelectorAll("[data-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });
})();
