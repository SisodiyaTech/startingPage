/* =========================================================
   PERSONAL BROWSER START PAGE — VANILLA JS CONTROLLER
   ========================================================= */

// 1. LOCAL BACKGROUND IMAGES IN assets/
const BACKGROUND_IMAGES = [
  "assets/image1.jpg",
  "assets/image2.jpg",
  "assets/image3.jpg",
  "assets/image4.jpg",
  "assets/image5.jpg",
  "assets/image6.jpg",
  "assets/image7.jpg",
  "assets/image8.jpg",
  "assets/image9.jpg",
  "assets/image10.jpg",
  "assets/image11.jpg",
  "assets/image12.jpg",
];

// 2. CURATED MOTIVATIONAL QUOTES
const QUOTES = [
  "“Small daily improvements over time lead to stunning results.” — Robin Sharma",
  "“Focus on being productive instead of busy.” — Tim Ferriss",
  "“Discipline is choosing between what you want now and what you want most.”",
  "“Knowing is not enough; we must apply. Willing is not enough; we must do.” — Leonardo da Vinci",
  "“The secret of getting ahead is getting started.” — Mark Twain",
  "“Simplicity is the ultimate sophistication.” — Leonardo da Vinci",
  "“Do not wait to strike till the iron is hot; make it hot by striking.” — W.B. Yeats",
  "“Consistency beats intensity when intensity is inconsistent.”",
  "“First, solve the problem. Then, write the code.” — John Johnson",
  "“Your future is created by what you do today, not tomorrow.”",
];

// 3. DEFAULT WEBSITE SHORTCUTS
const DEFAULT_SHORTCUTS = [
  { id: "def-google", name: "Google", url: "https://www.google.com" },
  { id: "def-youtube", name: "YouTube", url: "https://www.youtube.com" },
  { id: "def-github", name: "GitHub", url: "https://github.com" },
  { id: "def-chatgpt", name: "ChatGPT", url: "https://chatgpt.com" },
  { id: "def-gmail", name: "Gmail", url: "https://mail.google.com" },
  { id: "def-linkedin", name: "LinkedIn", url: "https://www.linkedin.com" },
];

// 4. LOCALSTORAGE KEYS
const STORAGE_KEYS = {
  LAST_BG: "startpage_last_bg",
  LAST_QUOTE: "startpage_last_quote",
  TASKS: "startpage_tasks_v1",
  SHORTCUTS: "startpage_shortcuts_v1",
  SETTINGS: "startpage_settings_v1",
};

// 5. DOM REFERENCES
const els = {
  bgLayer: document.getElementById("bgLayer"),
  greetingText: document.getElementById("greetingText"),
  topDateShort: document.getElementById("topDateShort"),
  clockTime: document.getElementById("clockTime"),
  clockPeriod: document.getElementById("clockPeriod"),
  fullDate: document.getElementById("fullDate"),

  searchForm: document.getElementById("searchForm"),
  searchInput: document.getElementById("searchInput"),

  bgSwitchBtn: document.getElementById("bgSwitchBtn"),
  speakTimeBtn: document.getElementById("speakTimeBtn"),
  themeToggleBtn: document.getElementById("themeToggleBtn"),
  focusModeBtn: document.getElementById("focusModeBtn"),

  taskForm: document.getElementById("taskForm"),
  taskInput: document.getElementById("taskInput"),
  taskList: document.getElementById("taskList"),
  pendingCount: document.getElementById("pendingCount"),
  clearCompletedBtn: document.getElementById("clearCompletedBtn"),
  emptyTasksState: document.getElementById("emptyTasksState"),
  taskFeedback: document.getElementById("taskFeedback"),

  linksGrid: document.getElementById("linksGrid"),
  toggleAddLinkBtn: document.getElementById("toggleAddLinkBtn"),
  addLinkForm: document.getElementById("addLinkForm"),
  cancelAddLinkBtn: document.getElementById("cancelAddLinkBtn"),
  linkNameInput: document.getElementById("linkNameInput"),
  linkUrlInput: document.getElementById("linkUrlInput"),
  linkFeedback: document.getElementById("linkFeedback"),

  quoteText: document.getElementById("quoteText"),

  settingsBtn: document.getElementById("settingsBtn"),
  settingsModal: document.getElementById("settingsModal"),
  closeSettingsBtn: document.getElementById("closeSettingsBtn"),
  settingsForm: document.getElementById("settingsForm"),
  usernameInput: document.getElementById("usernameInput"),
  clockFormatSelect: document.getElementById("clockFormatSelect"),
  bgBlurToggle: document.getElementById("bgBlurToggle"),
  hourlyVoiceToggle: document.getElementById("hourlyVoiceToggle"),
};

// -------------------- UTILITIES --------------------
function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function writeStorage(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.warn("LocalStorage write failed:", err);
  }
}

