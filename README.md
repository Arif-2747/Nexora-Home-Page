# Nexora: MAHE Dubai Centre for Intelligent Systems

A scroll-driven landing page for the Centre for Intelligent Systems at Manipal Academy of Higher Education Dubai. Built with React 19, Vite, and Tailwind CSS.

The page introduces the centre under the name NEXORA, presents its three objectives, and details four physical zones in the facility: Idea Zone, Learning Zone, Development Zone, and Experience Zone. Each zone card opens a modal with projects or hardware installed in that space.

## What it does

### Hero and scroll animation

The page opens on a full-screen hero with the NEXORA wordmark. The X in NEXORA pulses in cyan (`#00d4d8`). A canvas animation draws 10 bracket lines (5 from each side) converging toward center over 2 seconds. Once complete, the wordmark, glow, and sub-tags fade in sequentially.

Scrolling drives a zoom effect on the hero: the section scales from 1x to 15x over a 300vh scroll range using `requestAnimationFrame` with lerp smoothing (factor 0.07). React state is not updated on scroll. All transforms go through refs directly for 60fps performance. At 50% scroll progress the hero fades out and "Where minds and machines connect." emerges from the center of the X, followed by a quote from the Ministry of Higher Education on AI in higher education.

A glassmorphism navbar (`GlassNavbar`) fades in once scroll progress passes 3%, with links to `#objective` and `#zones`.

### Objective section

Three goals displayed in a split card layout: Inclusive Learning, Interdisciplinary Innovation, and Research Ecosystem. Each item uses an IntersectionObserver for scroll-triggered reveal with staggered delays.

### Zones section

Four cards in a responsive grid (1 col mobile, 2 col tablet, 4 col desktop). Each card has a zone image, description, and a blockquote. Hovering applies a 3D tilt effect computed from mouse position relative to the card center (±6 degrees on both axes). Clicking opens a modal.

**Idea Zone** (amber accent): creative hub for student-faculty ideation. Projects in the modal:
- Skill Gap Analyzer for Career Road-mapping
- AI Based Document Field Extraction Tool
- AI Based Estimation Tool

**Learning Zone** (blue accent): interactive AI learning with kiosks and AI avatars covering Agentic AI, Digital Twins, AI Ethics, and Generative AI. Installations:
- An Interactive Kiosk Exploring the Frontiers of Artificial Intelligence
- AWS-Enabled AI Interactive Avatar for Learning Advanced AI Concepts

**Development Zone** (violet accent): high-performance compute and cloud infrastructure. Hardware installed:

| Device | Spec |
|--------|------|
| NVIDIA Jetson Orin NX | 1024 CUDA Cores, Developer Kit |
| NVIDIA Jetson Orin Nano | Edge AI Module, Developer Kit |
| Raspberry Pi v5 | Single-Board Computer, IoT and Vision |
| Intel Core U9 Workstation | 64 GB DDR5, RTX A4500 20 GB, 1 TB SSD |
| HikVision ColorVu Camera | IR Bullet, RTSP/H.265, PoE |
| Samsung 55" Signage Display | 4K Digital Signage |
| BenQ 86" Smart Boards | Interactive 4K, AI Visualisation |
| Kiosk + Samsung Tablets | Interactive Kiosk Stations |

Software stack in the Development Zone: ChatGPT Business, Claude Pro, AWS Cloud, HeyGen Creator, Live Avatar, TensorFlow, PyTorch, OpenCV, dlib, Scikit-learn, Keras, face_recognition, NVIDIA TensorRT, Hugging Face, LangChain, NumPy/Pandas, Matplotlib, Jupyter Lab, FastAPI, Docker, CUDA Toolkit.

**Experience Zone** (emerald accent): showcase area for workshops, demos, and industry events. Projects:
- Interactive Voice-Assisted AI Avatar for Visitor Engagement
- Real-Time Facial Recognition for Attendance Management
- AI-Powered Customer Sentiment Analysis Kiosk
- Cloud-Accelerated Retail Inventory Detection on Edge Devices
- Voice Based Attendance Management System

## File structure

```
nexora-react/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx                       # App entry point
    ├── App.jsx                        # Root: scroll logic, hero, zone layout
    ├── index.css                      # Global styles, bg-grid, reveal animations
    └── components/
        ├── GlassNavbar.jsx            # Pill-shaped frosted glass nav, scroll-triggered
        ├── LineCanvas.jsx             # Canvas bracket-line animation (travel + idle phases)
        ├── Wordmark.jsx               # NEXORA wordmark, sub-tags, main image
        ├── StatusCorner.jsx           # Bottom-right "SYSTEMS_ACTIVE" indicator
        ├── ObjectiveSection.jsx       # Three-goal split card layout
        ├── ZonesSection.jsx           # Zone card grid, 3D tilt, modal triggers
        ├── IdeaZoneModal.jsx          # Idea Zone project list
        ├── LearningZoneModal.jsx      # Learning Zone installations
        ├── DevlopmentZoneModal.jsx    # Development Zone hardware + software
        └── ExperienceZoneModal.jsx    # Experience Zone projects
```

## Setup

Node.js 18+ required.

```bash
npm install
npm run dev
```

Open `http://localhost:5173`.

```bash
npm run build    # outputs to dist/
npm run preview  # serve the dist/ build locally
```

## Design tokens

Defined in `tailwind.config.js`:

| Token | Value | Used for |
|-------|-------|---------|
| `cyan-nexora` | `#00d4d8` | X glow, bullet points, accents |
| `bg` | `#edf3f7` | Page background |
| `text-dark` | `#0d1a2a` | Headings |
| `text-mid` | `#4a6070` | Body text |
| `text-light` | `#8aa0b0` | Labels, captions |

Fonts (loaded via Google Fonts): Rajdhani (headings), Barlow Condensed (body), Share Tech Mono (labels and navbar brand).

Custom animations: `xPulse` (2.4s cyan glow cycle on the X), `pulseDot` (2s opacity pulse on the status indicator), `fadeInDown` (navbar entry), `fadeIn` (wordmark entry).

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `react` | ^19.1.0 | UI framework |
| `react-dom` | ^19.1.0 | DOM rendering |
| `tailwindcss` | ^3.4.17 | Utility CSS |
| `vite` | ^8.0.16 | Build tool and dev server |
| `@vitejs/plugin-react` | ^6.0.2 | React fast refresh |
| `autoprefixer` | ^10.4.21 | CSS vendor prefixing |
| `postcss` | ^8.5.3 | CSS processing |

## Notes for deployment

The `dist/` folder is already built and included in the repo. To deploy without a build step, serve `dist/index.html` directly from any static host (Netlify, Vercel, GitHub Pages).

The `node_modules/` folder in the zip is 200MB+. Do not commit it. Add a `.gitignore` with `node_modules/` before pushing, then run `npm install` on the target machine.
