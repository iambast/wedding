

// ================================================
// PAYAL & NEERAJ — WEDDING INVITATION
// GSAP + SCROLLTRIGGER + MUSIC + CONFETTI + COUNTDOWN
// ================================================

const btn = document.getElementById("musicBtn");
const audio = document.getElementById("weddingAudio");
const label = document.getElementById("musicLabel");

const revealScreen = document.getElementById("revealScreen");
const openButton = document.getElementById("openInvitation");

const WEDDING_DATE = new Date("2027-01-24T19:00:00+05:30");

let started = false;
let invitationOpened = false;
let fadeTimer = null;

// ================================================
// GSAP INITIALIZATION
// ================================================

const gsapAvailable =
  typeof window.gsap !== "undefined" &&
  typeof window.ScrollTrigger !== "undefined";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

const canAnimate = gsapAvailable && !prefersReducedMotion;

if (gsapAvailable) {
  gsap.registerPlugin(ScrollTrigger);
}

// ================================================
// MUSIC CONTROLS
// ================================================

function fadeAudioTo(target, duration = 1800) {
  if (!audio) return;

  clearInterval(fadeTimer);

  const steps = 30;
  const stepTime = duration / steps;
  const delta = (target - audio.volume) / steps;

  fadeTimer = setInterval(() => {
    const next = audio.volume + delta;

    if ((delta > 0 && next >= target) || (delta < 0 && next <= target)) {
      audio.volume = target;
      clearInterval(fadeTimer);
    } else {
      audio.volume = next;
    }
  }, stepTime);
}

async function startMusic() {
  if (!audio || !btn || !label) return;

  try {
    audio.volume = 0;
    await audio.play();

    started = true;
    label.textContent = "Music on";

    btn.setAttribute("aria-label", "Pause wedding music");
    btn.classList.add("playing");

    fadeAudioTo(0.7);

  } catch (error) {
    started = false;
    label.textContent = "Music unavailable";

    btn.setAttribute("aria-label", "Play wedding music");
    btn.classList.remove("playing");

    console.error("Wedding music playback failed:", error);
  }
}

function pauseMusic() {
  if (!audio || !btn || !label) return;

  clearInterval(fadeTimer);
  audio.pause();

  started = false;
  label.textContent = "Music off";

  btn.setAttribute("aria-label", "Play wedding music");
  btn.classList.remove("playing");
}

if (btn) {
  btn.addEventListener("click", async () => {
    if (started) {
      pauseMusic();
    } else {
      await startMusic();
    }
  });
}

if (audio) {
  audio.addEventListener("error", () => {
    started = false;

    if (label) label.textContent = "Music unavailable";

    if (btn) {
      btn.classList.remove("playing");
      btn.setAttribute("aria-label", "Play wedding music");
    }

    console.error("Could not load assets/wedding-music.mp3");
  });
}

// ================================================
// INVITATION OPENING (DOORS OPEN)
// ================================================

function finishReveal() {
  revealScreen.classList.add("hidden");
  document.body.classList.remove("invitation-locked");

  if (gsapAvailable) {
    ScrollTrigger.refresh();
  }
}

if (openButton && revealScreen) {

  // Keep the reveal visible until the guest opens it.
  document.body.classList.add("invitation-locked");

  openButton.addEventListener("click", () => {

    if (invitationOpened) return;

    invitationOpened = true;
    openButton.disabled = true;

    // Start music directly from the user's click.
    startMusic();

    // Launch confetti.
    startConfetti();

    if (canAnimate) {

      const openTl = gsap.timeline({
        defaults: { ease: "power3.inOut" },
        onComplete: finishReveal
      });

      openTl
        .to(".reveal-card", {
          opacity: 0,
          scale: 0.9,
          duration: 0.8,
          ease: "power2.in"
        })
        .to(".door-left", { xPercent: -101, duration: 1.6 }, "-=0.2")
        .to(".door-right", { xPercent: 101, duration: 1.6 }, "<")
        .add(initializeWebsiteAnimations, "-=1.3");

    } else {

      finishReveal();
      initializeWebsiteAnimations();

    }

  });
}

// ================================================
// WEBSITE ANIMATIONS
// ================================================

