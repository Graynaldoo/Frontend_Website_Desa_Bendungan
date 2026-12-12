import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { ProfilDesaPage } from './pages/ProfilDesaPage';
import { PotensiPage } from './pages/PotensiPage';
import { PotensiDetailPage } from './pages/PotensiDetailPage';
import { PetaWilayahPage } from './pages/PetaWilayahPage';
import { BeritaAgendaPage } from './pages/BeritaAgendaPage';
import { BeritaDetailPage } from './pages/BeritaDetailPage';
import { KontakPage } from './pages/KontakPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function LayoutShell() {
  const { pathname } = useLocation();
  const isAdminRoute = pathname.startsWith('/admin');

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <ScrollToTop />
      {!isAdminRoute && <Navbar />}
      <div style={{ flex: 1 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/profil-desa" element={<ProfilDesaPage />} />
          <Route path="/potensi-desa" element={<PotensiPage />} />
          <Route path="/potensi-desa/:slug" element={<PotensiDetailPage />} />
          <Route path="/peta-wilayah" element={<PetaWilayahPage />} />
          <Route path="/berita" element={<BeritaAgendaPage />} />
          <Route path="/berita/:slug" element={<BeritaDetailPage />} />
          <Route path="/kontak" element={<KontakPage />} />
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
        </Routes>
      </div>
      {!isAdminRoute && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LayoutShell />
    </BrowserRouter>
  );
}
