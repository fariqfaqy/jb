import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'profile', label: 'Profile' },
  { id: 'publications', label: 'Research & Publications' },
  { id: 'activities', label: 'Activities' },
  { id: 'contact', label: 'Contact' },
];

export default function Header({ activeSection }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="site-container header-inner">
        <a href="#top" className="header-brand" aria-label="Jubakti Anggoro, S.E. Home">
          <span className="header-brand-name">Jubakti Anggoro, S.E.</span>
          <span className="header-brand-meta">UNIVERSITAS DIPONEGORO</span>
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <ul className="nav-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>

      <div className={`mobile-drawer ${mobileOpen ? 'open' : ''}`}>
        <ul
          style={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.85rem',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={handleNavClick}
                style={{
                  display: 'block',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 700,
                  fontSize: '1.02rem',
                  color: activeSection === item.id ? 'var(--accent)' : 'var(--ink)',
                  padding: '0.25rem 0',
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
