/* ─── PASSCODE ─── */
let code = "";
const CORRECT = "0125";

function updateBoxes() {
  for (let i = 1; i <= 4; i++) {
    const box = document.getElementById("b" + i);
    box.textContent = code[i - 1] ? "●" : "";
    box.classList.toggle("filled", i <= code.length);
  }
}

function addNum(n) {
  if (code.length < 4) { code += n; updateBoxes(); }
}

function backspaceKey() {
  code = code.slice(0, -1);
  updateBoxes();
}

function checkCode() {
  if (code === CORRECT) {
    document.getElementById("page1").classList.add("hidden");
    document.getElementById("page2").classList.remove("hidden");
    launchFireworks();
  } else {
    document.querySelectorAll(".box").forEach(b => {
      b.classList.add("shake");
      setTimeout(() => b.classList.remove("shake"), 500);
    });
    code = "";
    updateBoxes();
  }
}

/* ─── LETTER ─── */
function openLetter() {
  document.getElementById("letter-overlay").style.display = "flex";
  launchFireworks();
  initNoBtn();
}

/* ─── GIFTS ─── */
let currentGift = 0;
let giftsUnlocked = false;

function touchGift(num) {
  if (!giftsUnlocked) { currentGift = num; showQuestion(); }
  else { openGiftReveal(num); }
}

/* ─── QUESTION ─── */
let noClickCount = 0;

function showQuestion() {
  noClickCount = 0;
  const btn = document.getElementById("no-btn");
  btn.classList.remove("running");
  btn.style.left = "";
  btn.style.top = "";
  btn.style.transition = "";
  const card = document.getElementById("question-card");
  if (!card.contains(btn)) card.appendChild(btn);
  document.getElementById("question-overlay").style.display = "flex";
}

function initNoBtn() {}

function positionNoBtn() {
  const btn = document.getElementById("no-btn");
  const margin = 60;
  const bw = btn.offsetWidth || 180;
  const bh = btn.offsetHeight || 52;
  const x = margin + Math.random() * (window.innerWidth - bw - margin * 2);
  const y = margin + Math.random() * (window.innerHeight - bh - margin * 2);
  btn.style.left = Math.max(10, x) + "px";
  btn.style.top = Math.max(10, y) + "px";
}

function runAway() {
  const btn = document.getElementById("no-btn");
  if (!btn.classList.contains("running")) {
    const rect = btn.getBoundingClientRect();
    btn.classList.add("running");
    btn.style.transition = "none";
    btn.style.left = rect.left + "px";
    btn.style.top = rect.top + "px";
    document.body.appendChild(btn);
    setTimeout(() => {
      btn.style.transition = "left .3s ease,top .3s ease";
      positionNoBtn();
    }, 30);
  } else {
    btn.style.transition = "left .3s ease,top .3s ease";
    positionNoBtn();
  }
  noClickCount++;
}

function sayYes() {
  document.getElementById("question-overlay").style.display = "none";
  const btn = document.getElementById("no-btn");
  btn.classList.remove("running");
  btn.style.left = ""; btn.style.top = ""; btn.style.transition = "";
  const card = document.getElementById("question-card");
  if (!card.contains(btn)) card.appendChild(btn);
  giftsUnlocked = true;
  launchFireworks();
  openGiftReveal(currentGift);
}

/* ─── GIFT DATA ─── */
// Place your files inside assets/images/ and assets/videos/
const GIFT_DATA = {
  1: {
    type: "images",
    title: "Gift 1 — Special Memories 📸",
    message: "Every photo with you is my favourite 💕",
    images: [
      "assets/images/img1.jpg",
      "assets/images/img22.jpeg",
      "assets/images/img23.jpeg",
      "assets/images/24.jpeg",
      "assets/images/25.jpeg",
      "assets/images/26.jpeg",
      "assets/images/27.jpeg",
      "assets/images/28.jpeg",
      "assets/images/29.jpeg",
      "assets/images/30.jpeg",
      "assets/images/31.jpeg",
      "assets/images/32.jpeg"
    ]
  },
  2: {
    type: "video",
    title: "Gift 2 — Our Video 🎬",
    message: "Press play and feel the love 🥰",
    video: "assets/videos/vid 1.mp4"
  },
  3: {
    type: "images",
    title: "Gift 3 — More Love 💝",
    message: "You deserve all the beautiful things ✨",
    images: [
      "assets/images/01.jpeg",
      "assets/images/02.jpeg",
      "assets/images/03.jpeg",
      "assets/images/04.jpeg",
      "assets/images/05.jpeg",
      "assets/images/06.jpeg",
      "assets/images/07.jpeg",
      "assets/images/08.jpeg",
      "assets/images/09.jpeg",
      "assets/images/10.jpeg",
      "assets/images/11.jpeg",
      "assets/images/12.jpeg",
      "assets/images/13.jpeg",
      "assets/images/14.jpeg",
      "assets/images/15.jpeg",
      "assets/images/16.jpeg",
      "assets/images/17.jpeg",
      "assets/images/in.jpeg",
      "assets/images/out.jpeg"
    ]
  }
};

