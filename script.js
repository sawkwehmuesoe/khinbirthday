/* =========================================================
   EASY CUSTOMIZATION CONFIG — EDIT EVERYTHING HERE!
   ========================================================= */
const CONFIG = {
  herName: "Eh Doh Lay Pan",
  firstDateDay: 12,
  firstDateMonth: 5, // May
  firstDateYear: 2020,
  relationshipStart: "2020-05-12T00:00:00", // YYYY-MM-DDTHH:mm:ss

  // Cute Mini Quiz (Step 2)
  quiz: [
    {
      question: "အယ်နဲ့တေး ဘယ်မှာ စတွေ့တာလဲ? 💕",
      options: ["ထားဝယ်", "ဖျာပုံ", "ရန်ကုန်"],
      answerIndex: 0
    },
    {
      question: "တေး အယ်ရဲ့ ဘယ်အရာတွေသဘောကျတယ်ပြောလဲ? ✨",
      options: ["မျက်လုံး 😊", "နှုတ်ခမ်း 🤭", "အရာရာတိုင်း 💖"],
      answerIndex: 2
    },
    {
      question: "တေးကို ချစ်လား🐻",
      options: ["ချစ်တယ်", "မချစ်ဘူး"],
      answerIndex: 0,
      runAwayIndex: 1 // ထွက်ပြေးမယ့် button
    }
  ],

  // Polaroid Photos (Step 3) — drop your images into /assets/
  photos: [
    { src: "assets/photo1.jpg", caption: "အလှဆုံး အပြုံး", backNote: "အယ်ပြုံးရင် ကိုယ့်ကမ္ဘာလေး လင်းသွားတယ် 💕" },
    { src: "assets/photo2.jpg", caption: "အမှတ်တရ", backNote: "ဒီနေ့လေးကို ကိုယ် ဘယ်တော့မှ မမေ့ဘူး 🌸" },
    { src: "assets/photo3.jpg", caption: "ချစ်ဖို့ကောင်း", backNote: "ဝေးနေလည်း အယ်ကို နေ့တိုင်း သတိရတယ် 🤍" },
    { src: "assets/photo4.jpg", caption: "အမြဲတမ်း", backNote: "နောင်မွေးနေ့တွေမှာ အတူရှိချင်တယ် 💜" }
  ],

  // Love Letter (Step 4)
  loveLetter: `Happy Blessed birthday ပါ အယ် 🎂💖

    မွေးနေ့မှာ ပျော်ရွှင်မှု အပြည့်နဲ့ ဘုရားသခင် ကောင်းကြီး အစဉ်ပေးပါစေအယ်
  လာမယ့်နှစ်သစ်မှာ ကျန်းမာခြင်းချမ်းသာခြင်း ငြိမ်သက်ခြင်း ပြည့်စုံ ကြီးထွားတိုးပွားခြင်းရှိပါစေနော်
  အိမ်မက်အတိုင်း ဆက်လက်ကြိုးစားပြီး မိသားစုနဲ့ပြန်လည်ဆုံ‌စည်းသောအခွင့် ရှိပါစေနော် 
  အယ်တေးဘဝထဲဝင်လာပေးလိုကျေးဇူးတင်တယ်နော် 
  ပျော်ရွှင်မှု ထွန်းလင်းတောက်ပမှု နူးညံ့မှု တွေကို သယ်ဆောင်ပေးလို့ကျေးဇူးတင်တယ်နော်အယ်
  ဒီ website လေးနဲ့ အယ်မွေးနေ့ကိုဂုဏ်ပြုလိုက်ပါတယ်
  နောက်နှစ်မှာ အယ်အနားမှာနေပီး birthday wish လုပ်ချင်နေပါပီး

  Always yours,
  Kweh 💜`,

  // Scratch Card Hidden Message
  scratchSecret: "You are my favorite person in the whole universe! 🥰",

  // Random Love Note Jar Reasons
  jarNotes: [
    "I thank my God whenever I remember you. (Philippians 1:3)",
    "The LORD bless you, and keep you. (Numbers 6:24)",
    "Don't you be afraid, for I am with you. (Isaiah 41:10)",
    "Strength and dignity are her clothing. She laughs at the time to come. (Proverbs 31:25)",
    "You are all beautiful, my love. There is no spot in you. (Song of Songs 4:7)",
    "Also delight yourself in the LORD, and he will give you the desires of your heart. (Psalm 37:4)",
    "The LORD will keep your going out and your coming in, from this time forward, and forever more. (Psalm 121:8)"
  ],

  // Final Wish Message (Step 6)
  finalWishText: "May all your sweetest dreams come true this year. I promise to keep cheering for you, spoiling you, and loving you endlessly. 💕",

  // Redeemable Birthday Coupons
  coupons: [
    { emoji: "🎬", title: "Movie Night", desc: "You pick the movie & snacks!" },
    { emoji: "🍰", title: "Sweet Dessert Date", desc: "Free cake or bubble tea on me." },
    { emoji: "💆", title: "Cozy Hugs & Massage", desc: "Unlimited cuddles anytime." },
    { emoji: "🍽️", title: "Dinner Date", desc: "Your favorite restaurant, my treat!" }
  ],

  // Secret Locked Note for Tonight
  secretNote: "Meet me tonight at 7:00 PM dressed cute & cozy! I've got a special dinner and a real birthday gift waiting just for you. I love you so much! 🌙✨💜"
};

