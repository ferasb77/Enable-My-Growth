import React from 'react';

/* Shared site footer — markup must match nav.js and the inline footers. Styles: /site-chrome.css */
export function GlobalFooter() {
  return (
    <footer className="emg-footer">
    <div className="emg-bound">
      <div className="emg-footer-grid">
        <div className="emg-footer-brand-col">
          <a className="nav-brand" href="/index.html" aria-label="Enable My Growth home">
            <span className="nav-brand-symbol" aria-hidden="true"></span>
            <span className="nav-brand-copy">
              <b>Enable My <span>Growth</span></b>
              <small>Feras Banna</small>
            </span>
          </a>
          <p className="emg-footer-creds">Leadership and capability development programs for organizations across the GCC and MENA.</p>
        </div>

        <div className="emg-footer-col">
          <h4>Programs</h4>
          <ul>
            <li><a href="/capabilities.html">Capabilities</a></li>
            <li><a href="/capabilities.html#assessment">Hogan Workshops</a></li>
            <li><a href="/how-i-work.html">How I Work</a></li>
            <li><a href="/contact.html">Discuss a Program</a></li>
          </ul>
        </div>

        <div className="emg-footer-col">
          <h4>About</h4>
          <ul>
            <li><a href="/about.html">About Feras</a></li>
            <li><a href="/about.html#clients">Clients</a></li>
            <li><a href="/speaking.html">Keynote Speaking</a></li>
          </ul>
        </div>

        <div className="emg-footer-col">
          <h4>Thinking &amp; Writing</h4>
          <ul>
            <li><a href="/ideas.html">Insights</a></li>
            <li><a href="/philosophy.html">Philosophy</a></li>
            <li><a href="/conditions-before-conviction.html">Conditions Before Conviction</a></li>
            <li><a href="/books.html">Books</a></li>
          </ul>
        </div>

        <div className="emg-footer-col">
          <h4>More</h4>
          <ul>
            <li><a href="/tech.html">EMG Technology ↗</a></li>
            <li><a href="/privacy.html">Privacy Notice</a></li>
            <li><a href="/terms.html">Terms</a></li>
          </ul>
        </div>
      </div>

      <div className="emg-footer-bottom">
        <span>&copy; {new Date().getFullYear()} Enable My Growth. All rights reserved.</span>
        <span>Founder-Led Practice &middot; GCC &amp; MENA</span>
      </div>
    </div>
  </footer>
  );
}