function refreshIcons() {
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
}

// -------------------- SETTINGS --------------------
let settings = readStorage(STORAGE_KEYS.SETTINGS, {
  username: "",
  clockFormat: "24",
  theme: "dark",
  blurBg: false,
  hourlyVoice: true,
});

function applySettings() {
  // Glass Theme
  document.body.classList.toggle("light-glass", settings.theme === "light");
  document.body.classList.toggle("dark-glass", settings.theme !== "light");

  // Background Blur
  els.bgLayer.classList.toggle("blurred", Boolean(settings.blurBg));

  // Sync modal inputs
  els.usernameInput.value = settings.username || "";
  els.clockFormatSelect.value = settings.clockFormat || "24";
  els.bgBlurToggle.checked = Boolean(settings.blurBg);
  els.hourlyVoiceToggle.checked = settings.hourlyVoice !== false;

  updateDateTime();
}

// -------------------- BACKGROUND SYSTEM --------------------
function pickNonRepeatingRandom(list, storageKey) {
  if (!list.length) return null;
  if (list.length === 1) return list[0];

  const last = localStorage.getItem(storageKey);
  const candidates = list.filter((item) => item !== last);
  const chosen = candidates[Math.floor(Math.random() * candidates.length)];
  localStorage.setItem(storageKey, chosen);
  return chosen;
}

function setRandomBackground() {
  const chosenPath = pickNonRepeatingRandom(BACKGROUND_IMAGES, STORAGE_KEYS.LAST_BG);
  if (!chosenPath) return;

  const img = new Image();
  img.onload = () => {
    els.bgLayer.style.backgroundImage = `url("${chosenPath}")`;
  };
  img.onerror = () => {
    // Fallback to another image if a listed asset is missing
    const fallback = BACKGROUND_IMAGES.find((p) => p !== chosenPath);
    if (fallback) {
      els.bgLayer.style.backgroundImage = `url("${fallback}")`;
    }
  };
  img.src = chosenPath;
}

els.bgSwitchBtn.addEventListener("click", setRandomBackground);

els.themeToggleBtn.addEventListener("click", () => {
  settings.theme = settings.theme === "light" ? "dark" : "light";
  writeStorage(STORAGE_KEYS.SETTINGS, settings);
  applySettings();
});

// -------------------- FOCUS MODE --------------------
els.focusModeBtn.addEventListener("click", () => {
  const isFocus = document.body.classList.toggle("focus-mode");
  els.focusModeBtn.setAttribute("aria-pressed", String(isFocus));
});

// -------------------- HOURLY VOICE ANNOUNCER --------------------
let lastHourKey = (() => {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}-${d.getHours()}`;
})();

if ("speechSynthesis" in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    window.speechSynthesis.getVoices();
  };
}

function speakCurrentTimeAndDate(now = new Date()) {
  if (!("speechSynthesis" in window)) return;

  const hours24 = now.getHours();
  const mins = now.getMinutes();

  let timeSpeech = "";
  if (settings.clockFormat === "12") {
    const period = hours24 >= 12 ? "PM" : "AM";
    const h12 = hours24 % 12 || 12;
    timeSpeech = mins === 0 ? `${h12} o'clock ${period}` : `${h12} ${padZero(mins)} ${period}`;
  } else {
    timeSpeech = mins === 0 ? `${hours24} hundred hours` : `${hours24} ${padZero(mins)}`;
  }

  const dateSpeech = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  const message = `The time is ${timeSpeech}. Today is ${dateSpeech}.`;
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) {
    window.speechSynthesis.resume();
  }

  const utterance = new SpeechSynthesisUtterance(message);
  utterance.lang = "en-US";
  utterance.rate = 0.95;

  const voices = window.speechSynthesis.getVoices();
  const preferred = voices.find(
    (v) =>
      v.lang.startsWith("en") &&
      (v.name.includes("Natural") || v.name.includes("Google") || v.name.includes("Ravi") || v.name.includes("Heera"))
  );
  if (preferred) utterance.voice = preferred;

  window.speechSynthesis.speak(utterance);
}