/* =========================================================
   MASCOT MESSAGES PER STEP (Feature #8)
   ========================================================= */
const MASCOT_STATES = [
  { emoji: "🐱", text: "Hi cutiee! Ready for a surprise?" },
  { emoji: "🧸", text: "Hmm, only the birthday girl knows this date!" },
  { emoji: "🐰", text: "Let's test how well you know us! hehe" },
  { emoji: "📸", text: "Tap any Polaroid to flip it over!" },
  { emoji: "💌", text: "Tap the pink envelope to open your letter!" },
  { emoji: "🍿", text: "Grab snacks! It's movie time~" },
  { emoji: "🎂", text: "Make a wish & blow out the candles!" }
];

/* =========================================================
   CINEMATIC 1-2-3 INTRO CONTROLLER
   ========================================================= */
let introTimers = [];

function clearIntroTimers() {
  introTimers.forEach((id) => clearTimeout(id));
  introTimers = [];
}

function showWelcomeContent() {
  clearIntroTimers();
  const introStage = document.getElementById("introStage");
  const welcomeContent = document.getElementById("welcomeContent");

  if (introStage) introStage.classList.add("hidden");
  if (welcomeContent) {
    welcomeContent.classList.remove("hidden");
    welcomeContent.classList.remove("reveal");
    void welcomeContent.offsetWidth;
    welcomeContent.classList.add("reveal");
  }
}

function runIntroSequence() {
  clearIntroTimers();
  const introStage = document.getElementById("introStage");
  const welcomeContent = document.getElementById("welcomeContent");
  const wordEl = document.getElementById("introWord");

  if (!introStage || !welcomeContent || !wordEl) return;

  welcomeContent.classList.add("hidden");
  welcomeContent.classList.remove("reveal");
  introStage.classList.remove("hidden");

  const sequence = [
    { text: "1", delay: 0, type: "is-number" },
    { text: "2", delay: 850, type: "is-number" },
    { text: "3", delay: 1700, type: "is-number" },
    { text: "Happy Birthday", delay: 2550, type: "is-phrase" },
    { text: CONFIG.herName, delay: 3750, type: "is-name" }
  ];

  sequence.forEach(({ text, delay, type }) => {
    const timerId = setTimeout(() => {
      wordEl.textContent = text;
      wordEl.className = `intro-word ${type}`;
      void wordEl.offsetWidth;
      wordEl.classList.add("intro-pop");
    }, delay);
    introTimers.push(timerId);
  });

  const doneTimer = setTimeout(showWelcomeContent, 4950);
  introTimers.push(doneTimer);
}

/* =========================================================
   APP STATE & INITIALIZATION
   ========================================================= */
let currentStep = 0;
let quizIndex = 0;
let typingTimer = null;
let musicPlaying = false;

