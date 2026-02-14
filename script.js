/**
 * Valentine Website - Shared JavaScript
 * Floating hearts, confetti, music toggle, Valentine Week animations
 */

const HEARTS = ['❤️', '💕', '💖', '💗', '💓', '💝'];
const LIPS = ['😘', '💋', '👄'];
const PETAL = '🌹';
const CHOCO = '🍫';

/**
 * Create floating hearts in the given container
 * @param {string} containerId - ID of the DOM element to append hearts to
 */
function initFloatingHearts(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  function createHeart() {
    const heart = document.createElement('span');
    heart.className = 'heart-float';
    heart.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    heart.style.left = Math.random() * 100 + '%';
    heart.style.animationDuration = (6 + Math.random() * 6) + 's';
    heart.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(heart);
    setTimeout(function () {
      heart.remove();
    }, 14000);
  }

  function spawnLoop() {
    createHeart();
    setTimeout(spawnLoop, 400 + Math.random() * 600);
  }

  for (var i = 0; i < 8; i++) {
    setTimeout(createHeart, i * 300);
  }
  setTimeout(spawnLoop, 3000);
}

/**
 * Create confetti / floating hearts on final page
 * @param {string} containerId - ID of the confetti container
 */
function initConfetti(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const colors = ['#ff69b4', '#ff1493', '#ffb6c1', '#fff0f5', '#c71585', '#ff6b9d'];
  const shapes = ['❤️', '💕', '💖', '♦', '♥'];

  function createPiece() {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    var isEmoji = Math.random() > 0.4;
    if (isEmoji) {
      piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
      piece.style.fontSize = (14 + Math.random() * 16) + 'px';
    } else {
      piece.style.width = (6 + Math.random() * 10) + 'px';
      piece.style.height = (6 + Math.random() * 10) + 'px';
      piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
      piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    }
    piece.style.left = Math.random() * 100 + '%';
    piece.style.animationDuration = (3 + Math.random() * 4) + 's';
    piece.style.animationDelay = Math.random() * 2 + 's';
    container.appendChild(piece);
    setTimeout(function () {
      piece.remove();
    }, 8000);
  }

  for (var i = 0; i < 50; i++) {
    setTimeout(createPiece, i * 80);
  }
  setInterval(function () {
    if (container.children.length < 80) {
      createPiece();
    }
  }, 500);
}

/**
 * Music toggle for page 5 - play/pause background music
 * Uses user gesture to allow autoplay where possible
 */
function initMusicToggle() {
  var audio = document.getElementById('bgMusic');
  var btn = document.getElementById('musicToggle');
  if (!audio || !btn) return;

  var label = btn.querySelector('.music-label');
  var icon = btn.querySelector('.music-icon');

  function updateButton() {
    if (audio.paused) {
      if (label) label.textContent = 'Play Music';
      if (icon) icon.textContent = '🎵';
    } else {
      if (label) label.textContent = 'Pause Music';
      if (icon) icon.textContent = '⏸️';
    }
  }

  btn.addEventListener('click', function () {
    if (audio.paused) {
      audio.play().catch(function () {
        console.warn('Audio play failed (e.g. no file or blocked)');
      });
    } else {
      audio.pause();
    }
    updateButton();
  });

  audio.addEventListener('play', updateButton);
  audio.addEventListener('pause', updateButton);
  updateButton();
}

/* ========== Valentine Week: Rose Day – falling petals ========== */
function initRosePetals(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  function createPetal() {
    var petal = document.createElement('span');
    petal.className = 'petal';
    petal.textContent = PETAL;
    petal.style.left = Math.random() * 100 + '%';
    petal.style.animationDuration = (10 + Math.random() * 6) + 's';
    petal.style.animationDelay = Math.random() * 8 + 's';
    container.appendChild(petal);
    setTimeout(function () { petal.remove(); }, 18000);
  }

  for (var i = 0; i < 12; i++) setTimeout(createPetal, i * 400);
  setInterval(createPetal, 2500);
}

/* ========== Chocolate Day – sliding boxes ========== */
function initChocolateBoxes(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  function createBox() {
    var box = document.createElement('span');
    box.className = 'chocolate-box';
    box.textContent = CHOCO;
    box.style.top = Math.random() * 90 + 5 + '%';
    box.style.animationDuration = (12 + Math.random() * 10) + 's';
    box.style.animationDelay = Math.random() * 5 + 's';
    container.appendChild(box);
    setTimeout(function () { box.remove(); }, 25000);
  }

  for (var i = 0; i < 6; i++) setTimeout(createBox, i * 600);
  setInterval(createBox, 4000);
}

/* ========== Chocolate Day – sparkles ========== */
function initSparkles(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  function createSparkle() {
    var s = document.createElement('span');
    s.className = 'sparkle';
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = Math.random() * 1.5 + 's';
    container.appendChild(s);
    setTimeout(function () { s.remove(); }, 2000);
  }

  setInterval(createSparkle, 300);
  for (var i = 0; i < 15; i++) setTimeout(createSparkle, i * 100);
}

/* ========== Hug Day – slow zoom hearts ========== */
function initHugHearts(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  function createHugHeart() {
    var h = document.createElement('span');
    h.className = 'hug-heart';
    h.textContent = HEARTS[Math.floor(Math.random() * HEARTS.length)];
    h.style.left = Math.random() * 100 + '%';
    h.style.top = Math.random() * 100 + '%';
    h.style.animationDuration = (6 + Math.random() * 4) + 's';
    h.style.animationDelay = Math.random() * 3 + 's';
    container.appendChild(h);
    setTimeout(function () { h.remove(); }, 12000);
  }

  for (var i = 0; i < 10; i++) setTimeout(createHugHeart, i * 500);
  setInterval(createHugHeart, 3500);
}

/* ========== Kiss Day – floating lip icons ========== */
function initFloatingLips(containerId) {
  var container = document.getElementById(containerId);
  if (!container) return;

  function createLip() {
    var lip = document.createElement('span');
    lip.className = 'lip-float';
    lip.textContent = LIPS[Math.floor(Math.random() * LIPS.length)];
    lip.style.left = Math.random() * 100 + '%';
    lip.style.animationDuration = (8 + Math.random() * 6) + 's';
    lip.style.animationDelay = Math.random() * 4 + 's';
    container.appendChild(lip);
    setTimeout(function () { lip.remove(); }, 16000);
  }

  for (var i = 0; i < 8; i++) setTimeout(createLip, i * 350);
  setInterval(createLip, 2800);
}
