# Accounting Blog — Tom & Co.

A clean, editorial-style single-page blog built with React + Vite.  
Deployable to Vercel in under 2 minutes.

---

## 🚀 Deploy to Vercel (fastest)

### Option A — Vercel CLI
```bash
npm install -g vercel
npm install
vercel
```
Follow the prompts. Done.

### Option B — GitHub + Vercel Dashboard
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import your repo
4. Framework preset: **Vite** (auto-detected)
5. Click **Deploy**

---

## 💻 Local development

```bash
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173)

---

## 🏗️ Build for production

```bash
npm run build
npm run preview   # preview the production build locally
```

---

## 📁 Project structure

```
accounting-blog/
├── index.html
├── vite.config.js
├── vercel.json
├── package.json
└── src/
    ├── main.jsx
    ├── App.jsx
    ├── index.css
    └── components/
        ├── Nav.jsx
        ├── Hero.jsx
        ├── StatsStrip.jsx
        ├── SectionPurpose.jsx
        ├── SectionEthics.jsx
        ├── SectionDecisions.jsx
        ├── SectionStakeholders.jsx
        ├── PullQuote.jsx
        ├── SectionWrapper.jsx
        ├── Conclusion.jsx
        ├── References.jsx
        └── Footer.jsx
```

---

## ✏️ Customisation

| What to change | Where |
|---|---|
| Firm name | `Nav.jsx`, `Footer.jsx`, `Hero.jsx` |
| Accent colour | `index.css` → `--accent` |
| Blog content | Individual `Section*.jsx` files |
| References | `References.jsx` |
| Meta title/description | `index.html` |

---

Built with React 18 + Vite 5. No external UI libraries — pure CSS variables and inline styles.
