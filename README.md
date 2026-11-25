# Peddireddy Sai Kumar Reddy — Premium Personal Portfolio

A modern, high-performance, responsive developer portfolio featuring an interactive **Pixel Flow Field** canvas background, dynamic multi-theme engine, interactive Design Studio, developer code terminal, and structured roadmap.

![Portfolio Preview](./public/favicon.svg)

---

## 🚀 Key Features & Design Enhancements

- **Dynamic Background Atmosphere System:**
  - **Pixel Flow:** Interactive canvas particle flow field with harmonic wave vectors, pointer repulsion, and monogram text (`"SKR"`, `"SAI"`, `"CODE"`, `"CS"`).
  - **Aurora Mesh:** Multi-layer soft radiant gradient mesh with breathing light blobs.
  - **Cyber Grid:** Futuristic perspective matrix grid with SVG mask.
  - **Dynamic Cursor Spotlight:** Interactive glowing ambient light tracking cursor movement.
- **Floating Design & Background Studio (`ThemeStudio.tsx`):**
  - Live color theme switching (Cyber Violet, Neon Matrix, Sunset Rose, Deep Ocean).
  - Background atmosphere switching (Pixel Flow, Aurora Mesh, Cyber Grid).
  - Live pixel particle shape switching (Square, Circle, Triangle, Cross).
  - Particle speed control slider.
- **Interactive Developer Code Blueprint (`TerminalPreview.tsx`):**
  - Realistic macOS/Linux terminal window with tabs for `developer.py`, `profile.json`, `system.cpp`, and `setup.sh`.
  - One-click copy snippet button.
- **Capabilities & Engineering Focus (`Services.tsx`):**
  - Front-End Engineering, Back-End & Scripting, Systems & Algorithms (C++), Creative Editing & Media.
- **Academic & Career Journey Roadmap (`Timeline.tsx`):**
  - Chronological path highlighting education at **Aurora Deemed to be University**, programming foundations, web systems, and internship readiness.
- **Categorized Skills Cards (`Skills.tsx`):**
  - Languages, Web Technologies, Development, Creative Skills, Tools.
- **Filterable Software Projects (`Projects.tsx`):**
  - Categorized filters ("All", "Web Applications", "Python & C++"), GitHub links, and live preview badges.
- **Direct Contact Cards (`Contact.tsx`):**
  - One-click clipboard copy for Email and Phone; direct safe links to LinkedIn and GitHub.

---

## 🛠️ Quick Start & Running Locally

Ensure you have [Node.js](https://nodejs.org/) installed (version 18 or newer).

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open **`http://localhost:5173`** in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🎨 How to Customize

1. **Replace Photo:** Place your portrait in `public/profile.jpg` and update `src/components/About.tsx`.
2. **Update Projects:** Open `src/components/Projects.tsx` and update the `PROJECTS_DATA` array.
3. **Change Default Theme:** In `src/context/ThemeContext.tsx`, change `useState<ThemeName>("violet")` to `"emerald"`, `"crimson"`, or `"ocean"`.

---

## 📄 License
Created for **Peddireddy Sai Kumar Reddy**. All rights reserved.