const steps = document.querySelectorAll(".step");
const trailHearts = document.querySelectorAll(".trail-heart");
const mascotAvatar = document.getElementById("mascotAvatar");
const mascotBubble = document.getElementById("mascotBubble");

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("herNameDisplay").textContent = CONFIG.herName;
  document.getElementById("scratchMessage").textContent = CONFIG.scratchSecret;
  document.getElementById("finalWishText").textContent = CONFIG.finalWishText;
  document.getElementById("secretNoteText").textContent = CONFIG.secretNote;

  const bgMusic = document.getElementById("bgMusic");

  createFloatingDecorations();
  startRelationshipCounter();
  renderGallery();
  renderCoupons();
  initScratchCard();
  initCakeCandles();
  initSparkleTrail();
  bindEvents();
  attemptAutoplayMusic();
  document.getElementById("gateBtn").addEventListener("click", () => {
  document.getElementById("startGate").classList.add("hidden");
    toggleMusic(true);
    runIntroSequence();
});
});

function syncMusicUi(isPlaying, labelText = null) {
  const icon = document.getElementById("vinylIcon");
  const label = document.getElementById("musicLabel");
  musicPlaying = isPlaying;

  if (icon) icon.classList.toggle("spinning", isPlaying);
  if (label) label.textContent = labelText ?? (isPlaying ? "On" : "Off");
}

function attemptAutoplayMusic() {
  const audio = document.getElementById("bgMusic");
  if (!audio) return;

  audio.volume = 0.45;
  audio.play().then(() => {
    syncMusicUi(true, "On");
  }).catch(() => {
    // Browser blocked autoplay on reload: start on first tap/click/key anywhere
    syncMusicUi(false, "Tap");

    const unlockAudio = () => {

      if (getmusicbtn.contains(event.target)) return;

      audio.play().then(() => {
        syncMusicUi(true, "On");
      }).catch(() => {
        syncMusicUi(false, "Tap");
      });
    };

    window.addEventListener("pointerdown", unlockAudio, { once: true });
    window.addEventListener("keydown", unlockAudio, { once: true });
  });
}

/* =========================================================
   NAVIGATION CONTROLLER
   ========================================================= */
function goToStep(stepIdx) {
  steps.forEach((el, idx) => {
    el.classList.toggle("active", idx === stepIdx);
  });

  trailHearts.forEach((heart, idx) => {
    heart.classList.toggle("active", idx === stepIdx);
    heart.classList.toggle("done", idx < stepIdx);
  });

  const mascot = MASCOT_STATES[stepIdx] || MASCOT_STATES[0];
  mascotAvatar.textContent = mascot.emoji;
  mascotBubble.textContent = mascot.text;

  currentStep = stepIdx;
  window.scrollTo({ top: 0, behavior: "smooth" });

  if (stepIdx === 2) loadQuizQuestion();
}

const getmusicbtn = document.getElementById("musicBtn");

/* =========================================================
   EVENT BINDINGS
   ========================================================= */
