(() => {
  "use strict";

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isTouchDevice = window.matchMedia("(hover: none), (pointer: coarse)").matches;

  /* =========================================================
     1. PRELOADER
     ========================================================= */
  const preloader = document.getElementById("preloader");
  const preloaderPetals = document.getElementById("preloaderPetals");

  function spawnPreloaderPetals() {
    if (!preloaderPetals || reducedMotion) return;
    const count = isTouchDevice ? 10 : 18;
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.top = `${-10 - Math.random() * 30}%`;
      preloaderPetals.appendChild(petal);

      gsap.to(petal, {
        y: window.innerHeight + 120,
        x: (Math.random() - 0.5) * 180,
        rotation: Math.random() * 540 - 270,
        duration: 3.5 + Math.random() * 2.5,
        repeat: -1,
        delay: Math.random() * 1.5,
        ease: "none"
      });
    }
  }

  function hidePreloader() {
    if (!preloader) return;
    preloader.classList.add("is-done");
    window.setTimeout(() => {
      preloader.remove();
    }, 950);
  }

  spawnPreloaderPetals();
  window.addEventListener("load", () => {
    window.setTimeout(hidePreloader, 700);
  });
  // Захисний таймер, щоб заставка ніколи не зависала
  window.setTimeout(hidePreloader, 3500);

  /* =========================================================
     2. КАСТОМНИЙ КУРСОР (ЛИШЕ ДЕСКТОП)
     ========================================================= */
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorRing = document.querySelector(".cursor-ring");

  if (!reducedMotion && !isTouchDevice && cursorDot && cursorRing) {
    document.body.classList.add("custom-cursor-active");
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    window.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      cursorDot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
    }, { passive: true });

    const interactiveSelector = "a, button, [role='button'], .polaroid, .reason-card, .envelope";
    document.addEventListener("mouseover", (e) => {
      if (e.target.closest(interactiveSelector)) {
        document.body.classList.add("cursor-hover");
      }
    });
    document.addEventListener("mouseout", (e) => {
      if (e.target.closest(interactiveSelector)) {
        document.body.classList.remove("cursor-hover");
      }
    });

    function animateRing() {
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;
      cursorRing.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
      requestAnimationFrame(animateRing);
    }
    requestAnimationFrame(animateRing);
  }

  /* =========================================================
     3. АМБІЄНТНІ ПЕЛЮСТКИ ТА ЧАСТИНКИ (HERO + ФІНАЛ)
     ========================================================= */
  function populateAmbientLayer(container, { petals, sparkles, speedScale = 1 }) {
    if (!container || reducedMotion) return;

    for (let i = 0; i < petals; i += 1) {
      const petal = document.createElement("span");
      petal.className = "petal";
      const size = 10 + Math.random() * 10;
      petal.style.width = `${size}px`;
      petal.style.height = `${size * 1.4}px`;
      petal.style.left = `${Math.random() * 100}%`;
      petal.style.top = `${-12 - Math.random() * 40}%`;
      container.appendChild(petal);

      gsap.to(petal, {
        y: window.innerHeight + 180,
        x: (Math.random() - 0.5) * 220,
        rotation: Math.random() * 640 - 320,
        duration: (7 + Math.random() * 6) / speedScale,
        repeat: -1,
        delay: Math.random() * 6,
        ease: "none"
      });
    }

    for (let i = 0; i < sparkles; i += 1) {
      const sparkle = document.createElement("span");
      sparkle.className = "sparkle";
      sparkle.style.left = `${Math.random() * 100}%`;
      sparkle.style.top = `${Math.random() * 100}%`;
      container.appendChild(sparkle);

      gsap.to(sparkle, {
        opacity: 0.15,
        scale: 1.8,
        duration: 1.6 + Math.random() * 2.2,
        repeat: -1,
        yoyo: true,
        delay: Math.random() * 2,
        ease: "sine.inOut"
      });
    }
  }

  populateAmbientLayer(document.getElementById("heroAmbient"), {
    petals: isTouchDevice ? 10 : 20,
    sparkles: isTouchDevice ? 8 : 18,
    speedScale: 1
  });

  populateAmbientLayer(document.getElementById("finaleAmbient"), {
    petals: isTouchDevice ? 14 : 28,
    sparkles: isTouchDevice ? 10 : 22,
    speedScale: 0.72
  });

  /* =========================================================
     4. GSAP + SCROLLTRIGGER АНІМАЦІЇ
     ========================================================= */
  if (typeof window.gsap !== "undefined" && !reducedMotion) {
    if (typeof window.ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }

    gsap.from(".gsap-hero", {
      y: 28,
      opacity: 0,
      duration: 1.05,
      stagger: 0.14,
      delay: 0.45,
      ease: "power3.out"
    });

    gsap.to(".hero__bg-photo", {
      yPercent: 14,
      ease: "none",
      scrollTrigger: {
        trigger: "#hero",
        start: "top top",
        end: "bottom top",
        scrub: true
      }
    });

    gsap.from(".polaroid", {
      y: 44,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#polaroidStage",
        start: "top 82%",
        once: true
      }
    });

    gsap.from(".reason-card", {
      y: 36,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: "#reasonsGrid",
        start: "top 84%",
        once: true
      }
    });
  }

  /* =========================================================
     5. ПЛАВНИЙ ПЕРЕХІД З HERO
     ========================================================= */
  const openSecretBtn = document.getElementById("openSecretBtn");
  if (openSecretBtn) {
    openSecretBtn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.getElementById("gallery");
      if (target) {
        target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
      }
    });
  }

  /* =========================================================
     6. LIGHTBOX ДЛЯ 5 ФОТОГРАФІЙ
     ========================================================= */
  const photos = [
    { src: "img/photo1.jpg", caption: "Момент I" },
    { src: "img/photo2.jpg", caption: "Момент II" },
    { src: "img/photo3.jpg", caption: "Головний кадр" },
    { src: "img/photo4.jpg", caption: "Момент IV" },
    { src: "img/photo5.jpg", caption: "Момент V" }
  ];

  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxPrev = document.getElementById("lightboxPrev");
  const lightboxNext = document.getElementById("lightboxNext");
  let currentPhotoIndex = 0;

  function renderLightboxPhoto(index) {
    currentPhotoIndex = (index + photos.length) % photos.length;
    const item = photos[currentPhotoIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.caption;
    lightboxCaption.textContent = item.caption;
  }

  function openLightbox(index) {
    if (!lightbox) return;
    renderLightboxPhoto(index);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".polaroid").forEach((card) => {
    const idx = Number(card.dataset.photoIndex || 0);
    card.addEventListener("click", () => openLightbox(idx));
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxPrev) lightboxPrev.addEventListener("click", () => renderLightboxPhoto(currentPhotoIndex - 1));
  if (lightboxNext) lightboxNext.addEventListener("click", () => renderLightboxPhoto(currentPhotoIndex + 1));

  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") renderLightboxPhoto(currentPhotoIndex - 1);
    if (e.key === "ArrowRight") renderLightboxPhoto(currentPhotoIndex + 1);
  });

  /* =========================================================
     7. РОЗКРИТТЯ 5 КАРТОК «ПРИЧИН»
     ========================================================= */
  document.querySelectorAll(".reason-card").forEach((card) => {
    const toggle = () => {
      const expanded = card.classList.toggle("is-open");
      card.setAttribute("aria-expanded", String(expanded));
    };
    card.addEventListener("click", toggle);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  /* =========================================================
     8. ІНТЕРАКТИВНИЙ КОНВЕРТ
     ========================================================= */
  const envelope = document.getElementById("loveEnvelope");
  const toggleEnvelopeBtn = document.getElementById("toggleEnvelopeBtn");

  function setEnvelopeState(open) {
    if (!envelope) return;
    envelope.classList.toggle("is-open", open);
    envelope.setAttribute("aria-expanded", String(open));
    if (toggleEnvelopeBtn) {
      toggleEnvelopeBtn.textContent = open ? "Закрити конверт" : "Відкрити конверт";
    }
  }

  if (envelope) {
    const toggleEnvelope = () => {
      const isOpen = !envelope.classList.contains("is-open");
      setEnvelopeState(isOpen);
    };
    envelope.addEventListener("click", toggleEnvelope);
    envelope.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleEnvelope();
      }
    });
  }

  if (toggleEnvelopeBtn && envelope) {
    toggleEnvelopeBtn.addEventListener("click", () => {
      const isOpen = !envelope.classList.contains("is-open");
      setEnvelopeState(isOpen);
    });
  }

  /* =========================================================
     9. РОМАНТИЧНА ІНТЕРАКТИВНА СЕКЦІЯ (ФРАЗИ ПО ЧЕРЗІ)
     ========================================================= */
  const phrases = [
    "Світ іноді вміє дивувати.",
    "Деякі люди з’являються зовсім несподівано.",
    "Іноді одна людина може зробити звичайний день особливішим.",
    "І я радий, що познайомився з тобою."
  ];
  const phraseDisplay = document.getElementById("phraseDisplay");
  const phraseDots = document.querySelectorAll("#phraseDots span");
  const nextPhraseBtn = document.getElementById("nextPhraseBtn");
  let phraseIndex = -1;

  if (nextPhraseBtn && phraseDisplay) {
    nextPhraseBtn.addEventListener("click", () => {
      phraseIndex = (phraseIndex + 1) % phrases.length;
      phraseDots.forEach((dot, i) => dot.classList.toggle("active", i === phraseIndex));

      if (typeof window.gsap !== "undefined" && !reducedMotion) {
        gsap.to(phraseDisplay, {
          opacity: 0,
          y: -12,
          duration: 0.22,
          onComplete: () => {
            phraseDisplay.textContent = phrases[phraseIndex];
            gsap.fromTo(phraseDisplay, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" });
          }
        });
      } else {
        phraseDisplay.textContent = phrases[phraseIndex];
      }
    });
  }

  /* =========================================================
     10. ГРАНДІОЗНИЙ ФІНАЛ — АНІМАЦІЯ СЕРДЕЦЬ І ПЕЛЮСТОК
     ========================================================= */
  const finaleBtn = document.getElementById("finaleBtn");
  const finaleSection = document.getElementById("finale");
  const finaleNote = document.getElementById("finaleNote");

  if (finaleBtn && finaleSection) {
    finaleBtn.addEventListener("click", () => {
      if (finaleNote) {
        finaleNote.textContent = "Дякую, що зазирнула в цей маленький всесвіт ♡";
      }

      if (reducedMotion) return;
      const burstCount = isTouchDevice ? 18 : 34;

      for (let i = 0; i < burstCount; i += 1) {
        const isPetal = i % 2 === 0;
        const el = document.createElement("span");
        el.className = isPetal ? "petal" : "burst-heart";
        if (!isPetal) {
          el.textContent = i % 3 === 0 ? "♡" : "♥";
        }
        el.style.left = `${50 + (Math.random() - 0.5) * 26}%`;
        el.style.top = "62%";
        el.style.zIndex = "5";
        finaleSection.appendChild(el);

        gsap.to(el, {
          x: (Math.random() - 0.5) * window.innerWidth * 0.72,
          y: -(160 + Math.random() * 420),
          rotation: Math.random() * 520 - 260,
          opacity: 0,
          scale: 0.7 + Math.random() * 0.9,
          duration: 1.8 + Math.random() * 1.4,
          ease: "power2.out",
          onComplete: () => el.remove()
        });
      }
    });
  }

  /* =========================================================
     12. МУЗИКА (БЕЗ АВТОРСЬКИХ ПРАВ: Web Audio + локальний файл)
     ========================================================= */
  const musicToggle = document.getElementById("musicToggle");
  const musicLabel = document.getElementById("musicLabel");

  // Якщо захочеш підключити власний трек (наприклад, assets/music.mp3),
  // розкоментуй рядок нижче:
  const CUSTOM_AUDIO_SRC = null; // наприклад: "assets/ambient.mp3"

  let audioCtx = null;
  let audioEl = null;
  let padTimer = null;
  let isMusicPlaying = false;

  function playGentleChord() {
    if (!audioCtx || !isMusicPlaying) return;
    const notes = [261.63, 329.63, 392.0, 493.88]; // Cmaj7
    const now = audioCtx.currentTime;

    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);

      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.022, now + idx * 0.08 + 1.1);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 5.6);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start(now + idx * 0.08);
      osc.stop(now + 5.8);
    });
  }

  async function toggleMusic() {
    if (!isMusicPlaying) {
      isMusicPlaying = true;
      musicToggle.classList.add("is-playing");
      musicToggle.setAttribute("aria-pressed", "true");
      if (musicLabel) musicLabel.textContent = "Музика: увімк.";

      if (CUSTOM_AUDIO_SRC) {
        if (!audioEl) {
          audioEl = new Audio(CUSTOM_AUDIO_SRC);
          audioEl.loop = true;
          audioEl.volume = 0.45;
        }
        try {
          await audioEl.play();
        } catch {
          isMusicPlaying = false;
          musicToggle.classList.remove("is-playing");
          musicToggle.setAttribute("aria-pressed", "false");
          if (musicLabel) musicLabel.textContent = "Музика: вимк.";
        }
      } else {
        const AudioContextClass = window.AudioContext || window.webkitAudioContext;
        if (AudioContextClass) {
          if (!audioCtx) audioCtx = new AudioContextClass();
          if (audioCtx.state === "suspended") await audioCtx.resume();
          playGentleChord();
          padTimer = window.setInterval(playGentleChord, 5400);
        }
      }
    } else {
      isMusicPlaying = false;
      musicToggle.classList.remove("is-playing");
      musicToggle.setAttribute("aria-pressed", "false");
      if (musicLabel) musicLabel.textContent = "Музика: вимк.";

      if (audioEl) {
        audioEl.pause();
      }
      if (padTimer) {
        window.clearInterval(padTimer);
        padTimer = null;
      }
    }
  }

  if (musicToggle) {
    musicToggle.addEventListener("click", toggleMusic);
  }
})();