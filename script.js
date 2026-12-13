

// ================================================
// PAYAL & NEERAJ — WEDDING INVITATION
// GSAP + SCROLLTRIGGER + MUSIC + CONFETTI
// ================================================

const btn = document.getElementById("musicBtn");
const audio = document.getElementById("weddingAudio");
const label = document.getElementById("musicLabel");

const revealScreen = document.getElementById("revealScreen");
const openButton = document.getElementById("openInvitation");

let started = false;
let invitationOpened = false;

// ================================================
// MUSIC CONTROLS
// ================================================

async function startMusic() {
  if (!audio || !btn || !label) return;

  try {
    await audio.play();

    started = true;
    label.textContent = "Music on";

    btn.setAttribute("aria-label", "Pause wedding music");
    btn.classList.add("playing");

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

  audio.addEventListener("ended", () => {
    if (audio.loop) return;
    pauseMusic();
  });
}

// ================================================
// GSAP INITIALIZATION
// ================================================

const gsapAvailable =
  typeof window.gsap !== "undefined" &&
  typeof window.ScrollTrigger !== "undefined";

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (gsapAvailable) {
  gsap.registerPlugin(ScrollTrigger);
}

// ================================================
// INVITATION OPENING
// ================================================

if (openButton && revealScreen) {
  openButton.addEventListener("click", async () => {

    if (invitationOpened) return;

    invitationOpened = true;
    openButton.disabled = true;

    // Start music directly from the user's click.
    startMusic();

    // Launch confetti.
    startConfetti();

    // Smoothly reveal the main website.
    if (gsapAvailable && !prefersReducedMotion) {

      gsap.to(revealScreen, {
        opacity: 0,
        scale: 1.04,
        duration: 1.25,
        ease: "power3.inOut",
        onComplete: () => {
          revealScreen.classList.add("hidden");
          revealScreen.style.display = "none";

          initializeWebsiteAnimations();
        }
      });

    } else {

      revealScreen.classList.add("hidden");
      revealScreen.style.display = "none";

      initializeWebsiteAnimations();

    }

  });
}

// ================================================
// WEBSITE ANIMATIONS
// ================================================

function initializeWebsiteAnimations() {

  if (!gsapAvailable || prefersReducedMotion) {
    return;
  }

  // Avoid registering animations more than once.
  ScrollTrigger.getAll().forEach(trigger => trigger.kill());

  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out"
    }
  });

  // --------------------------------
  // NAVIGATION
  // --------------------------------

  tl.from(".topbar", {
    y: -35,
    opacity: 0,
    duration: 1
  });

  // --------------------------------
  // HERO CONTENT
  // --------------------------------

  tl.from(".hero-kicker", {
    y: 25,
    opacity: 0,
    duration: 0.9
  }, "-=0.45");

  tl.from(".ornament", {
    y: 20,
    opacity: 0,
    duration: 0.9
  }, "-=0.55");

  tl.from(".ganesha", {
    scale: 0.6,
    opacity: 0,
    duration: 1.1,
    ease: "back.out(1.7)"
  }, "-=0.45");

  tl.from(".hindi-title", {
    y: 20,
    opacity: 0,
    duration: 0.8
  }, "-=0.6");

  tl.from(".fine-line", {
    scaleX: 0,
    opacity: 0,
    duration: 1
  }, "-=0.45");

  tl.from(".hero h1", {
    y: 45,
    opacity: 0,
    duration: 1.2,
    ease: "power4.out"
  }, "-=0.5");

  tl.from(".names-hindi, .hero-copy", {
    y: 25,
    opacity: 0,
    duration: 0.9,
    stagger: 0.2
  }, "-=0.6");

  tl.from(".scroll-cue", {
    y: 15,
    opacity: 0,
    duration: 0.8
  }, "-=0.3");

  // --------------------------------
  // HERO GLOW
  // --------------------------------

  gsap.to(".hero-glow", {
    scale: 1.15,
    opacity: 0.8,
    duration: 4,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  // --------------------------------
  // SECTION REVEALS
  // --------------------------------

  const revealElements = [
    ".section-label",
    ".lotus",
    ".intro h2",
    ".intro > p",
    ".signature",
    ".card-frame",
    ".venue-symbol",
    ".venue h2",
    ".venue-name",
    ".venue > p",
    ".map-link",
    ".closing-ornament",
    ".closing-hindi",
    ".closing h2",
    ".closing-date",
    ".family-frame",
    ".family-message"
  ];

  revealElements.forEach(selector => {

    gsap.utils.toArray(selector).forEach(element => {

      gsap.from(element, {
        y: 45,
        opacity: 0,
        duration: 1.1,
        ease: "power3.out",

        scrollTrigger: {
          trigger: element,
          start: "top 88%",
          toggleActions: "play none none none"
        }
      });

    });

  });

  // --------------------------------
  // FAMILY NAMES STAGGER
  // --------------------------------

  const familyNames = document.querySelector(".family-frame p");

  if (familyNames) {
    gsap.from(familyNames, {
      y: 25,
      opacity: 0,
      duration: 1.1,
      ease: "power3.out",

      scrollTrigger: {
        trigger: familyNames,
        start: "top 85%"
      }
    });
  }

  // --------------------------------
  // DATE CARD HOVER
  // --------------------------------

  const dateCard = document.querySelector(".card-frame");

  if (dateCard) {

    dateCard.addEventListener("mouseenter", () => {
      gsap.to(dateCard, {
        y: -8,
        duration: 0.4,
        ease: "power2.out"
      });
    });

    dateCard.addEventListener("mouseleave", () => {
      gsap.to(dateCard, {
        y: 0,
        duration: 0.5,
        ease: "power2.out"
      });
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
      start: "top 95%"
    }
  });

}

// ================================================
// GOLDEN CONFETTI
// ================================================

function startConfetti() {

  const canvas = document.getElementById("confettiCanvas");

  if (!canvas) return;

  const ctx = canvas.getContext("2d");

  if (!ctx) return;

  let frame = 0;
  let animationFrame;

  const colors = [
    "#d4af67",
    "#f7e7b7",
    "#8b2925",
    "#ffffff",
    "#e8c77e"
  ];

  let pieces = [];

  function resizeCanvas() {

    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  }

  function createPieces() {

    const count = window.innerWidth < 600 ? 100 : 180;

    pieces = Array.from({ length: count }, () => ({
      x: Math.random() * window.innerWidth,
      y: -Math.random() * window.innerHeight,
      size: Math.random() * 6 + 2,
      speed: Math.random() * 3 + 1.5,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      rotationSpeed: Math.random() * 4 - 2,
      drift: Math.random() * 1.5 - 0.75
    }));

  }

  resizeCanvas();
  createPieces();

  function animate() {

    ctx.clearRect(
      0,
      0,
      window.innerWidth,
      window.innerHeight
    );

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

      ctx.fillRect(
        -p.size / 2,
        -p.size / 2,
        p.size,
        p.size
      );

      ctx.restore();

      if (p.y > window.innerHeight) {
        p.y = -10;
        p.x = Math.random() * window.innerWidth;
      }

    });

    frame++;

    if (frame < 240) {
      animationFrame = requestAnimationFrame(animate);
    } else {

      cancelAnimationFrame(animationFrame);

      ctx.clearRect(
        0,
        0,
        window.innerWidth,
        window.innerHeight
      );

    }

  }

  animate();

  // Resize canvas safely while animation runs.
  window.addEventListener("resize", resizeCanvas, { once: true });

}

// ================================================
// INITIAL PAGE STATE
// ================================================

// Keep the invitation reveal visible until the user opens it.
if (revealScreen) {
  document.body.classList.add("invitation-locked");
}
