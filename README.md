# Sayan Sadhukhan — Portfolio

A React + Vite portfolio website.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start the dev server
npm run dev

# 3. Open in browser
# http://localhost:5173
```

## 📦 Build for Production

```bash
npm run build
# Output is in the /dist folder — upload this to any static host
```

## 🌐 Hosting Options

| Platform        | How to deploy                              |
|-----------------|--------------------------------------------|
| **Netlify**     | Drag & drop the `/dist` folder at netlify.com/drop |
| **Vercel**      | `vercel` CLI or connect GitHub repo        |
| **GitHub Pages**| Push `/dist` contents to `gh-pages` branch |

## 📁 Project Structure

```
src/
├── data/
│   └── portfolioData.js    ← ✏️  Edit ALL your content here
├── hooks/
│   ├── useScrollReveal.js  ← Intersection Observer for animations
│   └── useTypingEffect.js  ← Typewriter animation hook
├── components/
│   ├── Nav.jsx / .css
│   ├── Hero.jsx / .css
│   ├── Experience.jsx / .css
│   ├── Projects.jsx / .css
│   ├── Skills.jsx / .css
│   ├── Education.jsx / .css
│   ├── Contact.jsx / .css
│   ├── Footer.jsx / .css
│   └── SectionHeader.jsx   ← Reusable section heading
├── App.jsx
├── main.jsx
└── index.css               ← Global design tokens & shared styles
```

## ✏️ Customisation

All text content lives in **`src/data/portfolioData.js`**.
- Update `personal.linkedin` with your actual LinkedIn URL.
- Add/remove experience, projects, and skills directly in that file.
- Colours and fonts are CSS variables in `src/index.css` under `:root`.
