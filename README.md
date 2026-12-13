# Katakam Prasad — Digital Portfolio

Digital portfolio for **Katakam Prasad** (**UI/UX Designer (Figma) | React.js Front-End Developer | AI-Assisted Development**), built with React, Vite, Tailwind CSS, and Framer Motion.

---

## Tech Stack

- **Framework:** React `^19.1.0` + Vite `^6.3.5` (`base: './'` in `vite.config.js`)
- **Styling:** Tailwind CSS `^4.1.4` (`@tailwindcss/vite`) with Light & Dark Studio themes
- **Animations & Spatial Graphics:** Framer Motion `^12.6.0`, GPU-composited SVG floating particles, AR/VR 3D perspective grids, and CSS 3D spatial layers
- **Icons & Typography:** Lucide React `^0.511.0`, `Anton`, `Playfair Display`, `Plus Jakarta Sans`, and `JetBrains Mono`
- **Contact Integration:** Google Apps Script Web App (`google-apps-script/Code.gs`) logging form submissions into Google Sheets

---

## Portfolio Sections

| Section | Component | Description |
| --- | --- | --- |
| Opening Title Curtain | `src/components/CinematicIntro.jsx` | Brief opening shutter reveal with instant skip support and `prefers-reduced-motion` handling |
| Universe Poster Hero | `src/components/CinematicPosterHero.jsx` | Crimson studio poster screen with `PRASAD` display type, `public/images/video_9.mp4` showcase, metrics, and AI workflow cards |
| Overview & Marquee | `src/components/Hero.jsx` | 3D mouse-tilt & scroll-parallax workspace showcase, quick stats, one-click email copy, and continuous skills marquee |
| Craft & Summary | `src/components/AboutSection.jsx` | Professional summary, portrait (`public/images/image_1.png`), education (`B.Com — GITAM University`), languages (`English`, `Telugu`), and interactive 3-stage workflow tabs |
| Spatial AR/VR Lab | `src/components/SpatialLabSection.jsx` | Interactive `perspective(1100px)` 3D exploded UI layer stack (`Figma` → `React` → `REST APIs`) with orbit and Z-spread toggles |
| Professional Experience | `src/components/ExperienceSection.jsx` | Scroll-drawn animated timeline covering **AJR Info Systems Private Limited (UNCODE)** (`Feb 2023 – Oct 2025`) and **Pravas IT Solutions Pvt. Ltd.** (`Sep 2020 – Sep 2022`) |
| Core Skills & Stack | `src/components/SkillsSection.jsx` | Filterable discipline cards across UI/UX Design, Front-End, Web Technologies, Styling, APIs, Tools (`Adobe Photoshop`, `Filmora`, `Figma`, `Git`, `SVN`, `WordPress`), and AI Tools |
| Skills Matrix & AI Ecosystem | `src/components/SkillsShowcaseSection.jsx` | 4 core pillars, 14 interactive tech tiles, and 14 AI-assisted & vibe-coding tools (`Cursor`, `Windsurf`, `Antigravity`, `v0.dev`, `Lovable.dev`, `Bolt.new`, `Builder.io`, `Anima`, `GitHub Copilot`, `Claude Design`, `Gemini AI`, `ChatGPT`, `Blackbox`, `Build AI`) |
| Selected Projects & Showreel | `src/components/ProjectsSection.jsx`, `src/components/CinematicShowreel.jsx` | Widescreen auto-playing showreel and Bento grid for **HOILQ**, **STRAUNT**, **CRM**, **Asset Management System**, and **Task Manager** |
| Freelance Projects (Vibe Coding) | `src/components/FreelanceSection.jsx` | 4 vibe-coded builds (**LMS**, **Function Hall Front Desk**, **Lodge Front Desk**, **EchoTrans**) |
| Case Study Modal | `src/components/ProjectModal.jsx` | Portal-rendered detail modal with `Esc` / `←` / `→` keyboard navigation and `UI/UX Design` vs `React.js & APIs` scope tabs |
| Contact & Footer | `src/components/ContactSection.jsx`, `src/components/Footer.jsx` | Direct copy-to-clipboard contact details, Google Sheets contact form, 4-column footer, and Back to Top button |

---

## Project Structure

```text
├── google-apps-script/
│   └── Code.gs                 # Google Apps Script doPost/doGet webhook for Google Sheets
├── public/
│   └── images/                 # Portfolio photos, project UI showcases, and video_9.mp4
├── src/
│   ├── components/             # Modular React UI, animation, and spatial components
│   ├── data/
│   │   └── resumeData.js       # Resume profile, skills, experience, projects & freelance data
│   ├── App.jsx                 # Root layout, theme & AR/VR state, MotionConfig wrapper
│   ├── index.css               # Theme tokens, typography utilities, GPU animation keyframes
│   └── main.jsx                # React entry point
├── .env.example                # Environment variable template (VITE_GOOGLE_SHEET_URL)
├── index.html                  # Document metadata and Google Fonts links
├── package.json                # Dependencies and npm scripts
└── vite.config.js              # Vite + React + Tailwind CSS configuration (base: './')
```

---

## Getting Started

### 1. Install Dependencies

```bash
npm install
```
*(On Windows PowerShell if `npm.ps1` execution policy is restricted, use `npm.cmd install`.)*

### 2. Run Development Server

```bash
# Local only
npm run dev

# Exposed on local network (for mobile & tablet preview)
npx vite --host 0.0.0.0 --port 5174
```

### 3. Build for Production

```bash
npm run build
```

Production assets are generated into `dist/`.

---

## Google Sheets Contact Form Setup

The **Send a Quick Message** form in `src/components/ContactSection.jsx` submits entries (`Timestamp`, `Name`, `Email`, `Message`, `Source`) to a Google Apps Script Web App URL configured in `.env`.

1. Open your Google Sheet and navigate to **Extensions → Apps Script**.
2. Paste the contents of [`google-apps-script/Code.gs`](google-apps-script/Code.gs) and save (**Ctrl + S**).
3. Run `setupHeadersAndTest` once in Apps Script to authorize permissions and initialize the header row.
4. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** **`Anyone`**
5. Copy the deployed Web App URL ending in `/exec` and add it to `.env`:

```env
VITE_GOOGLE_SHEET_URL="https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec"
```

6. Restart the Vite dev server (or rebuild) so `VITE_GOOGLE_SHEET_URL` takes effect.

---

## Contact

- **Name:** Katakam Prasad
- **Location:** Hyderabad, Telangana, India
- **Email:** prasadkatakam100@gmail.com
- **Phone:** +91 9912144667
