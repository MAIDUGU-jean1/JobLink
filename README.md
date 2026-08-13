# 🚀 JobLink — Main Public Website

> **Sample Frontend Project for Interns**  
> *Find opportunities. Connect with talent. Build your future.*

JobLink is a clean, modern, and human-designed web platform built to connect job seekers, graduates, and skilled professionals with employers and real career opportunities in Cameroon and West/Central Africa.

This repository serves as a **learning blueprint for web development interns**. It demonstrates standard web development best practices using pure HTML5, CSS3, and Vanilla JavaScript—without the overhead of third-party frameworks, build tools, or complex database setup.

---

## 📁 File Structure

```text
JobLink/
│
├── index.html          # Main HTML5 homepage markup (9 semantic sections)
│
├── css/
│   └── style.css       # Complete design system, custom properties & responsive CSS
│
├── js/
│   └── script.js       # Vanilla JavaScript logic (search, filtering, modals, nav)
│
├── images/             # Organized image directories & fallback assets
│   ├── hero/           # Hero visual photography assets
│   ├── jobs/           # Company brand badges & job thumbnails
│   ├── talent/         # Professional profile portraits & avatars
│   ├── companies/      # Additional employer logos
│   └── icons/          # SVG category and system icons
│
├── IMAGE_PROMPTS.md    # Detailed Gemini prompts for AI image generation
└── README.md           # Documentation for developers and interns
```

---

## 🛠 Technology Stack & Core Concepts

1. **HTML5**:
   - Semantic landmarks (`<header>`, `<main>`, `<section>`, `<article>`, `<footer>`).
   - Accessible ARIA attributes for mobile menu controls and modal popups.

2. **CSS3**:
   - **CSS Custom Properties (Variables)** for centralized color management (`--primary: #2563EB`, `--bg: #F8FAFC`, `--dark-text: #0F172A`, etc.).
   - **CSS Grid** for responsive card layouts (`categories-grid`, `jobs-grid`, `talent-grid`, `steps-grid`).
   - **Flexbox** for alignment, search bars, and navigation headers.
   - **Backdrop Filters & Glassmorphism**: Used subtly on the sticky navigation header for high UI polish.
   - **CSS Keyframe Transitions & IntersectionObserver**: Scroll reveal animations without external libraries.

3. **Vanilla JavaScript (ES6+)**:
   - **DOM Event Delegation & Selectors**: Listening for input, category pills, and button clicks.
   - **Dynamic Data Filtering**: Live filtering of static job opportunities based on keyword, location, or technical category.
   - **Modal Controller**: Quick view popups displaying job specifications and professional talent profiles.
   - **Mobile Menu Controller**: Smooth toggle animation for responsive devices.

---

## 🎨 Visual Design System

* **Primary Blue**: `#2563EB` (Used for CTAs, active links, and brand focal points)
* **Dark Navy Text**: `#0F172A` (Crisp contrast for headings and primary copy)
* **Background Surface**: `#F8FAFC` (Soft off-white background preventing screen fatigue)
* **Success Indicator**: `#16A34A` (Status badges for available talent)
* **Typography**: **Inter** (Clean modern sans-serif loaded via Google Fonts)

---

## 🖼 Image Assets & AI Generation Workflow

All required photographic assets are designed to reflect **authentic young African tech professionals in realistic modern workplaces**.

Refer to **[`IMAGE_PROMPTS.md`](file:///home/jean-perrin/Desktop/JobSeek_Project/IMAGE_PROMPTS.md)** for:
- Exact image dimension aspect ratios (`4:3`, `1:1`, `16:9`).
- Copy-paste prompts tailored for **Google Gemini** or **Imagen 3**.
- Placement locations across the site.

> *Note: If image files are not present in the `images/` subfolders, the website gracefully displays sleek SVG lettermark badges and CSS background fallbacks.*

---

## 💻 How to Run & Test Locally

No installation or node modules required!

1. Clone or download this project folder.
2. Open `index.html` directly in your browser (e.g. double-click `index.html` or drag it into Chrome/Firefox/Safari).
3. Alternatively, launch a lightweight HTTP server:
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   ```
   Then navigate to `http://localhost:8000`.

---

## 💡 Learning Exercises for Interns

Here are suggested mini-tasks for interns to practice their skills on this codebase:

1. **Add a New Job Opportunity**: Add a new job object to `jobsData` in `js/script.js` (e.g., *Backend Developer in Yaoundé*).
2. **Implement Local Storage**: Save favorited job IDs to `localStorage` when clicking a heart icon on job cards.
3. **Dark Mode Toggle**: Use CSS custom properties to implement a light/dark theme switcher in the navigation bar.
4. **Salary Currency Converter**: Add a toggle button to convert FCFA salaries into USD or EUR.