function bindEvents() {

  const monthSelect = document.getElementById("birthMonth");
  const monthGrid = document.createElement("div");
  monthGrid.className = "month-grid";

  Array.from(monthSelect.options).slice(1).forEach((option) => {
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = "month-chip";
    chip.textContent = option.textContent.slice(0, 3);

    chip.addEventListener("click", () => {
      monthSelect.value = option.value;
      monthGrid.querySelectorAll(".month-chip").forEach((c) => c.classList.remove("selected"));
      chip.classList.add("selected");
    });

    monthGrid.appendChild(chip);
  });

  monthSelect.after(monthGrid);
  monthSelect.classList.add("hidden");

  const video = document.getElementById("birthdayVideo");
  const music = document.getElementById("bgMusic");

  

  video.addEventListener("play", () => {
    music.muted = true;
  });

  video.addEventListener("pause", () => {
    music.muted = false;
  });

  // Skip intro button
  document.getElementById("skipIntroBtn").addEventListener("click", showWelcomeContent);
  // Music toggle
  getmusicbtn.addEventListener("click", toggleMusic);

  // Step 0 -> Step 1
  document.getElementById("startBtn").addEventListener("click", () => {
    if (!musicPlaying) toggleMusic(true);
    goToStep(1);
  });

  // Step 1: Date Verification
  document.getElementById("verifyDateBtn").addEventListener("click", verifyBirthdayDate);

  // Step 3 -> Step 4
  document.getElementById("toLetterBtn").addEventListener("click", () => goToStep(4));

  // Step 4: Envelope Open
  document.getElementById("envelope").addEventListener("click", openEnvelope);
  document.getElementById("skipTypingBtn").addEventListener("click", () => {
    clearInterval(typingTimer);
    document.getElementById("typedLetter").textContent = CONFIG.loveLetter;
    document.getElementById("skipTypingBtn").classList.add("hidden");
  });

  // Love Note Jar
  document.getElementById("jarBtn").addEventListener("click", () => {
    const noteEl = document.getElementById("jarNote");
    const randomNote = CONFIG.jarNotes[Math.floor(Math.random() * CONFIG.jarNotes.length)];
    noteEl.textContent = randomNote;
    noteEl.classList.remove("hidden");
    fireConfetti(35);
  });

  // Step 4 -> Step 5
  document.getElementById("toVideoBtn").addEventListener("click", () => goToStep(6));

  // Step 5 -> Step 6
  document.getElementById("toFinalBtn").addEventListener("click", () => {
    const vid = document.getElementById("birthdayVideo");
    if (vid && !vid.paused) vid.pause();
    goToStep(6);
  });

  // Cake Controls
  document.getElementById("micBlowBtn").addEventListener("click", startMicBlowDetection);
  document.getElementById("relightBtn").addEventListener("click", relightCandles);

  // Secret Note Modal
  document.getElementById("secretNoteBtn").addEventListener("click", () => {
    document.getElementById("secretModal").classList.remove("hidden");
    fireConfetti(60);
  });
  document.getElementById("closeSecretModal").addEventListener("click", () => {
    document.getElementById("secretModal").classList.add("hidden");
  });
  document.getElementById("closeSecretBtn").addEventListener("click", () => {
    document.getElementById("secretModal").classList.add("hidden");
  });

  // Lightbox Close
  document.getElementById("closeLightbox").addEventListener("click", () => {
    document.getElementById("lightboxModal").classList.add("hidden");
  });

  // Replay
  document.getElementById("replayBtn").addEventListener("click", () => {
    quizIndex = 0;
    document.getElementById("birthdayVideo").pause();
    clearInterval(typingTimer);

    // Reset Step 4 envelope & letter so it replays cleanly
    const env = document.getElementById("envelope");
    env.classList.remove("open");
    document.getElementById("envelopeStage").classList.remove("hidden");
    document.getElementById("letterPaper").classList.add("hidden");
    document.getElementById("typedLetter").textContent = "";
    document.getElementById("skipTypingBtn").classList.remove("hidden");

    // Reset Step 6 cake & surprise
    relightCandles();
    document.getElementById("finalSurprise").classList.add("hidden");

    runIntroSequence();
    goToStep(0);
  });
}

/* =========================================================
   FEATURE #1: BACKGROUND MUSIC TOGGLE
   ========================================================= */
function toggleMusic(forcePlay = false) {

  console.log("hi i am working");

  const audio = document.getElementById("bgMusic");
  const icon = document.getElementById("vinylIcon");
  const label = document.getElementById("musicLabel");
  const shouldPlay = forcePlay === true ? true : audio.paused;

  if (shouldPlay) {
    audio.volume = 0.45; // Soft background level so it doesn't overpower the video
    audio.play().then(() => {
      musicPlaying = true;
      icon.classList.add("spinning");
      label.textContent = "On";
    }).catch((err) => {
        console.error("Audio play failed: ", err, audio.error)
      musicPlaying = false;
      label.textContent = "Tap";
    });
  } else {
    audio.pause();
    musicPlaying = false;
    icon.classList.remove("spinning");
    label.textContent = "Off";
  }
}

/* =========================================================
   FEATURE #3: RELATIONSHIP COUNTER
   ========================================================= */
function startRelationshipCounter() {
  const startDate = new Date(CONFIG.relationshipStart).getTime();
  function update() {
    const diff = Math.max(0, Date.now() - startDate);
    document.getElementById("cntDays").textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("cntHours").textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById("cntMins").textContent = Math.floor((diff / (1000 * 60)) % 60);
    document.getElementById("cntSecs").textContent = Math.floor((diff / 1000) % 60);
  }
  update();
  setInterval(update, 1000);
}

