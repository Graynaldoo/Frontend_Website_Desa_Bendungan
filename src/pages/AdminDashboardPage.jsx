import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { POTENSI_LIST, POTENSI_CATEGORIES, DUSUN_OPTIONS } from '../data/potensiData';
import { BERITA_LIST, AGENDA_LIST } from '../data/beritaAgendaData';
import { SmartImage } from '../components/SmartImage';
import { FilterSelect } from '../components/FilterSelect';

const INITIAL_PERANGKAT = [
  {
    id: 1,
    unsur: 'Pimpinan Desa',
    jabatan: 'Pejabat Kepala Desa',
    nama: 'SRI SURYATIN S.KM',
    wilayah: 'Pemerintahan Desa Bendungan',
    tugas: 'Penyelenggaraan pemerintahan desa, pembangunan, pembinaan, dan pemberdayaan masyarakat',
    image: '/assets/struktur-pemerintahan/Sri Suryatin S.KM (Pejabat Kepala Desa).jpg',
  },
  {
    id: 2,
    unsur: 'Pimpinan Desa',
    jabatan: 'Sekretaris Desa',
    nama: 'SUHARMANTO',
    wilayah: 'Sekretariat Desa Bendungan',
    tugas: 'Koordinasi administrasi kesekretariatan, ketatausahaan, dan tata kelola dokumen desa',
    image: '/assets/struktur-pemerintahan/Suharmanto (Sekretaris).jpg',
  },
  {
    id: 3,
    unsur: 'Unsur Staf Sekretariat (Kaur)',
    jabatan: 'Kaur Keuangan',
    nama: 'IRMA NURJANAH, S.Pd',
    wilayah: 'Sekretariat Desa Bendungan',
    tugas: 'Pengelolaan penatausahaan keuangan dan kas APBDes',
    image: '/assets/struktur-pemerintahan/Irma Nurjanah, S.Pd (Kaur Keuangan).jpg',
  },
  {
    id: 4,
    unsur: 'Unsur Staf Sekretariat (Kaur)',
    jabatan: 'Kaur Perencanaan',
    nama: 'HERU KUSWANTO, ST',
    wilayah: 'Sekretariat Desa Bendungan',
    tugas: 'Administrasi umum, aset, dan penyusunan RKPD',
    image: '/assets/struktur-pemerintahan/Heru Kuswanto, ST (Kaur Perencanaan).jpg',
  },
  {
    id: 5,
    unsur: 'Unsur Staf Sekretariat (Kaur)',
    jabatan: 'Kaur Umum',
    nama: 'IMAM MASTUR',
    wilayah: 'Sekretariat Desa Bendungan',
    tugas: 'Persuratan, perlengkapan kantor, dan administrasi perangkat desa',
    image: '/assets/struktur-pemerintahan/Imam Mastur (Kaur Umum).jpg',
  },
  {
    id: 6,
    unsur: 'Pelaksana Teknis Lapangan (Kasi)',
    jabatan: 'Kasi Pemerintahan',
    nama: 'SRIANI',
    wilayah: 'Pelayanan Teknis Desa Bendungan',
    tugas: 'Tata praja kependudukan, pertanahan, ketertiban umum',
    image: '/assets/struktur-pemerintahan/Sriani (Kasi Pemerintahan).jpg',
  },
  {
    id: 7,
    unsur: 'Pelaksana Teknis Lapangan (Kasi)',
    jabatan: 'Kasi Kesejahteraan & Pelayanan',
    nama: 'IMAM KANAFI',
    wilayah: 'Pelayanan Teknis Desa Bendungan',
    tugas: 'Sosial kemasyarakatan, bantuan publik, & pemberdayaan',
    image: '/assets/struktur-pemerintahan/Imam Kanafi (Kasi Kesejahteraan dan pelayanan).jpg',
  },
  {
    id: 8,
    unsur: 'Pelaksana Kewilayahan (Kepala Dusun)',
    jabatan: 'Kepala Dusun Krajan (Kasun Krajan)',
    nama: 'SUWANDI',
    wilayah: 'Dusun Krajan',
    tugas: 'Pelaksana kewilayahan dan pembinaan warga Dusun Krajan',
    image: '/assets/struktur-pemerintahan/Suwandi (Kasun Krajan).jpg',
  },
  {
    id: 9,
    unsur: 'Pelaksana Kewilayahan (Kepala Dusun)',
    jabatan: 'Kepala Dusun Patoman (Kasun Patoman)',
    nama: 'PARYAJI',
    wilayah: 'Dusun Patoman',
    tugas: 'Pelaksana kewilayahan dan pembinaan warga Dusun Patoman',
    image: '/assets/struktur-pemerintahan/Paryaji ( Kasun Patoman ).jpg',
  },
];

