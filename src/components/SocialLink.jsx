import React, { createElement } from 'react';

export function SocialLink({ href, label, icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-slate-500 transition hover:text-cyan-300 focus:outline-none focus-visible:shadow-focus"
    >
      {createElement(icon, { size: 24 })}
    </a>
  );
}
