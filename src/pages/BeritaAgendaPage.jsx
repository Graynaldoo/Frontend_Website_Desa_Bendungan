import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Breadcrumb } from '../components/Breadcrumb';
import { SmartImage } from '../components/SmartImage';
import { ScrollReveal } from '../components/ScrollReveal';
import { FilterSelect } from '../components/FilterSelect';
import {
  BERITA_LIST,
  BERITA_CATEGORIES,
  AGENDA_LIST,
  AGENDA_CATEGORIES,
} from '../data/beritaAgendaData';

const MONTH_NAMES = [
  'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
  'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember',
];
const DAY_NAMES = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];

function AgendaCalendar({ agendas, selectedDay, onSelectDay }) {
  const [viewDate, setViewDate] = useState(() => new Date(2026, 11, 1)); // Desember 2026
  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Tandai beberapa tanggal agenda rutin desa pada bulan berjalan
  const agendaDays = useMemo(() => {
    const map = {};
    agendas.forEach((ag, idx) => {
      const day = ((idx * 5 + 3) % daysInMonth) + 1;
      if (!map[day]) map[day] = [];
      map[day].push(ag);
    });
    return map;
  }, [agendas, daysInMonth]);

  const cells = [];
  for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="card" style={{ padding: 16 }}>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 12,
        }}
      >
        <button
          type="button"
          onClick={() => {
            setViewDate(new Date(year, month - 1, 1));
            onSelectDay(null);
          }}
          aria-label="Bulan sebelumnya"
          style={{
            minHeight: 34,
            width: 34,
            borderRadius: 8,
            border: '1px solid var(--color-border)',
            background: '#fff',
            cursor: 'pointer',
            fontWeight: 700,
          }}
        >
          ‹
        </button>
        <div style={{ fontWeight: 800, fontSize: 15, color: 'var(--color-text)' }}>
          {MONTH_NAMES[month]} {year}
        </div>
        <button
          type="button"
          onClick={() => {
            setViewDate(new Date(year, month + 1, 1));
            onSelectDay(null);
          }}
          aria-label="Bulan berikutnya"
          style={{
            minHeight: 34,
            width: 34,
            borderRadius: 8,
            border: '1px solid var(--color-border)',
            background: '#fff',
            cursor: 'pointer',
            fontWeight: 700,
          }}
        >
          ›
        </button>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(7, 1fr)',
          gap: 4,
          textAlign: 'center',
          fontSize: 11,
          fontWeight: 700,
          color: 'var(--color-text-muted)',
          marginBottom: 6,
        }}
      >
        {DAY_NAMES.map((dn) => (
          <div key={dn} style={{ paddingBlock: 4 }}>
            {dn}
          </div>
        ))}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
        {cells.map((day, idx) => {
          if (!day) return <div key={`empty-${idx}`} />;
          const hasAgenda = Boolean(agendaDays[day]?.length);
          const isSelected = selectedDay === day;
          return (
            <button
              key={day}
              type="button"
              onClick={() => onSelectDay(isSelected ? null : day)}
              style={{
                minHeight: 36,
                borderRadius: 8,
                border: isSelected
                  ? '1.5px solid var(--color-primary)'
                  : '1px solid transparent',
                background: isSelected
                  ? 'var(--color-primary)'
                  : hasAgenda
                  ? 'var(--color-primary-soft)'
                  : 'transparent',
                color: isSelected
                  ? '#fff'
                  : hasAgenda
                  ? 'var(--color-primary)'
                  : 'var(--color-text)',
                fontWeight: hasAgenda || isSelected ? 700 : 500,
                fontSize: 13,
                cursor: 'pointer',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
              }}
            >
              <span>{day}</span>
              {hasAgenda && (
                <span
                  style={{
                    width: 5,
                    height: 5,
                    borderRadius: '50%',
                    background: isSelected ? '#fff' : 'var(--color-primary)',
                  }}
                />
              )}
            </button>
          );
        })}
      </div>

      {selectedDay && (
        <div
          style={{
            marginTop: 12,
            paddingTop: 10,
            borderTop: '1px solid var(--color-border)',
            fontSize: 12,
            color: 'var(--color-text-muted)',
          }}
        >
          Tanggal dipilih: <strong>{selectedDay} {MONTH_NAMES[month]} {year}</strong>
          {agendaDays[selectedDay]?.length
            ? ` — ${agendaDays[selectedDay].map((a) => a.title).join(', ')}`
            : ' — Tidak ada agenda terjadwal'}
        </div>
      )}
    </div>
  );
}

