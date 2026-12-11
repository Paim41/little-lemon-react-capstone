import { useState } from 'react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Little Lemon, go to home">
          <img src="/favicon.svg" width="42" height="42" alt="" />
          <span>little lemon<span className="brand-dot">.</span></span>
        </a>
        <button className="menu-toggle" type="button" aria-expanded={isOpen} aria-controls="primary-navigation" onClick={() => setIsOpen((open) => !open)}>
          <span className="sr-only">{isOpen ? 'Close navigation' : 'Open navigation'}</span>
          <span aria-hidden="true">{isOpen ? '✕' : '☰'}</span>
        </button>
        <nav id="primary-navigation" className={`main-nav ${isOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>Our story</a>
          <a href="#experience" onClick={closeMenu}>Experience</a>
          <a className="nav-cta" href="#book" onClick={closeMenu}>Reserve a table <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}
