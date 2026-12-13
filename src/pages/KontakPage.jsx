import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Breadcrumb } from '../components/Breadcrumb';
import { ScrollReveal } from '../components/ScrollReveal';
import { FilterSelect } from '../components/FilterSelect';
import { DESA_INFO } from '../data/desaData';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';
const GMAPS_BALAI_DESA = 'https://maps.app.goo.gl/SAq9nJAw4vsRQVoKA';
const BALAI_DESA_COORDS = [-8.0702, 111.8449];

function BalaiDesaMap() {
  const mapRef = useRef(null);
  const instanceRef = useRef(null);
  const [mode, setMode] = useState('satellite');
  const satRef = useRef(null);
  const lblRef = useRef(null);
  const strRef = useRef(null);

  useEffect(() => {
    if (!mapRef.current || instanceRef.current) return;
    const map = L.map(mapRef.current, {
      center: BALAI_DESA_COORDS,
      zoom: 16,
      zoomControl: false,
    });

    const sat = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      { attribution: 'Tiles © Esri', maxZoom: 19 }
    );
    const lbl = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
      { maxZoom: 19, opacity: 0.9 }
    );
    const str = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© OpenFreeMap © OpenMapTiles Data from OpenStreetMap',
      maxZoom: 19,
    });

    sat.addTo(map);
    lbl.addTo(map);

    const pinIcon = L.divIcon({
      className: 'balai-desa-pin',
      html: `<div style="display:flex;flex-direction:column;align-items:center;transform:translate(-50%,-100%);">
        <div style="width:34px;height:34px;border-radius:50%;background:#087f78;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.35);display:grid;place-items:center;color:#fff;font-weight:800;font-size:14px;">B</div>
        <div style="margin-top:4px;background:#173c43;color:#fff;font-size:11px;font-weight:700;padding:3px 10px;border-radius:999px;white-space:nowrap;box-shadow:0 2px 8px rgba(0,0,0,0.3);">Balai Desa Bendungan</div>
      </div>`,
      iconSize: [0, 0],
      iconAnchor: [0, 0],
    });

    L.marker(BALAI_DESA_COORDS, { icon: pinIcon }).addTo(map);

    instanceRef.current = map;
    satRef.current = sat;
    lblRef.current = lbl;
    strRef.current = str;

    return () => {
      map.remove();
      instanceRef.current = null;
    };
  }, []);

  useEffect(() => {
    const map = instanceRef.current;
    if (!map || !satRef.current || !lblRef.current || !strRef.current) return;
    if (mode === 'satellite') {
      if (map.hasLayer(strRef.current)) map.removeLayer(strRef.current);
      if (!map.hasLayer(satRef.current)) satRef.current.addTo(map);
      if (!map.hasLayer(lblRef.current)) lblRef.current.addTo(map);
    } else {
      if (map.hasLayer(satRef.current)) map.removeLayer(satRef.current);
      if (map.hasLayer(lblRef.current)) map.removeLayer(lblRef.current);
      if (!map.hasLayer(strRef.current)) strRef.current.addTo(map);
    }
  }, [mode]);

  return (
    <div
      style={{
        position: 'relative',
        isolation: 'isolate',
        zIndex: 1,
        width: '100%',
        height: 360,
        borderRadius: 'var(--radius-md)',
        overflow: 'hidden',
        border: '1px solid var(--color-border)',
      }}
    >
      <div ref={mapRef} style={{ width: '100%', height: '100%' }} />
      <div style={{ position: 'absolute', top: 12, right: 12, zIndex: 500, display: 'flex', gap: 8 }}>
        <button
          type="button"
          onClick={() => instanceRef.current?.setView(BALAI_DESA_COORDS, 16, { animate: true })}
          style={{
            minHeight: 34,
            padding: '6px 10px',
            borderRadius: 8,
            border: '1px solid var(--color-border)',
            background: '#fff',
            color: 'var(--color-primary)',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
          }}
        >
          ⌖ Pusat
        </button>
        <button
          type="button"
          onClick={() => setMode((m) => (m === 'satellite' ? 'street' : 'satellite'))}
          style={{
            minHeight: 34,
            padding: '6px 10px',
            borderRadius: 8,
            border: '1px solid var(--color-border)',
            background: '#fff',
            color: 'var(--color-text)',
            fontSize: 12,
            fontWeight: 700,
            cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(0,0,0,0.16)',
          }}
        >
          {mode === 'satellite' ? 'OpenMapTiles' : 'Satelit'}
        </button>
      </div>
    </div>
  );
}

