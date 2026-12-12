import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { DESA_INFO } from '../data/desaData';
import { SmartImage } from './SmartImage';

const GMAPS_BALAI_DESA = 'https://maps.app.goo.gl/SAq9nJAw4vsRQVoKA';

function ChevronIcon({ open }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      style={{
        flexShrink: 0,
        transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
        transition: 'transform 0.2s ease',
      }}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

export function Footer() {
  const { footer } = DESA_INFO;
  const [openKey, setOpenKey] = useState(null);

  const toggleSection = (key) => {
    setOpenKey((prev) => (prev === key ? null : key));
  };

  return (
    <footer
      className="footer-root"
      style={{
        background: 'var(--color-secondary)',
        color: '#e5efed',
        paddingTop: 56,
        paddingBottom: 28,
        marginTop: 'auto',
      }}
    >
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand-block">
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
              <span
                style={{
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  background: 'rgba(255, 255, 255, 0.14)',
                  border: '1px solid rgba(255, 255, 255, 0.22)',
                  display: 'grid',
                  placeItems: 'center',
                  overflow: 'hidden',
                  flexShrink: 0,
                }}
              >
                <SmartImage
                  localSrc="/assets/logo/logo-desa.png"
                  fallbackSrc="/assets/logo/logo-desa.png"
                  alt="Logo Desa Bendungan"
                  style={{ width: 32, height: 32, objectFit: 'contain' }}
                />
              </span>
              <div>
                <h3 style={{ margin: 0, color: '#fff', fontSize: 18, lineHeight: 1.25 }}>
                  Desa Bendungan
                </h3>
                <div className="footer-brand-sub-mobile">
                  Kecamatan Gondang · Kabupaten Tulungagung · Jawa Timur
                </div>
              </div>
            </div>
            <p
              className="footer-brand-summary"
              style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: '#c4d8d4' }}
            >
              {footer.summary}
            </p>
          </div>

          <div className="footer-accordion-item">
            <button
              type="button"
              className="footer-accordion-btn"
              aria-expanded={openKey === 'links'}
              onClick={() => toggleSection('links')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                Jelajahi
              </span>
              <ChevronIcon open={openKey === 'links'} />
            </button>
            <h4 className="footer-desktop-heading">TAUTAN INFORMASI</h4>
            <div className={`footer-accordion-panel ${openKey === 'links' ? 'is-open' : ''}`}>
              <ul style={{ listStyle: 'none', padding: 0, margin: 0, fontSize: 13 }}>
                <li>
                  <Link to="/profil-desa" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 36 }}>
                    • Struktur Pemerintahan
                  </Link>
                </li>
                <li>
                  <Link to="/potensi-desa" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 36 }}>
                    • Komoditas &amp; UMKM
                  </Link>
                </li>
                <li>
                  <Link to="/peta-wilayah" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 36 }}>
                    • Peta Geospasial Wilayah
                  </Link>
                </li>
                <li>
                  <Link to="/berita" style={{ display: 'inline-flex', alignItems: 'center', minHeight: 36 }}>
                    • Warta Kegiatan Desa
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-accordion-item">
            <button
              type="button"
              className="footer-accordion-btn"
              aria-expanded={openKey === 'hours'}
              onClick={() => toggleSection('hours')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                Jam Operasional
              </span>
              <ChevronIcon open={openKey === 'hours'} />
            </button>
            <h4 className="footer-desktop-heading">JAM OPERASIONAL KANTOR</h4>
            <div className={`footer-accordion-panel ${openKey === 'hours' ? 'is-open' : ''}`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13 }}>
                {(footer.hours || []).map((item) => (
                  <div key={item.days} style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                    <span style={{ color: '#c4d8d4' }}>{item.days}</span>
                    <strong style={{ color: '#fff' }}>{item.time}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="footer-accordion-item">
            <button
              type="button"
              className="footer-accordion-btn"
              aria-expanded={openKey === 'contact'}
              onClick={() => toggleSection('contact')}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Kontak Desa
              </span>
              <ChevronIcon open={openKey === 'contact'} />
            </button>
            <h4 className="footer-desktop-heading">KONTAK &amp; LAYANAN DESA</h4>
            <div className={`footer-accordion-panel ${openKey === 'contact' ? 'is-open' : ''}`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 8, fontSize: 13, color: '#c4d8d4' }}>
                <div>{footer.plusCode || footer.address}</div>
                <div>
                  <a
                    href={GMAPS_BALAI_DESA}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ minHeight: 'auto', color: '#fff', fontWeight: 600 }}
                  >
                    Lokasi Balai Desa di Google Maps
                  </a>
                </div>
                {footer.phone && (
                  <div>
                    <a href={`tel:${footer.phone.replace(/\s+/g, '')}`} style={{ minHeight: 'auto', color: '#fff' }}>
                      {footer.phone}
                    </a>
                  </div>
                )}
                {footer.email && (
                  <div>
                    <a
                      href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(footer.email)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ minHeight: 'auto', color: '#fff' }}
                    >
                      {footer.email}
                    </a>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div
          className="footer-bottom"
          style={{
            paddingTop: 20,
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            gap: 12,
            fontSize: 12,
            color: '#9fb8b3',
          }}
        >
          <span>© 2026 Pemerintah Desa Bendungan</span>
          <span>Keterbukaan Informasi Publik · Kebijakan Privasi</span>
        </div>
      </div>
    </footer>
  );
}