function initializeWebsiteAnimations() {

  if (!canAnimate) return;

  // Avoid registering animations more than once.
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());

  // --------------------------------
  // HERO ENTRANCE (the one big moment)
  // --------------------------------

  const tl = gsap.timeline({
    defaults: { ease: "power3.out" }
  });

  tl.from(".topbar", { y: -35, opacity: 0, duration: 1 });

  tl.from(".hero-kicker", { y: 25, opacity: 0, duration: 0.9 }, "-=0.45");

  tl.from(".ornament", { y: 20, opacity: 0, duration: 0.9 }, "-=0.55");

  tl.from(".om", {
    scale: 0.6,
    opacity: 0,
    duration: 1.1,
    ease: "back.out(1.7)"
  }, "-=0.45");

  // Ganesh ji draws himself line by line, then his glow settles in.
  tl.to("#heroGanesha .gl", {
    strokeDashoffset: 0,
    duration: 2.2,
    stagger: 0.07,
    ease: "power2.inOut",
    onComplete: () => gsap.set("#heroGanesha .gl", { strokeDasharray: "none" })
  }, "-=1.6");

  tl.to("#heroGanesha .gf", {
    fillOpacity: 0.12,
    duration: 1.6,
    ease: "power1.out"
  }, "-=0.9");

  // After drawing, he gently floats and breathes.
  tl.add(() => {
    gsap.to("#heroGanesha", {
      y: -8,
      duration: 6,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    gsap.to("#heroGanesha", {
      opacity: 0.5,
      duration: 4.5,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });
  });

  tl.from(".hindi-title", { y: 20, opacity: 0, duration: 0.8 }, "-=0.9");

  tl.from(".fine-line", { scaleX: 0, opacity: 0, duration: 1 }, "-=0.45");

  tl.from(".hero h1", {
    y: 45,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  }, "-=0.5");

  tl.from(".names-hindi, .hero-copy, .hero-date", {
    y: 25,
    opacity: 0,
    duration: 0.9,
    stagger: 0.18
  }, "-=0.6");

  tl.from(".scroll-cue", { y: 15, opacity: 0, duration: 0.8 }, "-=0.3");

  // --------------------------------
  // HERO GLOW + PARALLAX
  // --------------------------------

  gsap.to(".hero-glow", {
    scale: 1.15,
    opacity: 0.75,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.to(".hero .ganesha-bg", {
    yPercent: 12,
    ease: "none",
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true
    }
  });

  // --------------------------------
  // SECTION REVEALS
  // Each section's content glides in as one smooth, staggered group.
  // --------------------------------

  gsap.utils.toArray(".section").forEach(section => {

    const items = Array.from(section.children).filter(
      child => !child.classList.contains("section-art")
    );

    gsap.from(items, {
      y: 40,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",
      stagger: 0.14,

      scrollTrigger: {
        trigger: section,
        start: "top 72%",
        toggleActions: "play none none none"
      }
    });

  });

  // --------------------------------
  // COUNTDOWN BOXES
  // --------------------------------

  gsap.from(".count-box", {
    y: 30,
    opacity: 0,
    duration: 0.9,
    stagger: 0.12,
    ease: "back.out(1.4)",

    scrollTrigger: {
      trigger: ".countdown",
      start: "top 90%"
    }
  });

  // --------------------------------
  // PROGRAMME TIMELINE
  // --------------------------------

  gsap.utils.toArray(".timeline-item").forEach(item => {

    gsap.from(item, {
      y: 36,
      opacity: 0,
      duration: 1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: item,
        start: "top 88%"
      }
    });

  });

  // --------------------------------
  // SLOW DRIFT OF GANESH JI WATERMARKS
  // --------------------------------

  gsap.utils.toArray(".section-art").forEach(art => {

    gsap.fromTo(art, {
      yPercent: -42
    }, {
      yPercent: -58,
      ease: "none",

      scrollTrigger: {
        trigger: art.parentElement,
        start: "top bottom",
        end: "bottom top",
        scrub: true
      }
    });

  });

  // --------------------------------
  // DATE CARD HOVER
  // --------------------------------

  const dateCard = document.querySelector(".card-frame");

  if (dateCard) {

    dateCard.addEventListener("mouseenter", () => {
      gsap.to(dateCard, { y: -8, duration: 0.4, ease: "power2.out" });
    });

    dateCard.addEventListener("mouseleave", () => {
      gsap.to(dateCard, { y: 0, duration: 0.5, ease: "power2.out" });
    });

  }

  // --------------------------------
  // FOOTER REVEAL
  // --------------------------------

  gsap.from("footer", {
    opacity: 0,
    y: 20,
    duration: 1,

    scrollTrigger: {
      trigger: "footer",
      start: "top 98%"
    }
  });

}

// ================================================
// GANESH JI LINE-DRAWING SETUP
// ================================================

function prepareGaneshaDrawing() {

  const svg = document.getElementById("heroGanesha");

  if (!svg || !canAnimate) return;

  const lines = svg.querySelectorAll(".gl");

  // pathLength = 1 lets every line draw itself with the same simple values.
  lines.forEach(line => line.setAttribute("pathLength", "1"));

  gsap.set(lines, { strokeDasharray: 1, strokeDashoffset: 1 });
  gsap.set(svg.querySelectorAll(".gf"), { fillOpacity: 0 });

}

// ================================================
// FLOATING GOLD DUST (HERO)
// ================================================

function createGoldDust() {

  const host = document.querySelector(".hero-dust");

  if (!host || !canAnimate) return;

  const count = window.innerWidth < 600 ? 14 : 28;

  for (let i = 0; i < count; i++) {

    const dot = document.createElement("span");
    const size = Math.random() * 3 + 2;

    dot.style.width = size + "px";
    dot.style.height = size + "px";
    dot.style.left = Math.random() * 100 + "%";
    dot.style.top = Math.random() * 100 + "%";
    dot.style.opacity = Math.random() * 0.5 + 0.2;

    host.appendChild(dot);

    gsap.to(dot, {
      y: -(Math.random() * 80 + 40),
      x: Math.random() * 60 - 30,
      opacity: 0.05,
      duration: Math.random() * 4 + 4,
      delay: Math.random() * 3,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

  }

}

// ================================================
// COUNTDOWN
// ================================================

function startCountdown() {

  const wrapper = document.getElementById("countdown");

  if (!wrapper) return;

  const units = {
    days: wrapper.querySelector('[data-unit="days"]'),
    hours: wrapper.querySelector('[data-unit="hours"]'),
    minutes: wrapper.querySelector('[data-unit="minutes"]'),
    seconds: wrapper.querySelector('[data-unit="seconds"]')
  };

  const pad = value => String(value).padStart(2, "0");

  function tick() {

    const diff = WEDDING_DATE.getTime() - Date.now();

    if (diff <= 0) {
      wrapper.innerHTML =
        '<p class="lead" style="grid-column: 1 / -1;">Today is the day. शुभ विवाह!</p>';
      clearInterval(timer);
      return;
    }

    const totalSeconds = Math.floor(diff / 1000);

    units.days.textContent = pad(Math.floor(totalSeconds / 86400));
    units.hours.textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    units.minutes.textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    units.seconds.textContent = pad(totalSeconds % 60);

  }

  const timer = setInterval(tick, 1000);
  tick();

}

// ================================================
// SCROLL PROGRESS BAR
// ================================================

function updateProgress() {

  const bar = document.getElementById("progressBar");

  if (!bar) return;

  const scrollable =
    document.documentElement.scrollHeight - window.innerHeight;

  const progress = scrollable > 0 ? window.scrollY / scrollable : 0;

  bar.style.transform = "scaleX(" + Math.min(Math.max(progress, 0), 1) + ")";

}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);

// ================================================
// GOLDEN CONFETTI
// ================================================

function startConfetti() {

  const canvas = document.getElementById("confettiCanvas");

  if (!canvas || prefersReducedMotion) return;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let frame = 0;
  let animationFrame;

  const colors = ["#d4af67", "#f7e7b7", "#8b2925", "#ffffff", "#e8c77e", "#e08a24"];

  let pieces = [];

  function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  }

  function createPieces() {

    const count = window.innerWidth < 600 ? 110 : 190;

    pieces = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: -Math.random() * window.innerHeight,
      size: Math.random() * 6 + 3,
      speed: Math.random() * 3 + 1.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 4 - 2,
      drift: Math.random() * 1.5 - 0.75,
      round: Math.random() > 0.7
    }));

  }

  resizeCanvas();
  createPieces();

  window.addEventListener("resize", resizeCanvas);

  function animate() {

    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    pieces.forEach(p => {

      p.y += p.speed;
      p.x += p.drift;
      p.rotation += p.rotationSpeed;

      if (p.x > window.innerWidth) p.x = 0;
      if (p.x < 0) p.x = window.innerWidth;

      ctx.save();

      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation * Math.PI / 180);
      ctx.fillStyle = p.color;

      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      }

      ctx.restore();

      if (p.y > window.innerHeight) {
        p.y = -10;
        p.x = Math.random() * window.innerWidth;
      }

    });

    frame++;

    if (frame < 260) {
      animationFrame = requestAnimationFrame(animate);
    } else {

      cancelAnimationFrame(animationFrame);
      window.removeEventListener("resize", resizeCanvas);

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    }

  }

  animate();

}

// ================================================
// INITIAL PAGE STATE
// ================================================

startCountdown();
prepareGaneshaDrawing();
createGoldDust();
updateProgress();
