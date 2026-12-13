
const btn = document.getElementById('musicBtn');
const audio = document.getElementById('weddingAudio');
const label = document.getElementById('musicLabel');

const revealScreen = document.getElementById('revealScreen');
const openButton = document.getElementById('openInvitation');

let started = false;

// --------------------------------
// WEDDING MUSIC
// --------------------------------

async function startMusic() {
  try {
    await audio.play();

    started = true;
    label.textContent = 'Music on';

    btn.setAttribute(
      'aria-label',
      'Pause wedding music'
    );

  } catch (error) {
    started = false;
    label.textContent = 'Music unavailable';

    alert(
      'Wedding music could not be played. Please check assets/wedding-music.mp3.'
    );
  }
}

// --------------------------------
// INVITATION REVEAL
// --------------------------------

openButton.addEventListener('click', async () => {

  // Prevent multiple clicks
  if (revealScreen.classList.contains('hidden')) return;

  // Open invitation
  revealScreen.classList.add('hidden');

  // Start wedding music after user interaction
  await startMusic();

  // Launch golden confetti
  startConfetti();

});

// --------------------------------
// MUSIC BUTTON
// --------------------------------

btn.addEventListener('click', async () => {

  if (!started) {
    await startMusic();

  } else {
    audio.pause();

    started = false;
    label.textContent = 'Music off';

    btn.setAttribute(
      'aria-label',
      'Play wedding music'
    );
  }

});

// --------------------------------
// GOLDEN CONFETTI ANIMATION
// --------------------------------

function startConfetti() {

  const canvas = document.getElementById('confettiCanvas');
  const ctx = canvas.getContext('2d');

  let animationFrame;
  let frame = 0;

  function resizeCanvas() {
    const dpr = window.devicePixelRatio || 1;

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  resizeCanvas();

  const colors = [
    '#d4af67',
    '#f7e7b7',
    '#8b2925',
    '#ffffff',
    '#e8c77e'
  ];

  const pieces = Array.from({ length: 180 }, () => ({
    x: Math.random() * window.innerWidth,
    y: -Math.random() * window.innerHeight,
    size: Math.random() * 7 + 3,
    speed: Math.random() * 4 + 2,
    color: colors[
      Math.floor(Math.random() * colors.length)
    ],
    rotation: Math.random() * 360,
    drift: Math.random() * 2 - 1
  }));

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
      p.rotation += 3;

      // Wrap confetti horizontally
      if (p.x > window.innerWidth) p.x = 0;
      if (p.x < 0) p.x = window.innerWidth;

      ctx.save();

      ctx.translate(p.x, p.y);

      ctx.rotate(
        p.rotation * Math.PI / 180
      );

      ctx.fillStyle = p.color;

      ctx.fillRect(
        -p.size / 2,
        -p.size / 2,
        p.size,
        p.size
      );

      ctx.restore();

      // Reset pieces after falling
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

}

// --------------------------------
// HANDLE AUDIO ERRORS
// --------------------------------

audio.addEventListener('error', () => {
  started = false;
  label.textContent = 'Music unavailable';
});

