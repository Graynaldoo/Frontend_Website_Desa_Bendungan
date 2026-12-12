import React, { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { FilterSelect } from '../components/FilterSelect';
import { InteractiveVillageMap, MAP_CATEGORIES } from '../components/InteractiveVillageMap';
import { POTENSI_LIST, POTENSI_CATEGORIES, DUSUN_OPTIONS } from '../data/potensiData';

export function PetaWilayahPage() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Semua Kategori');
  const [dusun, setDusun] = useState('Semua Dusun');
  const [selectedId, setSelectedId] = useState(null);

  const visibleItems = useMemo(() => {
    return POTENSI_LIST.filter((item) => {
      const matchCat = category === 'Semua Kategori' || item.category === category;
      const matchDusun = dusun === 'Semua Dusun' || item.dusun === dusun;
      const q = search.trim().toLowerCase();
      const matchQ =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.dusun.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchCat && matchDusun && matchQ;
    });
  }, [search, category, dusun]);

  const selectedItem = selectedId
    ? visibleItems.find((i) => i.id === selectedId) || null
    : null;

  const resetAll = () => {
    setSearch('');
    setCategory('Semua Kategori');
    setDusun('Semua Dusun');
  };

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Peta Wilayah' },
          ]}
        />

        <ScrollReveal>
          <div style={{ marginBottom: 20 }}>
            <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800 }}>
              Peta Wilayah &amp; Persebaran Potensi Desa Bendungan
            </h1>
            <p style={{ margin: 0, maxWidth: 680, color: 'var(--color-text-muted)' }}>
              Visualisasi sebaran titik komoditas pertanian, pengairan Dam Paingan, dan UMKM warga
              pada <strong>Dusun Krajan</strong> serta <strong>Dusun Patoman</strong>.
            </p>
          </div>
        </ScrollReveal>

        {/* Filter Bar */}
        <div
          className="card"
          style={{
            position: 'relative',
            zIndex: 20,
            padding: 14,
            marginBottom: 20,
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 10,
            alignItems: 'center',
          }}
        >
          <input
            type="search"
            className="input-field"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari titik potensi / dusun..."
            aria-label="Cari titik potensi atau dusun"
          />

          <FilterSelect
            label="Filter kategori peta"
            value={category}
            options={POTENSI_CATEGORIES}
            onChange={setCategory}
          />

          <FilterSelect
            label="Filter dusun peta"
            value={dusun}
            options={DUSUN_OPTIONS}
            onChange={setDusun}
          />

          <button type="button" className="btn btn-secondary" onClick={resetAll}>
            Reset Filter
          </button>
        </div>

        {/* Map + List Layout */}
        <div
          className="map-layout-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 18,
            alignItems: 'start',
          }}
        >
          {/* Left: Interactive Satellite / Street Map */}
          <div className="card" style={{ padding: 14, overflow: 'hidden' }}>
            <InteractiveVillageMap
              height={540}
              items={visibleItems}
              selectedPotensiId={selectedItem?.id || null}
              onSelectPoint={(id) => setSelectedId(id)}
              hideInternalFilters
            />

            {/* Legenda Kategori Pin */}
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: 8,
                marginTop: 12,
                paddingTop: 12,
                borderTop: '1px solid var(--color-border)',
              }}
            >
              {MAP_CATEGORIES.filter((c) => c.id !== 'Lihat Semua').map((cat) => (
                <span
                  key={cat.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    fontSize: 12,
                    fontWeight: 600,
                    color: 'var(--color-text)',
                    background: 'var(--color-surface-alt)',
                    padding: '4px 10px',
                    borderRadius: 999,
                  }}
                >
                  <span
                    style={{
                      width: 9,
                      height: 9,
                      borderRadius: '50%',
                      background: cat.color,
                      display: 'inline-block',
                    }}
                  />
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                </span>
              ))}
            </div>
          </div>

          {/* Right: Daftar Titik Sebaran */}
          <div className="card" style={{ padding: 16 }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                marginBottom: 4,
              }}
            >
              <h2 style={{ margin: 0, fontSize: 18, fontWeight: 800 }}>Daftar Titik Sebaran</h2>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  background: 'var(--color-primary-soft)',
                  color: 'var(--color-primary)',
                  padding: '3px 10px',
                  borderRadius: 999,
                  whiteSpace: 'nowrap',
                }}
              >
                Menampilkan {visibleItems.length} dari {POTENSI_LIST.length}
              </span>
            </div>
            <p style={{ margin: '0 0 14px', fontSize: 12.5, color: 'var(--color-text-muted)' }}>
              Klik item untuk menyorot marker &amp; membuka detail di peta.
            </p>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 10,
                maxHeight: 520,
                overflowY: 'auto',
                padding: '4px 2px',
              }}
            >
              {visibleItems.map((item) => {
                const active = selectedItem && selectedItem.id === item.id;
                return (
                  <div
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedId(item.id);
                      }
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '12px 14px',
                      borderRadius: 'var(--radius-md)',
                      border: active
                        ? '1.5px solid var(--color-primary)'
                        : '1px solid var(--color-border)',
                      background: active ? 'var(--color-primary-soft)' : '#fff',
                      cursor: 'pointer',
                      transition: 'border-color 0.15s ease, background-color 0.15s ease',
                    }}
                  >
                    <span
                      style={{
                        display: 'inline-block',
                        fontSize: 10.5,
                        fontWeight: 700,
                        background: active ? '#fff' : 'var(--color-primary-soft)',
                        color: 'var(--color-primary)',
                        padding: '2px 8px',
                        borderRadius: 6,
                        marginBottom: 6,
                      }}
                    >
                      {item.category}
                    </span>
                    <div style={{ fontSize: 14.5, fontWeight: 700, color: 'var(--color-text)' }}>
                      {item.name}
                    </div>
                    <p
                      style={{
                        margin: '4px 0 8px',
                        fontSize: 12,
                        color: 'var(--color-text-muted)',
                        display: '-webkit-box',
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: 'vertical',
                        overflow: 'hidden',
                      }}
                    >
                      {item.excerpt}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 8,
                        fontSize: 11.5,
                      }}
                    >
                      <span style={{ color: 'var(--color-text-muted)' }}>
                        📍 {item.dusun}
                      </span>
                      <Link
                        to={`/potensi-desa/${item.slug}`}
                        onClick={(e) => e.stopPropagation()}
                        style={{
                          minHeight: 'auto',
                          fontWeight: 700,
                          color: 'var(--color-primary)',
                        }}
                      >
                        Detail Potensi
                      </Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <style>{`
          @media (min-width: 960px) {
            .map-layout-grid {
              grid-template-columns: 1.75fr 1fr !important;
            }
          }
        `}</style>
      </div>
    </main>
  );
}