/* =========================================================
   FEATURE #5: DATE VERIFICATION WITH PLAYFUL FEEDBACK
   ========================================================= */
function verifyBirthdayDate() {
  const month = parseInt(document.getElementById("birthMonth").value, 10);
  const day = parseInt(document.getElementById("birthDay").value, 10);
  const year = parseInt(document.getElementById("firstYear").value, 10);
  const feedback = document.getElementById("dateFeedback");
  const card = document.getElementById("step-1");

  if (day === CONFIG.firstDateDay &&
      month === CONFIG.firstDateMonth &&
      year === CONFIG.firstDateYear) {
    feedback.style.color = "#16a34a";
    feedback.textContent = "Yay! You remember our first date! 🥰";
    fireConfetti(70);
    setTimeout(() => goToStep(2), 900);
  } else {
    feedback.style.color = "#ec4899";
    feedback.textContent = "Hmm... is that really our first date? 🤔";
    mascotAvatar.textContent = "😹";
    mascotBubble.textContent = "Nice try! Try again, cutie~";
    card.classList.remove("shake");
    void card.offsetWidth;
    card.classList.add("shake");
  }
}

/* =========================================================
   FEATURE #10: MINI QUIZ
   ========================================================= */
function loadQuizQuestion() {
  const q = CONFIG.quiz[quizIndex];
  document.getElementById("quizQuestion").textContent = q.question;
  document.getElementById("quizProgress").textContent = `Question ${quizIndex + 1} of ${CONFIG.quiz.length}`;
  document.getElementById("quizFeedback").textContent = "";

  const container = document.getElementById("quizOptions");
  container.innerHTML = "";

  container.classList.toggle("side-by-side", q.runAwayIndex !== undefined);

  q.options.forEach((optText, idx) => {
    const btn = document.createElement("button");
    btn.className = "quiz-opt";
    btn.textContent = optText;
    if (idx === q.runAwayIndex) {
      makeRunAway(btn);
    } else {
      btn.addEventListener("click", () => handleQuizAnswer(btn, idx === q.answerIndex));
    }
    container.appendChild(btn);
  });
}

function makeRunAway(btn) {
  const texts = ["သေချာလား? 🥺", "ထပ်စဉ်းစားဦး 🙈", "မမိပါဘူး 😜", "စိတ်ဆိုးပြီနော် 😤", "ချစ်တယ်ပဲ နှိပ်ပါ 💕"];
  let count = 0;

  btn.addEventListener("pointerenter", () => {
    const x = -Math.random() * btn.offsetWidth;
    const direction = count % 2 === 0 ? 1 : -1;
    const y = direction * (60 + Math.random() * 60);
    const tilt = Math.random() * 30 - 15;

    btn.style.transform = `translate(${x}px, ${y}px) rotate(${tilt}deg)`;
    btn.textContent = texts[count % texts.length];
    count++;

    const yesBtn = btn.parentElement.querySelector(".quiz-opt");
    yesBtn.style.transform = `scale(${Math.min(1 + count * 0.08, 1.4)})`;
  });
}

function handleQuizAnswer(btn, isCorrect) {

  if (document.querySelector(".quiz-opt.correct")) return; 

  const feedback = document.getElementById("quizFeedback");
  if (isCorrect) {
    btn.classList.add("correct");
    feedback.style.color = "#16a34a";
    feedback.textContent = "Spot on! You know us so well! 💕";
    fireConfetti(40);
    setTimeout(() => {
      quizIndex++;
      if (quizIndex < CONFIG.quiz.length) loadQuizQuestion();
      else goToStep(3);
    }, 900);
  } else {
    btn.classList.add("wrong");
    feedback.style.color = "#ec4899";
    feedback.textContent = "Hehe almost! Try another cute answer~";
  }
}

/* =========================================================
   FEATURE #6: POLAROID FLIP GALLERY & LIGHTBOX
   ========================================================= */
