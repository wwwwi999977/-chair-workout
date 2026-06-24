/* ============================================================
   30-DAY CHAIR WORKOUT PLAN
   Sources: Joanna Soh, HASfit, Improved Health,
            Senior Shape Fitness, Yes2Next
   ============================================================ */

const PLAN = [
  // ── WEEK 1 ──────────────────────────────────────────────────
  {
    week: 1, day: 1,
    name: "روتين صباحي لآلام المفاصل على الكرسي",
    duration: "20 دقيقة",
    channel: "HASfit",
    videoId: "4AavZW5eYnY",
    type: "workout"
  },
  {
    week: 1, day: 2,
    name: "تمارين الكرسي للمبتدئين وخشونة الركب",
    duration: "11 دقيقة",
    channel: "Improved Health",
    videoId: "1-JjYrQnZ_o",
    type: "workout"
  },
  {
    week: 1, day: 3,
    name: "تمارين جميع مفاصل الجسم جالس",
    duration: "8 دقيقة",
    channel: "Senior Shape Fitness",
    videoId: "0Z7bRhLdXIo",
    type: "workout"
  },
  {
    week: 1, day: 4,
    name: "يوم الراحة – إطالة خفيفة",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },
  {
    week: 1, day: 5,
    name: "تمارين تصحيحية للركبة",
    duration: "20 دقيقة",
    channel: "Joanna Soh",
    videoId: "eJMdrJP6Uo8",
    type: "workout"
  },
  {
    week: 1, day: 6,
    name: "تمارين الجزء العلوي من الجسم على الكرسي",
    duration: "10 دقيقة",
    channel: "Yes2Next",
    videoId: "xjhO9JpJJd4",
    type: "workout"
  },
  {
    week: 1, day: 7,
    name: "يوم الراحة الأسبوعي",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },

  // ── WEEK 2 ──────────────────────────────────────────────────
  {
    week: 2, day: 8,
    name: "تمارين اليوغاتمارين عامة",
    duration: "15 دقيقة",
    channel: "Improved Health",
    videoId: "vI4MJd6u_2E0Ttg9",
    type: "workout"
  },
  {
    week: 2, day: 9,
    name: "تمارين الظهر ",
    duration: "16 دقيقة",
    channel: "HASfit",
    videoId: "oO8BOv6hBu8",
    type: "workout"
  },
  {
    week: 2, day: 10,
    name: "تمارين كارديو الكرسي",
    duration: "10 دقيقة",
    channel: "Senior Shape Fitness",
    videoId: "RDQzLmRN8I",
    type: "workout"
  },
  {
    week: 2, day: 11,
    name: "يوم الراحة – تنفس وتأمل",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },
  {
    week: 2, day: 12,
    name: "تمارين القوة للجزء العلوي من الجسم",
    duration: "15 دقيقة",
    channel: "Joanna Soh",
    videoId: "nTXVPFQcsfU",
    type: "workout"
  },
  {
    week: 2, day: 13,
    name: "ت تمارين شد الجزء السفلي ",
    duration: "15 دقيقة",
    channel: "Yes2Next",
    videoId: "TNOzba0iIEg",
    type: "workout"
  },
  {
    week: 2, day: 14,
    name: "يوم الراحة الأسبوعي",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },

  // ── WEEK 3 ──────────────────────────────────────────────────
  {
    week: 3, day: 15,
    name: "شد ترهلات | تصحيح وضعية الجسم",
    duration: "20 دقيقة",
    channel: "HASfit",
    videoId: "Nn3qiY4qdaw",
    type: "workout"
  },
  {
    week: 3, day: 16,
    name: " مقاومة وكارديو",
    duration: "25 دقيقة",
    channel: "Improved Health",
    videoId: "n3XiPRRTcdA",
    type: "workout"
  },
  {
    week: 3, day: 17,
    name: "تمارين الجزء العلوي",
    duration: "7 دقيقة",
    channel: "Senior Shape Fitness",
    videoId: "c0fQ1N-elHo",
    type: "workout"
  },
  {
    week: 3, day: 18,
    name: "يوم الراحة – مشي خفيف",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },
  {
    week: 3, day: 19,
    name: "كارديو",
    duration: "30 دقيقة",
    channel: "Joanna Soh",
    videoId: "lP3M2xG2zSk",
    type: "workout"
  },
  {
    week: 3, day: 20,
    name: "شد الجزء السفلي",
    duration: "15 دقيقة",
    channel: "Yes2Next",
    videoId: "TNOzba0iIEg",
    type: "workout"
  },
  {
    week: 3, day: 21,
    name: "يوم الراحة الأسبوعي",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },

  // ── WEEK 4 ──────────────────────────────────────────────────
  {
    week: 4, day: 22,
    name: "تمارين متقدم",
    duration: "11 دقيقة",
    channel: "HASfit",
    videoId: " BFJB6Nd17GA",
    type: "workout"
  },
  {
    week: 4, day: 23,
    name: "أفضل 5 تمارين لعلاج خشونة الركبة",
    duration: "12 دقيقة",
    channel: "Improved Health",
    videoId: "GgWpgM0jHaI",
    type: "workout"
  },
  {
    week: 4, day: 24,
    name: "روتين صباحي لآلام المفاصل على الكرسي",
    duration: "18 دقيقة",
    channel: "Senior Shape Fitness",
    videoId: "4AavZW5eYnY",
    type: "workout"
  },
  {
    week: 4, day: 25,
    name: "يوم الراحة – إطالة لطيفة",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },
  {
    week: 4, day: 26,
    name: "تمارين الجزء العلوي من الجسم على الكرسي 💪",
    duration: "9 دقيقة",
    channel: "Joanna Soh",
    videoId: "xjhO9JpJJd4",
    type: "workout"
  },
  {
    week: 4, day: 27,
    name: "تمارين الظهر على الكرسي",
    duration: "15 دقيقة",
    channel: "Yes2Next",
    videoId: "oO8BOv6hBu8",
    type: "workout"
  },
  {
    week: 4, day: 28,
    name: "يوم الراحة الأسبوعي",
    duration: "—",
    channel: "",
    videoId: "",
    type: "rest"
  },
  {
    week: 4, day: 29,
    name: "مقاومة وكارديو",
    duration: "25 دقيقة",
    channel: "HASfit",
    videoId: "n3XiPRRTcdA",
    type: "workout"
  },
  {
    week: 4, day: 30,
    name: "🎉 اليوم الأخير – احتفل بإنجازك!",
    duration: "20 دقيقة",
    channel: "Senior Shape Fitness",
    videoId: "nFSqub-TGgo",
    type: "workout"
  }
];

