# SkillSwap — Peer-to-Peer Skill Exchange Platform

SkillSwap is a peer-to-peer skill exchange platform built with **React**, **Vite**, **Tailwind CSS**, **Framer Motion**, and **LocalStorage**. Members teach skills they know, earn platform credits, and book 1-on-1 sessions to learn new skills without money changing hands.

---

## Objectives

- Enable reciprocal peer-to-peer learning using a transparent credit economy.
- Deliver a futuristic, accessible, responsive web experience across 8 dedicated pages.
- Provide client-side skill recommendations, mentor matching, and learning roadmaps via **SkillSwap AI — Smart Skill Assistant** without external AI APIs.

---

## Pages & Features

1. **Home (`/`)**: Photorealistic connected-hands hero visual, floating 3D editorial typography, electric-cyan digital network, Skill Match Finder preview, live demo stats, and demo testimonials.
2. **Marketplace (`/marketplace`)**: 12+ skill offers with live search, category filters, and sorting.
3. **Skill Details (`/skills/:id`)**: Skill outcomes, mentor profile, selectable time slots, and validated booking panel.
4. **Wallet (`/wallet`)**: 3D-animated metallic credit coin, live balance, earned/spent metrics, transaction history, and refund history.
5. **My Sessions (`/sessions`)**: 6-section Session Command Center with Next Session Spotlight, Session Journey Timeline (`BOOKED → CONFIRMED → UPCOMING → COMPLETED` + `CANCELLED`), tabbed session management, and 5-star ratings.
6. **Mentor Desk (`/mentor`)**: Manage skill offers, publish new offers, confirm bookings, and mark sessions completed to release mentor credits.
7. **Profile (`/profile`)**: Member overview, **Skill DNA** constellation visualization, and dynamically unlocked achievements.
8. **How It Works (`/how-it-works`)**: Six connected stages (`Discover`, `Connect`, `Book`, `Exchange`, `Earn`, `Grow`).
9. **SkillSwap AI — Smart Skill Assistant**: Floating bottom-right assistant powered by pure JavaScript logic for skill recommendations, mentor matching, 3-stage learning roadmaps, and platform Q&A, with per-member `localStorage` chat history.

---

## Technology Stack

- **Frontend:** React, Vite, React Router DOM
- **Styling:** Tailwind CSS (`@tailwindcss/vite`), custom CSS design tokens
- **Motion & Icons:** Framer Motion, Lucide React
- **Persistence:** Browser `localStorage` (`skillswap_demo_v1` & per-member chat keys)

---

## Project Structure

```text
├── public/
│   └── images/
│       └── connected-hands.jpg
├── src/
│   ├── components/
│   │   ├── assistant/
│   │   │   └── SkillSwapAssistant.jsx
│   │   ├── home/
│   │   │   ├── HeroSection.jsx
│   │   │   ├── MatchImpactCtaSection.jsx
│   │   │   └── WhyAndFeaturedSection.jsx
│   │   ├── layout/
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx
│   │   │   └── PageShell.jsx
│   │   └── ui/
│   │       ├── Badge.jsx
│   │       ├── Button.jsx
│   │       ├── Card.jsx
│   │       └── SectionHeader.jsx
│   ├── context/
│   │   └── DemoContext.jsx
│   ├── data/
│   │   ├── homeData.js
│   │   └── skillsData.js
│   ├── pages/
│   │   ├── HomePage.jsx
│   │   ├── HowItWorksPage.jsx
│   │   ├── MarketplacePage.jsx
│   │   ├── MentorDeskPage.jsx
│   │   ├── MySessionsPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── SkillDetailsPage.jsx
│   │   └── WalletPage.jsx
│   ├── styles/
│   │   └── tokens.css
│   ├── utils/
│   │   └── skillAssistantEngine.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── vite.config.js
```

---

## Local Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Start the local development server
npm run dev

# 3. Build for production
npm run build

# 4. Run linter
npm run lint
```

Open `http://localhost:5173/` in your browser.

---

## Screenshots

To add screenshots for GitHub:
1. Capture screenshots of `/`, `/marketplace`, `/sessions`, `/wallet`, and `/profile` in a `docs/screenshots/` folder.
2. Reference them here using standard Markdown:
   ```markdown
   ![Home](docs/screenshots/home.png)
   ```

---

## Known Limitations

- Data is persisted in browser `localStorage` for single-device demo use; there is no backend database or multi-user real-time sync.
- SkillSwap AI uses deterministic JavaScript matching and templates rather than an external LLM.

## Future Enhancements

- Backend authentication and real-time database sync (e.g., Firebase Auth & Firestore).
- Live video/audio session rooms and calendar `.ics` exports.
