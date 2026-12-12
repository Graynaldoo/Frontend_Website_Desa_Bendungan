import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { SmartImage } from '../components/SmartImage';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanEmail = email.trim().toLowerCase();

    if (!cleanEmail || !password) {
      setErrorMsg('Silakan isi email operator dan kata sandi terlebih dahulu.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: cleanEmail, password }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data.token) {
        setErrorMsg(data.message || 'Email operator atau kata sandi tidak sesuai.');
        return;
      }

      const storage = rememberMe ? localStorage : sessionStorage;
      storage.setItem('bendungan_admin_token', data.token);
      storage.setItem(
        'bendungan_admin_user',
        JSON.stringify({ email: data.user?.email || cleanEmail, loggedInAt: Date.now() })
      );
      navigate('/admin/dashboard');
    } catch {
      setErrorMsg('Gagal terhubung ke server autentikasi. Pastikan backend API sedang berjalan.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main
      className="admin-login-split"
      style={{
        minHeight: '100vh',
        display: 'grid',
        gridTemplateColumns: '1fr',
        background: '#ffffff',
      }}
    >
      {/* Left Column: Form */}
      <section
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '28px clamp(20px, 5vw, 64px)',
          background: '#ffffff',
        }}
      >
        {/* Top Brand Row */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <SmartImage
              localSrc="/assets/logo/logo-desa.png"
              fallbackSrc="/assets/logo/logo-desa.png"
              alt="Logo Desa Bendungan"
              style={{ width: 34, height: 34, objectFit: 'contain' }}
            />
            <div>
              <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.08em', color: 'var(--color-text-muted)' }}>
                PORTAL RESMI
              </div>
              <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--color-text)' }}>
                Desa Bendungan
              </div>
            </div>
          </div>

          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11.5,
              fontWeight: 700,
              padding: '4px 10px',
              borderRadius: 999,
              background: 'var(--color-primary-soft)',
              color: 'var(--color-primary)',
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--color-primary)' }} />
            v1.0 Stabil
          </span>
        </div>

        {/* Center Form */}
        <div style={{ width: '100%', maxWidth: 420, margin: '36px auto' }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: '0.06em',
              padding: '5px 12px',
              borderRadius: 999,
              background: 'var(--color-surface-alt)',
              color: 'var(--color-text-muted)',
              border: '1px solid var(--color-border)',
              marginBottom: 16,
            }}
          >
            AUTENTIKASI TERENKRIPSI
          </div>

          <h1 style={{ margin: '0 0 8px', fontSize: 'clamp(28px, 3.5vw, 36px)', fontWeight: 800, lineHeight: 1.15 }}>
            Masuk ke Dashboard
          </h1>
          <p style={{ margin: '0 0 24px', fontSize: 14, color: 'var(--color-text-muted)', lineHeight: 1.6 }}>
            Gunakan akun operator resmi pemerintah desa untuk mengelola modul informasi publik.
          </p>

          {errorMsg && (
            <div
              role="alert"
              style={{
                marginBottom: 16,
                padding: '10px 12px',
                borderRadius: 'var(--radius-sm)',
                background: '#fee2e2',
                color: '#991b1b',
                fontSize: 13,
                fontWeight: 600,
              }}
            >
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>
              EMAIL ATAU USERNAME
              <div style={{ position: 'relative' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 12,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--color-text-muted)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="16" x="2" y="4" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  type="email"
                  required
                  className="input-field"
                  style={{ paddingLeft: 38, background: 'var(--color-bg)' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Masukkan email operator"
                  autoComplete="username"
                />
              </div>
            </label>

            <label style={{ display: 'flex', flexDirection: 'column', gap: 6, fontSize: 11.5, fontWeight: 700, letterSpacing: '0.05em', color: 'var(--color-text-muted)' }}>
              KATA SANDI
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <span
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    left: 12,
                    color: 'var(--color-text-muted)',
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                  </svg>
                </span>
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="input-field"
                  style={{ paddingLeft: 38, paddingRight: 44, background: 'var(--color-bg)' }}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan kata sandi' : 'Lihat kata sandi'}
                  style={{
                    position: 'absolute',
                    right: 8,
                    minHeight: 34,
                    width: 34,
                    border: 'none',
                    background: 'transparent',
                    color: 'var(--color-text-muted)',
                    cursor: 'pointer',
                    fontSize: 16,
                  }}
                >
                  {showPassword ? (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M9.88 9.88a3 3 0 1 0 4.24 4.24" />
                      <path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68" />
                      <path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61" />
                      <line x1="2" x2="22" y1="2" y2="22" />
                    </svg>
                  ) : (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
            </label>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: 13 }}>
              <label style={{ display: 'inline-flex', alignItems: 'center', gap: 8, cursor: 'pointer', color: 'var(--color-text)' }}>
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  style={{ accentColor: 'var(--color-primary)', width: 16, height: 16 }}
                />
                Ingat saya
              </label>
              <Link to="/kontak" style={{ color: 'var(--color-text-muted)', fontWeight: 600 }}>
                Lupa kata sandi?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn btn-primary"
              style={{ width: '100%', minHeight: 46, fontSize: 15, opacity: isSubmitting ? 0.7 : 1 }}
            >
              {isSubmitting ? 'Memverifikasi...' : 'Masuk'}
            </button>
          </form>
        </div>

        <div style={{ fontSize: 12, color: 'var(--color-text-muted)', textAlign: 'center' }}>
          <Link to="/" style={{ color: 'var(--color-primary)', fontWeight: 600 }}>
            Kembali ke Beranda Desa Bendungan
          </Link>
        </div>
      </section>

      {/* Right Column: Visual Showcase */}
      <section
        className="admin-login-showcase"
        style={{
          display: 'none',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '32px clamp(28px, 5vw, 60px)',
          backgroundColor: '#143d34',
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          color: '#ffffff',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12 }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              padding: '6px 14px',
              borderRadius: 999,
              background: 'rgba(255,255,255,0.1)',
              fontSize: 12.5,
              fontWeight: 600,
            }}
          >
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ade80' }} />
            Sistem Informasi Desa
          </span>
          <span style={{ fontSize: 11.5, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.72)', fontWeight: 700 }}>
            KEC. GONDANG • KAB. TULUNGAGUNG
          </span>
        </div>

        <div style={{ maxWidth: 480, marginBlock: 'auto' }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: 'rgba(255,255,255,0.1)',
              border: '1px solid rgba(255,255,255,0.18)',
              display: 'grid',
              placeItems: 'center',
              marginBottom: 22,
            }}
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
              <path d="m9 12 2 2 4-4" />
            </svg>
          </div>
          <h2 style={{ margin: '0 0 14px', fontSize: 'clamp(28px, 3.2vw, 38px)', fontWeight: 800, lineHeight: 1.2 }}>
            Kelola Informasi Desa Lebih Mudah &amp; Transparan
          </h2>
          <p style={{ margin: '0 0 28px', fontSize: 15, lineHeight: 1.65, color: 'rgba(255,255,255,0.82)' }}>
            Platform tata kelola terintegrasi untuk pembaruan potensi desa, verifikasi direktori UMKM
            warga, pelaporan keuangan APBDes, dan kurasi warta publik Desa Bendungan.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {[
              { val: '100%', lbl: 'Transparansi APBD' },
              { val: '14+', lbl: 'Warta & Berita Terbit' },
              { val: '25+', lbl: 'Potensi & UMKM' },
            ].map((st) => (
              <div
                key={st.lbl}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.14)',
                  borderRadius: 12,
                  padding: '14px 12px',
                }}
              >
                <div style={{ fontSize: 22, fontWeight: 800 }}>{st.val}</div>
                <div style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>{st.lbl}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ fontSize: 12, color: 'rgba(255,255,255,0.6)' }}>
          © 2026 Pemerintah Desa Bendungan, Kabupaten Tulungagung
        </div>
      </section>

      <style>{`
        @media (min-width: 900px) {
          .admin-login-split {
            grid-template-columns: 1fr 1.05fr !important;
          }
          .admin-login-showcase {
            display: flex !important;
          }
        }
      `}</style>
    </main>
  );
}
