import React from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { PROFIL_DESA } from '../data/profilData';

export function ProfilDesaPage() {
  const { strukturPemerintahan, dataWilayah, lembagaKemasyarakatan, petaWilayahRingkas } =
    PROFIL_DESA;

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Profil Desa' },
          ]}
        />

        <ScrollReveal>
          <div
            style={{
              background: 'var(--color-surface-alt)',
              borderBottom: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-lg)',
              padding: '24px 20px',
              marginBottom: 28,
            }}
          >
            <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800 }}>
              Profil Desa Bendungan
            </h1>
            <p style={{ margin: 0, maxWidth: 680, color: 'var(--color-text-muted)' }}>
              {PROFIL_DESA.subtitle}
            </p>
          </div>
        </ScrollReveal>

        {/* 1. Sejarah Desa & Data Wilayah */}
        <ScrollReveal>
          <section
            className="profil-top-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: 24,
              alignItems: 'start',
              marginBottom: 56,
            }}
          >
            <div>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--color-primary)',
                  marginBottom: 6,
                }}
              >
                {PROFIL_DESA.eyebrow}
              </div>
              <h2 style={{ margin: '0 0 16px', fontSize: 28, fontWeight: 800 }}>
                {PROFIL_DESA.title}
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {PROFIL_DESA.sejarahParagraphs.map((para, idx) => (
                  <p
                    key={idx}
                    style={{
                      margin: 0,
                      fontSize: 15,
                      lineHeight: 1.75,
                      color: 'var(--color-text)',
                    }}
                  >
                    {para}
                  </p>
                ))}
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
                  gap: 14,
                  marginTop: 22,
                }}
              >
                {PROFIL_DESA.sejarahPhotos.map((ph, idx) => {
                  const isDamPaingan =
                    idx === 1 || /dam\s*paingan/i.test(ph.caption || '');
                  const fotoSrc = isDamPaingan
                    ? '/assets/Dam paingan.jpg'
                    : '/assets/Persawahan 1.jpg';

                  return (
                    <figure
                      key={ph.id || idx}
                      className="card card-hover"
                      style={{ margin: 0, overflow: 'hidden' }}
                    >
                      <SmartImage
                        localSrc={fotoSrc}
                        fallbackSrc={fotoSrc}
                        alt={ph.caption}
                        style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                      />
                      <figcaption
                        style={{
                          padding: '8px 12px',
                          fontSize: 12,
                          fontWeight: 600,
                          color: 'var(--color-text-muted)',
                        }}
                      >
                        {ph.caption}
                      </figcaption>
                    </figure>
                  );
                })}
              </div>
            </div>

            <aside className="card" style={{ padding: 20 }}>
              <h3 style={{ margin: '0 0 2px', fontSize: 18, fontWeight: 700 }}>Data Wilayah</h3>
              <p style={{ margin: '0 0 16px', fontSize: 12, color: 'var(--color-text-muted)' }}>
                Parameter Geografis Desa
              </p>

              <div
                style={{
                  background: 'var(--color-surface-alt)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                  marginBottom: 12,
                  fontSize: 14,
                }}
              >
                <span>Luas Wilayah</span>
                <strong>{dataWilayah.luasWilayah}</strong>
              </div>

              <div
                style={{
                  background: 'var(--color-surface-alt)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px',
                  marginBottom: 12,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: 14,
                    marginBottom: 8,
                  }}
                >
                  <span>Pembagian Dusun</span>
                  <strong>2 Dusun</strong>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
                  {dataWilayah.pembagianDusun.map((d) => (
                    <span
                      key={d}
                      style={{
                        background: '#fff',
                        border: '1px solid var(--color-border)',
                        borderRadius: 6,
                        padding: '4px 10px',
                        fontSize: 12,
                        fontWeight: 600,
                      }}
                    >
                      {d}
                    </span>
                  ))}
                </div>
              </div>

              <div
                style={{
                  background: 'var(--color-surface-alt)',
                  borderRadius: 'var(--radius-sm)',
                  padding: '12px 14px',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>
                  Batas Administrasi Wilayah
                </div>
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                    gap: 8,
                  }}
                >
                  {dataWilayah.batasWilayah.map((b) => (
                    <div
                      key={b.arah}
                      style={{
                        background: '#fff',
                        border: '1px solid var(--color-border)',
                        borderRadius: 8,
                        padding: 10,
                        fontSize: 12,
                      }}
                    >
                      <div style={{ fontWeight: 700, color: 'var(--color-text-muted)' }}>
                        {b.arah}:
                      </div>
                      <div style={{ marginTop: 2 }}>{b.keterangan}</div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </section>
        </ScrollReveal>

        {/* 2. Visi & Misi */}
        <ScrollReveal>
          <section style={{ marginBottom: 56 }}>
            <div style={{ textAlign: 'center', maxWidth: 680, margin: '0 auto 24px' }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--color-primary)',
                  marginBottom: 4,
                }}
              >
                ARAH PEMBANGUNAN JANGKA PANJANG
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 800 }}>
                Visi &amp; Misi Desa Bendungan
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>
                Landasan terpadu perencanaan program kerja, alokasi anggaran, dan pelayanan
                kemasyarakatan berkelanjutan.
              </p>
            </div>

            <div
              style={{
                background:
                  'linear-gradient(120deg, var(--color-secondary) 0%, var(--color-primary) 100%)',
                color: '#fff',
                borderRadius: 'var(--radius-lg)',
                padding: '22px 24px',
                marginBottom: 20,
                textAlign: 'center',
              }}
            >
              <div
                style={{
                  fontSize: 11,
                  letterSpacing: '0.08em',
                  opacity: 0.85,
                  marginBottom: 4,
                }}
              >
                VISI PEMBANGUNAN DESA
              </div>
              <div style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: 800 }}>
                “{PROFIL_DESA.visi}”
              </div>
            </div>

            <ScrollReveal stagger className="grid-cols-4">
              {PROFIL_DESA.misi.map((m) => (
                <article key={m.kode} className="card card-hover" style={{ padding: 18 }}>
                  <span
                    style={{
                      display: 'inline-block',
                      background: 'var(--color-primary-soft)',
                      color: 'var(--color-primary)',
                      fontSize: 11,
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: 6,
                      marginBottom: 10,
                    }}
                  >
                    {m.kode}
                  </span>
                  <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700 }}>{m.judul}</h3>
                  <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                    {m.deskripsi}
                  </p>
                </article>
              ))}
            </ScrollReveal>
          </section>
        </ScrollReveal>

        {/* 3. Bagan Struktur Pemerintah Desa */}
        <ScrollReveal>
          <section style={{ marginBottom: 56 }}>
            <div style={{ marginBottom: 20 }}>
              <div
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: 'var(--color-primary)',
                  marginBottom: 4,
                }}
              >
                APARATUR &amp; TATA KERJA DESA
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 800 }}>
                Bagan Struktur Pemerintah Desa
              </h2>
              <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>
                Struktur Organisasi &amp; Tata Kerja (SOTK) Pemerintah Desa Bendungan dalam
                penyelenggaraan tata pamong publik terpadu.
              </p>
            </div>

            <div className="card" style={{ padding: 20 }}>
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  gap: 16,
                  marginBottom: 24,
                }}
              >
                <div
                  style={{
                    width: '100%',
                    maxWidth: 320,
                    background:
                      'linear-gradient(145deg, var(--color-primary) 0%, var(--color-secondary) 100%)',
                    color: '#fff',
                    borderRadius: 'var(--radius-lg)',
                    padding: 20,
                    textAlign: 'center',
                  }}
                >
                  <SmartImage
                    localSrc={strukturPemerintahan.kepalaDesa.localSrc}
                    fallbackSrc={strukturPemerintahan.kepalaDesa.fallbackSrc}
                    alt={strukturPemerintahan.kepalaDesa.nama}
                    style={{
                      width: 76,
                      height: 76,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      margin: '0 auto 10px',
                      border: '3px solid rgba(255,255,255,0.65)',
                    }}
                  />
                  <div style={{ fontSize: 12, opacity: 0.9 }}>
                    {strukturPemerintahan.kepalaDesa.badge}
                  </div>
                  <div style={{ fontSize: 17, fontWeight: 800, marginBottom: 6 }}>
                    {strukturPemerintahan.kepalaDesa.jabatan}
                  </div>
                  <div
                    style={{
                      display: 'inline-block',
                      background: 'rgba(255,255,255,0.18)',
                      borderRadius: 999,
                      padding: '3px 12px',
                      fontSize: 12,
                      fontWeight: 700,
                      marginBottom: 8,
                    }}
                  >
                    {strukturPemerintahan.kepalaDesa.nama}
                  </div>
                  <p style={{ margin: 0, fontSize: 12, opacity: 0.9 }}>
                    {strukturPemerintahan.kepalaDesa.tugas}
                  </p>
                </div>

                <div
                  className="card"
                  style={{
                    width: '100%',
                    maxWidth: 300,
                    padding: 18,
                    textAlign: 'center',
                    background: 'var(--color-surface-alt)',
                  }}
                >
                  <SmartImage
                    localSrc={strukturPemerintahan.sekretarisDesa.localSrc}
                    fallbackSrc={strukturPemerintahan.sekretarisDesa.fallbackSrc}
                    alt={strukturPemerintahan.sekretarisDesa.nama}
                    style={{
                      width: 68,
                      height: 68,
                      borderRadius: '50%',
                      objectFit: 'cover',
                      margin: '0 auto 8px',
                      border: '2px solid var(--color-border)',
                    }}
                  />
                  <div style={{ fontSize: 16, fontWeight: 800 }}>
                    {strukturPemerintahan.sekretarisDesa.jabatan}
                  </div>
                  <div
                    style={{
                      display: 'inline-block',
                      background: '#fff',
                      border: '1px solid var(--color-border)',
                      borderRadius: 999,
                      padding: '2px 10px',
                      fontSize: 11,
                      fontWeight: 700,
                      marginBlock: 6,
                    }}
                  >
                    {strukturPemerintahan.sekretarisDesa.nama}
                  </div>
                  <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-muted)' }}>
                    {strukturPemerintahan.sekretarisDesa.tugas}
                  </p>
                </div>
              </div>

              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                  gap: 16,
                  marginBottom: 20,
                }}
              >
                <div
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 16,
                  }}
                >
                  <h3 style={{ margin: '0 0 2px', fontSize: 16 }}>Unsur Staf Sekretariat (Kaur)</h3>
                  <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--color-text-muted)' }}>
                    Membantu operasional dan tata usaha administrasi desa
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                      gap: 10,
                    }}
                  >
                    {strukturPemerintahan.kaur.map((item) => (
                      <div
                        key={item.jabatan}
                        style={{
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-sm)',
                          padding: 12,
                          textAlign: 'center',
                        }}
                      >
                        <SmartImage
                          localSrc={item.localSrc}
                          fallbackSrc={item.fallbackSrc}
                          alt={item.nama}
                          style={{
                            width: 56,
                            height: 56,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            margin: '0 auto 8px',
                          }}
                        />
                        <div style={{ fontSize: 13, fontWeight: 700 }}>{item.jabatan}</div>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: 'var(--color-primary)',
                            marginBlock: 4,
                          }}
                        >
                          {item.nama}
                        </div>
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-muted)' }}>
                          {item.tugas}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-md)',
                    padding: 16,
                  }}
                >
                  <h3 style={{ margin: '0 0 2px', fontSize: 16 }}>Pelaksana Teknis Lapangan (Kasi)</h3>
                  <p style={{ margin: '0 0 12px', fontSize: 12, color: 'var(--color-text-muted)' }}>
                    Operasional program sektoral dan pelayanan warga
                  </p>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
                      gap: 10,
                    }}
                  >
                    {strukturPemerintahan.kasi.map((item) => (
                      <div
                        key={item.jabatan}
                        style={{
                          border: '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-sm)',
                          padding: 12,
                          textAlign: 'center',
                        }}
                      >
                        <SmartImage
                          localSrc={item.localSrc}
                          fallbackSrc={item.fallbackSrc}
                          alt={item.nama}
                          style={{
                            width: 56,
                            height: 56,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            margin: '0 auto 8px',
                          }}
                        />
                        <div style={{ fontSize: 13, fontWeight: 700 }}>{item.jabatan}</div>
                        <div
                          style={{
                            fontSize: 11,
                            fontWeight: 700,
                            color: 'var(--color-primary)',
                            marginBlock: 4,
                          }}
                        >
                          {item.nama}
                        </div>
                        <p style={{ margin: 0, fontSize: 11, color: 'var(--color-text-muted)' }}>
                          {item.tugas}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div
                style={{
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: 16,
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: 16 }}>Pelaksana Kewilayahan (Kepala Dusun)</h3>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      background: 'var(--color-primary-soft)',
                      color: 'var(--color-primary)',
                      padding: '3px 10px',
                      borderRadius: 999,
                    }}
                  >
                    2 Wilayah Dusun
                  </span>
                </div>

                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: 12,
                  }}
                >
                  {strukturPemerintahan.kasun.map((k) => (
                    <div
                      key={k.jabatan}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 12,
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-sm)',
                        padding: 12,
                      }}
                    >
                      <SmartImage
                        localSrc={k.localSrc}
                        fallbackSrc={k.fallbackSrc}
                        alt={k.nama}
                        style={{
                          width: 52,
                          height: 52,
                          borderRadius: '50%',
                          objectFit: 'cover',
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700 }}>{k.jabatan}</div>
                        <span
                          style={{
                            display: 'inline-block',
                            marginTop: 4,
                            fontSize: 11,
                            fontWeight: 700,
                            background: 'var(--color-surface-alt)',
                            padding: '2px 8px',
                            borderRadius: 6,
                          }}
                        >
                          {k.nama}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>

        {/* 4. Lembaga Kemasyarakatan Desa */}
        <ScrollReveal>
          <section style={{ marginBottom: 56 }}>
            <div
              style={{
                fontSize: 11,
                fontWeight: 700,
                letterSpacing: '0.08em',
                color: 'var(--color-primary)',
                marginBottom: 4,
              }}
            >
              TATA KELOLA DESA
            </div>
            <h2 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 800 }}>
              Lembaga Kemasyarakatan Desa
            </h2>
            <p style={{ margin: '0 0 20px', fontSize: 14, color: 'var(--color-text-muted)' }}>
              Unsur kolaboratif penunjang penyelenggaraan pembangunan dan pemberdayaan masyarakat Desa
              Bendungan.
            </p>

            <ScrollReveal stagger className="grid-cols-4">
              {lembagaKemasyarakatan.map((lem) => (
                <article
                  key={lem.nama}
                  className="card card-hover"
                  style={{
                    padding: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: 14,
                  }}
                >
                  <div>
                    <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700 }}>{lem.nama}</h3>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                      {lem.deskripsi}
                    </p>
                  </div>
                  <div
                    style={{
                      background: 'var(--color-surface-alt)',
                      color: 'var(--color-primary)',
                      fontSize: 12,
                      fontWeight: 700,
                      padding: '8px 10px',
                      borderRadius: 'var(--radius-sm)',
                    }}
                  >
                    {lem.peran}
                  </div>
                </article>
              ))}
            </ScrollReveal>
          </section>
        </ScrollReveal>

        {/* 5. Peta Wilayah & Administrasi + CTA */}
        <ScrollReveal>
          <section style={{ marginBottom: 40 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: 12,
                marginBottom: 18,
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
                  GEOSPASIAL &amp; ARSIP WILAYAH
                </div>
                <h2 style={{ margin: '0 0 6px', fontSize: 28, fontWeight: 800 }}>
                  Peta Wilayah &amp; Administrasi Desa Bendungan
                </h2>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>
                  Dokumen peta sketsa resmi Desa Bendungan dengan skala 1:15.000 yang memuat delineasi
                  wilayah Dusun Krajan (Utara/Atas) dan Dusun Patoman (Selatan/Bawah).
                </p>
              </div>
              <Link to="/peta-wilayah" className="btn btn-primary">
                Buka Peta Digital Interaktif
              </Link>
            </div>

            <div
              className="profil-map-grid"
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr',
                gap: 20,
                alignItems: 'start',
                marginBottom: 24,
              }}
            >
              <div className="card" style={{ padding: 16 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <strong style={{ fontSize: 14 }}>Dokumen Peta Sketsa Desa</strong>
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 700,
                      background: 'var(--color-primary-soft)',
                      color: 'var(--color-primary)',
                      padding: '3px 10px',
                      borderRadius: 6,
                    }}
                  >
                    Arsip Peta Skala 1:15.000
                  </span>
                </div>

                <div
                  style={{
                    background: 'var(--color-surface-alt)',
                    borderRadius: 'var(--radius-md)',
                    padding: 12,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <SmartImage
                    localSrc={petaWilayahRingkas.sketsaLocalSrc}
                    fallbackSrc={petaWilayahRingkas.sketsaFallbackSrc}
                    alt="Dokumen Peta Sketsa Desa Bendungan"
                    style={{ maxHeight: 420, width: 'auto', objectFit: 'contain' }}
                  />
                </div>

                <div
                  style={{
                    marginTop: 10,
                    display: 'flex',
                    justifyContent: 'space-between',
                    flexWrap: 'wrap',
                    gap: 8,
                    fontSize: 12,
                    color: 'var(--color-text-muted)',
                  }}
                >
                  <span>{petaWilayahRingkas.sketsaCaption}</span>
                  <span style={{ color: 'var(--color-primary)', fontWeight: 700 }}>
                    ✓ {petaWilayahRingkas.sketsaBadge}
                  </span>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                <div className="card" style={{ padding: 16 }}>
                  <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Keterangan / Legenda Simbol</h3>
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
                      gap: 8,
                      fontSize: 12,
                    }}
                  >
                    {petaWilayahRingkas.legenda.map((item) => (
                      <div
                        key={item}
                        style={{
                          background: 'var(--color-surface-alt)',
                          borderRadius: 8,
                          padding: '8px 10px',
                          fontWeight: 600,
                        }}
                      >
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="card" style={{ padding: 16 }}>
                  <h3 style={{ margin: '0 0 12px', fontSize: 16 }}>Delineasi 2 Dusun Resmi</h3>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    {petaWilayahRingkas.delineasi.map((d) => (
                      <div
                        key={d.judul}
                        style={{
                          background: 'var(--color-surface-alt)',
                          borderRadius: 'var(--radius-sm)',
                          padding: 12,
                        }}
                      >
                        <div
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            gap: 8,
                            marginBottom: 4,
                          }}
                        >
                          <strong style={{ fontSize: 13, color: 'var(--color-primary)' }}>
                            {d.judul}
                          </strong>
                          <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>
                            {d.tag}
                          </span>
                        </div>
                        <p style={{ margin: 0, fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {d.deskripsi}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 6. Dashboard Analitik Desa Bendungan (Tableau) */}
            <div className="card" style={{ padding: 20, marginBottom: 24 }}>
              <div style={{ marginBottom: 14 }}>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                    color: 'var(--color-primary)',
                    marginBottom: 4,
                  }}
                >
                  VISUALISASI DATA &amp; KETERBUKAAN PUBLIK
                </div>
                <h2 style={{ margin: '0 0 6px', fontSize: 24, fontWeight: 800 }}>
                  Dashboard Analitik Desa Bendungan
                </h2>
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>
                  Menampilkan ringkasan nilai dan jumlah aset desa, anggaran desa, jumlah UMKM, serta
                  tren pertumbuhan penduduk Desa Bendungan.
                </p>
              </div>

              <div
                style={{
                  background: 'var(--color-surface-alt)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid var(--color-border)',
                  padding: 10,
                  overflow: 'hidden',
                  marginBottom: 16,
                  display: 'flex',
                  flexDirection: 'column',
                  gap: 10,
                }}
              >
                <SmartImage
                  localSrc="/assets/dashboard-analitik-bendungan.png"
                  fallbackSrc="/assets/dashboard-analitik-bendungan.png"
                  alt="Dashboard Analitik Desa Bendungan - Aset, Anggaran, dan UMKM"
                  style={{ width: '100%', height: 'auto', borderRadius: 8, objectFit: 'contain' }}
                />
                <SmartImage
                  localSrc="/assets/dashboard-analitik-bendungan-2.png"
                  fallbackSrc="/assets/dashboard-analitik-bendungan-2.png"
                  alt="Dashboard Analitik Desa Bendungan - Tren dan Heatmap Kependudukan"
                  style={{ width: '100%', height: 'auto', borderRadius: 8, objectFit: 'contain' }}
                />
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <a
                  href="https://public.tableau.com/views/desabendunganmobile/DashboardDesaBendunganweb?:language=en-US&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  Buka Dashboard (Versi Desktop)
                </a>
                <a
                  href="https://public.tableau.com/views/desabendunganmobile/DashboardDesaBendunganmobile?:language=en-GB&publish=yes&:sid=&:redirect=auth&:display_count=n&:origin=viz_share_link"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary"
                >
                  Buka Dashboard (Versi Mobile)
                </a>
              </div>

              <div
                style={{
                  marginTop: 16,
                  background: 'var(--color-surface-alt)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '14px 16px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 8,
                    fontSize: 13,
                    fontWeight: 700,
                    color: 'var(--color-primary)',
                    marginBottom: 8,
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: 'var(--color-primary)',
                      color: '#fff',
                      fontSize: 12,
                      fontWeight: 800,
                      fontStyle: 'italic',
                      flexShrink: 0,
                    }}
                  >
                    i
                  </span>
                  <span>Ringkasan Insight Seluruh Aspek Data Desa Bendungan</span>
                </div>

                <ul
                  style={{
                    margin: 0,
                    paddingLeft: 18,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 6,
                    fontSize: 13,
                    lineHeight: 1.65,
                    color: 'var(--color-text)',
                  }}
                >
                  <li>
                    <strong>Aset Desa (Rp9.414.360.230 | 281 unit):</strong> Perolehan aset naik di
                    2025 (Rp4,85 M dibanding Rp4,57 M pada 2024), namun di 2026 masih tercatat Rp0
                    sehingga perlu pemutakhiran pencatatan aset berjalan.
                  </li>
                  <li>
                    <strong>Anggaran Desa (Rp17.841.681.520):</strong> Alokasi anggaran relatif stabil
                    di kisaran Rp5,67 M–Rp6,14 M per tahun (2024–2026), menjadi modal utama untuk
                    pemeliharaan aset, layanan warga, dan pemberdayaan ekonomi.
                  </li>
                  <li>
                    <strong>UMKM Desa (24 UMKM):</strong> Tercatat 24 pelaku UMKM sebagai penggerak
                    ekonomi lokal yang kini dapat dipromosikan dan dipetakan melalui portal web desa.
                  </li>
                  <li>
                    <strong>Kependudukan (2024–2026):</strong> Jumlah penduduk sempat turun dari 2.418
                    (akhir 2024) menjadi 2.394 (akhir 2025), lalu melonjak ke 2.628 pada Mei 2026
                    dan bertahan di 2.621 (Nov 2026), sehingga kapasitas layanan publik dan fasilitas
                    desa perlu menyesuaikan.
                  </li>
                </ul>
              </div>
            </div>

            <div
              style={{
                background: 'var(--color-primary-soft)',
                border: '1px solid var(--color-accent)',
                borderRadius: 'var(--radius-lg)',
                padding: '22px 24px',
                display: 'flex',
                flexWrap: 'wrap',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: 16,
              }}
            >
              <div style={{ maxWidth: 600 }}>
                <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-primary)' }}>
                  KETERBUKAAN DATA SPASIAL &amp; EKONOMI
                </div>
                <h3 style={{ margin: '4px 0 6px', fontSize: 20, fontWeight: 800 }}>
                  Ingin Mengetahui Sebaran Potensi &amp; Wilayah Desa Bendungan?
                </h3>
                <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                  Jelajahi pemetaan komoditas pertanian, titik UMKM warga, dan rincian batas
                  administratif wilayah secara interaktif dan transparan.
                </p>
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                <Link to="/potensi-desa" className="btn btn-secondary">
                  Lihat Katalog Potensi Desa
                </Link>
                <Link to="/peta-wilayah" className="btn btn-primary">
                  Buka Peta Interaktif
                </Link>
              </div>
            </div>
          </section>
        </ScrollReveal>

        <style>{`
          @media (min-width: 960px) {
            .profil-top-grid {
              grid-template-columns: 1.55fr 1fr !important;
            }
            .profil-map-grid {
              grid-template-columns: 1.45fr 1fr !important;
            }
          }
        `}</style>
      </div>
    </main>
  );
}