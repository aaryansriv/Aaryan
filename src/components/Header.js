'use client';

import { useState, useEffect } from 'react';

export default function Header() {
  const [isDark, setIsDark] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('portfolio-theme');
    const shouldBeDark = saved ? saved === 'dark' : true;
    setIsDark(shouldBeDark);
    document.body.classList.toggle('dark-mode', shouldBeDark);
    document.documentElement.classList.toggle('dark-mode', shouldBeDark);
  }, []);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    document.body.classList.toggle('dark-mode', next);
    document.documentElement.classList.toggle('dark-mode', next);
    localStorage.setItem('portfolio-theme', next ? 'dark' : 'light');
  };

  return (
    <header className="bar">
      <div />

      <div className="bar-right">
        <div className="chip">
          <i className="live" style={{ '--c': '#34D399' }}></i>
          <span>400 visitors</span>
        </div>

        <button
          className="chip theme-toggle"
          id="themeToggle"
          onClick={toggleTheme}
          aria-label={isDark ? 'Switch to Day mode' : 'Switch to Night mode'}
        >
          <span>{isDark ? '☀️' : '🌙'}</span> {isDark ? 'Day' : 'Night'}
        </button>
      </div>
    </header>
  );
}
