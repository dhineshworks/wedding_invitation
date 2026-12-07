import React, { useState } from 'react';

/** Closed Thanjavur carved temple doors that swing open on tap. The tap also starts the music. */
export const TempleDoors: React.FC = () => {
  const [state, setState] = useState<'closed' | 'open' | 'gone'>('closed');
  if (state === 'gone') return null;

  const open = () => {
    setState('open');
    window.setTimeout(() => setState('gone'), 1700);
  };

  return (
    <button type="button" className={`doors ${state}`} onClick={open} aria-label="Open invitation">
      <span className="door left">
        <img src="/images/temple-door-leaf.webp" alt="" className="door-img" />
      </span>
      <span className="door right">
        <img src="/images/temple-door-leaf.webp" alt="" className="door-img door-img--mirror" />
      </span>
      <span className="doors-seal">Tap to open</span>
    </button>
  );
};
