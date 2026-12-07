import React, { useEffect, useState } from 'react';

const NAV_ITEMS = [
  { label: 'Blessings', href: '#scene-scroll-reveal' },
  { label: 'Couple', href: '#scene-couple' },
  { label: 'Date', href: '#scene-date' },
  { label: 'Venue', href: '#scene-venue' },
] as const;

/**
 * Minimalist floating glass pill navigation bar that appears gently after
 * scrolling into the invitation story, keeping the opening temple frame pure.
 */
export const Navbar: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const revealSection = document.getElementById('scene-scroll-reveal');
      if (revealSection) {
        setVisible(revealSection.getBoundingClientRect().top <= 160);
      } else {
        setVisible(window.scrollY > window.innerHeight * 6);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`floating-nav ${visible ? 'floating-nav--visible' : ''}`}
      aria-label="Invitation Navigation"
    >
      <nav className="floating-nav-pill">
        <a href="#top" className="floating-nav-brand" aria-label="Back to top">
          A &amp; S
        </a>
        <span className="floating-nav-sep" aria-hidden="true" />
        <ul className="floating-nav-links">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="floating-nav-link">
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
