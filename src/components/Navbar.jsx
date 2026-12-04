import React, { useState } from 'react';
import { Menu, X, Lock, ArrowLeft } from 'lucide-react';

export default function Navbar({ brandName, isAdminView, onToggleAdmin }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
    { label: 'Certifications', href: '#certifications' },
    { label: 'Resume', href: '#resume' },
    { label: 'Skills', href: '#skills' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar">
      <div className="container nav-inner">
        <a
          href="#home"
          className="nav-brand"
          onClick={() => {
            if (isAdminView) onToggleAdmin(false);
            setMenuOpen(false);
          }}
        >
          <span>{brandName || 'Your Name'}</span>
          <span className="nav-dot" aria-hidden="true"></span>
        </a>

        {!isAdminView ? (
          <>
            <nav>
              <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
                {navItems.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      className="nav-link"
                      onClick={handleLinkClick}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                <li>
                  <button
                    type="button"
                    className="nav-admin-btn"
                    onClick={() => {
                      setMenuOpen(false);
                      onToggleAdmin(true);
                    }}
                  >
                    <Lock size={14} />
                    <span>Admin</span>
                  </button>
                </li>
              </ul>
            </nav>

            <button
              type="button"
              className="mobile-menu-btn"
              aria-label="Toggle Menu"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </>
        ) : (
          <button
            type="button"
            className="nav-admin-btn"
            onClick={() => onToggleAdmin(false)}
          >
            <ArrowLeft size={14} />
            <span>Back to Portfolio</span>
          </button>
        )}
      </div>
    </header>
  );
}
