import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { DESA_INFO } from '../data/desaData';
import { POTENSI_LIST } from '../data/potensiData';
import { BERITA_LIST } from '../data/beritaAgendaData';
import { SmartImage } from '../components/SmartImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { InteractiveVillageMap } from '../components/InteractiveVillageMap';

const DEFAULT_HERO_SLIDES = [
  {
    src: '/assets/Persawahan 1.jpg',
    alt: 'Persawahan Desa Bendungan',
  },
  {
    src: '/assets/header/balai-desa.jpg',
    alt: 'Balai Desa Bendungan',
  },
  {
    src: '/assets/Dam paingan.jpg',
    alt: 'Dam Paingan Desa Bendungan',
  },
];

const AUDIENCE_ICONS = {
  masyarakat: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  ),
  pengunjung: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s7-7.4 7-12.5a7 7 0 1 0-14 0C5 14.6 12 22 12 22z" />
      <circle cx="12" cy="9.5" r="2.5" />
    </svg>
  ),
  umkm: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 9l1-5h16l1 5" />
      <path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" />
      <path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8" />
    </svg>
  ),
  pemuda: (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8V6Z" />
    </svg>
  ),
};

export function HomePage() {
  const slides =
    Array.isArray(DESA_INFO.heroSlides) && DESA_INFO.heroSlides.length > 0
      ? DESA_INFO.heroSlides
      : DEFAULT_HERO_SLIDES;

  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slides.length]);

  const activeSlide = slides[slideIndex] || slides[0];
  const featuredPotensi = POTENSI_LIST.filter((item) => item.featured).slice(0, 3);
  const latestBerita = BERITA_LIST.slice(0, 2);

  return (
    <main>
      {/* Hero Banner (full header 100vh, naik ke belakang navbar transparan) */}
      <section
        style={{
          position: 'relative',
          overflow: 'hidden',
          backgroundImage: `linear-gradient(180deg, rgba(16, 44, 49, 0.62) 0%, rgba(16, 44, 49, 0.82) 100%), url("${activeSlide?.src || DESA_INFO.heroImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          color: '#fff',
          minHeight: '100vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          paddingTop: 96,
          paddingBottom: 40,
          transition: 'background-image 0.5s ease',
        }}
      >
        <div className="container" style={{ textAlign: 'center' }}>
          <ScrollReveal>
            <div
              style={{
                display: 'inline-block',
                fontSize: 12,
                fontWeight: 600,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(255,255,255,0.16)',
                border: '1px solid rgba(255,255,255,0.28)',
                marginBottom: 16,
              }}
            >
              {DESA_INFO.eyebrow}
            </div>

            <h1
              style={{
                margin: '0 auto 14px',
                maxWidth: 780,
                fontSize: 'clamp(34px, 5vw, 56px)',
                lineHeight: 1.15,
                fontWeight: 800,
              }}
            >
              {DESA_INFO.heroTitle.includes('Potensinya') ? (
                <>
                  {DESA_INFO.heroTitle.replace('Potensinya', '')}
                  <span style={{ color: '#fcd34d' }}>Potensinya</span>
                </>
              ) : (
                DESA_INFO.heroTitle
              )}
            </h1>

            <p
              style={{
                margin: '0 auto 28px',
                maxWidth: 640,
                fontSize: 16,
                color: 'rgba(255,255,255,0.92)',
              }}
            >
              {DESA_INFO.heroDescription}
            </p>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'center',
                gap: 12,
                marginBottom: 36,
              }}
            >
              <Link to="/potensi-desa" className="btn btn-primary">
                Jelajahi Potensi
              </Link>
              <Link
                to="/peta-wilayah"
                className="btn"
                style={{
                  background: 'rgba(255,255,255,0.14)',
                  borderColor: 'rgba(255,255,255,0.45)',
                  color: '#fff',
                }}
              >
                Buka Peta Wilayah
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger className="stats-grid-4" style={{ textAlign: 'left', marginBottom: 18 }}>
            {DESA_INFO.stats.map((st) => (
              <div
                key={st.label}
                style={{
                  background: 'rgba(13, 36, 40, 0.58)',
                  border: '1px solid rgba(255,255,255,0.18)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px 16px',
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800, lineHeight: 1.2 }}>{st.value}</div>
                <div
                  style={{
                    fontSize: 11,
                    letterSpacing: '0.06em',
                    color: 'rgba(255,255,255,0.78)',
                    marginTop: 4,
                  }}
                >
                  {st.label}
                </div>
              </div>
            ))}
          </ScrollReveal>

          {/* Titik Tiga Bulat Simetris di Bawah Statistik */}
          <div
            role="tablist"
            aria-label="Indikator slide header"
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              marginTop: 8,
            }}
          >
            {slides.slice(0, 3).map((s, idx) => {
              const active = idx === slideIndex;
              const handleSelect = () => setSlideIndex(idx);
              return (
                <span
                  key={`${s.src}-${idx}`}
                  role="tab"
                  tabIndex={0}
                  aria-selected={active}
                  aria-label={`Slide ${idx + 1}`}
                  onClick={handleSelect}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelect();
                    }
                  }}
                  style={{
                    display: 'inline-block',
                    width: 8,
                    height: 8,
                    minWidth: 8,
                    minHeight: 8,
                    maxWidth: 8,
                    maxHeight: 8,
                    flexShrink: 0,
                    lineHeight: 0,
                    fontSize: 0,
                    borderRadius: '50%',
                    cursor: 'pointer',
                    background: active ? '#ffffff' : 'rgba(255, 255, 255, 0.42)',
                    transform: active ? 'scale(1.15)' : 'scale(1)',
                    transition: 'transform 0.2s ease, background 0.2s ease',
                  }}
                />
              );
            })}
          </div>
        </div>
      </section>

      {/* Pintasan Layanan */}
      <section style={{ paddingBlock: '48px' }}>
        <div className="container">
          <ScrollReveal>
            <div className="card" style={{ padding: 20 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--color-primary)',
                  marginBottom: 4,
                }}
              >
                PINTASAN LAYANAN
              </div>
              <h2 style={{ margin: '0 0 20px', fontSize: 24, fontWeight: 700 }}>
                Masuk Sesuai Kebutuhan Anda
              </h2>

              <ScrollReveal stagger className="shortcuts-grid-4">
                {DESA_INFO.quickAudiences.map((item) => (
                  <Link
                    key={item.id}
                    to={item.to}
                    className="card card-hover"
                    style={{
                      padding: '20px 14px',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      textAlign: 'center',
                      gap: 12,
                    }}
                  >
                    <span
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 14,
                        background: 'var(--color-primary-soft)',
                        color: 'var(--color-primary)',
                        display: 'grid',
                        placeItems: 'center',
                        flexShrink: 0,
                      }}
                    >
                      {AUDIENCE_ICONS[item.id] || AUDIENCE_ICONS.masyarakat}
                    </span>
                    <div style={{ fontWeight: 700, fontSize: 15, color: 'var(--color-text)' }}>
                      {item.title}
                    </div>
                  </Link>
                ))}
              </ScrollReveal>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Peta Interaktif Desa */}
      <section style={{ paddingBottom: 56 }}>
        <div className="container">
          <ScrollReveal>
            <div style={{ marginBottom: 18 }}>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                  color: 'var(--color-primary)',
                  marginBottom: 4,
                }}
              >
                PETA DESA
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: 'clamp(24px, 3vw, 30px)', fontWeight: 800 }}>
                Menampilkan Peta Desa Dengan Titik Potensi Desa Bendungan
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>
                Telusuri sebaran UMKM kuliner, perdagangan, kerajinan, serta pertanian &amp; pengairan di Desa Bendungan.
              </p>
            </div>
            <InteractiveVillageMap height={460} />
          </ScrollReveal>
        </div>
      </section>

      {/* Potensi Unggulan */}
      <section style={{ paddingBottom: 56 }}>
        <div className="container">
          <ScrollReveal>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 20,
              }}
            >
              <div>
                <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>
                  Potensi Unggulan Desa Bendungan
                </h2>
                <p style={{ margin: '4px 0 0', fontSize: 14, color: 'var(--color-text-muted)' }}>
                  Komoditas tani, kerajinan tangan, dan UMKM mandiri yang ada di Desa Bendungan.
                </p>
              </div>
              <Link
                to="/potensi-desa"
                style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)' }}
              >
                Lihat Semua Potensi &gt;
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal stagger className="grid-cards-3">
            {featuredPotensi.map((item) => (
              <article
                key={item.id}
                className="card card-hover"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <div style={{ position: 'relative', aspectRatio: '16 / 10', overflow: 'hidden' }}>
                  <SmartImage
                    localSrc={item.localImage}
                    fallbackSrc={item.image}
                    alt={item.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      left: 10,
                      bottom: 10,
                      background: 'rgba(23, 60, 67, 0.85)',
                      color: '#fff',
                      fontSize: 11,
                      fontWeight: 600,
                      padding: '4px 10px',
                      borderRadius: 6,
                    }}
                  >
                    {item.category}
                  </span>
                </div>

                <div
                  style={{
                    padding: 16,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    flex: 1,
                    gap: 12,
                  }}
                >
                  <div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginBottom: 4 }}>
                      📍 {item.dusun}
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>{item.name}</h3>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                      {item.excerpt}
                    </p>
                  </div>

                  <div
                    style={{
                      paddingTop: 10,
                      borderTop: '1px solid var(--color-border)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: 12,
                    }}
                  >
                    <span style={{ color: 'var(--color-text-muted)' }}>{item.category}</span>
                    <Link
                      to={`/potensi-desa/${item.slug}`}
                      style={{ fontWeight: 700, color: 'var(--color-primary)' }}
                    >
                      Detail Potensi →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Kabar & Pengumuman (Rapi & Sejajar) */}
      <section style={{ paddingBottom: 56 }}>
        <div className="container">
          <ScrollReveal>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 20,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 28, fontWeight: 700 }}>Kabar &amp; Pengumuman Desa</h2>
              <Link
                to="/berita"
                style={{ fontSize: 13, fontWeight: 600, color: 'var(--color-primary)' }}
              >
                Arsip Berita →
              </Link>
            </div>
          </ScrollReveal>

          <ScrollReveal
            stagger
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
              gap: 20,
            }}
          >
            {latestBerita.map((b) => (
              <article
                key={b.id}
                className="card card-hover"
                style={{
                  padding: 18,
                  height: '100%',
                  display: 'flex',
                  gap: 16,
                  alignItems: 'stretch',
                }}
              >
                <div
                  style={{
                    width: 128,
                    minHeight: 112,
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    flexShrink: 0,
                  }}
                >
                  <SmartImage
                    localSrc={b.localImage}
                    fallbackSrc={b.image}
                    alt={b.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>

                <div
                  style={{
                    flex: 1,
                    minWidth: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 8,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 12,
                        color: 'var(--color-text-muted)',
                        marginBottom: 6,
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 6,
                      }}
                    >
                      <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>{b.category}</span>
                      <span>·</span>
                      <span>{b.date}</span>
                    </div>

                    <h3
                      style={{
                        margin: '0 0 6px',
                        fontSize: 17,
                        fontWeight: 700,
                        lineHeight: 1.35,
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {b.title}
                    </h3>

                    <p
                      style={{
                        margin: 0,
                        fontSize: 13,
                        lineHeight: 1.55,
                        color: 'var(--color-text-muted)',
                        display: '-webkit-box',
                        WebkitLineClamp: 3,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {b.excerpt}
                    </p>
                  </div>

                  <div>
                    <Link
                      to={`/berita/${b.slug}`}
                      style={{
                        fontSize: 13,
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 4,
                      }}
                    >
                      Baca Selengkapnya →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Contact CTA */}
      <section style={{ paddingBottom: 64 }}>
        <div className="container">
          <ScrollReveal>
            <div
              style={{
                background: 'linear-gradient(120deg, var(--color-secondary) 0%, var(--color-primary) 100%)',
                color: '#fff',
                borderRadius: 'var(--radius-lg)',
                padding: '28px 24px',
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
              }}
            >
              <div style={{ maxWidth: 620 }}>
                <h2 style={{ margin: '0 0 8px', fontSize: 22, fontWeight: 700 }}>
                  {DESA_INFO.contactCta.title}
                </h2>
                <p style={{ margin: 0, fontSize: 13, color: 'rgba(255,255,255,0.88)' }}>
                  {DESA_INFO.contactCta.desc}
                </p>
              </div>
              <Link
                to={DESA_INFO.contactCta.to}
                className="btn"
                style={{ background: '#fff', color: 'var(--color-secondary)' }}
              >
                {DESA_INFO.contactCta.ctaLabel}
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </main>
  );
}