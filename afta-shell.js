/* afta-shell.js – injects nav + footer into every page */

const PAGES = [
  { label: 'Home',        href: 'index.html' },
  { label: 'About Us',    href: 'about.html' },
  { label: 'Programs',    href: 'programs.html' },
  { label: 'Projects',    href: 'projects.html' },
  { label: 'Events',      href: 'events.html' },
  { label: 'Blog',        href: 'blog.html' },
  { label: 'Get Involved',href: 'involved.html' },
  { label: 'Contact',     href: 'contact.html' },
];

function buildNav() {
  const current = location.pathname.split('/').pop() || 'index.html';
  const left  = PAGES.slice(0, 4);
  const right = PAGES.slice(4);

  const link = (p) =>
    `<a href="${p.href}" class="${current === p.href ? 'active' : ''}">${p.label}</a>`;

  document.body.insertAdjacentHTML('afterbegin', `
    <div class="nav-rainbow-bar"></div>
    <nav>
      <div class="nav-inner">
        <div class="nav-left">${left.map(link).join('')}</div>
        <a href="index.html" class="nav-logo rainbow-text">AFTA</a>
        <div class="nav-right">${right.map(link).join('')}</div>
      </div>
    </nav>
  `);
}

function buildFooter() {
  document.body.insertAdjacentHTML('beforeend', `
    <footer>
      <div class="footer-rainbow"></div>
      <div class="footer-inner">
        <div>
          <div class="footer-brand-logo rainbow-text">AFTA</div>
          <p class="footer-brand-desc">Empowering Africa's Talents for Transformational Impact. A pan-African youth organization operating across 12 countries.</p>
          <div class="newsletter-row">
            <input class="newsletter-input" type="email" placeholder="Your email address">
            <button class="newsletter-btn">SUBSCRIBE</button>
          </div>
        </div>
        <div class="footer-col">
          <h4>Organization</h4>
          <a href="about.html">About AFTA</a>
          <a href="about.html#leadership">Leadership</a>
          <a href="index.html#impact">Our Impact</a>
          <a href="projects.html">Projects</a>
        </div>
        <div class="footer-col">
          <h4>Programs</h4>
          <a href="programs.html">Career Guidance</a>
          <a href="programs.html">Leadership</a>
          <a href="programs.html">Public Speaking</a>
          <a href="programs.html">Youth Union</a>
        </div>
        <div class="footer-col">
          <h4>Connect</h4>
          <a href="events.html">Events</a>
          <a href="blog.html">Blog</a>
          <a href="involved.html">Get Involved</a>
          <a href="contact.html">Contact</a>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Africa Talents Association (AFTA). All Rights Reserved.</span>
        <span>Privacy Policy &nbsp;·&nbsp; Terms of Use &nbsp;·&nbsp; Cookie Policy</span>
      </div>
    </footer>
  `);
}

document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  buildFooter();
});
