/* ============================================================
   StreamView – Shared Layout Components
   Injects navbar, mobile-menu, footer, and toast into every page
   ============================================================ */

function injectLayout() {
  // ── NAVBAR ────────────────────────────────────────────────
  const navbarHTML = `
  <nav class="navbar" id="navbar">
    <a href="../index.html" class="nav-logo">STREAMVIEW</a>
    <ul class="nav-links">
      <li><a href="../index.html">Home</a></li>
      <li><a href="movies.html">Movies</a></li>
      <li><a href="categories.html">Categories</a></li>
      <li><a href="search.html">Search</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="contact.html">Contact</a></li>
    </ul>
    <div class="nav-right">
      <div class="nav-search">
        <span>🔍</span>
        <input type="text" placeholder="Search movies..." id="navSearchInput"
               onkeydown="if(event.key==='Enter')window.location.href='search.html?q='+this.value"/>
      </div>
      <a href="login.html" class="btn btn-primary btn-sm">Sign In</a>
      <div class="hamburger" id="hamBtn">
        <span></span><span></span><span></span>
      </div>
    </div>
  </nav>

  <!-- MOBILE MENU -->
  <div class="mobile-menu" id="mobileMenu">
    <button class="mobile-menu-close" id="menuClose">✕</button>
    <a href="../index.html">HOME</a>
    <a href="movies.html">MOVIES</a>
    <a href="categories.html">CATEGORIES</a>
    <a href="search.html">SEARCH</a>
    <a href="about.html">ABOUT</a>
    <a href="contact.html">CONTACT</a>
    <a href="login.html">SIGN IN</a>
  </div>`
  // ── FOOTER ────────────────────────────────────────────────
  const footerHTML = `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-brand">
        <div class="footer-logo">STREAMVIEW</div>
        <p>Your one-stop destination for movies and shows from all major OTT platforms. Built with HTML5, CSS3 &amp; JavaScript.</p>
      </div>
      <div class="footer-col">
        <h4>Navigate</h4>
        <ul>
          <li><a href="../index.html">Home</a></li>
          <li><a href="movies.html">Movies</a></li>
          <li><a href="categories.html">Categories</a></li>
          <li><a href="search.html">Search</a></li>
          <li><a href="about.html">About</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Platforms</h4>
        <ul>
          <li><a href="#">Netflix</a></li>
          <li><a href="#">Prime Video</a></li>
          <li><a href="#">ZEE5</a></li>
          <li><a href="#">JioCinema</a></li>
          <li><a href="#">SonyLiv</a></li>
          <li><a href="#">YouTube</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Support</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="contact.html">Contact</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Terms of Use</a></li>
          <li><a href="#">Help Center</a></li>
          <li><a href="login.html">Sign In</a></li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>© 2025 StreamView — Frontend Web Development Project</p>
      <div class="footer-social">
        <a href="#" class="social-btn">𝕏</a>
        <a href="#" class="social-btn">in</a>
        <a href="#" class="social-btn">▶</a>
        <a href="#" class="social-btn">📷</a>
      </div>
      <p>Built with HTML5 · CSS3 · JS (ES6)</p>
    </div>
  </footer>
  <div class="toast" id="toast"></div>`;

  // Inject before body closes
  document.body.insertAdjacentHTML('afterbegin', navbarHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  // Wire hamburger
  document.getElementById('hamBtn')?.addEventListener('click', () =>
    document.getElementById('mobileMenu')?.classList.add('open'));
  document.getElementById('menuClose')?.addEventListener('click', () =>
    document.getElementById('mobileMenu')?.classList.remove('open'));
}

document.addEventListener('DOMContentLoaded', injectLayout);
