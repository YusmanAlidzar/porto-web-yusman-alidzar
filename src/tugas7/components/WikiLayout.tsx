import type { ReactNode } from 'react';

interface WikiLayoutProps {
  children: ReactNode;
  studentName: string;
  studentNim: string;
}

/**
 * Komponen tata letak utama bergaya Wikipedia Vector (Masthead, Sidebar, Tabs, Category, Footer).
 */
export function WikiLayout({ children, studentName, studentNim }: WikiLayoutProps) {
  return (
    <>
      <header className="wiki-header">
        <a href="./index.html" className="wiki-brand">
          <img src="./assets/img/logo.png" alt="Logo Yusman Alidzar Abdulah" className="site-logo" />
          <div>
            <div className="wiki-wordmark">YUSMAN'S PAGE</div>
            <div className="wiki-tagline">Web Portofolio &amp; Tugas Pengembangan Aplikasi Web</div>
          </div>
        </a>
        <div className="wiki-header-meta">
          <span>{studentName} ({studentNim})</span>
          <a href="https://github.com/YusmanAlidzar" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </header>

      <div className="layout">
        <nav className="sidebar" aria-label="Main Navigation">
          <div className="nav-section">Navigasi</div>
          <a href="./index.html" className="nav-link">Halaman Utama (Profil)</a>
          <a href="./tugas.html" className="nav-link">Katalog Tugas</a>
          <a href="./tugas-6.html" className="nav-link">Tugas 6 (TS &amp; Vite)</a>
          <a href="./tugas-7.html" className="nav-link active">Tugas 7 (React UI)</a>
          <a href="./tugas-8.html" className="nav-link">Tugas 8 (React API)</a>

          <div className="nav-section">Kontak &amp; Pranala</div>
          <a
            href="https://github.com/YusmanAlidzar"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            GitHub
          </a>
          <a
            href="https://www.instagram.com/yusman_alidzar/"
            target="_blank"
            rel="noopener noreferrer"
            className="nav-link"
          >
            Instagram
          </a>
        </nav>

        <main className="main-content">
          <div className="main-inner">
            <div className="wiki-tabs" role="navigation" aria-label="Tab Halaman">
              <div className="wiki-tab-group">
                <a href="./index.html" className="wiki-tab">Artikel</a>
                <a href="./tugas.html" className="wiki-tab">Katalog Tugas</a>
                <a href="./tugas-6.html" className="wiki-tab">Aplikasi Tugas 6</a>
                <a href="./tugas-7.html" className="wiki-tab active">Aplikasi Tugas 7 (React)</a>
                <a href="./tugas-8.html" className="wiki-tab">Aplikasi Tugas 8</a>
              </div>
              <div className="wiki-tab-meta">React + Vite + TypeScript</div>
            </div>

            {children}

            <footer>
              <p>
                2026 &copy; {studentName} ({studentNim}) | Portofolio &amp; Tugas-tugas Pengembangan Aplikasi Web
              </p>
            </footer>
          </div>
        </main>
      </div>
    </>
  );
}
