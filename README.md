# Nagadeep — Portfolio Website

A modern, dark-themed developer portfolio built with **React + Vite**.

---

## 🗂 File Structure

```
nagadeep-portfolio/
├── index.html                  ← Root HTML entry point
├── vite.config.js              ← Vite config
├── package.json                ← Dependencies
├── public/
│   └── favicon.svg             ← Browser tab icon
└── src/
    ├── main.jsx                ← React app entry (renders App)
    ├── App.jsx                 ← Router setup (Home / Projects routes)
    ├── data/
    │   └── projects.js         ← ALL your content lives here (edit this!)
    ├── styles/
    │   └── global.css          ← CSS variables, resets, shared utilities
    ├── components/
    │   ├── Cursor.jsx          ← Custom animated cursor
    │   ├── Navbar.jsx          ← Top navigation bar
    │   ├── Navbar.css
    │   ├── Marquee.jsx         ← Scrolling skills ticker
    │   ├── Marquee.css
    │   ├── ProjectCard.jsx     ← Card used in the home page strip
    │   ├── ProjectCard.css
    │   └── useReveal.js        ← Scroll-reveal animation hook
    └── pages/
        ├── Home.jsx            ← Home page (hero, about, skills, contact)
        ├── Home.css
        ├── Projects.jsx        ← Projects page (full list + publication)
        └── Projects.css
```

---

## 🚀 How to Run Locally

### Step 1 — Install Node.js
If you don't have Node.js installed:
- Go to https://nodejs.org
- Download the **LTS** version and install it
- Verify by running in terminal: `node -v`

### Step 2 — Open a Terminal
- **Windows**: Press `Win + R`, type `cmd`, hit Enter  
  OR open VS Code → Terminal → New Terminal
- **Mac**: Press `Cmd + Space`, type `Terminal`, hit Enter
- **Linux**: `Ctrl + Alt + T`

### Step 3 — Navigate to the project folder
```bash
cd path/to/nagadeep-portfolio
# Example: cd C:\Users\Nagadeep\Downloads\nagadeep-portfolio
```

### Step 4 — Install dependencies
```bash
npm install
```
This downloads React, Vite, and React Router. Takes ~30 seconds.

### Step 5 — Start the development server
```bash
npm run dev
```

### Step 6 — Open in browser
After running the command, you'll see:
```
  VITE v5.x.x  ready in XX ms

  ➜  Local:   http://localhost:5173/
```
Open **http://localhost:5173** in your browser. 🎉

---

## ✏️ How to Customize Your Content

All your content (projects, skills, education, certs) is in **one file**:

```
src/data/projects.js
```

Open it in VS Code and edit the text. The website updates instantly (hot reload).

### Add a new project:
```js
{
  id: '05',
  name: 'Your Project Name',
  shortName: 'Short Name',        // shown on home page card
  desc: `Your full description here.`,
  tags: ['Python', 'React', 'etc'],
  github: 'https://github.com/your-repo-link',
},
```

### Update GitHub links:
Search for `nagadeep459-tech` in `src/data/projects.js` and replace with your actual GitHub username.

---

## 🌐 Deploy to the Internet (Free)

### Option A — Netlify (Easiest, drag & drop)
1. Run `npm run build` — this creates a `dist/` folder
2. Go to https://netlify.com → Sign up free
3. Drag the `dist/` folder onto the Netlify dashboard
4. You get a live URL instantly! (e.g. `nagadeep.netlify.app`)

### Option B — GitHub Pages
1. Push your code to a GitHub repo
2. Run `npm run build`
3. Install the deploy tool: `npm install gh-pages --save-dev`
4. Add to `package.json` scripts: `"deploy": "gh-pages -d dist"`
5. Run `npm run deploy`

### Option C — Vercel (Recommended for React)
1. Go to https://vercel.com → Sign up with GitHub
2. Click "New Project" → Import your GitHub repo
3. Click Deploy — done! Auto-deploys on every git push.

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI components |
| React Router v6 | Page navigation (Home ↔ Projects) |
| Vite | Lightning-fast dev server & bundler |
| CSS Modules | Per-component styles |
| Google Fonts | Syne + Space Mono + DM Sans |
| IntersectionObserver API | Scroll reveal animations |

---

## 💡 Tips for Learning React

Since you said you don't know React yet — here's what to explore:

- **`src/App.jsx`** — See how `<Routes>` and `<Route>` work for navigation
- **`src/pages/Home.jsx`** — See how components are composed together
- **`src/data/projects.js`** — See how data is separated from UI (`.map()`)
- **`src/components/useReveal.js`** — Your first custom React Hook!

Good starting resources:
- https://react.dev (official docs, excellent)
- https://www.youtube.com/@TheNetNinja (free React tutorials)

---

Built with 💚 for Nagadeep's portfolio