/* ─── GIFT REVEAL ─── */
function openGiftReveal(num) {
  const data = GIFT_DATA[num];
  const overlay = document.getElementById("gift-reveal-overlay");
  const content = document.getElementById("reveal-content");
  const topEl = document.getElementById("unwrap-top");
  const botEl = document.getElementById("unwrap-bottom");
  const bow = document.getElementById("unwrap-bow");

  topEl.classList.remove("open"); botEl.classList.remove("open");
  bow.classList.remove("open"); content.classList.remove("show");
  document.querySelectorAll(".unwrap-ribbon,.unwrap-ribbon-h").forEach(r => r.classList.remove("open"));

  let inner = `<h2>${data.title}</h2><p style="color:#7a3d58;font-size:15px;margin-bottom:16px;">${data.message}</p>`;
  if (data.type === "images") {
    inner += `<div class="gift-gallery">`;
    data.images.forEach((src, i) => {
      inner += `<img src="${src}" onerror="this.src='https://placehold.co/200x200/ffb3c6/d6336c?text=📸+Photo+${i + 1}'">`;
    });
    inner += `</div>`;
  } else if (data.type === "video") {
    inner += `<div class="gift-video"><video controls playsinline><source src="${data.video}" type="video/mp4"><p style="color:#d6336c;padding:16px;">Add your video 🎬</p></video></div>`;
  }
  inner += `<button class="close-reveal" onclick="closeGiftReveal()">Close 💖</button>`;
  content.innerHTML = inner;
  overlay.style.display = "flex";

  setTimeout(() => {
    topEl.classList.add("open"); botEl.classList.add("open"); bow.classList.add("open");
    document.querySelectorAll(".unwrap-ribbon,.unwrap-ribbon-h").forEach(r => r.classList.add("open"));
    setTimeout(() => { content.classList.add("show"); launchFireworks(); }, 900);
  }, 80);
}

function closeGiftReveal() {
  document.getElementById("gift-reveal-overlay").style.display = "none";
}

/* ─── CONFETTI / FIREWORKS ─── */
const canvas2 = document.getElementById("confetti-canvas");
const ctx2 = canvas2.getContext("2d");
let particles = [];
let animFrame = null;

function resizeCanvas() { canvas2.width = window.innerWidth; canvas2.height = window.innerHeight; }
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const COLORS = ["#ff6b9d","#d6336c","#ffb3c6","#ff8fab","#fff0f6","#ffd6e7","#ffec99","#74c0fc","#63e6be"];
const EMOJIS = ["❤️","🎉","✨","🎊","💖","🌸","🎈","💍"];

function Particle(x, y, isEmoji) {
  this.x = x; this.y = y;
  this.vx = (Math.random() - .5) * 8; this.vy = (Math.random() * -12) - 3;
  this.gravity = .32; this.rotation = Math.random() * 360; this.rotSpeed = (Math.random() - .5) * 7;
  this.isEmoji = isEmoji; this.emoji = EMOJIS[Math.floor(Math.random() * EMOJIS.length)];
  this.color = COLORS[Math.floor(Math.random() * COLORS.length)];
  this.w = 7 + Math.random() * 9; this.h = 4 + Math.random() * 5;
  this.opacity = 1; this.fade = .013 + Math.random() * .013;
}
Particle.prototype.update = function () {
  this.vy += this.gravity; this.x += this.vx; this.y += this.vy;
  this.rotation += this.rotSpeed; this.opacity -= this.fade;
};
Particle.prototype.draw = function () {
  if (this.opacity <= 0) return;
  ctx2.save(); ctx2.globalAlpha = Math.max(0, this.opacity);
  if (this.isEmoji) {
    ctx2.font = "18px serif"; ctx2.translate(this.x, this.y); ctx2.fillText(this.emoji, 0, 0);
  } else {
    ctx2.translate(this.x, this.y); ctx2.rotate(this.rotation * Math.PI / 180);
    ctx2.fillStyle = this.color; ctx2.fillRect(-this.w / 2, -this.h / 2, this.w, this.h);
  }
  ctx2.restore();
};

