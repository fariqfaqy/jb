import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import portraitImg from '../assets/jubakti-profile.jpg';

const NAV_ITEMS = [
  { id: 'profile', label: 'Profile' },
  { id: 'publications', label: 'Research & Publications' },
  { id: 'activities', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > 900) setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a
          href="#top"
          className="header-brand"
          aria-label="Jubakti Anggoro, S.E. Home"
          onClick={handleNavClick}
        >
          <span className="header-avatar">
            <img src={portraitImg} alt="" className="header-avatar-img" />
          </span>
          <span className="header-brand-text">
            <span className="header-brand-name">Jubakti Anggoro, S.E.</span>
            <span className="header-brand-meta">UNIVERSITAS DIPONEGORO</span>
          </span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} className="nav-item">
                  <a
                    href={`#${item.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={`nav-link ${isActive ? 'active' : ''}`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="header-active-indicator"
                        className="nav-active-pill"
                        transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      />
                    )}
                    <span className="nav-link-label">{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <button
          type="button"
          className={`mobile-menu-btn ${mobileOpen ? 'is-open' : ''}`}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          <span className="hamburger-lines" aria-hidden="true">
            <span className="hamburger-line hamburger-line-top" />
            <span className="hamburger-line hamburger-line-mid" />
            <span className="hamburger-line hamburger-line-bot" />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              className="mobile-drawer-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              aria-hidden="true"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              className="mobile-drawer"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <ul className="mobile-nav-list">
                {NAV_ITEMS.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <li key={item.id}>
                      <a
                        href={`#${item.id}`}
                        aria-current={isActive ? 'location' : undefined}
                        onClick={handleNavClick}
                        className={`mobile-nav-link ${isActive ? 'active' : ''}`}
                      >
                        <span>{item.label}</span>
                        {isActive && <span className="mobile-active-dot" aria-hidden="true" />}
                      </a>
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
