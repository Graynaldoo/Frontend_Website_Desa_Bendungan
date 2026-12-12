import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { POTENSI_LIST } from '../data/potensiData';

export function PotensiDetailPage() {
  const { slug } = useParams();
  const item = POTENSI_LIST.find((p) => p.slug === slug) || POTENSI_LIST[0];

  const highlights = item.highlights || [
    {
      title: item.name,
      badge: item.category,
      category: item.dusun,
      desc: item.excerpt,
      footer: item.wilayahLabel || item.dusun,
    },
  ];

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Potensi Desa', to: '/potensi-desa' },
            { label: item.name },
          ]}
        />

        <ScrollReveal>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              gap: 16,
              marginBottom: 22,
            }}
          >
            <div style={{ maxWidth: 740 }}>
              <h1
                style={{
                  margin: '0 0 8px',
                  fontSize: 'clamp(28px, 4vw, 40px)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                }}
              >
                {item.name}
              </h1>
              <p style={{ margin: 0, fontSize: 15, color: 'var(--color-text-muted)' }}>
                {item.excerpt}
              </p>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <Link to="/potensi-desa" className="btn btn-secondary">
                ← Kembali ke Katalog
              </Link>
              <Link to="/peta-wilayah" className="btn btn-primary">
                Lihat di Peta Wilayah
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <figure
            className="card"
            style={{
              position: 'relative',
              margin: '0 0 24px',
              overflow: 'hidden',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <SmartImage
              localSrc={item.localImage}
              fallbackSrc={item.image}
              alt={item.name}
              style={{
                width: '100%',
                maxHeight: 460,
                aspectRatio: '16 / 9',
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                inset: 'auto 0 0 0',
                background: 'linear-gradient(180deg, transparent 0%, rgba(16, 44, 49, 0.84) 100%)',
                color: '#fff',
                padding: '24px 20px 16px',
              }}
            >
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  opacity: 0.88,
                  marginBottom: 2,
                }}
              >
                {item.photoBadge || 'DOKUMENTASI POTENSI DESA'}
              </div>
              <div style={{ fontSize: 14, fontWeight: 700 }}>
                {item.photoCaption || `${item.name} – ${item.dusun}`}
              </div>
            </div>
          </figure>
        </ScrollReveal>

        <div
          className="detail-potensi-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 20,
            alignItems: 'start',
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20, minWidth: 0 }}>
            <ScrollReveal>
              <section className="card" style={{ padding: 22 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: 'var(--color-primary)',
                    marginBottom: 6,
                  }}
                >
                  PROFIL &amp; LATAR BELAKANG
                </div>
                <h2 style={{ margin: '0 0 14px', fontSize: 22, fontWeight: 800 }}>
                  Tentang {item.name}
                </h2>

                <p
                  style={{
                    margin: '0 0 12px',
                    fontSize: 15,
                    lineHeight: 1.75,
                    color: 'var(--color-text)',
                  }}
                >
                  {item.description}
                </p>

                {item.secondaryParagraph && (
                  <p
                    style={{
                      margin: '0 0 16px',
                      fontSize: 15,
                      lineHeight: 1.75,
                      color: 'var(--color-text)',
                    }}
                  >
                    {item.secondaryParagraph}
                  </p>
                )}

                <div
                  style={{
                    background: 'var(--color-surface-alt)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: '14px 16px',
                  }}
                >
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--color-primary)',
                      marginBottom: 4,
                    }}
                  >
                    {item.highlightTitle || 'Catatan Potensi Desa'}
                  </div>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                    {item.highlightDesc || item.excerpt}
                  </p>
                </div>
              </section>
            </ScrollReveal>

            <ScrollReveal>
              <section className="card" style={{ padding: 22 }}>
                <div
                  style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'baseline',
                    gap: 8,
                    marginBottom: 16,
                  }}
                >
                  <div>
                    <div
                      style={{
                        fontSize: 11,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: 'var(--color-primary)',
                        marginBottom: 4,
                      }}
                    >
                      KATALOG PRODUK &amp; POTENSI
                    </div>
                    <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>
                      Ragam Produk Unggulan
                    </h2>
                  </div>
                  <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                    {item.category}
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: 14,
                  }}
                >
                  {highlights.map((h, i) => (
                    <div
                      key={i}
                      style={{
                        background: 'var(--color-surface-alt)',
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: 16,
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <div>
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 8,
                            marginBottom: 10,
                          }}
                        >
                          <span
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: 'var(--color-primary)',
                              background: '#fff',
                              border: '1px solid var(--color-border)',
                              padding: '2px 8px',
                              borderRadius: 999,
                            }}
                          >
                            {h.badge}
                          </span>
                          <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                            {h.category}
                          </span>
                        </div>
                        <h3 style={{ margin: '0 0 6px', fontSize: 15, fontWeight: 700 }}>
                          {h.title}
                        </h3>
                        <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {h.desc}
                        </p>
                      </div>
                      <div
                        style={{
                          fontSize: 11,
                          fontWeight: 600,
                          color: 'var(--color-text-muted)',
                          paddingTop: 8,
                          borderTop: '1px solid var(--color-border)',
                        }}
                      >
                        {h.footer}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <aside className="card" style={{ padding: 20, minWidth: 0 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--color-primary)',
                  marginBottom: 4,
                }}
              >
                LOKASI &amp; AKSESIBILITAS
              </div>
              <h2 style={{ margin: '0 0 14px', fontSize: 18, fontWeight: 700 }}>
                Informasi Wilayah
              </h2>

              <div
                style={{
                  position: 'relative',
                  height: 170,
                  borderRadius: 'var(--radius-md)',
                  overflow: 'hidden',
                  border: '1px solid var(--color-border)',
                  background:
                    item.dusun === 'Dusun Krajan'
                      ? 'linear-gradient(135deg, #d8efe9 0%, #bfe2d8 100%)'
                      : 'linear-gradient(135deg, #e5efe9 0%, #cde3d7 100%)',
                  marginBottom: 14,
                }}
              >
                <div
                  className="map-pin-pulse"
                  style={{
                    position: 'absolute',
                    top: item.dusun === 'Dusun Krajan' ? '34%' : '68%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    background: 'var(--color-primary)',
                    color: '#fff',
                    fontSize: 12,
                    fontWeight: 700,
                    padding: '6px 12px',
                    borderRadius: 999,
                    whiteSpace: 'nowrap',
                  }}
                >
                  📍 {item.wilayahLabel || item.dusun}
                </div>
              </div>

              <dl
                style={{
                  margin: '0 0 16px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                  fontSize: 13,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingBottom: 8,
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>Dusun</span>
                  <strong>{item.dusun}</strong>
                </div>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 8,
                    paddingBottom: 8,
                    borderBottom: '1px solid var(--color-border)',
                  }}
                >
                  <span style={{ color: 'var(--color-text-muted)' }}>Kategori</span>
                  <strong>{item.category}</strong>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                  <span style={{ color: 'var(--color-text-muted)' }}>Alamat / Keterangan</span>
                  <strong>{item.address}</strong>
                </div>
              </dl>

              <Link to="/peta-wilayah" className="btn btn-secondary" style={{ width: '100%' }}>
                Buka Navigasi Peta
              </Link>
            </aside>
          </ScrollReveal>
        </div>

        <style>{`
          @media (min-width: 960px) {
            .detail-potensi-grid {
              grid-template-columns: 1.65fr 1fr !important;
            }
          }
        `}</style>
      </div>
    </main>
  );
}
