# Personal Browser Start Page Dashboard (`startingPage`)

A lightweight, fast, glassmorphism personal browser start page built with **HTML5, CSS3, and Vanilla JavaScript (ES6+)** — designed to be set as your Chrome startup page.

---

## ✨ Features

- **Live Digital Clock & Highlighted Date**:
  - Real-time 1-second clock (`Space Grotesk` with `tabular-nums`) supporting both **24-hour** and **12-hour (AM/PM)** formats.
  - Highlighted full date pill (`Sunday, December 06, 2026`) and dynamic time-of-day greeting personalized with your name.
- **Automatic Hourly Voice Announcement**:
  - Uses the browser's `window.speechSynthesis` API to automatically announce the current time and date whenever the hour changes while the page is open, plus a manual **Speak** button in the top bar.
- **Dynamic Local Background System**:
  - Randomly selects a wallpaper from `assets/image1.jpg`–`assets/image12.jpg` on every reload without repeating the previous image consecutively.
  - Includes a **Wallpaper** switch button and optional subtle background blur in Settings.
- **Dark & Light Glassmorphism Modes**:
  - Toggle between **Dark Glass** and **Light Glass** card styles via the **Glass** button without darkening or altering your wallpaper.
- **Focus Mode**:
  - Temporarily hides widgets, search bar, and quote to leave only the clock, date, and wallpaper.
- **Google Search Bar**:
  - Press `Enter` to search Google or open a typed domain/URL directly in a new tab.
- **2-Column To-Do List (`localStorage`)**:
  - Add tasks with `Enter`, duplicate prevention, mark completed, delete, clear completed, pending counter, and automatic persistence across browser restarts.
- **Quick Links / Website Shortcuts (`localStorage`)**:
  - Preloaded with Google, YouTube, GitHub, ChatGPT, Gmail, and LinkedIn, plus add/remove custom shortcuts with URL validation.
- **Daily Motivational Quotes**:
  - Displays a non-repeating motivational quote on every page reload.

---

## 📁 Project Structure

```text
startingPage/
├── index.html      # Semantic dashboard layout & Settings modal
├── style.css       # Glassmorphism UI, Dark/Light glass themes, 2-col tasks & responsive rules
├── script.js       # Clock, hourly speech, background switcher, LocalStorage CRUD & search
├── README.md
└── assets/
    ├── image1.jpg
    ├── ...
    └── image12.jpg
```

---

## 🚀 How to Run & Set as Chrome Startup Page

### Option 1: Direct File URL
1. Open Chrome and visit:
   ```text
   file:///E:/WebProject/indexPage/index.html
   ```
2. Open **Chrome Settings** (`chrome://settings/onStartup`) → Select **"Open a specific page or set of pages"** → **Add a new page** → Paste the `file:///...` URL.

### Option 2: Local HTTP Server (Recommended)
```bash
npx serve .
```
Then add the `http://localhost:...` URL in Chrome's **On startup** settings.

---

## 💡 Browser Notes
- **Hourly Voice Autoplay**: If Chrome blocks automatic speech on a brand-new tab before any click, allow **Sound** for the page in Chrome Site Settings (`chrome://settings/content/sound`) so hourly announcements play automatically with zero clicks.
- **`localStorage` on `file://`**: Data persists across Chrome restarts as long as the exact same file path or localhost origin is used.