function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";

  CONFIG.photos.forEach((photo) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.innerHTML = `
      <div class="polaroid-inner">
        <div class="polaroid-front">
          <img src="${photo.src}" alt="${photo.caption}" onerror="this.src='https://placehold.co/400x300/fce7f3/a78bfa?text=Add+Photo'" />
          <button class="zoom-btn" title="View full size">🔍</button>
          <p class="polaroid-caption">${photo.caption}</p>
        </div>
        <div class="polaroid-back">
          <p>${photo.backNote}</p>
        </div>
      </div>
    `;

    card.addEventListener("click", (e) => {
      if (e.target.classList.contains("zoom-btn")) {
        document.getElementById("lightboxImg").src = photo.src;
        document.getElementById("lightboxCaption").textContent = photo.backNote;
        document.getElementById("lightboxModal").classList.remove("hidden");
        return;
      }
      card.classList.toggle("flipped");
    });

    grid.appendChild(card);
  });
}

/* =========================================================
   FEATURE #7: ENVELOPE OPENING & TYPEWRITER
   ========================================================= */
function openEnvelope() {
  const env = document.getElementById("envelope");
  if (env.classList.contains("open")) return;
  env.classList.add("open");

  setTimeout(() => {
    document.getElementById("envelopeStage").classList.add("hidden");
    document.getElementById("letterPaper").classList.remove("hidden");
    typeLetterText();
  }, 1700);
}

function typeLetterText() {
  const target = document.getElementById("typedLetter");
  target.textContent = "";
  let i = 0;
  typingTimer = setInterval(() => {
    target.textContent += CONFIG.loveLetter.charAt(i);
    i++;
    if (i >= CONFIG.loveLetter.length) {
      clearInterval(typingTimer);
      document.getElementById("skipTypingBtn").classList.add("hidden");
    }
  }, 26);
}

/* =========================================================
   FEATURE #4: SCRATCH CARD CANVAS
   ========================================================= */
function initScratchCard() {
  const canvas = document.getElementById("scratchCanvas");
  const ctx = canvas.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#f472b6");
  grad.addColorStop(1, "#a78bfa");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#fff";
  ctx.font = "bold 16px Quicksand, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("Scratch me ✨", canvas.width / 2, canvas.height / 2 + 6);

  let scratching = false;

  function scratch(x, y) {
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 20, 0, Math.PI * 2);
    ctx.fill();
  }

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return { x: clientX - rect.left, y: clientY - rect.top };
  }

  canvas.addEventListener("mousedown", (e) => { scratching = true; const p = getPos(e); scratch(p.x, p.y); });
  canvas.addEventListener("mousemove", (e) => { if (scratching) { const p = getPos(e); scratch(p.x, p.y); } });
  window.addEventListener("mouseup", () => { scratching = false; });

  canvas.addEventListener("touchstart", (e) => { scratching = true; const p = getPos(e); scratch(p.x, p.y); });
  canvas.addEventListener("touchmove", (e) => { e.preventDefault(); if (scratching) { const p = getPos(e); scratch(p.x, p.y); } }, { passive: false });
  window.addEventListener("touchend", () => { scratching = false; });
}

/* =========================================================
   FEATURE #2: CAKE CANDLES (TAP OR MICROPHONE BLOW)
   ========================================================= */
function initCakeCandles() {
  const candles = document.querySelectorAll(".candle");
  candles.forEach((candle) => {
    candle.addEventListener("click", () => extinguishCandle(candle));
  });
}

function extinguishCandle(candle) {
  if (candle.classList.contains("out")) return;
  candle.classList.add("out");
  checkAllCandlesOut();
}

function checkAllCandlesOut() {
  const remaining = document.querySelectorAll(".candle:not(.out)").length;
  if (remaining === 0) {
    document.getElementById("cakeInstruction").textContent = "YAY! Happy Birthday, My Love! 🎉💜";
    document.getElementById("finalSurprise").classList.remove("hidden");
    fireConfetti(140);
  }
}

function relightCandles() {
  document.querySelectorAll(".candle").forEach((c) => c.classList.remove("out"));
  document.getElementById("cakeInstruction").textContent = "Tap the candles (or use your mic!) to blow them out ✨";
}

