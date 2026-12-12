export const HERO_SLIDES = [
  {
    src: '/assets/header/persawahan1.jpg',
    alt: 'Persawahan Desa Bendungan, Kecamatan Gondang, Tulungagung',
    label: 'Persawahan 1',
  },
  {
    src: '/assets/header/balai-desa.jpg',
    alt: 'Balai Desa Bendungan',
    label: 'Balai Desa',
  },
  {
    src: '/assets/header/dam-paingan.jpg',
    alt: 'Dam Paingan Desa Bendungan',
    label: 'Dam Paingan',
  },
];

export const PENGURUS_KONTAK = [
  {
    jabatan: 'Kepala Desa',
    nama: 'Sri Suryatin, S.KM',
    telepon: '0812-0000-0001', // Ganti dengan nomor asli bila diperlukan
  },
  {
    jabatan: 'Sekretaris Desa',
    nama: 'Suharmanto',
    telepon: '0812-0000-0002', // Ganti dengan nomor asli bila diperlukan
  },
];

export const DESA_INFO = {
  brandName: 'BENDUNGAN',
  brandSub: 'Informasi & Potensi Desa',
  eyebrow: 'Desa Bendungan · Kecamatan Gondang · Tulungagung',
  heroTitle: 'Kenali Desa, Temukan Potensinya',
  heroDescription:
    'Platform pusat informasi terpadu dan pemetaan potensi lokal pertanian, UMKM, serta transparansi layanan publik Desa Bendungan.',
  heroImage: '/assets/header/persawahan1.jpg',
  heroSlides: HERO_SLIDES,
  stats: [
    { value: '2', label: 'DUSUN RESMI' },
    { value: '2621', label: 'JUMLAH PENDUDUK' },
    { value: '131,7 Ha', label: 'LUAS WILAYAH' },
    { value: '20+', label: 'TITIK POTENSI DESA' },
  ],
  quickAudiences: [
    {
      id: 'masyarakat',
      title: 'Masyarakat Desa',
      subtitle: 'Layanan & Administrasi',
      desc: 'Surat pengantar, KK/KTP, jadwal posyandu, dan pengaduan langsung.',
      cta: 'Akses Layanan',
      to: '/kontak',
    },
    {
  id: 'pengunjung',
  title: 'Pengunjung Desa',
  subtitle: 'Wisata & Peta Lokasi',
  desc: 'Panduan rute, lokasi wisata/irigasi, serta asal-usul Desa Bendungan.',
  cta: 'Buka Profil Desa',
  to: '/profil-desa',
},
    {
      id: 'umkm',
      title: 'Pelaku UMKM',
      subtitle: 'Promosi & Pendataan',
      desc: 'Direktori komoditas, UMKM lokal terdata, dan pemetaan potensi desa.',
      cta: 'Katalog Potensi',
      to: '/potensi-desa',
    },
    {
      id: 'pemuda',
      title: 'Generasi Muda',
      subtitle: 'Berita & Agenda',
      desc: 'Dokumentasi kegiatan warga, musyawarah, dan agenda kemasyarakatan.',
      cta: 'Berita & Agenda',
      to: '/berita',
    },
  ],
  contactCta: {
    title: 'Butuh Bantuan atau Informasi Layanan Desa?',
    desc: 'Petugas pelayanan Desa Bendungan siap membantu keperluan administrasi kependudukan, konsultasi potensi usaha, maupun informasi teknis perizinan secara terpadu.',
    ctaLabel: 'Hubungi Kontak Pelayanan Desa',
    to: '/kontak',
  },
  footer: {
    summary:
      'Pemerintah Desa Bendungan, Kecamatan Gondang, Kabupaten Tulungagung, Jawa Timur 66263. Pusat integrasi data potensi agraria, kependudukan, tata ruang wilayah, dan transparansi layanan masyarakat.',
    hours: [
      { days: 'Senin – Kamis', time: '08.00 – 15.00 WIB' },
      { days: 'Jumat', time: '08.00 – 11.00 WIB' },
      { days: 'Sabtu – Minggu', time: 'Tutup Pelayanan' },
    ],
    address:
      'Jl. Raya Bendungan No. 12, Kecamatan Gondang, Kabupaten Tulungagung, Jawa Timur 66263',
    plusCode:
      'WRHV+WX2, Krajan, Bendungan, Kec. Gondang, Kabupaten Tulungagung, Jawa Timur 66263',
    phone: '+62 813 3071 633',
    whatsappNumber: '628133071633',
    email: 'desabendungan.official@gmail.com',
    pengurus: PENGURUS_KONTAK,
  },
  faqPelayanan: [
    {
      id: 'faq-1',
      question: 'Bagaimana prosedur pendaftaran UMKM ke katalog potensi desa?',
      answer:
        'Pelaku usaha warga Desa Bendungan dapat langsung datang ke Balai Desa atau menghubungi petugas pelayanan dengan membawa data usaha dan foto produk. Pendataan ke katalog tidak dipungut biaya apapun (gratis).',
      badge: 'Bebas Biaya / Non-Pungutan',
    },
    {
      id: 'faq-2',
      question: 'Bagaimana cara mengurus surat keterangan ke balai desa?',
      answer:
        'Warga dapat langsung datang membawa KTP dan KK asli ke loket pelayanan kantor balai desa pada jam kerja Senin – Jumat, atau mengirimkan berkas data awal terlebih dahulu melalui kontak WhatsApp petugas layanan.',
      badge: 'Proses Cepat & Langsung di Kantor',
    },
    {
      id: 'faq-3',
      question: 'Apakah kantor desa melayani surat pengantar secara daring?',
      answer:
        'Saat ini pelayanan permohonan pengantar surat (SKCK, Keterangan Usaha, Keterangan Domisili, dll) dapat diajukan permohonan pracetaknya via WhatsApp resmi Sekretariat Desa. Tanda tangan basah dan legalisasi stempel tetap diambil di loket pelayanan kantor desa.',
      badge: 'Pra-Cetak Cepat via WhatsApp',
    },
  ],
};