const CHANNEL_ICONS = {
  "HASfit":               "💪",
  "Joanna Soh":           "🌟",
  "Improved Health":      "🌿",
  "Senior Shape Fitness": "🏅",
  "Yes2Next":             "✅"
};

const MOTIVATIONAL = [
  "ابدأ رحلتك اليوم – كل خطوة تُحدث فارقاً! 🌱",
  "أنت على الطريق الصحيح، استمر! 💪",
  "رائع! ثلث الطريق قد قطعته. 🎯",
  "منتصف الرحلة، لا تتوقف الآن! 🔥",
  "أكثر من النصف! الإنجاز على بُعد خطوات. ⭐",
  "في النهاية، كل تمرين كان يستحق. 🏆",
  "أنت أقوى مما تتخيل! 💚",
  "رقم مذهل – واصل هذا الإيقاع! 🎉",
  "قريب جداً من الهدف، لا تتوقف! 🎊",
  "لقد أكملت البرنامج! أنت بطل حقيقي. 🏆🎉"
];

// ────────────────────────────────────────────────────────────
// LOCAL STORAGE
// ────────────────────────────────────────────────────────────
const LS_KEY = "chair_workout_30_v1";

function loadProgress() {
  try {
    const raw = localStorage.getItem(LS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch { return {}; }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn("LocalStorage unavailable:", e);
  }
}

// ────────────────────────────────────────────────────────────
// STATE
// ────────────────────────────────────────────────────────────
let progress = loadProgress();
let activeWeek = "1";

// ────────────────────────────────────────────────────────────
// RENDER
// ────────────────────────────────────────────────────────────
function renderSchedule() {
  const container = document.getElementById("schedule");
  container.innerHTML = "";

  const weeks = [1, 2, 3, 4];
  weeks.forEach(w => {
    const days = PLAN.filter(d => d.week === w);
    const block = document.createElement("div");
    block.className = "week-block";
    block.dataset.week = w;

    block.innerHTML = `
      <div class="week-heading">
        <div class="week-heading-line"></div>
        <span class="week-heading-text">الأسبوع ${w}</span>
        <div class="week-heading-line"></div>
      </div>
    `;

    days.forEach(item => {
      block.appendChild(buildDayCard(item));
    });

    container.appendChild(block);
  });

  applyWeekFilter();
  updateDashboard();
}

function buildDayCard(item) {
  const isDone = !!progress[item.day];
  const isRest = item.type === "rest";

  const card = document.createElement("div");
  card.className = `day-card${isDone ? " done" : ""}${isRest ? " rest" : ""}`;
  card.dataset.day = item.day;

  const icon = isRest ? "😴" : (CHANNEL_ICONS[item.channel] || "▶️");

  let actionsHTML = "";
  if (!isRest) {
    actionsHTML = `
      <div class="card-actions">
        <button class="btn-watch" data-video="${item.videoId}" data-name="${item.name}">
          ▶ شاهد
        </button>
        <button class="btn-done" data-day="${item.day}">
          <span class="done-check">✓ </span><span class="done-txt">تم</span>
        </button>
      </div>
    `;
  } else {
    actionsHTML = `<div class="card-actions"></div>`;
  }

  const channelTag = item.channel
    ? `<span class="meta-chip">${icon} ${item.channel}</span>`
    : "";

  const durationTag = !isRest
    ? `<span class="meta-chip">⏱️ ${item.duration}</span>`
    : "";

  card.innerHTML = `
    <div class="day-num">
      <span class="day-num-label">يوم</span>
      ${item.day}
    </div>
    <div class="card-body">
      <div class="workout-name">${item.name}</div>
      <div class="workout-meta">
        ${durationTag}
        ${channelTag}
      </div>
    </div>
    ${actionsHTML}
  `;

  // Events
  const btnDone = card.querySelector(".btn-done");
  if (btnDone) {
    btnDone.addEventListener("click", () => toggleDone(item.day));
  }

  const btnWatch = card.querySelector(".btn-watch");
  if (btnWatch) {
    btnWatch.addEventListener("click", () =>
      openModal(btnWatch.dataset.video, btnWatch.dataset.name)
    );
  }

  return card;
}

// ────────────────────────────────────────────────────────────
// TOGGLE DONE
// ────────────────────────────────────────────────────────────
function toggleDone(day) {
  if (progress[day]) {
    delete progress[day];
  } else {
    progress[day] = true;
  }
  saveProgress(progress);

  // Re-render just this card
  const oldCard = document.querySelector(`.day-card[data-day="${day}"]`);
  const item = PLAN.find(p => p.day === parseInt(day));
  if (oldCard && item) {
    const newCard = buildDayCard(item);
    oldCard.replaceWith(newCard);
  }

  updateDashboard();
}

// ────────────────────────────────────────────────────────────
// DASHBOARD
// ────────────────────────────────────────────────────────────
function updateDashboard() {
  const workoutDays = PLAN.filter(d => d.type === "workout").length; // 22 workout days
  const doneDays    = Object.keys(progress).length;
  const pct         = Math.round((doneDays / workoutDays) * 100);
  const leftDays    = Math.max(0, workoutDays - doneDays);

  document.getElementById("stat-done").textContent  = doneDays;
  document.getElementById("stat-pct").textContent   = pct + "%";
  document.getElementById("stat-left").textContent  = leftDays;
  document.getElementById("bar-fill").style.width   = pct + "%";

  // Motivational message
  let msgIdx = 0;
  if (pct === 0)        msgIdx = 0;
  else if (pct < 15)    msgIdx = 1;
  else if (pct < 30)    msgIdx = 2;
  else if (pct < 50)    msgIdx = 3;
  else if (pct < 65)    msgIdx = 4;
  else if (pct < 80)    msgIdx = 5;
  else if (pct < 90)    msgIdx = 6;
  else if (pct < 95)    msgIdx = 7;
  else if (pct < 100)   msgIdx = 8;
  else                  msgIdx = 9;

  document.getElementById("motivational-msg").textContent = MOTIVATIONAL[msgIdx];
}

// ────────────────────────────────────────────────────────────
// WEEK FILTER
// ────────────────────────────────────────────────────────────
function applyWeekFilter() {
  document.querySelectorAll(".week-block").forEach(block => {
    if (activeWeek === "all") {
      block.classList.remove("hidden");
    } else {
      block.classList.toggle("hidden", block.dataset.week !== activeWeek);
    }
  });
}

document.querySelectorAll(".week-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".week-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeWeek = btn.dataset.week;
    applyWeekFilter();
  });
});

// ────────────────────────────────────────────────────────────
// VIDEO MODAL
// ────────────────────────────────────────────────────────────
const overlay  = document.getElementById("modal-overlay");
const iframe   = document.getElementById("modal-iframe");
const modalTitleEl = document.getElementById("modal-title");
const closeBtn = document.getElementById("modal-close");

function openModal(videoId, name) {
  iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  modalTitleEl.textContent = name;
  overlay.classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  iframe.src = "";
  overlay.classList.remove("open");
  document.body.style.overflow = "";
}

closeBtn.addEventListener("click", closeModal);
overlay.addEventListener("click", e => {
  if (e.target === overlay) closeModal();
});
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// ────────────────────────────────────────────────────────────
// RESET
// ────────────────────────────────────────────────────────────
document.getElementById("reset-btn").addEventListener("click", () => {
  if (confirm("هل تريد إعادة تعيين تقدمك؟ سيتم حذف جميع الأيام المكتملة.")) {
    progress = {};
    saveProgress(progress);
    renderSchedule();
  }
});

// ────────────────────────────────────────────────────────────
// INIT
// ────────────────────────────────────────────────────────────
renderSchedule();