function checkHourlyAnnouncement(now) {
  const currentHourKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}`;
  if (currentHourKey !== lastHourKey) {
    lastHourKey = currentHourKey;
    if (settings.hourlyVoice !== false) {
      speakCurrentTimeAndDate(now);
    }
  }
}

els.speakTimeBtn.addEventListener("click", () => {
  speakCurrentTimeAndDate(new Date());
});

// -------------------- CLOCK, DATE & GREETING --------------------
function getGreetingPrefix(hour) {
  if (hour >= 5 && hour < 12) return "Good Morning";
  if (hour >= 12 && hour < 17) return "Good Afternoon";
  if (hour >= 17 && hour < 22) return "Good Evening";
  return "Good Night";
}

function padZero(num) {
  return String(num).padStart(2, "0");
}

function updateDateTime() {
  const now = new Date();
  const hours24 = now.getHours();
  const minutes = padZero(now.getMinutes());
  const seconds = padZero(now.getSeconds());

  if (settings.clockFormat === "12") {
    const period = hours24 >= 12 ? "PM" : "AM";
    const hours12 = hours24 % 12 || 12;
    els.clockTime.textContent = `${padZero(hours12)}:${minutes}:${seconds}`;
    els.clockPeriod.textContent = period;
    els.clockPeriod.classList.remove("hidden");
  } else {
    els.clockTime.textContent = `${padZero(hours24)}:${minutes}:${seconds}`;
    els.clockPeriod.classList.add("hidden");
  }

  // Full date: Sunday, December 06, 2026
  const formattedFullDate = now.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "2-digit",
    year: "numeric",
  });
  els.fullDate.textContent = formattedFullDate;

  // Short top date
  els.topDateShort.textContent = now.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
  });

  // Greeting
  const prefix = getGreetingPrefix(hours24);
  const name = settings.username.trim();
  els.greetingText.textContent = name ? `${prefix}, ${name}` : prefix;

  // Hourly voice announcement check
  checkHourlyAnnouncement(now);
}

// -------------------- GOOGLE SEARCH BAR --------------------
els.searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const query = els.searchInput.value.trim();
  if (!query) return;

  // If user enters a valid-looking domain without spaces, open directly
  const looksLikeUrl =
    /^https?:\/\//i.test(query) ||
    (!query.includes(" ") && /\.[a-z]{2,}$/i.test(query));

  if (looksLikeUrl) {
    const targetUrl = /^https?:\/\//i.test(query) ? query : `https://${query}`;
    window.open(targetUrl, "_blank", "noopener,noreferrer");
  } else {
    const googleUrl = `https://www.google.com/search?q=${encodeURIComponent(query)}`;
    window.open(googleUrl, "_blank", "noopener,noreferrer");
  }

  els.searchInput.value = "";
});

// -------------------- TO-DO LIST (LOCALSTORAGE) --------------------
let tasks = readStorage(STORAGE_KEYS.TASKS, []);

function showTaskFeedback(message) {
  els.taskFeedback.textContent = message;
  els.taskFeedback.classList.remove("hidden");
  setTimeout(() => {
    els.taskFeedback.classList.add("hidden");
  }, 2400);
}

function renderTasks() {
  els.taskList.innerHTML = "";

  const pending = tasks.filter((t) => !t.completed).length;
  const completed = tasks.length - pending;

  els.pendingCount.textContent = `${pending} pending`;
  els.clearCompletedBtn.classList.toggle("hidden", completed === 0);
  els.emptyTasksState.classList.toggle("hidden", tasks.length > 0);

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item${task.completed ? " completed" : ""}`;

    const label = document.createElement("label");
    label.className = "task-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";
    checkbox.checked = task.completed;
    checkbox.addEventListener("change", () => toggleTask(task.id));

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    label.append(checkbox, span);

    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "task-delete-btn";
    delBtn.setAttribute("aria-label", `Delete task: ${task.text}`);
    delBtn.innerHTML = `<i data-lucide="trash-2"></i>`;
    delBtn.addEventListener("click", () => deleteTask(task.id));

    li.append(label, delBtn);
    els.taskList.appendChild(li);
  });

  refreshIcons();
}

function addTask(text) {
  const clean = text.trim();
  if (!clean) return;

  const isDuplicate = tasks.some(
    (t) => t.text.toLowerCase() === clean.toLowerCase()
  );
  if (isDuplicate) {
    showTaskFeedback("This task is already in your list.");
    return;
  }

  tasks.unshift({
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: clean,
    completed: false,
  });
  writeStorage(STORAGE_KEYS.TASKS, tasks);
  renderTasks();
}

function toggleTask(id) {
  tasks = tasks.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  writeStorage(STORAGE_KEYS.TASKS, tasks);
  renderTasks();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  writeStorage(STORAGE_KEYS.TASKS, tasks);
  renderTasks();
}

els.taskForm.addEventListener("submit", (e) => {
  e.preventDefault();
  addTask(els.taskInput.value);
  els.taskInput.value = "";
});

els.clearCompletedBtn.addEventListener("click", () => {
  tasks = tasks.filter((t) => !t.completed);
  writeStorage(STORAGE_KEYS.TASKS, tasks);
  renderTasks();
});

// -------------------- QUICK LINKS / SHORTCUTS --------------------
let shortcuts = readStorage(STORAGE_KEYS.SHORTCUTS, DEFAULT_SHORTCUTS);

function normalizeAndValidateUrl(rawUrl) {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed)
    ? trimmed
    : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (!parsed.hostname.includes(".")) return null;
    return parsed.href;
  } catch {
    return null;
  }
}

function getFaviconUrl(url) {
  try {
    const domain = new URL(url).hostname;
    return `https://www.google.com/s2/favicons?domain=${encodeURIComponent(domain)}&sz=64`;
  } catch {
    return "";
  }
}

