/* ============================================================
   StreamView – Shared JavaScript (ES6)
   Handles: navbar scroll, mobile menu, toast, movie data, card rendering
   ============================================================ */

/* ── 1. MOVIE DATABASE ────────────────────────────────────── */
const MOVIES = [
  { id:1,  title:"Inception",           year:2010, rating:8.8, genre:"Sci-Fi",   platform:"Netflix",      emoji:"🌀", badge:"TOP",  colors:"#1a1a4e,#4e1a4e", poster:"https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" },
  { id:2,  title:"Avengers: Endgame",   year:2019, rating:8.4, genre:"Action",   platform:"Prime Video",  emoji:"⚡", badge:"HOT",  colors:"#1a0a2e,#8B0000", poster:"https://image.tmdb.org/t/p/w500/or06FN3Dka5tukK1e9sl16pB3iy.jpg" },
  { id:3,  title:"The Dark Knight",     year:2008, rating:9.0, genre:"Action",   platform:"JioCinema",    emoji:"🦇", badge:"TOP",  colors:"#0a0a1a,#1a1a2e", poster:"https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" },
  { id:4,  title:"Interstellar",        year:2014, rating:8.6, genre:"Sci-Fi",   platform:"Netflix",      emoji:"🌌", badge:"",     colors:"#0d0d2e,#1a3a4e", poster:"https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg" },
  { id:5,  title:"Parasite",            year:2019, rating:8.5, genre:"Thriller", platform:"ZEE5",         emoji:"🏚", badge:"NEW",  colors:"#1a2e1a,#2e1a1a", poster:"https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg" },
  { id:6,  title:"Dune",                year:2021, rating:8.0, genre:"Sci-Fi",   platform:"Prime Video",  emoji:"🏜", badge:"NEW",  colors:"#3a2a0a,#1a1a0a", poster:"https://image.tmdb.org/t/p/w500/d5NXSklXo0qyIYkgV94XAgMIckC.jpg" },
  { id:7,  title:"Top Gun: Maverick",   year:2022, rating:8.3, genre:"Action",   platform:"Netflix",      emoji:"✈️", badge:"HOT",  colors:"#0a1a3a,#1a0a1a", poster:"https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1Zqhd10B.jpg" },
  { id:8,  title:"Everything Everywhere",year:2022, rating:7.8,genre:"Comedy",   platform:"YouTube",      emoji:"🥢", badge:"NEW",  colors:"#2a1a3a,#1a2a1a", poster:"https://image.tmdb.org/t/p/w500/w3LxiVYdWWRvEVllOSjzT1iI1h.jpg" },
  { id:9,  title:"The Batman",          year:2022, rating:7.8, genre:"Action",   platform:"JioCinema",    emoji:"🦇", badge:"",     colors:"#0d0d1a,#1a0d0d", poster:"https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg" },
  { id:10, title:"RRR",                 year:2022, rating:7.8, genre:"Action",   platform:"Netflix",      emoji:"🔥", badge:"HOT",  colors:"#3a1a0a,#1a0a0a", poster:"https://image.tmdb.org/t/p/w500/nEufeZlyAOLqO2brrs0yeO1WMeW.jpg" },
  { id:11, title:"KGF Chapter 2",       year:2022, rating:8.4, genre:"Action",   platform:"Prime Video",  emoji:"⛏", badge:"TOP",  colors:"#1a1a0a,#3a2a0a", poster:"https://image.tmdb.org/t/p/w500/b1xGECZhn45d2eQeQh4H9iN74A9.jpg" },
  { id:12, title:"Pushpa",              year:2021, rating:7.6, genre:"Action",   platform:"ZEE5",         emoji:"🌿", badge:"",     colors:"#1a2a0a,#2a1a0a", poster:"https://image.tmdb.org/t/p/w500/r1y0XbN88D0c1h6rR3vTz1hJbYv.jpg" },
  { id:13, title:"Spider-Man: NWH",     year:2021, rating:8.2, genre:"Action",   platform:"Netflix",      emoji:"🕷", badge:"HOT",  colors:"#1a0a3a,#0a2a1a", poster:"https://image.tmdb.org/t/p/w500/1g0dhYtq4irTY1R80vfaS2T7c5x.jpg" },
  { id:14, title:"Tenet",               year:2020, rating:7.4, genre:"Sci-Fi",   platform:"Prime Video",  emoji:"⏳", badge:"",     colors:"#0a2a2a,#2a0a2a", poster:"https://image.tmdb.org/t/p/w500/k68nPLbIST6NP96JmTxmZijEvCA.jpg" },
  { id:15, title:"1917",                year:2019, rating:8.3, genre:"Drama",    platform:"ZEE5",         emoji:"⚔️", badge:"TOP",  colors:"#1a1a0a,#0a1a0a", poster:"https://image.tmdb.org/t/p/w500/iZf0KyrE25z1X5Qd2A3B3tE7r1u.jpg" },
  { id:16, title:"Joker",               year:2019, rating:8.4, genre:"Drama",    platform:"JioCinema",    emoji:"🃏", badge:"TOP",  colors:"#2a1a0a,#1a0a0a", poster:"https://image.tmdb.org/t/p/w500/udDclJoHjfpt8IcfoZc8QE0Pq1z.jpg" },
];

