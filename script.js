/* ==========================================================================
   SCRIPT.JS - COZY RETRO SOUNDS, COLLISION PARTICLES, & GAME ENGINE
   Sonic x Amy Rose Retro Pixel Theme
   ========================================================================== */

// ==========================================================================
// * CARA EDIT DATA PENERIMA SURAT *
// ==========================================================================
// Silakan ganti nilai di bawah ini untuk mengubah nama, judul kecil, 
// dan teks pesan kelulusan personal.
// ==========================================================================

const GRADUATION_DATA = {
  // 1. Nama Penerima Wisuda (muncul di frame nama):
  name: "Kak Af1️⃣",

  // 2. Subtitle singkat bertema game:
  subtitle: "ARZATA",

  // 3. Isi lembar surat kelulusan (bisa gunakan \n untuk membuat baris baru/paragraf):
message : "Ka Afwan,\n\nhappy graduation!\n\nI’ve been thinking for quite a while about how to write this properly, because honestly, there are so many things I want to say.\n\nFirst of all, thank you for becoming someone genuinely inspiring to me. I think a lot of people know how intelligent you are, but what makes you stand out even more is the way you never make knowledge feel distant or intimidating. You’ve always been open to sharing, answering questions, and helping others understand things without ever sounding arrogant.\n\nI learned a lot from you, truly. Not only through MPK, from the time I first joined until now, but also through the way you carry yourself in general. There’s something very steady about you. Insightful, disciplined, thoughtful.\n\nAnd I think what I admire most is the fact that your influence does not stop at achievements or leadership titles. People remember the smaller things too. The way you respond to others, the way you remain approachable, the way you care quietly.\n\nI’m not sure if you realize it, but many of the little things you did became examples for us in one way or another.\n\nThank you for answering my questions all this time and for never making me feel like a burden for asking. You helped me more than you probably know.\n\nI sincerely hope Allah eases every path you choose and helps you through every effort you continue to make. I hope your consistency in learning, improving yourself, saving for your future, and pursuing your goals never fades, even when life becomes exhausting.\n\nAnd honestly, I believe you’re going to become someone truly successful someday. Not only because you’re capable, but because you have the kind of character people remember for a long time.\n\nI’ll be waiting for all the good news ahead from you, though I’m certain there will be plenty.\n\nGood luck for the next chapter, Ka. I hope life meets you with opportunities worthy of all the hard work and sincerity you’ve quietly carried for years ⭐"
};


// ==========================================================================
// 8-BIT ORIGINAL SOUND SYNTHESIZER (WEB AUDIO API)
// ==========================================================================
let audioContext = null;
let musicSequencer = null;
let isMusicActive = false;
let currentMusicStep = 0;

// Upbeat Game Boy melody with nostaglic retro vibe
const retroMelodyNotes = [
  392.00, 440.00, 523.25, 493.88, // G4, A4, C5, B4
  392.00, 329.63, 293.66, 329.63, // G4, E4, D4, E4
  349.23, 392.00, 440.00, 392.00, // F4, G4, A4, G4
  293.66, 349.23, 392.00, 440.00, // D4, F4, G4, A4
  
  392.00, 440.00, 523.25, 587.33, // G4, A4, C5, D5
  659.25, 587.33, 523.25, 440.00, // E5, D5, C5, A4
  523.25, 440.00, 392.00, 329.63, // C5, A4, G4, E4
  349.23, 392.00, 440.00, 523.25, // F4, G4, A4, C5
];

const retroBassNotes = [
  130.81, 130.81, 130.81, 130.81, // C3
  146.83, 146.83, 146.83, 146.83, // D3
  174.61, 174.61, 174.61, 174.61, // F3
  196.00, 196.00, 196.00, 196.00, // G3
  
  130.81, 130.81, 130.81, 130.81, // C3
  164.81, 164.81, 164.81, 164.81, // E3
  174.61, 174.61, 174.61, 174.61, // F3
  196.00, 196.00, 196.00, 196.00, // G3
];

