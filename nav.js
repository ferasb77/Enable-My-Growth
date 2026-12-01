/* Shared navigation and footer for Enable My Growth — identity-aligned build. */
(function () {

  const pages = [
    { href: 'capabilities.html', label: 'Capabilities' },
    { href: 'how-i-work.html',   label: 'How I Work' },
    { href: 'about.html',        label: 'About' },
    { href: 'ideas.html',        label: 'Insights' },
    { href: 'tech.html',         label: 'EMG Technology \u2197', tech: true },
    { href: 'contact.html',      label: 'Discuss a Program', cta: true },
  ];

  const current      = location.pathname.split('/').pop() || 'index.html';
  const insightPages = current === 'ideas.html' || current.startsWith('essay-');
  const techPages    = current === 'tech.html' || current === 'ai-thinking-studio.html' || current === 'contextual.html' || current === 'capability-os.html' || current === 'phys-valid.html';

  /* Approved dimensional Möbius, cropped responsively from the brand hero asset. */
  const symbolSVG = `<span aria-hidden="true" style="display:block;width:48px;height:42px;flex:0 0 48px;background:url('emg-mobius-hero.png') right center / auto 42px no-repeat;"></span>`;

  const navHTML = `
  <nav id="site-nav" aria-label="Primary navigation">
    <a class="nav-logo nav-brand" href="index.html" aria-label="Enable My Growth home">
      ${symbolSVG}
      <span class="nav-brand-copy">
        <b>Enable My <span style="color:#C9A96E;">Growth</span></b>
        <small>Feras Banna</small>
      </span>
    </a>
    <ul class="nav-links" id="nav-links">
      ${pages.map(p => {
        const active = current === p.href || 
                       (p.href === 'ideas.html' && insightPages) || 
                       (p.href === 'tech.html' && techPages);
        const techStyle = p.tech ? ' style="font-size:.68em;letter-spacing:.14em;opacity:.75;"' : '';
        return `<li><a href="${p.href}"${techStyle} class="${p.cta ? 'nav-cta ' : ''}${active ? 'active' : ''}">${p.label}</a></li>`;
      }).join('')}
    </ul>
    <div class="nav-right">
      <a href="contact.html" class="nav-cta-mobile btn btn-gold" style="display:none;">Discuss a Program</a>
      <button class="nav-toggle" id="nav-toggle" type="button"
        aria-label="Open menu" aria-expanded="false" aria-controls="nav-links">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>`;

  /* Use the same approved dimensional mark in the footer lockup. */
  const footerSymbol = `<span aria-hidden="true" style="display:block;width:54px;height:50px;flex:0 0 54px;background:url('emg-mobius-hero.png') right center / auto 50px no-repeat;"></span>`;

  const footerHTML = `
  <footer>
    <div class="footer-inner">
      <div class="footer-brand">
        ${footerSymbol}
        <div>
          <div class="footer-name">Enable My <span>Growth</span></div>
          <div class="footer-creds">Leadership and capability development programs<br/>for organizations across the GCC and MENA.</div>
        </div>
      </div>
      <div class="footer-links-group">
        <div class="footer-col">
          <h4>Programs</h4>
          <ul>
            <li><a href="capabilities.html">Capabilities</a></li>
            <li><a href="capabilities.html#assessment">Hogan Workshops</a></li>
            <li><a href="how-i-work.html">How I Work</a></li>
            <li><a href="contact.html">Discuss a Program</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>About</h4>
          <ul>
            <li><a href="about.html">About Feras</a></li>
            <li><a href="about.html#clients">Clients</a></li>
            <li><a href="speaking.html">Keynote Speaking</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>Thinking &amp; Writing</h4>
          <ul>
            <li><a href="ideas.html">Insights</a></li>
            <li><a href="philosophy.html">Philosophy</a></li>
            <li><a href="conditions-before-conviction.html">Conditions Before Conviction</a></li>
            <li><a href="books.html">Books</a></li>
          </ul>
        </div>
        <div class="footer-col">
          <h4>More</h4>
          <ul>
            <li><a href="tech.html">EMG Technology &#8599;</a></li>
            <li><a href="privacy.html">Privacy</a></li>
            <li><a href="terms.html">Terms</a></li>
          </ul>
        </div>
      </div>
    </div>
    <div class="footer-copy">
      <span>&copy; ${new Date().getFullYear()} Enable My Growth. All rights reserved.</span>
      <span>Founder-Led Practice &middot; GCC &amp; MENA</span>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', navHTML);
  document.body.insertAdjacentHTML('beforeend', footerHTML);

  /* Mobile CTA visibility */
  const mobileCta = document.querySelector('.nav-cta-mobile');
  function updateMobileCta() {
    if (mobileCta) {
      mobileCta.style.display = window.innerWidth <= 900 ? 'inline-block' : 'none';
    }
  }
  updateMobileCta();
  window.addEventListener('resize', updateMobileCta);

  /* Hamburger toggle */
  const toggle = document.getElementById('nav-toggle');
  const links  = document.getElementById('nav-links');
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  /* Close mobile menu on link click */
  links.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* Dynamic scroll styling */
  const siteNav = document.getElementById('site-nav');
  function handleNavScroll() {
    if (siteNav) {
      if (window.scrollY > 30) {
        siteNav.classList.add('nav-scrolled');
      } else {
        siteNav.classList.remove('nav-scrolled');
      }
    }
  }
  window.addEventListener('scroll', handleNavScroll, { passive: true });
  handleNavScroll();

})();