function ImageUploaderField({ label = 'Gambar / Foto', value, onChange }) {
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onChange(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <span style={{ fontSize: 13, fontWeight: 600 }}>{label}</span>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
        <div
          style={{
            width: 84,
            height: 64,
            borderRadius: 8,
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
            background: '#f3f6f5',
            display: 'grid',
            placeItems: 'center',
            flexShrink: 0,
          }}
        >
          {value ? (
            <SmartImage
              localSrc={value}
              fallbackSrc={value}
              alt="Preview gambar"
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          ) : (
            <span style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>Belum ada</span>
          )}
        </div>

        <div style={{ flex: 1, minWidth: 200, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            style={{ fontSize: 12 }}
          />
          <input
            type="text"
            className="input-field"
            value={value || ''}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Masukkan path / URL gambar (opsional)"
          />
        </div>
      </div>
    </div>
  );
}

export function AdminDashboardPage() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('ringkasan');

  useEffect(() => {
    const token =
      localStorage.getItem('bendungan_admin_token') ||
      sessionStorage.getItem('bendungan_admin_token');
    if (!token) {
      navigate('/admin/login', { replace: true });
    }
  }, [navigate]);

  const [potensiList, setPotensiList] = useState(POTENSI_LIST);
  const [beritaList, setBeritaList] = useState(BERITA_LIST);
  const [agendaList, setAgendaList] = useState(AGENDA_LIST);
  const [perangkatList, setPerangkatList] = useState(INITIAL_PERANGKAT);
  const [pesanList, setPesanList] = useState([]);
  const [pesanLoading, setPesanLoading] = useState(false);

  const apiBase = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  useEffect(() => {
    if (activeTab !== 'pesan') return;
    const token =
      localStorage.getItem('bendungan_admin_token') ||
      sessionStorage.getItem('bendungan_admin_token');
    if (!token) return;
    setPesanLoading(true);
    fetch(`${apiBase}/api/pesan`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => (r.ok ? r.json() : []))
      .then((data) => {
        if (Array.isArray(data)) setPesanList(data);
      })
      .catch(() => {})
      .finally(() => setPesanLoading(false));
  }, [activeTab, apiBase]);

  const handleDeletePesan = async (id) => {
    const token =
      localStorage.getItem('bendungan_admin_token') ||
      sessionStorage.getItem('bendungan_admin_token');
    try {
      await fetch(`${apiBase}/api/pesan/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
    } catch {
      // Abaikan jika offline
    }
    setPesanList((prev) => prev.filter((item) => item.id !== id));
  };

  const [profilRingkasan, setProfilRingkasan] = useState(
    'Ringkasan struktur SOTK dan pembagian wilayah Dusun Krajan serta Dusun Patoman.'
  );

  // State form Potensi
  const [editingPotensiId, setEditingPotensiId] = useState(null);
  const [potensiForm, setPotensiForm] = useState({
    name: '',
    category: 'UMKM Kuliner',
    dusun: 'Dusun Krajan',
    excerpt: '',
    image: '',
  });

  // State form Berita
  const [editingBeritaId, setEditingBeritaId] = useState(null);
  const [beritaForm, setBeritaForm] = useState({
    title: '',
    category: 'Pemerintahan & BPD',
    date: '09 Desember 2026',
    excerpt: '',
    image: '',
  });

  // State form Agenda
  const [editingAgendaId, setEditingAgendaId] = useState(null);
  const [agendaForm, setAgendaForm] = useState({
    title: '',
    date: '15 Desember 2026',
    location: 'Balai Desa Bendungan',
    description: '',
    image: '',
  });

  // State form Perangkat Desa
  const [editingPerangkatId, setEditingPerangkatId] = useState(null);
  const [perangkatForm, setPerangkatForm] = useState({
    unsur: 'Unsur Staf Sekretariat (Kaur)',
    jabatan: '',
    nama: '',
    wilayah: 'Dusun Krajan',
    tugas: '',
    image: '',
  });

  const handleLogout = () => {
    localStorage.removeItem('bendungan_admin_token');
    localStorage.removeItem('bendungan_admin_user');
    localStorage.removeItem('bendungan_admin_auth');
    sessionStorage.removeItem('bendungan_admin_token');
    sessionStorage.removeItem('bendungan_admin_user');
    navigate('/admin/login');
  };

  // --- CRUD POTENSI ---
  const resetPotensiForm = () => {
    setEditingPotensiId(null);
    setPotensiForm({
      name: '',
      category: 'UMKM Kuliner',
      dusun: 'Dusun Krajan',
      excerpt: '',
      image: '',
    });
  };

  const handleSavePotensi = (e) => {
    e.preventDefault();
    if (!potensiForm.name.trim()) return;
    const finalImage = potensiForm.image.trim() || '/assets/Persawahan 1.jpg';

    if (editingPotensiId !== null) {
      setPotensiList((prev) =>
        prev.map((item) =>
          item.id === editingPotensiId
            ? { ...item, ...potensiForm, image: finalImage, localImage: finalImage }
            : item
        )
      );
    } else {
      const slug = potensiForm.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      setPotensiList((prev) => [
        {
          id: Date.now(),
          slug: `${slug}-${Date.now().toString().slice(-3)}`,
          ...potensiForm,
          image: finalImage,
          localImage: finalImage,
          featured: true,
          status: 'Aktif',
        },
        ...prev,
      ]);
    }
    resetPotensiForm();
  };

  const handleEditPotensi = (item) => {
    setEditingPotensiId(item.id);
    setPotensiForm({
      name: item.name || '',
      category: item.category || 'UMKM Kuliner',
      dusun: item.dusun || 'Dusun Krajan',
      excerpt: item.excerpt || '',
      image: item.localImage || item.image || '',
    });
  };

  // --- CRUD BERITA ---
  const resetBeritaForm = () => {
    setEditingBeritaId(null);
    setBeritaForm({
      title: '',
      category: 'Pemerintahan & BPD',
      date: '09 Desember 2026',
      excerpt: '',
      image: '',
    });
  };

  const handleSaveBerita = (e) => {
    e.preventDefault();
    if (!beritaForm.title.trim()) return;
    const finalImage = beritaForm.image.trim() || '/assets/header/balai-desa.jpg';

    if (editingBeritaId !== null) {
      setBeritaList((prev) =>
        prev.map((item) =>
          item.id === editingBeritaId
            ? { ...item, ...beritaForm, image: finalImage, localImage: finalImage }
            : item
        )
      );
    } else {
      const slug = beritaForm.title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      setBeritaList((prev) => [
        {
          id: Date.now(),
          slug: `${slug}-${Date.now().toString().slice(-3)}`,
          ...beritaForm,
          image: finalImage,
          localImage: finalImage,
        },
        ...prev,
      ]);
    }
    resetBeritaForm();
  };

  const handleEditBerita = (item) => {
    setEditingBeritaId(item.id);
    setBeritaForm({
      title: item.title || '',
      category: item.category || 'Pemerintahan & BPD',
      date: item.date || '09 Desember 2026',
      excerpt: item.excerpt || '',
      image: item.localImage || item.image || '',
    });
  };

  // --- CRUD AGENDA ---
  const resetAgendaForm = () => {
    setEditingAgendaId(null);
    setAgendaForm({
      title: '',
      date: '15 Desember 2026',
      location: 'Balai Desa Bendungan',
      description: '',
      image: '',
    });
  };

  const handleSaveAgenda = (e) => {
    e.preventDefault();
    if (!agendaForm.title.trim()) return;
    const finalImage = agendaForm.image.trim() || '/assets/header/balai-desa.jpg';

    if (editingAgendaId !== null) {
      setAgendaList((prev) =>
        prev.map((item) =>
          item.id === editingAgendaId
            ? { ...item, ...agendaForm, image: finalImage, localImage: finalImage }
            : item
        )
      );
    } else {
      setAgendaList((prev) => [
        {
          id: Date.now(),
          ...agendaForm,
          image: finalImage,
          localImage: finalImage,
        },
        ...prev,
      ]);
    }
    resetAgendaForm();
  };

  const handleEditAgenda = (item) => {
    setEditingAgendaId(item.id);
    setAgendaForm({
      title: item.title || '',
      date: item.date || '',
      location: item.location || '',
      description: item.description || item.excerpt || '',
      image: item.localImage || item.image || '',
    });
  };

  // --- CRUD PERANGKAT DESA ---
  const resetPerangkatForm = () => {
    setEditingPerangkatId(null);
    setPerangkatForm({
      unsur: 'Unsur Staf Sekretariat (Kaur)',
      jabatan: '',
      nama: '',
      wilayah: 'Dusun Krajan',
      tugas: '',
      image: '',
    });
  };

  const handleSavePerangkat = (e) => {
    e.preventDefault();
    if (!perangkatForm.jabatan.trim() || !perangkatForm.nama.trim()) return;
    const finalImage = perangkatForm.image.trim() || '/assets/struktur-pemerintahan/logo-desa.png';

    if (editingPerangkatId !== null) {
      setPerangkatList((prev) =>
        prev.map((p) =>
          p.id === editingPerangkatId ? { ...p, ...perangkatForm, image: finalImage } : p
        )
      );
    } else {
      setPerangkatList((prev) => [...prev, { id: Date.now(), ...perangkatForm, image: finalImage }]);
    }
    resetPerangkatForm();
  };

  const handleEditPerangkat = (p) => {
    setEditingPerangkatId(p.id);
    setPerangkatForm({
      unsur: p.unsur || 'Unsur Staf Sekretariat (Kaur)',
      jabatan: p.jabatan || '',
      nama: p.nama || '',
      wilayah: p.wilayah || '',
      tugas: p.tugas || '',
      image: p.image || '',
    });
  };

  const navButtons = [
    { id: 'ringkasan', label: 'Ringkasan Dashboard' },
    { id: 'potensi', label: 'Kelola Potensi & UMKM' },
    { id: 'berita', label: 'Kelola Berita Desa' },
    { id: 'agenda', label: 'Kelola Agenda Desa' },
    { id: 'perangkat', label: 'Profil & Perangkat Desa' },
    { id: 'pesan', label: 'Pesan & Aspirasi Warga' },
  ];

  const tabHeadingMap = {
    ringkasan: { title: 'Ringkasan Dashboard', sub: 'Sistem Informasi & Potensi Desa Bendungan' },
    potensi: { title: 'Kelola Potensi & UMKM', sub: 'Tambah, ubah, dan unggah foto potensi serta UMKM desa' },
    berita: { title: 'Kelola Berita Desa', sub: 'Publikasi kabar, pengumuman, dan foto kegiatan warga' },
    agenda: { title: 'Kelola Agenda Desa', sub: 'Jadwal musyawarah, pelayanan, dan kegiatan desa' },
    perangkat: { title: 'Profil & Perangkat Desa', sub: 'Sistem Informasi & Potensi Desa Bendungan' },
    pesan: { title: 'Pesan & Aspirasi Warga', sub: 'Daftar pesan masuk dari formulir halaman Kontak' },
  };

  const currentHeading = tabHeadingMap[activeTab];

  return (
    <div style={{ minHeight: '100vh', display: 'flex', background: 'var(--color-bg)' }}>
      {/* Sidebar */}
      <aside
        style={{
          position: 'sticky',
          top: 0,
          height: '100vh',
          overflowY: 'auto',
          width: 264,
          background: 'var(--color-secondary)',
          color: '#e5efed',
          padding: '24px 16px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          flexShrink: 0,
        }}
      >
        <div>
          <div style={{ paddingInline: 8, marginBottom: 24 }}>
            <div style={{ fontSize: 10, letterSpacing: '0.08em', color: '#9bc4bc', fontWeight: 700 }}>
              PORTAL ADMINISTRATOR
            </div>
            <div style={{ fontSize: 20, fontWeight: 800, color: '#fff', marginTop: 4 }}>
              Desa Bendungan
            </div>
            <div style={{ fontSize: 12, color: '#9bc4bc', marginTop: 2 }}>
              Kec. Gondang · Tulungagung
            </div>
          </div>

          <nav aria-label="Menu Admin" style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
            {navButtons.map((btn) => {
              const active = activeTab === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setActiveTab(btn.id)}
                  style={{
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '12px 14px',
                    borderRadius: 10,
                    border: 'none',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: 13,
                    fontWeight: active ? 700 : 500,
                    background: active ? 'var(--color-primary)' : 'transparent',
                    color: active ? '#fff' : '#d2e4e0',
                  }}
                >
                  <span>{btn.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8, marginTop: 24 }}>
          <Link
            to="/"
            className="btn"
            style={{
              background: 'rgba(255,255,255,0.08)',
              color: '#fff',
              border: '1px solid rgba(255,255,255,0.16)',
              justifyContent: 'center',
            }}
          >
            Lihat Website Publik ↗
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn"
            style={{
              background: 'rgba(255,255,255,0.06)',
              color: '#f3f7f6',
              border: '1px solid rgba(255,255,255,0.14)',
              justifyContent: 'center',
            }}
          >
            Keluar / Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column' }}>
        <header
          style={{
            background: 'var(--color-surface)',
            borderBottom: '1px solid var(--color-border)',
            padding: '16px 28px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div>
            <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800 }}>{currentHeading.title}</h1>
            <p style={{ margin: '2px 0 0', fontSize: 13, color: 'var(--color-text-muted)' }}>
              {currentHeading.sub}
            </p>
          </div>
          <span
            style={{
              fontSize: 12,
              fontWeight: 700,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'var(--color-primary-soft)',
              color: 'var(--color-primary)',
            }}
          >
            Operator Aktif
          </span>
        </header>

        <main style={{ padding: 28, display: 'flex', flexDirection: 'column', gap: 24 }}>
          {activeTab === 'ringkasan' && (
            <>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(190px, 1fr))', gap: 16 }}>
                <div className="card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Total Potensi &amp; UMKM</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{potensiList.length}</div>
                </div>
                <div className="card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Berita Dipublikasikan</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{beritaList.length}</div>
                </div>
                <div className="card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Agenda Kegiatan</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{agendaList.length}</div>
                </div>
                <div className="card" style={{ padding: 20 }}>
                  <div style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>Perangkat Desa</div>
                  <div style={{ fontSize: 28, fontWeight: 800, marginTop: 4 }}>{perangkatList.length}</div>
                </div>
              </div>

              <div className="card" style={{ padding: 20 }}>
                <h2 style={{ margin: '0 0 8px', fontSize: 18 }}>Pintasan Pengelolaan Cepat</h2>
                <p style={{ margin: '0 0 16px', fontSize: 13, color: 'var(--color-text-muted)' }}>
                  Pilih menu di sidebar kiri atau gunakan tombol di bawah untuk membuka modul pengelolaan data desa.
                </p>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  <button type="button" className="btn btn-primary" onClick={() => setActiveTab('potensi')}>
                    + Kelola Potensi &amp; UMKM
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('berita')}>
                    + Kelola Berita Desa
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('agenda')}>
                    + Kelola Agenda Desa
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={() => setActiveTab('perangkat')}>
                    + Profil &amp; Perangkat Desa
                  </button>
                </div>
              </div>
            </>
          )}

          {activeTab === 'potensi' && (
            <div style={{ display: 'grid', gap: 20 }}>
              <form onSubmit={handleSavePotensi} className="card" style={{ padding: 22, display: 'grid', gap: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>
                  {editingPotensiId !== null ? 'Edit Potensi / UMKM' : 'Tambah Potensi / UMKM Baru'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Nama potensi atau UMKM"
                    value={potensiForm.name}
                    onChange={(e) => setPotensiForm({ ...potensiForm, name: e.target.value })}
                  />
                  <FilterSelect
                    label="Kategori Potensi"
                    value={potensiForm.category}
                    options={POTENSI_CATEGORIES.filter((c) => c !== 'Semua Kategori')}
                    onChange={(val) => setPotensiForm({ ...potensiForm, category: val })}
                  />
                  <FilterSelect
                    label="Dusun"
                    value={potensiForm.dusun}
                    options={DUSUN_OPTIONS.filter((d) => d !== 'Semua Dusun')}
                    onChange={(val) => setPotensiForm({ ...potensiForm, dusun: val })}
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  className="input-field"
                  placeholder="Ringkasan potensi / produk unggulan"
                  value={potensiForm.excerpt}
                  onChange={(e) => setPotensiForm({ ...potensiForm, excerpt: e.target.value })}
                />

                <ImageUploaderField
                  label="Gambar Potensi / UMKM"
                  value={potensiForm.image}
                  onChange={(img) => setPotensiForm({ ...potensiForm, image: img })}
                />

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-primary">
                    {editingPotensiId !== null ? 'Simpan Perubahan' : 'Tambah Potensi'}
                  </button>
                  {editingPotensiId !== null && (
                    <button type="button" className="btn btn-secondary" onClick={resetPotensiForm}>
                      Batal
                    </button>
                  )}
                </div>
              </form>

              <div style={{ display: 'grid', gap: 12 }}>
                {potensiList.map((item) => (
                  <div
                    key={item.id}
                    className="card"
                    style={{ padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                      <SmartImage
                        localSrc={item.localImage || item.image}
                        fallbackSrc={item.image}
                        alt={item.name}
                        style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: 15 }}>{item.name}</strong>
                        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {item.category} · {item.dusun}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button type="button" className="btn btn-secondary" onClick={() => handleEditPotensi(item)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setPotensiList((prev) => prev.filter((p) => p.id !== item.id))}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'berita' && (
            <div style={{ display: 'grid', gap: 20 }}>
              <form onSubmit={handleSaveBerita} className="card" style={{ padding: 22, display: 'grid', gap: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>
                  {editingBeritaId !== null ? 'Edit Berita Desa' : 'Tambah Berita Desa'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Judul berita"
                    value={beritaForm.title}
                    onChange={(e) => setBeritaForm({ ...beritaForm, title: e.target.value })}
                  />
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Kategori berita"
                    value={beritaForm.category}
                    onChange={(e) => setBeritaForm({ ...beritaForm, category: e.target.value })}
                  />
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Tanggal terbit"
                    value={beritaForm.date}
                    onChange={(e) => setBeritaForm({ ...beritaForm, date: e.target.value })}
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  className="input-field"
                  placeholder="Ringkasan isi berita"
                  value={beritaForm.excerpt}
                  onChange={(e) => setBeritaForm({ ...beritaForm, excerpt: e.target.value })}
                />

                <ImageUploaderField
                  label="Gambar Berita"
                  value={beritaForm.image}
                  onChange={(img) => setBeritaForm({ ...beritaForm, image: img })}
                />

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-primary">
                    {editingBeritaId !== null ? 'Simpan Perubahan' : 'Publikasikan Berita'}
                  </button>
                  {editingBeritaId !== null && (
                    <button type="button" className="btn btn-secondary" onClick={resetBeritaForm}>
                      Batal
                    </button>
                  )}
                </div>
              </form>

              <div style={{ display: 'grid', gap: 12 }}>
                {beritaList.map((item) => (
                  <div
                    key={item.id}
                    className="card"
                    style={{ padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                      <SmartImage
                        localSrc={item.localImage || item.image}
                        fallbackSrc={item.image}
                        alt={item.title}
                        style={{ width: 64, height: 48, objectFit: 'cover', borderRadius: 6, flexShrink: 0 }}
                      />
                      <div style={{ minWidth: 0 }}>
                        <strong style={{ display: 'block', fontSize: 15 }}>{item.title}</strong>
                        <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                          {item.category} · {item.date}
                        </span>
                      </div>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button type="button" className="btn btn-secondary" onClick={() => handleEditBerita(item)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setBeritaList((prev) => prev.filter((b) => b.id !== item.id))}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'agenda' && (
            <div style={{ display: 'grid', gap: 20 }}>
              <form onSubmit={handleSaveAgenda} className="card" style={{ padding: 22, display: 'grid', gap: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>
                  {editingAgendaId !== null ? 'Edit Agenda Desa' : 'Tambah Agenda Desa'}
                </h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Nama / judul agenda"
                    value={agendaForm.title}
                    onChange={(e) => setAgendaForm({ ...agendaForm, title: e.target.value })}
                  />
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Tanggal & waktu"
                    value={agendaForm.date}
                    onChange={(e) => setAgendaForm({ ...agendaForm, date: e.target.value })}
                  />
                  <input
                    type="text"
                    required
                    className="input-field"
                    placeholder="Lokasi kegiatan"
                    value={agendaForm.location}
                    onChange={(e) => setAgendaForm({ ...agendaForm, location: e.target.value })}
                  />
                </div>

                <textarea
                  rows={3}
                  required
                  className="input-field"
                  placeholder="Keterangan agenda kegiatan"
                  value={agendaForm.description}
                  onChange={(e) => setAgendaForm({ ...agendaForm, description: e.target.value })}
                />

                <div style={{ display: 'flex', gap: 10 }}>
                  <button type="submit" className="btn btn-primary">
                    {editingAgendaId !== null ? 'Simpan Perubahan' : 'Tambah Agenda'}
                  </button>
                  {editingAgendaId !== null && (
                    <button type="button" className="btn btn-secondary" onClick={resetAgendaForm}>
                      Batal
                    </button>
                  )}
                </div>
              </form>

              <div style={{ display: 'grid', gap: 12 }}>
                {agendaList.map((item) => (
                  <div
                    key={item.id}
                    className="card"
                    style={{ padding: 14, display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}
                  >
                    <div style={{ minWidth: 0 }}>
                      <strong style={{ display: 'block', fontSize: 15 }}>{item.title}</strong>
                      <span style={{ fontSize: 12, color: 'var(--color-text-muted)' }}>
                        {item.dateLabel || item.date} · {item.location}
                      </span>
                    </div>
                    <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                      <button type="button" className="btn btn-secondary" onClick={() => handleEditAgenda(item)}>
                        Edit
                      </button>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => setAgendaList((prev) => prev.filter((a) => a.id !== item.id))}
                      >
                        Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'perangkat' && (
            <div style={{ display: 'grid', gap: 20 }}>
              <div className="card" style={{ padding: 24 }}>
                <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800 }}>
                  Data Profil &amp; Perangkat Desa Bendungan
                </h2>
                <p style={{ margin: '0 0 18px', fontSize: 13, color: 'var(--color-text-muted)' }}>
                  {profilRingkasan}
                </p>

                <div style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
                  {perangkatList.map((p) => (
                    <div
                      key={p.id}
                      style={{
                        background: '#f2f6f5',
                        borderRadius: 10,
                        padding: '14px 18px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                        <SmartImage
                          localSrc={p.image}
                          fallbackSrc="/assets/struktur-pemerintahan/logo-desa.png"
                          alt={p.nama}
                          style={{
                            width: 48,
                            height: 48,
                            borderRadius: '50%',
                            objectFit: 'cover',
                            background: '#fff',
                            flexShrink: 0,
                          }}
                        />
                        <div style={{ fontSize: 14 }}>
                          <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-primary)' }}>
                            {p.unsur}
                          </div>
                          <strong>{p.jabatan}:</strong> <span>{p.nama}</span>
                          {p.tugas && (
                            <div style={{ fontSize: 12, color: 'var(--color-text-muted)', marginTop: 2 }}>
                              {p.tugas}
                            </div>
                          )}
                          {p.wilayah && (
                            <div style={{ fontSize: 11, color: 'var(--color-text-muted)' }}>{p.wilayah}</div>
                          )}
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8, flexShrink: 0 }}>
                        <button type="button" className="btn btn-secondary" onClick={() => handleEditPerangkat(p)}>
                          Edit
                        </button>
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => setPerangkatList((prev) => prev.filter((item) => item.id !== p.id))}
                        >
                          Hapus
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={handleSavePerangkat}
                  style={{
                    borderTop: '1px solid var(--color-border)',
                    paddingTop: 20,
                    display: 'grid',
                    gap: 14,
                  }}
                >
                  <h3 style={{ margin: 0, fontSize: 16, fontWeight: 700 }}>
                    {editingPerangkatId !== null ? 'Edit Perangkat Desa' : 'Tambah Perangkat Desa'}
                  </h3>

                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
                    <FilterSelect
                      label="Unsur Perangkat Desa"
                      value={perangkatForm.unsur}
                      options={[
                        'Pimpinan Desa',
                        'Unsur Staf Sekretariat (Kaur)',
                        'Pelaksana Teknis Lapangan (Kasi)',
                        'Pelaksana Kewilayahan (Kepala Dusun)',
                      ]}
                      onChange={(val) => setPerangkatForm({ ...perangkatForm, unsur: val })}
                    />
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="Jabatan (cth: Kaur Keuangan)"
                      value={perangkatForm.jabatan}
                      onChange={(e) => setPerangkatForm({ ...perangkatForm, jabatan: e.target.value })}
                    />
                    <input
                      type="text"
                      required
                      className="input-field"
                      placeholder="Nama lengkap perangkat desa"
                      value={perangkatForm.nama}
                      onChange={(e) => setPerangkatForm({ ...perangkatForm, nama: e.target.value })}
                    />
                    <input
                      type="text"
                      className="input-field"
                      placeholder="Wilayah / Unit kerja"
                      value={perangkatForm.wilayah}
                      onChange={(e) => setPerangkatForm({ ...perangkatForm, wilayah: e.target.value })}
                    />
                  </div>

                  <input
                    type="text"
                    className="input-field"
                    placeholder="Uraian tugas / bidang pelayanan"
                    value={perangkatForm.tugas}
                    onChange={(e) => setPerangkatForm({ ...perangkatForm, tugas: e.target.value })}
                  />

                  <ImageUploaderField
                    label="Foto Perangkat Desa"
                    value={perangkatForm.image}
                    onChange={(img) => setPerangkatForm({ ...perangkatForm, image: img })}
                  />

                  <div style={{ display: 'flex', gap: 10 }}>
                    <button type="submit" className="btn btn-primary">
                      {editingPerangkatId !== null ? 'Simpan Perubahan' : 'Tambah Perangkat Desa'}
                    </button>
                    {editingPerangkatId !== null && (
                      <button type="button" className="btn btn-secondary" onClick={resetPerangkatForm}>
                        Batal
                      </button>
                    )}
                  </div>
                </form>

                <div style={{ borderTop: '1px solid var(--color-border)', marginTop: 20, paddingTop: 18 }}>
                  <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 13, fontWeight: 600 }}>
                    Keterangan Ringkasan Profil Desa
                    <input
                      type="text"
                      className="input-field"
                      value={profilRingkasan}
                      onChange={(e) => setProfilRingkasan(e.target.value)}
                    />
                  </label>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'pesan' && (
            <div className="card" style={{ padding: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <h2 style={{ margin: 0, fontSize: 18 }}>Pesan Masuk Warga ({pesanList.length})</h2>
              </div>
              {pesanLoading ? (
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>Memuat pesan warga...</p>
              ) : pesanList.length === 0 ? (
                <p style={{ margin: 0, fontSize: 14, color: 'var(--color-text-muted)' }}>
                  Belum ada pesan masuk dari halaman Kontak.
                </p>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  {pesanList.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        border: '1px solid var(--color-border)',
                        borderRadius: 'var(--radius-md)',
                        padding: 14,
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'flex-start',
                        gap: 12,
                        background: '#fff',
                      }}
                    >
                      <div style={{ minWidth: 0 }}>
                        <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--color-primary)', marginBottom: 4 }}>
                          {msg.subjek}
                        </div>
                        <div style={{ fontWeight: 700, fontSize: 15 }}>
                          {msg.nama} <span style={{ fontWeight: 500, fontSize: 13, color: 'var(--color-text-muted)' }}>({msg.email})</span>
                        </div>
                        <p style={{ margin: '6px 0 0', fontSize: 13.5, color: 'var(--color-text)' }}>{msg.pesan}</p>
                      </div>
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => handleDeletePesan(msg.id)}
                        style={{ minHeight: 34, padding: '0 12px', flexShrink: 0 }}
                      >
                        Hapus
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}