export function KontakPage() {
  const { footer, faqPelayanan } = DESA_INFO;
  const [openFaq, setOpenFaq] = useState(faqPelayanan[0]?.id || null);
  const [formData, setFormData] = useState({
    nama: '',
    kontak: '',
    keperluan: 'Layanan Administrasi Kependudukan',
    pesan: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setSendError('');
    try {
      const res = await fetch(`${API_BASE}/api/pesan`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nama: formData.nama,
          email: formData.kontak,
          subjek: formData.keperluan,
          pesan: formData.pesan,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.message || 'Gagal mengirim pesan.');
      }
      setSubmitted(true);
    } catch (err) {
      setSendError(err.message || 'Gagal terhubung ke server.');
    } finally {
      setSending(false);
    }
  };

  return (
    <main style={{ paddingBlock: '28px 64px' }}>
      <div className="container">
        <Breadcrumb
          items={[
            { label: 'Beranda', to: '/' },
            { label: 'Kontak' },
          ]}
        />

        <ScrollReveal>
          <div style={{ marginBottom: 24 }}>
            <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(28px, 4vw, 42px)', fontWeight: 800 }}>
              Kontak &amp; Layanan Informasi Desa
            </h1>
            <p style={{ margin: 0, maxWidth: 680, color: 'var(--color-text-muted)' }}>
              Saluran komunikasi resmi Balai Desa Bendungan untuk informasi layanan kependudukan,
              pendataan UMKM, maupun aspirasi masyarakat.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <div
            className="kontak-grid"
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr',
              gap: 20,
              marginBottom: 40,
            }}
          >
            {/* Info & Hours */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              <div className="card" style={{ padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>Kontak Pelayanan Resmi</h2>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <a
                    href={`https://wa.me/${footer.whatsappNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-primary"
                  >
                    Chat WhatsApp Pelayanan
                  </a>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(footer.email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-secondary"
                  >
                    Kirim Email Resmi
                  </a>
                </div>
              </div>

              <div className="card" style={{ padding: 20 }}>
                <h2 style={{ margin: '0 0 12px', fontSize: 18 }}>Jam Operasional Pelayanan</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10, fontSize: 14 }}>
                  {footer.hours.map((h) => (
                    <div
                      key={h.days}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        paddingBottom: 8,
                        borderBottom: '1px solid var(--color-border)',
                      }}
                    >
                      <span>{h.days}</span>
                      <strong>{h.time}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Form Pesan */}
            <div className="card" style={{ padding: 20 }}>
              <h2 style={{ margin: '0 0 6px', fontSize: 18 }}>Formulir Pesan / Aspirasi Warga</h2>
              <p style={{ margin: '0 0 16px', fontSize: 13, color: 'var(--color-text-muted)' }}>
                Sampaikan pertanyaan atau kebutuhan surat pengantar untuk ditindaklanjuti petugas.
              </p>

              {submitted ? (
                <div
                  style={{
                    background: 'var(--color-primary-soft)',
                    border: '1px solid var(--color-accent)',
                    borderRadius: 'var(--radius-md)',
                    padding: 18,
                  }}
                >
                  <strong style={{ display: 'block', marginBottom: 6, color: 'var(--color-primary)' }}>
                    Pesan Anda berhasil dicatat
                  </strong>
                  <p style={{ margin: '0 0 12px', fontSize: 13 }}>
                    Terima kasih, <strong>{formData.nama || 'Warga'}</strong>. Petugas pelayanan Desa
                    Bendungan akan menghubungi Anda melalui kontak yang dicantumkan.
                  </p>
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ ...formData, pesan: '' });
                    }}
                  >
                    Kirim Pesan Lainnya
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, fontWeight: 600 }}>
                    Nama Lengkap
                    <input
                      type="text"
                      required
                      className="input-field"
                      value={formData.nama}
                      onChange={(e) => setFormData({ ...formData, nama: e.target.value })}
                      placeholder="Masukkan nama lengkap"
                    />
                  </label>

                  <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, fontWeight: 600 }}>
                    Nomor WhatsApp / Telepon
                    <input
                      type="tel"
                      required
                      className="input-field"
                      value={formData.kontak}
                      onChange={(e) => setFormData({ ...formData, kontak: e.target.value })}
                      placeholder="Contoh: 081234567890"
                    />
                  </label>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, fontWeight: 600 }}>
                    <span>Kategori Keperluan</span>
                    <FilterSelect
                      label="Kategori Keperluan"
                      value={formData.keperluan}
                      options={[
                        'Layanan Administrasi Kependudukan',
                        'Pendaftaran Katalog UMKM Desa',
                        'Informasi Kegiatan & Posyandu',
                        'Saran & Aspirasi Masyarakat',
                      ]}
                      onChange={(val) => setFormData({ ...formData, keperluan: val })}
                    />
                  </div>

                  <label style={{ display: 'flex', flexDirection: 'column', gap: 4, fontSize: 13, fontWeight: 600 }}>
                    Isi Pesan
                    <textarea
                      required
                      rows={4}
                      className="input-field"
                      value={formData.pesan}
                      onChange={(e) => setFormData({ ...formData, pesan: e.target.value })}
                      placeholder="Tuliskan detail keperluan Anda..."
                    />
                  </label>

                  {sendError && (
                    <div
                      role="alert"
                      style={{
                        padding: '10px 12px',
                        borderRadius: 'var(--radius-sm)',
                        background: '#fee2e2',
                        color: '#991b1b',
                        fontSize: 13,
                        fontWeight: 600,
                      }}
                    >
                      {sendError}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={sending}
                    className="btn btn-primary"
                    style={{ marginTop: 4, opacity: sending ? 0.7 : 1 }}
                  >
                    {sending ? 'Mengirim...' : 'Kirim Pesan ke Balai Desa'}
                  </button>
                </form>
              )}
            </div>
          </div>
        </ScrollReveal>

        {/* FAQ Accordion */}
        <ScrollReveal>
          <section>
            <h2 style={{ margin: '0 0 14px', fontSize: 22 }}>
              Pertanyaan Umum Layanan Desa (FAQ)
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {faqPelayanan.map((faq) => {
                const isOpen = openFaq === faq.id;
                return (
                  <div key={faq.id} className="card" style={{ overflow: 'hidden' }}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaq(isOpen ? null : faq.id)}
                      style={{
                        width: '100%',
                        padding: '14px 18px',
                        background: 'none',
                        border: 'none',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: 12,
                        textAlign: 'left',
                        fontWeight: 700,
                        fontSize: 15,
                        cursor: 'pointer',
                      }}
                    >
                      <span>{faq.question}</span>
                      <span aria-hidden="true">{isOpen ? '−' : '+'}</span>
                    </button>
                    {isOpen && (
                      <div style={{ padding: '0 18px 16px', fontSize: 14, color: 'var(--color-text-muted)' }}>
                        <p style={{ margin: '0 0 8px' }}>{faq.answer}</p>
                        <span
                          style={{
                            display: 'inline-block',
                            fontSize: 11,
                            fontWeight: 700,
                            background: 'var(--color-primary-soft)',
                            color: 'var(--color-primary)',
                            padding: '3px 10px',
                            borderRadius: 999,
                          }}
                        >
                          {faq.badge}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </ScrollReveal>

        {/* Peta Lokasi Balai Desa Bendungan */}
        <ScrollReveal>
          <section className="card" style={{ padding: 20, marginTop: 28 }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                marginBottom: 14,
              }}
            >
              <div>
                <h2 style={{ margin: '0 0 4px', fontSize: 22, fontWeight: 800 }}>
                  Lokasi Balai Desa Bendungan
                </h2>
                <p style={{ margin: 0, fontSize: 13.5, color: 'var(--color-text-muted)' }}>
                  {footer.plusCode || footer.address}
                </p>
              </div>
              <a
                href={GMAPS_BALAI_DESA}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                Buka Rute di Google Maps
              </a>
            </div>
            <BalaiDesaMap />
          </section>
        </ScrollReveal>

        <style>{`
          @media (min-width: 900px) {
            .kontak-grid {
              grid-template-columns: 1fr 1.2fr !important;
            }
          }
        `}</style>
      </div>
    </main>
  );
}