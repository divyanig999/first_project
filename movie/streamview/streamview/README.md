# 🎬 StreamView — Movie Streaming Platform

## Project Documentation
**Technology Stack:** HTML5 · CSS3 · JavaScript (ES6)

---

## 📁 Folder Structure

```
streamview/
├── index.html              ← Homepage
├── README.md
├── css/
│   ├── style.css           ← Main stylesheet (variables, components)
│   └── responsive.css      ← Responsive breakpoints
├── js/
│   ├── main.js             ← Movie data + shared utilities
│   ├── layout.js           ← Navbar/footer injector (for pages/)
│   └── layout-root.js      ← Navbar/footer injector (for index.html)
├── pages/
│   ├── movies.html         ← Movie listing with filters
│   ├── categories.html     ← Category & genre browser
│   ├── search.html         ← Live search results
│   ├── about.html          ← About page with team & timeline
│   ├── contact.html        ← Contact form with FAQ
│   └── login.html          ← Sign In / Sign Up page
└── images/
    ├── banners/
    └── posters/
```

---

## 🚀 How to Run
1. Extract the ZIP file
2. Open `index.html` in any modern browser
3. No server or installation required — fully client-side!

---

## ✅ Features Implemented
- **Homepage** — Hero banner, trending section, movie rows, genre browser
- **Movies Page** — Grid/list view, platform/genre/year/sort filters, pagination
- **Category Page** — Genre cards, platform grid, filtered content
- **Search Page** — Live search, trending tags, multi-filter, empty state
- **About Page** — Team, values, mission, project timeline
- **Contact Page** — Form with validation, FAQ accordion, social links
- **Login Page** — Sign In/Sign Up tabs, social login, password strength meter

---

## 📋 Development Standards (Section 9)
- ✅ Semantic HTML5 (`<nav>`, `<section>`, `<article>`, `<footer>`)
- ✅ External CSS files (style.css, responsive.css)
- ✅ Modular JavaScript (main.js, layout.js, layout-root.js)
- ✅ BEM-inspired naming: `.movie-card`, `.card-body`, `.card-title`
- ✅ CSS custom properties (variables) for consistent theming
- ✅ Responsive design: Desktop → Tablet → Mobile → Extra Small

---

## 📊 Evaluation Criteria Coverage
| Criteria       | Weight | Status |
|----------------|--------|--------|
| UI Design      | 25%    | ✅ OTT-inspired dark theme, animations, responsive |
| Code Quality   | 25%    | ✅ Clean, commented, modular ES6 code |
| Functionality  | 30%    | ✅ Search, filters, routing, form validation |
| Responsiveness | 20%    | ✅ Mobile, tablet, desktop breakpoints |
