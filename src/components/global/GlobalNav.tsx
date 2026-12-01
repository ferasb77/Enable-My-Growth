'use client';

import React, { useState } from 'react';

interface GlobalNavProps {
  currentPath?: string;
}

export function GlobalNav({ currentPath = 'tech.html' }: GlobalNavProps) {
  const [isOpen, setIsOpen] = useState(false);

  const pages = [
    { href: '/capabilities.html', label: 'Capabilities' },
    { href: '/how-i-work.html', label: 'How I Work' },
    { href: '/about.html', label: 'About' },
    { href: '/ideas.html', label: 'Insights' },
    { href: '/tech.html', label: 'EMG Technology \u2197' },
    { href: '/contact.html', label: 'Discuss a Program', cta: true },
  ];

  return (
    <nav id="site-nav" aria-label="Primary navigation">
      <a className="nav-logo nav-brand" href="/index.html" aria-label="Enable My Growth home">
        <span
          aria-hidden="true"
          style={{
            display: 'block',
            width: '48px',
            height: '42px',
            flex: '0 0 48px',
            background: "url('/emg-mobius-hero.png') right center / auto 42px no-repeat",
          }}
        />
        <span className="nav-brand-copy">
          <b>
            Enable My <span style={{ color: '#C9A96E' }}>Growth</span>
          </b>
          <small>Feras Banna</small>
        </span>
      </a>

      <ul className={'nav-links' + (isOpen ? ' open' : '')} id="nav-links">
        {pages.map((p) => {
          const isActive = currentPath === p.href || currentPath === p.href.slice(1) || (p.href === '/tech.html' && currentPath.includes('tech'));
          const ctaClass = p.cta ? 'nav-cta ' : '';
          const activeClass = isActive ? 'active' : '';
          return (
            <li key={p.href}>
              <a
                href={p.href}
                className={(ctaClass + activeClass).trim()}
              >
                {p.label}
              </a>
            </li>
          );
        })}
      </ul>

      <div className="nav-right">
        <button
          className="nav-toggle"
          id="nav-toggle"
          type="button"
          aria-label="Open menu"
          aria-expanded={isOpen}
          aria-controls="nav-links"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  );
}
