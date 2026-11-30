# Ebi Theodore G — 3D Interactive Portfolio

A premium, modern, 3D interactive single-page portfolio website designed and developed for **Ebi Theodore G**, a second-year Computer Science and Engineering student at Easwari Engineering College (SRM Group).

## 🚀 Live Tech Stack

- **Core Framework**: React 19 + Vite 6
- **3D Web Graphics**: Three.js (Interactive WebGL Canvas, Orbital Rings, Particle Cloud, Dynamic Mouse Tilting)
- **Styling & UI**: Tailwind CSS v4 + Glassmorphism + Responsive Design
- **Iconography**: Lucide React + Custom SVG Brand Icons
- **Interactive FX**: Canvas Confetti, CSS 3D Transforms, Lightbox Modal, Smooth Active Section Tracking

---

## 🛠️ Project Structure

```
├── assets/ -> assests/       # Direct image & certificate assets
├── public/                   # Public static assets & linked media
├── src/
│   ├── components/
│   │   ├── Navbar.jsx         # Sticky glassmorphic navbar with active spy & mobile drawer
│   │   ├── Hero.jsx           # High-impact introduction, status badge, profile HUD & CTAs
│   │   ├── Hero3DCanvas.jsx   # Three.js 3D Interactive Icosahedron & particle universe
│   │   ├── BackgroundStars.jsx# Ambient interactive drifting constellation canvas
│   │   ├── About.jsx          # Academic journey, systems philosophy & highlight metrics
│   │   ├── Skills.jsx         # Categorized tech repertoire with practical tags (no fake %)
│   │   ├── Projects.jsx       # Featured projects showcase with live preview mockups & repos
│   │   ├── Education.jsx      # B.E. (Easwari Eng.) & Diploma (Central Poly., 8.40 CGPA) timeline
│   │   ├── Certifications.jsx # 18 verified credentials with filter tabs & preview modal
│   │   ├── CertificateModal.jsx# Fullscreen lightbox for certificate inspection
│   │   ├── Contact.jsx        # Direct communication, email copy with confetti & form
│   │   ├── Footer.jsx         # Branding, copyright, social channels & back-to-top
│   │   └── Icons.jsx          # Crisp SVG vector icons
│   ├── data/
│   │   └── portfolioData.js   # Structured authentic data extracted from DETAILS.md
│   ├── App.jsx                # Single-page layout composition
│   ├── index.css              # Custom Tailwind styles, fonts & glass utilities
│   └── main.jsx               # React DOM entry point
├── DETAILS.md                 # Original student source facts & credentials
├── package.json               # NPM configuration & dependencies
└── vite.config.js             # Vite configuration with React & Tailwind plugins
```

---

## 💻 How to Run Locally

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### 3. Build for Production
```bash
npm run build
```

### 4. Preview Production Build
```bash
npm run preview
```

---

## 🌟 Key Features

1. **Memorable 3D Hero Experience**: Custom WebGL 3D faceted icosahedron core, glowing wireframe cage, orbiting planetary rings, and 450+ interactive star particles that react to mouse position.
2. **Authentic Student Identity**: Faithfully reflects all verified details from `DETAILS.md` without placeholder text or exaggerated proficiency percentages.
3. **Responsive Across All Viewports**: Tested and optimized for mobile phones (375px+), tablets/iPads (768px-1024px), laptops, and large desktop screens.
4. **Certificate Inspection Lightbox**: Click any certificate thumbnail (Harvard, Stanford, Anna University, IIT Bombay, NPTEL, etc.) to examine high-resolution verification images in a dark glass modal.
5. **Interactive Project Filters**: Easily toggle between Desktop & Algorithms, Python & Data, and Web Applications.
6. **Delightful Micro-Interactions**: One-click "Copy Email" with confetti feedback, animated contact submission, smooth scrolling, and hover depth effects.
