# Balkishan – Developer Portfolio

A modern, responsive, production-ready personal portfolio built with **HTML5, CSS3, and vanilla JavaScript**.

## ✨ Features

- 🌙 Dark / Light mode toggle (persisted in localStorage)
- ⌨️ Typewriter animation cycling through roles
- 🎯 Custom cursor with hover morph effect
- 📊 Animated skill bars and stat counters
- 🃏 Project cards with hover overlay
- 📜 Scroll reveal animations (IntersectionObserver)
- 📈 Scroll progress indicator
- 🧭 Sticky navbar with active section highlighting
- 🍔 Mobile hamburger menu
- 🚀 Hero particle system
- 📧 Contact form with validation + simulated send
- 💾 Resume download button
- ⬆️ Scroll-to-top button
- 🔗 Floating social panel

## 📁 Folder Structure

```
portfolio/
├── index.html          # Main HTML
├── css/
│   └── style.css       # All styles
├── js/
│   └── script.js       # All interactions
├── images/             # Add your images here
├── resume/
│   └── resume.pdf      # Drop your resume PDF here
└── README.md
```

## 🚀 Deployment

### GitHub Pages
1. Push to a GitHub repo
2. Settings → Pages → Deploy from main branch `/` (root)
3. Done! Live at `https://yourusername.github.io/portfolio`

### Netlify
1. Drag and drop the `portfolio/` folder at netlify.com/drop
2. Or connect your GitHub repo for auto-deploy

## 🛠 Customization

- **Colors:** Edit CSS variables in `:root` inside `style.css`
- **Name/Content:** Edit `index.html` directly
- **Typewriter roles:** Edit the `roles` array in `script.js`
- **Profile image:** Replace the `<i class="fas fa-user">` placeholder with `<img src="images/photo.jpg" alt="Profile" />`
- **Resume:** Drop your PDF at `resume/resume.pdf`

## 📦 Dependencies (CDN – no install needed)

- [Google Fonts](https://fonts.google.com) – Space Grotesk + Inter + JetBrains Mono
- [Font Awesome 6](https://fontawesome.com) – Icons
