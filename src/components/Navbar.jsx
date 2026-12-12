import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { SmartImage } from './SmartImage';

const NAV_ITEMS = [
  { to: '/', label: 'Beranda' },
  { to: '/profil-desa', label: 'Profil Desa' },
  { to: '/potensi-desa', label: 'Potensi Desa' },
  { to: '/peta-wilayah', label: 'Peta Wilayah' },
  { to: '/berita', label: 'Berita & Agenda' },
  { to: '/kontak', label: 'Kontak' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  const isHomeTop = location.pathname === '/' && !scrolled;

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const headerBg = isHomeTop
    ? 'transparent'
    : scrolled
      ? 'rgba(255, 255, 255, 0.85)'
      : 'var(--color-surface)';

  const textColor = isHomeTop ? '#ffffff' : 'var(--color-text)';
  const mutedColor = isHomeTop ? 'rgba(255, 255, 255, 0.82)' : 'var(--color-text-muted)';
  const activeColor = isHomeTop ? '#ffffff' : 'var(--color-primary)';

  return (
    <header
      style={{
        position: location.pathname === '/' ? 'fixed' : 'sticky',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        background: headerBg,
        backdropFilter: !isHomeTop && scrolled ? 'blur(12px)' : 'none',
        WebkitBackdropFilter: !isHomeTop && scrolled ? 'blur(12px)' : 'none',
        borderBottom: isHomeTop
          ? '1px solid rgba(255, 255, 255, 0.14)'
          : '1px solid var(--color-border)',
        boxShadow: !isHomeTop && scrolled ? '0 6px 20px rgba(23, 60, 67, 0.06)' : 'none',
        transition: 'background 0.22s ease, backdrop-filter 0.22s ease, color 0.22s ease',
      }}
    >
      <div
        className="container"
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          minHeight: 72,
          gap: 12,
        }}
      >
        <Link
          to="/"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            minWidth: 0,
            color: textColor,
          }}
        >
          <SmartImage
            localSrc="/assets/logo/logo-desa.png"
            fallbackSrc="/assets/logo/logo-desa.png"
            alt="Logo Desa Bendungan"
            style={{ width: 34, height: 34, objectFit: 'contain', flexShrink: 0 }}
          />
          <span style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
            <strong style={{ fontSize: 15, letterSpacing: '0.02em', lineHeight: 1.2, color: textColor }}>
              BENDUNGAN
            </strong>
            <span style={{ fontSize: 11, color: mutedColor, lineHeight: 1.2 }}>
              Informasi &amp; Potensi Desa
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Navigasi Utama"
          className="desktop-nav"
          style={{ display: 'none', alignItems: 'center', gap: 22 }}
        >
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              style={({ isActive }) => ({
                display: 'inline-flex',
                alignItems: 'center',
                fontSize: 14,
                fontWeight: isActive ? 700 : 500,
                color: isActive ? activeColor : textColor,
                borderBottom: isActive
                  ? `2px solid ${activeColor}`
                  : '2px solid transparent',
                paddingBlock: 6,
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="desktop-nav" style={{ display: 'none' }}>
          <Link
            to="/admin/login"
            className="btn btn-primary"
            style={
              isHomeTop
                ? {
                    background: 'rgba(15, 110, 92, 0.92)',
                    borderColor: 'rgba(255, 255, 255, 0.35)',
                    color: '#fff',
                  }
                : undefined
            }
          >
            Masuk Portal Admin
          </Link>
        </div>

        {/* Mobile Drawer Trigger */}
        <button
          type="button"
          className="mobile-menu-btn btn btn-secondary"
          aria-expanded={menuOpen}
          aria-controls="mobile-drawer"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          onClick={() => setMenuOpen((prev) => !prev)}
          style={{ paddingInline: 12 }}
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-drawer"
          style={{
            borderTop: '1px solid var(--color-border)',
            background: 'var(--color-surface)',
            color: 'var(--color-text)',
            padding: '12px 16px 20px',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                style={({ isActive }) => ({
                  display: 'flex',
                  alignItems: 'center',
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  fontWeight: isActive ? 700 : 500,
                  background: isActive ? 'var(--color-primary-soft)' : 'transparent',
                  color: isActive ? 'var(--color-primary)' : 'var(--color-text)',
                })}
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/admin/login"
              className="btn btn-primary"
              style={{ marginTop: 8, width: '100%' }}
            >
              Masuk Portal Admin
            </Link>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) {
          .desktop-nav { display: flex !important; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
    </header>
  );
}