const TV_SHOWS = [
  { id:17, title:"Breaking Bad",   year:2008, rating:9.5, genre:"Drama",   platform:"Netflix",      emoji:"⚗️", badge:"TOP",  colors:"#1a2a0a,#0a0a1a", poster:"https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg" },
  { id:18, title:"Money Heist",    year:2017, rating:8.2, genre:"Thriller",platform:"Netflix",      emoji:"🔴", badge:"HOT",  colors:"#8B0000,#1a0a0a", poster:"https://image.tmdb.org/t/p/w500/reEMJA1uzscCbkpeRJeTT2bjqUp.jpg" },
  { id:19, title:"Sacred Games",   year:2018, rating:8.5, genre:"Crime",   platform:"Netflix",      emoji:"🔱", badge:"TOP",  colors:"#1a1a2e,#2e1a1a", poster:"https://upload.wikimedia.org/wikipedia/en/2/22/Sacred_Games_Netflix_series_title_screen.jpg" },
  { id:20, title:"Mirzapur",       year:2018, rating:8.4, genre:"Crime",   platform:"Prime Video",  emoji:"🗡", badge:"HOT",  colors:"#2a1a0a,#1a0a0a", poster:"https://image.tmdb.org/t/p/w500/bAiq1Hq0Lz6y1qOq3B5x8L5qg31.jpg" },
  { id:21, title:"The Family Man", year:2019, rating:8.7, genre:"Thriller",platform:"Prime Video",  emoji:"🕵️", badge:"TOP",  colors:"#0a1a2a,#2a1a0a", poster:"https://image.tmdb.org/t/p/w500/t9r39Xw97T4g0X4Lp9Q4lZ4XJk4.jpg" },
  { id:22, title:"Scam 1992",      year:2020, rating:9.3, genre:"Drama",   platform:"ZEE5",         emoji:"📈", badge:"TOP",  colors:"#1a0a2e,#0a1a1a", poster:"https://image.tmdb.org/t/p/w500/zX6o1lXZwU5T4K2K20xK0H5P1w3.jpg" },
  { id:23, title:"Panchayat",      year:2020, rating:8.9, genre:"Comedy",  platform:"Prime Video",  emoji:"🏘", badge:"NEW",  colors:"#1a2a1a,#2a2a0a", poster:"https://image.tmdb.org/t/p/w500/xqKkVd0LqkRXZkY2v9wP7X2dJvH.jpg" },
  { id:24, title:"Stranger Things",year:2016, rating:8.7, genre:"Sci-Fi",  platform:"Netflix",      emoji:"🌀", badge:"HOT",  colors:"#0a0a2a,#1a0a2a", poster:"https://image.tmdb.org/t/p/w500/x2LSRa2Zq7hE6e0FjY3d1j3jP1T.jpg" },
  { id:25, title:"Dark",           year:2017, rating:8.7, genre:"Sci-Fi",  platform:"Netflix",      emoji:"🌑", badge:"TOP",  colors:"#05050d,#0a0a1a", poster:"https://image.tmdb.org/t/p/w500/pA2L7MvH7X8sW2qzQx2qI90gK6h.jpg" },
  { id:26, title:"Paatal Lok",     year:2020, rating:7.8, genre:"Crime",   platform:"Prime Video",  emoji:"🌑", badge:"",     colors:"#1a1a0a,#0a0a1a", poster:"https://image.tmdb.org/t/p/w500/z0T0yZ7qX7jJ8lQn9Fq4yZ0z9H6.jpg" },
  { id:27, title:"Delhi Crime",    year:2019, rating:8.5, genre:"Crime",   platform:"Netflix",      emoji:"🔍", badge:"TOP",  colors:"#0a0a0a,#1a1a0a", poster:"https://image.tmdb.org/t/p/w500/rQ6GqYlQ7D7S6s9x4V7jS0t7V3R.jpg" },
  { id:28, title:"Four More Shots",year:2019, rating:6.8, genre:"Comedy",  platform:"Prime Video",  emoji:"🍸", badge:"NEW",  colors:"#1a0a2a,#2a0a1a", poster:"https://image.tmdb.org/t/p/w500/yLOM1n9tJv4e1jHq0k8kIqz4tqT.jpg" },
];