function spawnBurst(x, y, count) {
  for (let i = 0; i < count; i++) particles.push(new Particle(x, y, i % 5 === 0));
}

function launchFireworks() {
  for (let i = 0; i < 5; i++) {
    setTimeout(() => {
      const x = 60 + Math.random() * (window.innerWidth - 120);
      const y = 60 + Math.random() * (window.innerHeight * .4);
      spawnBurst(x, y, 60);
    }, i * 220);
  }
  if (!animFrame) animateConf();
}

function animateConf() {
  ctx2.clearRect(0, 0, canvas2.width, canvas2.height);
  particles = particles.filter(p => p.opacity > 0);
  particles.forEach(p => { p.update(); p.draw(); });
  if (particles.length > 0) { animFrame = requestAnimationFrame(animateConf); }
  else { ctx2.clearRect(0, 0, canvas2.width, canvas2.height); animFrame = null; }
}

/* ─── FLOATING HEARTS ─── */
function createHeart() {
  const h = document.createElement("div"); h.className = "heart";
  h.textContent = Math.random() > .5 ? "❤️" : "🌸";
  h.style.left = Math.random() * 100 + "vw";
  h.style.fontSize = (8 + Math.random() * 14) + "px";
  const dur = 5 + Math.random() * 4;
  h.style.animationDuration = dur + "s";
  document.getElementById("hearts-container").appendChild(h);
  setTimeout(() => h.remove(), dur * 1000 + 500);
}
setInterval(createHeart, 400);

/* ─── MUSIC ─── */
let musicPlaying = false;
const audio = document.getElementById("bg-music");
const vinyl = document.getElementById("vinyl");
const toggleBtn = document.getElementById("music-toggle");
const musicSub = document.querySelector(".music-sub");

function toggleMusic() {
  if (musicPlaying) {
    audio.pause(); vinyl.classList.remove("playing");
    toggleBtn.textContent = "▶"; musicSub.textContent = "Tap to play ▶"; musicPlaying = false;
  } else {
    audio.play().catch(() => { musicSub.textContent = "Add love_song.mp3 🎵"; });
    vinyl.classList.add("playing"); toggleBtn.textContent = "⏸";
    musicSub.textContent = "Now playing 🎶"; musicPlaying = true;
  }
}

/* ─── LOVE DAYS COUNTER ─── */
// Change this date to when your relationship started!
const START_DATE = new Date(2023, 0, 25);

function updateCounter() {
  const diff = Math.floor((new Date() - START_DATE) / (1000 * 60 * 60 * 24));
  document.getElementById("days-num").textContent = diff > 0 ? diff : "∞";
}
updateCounter();

/* ─── BUNNY SPEECH ─── */
const BUNNY_LINES = [
  "Happy Birthday Bujuku! 🐰💕",
  "You two are so cute! 🥰",
  "Bujuku & Vicky forever! 💍",
  "Tap the gifts! 🎁",
  "You deserve all the love! 🌸",
  "Shake your phone! ✨"
];
let bunnyIdx = 0;

function bunnySpeak() {
  const wrap = document.getElementById("bunny-wrap");
  const speech = document.getElementById("bunny-speech");
  speech.textContent = BUNNY_LINES[bunnyIdx % BUNNY_LINES.length];
  bunnyIdx++;
  wrap.classList.add("speak");
  setTimeout(() => wrap.classList.remove("speak"), 3000);
}
setTimeout(bunnySpeak, 2000);
setInterval(bunnySpeak, 9000);

/* ─── KISS BUTTON ─── */
const KISS_EMOJIS = ["💋","💕","❤️","🌸","💖","✨","💗"];