function renderShortcuts() {
  els.linksGrid.innerHTML = "";

  shortcuts.forEach((item) => {
    const tile = document.createElement("a");
    tile.className = "link-tile";
    tile.href = item.url;
    tile.target = "_blank";
    tile.rel = "noopener noreferrer";
    tile.title = `${item.name} (${item.url})`;

    const img = document.createElement("img");
    img.className = "link-favicon";
    img.src = getFaviconUrl(item.url);
    img.alt = "";
    img.onerror = () => {
      img.remove();
      const fallback = document.createElement("div");
      fallback.className = "link-fallback-icon";
      fallback.textContent = item.name.charAt(0).toUpperCase();
      tile.prepend(fallback);
    };

    const nameSpan = document.createElement("span");
    nameSpan.className = "link-name";
    nameSpan.textContent = item.name;

    const removeBtn = document.createElement("button");
    removeBtn.type = "button";
    removeBtn.className = "link-remove-btn";
    removeBtn.textContent = "×";
    removeBtn.setAttribute("aria-label", `Remove ${item.name} shortcut`);
    removeBtn.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      shortcuts = shortcuts.filter((s) => s.id !== item.id);
      writeStorage(STORAGE_KEYS.SHORTCUTS, shortcuts);
      renderShortcuts();
    });

    tile.append(img, nameSpan, removeBtn);
    els.linksGrid.appendChild(tile);
  });
}

function toggleAddLinkForm(show) {
  els.addLinkForm.classList.toggle("hidden", !show);
  els.toggleAddLinkBtn.setAttribute("aria-expanded", String(show));
  els.linkFeedback.classList.add("hidden");
  if (show) {
    els.linkNameInput.focus();
  } else {
    els.addLinkForm.reset();
  }
}

els.toggleAddLinkBtn.addEventListener("click", () => {
  const isHidden = els.addLinkForm.classList.contains("hidden");
  toggleAddLinkForm(isHidden);
});

els.cancelAddLinkBtn.addEventListener("click", () => toggleAddLinkForm(false));

els.addLinkForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = els.linkNameInput.value.trim();
  const validUrl = normalizeAndValidateUrl(els.linkUrlInput.value);

  if (!name) {
    els.linkFeedback.textContent = "Please enter a shortcut name.";
    els.linkFeedback.classList.remove("hidden");
    return;
  }

  if (!validUrl) {
    els.linkFeedback.textContent = "Please enter a valid URL (e.g., notion.so).";
    els.linkFeedback.classList.remove("hidden");
    return;
  }

  shortcuts.push({
    id: `cust-${Date.now()}`,
    name,
    url: validUrl,
  });
  writeStorage(STORAGE_KEYS.SHORTCUTS, shortcuts);
  renderShortcuts();
  toggleAddLinkForm(false);
});

// -------------------- MOTIVATIONAL QUOTE --------------------
function renderRandomQuote() {
  const quote = pickNonRepeatingRandom(QUOTES, STORAGE_KEYS.LAST_QUOTE);
  if (quote) {
    els.quoteText.textContent = quote;
  }
}

// -------------------- SETTINGS MODAL --------------------
function openSettings() {
  els.settingsModal.classList.remove("hidden");
  els.usernameInput.focus();
}

function closeSettings() {
  els.settingsModal.classList.add("hidden");
}

els.settingsBtn.addEventListener("click", openSettings);
els.closeSettingsBtn.addEventListener("click", closeSettings);

els.settingsModal.addEventListener("click", (e) => {
  if (e.target === els.settingsModal) closeSettings();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !els.settingsModal.classList.contains("hidden")) {
    closeSettings();
  }
});

els.settingsForm.addEventListener("submit", (e) => {
  e.preventDefault();
  settings.username = els.usernameInput.value.trim();
  settings.clockFormat = els.clockFormatSelect.value;
  settings.blurBg = els.bgBlurToggle.checked;
  settings.hourlyVoice = els.hourlyVoiceToggle.checked;
  writeStorage(STORAGE_KEYS.SETTINGS, settings);
  applySettings();
  closeSettings();
});

// -------------------- INITIALIZE APP --------------------
function init() {
  setRandomBackground();
  applySettings();
  renderTasks();
  renderShortcuts();
  renderRandomQuote();
  refreshIcons();

  // Update live clock every second
  setInterval(updateDateTime, 1000);
}

init();
