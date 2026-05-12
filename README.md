# The Order of Code — Karishma's Portfolio

A magical, Harry Potter–inspired personal portfolio built with **React + Vite**. Single-page, fully responsive, with starry-night background animations and a candle-gold + parchment palette.

## Sections

- **Hero** — name, title, tagline
- **About** — personal statement + stats
- **Spellbook (Skills)** — grouped technical skills
- **Journey (Experience)** — work history timeline
- **Magical Creations (Projects)** — curated GitHub projects
- **Order of Merit (Achievements)** — SIH, IEEE, education
- **Send an Owl (Contact)** — email, phone, social links

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## Build

```bash
npm run build
```

The production build outputs to `dist/`.

---

## Deploy to Render (free)

Render's **Static Site** plan is free and perfect for this project.

### Step 1 — Push this folder to a GitHub repo

```bash
cd hogwarts-portfolio
git init
git add .
git commit -m "Initial commit — magical portfolio"
git branch -M main
git remote add origin https://github.com/karishmarajput/portfolio.git
git push -u origin main
```

(Replace the remote URL with your own new repo URL.)

### Step 2 — Create a Static Site on Render

1. Sign in at <https://render.com>.
2. Click **New +** → **Static Site**.
3. Connect your GitHub account and select your portfolio repository.
4. Configure the build:
   - **Name**: `karishma-portfolio` (or anything you like)
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
5. Click **Create Static Site**.

That's it — Render will build and deploy automatically. Every push to `main` triggers an automatic redeploy.

Your site will be live at: `https://<your-app-name>.onrender.com`

### Optional — Custom domain

Render → your site → **Settings** → **Custom Domains** → add your domain and update DNS as instructed.

---

## Edit your content

Everything is in **`src/App.jsx`** at the top of the file:

```jsx
const profile = { ... }       // name, title, contact info
const about = `...`           // about-me paragraph
const skills = [ ... ]        // skill groups
const experience = [ ... ]    // work experience
const projects = [ ... ]      // GitHub projects
const achievements = [ ... ]  // awards
```

Update those constants and your portfolio updates everywhere.

## Edit the theme

All colors / fonts / spacing live in `src/App.css` under the `:root { ... }` block at the top. Change the palette there to retheme the whole site.

---

## Tech

- **React 18**
- **Vite 5** (super-fast dev server + build)
- Pure CSS (no Tailwind, no UI library — fully self-contained)
- Google Fonts: *Cinzel Decorative*, *Cinzel*, *EB Garamond*
- Animated starry-sky background via IntersectionObserver-based reveals

⚯ Built with code and a sprinkle of magic ⚯