const ALL_CONTENT = [...MOVIES, ...TV_SHOWS];
const GENRES      = ["All","Action","Sci-Fi","Drama","Thriller","Comedy","Crime","Romance","Horror"];
const PLATFORMS   = ["All","Netflix","Prime Video","ZEE5","JioCinema","YouTube","SonyLiv"];

function buildMovieCard(m, isGrid = false) {
  const badgeClass = m.badge === 'NEW' ? 'new' : m.badge === 'TOP' ? 'top' : m.badge === 'HOT' ? 'hot' : '';
  const badgeHTML  = m.badge ? `<div class="card-badge ${badgeClass}">${m.badge}</div>` : '';
  const posterHTML = m.poster ? `<img src="${m.poster}" class="poster-img" alt="${m.title}" loading="lazy">` : `<div class="card-poster-bg" style="background:linear-gradient(135deg,${m.colors})">${m.emoji}</div>`;
  
  return `
    <div class="movie-card ${isGrid ? 'grid-card' : ''}" onclick="showToast('▶ Playing: ${m.title}')">
      <div class="card-poster">
        ${posterHTML}
        ${badgeHTML}
        <div class="card-overlay"><div class="play-circle">▶</div></div>
      </div>
      <div class="card-body">
        <div class="card-title">${m.title}</div>
        <div class="card-meta">
          <span class="card-year">${m.year}</span>
          <div class="card-rating">⭐ ${m.rating}</div>
        </div>
        <div class="card-genre">${m.genre}</div>
        <div class="card-platform">${m.platform}</div>
      </div>
    </div>`;
}

/* ── 3. NAVBAR SCROLL ─────────────────────────────────────── */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── 4. MOBILE MENU ───────────────────────────────────────── */
function initMobileMenu() {
  const ham   = document.querySelector('.hamburger');
  const menu  = document.querySelector('.mobile-menu');
  const close = document.querySelector('.mobile-menu-close');
  if (!ham || !menu) return;
  ham.addEventListener('click', () => menu.classList.add('open'));
  if (close) close.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

/* ── 5. TOAST ─────────────────────────────────────────────── */
function showToast(msg, duration = 2800) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), duration);
}

/* ── 6. ACTIVE NAV LINK ───────────────────────────────────── */
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── 7. INIT ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  setActiveNavLink();
});