function sendKiss() {
  const btn = document.getElementById("kiss-btn");
  const rect = btn.getBoundingClientRect();
  const cx = rect.left + rect.width / 2;
  const cy = rect.top + rect.height / 2;
  for (let i = 0; i < 8; i++) {
    setTimeout(() => {
      const p = document.createElement("div"); p.className = "kiss-particle";
      p.textContent = KISS_EMOJIS[Math.floor(Math.random() * KISS_EMOJIS.length)];
      const tx = (Math.random() - 0.5) * 240 + "px";
      const ty = -(60 + Math.random() * 200) + "px";
      p.style.setProperty("--tx", tx); p.style.setProperty("--ty", ty);
      p.style.left = cx + "px"; p.style.top = cy + "px";
      p.style.fontSize = (14 + Math.random() * 16) + "px";
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1500);
    }, i * 80);
  }
}

/* ─── STARFIELD ─── */
(function () {
  const container = document.getElementById("stars");
  for (let i = 0; i < 40; i++) {
    const s = document.createElement("div"); s.className = "star";
    const size = 1 + Math.random() * 2.5;
    s.style.width = size + "px"; s.style.height = size + "px";
    s.style.left = Math.random() * 100 + "vw"; s.style.top = Math.random() * 100 + "vh";
    s.style.animationDuration = (2 + Math.random() * 4) + "s";
    s.style.animationDelay = Math.random() * 4 + "s";
    container.appendChild(s);
  }
})();

/* ─── MOOD PICKER ─── */
function openMood() { document.getElementById("mood-overlay").style.display = "flex"; }

function pickMood(mood, msg) {
  document.querySelectorAll(".mood-btn").forEach(b => b.classList.remove("selected"));
  event.currentTarget.classList.add("selected");
  const resp = document.getElementById("mood-response");
  resp.textContent = msg;
  resp.style.display = "flex";
  launchFireworks();
}

/* ─── WISH JAR ─── */
const WISHES = [
  "May your year be as sweet as your smile 🌸",
  "Wishing you endless love and laughter 💕",
  "May every day bring you joy like you bring me 🌟",
  "Here's to a year of beautiful surprises ✨",
  "May your dreams come true, one by one 💍",
  "You deserve all the happiness in the world 🎊",
  "Wishing you hugs, kisses and all things sweet 💋",
  "May this be your most magical year yet 🌙",
  "You are my wish come true, Bujuku 💖",
  "Forever grateful you were born today 🎂",
];
let wishIdx = 0;
let wishShuffled = [...WISHES].sort(() => Math.random() - .5);

function openWishJar() { document.getElementById("wish-jar-overlay").style.display = "flex"; }

function nextWish() {
  const el = document.getElementById("wish-text");
  el.style.opacity = "0";
  setTimeout(() => {
    el.textContent = wishShuffled[wishIdx % wishShuffled.length];
    wishIdx++;
    el.style.opacity = "1";
  }, 300);
  spawnBurst(window.innerWidth / 2, window.innerHeight / 2, 30);
  if (!animFrame) animateConf();
}

/* ─── SHAKE TO SHOW LOVE MESSAGE ─── */
let lastShake = 0;
const SHAKE_MSGS = [
  "Sending you all the love! 💕",
  "You are my everything 🌸",
  "So happy you were born! 🎂",
  "My heart only beats for you 💖",
  "Bujuku & Vicky forever! 💍"
];
let shakeIdx = 0;

function handleMotion(e) {
  const acc = e.accelerationIncludingGravity;
  if (!acc) return;
  const shake = Math.abs(acc.x) + Math.abs(acc.y) + Math.abs(acc.z);
  const now = Date.now();
  if (shake > 30 && now - lastShake > 2000) {
    lastShake = now;
    const toast = document.getElementById("shake-toast");
    toast.textContent = SHAKE_MSGS[shakeIdx % SHAKE_MSGS.length] + " ✨";
    shakeIdx++;
    toast.classList.add("show");
    launchFireworks();
    setTimeout(() => toast.classList.remove("show"), 3000);
  }
}
if (window.DeviceMotionEvent) {
  window.addEventListener("devicemotion", handleMotion);
}

/* ─── SPARKLE TRAIL ON TOUCH ─── */
const SPARKLES = ["✨","💫","⭐","🌸","💕","❤️"];
document.addEventListener("touchmove", e => {
  const t = e.touches[0];
  if (Math.random() > .6) {
    const s = document.createElement("div");
    s.className = "sparkle";
    s.textContent = SPARKLES[Math.floor(Math.random() * SPARKLES.length)];
    s.style.left = t.clientX + "px";
    s.style.top = t.clientY + "px";
    document.body.appendChild(s);
    setTimeout(() => s.remove(), 900);
  }
}, { passive: true });