function initAudio() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === 'suspended') {
    audioContext.resume();
  }
}

// Draw custom triangle / pulse waves
function playSynthesizerBlock() {
  if (!isMusicActive) return;

  const now = audioContext.currentTime;

  // Melody
  const oscMelody = audioContext.createOscillator();
  const gainMelody = audioContext.createGain();
  
  oscMelody.type = 'triangle';
  oscMelody.frequency.setValueAtTime(retroMelodyNotes[currentMusicStep], now);
  
  gainMelody.gain.setValueAtTime(0, now);
  gainMelody.gain.linearRampToValueAtTime(0.08, now + 0.03);
  gainMelody.gain.exponentialRampToValueAtTime(0.001, now + 0.32);
  
  oscMelody.connect(gainMelody);
  gainMelody.connect(audioContext.destination);
  oscMelody.start(now);
  oscMelody.stop(now + 0.35);

  // High chime harmonic echo
  if (currentMusicStep % 2 === 0) {
    const oscChime = audioContext.createOscillator();
    const gainChime = audioContext.createGain();
    
    oscChime.type = 'square';
    oscChime.frequency.setValueAtTime(retroMelodyNotes[currentMusicStep] * 2, now + 0.08);
    
    gainChime.gain.setValueAtTime(0, now + 0.08);
    gainChime.gain.linearRampToValueAtTime(0.015, now + 0.1);
    gainChime.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    
    oscChime.connect(gainChime);
    gainChime.connect(audioContext.destination);
    oscChime.start(now + 0.08);
    oscChime.stop(now + 0.28);
  }

  // Bass Line
  if (currentMusicStep % 4 === 0) {
    const oscBass = audioContext.createOscillator();
    const gainBass = audioContext.createGain();
    
    oscBass.type = 'sine';
    oscBass.frequency.setValueAtTime(retroBassNotes[currentMusicStep], now);
    
    gainBass.gain.setValueAtTime(0, now);
    gainBass.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gainBass.gain.exponentialRampToValueAtTime(0.001, now + 0.55);
    
    oscBass.connect(gainBass);
    gainBass.connect(audioContext.destination);
    oscBass.start(now);
    oscBass.stop(now + 0.6);
  }

  currentMusicStep = (currentMusicStep + 1) % retroMelodyNotes.length;
  musicSequencer = setTimeout(playSynthesizerBlock, 320);
}

function startBgm() {
  initAudio();
  if (isMusicActive) return;
  isMusicActive = true;
  currentMusicStep = 0;
  playSynthesizerBlock();
  updateBgmButtonUI();
}

function stopBgm() {
  isMusicActive = false;
  if (musicSequencer) clearTimeout(musicSequencer);
  updateBgmButtonUI();
}

function toggleBgm() {
  if (isMusicActive) {
    stopBgm();
  } else {
    startBgm();
    playRingSFX();
  }
}

function updateBgmButtonUI() {
  const muteBtn = document.getElementById('mute-btn');
  if (muteBtn) {
    if (isMusicActive) {
      muteBtn.textContent = '⏸ AUDIO: ON';
      muteBtn.classList.add('playing');
    } else {
      muteBtn.textContent = '▶ AUDIO: OFF';
      muteBtn.classList.remove('playing');
    }
  }
}

/* ==========================================================================
   SOUND EFFECTS (SFX)
   ========================================================================== */

// Classic Sega Ring pick-up sound
function playRingSFX() {
  initAudio();
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  
  osc.type = 'square';
  // Authentic Sega frequencies: B5 (987.77 Hz) to E6 (1318.51 Hz)
  osc.frequency.setValueAtTime(987.77, now);
  osc.frequency.setValueAtTime(1318.51, now + 0.075);
  
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
  
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(now);
  osc.stop(now + 0.38);
}

