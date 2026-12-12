import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { BERITA_LIST } from '../data/beritaAgendaData';

export function BeritaDetailPage() {
  const { slug } = useParams();
  const berita = BERITA_LIST.find((b) => b.slug === slug) || BERITA_LIST[0];

  const paragraphs = Array.isArray(berita.content) ? berita.content : [berita.content];
  const relatedBerita = BERITA_LIST.filter((b) => b.id !== berita.id).slice(0, 3);

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Berita & Agenda', to: '/berita' },
            { label: berita.category },
            { label: berita.title },
          ]}
        />

        <ScrollReveal>
          <header style={{ marginBottom: 22, maxWidth: 820 }}>
            <h1
              style={{
                margin: '0 0 12px',
                fontSize: 'clamp(26px, 4vw, 38px)',
                fontWeight: 800,
                lineHeight: 1.2,
              }}
            >
              {berita.title}
            </h1>

            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                gap: 10,
                fontSize: 13,
                color: 'var(--color-text-muted)',
              }}
            >
              <span
                style={{
                  width: 30,
                  height: 30,
                  borderRadius: '50%',
                  background: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 800,
                  fontSize: 12,
                }}
              >
                DB
              </span>
              <div>
                <strong style={{ color: 'var(--color-text)' }}>
                  {berita.author || 'Tim Redaksi Desa Bendungan'}
                </strong>{' '}
                · <span>{berita.role || 'Informasi Resmi Desa'}</span> · <span>{berita.date}</span>
              </div>
            </div>
          </header>
        </ScrollReveal>

        <div
          className="detail-berita-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 20,
            alignItems: 'start',
            marginBottom: 48,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0 }}>
            <ScrollReveal>
              <figure className="card" style={{ margin: 0, overflow: 'hidden' }}>
                <SmartImage
                  localSrc={berita.localImage}
                  fallbackSrc={berita.image}
                  alt={berita.title}
                  style={{
                    width: '100%',
                    maxHeight: 440,
                    aspectRatio: '16 / 10',
                    objectFit: 'cover',
                  }}
                />
                {berita.photoCaption && (
                  <figcaption
                    style={{
                      padding: '10px 16px',
                      fontSize: 12,
                      color: 'var(--color-text-muted)',
                      background: 'var(--color-surface-alt)',
                      borderTop: '1px solid var(--color-border)',
                    }}
                  >
                    {berita.photoCaption}
                  </figcaption>
                )}
              </figure>
            </ScrollReveal>

            <ScrollReveal>
              <article className="card" style={{ padding: 22 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: 'var(--color-primary)',
                    marginBottom: 12,
                  }}
                >
                  {berita.category.toUpperCase()} · {berita.date.toUpperCase()}
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                  {paragraphs.map((p, idx) => (
                    <p
                      key={idx}
                      style={{
                        margin: 0,
                        fontSize: 15,
                        lineHeight: 1.78,
                        color: 'var(--color-text)',
                      }}
                    >
                      {p}
                    </p>
                  ))}
                </div>

                {Array.isArray(berita.fokusPoin) && berita.fokusPoin.length > 0 && (
                  <div style={{ marginTop: 22 }}>
                    <h2 style={{ margin: '0 0 12px', fontSize: 17, fontWeight: 700 }}>
                      {berita.fokusTitle || 'Poin Utama Kegiatan'}
                    </h2>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {berita.fokusPoin.map((fp) => (
                        <div
                          key={fp.kode}
                          style={{
                            background: 'var(--color-surface-alt)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-sm)',
                            padding: '12px 14px',
                          }}
                        >
                          <div
                            style={{
                              fontSize: 11,
                              fontWeight: 700,
                              color: 'var(--color-primary)',
                              marginBottom: 2,
                            }}
                          >
                            {fp.kode}
                          </div>
                          <div style={{ fontSize: 14, fontWeight: 700, marginBottom: 4 }}>
                            {fp.judul}
                          </div>
                          <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                            {fp.deskripsi}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {berita.kutipan && (
                  <blockquote
                    style={{
                      margin: '22px 0 0',
                      background: 'var(--color-primary-soft)',
                      borderLeft: '4px solid var(--color-primary)',
                      borderRadius: '0 var(--radius-sm) var(--radius-sm) 0',
                      padding: '14px 16px',
                    }}
                  >
                    <div
                      style={{
                        fontSize: 10,
                        fontWeight: 700,
                        letterSpacing: '0.08em',
                        color: 'var(--color-primary)',
                        marginBottom: 6,
                      }}
                    >
                      {berita.kutipan.label}
                    </div>
                    <p
                      style={{
                        margin: '0 0 6px',
                        fontSize: 14,
                        fontStyle: 'italic',
                        lineHeight: 1.65,
                        color: 'var(--color-text)',
                      }}
                    >
                      {berita.kutipan.teks}
                    </p>
                    {berita.kutipan.sumber && (
                      <footer style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        — {berita.kutipan.sumber}
                      </footer>
                    )}
                  </blockquote>
                )}

                {berita.closingContent && (
                  <p
                    style={{
                      margin: '18px 0 0',
                      fontSize: 15,
                      lineHeight: 1.78,
                      color: 'var(--color-text)',
                    }}
                  >
                    {berita.closingContent}
                  </p>
                )}

                {berita.catatanRedaksi && (
                  <div
                    style={{
                      marginTop: 18,
                      background: 'var(--color-surface-alt)',
                      borderRadius: 'var(--radius-sm)',
                      padding: '10px 14px',
                      fontSize: 12,
                      color: 'var(--color-text-muted)',
                    }}
                  >
                    {berita.catatanRedaksi}
                  </div>
                )}
              </article>
            </ScrollReveal>
          </div>

          <ScrollReveal>
            <aside className="card" style={{ padding: 20, minWidth: 0 }}>
              <h2 style={{ margin: '0 0 14px', fontSize: 16, fontWeight: 700 }}>
                Ringkasan Kegiatan
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 13 }}>
                <div
                  style={{
                    background: 'var(--color-surface-alt)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-text-muted)' }}>
                    TANGGAL
                  </div>
                  <strong style={{ marginTop: 2, display: 'block' }}>{berita.date}</strong>
                </div>

                <div
                  style={{
                    background: 'var(--color-surface-alt)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-text-muted)' }}>
                    LOKASI
                  </div>
                  <strong style={{ marginTop: 2, display: 'block' }}>
                    {berita.location || 'Desa Bendungan'}
                  </strong>
                </div>

                <div
                  style={{
                    background: 'var(--color-surface-alt)',
                    borderRadius: 'var(--radius-sm)',
                    padding: '10px 12px',
                  }}
                >
                  <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--color-text-muted)' }}>
                    KATEGORI
                  </div>
                  <strong style={{ marginTop: 2, display: 'block' }}>{berita.category}</strong>
                </div>
              </div>

              <div style={{ marginTop: 16 }}>
                <Link to="/berita" className="btn btn-secondary" style={{ width: '100%' }}>
                  ← Kembali ke Arsip Berita
                </Link>
              </div>
            </aside>
          </ScrollReveal>
        </div>

        {relatedBerita.length > 0 && (
          <ScrollReveal>
            <section>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'baseline',
                  gap: 12,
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
                      marginBottom: 2,
                    }}
                  >
                    KABAR WARGA &amp; DESA
                  </div>
                  <h2 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>
                    Berita Terkait Lainnya
                  </h2>
                </div>
                <Link
                  to="/berita"
                  style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)' }}
                >
                  Lihat Semua Berita →
                </Link>
              </div>

              <div className="grid-cards-3">
                {relatedBerita.map((item) => (
                  <article
                    key={item.id}
                    className="card card-hover"
                    style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
                  >
                    <SmartImage
                      localSrc={item.localImage}
                      fallbackSrc={item.image}
                      alt={item.title}
                      style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                    />
                    <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: 8,
                          fontSize: 11,
                          marginBottom: 6,
                        }}
                      >
                        <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                          {item.category}
                        </span>
                        <span style={{ color: 'var(--color-text-muted)' }}>{item.date}</span>
                      </div>
                      <h3 style={{ margin: '0 0 10px', fontSize: 15, fontWeight: 700, lineHeight: 1.4 }}>
                        <Link to={`/berita/${item.slug}`}>{item.title}</Link>
                      </h3>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </ScrollReveal>
        )}

        <style>{`
          @media (min-width: 960px) {
            .detail-berita-grid {
              grid-template-columns: 1.75fr 1fr !important;
            }
          }
        `}</style>
      </div>
    </main>
  );
}
