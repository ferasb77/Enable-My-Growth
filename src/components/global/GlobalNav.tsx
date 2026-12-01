'use client';

import React, { useState } from 'react';

/* Shared site header — markup must match nav.js and the inline headers. Styles: /site-chrome.css */
export function GlobalNav(_props: { currentPath?: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav id="site-nav" className="emg-chrome" aria-label="Primary navigation">
    <a className="nav-brand" href="/index.html" aria-label="Enable My Growth home">
      <span className="nav-brand-symbol" aria-hidden="true"></span>
      <span className="nav-brand-copy">
        <b>Enable My <span>Growth</span></b>
        <small>Feras Banna</small>
      </span>
    </a>

    <ul className={'nav-center-links' + (isOpen ? ' open' : '')} id="nav-links">
      <li><a href="/capabilities.html">Capabilities</a></li>
      <li><a href="/how-i-work.html">How I Work</a></li>
      <li><a href="/about.html">About</a></li>
      <li><a href="/ideas.html">Insights</a></li>
      <li className="v3-nav-tech-item"><a href="/tech.html" className="v3-nav-tech">EMG Technology <span aria-hidden="true">↗</span></a></li>
      <li className="nav-cta-item"><a href="/contact.html">Discuss a Program</a></li>
    </ul>

    <div className="nav-right-actions">
      <a href="/tech.html" className="v3-nav-tech v3-nav-tech-desktop active">EMG Technology <span aria-hidden="true">↗</span></a>
      <a href="/contact.html" className="btn-nav-cta">Discuss a Program</a>
      <button className="nav-mobile-toggle" id="nav-toggle" type="button" aria-label={isOpen ? 'Close menu' : 'Open menu'} onClick={() => setIsOpen(!isOpen)} aria-expanded={isOpen} aria-controls="nav-links">
        <span></span><span></span><span></span>
      </button>
    </div>
  </nav>
  );
}