// Transition Sweep
function playStageStartSFX() {
  initAudio();
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  
  osc.type = 'sawtooth';
  osc.frequency.setValueAtTime(120, now);
  osc.frequency.exponentialRampToValueAtTime(1200, now + 0.28);
  
  gain.gain.setValueAtTime(0.1, now);
  gain.gain.linearRampToValueAtTime(0.001, now + 0.3);
  
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(now);
  osc.stop(now + 0.32);
  
  setTimeout(() => {
    playRingSFX();
  }, 120);
}

// Low level typewriter clack
function playClickSFX() {
  initAudio();
  const now = audioContext.currentTime;
  const osc = audioContext.createOscillator();
  const gain = audioContext.createGain();
  
  osc.type = 'triangle';
  osc.frequency.setValueAtTime(200, now);
  osc.frequency.exponentialRampToValueAtTime(80, now + 0.08);
  
  gain.gain.setValueAtTime(0.12, now);
  gain.gain.linearRampToValueAtTime(0.001, now + 0.08);
  
  osc.connect(gain);
  gain.connect(audioContext.destination);
  osc.start(now);
  osc.stop(now + 0.1);
}

/* ==========================================================================
   PARTICLES CANVAS ENGINE (RINGS & HEARTS)
   ========================================================================== */
const canvas = document.getElementById('particles-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animId = null;

const HEART_PIXELS = [
  [0, 1, 1, 0, 1, 1, 0],
  [1, 1, 1, 1, 1, 1, 1],
  [1, 1, 1, 1, 1, 1, 1],
  [0, 1, 1, 1, 1, 1, 0],
  [0, 0, 1, 1, 1, 0, 0],
  [0, 0, 0, 1, 0, 0, 0]
];

class ScreenParticle {
  constructor() {
    this.reset(true);
  }

  reset(isInitial = false) {
    this.x = Math.random() * canvas.width;
    this.y = isInitial ? Math.random() * canvas.height : -20;
    this.speed = Math.random() * 1.6 + 0.8;
    this.radius = Math.random() * 6 + 6;
    this.type = Math.random() > 0.5 ? 'ring' : 'heart';
    
    this.spin = Math.random() * Math.PI * 2;
    this.spinSpeed = Math.random() * 0.07 + 0.03;
    
    this.heartColor = Math.random() > 0.35 ? '#FF66B2' : '#ff94cb';
    this.ringColor = '#FFD700';
    this.drift = Math.random() * 0.4 - 0.2;
  }

  update() {
    this.y += this.speed;
    this.x += this.drift;
    this.spin += this.spinSpeed;

    if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
      this.reset(false);
    }
  }

  draw() {
    ctx.save();
    
    if (this.type === 'ring') {
      ctx.strokeStyle = this.ringColor;
      ctx.lineWidth = 3;
      ctx.shadowColor = '#B8860B';
      ctx.shadowBlur = 4;
      
      ctx.beginPath();
      const flexWidth = this.radius * Math.abs(Math.sin(this.spin));
      ctx.ellipse(this.x, this.y, flexWidth, this.radius, 0, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const pxSize = Math.max(1.5, Math.floor(this.radius / 5));
      ctx.fillStyle = this.heartColor;
      ctx.shadowColor = 'rgba(255, 102, 178, 0.4)';
      ctx.shadowBlur = 2;
      
      const startX = this.x - (HEART_PIXELS[0].length * pxSize) / 2;
      const startY = this.y - (HEART_PIXELS.length * pxSize) / 2;

      for (let r = 0; r < HEART_PIXELS.length; r++) {
        for (let c = 0; c < HEART_PIXELS[r].length; c++) {
          if (HEART_PIXELS[r][c] === 1) {
            ctx.fillRect(
              startX + c * pxSize,
              startY + r * pxSize,
              pxSize,
              pxSize
            );
          }
        }
      }
    }
    
    ctx.restore();
  }
}

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function initParticles() {
  resizeCanvas();
  particles = [];
  const count = Math.min(60, Math.floor(window.innerWidth / 20));
  for (let i = 0; i < count; i++) {
    particles.push(new ScreenParticle());
  }
}

function loopParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => {
    p.update();
    p.draw();
  });
  animId = requestAnimationFrame(loopParticles);
}