export function BeritaAgendaPage() {
  const [beritaSearch, setBeritaSearch] = useState('');
  const [beritaCat, setBeritaCat] = useState('Semua Berita');
  const [beritaPage, setBeritaPage] = useState(1);
  const BERITA_PER_PAGE = 9;
  const [agendaSearch, setAgendaSearch] = useState('');
  const [agendaCat, setAgendaCat] = useState('Semua Agenda');
  const [agendaPage, setAgendaPage] = useState(1);
  const AGENDA_PER_PAGE = 3;
  const [selectedCalendarDay, setSelectedCalendarDay] = useState(null);

  useEffect(() => {
    setBeritaPage(1);
  }, [beritaSearch, beritaCat]);

  useEffect(() => {
    setAgendaPage(1);
  }, [agendaSearch, agendaCat]);

  const filteredBerita = useMemo(() => {
    return BERITA_LIST.filter((b) => {
      const matchCat = beritaCat === 'Semua Berita' || b.category === beritaCat;
      const q = beritaSearch.trim().toLowerCase();
      const matchQ =
        !q || b.title.toLowerCase().includes(q) || b.excerpt.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [beritaSearch, beritaCat]);

  const filteredAgenda = useMemo(() => {
    return AGENDA_LIST.filter((a) => {
      const matchCat = agendaCat === 'Semua Agenda' || a.category === agendaCat;
      const q = agendaSearch.trim().toLowerCase();
      const matchQ =
        !q || a.title.toLowerCase().includes(q) || a.location.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [agendaSearch, agendaCat]);

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Berita & Agenda' },
          ]}
        />

        <ScrollReveal>
          <div style={{ marginBottom: 28 }}>
            <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800 }}>
              Berita &amp; Agenda Desa Bendungan
            </h1>
            <p style={{ margin: 0, maxWidth: 680, color: 'var(--color-text-muted)' }}>
              Warta kegiatan pemerintahan, informasi layanan masyarakat, pemberdayaan warga, serta
              jadwal agenda resmi Desa Bendungan, Kecamatan Gondang.
            </p>
          </div>
        </ScrollReveal>

        {/* Berita Section */}
        <section style={{ marginBottom: 56 }}>
          <h2 style={{ margin: '0 0 14px', fontSize: 24, fontWeight: 700 }}>
            Warta &amp; Dokumentasi Berita
          </h2>

          <div
            className="card"
            style={{
              padding: 14,
              marginBottom: 20,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 10,
            }}
          >
            <input
              type="search"
              className="input-field"
              value={beritaSearch}
              onChange={(e) => setBeritaSearch(e.target.value)}
              placeholder="Cari berita..."
              aria-label="Cari berita"
            />
            <div style={{ position: 'relative', zIndex: 20 }}>
              <FilterSelect
                label="Filter kategori berita"
                value={beritaCat}
                options={BERITA_CATEGORIES}
                onChange={setBeritaCat}
              />
            </div>
          </div>

          <div className="grid-cards-3">
            {filteredBerita
              .slice((beritaPage - 1) * BERITA_PER_PAGE, beritaPage * BERITA_PER_PAGE)
              .map((b) => (
              <article
                key={b.id}
                className="card card-hover"
                style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
              >
                <SmartImage
                  localSrc={b.localImage}
                  fallbackSrc={b.image}
                  alt={b.title}
                  style={{ width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                />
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
                        {b.category}
                      </span>
                      <span style={{ color: 'var(--color-text-muted)' }}>{b.date}</span>
                    </div>
                    <h3 style={{ margin: '0 0 8px', fontSize: 17, fontWeight: 700 }}>{b.title}</h3>
                    <p style={{ margin: 0, fontSize: 13, color: 'var(--color-text-muted)' }}>
                      {b.excerpt}
                    </p>
                  </div>
                  <Link
                    to={`/berita/${b.slug}`}
                    style={{ fontSize: 13, fontWeight: 700, color: 'var(--color-primary)' }}
                  >
                    Baca Selengkapnya →
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {Math.ceil(filteredBerita.length / BERITA_PER_PAGE) > 1 && (
            <div
              style={{
                marginTop: 24,
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
              }}
            >
              <span style={{ fontSize: 13, color: 'var(--color-text-muted)' }}>
                Menampilkan {(beritaPage - 1) * BERITA_PER_PAGE + 1}–
                {Math.min(beritaPage * BERITA_PER_PAGE, filteredBerita.length)} dari{' '}
                <strong>{filteredBerita.length}</strong> berita
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={beritaPage === 1}
                  onClick={() => setBeritaPage((p) => Math.max(1, p - 1))}
                  style={{ minHeight: 38, padding: '0 12px', opacity: beritaPage === 1 ? 0.5 : 1 }}
                >
                  Sebelumnya
                </button>
                {Array.from(
                  { length: Math.ceil(filteredBerita.length / BERITA_PER_PAGE) },
                  (_, i) => i + 1
                ).map((num) => (
                  <button
                    key={num}
                    type="button"
                    onClick={() => setBeritaPage(num)}
                    className={num === beritaPage ? 'btn btn-primary' : 'btn btn-secondary'}
                    style={{ minHeight: 38, minWidth: 38, padding: '0 10px' }}
                  >
                    {num}
                  </button>
                ))}
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled={beritaPage === Math.ceil(filteredBerita.length / BERITA_PER_PAGE)}
                  onClick={() =>
                    setBeritaPage((p) =>
                      Math.min(Math.ceil(filteredBerita.length / BERITA_PER_PAGE), p + 1)
                    )
                  }
                  style={{
                    minHeight: 38,
                    padding: '0 12px',
                    opacity:
                      beritaPage === Math.ceil(filteredBerita.length / BERITA_PER_PAGE) ? 0.5 : 1,
                  }}
                >
                  Selanjutnya
                </button>
              </div>
            </div>
          )}
        </section>

        {/* Agenda Section */}
        <section>
          <h2 style={{ margin: '0 0 14px', fontSize: 24, fontWeight: 700 }}>
            Agenda &amp; Jadwal Kegiatan Desa
          </h2>

          <div
            className="card"
            style={{
              padding: 14,
              marginBottom: 20,
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
              gap: 10,
            }}
          >
            <input
              type="search"
              className="input-field"
              value={agendaSearch}
              onChange={(e) => setAgendaSearch(e.target.value)}
              placeholder="Cari agenda atau lokasi..."
              aria-label="Cari agenda atau lokasi"
            />
            <div style={{ position: 'relative', zIndex: 20 }}>
              <FilterSelect
                label="Filter kategori agenda"
                value={agendaCat}
                options={AGENDA_CATEGORIES}
                onChange={setAgendaCat}
              />
            </div>
          </div>

          <div
            className="agenda-calendar-layout"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: 18,
              alignItems: 'start',
            }}
          >
            <AgendaCalendar
              agendas={filteredAgenda}
              selectedDay={selectedCalendarDay}
              onSelectDay={setSelectedCalendarDay}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {filteredAgenda
                .slice((agendaPage - 1) * AGENDA_PER_PAGE, agendaPage * AGENDA_PER_PAGE)
                .map((ag) => (
                <article
                  key={ag.id}
                  className="card card-hover"
                  style={{
                    padding: 18,
                    display: 'flex',
                    flexWrap: 'wrap',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <div style={{ maxWidth: 680 }}>
                    <div
                      style={{
                        display: 'inline-block',
                        fontSize: 11,
                        fontWeight: 700,
                        color: 'var(--color-primary)',
                        background: 'var(--color-primary-soft)',
                        padding: '3px 10px',
                        borderRadius: 999,
                        marginBottom: 8,
                      }}
                    >
                      {ag.category} · {ag.dateLabel}
                    </div>
                    <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>{ag.title}</h3>
                    <p style={{ margin: '0 0 8px', fontSize: 13, color: 'var(--color-text-muted)' }}>
                      {ag.excerpt}
                    </p>
                    <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                      {ag.timeLabel} · {ag.location}
                    </div>
                  </div>
                </article>
              ))}

              {Math.ceil(filteredAgenda.length / AGENDA_PER_PAGE) > 1 && (
                <div
                  style={{
                    marginTop: 8,
                    display: 'flex',
                    flexWrap: 'wrap',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 10,
                  }}
                >
                  <span style={{ fontSize: 12.5, color: 'var(--color-text-muted)' }}>
                    Menampilkan {(agendaPage - 1) * AGENDA_PER_PAGE + 1}–
                    {Math.min(agendaPage * AGENDA_PER_PAGE, filteredAgenda.length)} dari{' '}
                    <strong>{filteredAgenda.length}</strong> agenda
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled={agendaPage === 1}
                      onClick={() => setAgendaPage((p) => Math.max(1, p - 1))}
                      style={{ minHeight: 36, padding: '0 10px', fontSize: 13, opacity: agendaPage === 1 ? 0.5 : 1 }}
                    >
                      Sebelumnya
                    </button>
                    {Array.from(
                      { length: Math.ceil(filteredAgenda.length / AGENDA_PER_PAGE) },
                      (_, i) => i + 1
                    ).map((num) => (
                      <button
                        key={num}
                        type="button"
                        onClick={() => setAgendaPage(num)}
                        className={num === agendaPage ? 'btn btn-primary' : 'btn btn-secondary'}
                        style={{ minHeight: 36, minWidth: 36, padding: '0 10px', fontSize: 13 }}
                      >
                        {num}
                      </button>
                    ))}
                    <button
                      type="button"
                      className="btn btn-secondary"
                      disabled={agendaPage === Math.ceil(filteredAgenda.length / AGENDA_PER_PAGE)}
                      onClick={() =>
                        setAgendaPage((p) =>
                          Math.min(Math.ceil(filteredAgenda.length / AGENDA_PER_PAGE), p + 1)
                        )
                      }
                      style={{
                        minHeight: 36,
                        padding: '0 10px',
                        fontSize: 13,
                        opacity:
                          agendaPage === Math.ceil(filteredAgenda.length / AGENDA_PER_PAGE) ? 0.5 : 1,
                      }}
                    >
                      Selanjutnya
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <style>{`
            @media (min-width: 900px) {
              .agenda-calendar-layout {
                grid-template-columns: 340px 1fr !important;
              }
            }
          `}</style>
        </section>
      </div>
    </main>
  );
}