function startMicBlowDetection() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert("Microphone not supported on this browser — just tap the candles! 🎂");
    return;
  }
  navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const mic = audioCtx.createMediaStreamSource(stream);
    const analyser = audioCtx.createAnalyser();
    analyser.fftSize = 256;
    mic.connect(analyser);
    const data = new Uint8Array(analyser.frequencyBinCount);

    document.getElementById("cakeInstruction").textContent = "Blow into your mic now! 🌬️";

    function detect() {
      analyser.getByteFrequencyData(data);
      const avg = data.reduce((a, b) => a + b, 0) / data.length;
      if (avg > 55) {
        document.querySelectorAll(".candle").forEach((c) => c.classList.add("out"));
        checkAllCandlesOut();
        stream.getTracks().forEach((t) => t.stop());
        return;
      }
      if (document.querySelectorAll(".candle:not(.out)").length > 0) {
        requestAnimationFrame(detect);
      }
    }
    detect();
  }).catch(() => {
    alert("Mic permission declined — you can simply tap the candles instead! 💕");
  });
}

/* =========================================================
   FEATURE #9: REDEEMABLE BIRTHDAY COUPONS
   ========================================================= */
function renderCoupons() {
  const grid = document.getElementById("couponsGrid");
  grid.innerHTML = "";
  const saved = JSON.parse(localStorage.getItem("claimedCoupons") || "[]");

  CONFIG.coupons.forEach((c, idx) => {
    const card = document.createElement("div");
    card.className = "coupon-card" + (saved.includes(idx) ? " claimed" : "");
    card.innerHTML = `
      <div class="coupon-emoji">${c.emoji}</div>
      <div class="coupon-title">${c.title}</div>
      <div class="coupon-desc">${c.desc}</div>
    `;
    card.addEventListener("click", () => {
      if (!card.classList.contains("claimed")) {
        card.classList.add("claimed");
        saved.push(idx);
        localStorage.setItem("claimedCoupons", JSON.stringify(saved));
        fireConfetti(45);
      }
    });
    grid.appendChild(card);
  });
}

/* =========================================================
   FLOATING HEARTS, SPARKLE TRAIL & CONFETTI
   ========================================================= */
function createFloatingDecorations() {
  const container = document.getElementById("bgDecorations");
  const symbols = ["💗", "💜", "✨", "🌸", "⭐", "🤍"];
  for (let i = 0; i < 18; i++) {
    const el = document.createElement("span");
    el.className = "floating-item";
    el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    el.style.left = Math.random() * 100 + "vw";
    el.style.fontSize = 14 + Math.random() * 18 + "px";
    el.style.animationDuration = 10 + Math.random() * 12 + "s";
    el.style.animationDelay = Math.random() * 10 + "s";
    container.appendChild(el);
  }
}

function initSparkleTrail() {
  let lastTime = 0;
  function spawn(x, y) {
    const now = Date.now();
    if (now - lastTime < 55) return;
    lastTime = now;

    const p = document.createElement("span");
    p.className = "sparkle-particle";
    p.textContent = Math.random() > 0.5 ? "✨" : "💗";
    p.style.left = x + "px";
    p.style.top = y + "px";
    p.style.setProperty("--dx", (Math.random() - 0.5) * 60 + "px");
    p.style.setProperty("--dy", (Math.random() - 0.5) * 60 + "px");
    document.body.appendChild(p);
    setTimeout(() => p.remove(), 850);
  }

  window.addEventListener("mousemove", (e) => spawn(e.clientX, e.clientY));
  window.addEventListener("touchstart", (e) => {
    const t = e.touches[0];
    if (t) spawn(t.clientX, t.clientY);
  });
}

function fireConfetti(count = 80) {
  const canvas = document.getElementById("confettiCanvas");
  const ctx = canvas.getContext("2d");
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ["#f472b6", "#a78bfa", "#fbcfe8", "#fef08a", "#c4b5fd"];
  const pieces = Array.from({ length: count }, () => ({
    x: canvas.width / 2,
    y: canvas.height / 2,
    vx: (Math.random() - 0.5) * 14,
    vy: Math.random() * -12 - 4,
    size: 6 + Math.random() * 6,
    color: colors[Math.floor(Math.random() * colors.length)],
    rot: Math.random() * 360
  }));

  let frame = 0;
  function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.32;
      p.rot += 6;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rot * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
      ctx.restore();
    });
    frame++;
    if (frame < 120) requestAnimationFrame(render);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  render();
}