// User click on page triggers chime sounds if hitting gold rings
window.addEventListener('mousedown', (e) => {
  for (let p of particles) {
    if (p.type === 'ring') {
      const dx = e.clientX - p.x;
      const dy = e.clientY - p.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < p.radius + 15) {
        p.reset(false);
        playRingSFX();
        break;
      }
    }
  }
});

window.addEventListener('resize', resizeCanvas);


/* ==========================================================================
   TYPEWRITER EFFECT & INTERFACE SWITCHES
   ========================================================================== */
let typewriteTimer = null;

function renderPersonalMessage() {
  const targetText = document.getElementById('dialog-typing-text');
  if (!targetText) return;

  targetText.textContent = '';
  targetText.classList.add('typing-line');

  if (typewriteTimer) clearInterval(typewriteTimer);

  const text = GRADUATION_DATA.message;
  let index = 0;

  typewriteTimer = setInterval(() => {
    if (index < text.length) {
      targetText.textContent += text.charAt(index);
      index++;
      // Subtle pitch click sound
      if (index % 4 === 0) {
        playClickSFX();
      }
    } else {
      clearInterval(typewriteTimer);
      targetText.classList.remove('typing-line');
    }
  }, 30);
}

function updateGameClock() {
  const timerBadge = document.getElementById('target-current-time');
  if (!timerBadge) return;

  const now = new Date();
  const hrs = String(now.getHours()).padStart(2, '0');
  const mins = String(now.getMinutes()).padStart(2, '0');
  const secs = String(now.getSeconds()).padStart(2, '0');

  timerBadge.textContent = `TIME: ${hrs}:${mins}:${secs}`;
}

function selectPersonalRecipient() {
  // Bind simple texts
  const recName = document.getElementById('target-recipient-name');
  if (recName) recName.textContent = GRADUATION_DATA.name;

  const recSub = document.getElementById('target-recipient-subtitle');
  if (recSub) recSub.textContent = GRADUATION_DATA.subtitle;

  // Render text with cozy, sweet typing effect
  renderPersonalMessage();
}

/* ==========================================================================
   SCENE TRIGGER STRATEGIES
   ========================================================================== */

function triggerStartSequence() {
  playStageStartSFX();

  const transitionOverlay = document.getElementById('scene-transition-loader');
  if (transitionOverlay) {
    transitionOverlay.classList.remove('hidden');
    transitionOverlay.classList.add('play');
  }

  // Transition timeout to setup and load core screen
  setTimeout(() => {
    const startScene = document.getElementById('start-scene');
    const gameScene = document.getElementById('game-scene');
    
    if (startScene) startScene.classList.add('hidden');
    if (gameScene) gameScene.classList.remove('hidden');

    // Run core elements
    initParticles();
    selectPersonalRecipient();
    startBgm();

    // Transition reveal jingle
    if (transitionOverlay) {
      transitionOverlay.classList.remove('play');
      transitionOverlay.classList.add('reveal');
      
      setTimeout(() => {
        transitionOverlay.classList.add('hidden');
        transitionOverlay.classList.remove('reveal');
      }, 400);
    }
  }, 400);
}


/* ==========================================================================
   STARTER SYSTEM HANDLERS
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  // Opening trigger buttons
  const startBtn = document.getElementById('start-game-btn');
  if (startBtn) {
    startBtn.addEventListener('click', triggerStartSequence);
  }

  const envelopeIcon = document.getElementById('pixel-envelope-icon');
  if (envelopeIcon) {
    envelopeIcon.addEventListener('click', triggerStartSequence);
  }

  // Music toggle button
  const muteBtn = document.getElementById('mute-btn');
  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      toggleBgm();
    });
  }

  // Run dynamic Game clock updater
  setInterval(updateGameClock, 1000);
  updateGameClock();

  // Spin up background particle canvas
  initParticles();
  loopParticles();
});
