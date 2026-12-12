import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { FilterSelect } from '../components/FilterSelect';
import { POTENSI_LIST, POTENSI_CATEGORIES, DUSUN_OPTIONS } from '../data/potensiData';

export function PotensiPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua Kategori');
  const [dusun, setDusun] = useState('Semua Dusun');
  const [page, setPage] = useState(1);
  const PER_PAGE = 9;

  useEffect(() => {
    setPage(1);
  }, [search, category, dusun]);

  const filtered = useMemo(() => {
    return POTENSI_LIST.filter((item) => {
      const matchCat = category === 'Semua Kategori' || item.category === category;
      const matchDusun = dusun === 'Semua Dusun' || item.dusun === dusun;
      const q = search.trim().toLowerCase();
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.excerpt.toLowerCase().includes(q) ||
        item.dusun.toLowerCase().includes(q);
      return matchCat && matchDusun && matchQuery;
    });
  }, [search, category, dusun]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const paginated = useMemo(() => {
    const start = (page - 1) * PER_PAGE;
    return filtered.slice(start, start + PER_PAGE);
  }, [filtered, page]);

  const resetFilters = () => {
    setSearch('');
    setCategory('Semua Kategori');
    setDusun('Semua Dusun');
    setPage(1);
  };

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Potensi Desa' },
          ]}
        />

        <ScrollReveal>
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800 }}>
              Katalog Potensi Desa Bendungan
            </h1>
            <p style={{ margin: 0, maxWidth: 680, color: 'var(--color-text-muted)' }}>
              Direktori resmi sumber daya alam, hasil pertanian, industri kerajinan, dan UMKM mandiri
              warga Desa Bendungan, Kecamatan Gondang, Tulungagung.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Bar */}
        <section
          className="card"
          aria-label="Filter Katalog Potensi"
          style={{
            position: 'relative',
            zIndex: 20,
            padding: 16,
            marginBottom: 24,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
            gap: 12,
            alignItems: 'center',
          }}
        >
          <label style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <span className="sr-only" style={{ fontSize: 12, fontWeight: 600 }}>
              Cari produk atau UMKM
            </span>
            <input
              type="search"
              className="input-field"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari produk atau UMKM..."
            />
          </label>

          <FilterSelect
            label="Filter Kategori"
            value={category}
            options={POTENSI_CATEGORIES}
            onChange={setCategory}
          />

          <FilterSelect
            label="Filter Dusun"
            value={dusun}
            options={DUSUN_OPTIONS}
            onChange={setDusun}
          />

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 10,
              fontSize: 13,
              color: 'var(--color-text-muted)',
            }}
          >
            <span>
              Menampilkan <strong>{filtered.length}</strong> potensi
            </span>
            {(search || category !== 'Semua Kategori' || dusun !== 'Semua Dusun') && (
              <button
                type="button"
                onClick={resetFilters}
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--color-primary)',
                  fontWeight: 700,
                  cursor: 'pointer',
                  padding: 0,
                  minHeight: 'auto',
                }}
              >
                Reset
              </button>
            )}
          </div>
        </section>

        {/* Grid Cards */}
        {filtered.length === 0 ? (
          <div className="card" style={{ padding: 36, textAlign: 'center' }}>
            <h3 style={{ margin: '0 0 8px' }}>Potensi tidak ditemukan</h3>
            <p style={{ margin: '0 0 16px', color: 'var(--color-text-muted)', fontSize: 14 }}>
              Coba ubah kata kunci pencarian atau atur ulang filter kategori dan dusun.
            </p>
            <button type="button" className="btn btn-primary" onClick={resetFilters}>
              Reset Filter
            </button>
          </div>
        ) : (
          <>
            <div className="grid-cards-3">
              {paginated.map((item) => (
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
                      background: 'rgba(23, 60, 67, 0.86)',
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
                      📍 {item.wilayahLabel || item.dusun}
                    </div>
                    <h2 style={{ margin: '0 0 8px', fontSize: 18, fontWeight: 700 }}>{item.name}</h2>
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
                      Detail Potensi
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {totalPages > 1 && (
            <div
              style={{
                marginTop: 28,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                Menampilkan {(page - 1) * PER_PAGE + 1}–{Math.min(page * PER_PAGE, filtered.length)} dari{' '}
                <strong>{filtered.length}</strong> potensi desa
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={page === 1}
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  style={{ minHeight: 38, padding: '0 12px', opacity: page === 1 ? 0.5 : 1 }}
                >
                  Sebelumnya
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setPage(num)}
                    className={num === page ? 'btn btn-primary' : 'btn btn-secondary'}
                    style={{ minHeight: 38, minWidth: 38, padding: '0 10px' }}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={page === totalPages}
                  onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                  style={{ minHeight: 38, padding: '0 12px', opacity: page === totalPages ? 0.5 : 1 }}
                >
                  Selanjutnya
                </button>
              </div>
            </div>
          )}
          </>
        )}
      </div>
    </main>
  );
}
