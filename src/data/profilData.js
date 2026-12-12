export const PROFIL_DESA = {
  eyebrow: 'SEJARAH DESA',
  title: 'Sejarah Desa Bendungan',
  subtitle:
    'Mengenal sejarah, letak geografis, visi misi pembangunan, dan potensi kemasyarakatan Desa Bendungan, Kecamatan Gondang, Kabupaten Tulungagung.',
  sejarahParagraphs: [
    'Desa Bendungan merupakan salah satu dari Satuan Wilayah Pengembangan (SWP) Desa yang terletak di wilayah administrasi Kecamatan Gondang, Kabupaten Tulungagung, yang juga merupakan wilayah peninggalan Zaman Penjajahan Hindia Belanda.',
    'Para sesepuh dan tokoh masyarakat menuturkan berdasarkan cerita dari nenek moyang, bahwa Desa Bendungan terbentuk bermula dari masa penjajahan Belanda pada tahun 1898 yang pada waktu itu membangun sebuah Bendungan / Dam yang difungsikan untuk mengatur irigasi di lahan pertanian di wilayah Kecamatan Gondang. Berdasarkan kebiasaan bahwa nenek moyang untuk mengenali setiap tempat selalu mengingat sesuatu peristiwa besar yang pernah terjadi atau bangunan yang ada di tempat tersebut, sehingga dengan adanya salah satu peninggalan besar yang mudah diketahui dan diingat masyarakat, maka Bendungan / Dam Paingan diabadikan menjadi nama desa yaitu Desa Bendungan sampai sekarang ini, dengan kepala desa yang pertama bernama Hiro Kromo, yang menjabat selama 30 tahun dengan peninggalan dan keturunannya yang masih ada selama ini di dukuh Pajaran.',
    'Sejak berdiri menjadi sebuah desa yang diakui pemerintah, Desa Bendungan terus-menerus mengalami peningkatan perubahan utamanya dalam memenuhi kebutuhan dasar (Sandang, Pangan, dan Papan) yang pada waktu itu zaman penjajahan dirasakan sangat sulit, yang berangsur-angsur bisa terpenuhi dan masa sekarang meningkat kepada kebutuhan-kebutuhan yang bersifat sekunder atau tersier. Sehingga tokoh-tokoh yang ada di Desa Bendungan dan generasi muda sekarang, wajib menghargai dan menghormati serta bersama-sama saling bahu-membahu dan kegotongroyongan membangun dan mewujudkan Desa Bendungan sesuai dengan cita-cita pendiri desa Bendungan ini, yaitu Desa Bendungan dengan masyarakatnya yang hidup dengan kesejahteraan, berlandaskan motto Jawa ‘Gemah Ripah Loh Jinawi, Toto Tentrem Kerto Raharjo’.',
  ],
  sejarahPhotos: [
    {
      id: 'foto-1',
      caption: 'Lanskap Persawahan Desa',
      localSrc: '/assets/persawahan1.jpg',
      fallbackSrc:
        'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80',
    },
    {
      id: 'foto-2',
      caption: 'Saluran Irigasi Dam Paingan',
      localSrc: '/assets/dam-paingan.jpg',
    },
  ],
  dataWilayah: {
    luasWilayah: '131,7 Ha',
    pembagianDusun: ['Dusun Krajan', 'Dusun Patoman'],
    batasWilayah: [
      { arah: 'Utara', keterangan: 'Desa Mojoarum' },
      { arah: 'Selatan', keterangan: 'Desa Notorejo dan Kabupaten Trenggalek' },
      { arah: 'Barat', keterangan: 'Desa Mojoarum, Desa Sidomulyo, Desa Notorejo' },
      { arah: 'Timur', keterangan: 'Desa Ngrendeng, Desa Gondang, Desa Sepatan' },
    ],
  },
  visi: 'Mewujudkan Desa Bendungan yang Produktif, Mandiri, dan Sejahtera.',
  misi: [
    {
      kode: 'MISI 01',
      judul: 'Penguatan Ekonomi Desa',
      deskripsi:
        'Meningkatkan produktivitas agribisnis, modernisasi tata niaga hasil bumi, dan pemberdayaan pelaku UMKM lokal berbasis keunggulan komoditas.',
    },
    {
      kode: 'MISI 02',
      judul: 'Tatakelola Pemerintahan Desa',
      deskripsi:
        'Menyelenggarakan tatakelola pemerintahan desa yang bersih, terbuka dan cepat tanggap dalam melayani kebutuhan masyarakat.',
    },
    {
      kode: 'MISI 03',
      judul: 'Digitalisasi Layanan Warga',
      deskripsi:
        'Mempermudah administrasi kependudukan dan penyebaran informasi desa melalui portal digital cepat, mudah, dan transparan.',
    },
    {
      kode: 'MISI 04',
      judul: 'Kelestarian & Kearifan Lokal',
      deskripsi:
        'Menjaga keasrian ekosistem alam desa, konservasi sumber mata air, serta melestarikan adat istiadat dan paguyuban pemuda.',
    },
  ],
  strukturPemerintahan: {
    kepalaDesa: {
      badge: 'Pejabat',
      jabatan: 'Kepala Desa Bendungan',
      nama: 'SRI SURYATIN S.KM',
      tugas: 'Pemegang Kekuasaan Pengelolaan Keuangan & Pemerintahan Desa',
      localSrc: '/assets/struktur-pemerintahan/Sri Suryatin S.KM (Pejabat Kepala Desa).jpg',
      fallbackSrc:
        'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
    },
    sekretarisDesa: {
      jabatan: 'Sekretaris Desa',
      nama: 'SUHARMANTO',
      tugas: 'Koordinator Administrasi, Perencanaan, dan Keuangan Desa',
      localSrc: '/assets/struktur-pemerintahan/Suharmanto (Sekretaris).jpg',
      fallbackSrc:
        'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&q=80',
    },
    kaur: [
      {
        jabatan: 'Kaur Keuangan',
        nama: 'IRMA NURJANAH, S.Pd',
        tugas: 'Pengelolaan penatausahaan keuangan dan kas APBDes',
        localSrc: '/assets/struktur-pemerintahan/Irma Nurjanah, S.Pd (Kaur Keuangan).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80',
      },
      {
        jabatan: 'Kaur Perencanaan',
        nama: 'HERU KUSWANTO, ST',
        tugas: 'Administrasi umum, aset, dan penyusunan RKPD',
        localSrc: '/assets/struktur-pemerintahan/Heru Kuswanto, ST (Kaur Perencanaan).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
      },
      {
        jabatan: 'Kaur Umum',
        nama: 'IMAM MASTUR',
        tugas: 'Persuratan, perlengkapan kantor, dan administrasi perangkat desa',
        localSrc: '/assets/struktur-pemerintahan/Imam Mastur (Kaur Umum).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
      },
    ],
    kasi: [
      {
        jabatan: 'Kasi Pemerintahan',
        nama: 'SRIANI',
        tugas: 'Tata praja kependudukan, pertanahan, ketertiban umum',
        localSrc: '/assets/struktur-pemerintahan/Sriani (Kasi Pemerintahan).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80',
      },
      {
        jabatan: 'Kasi Kesejahteraan & Pelayanan',
        nama: 'IMAM KANAFI',
        tugas: 'Sosial kemasyarakatan, bantuan publik, & pemberdayaan',
        localSrc: '/assets/struktur-pemerintahan/Imam Kanafi (Kasi Kesejahteraan dan pelayanan).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80',
      },
    ],
    kasun: [
      {
        jabatan: 'Kepala Dusun Krajan (Kasun Krajan)',
        nama: 'SUWANDI',
        localSrc: '/assets/struktur-pemerintahan/Suwandi (Kasun Krajan).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
      },
      {
        jabatan: 'Kepala Dusun Patoman (Kasun Patoman)',
        nama: 'PARYAJI',
        localSrc: '/assets/struktur-pemerintahan/Paryaji ( Kasun Patoman ).jpg',
        fallbackSrc:
          'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80',
      },
    ],
  },
  lembagaKemasyarakatan: [
    {
      nama: 'Badan Permusyawaratan Desa (BPD)',
      deskripsi:
        'Fungsi pengawasan kinerja pemerintah desa, penampung aspirasi masyarakat, serta penyusunan Peraturan Desa bersama Kepala Desa.',
      peran: 'Peran: Pengawasan & Regulasi',
    },
    {
      nama: 'Lembaga Pemberdayaan Masyarakat (LPMD)',
      deskripsi:
        'Mitra pemerintah desa dalam merencanakan, melaksanakan, dan menumbuhkembangkan prakarsa gotong royong swadaya masyarakat.',
      peran: 'Peran: Partisipasi Swadaya',
    },
    {
      nama: 'Karang Taruna Tunas Bhakti',
      deskripsi:
        'Wadah pengembangan generasi muda dalam kegiatan sosial kemasyarakatan, keolahragaan, kepeloporan, dan kewirausahaan digital.',
      peran: 'Peran: Kepemudaan & Kreativitas',
    },
    {
      nama: 'Tim Penggerak PKK',
      deskripsi:
        'Pemberdayaan kesejahteraan keluarga melalui program posyandu, pencegahan stunting, pemanfaatan pekarangan, dan ketahanan pangan.',
      peran: 'Peran: Kesejahteraan Keluarga',
    },
  ],
  petaWilayahRingkas: {
    sketsaCaption: 'Residentie Kediri - Regentschap Toeloengoegoeng',
    sketsaBadge: 'Arsip Peta Sketsa Desa',
    sketsaLocalSrc: '/assets/peta-sketsa-15000.jpg',
    sketsaFallbackSrc: '/assets/peta-sketsa-15000.jpg',
    legenda: [
      'Gardu / Pos Pantau',
      'Kantor Desa',
      'Balai Desa',
      'Sawah / Kawasan Tani',
      'Jalan Besar / Utama',
      'Sungai / Dam Paingan',
    ],
    delineasi: [
      {
        judul: 'Dusun Krajan (Wilayah Utara)',
        tag: 'Bagian Utara / Atas',
        deskripsi:
          'Mencakup blok permukiman Bl. Krajan, Bl. Bendoengan, Bl. Padjaram, serta kawasan strategis saluran Dam Paingan.',
      },
      {
        judul: 'Dusun Patoman (Wilayah Selatan)',
        tag: 'Bagian Selatan / Bawah',
        deskripsi:
          'Mencakup blok permukiman Bl. Patoman, Bl. Ngampel, Kongsi, hingga perbatasan Tjangkring dan Desa Sepatan.',
      },
    ],
  },
};
