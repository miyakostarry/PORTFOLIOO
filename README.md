# Vartika Singh - Personal Portfolio

A clean, professional, animated personal portfolio website built with HTML, CSS, and JavaScript.

## Features

- **Modern Design** - Dark theme with blue/violet accents, minimalist layout
- **Responsive** - Works on desktop, tablet, and mobile
- **Dark/Light Mode** - Toggle with localStorage persistence
- **Smooth Animations** - Page load and scroll-triggered reveal effects
- **Accessibility** - Semantic HTML, ARIA labels, keyboard navigation
- **SEO-Friendly** - Meta tags, semantic structure

## Quick Start

1. **Replace placeholder links** in `index.html`:
   - GitHub: Update `href="https://github.com"` with your profile URL
   - LinkedIn: Update `href="https://linkedin.com"` with your profile URL
   - Email: Update `href="mailto:email@example.com"` with your email

2. **Add your resume** (optional):
   - Place your PDF at `assets/resume.pdf`
   - The Resume button will work automatically

3. **Open the site**:
   - Double-click `index.html` or use a local server
   - For local server: `npx serve .` or `python -m http.server 8000`

## Deploy to GitHub Pages

1. Create a new repository on GitHub
2. Push this folder to the repo
3. Go to **Settings** → **Pages** → **Source**: Deploy from branch
4. Select `main` branch, `/ (root)` folder
5. Save - your site will be live at `https://username.github.io/repo-name/`

## Folder Structure

```
portfolio/
├── index.html
├── README.md
└── assets/
    ├── css/
    │   └── style.css
    ├── js/
    │   └── main.js
    ├── images/
    └── resume.pdf   (add when ready)
```

## Customization

- **Colors**: Edit CSS variables in `assets/css/style.css` (`:root` and `[data-theme="light"]`)
- **Content**: Edit sections directly in `index.html`
- **Projects**: Add new `.project-card` blocks in the Projects section

---

© 2026 Vartika Singh
