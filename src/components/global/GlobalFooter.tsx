import React from 'react';

export function GlobalFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer>
      <div className="footer-inner">
        <div className="footer-brand">
          <span
            aria-hidden="true"
            style={{
              display: 'block',
              width: '54px',
              height: '50px',
              flex: '0 0 54px',
              background: "url('/emg-mobius-hero.png') right center / auto 50px no-repeat",
            }}
          />
          <div>
            <div className="footer-name">
              Enable My <span>Growth</span>
            </div>
            <div className="footer-creds">
              Leadership and capability development programs
              <br />
              for organizations across the GCC and MENA.
            </div>
          </div>
        </div>

        <div className="footer-links-group">
          <div className="footer-col">
            <h4>Programs</h4>
            <ul>
              <li>
                <a href="/capabilities.html">Capabilities</a>
              </li>
              <li>
                <a href="/capabilities.html#assessment">Hogan Workshops</a>
              </li>
              <li>
                <a href="/how-i-work.html">How I Work</a>
              </li>
              <li>
                <a href="/contact.html">Discuss a Program</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>About</h4>
            <ul>
              <li>
                <a href="/about.html">About Feras</a>
              </li>
              <li>
                <a href="/about.html#clients">Clients</a>
              </li>
              <li>
                <a href="/speaking.html">Keynote Speaking</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Thinking &amp; Writing</h4>
            <ul>
              <li>
                <a href="/ideas.html">Insights</a>
              </li>
              <li>
                <a href="/philosophy.html">Philosophy</a>
              </li>
              <li>
                <a href="/conditions-before-conviction.html">Conditions Before Conviction</a>
              </li>
              <li>
                <a href="/books.html">Books</a>
              </li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>EMG Technology</h4>
            <ul>
              <li>
                <a href="/tech.html">Overview</a>
              </li>
              <li>
                <a href="/capability-os.html">CapabilityOS™</a>
              </li>
              <li>
                <a href="/ai-thinking-studio.html">Thinking Studio™</a>
              </li>
              <li>
                <a href="/contextual.html">Contextual™</a>
              </li>
              <li>
                <a href="/phys-valid.html">Phys-Valid™</a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer-copy">
        <span>&copy; {currentYear} Enable My Growth. All rights reserved.</span>
        <span>Founder-Led Practice &middot; GCC &amp; MENA</span>
      </div>
    </footer>
  );
}
