import { NavLink, Outlet } from 'react-router-dom';

export function AppLayout() {
  return (
    <div className="tugas8-app">
      <header className="tugas8-header">
        <div className="tugas8-header-inner">
          <NavLink to="/" end className="tugas8-brand">
            <span className="tugas8-brand-mark" aria-hidden="true">B</span>
            <span>
              <strong>Book Explorer</strong>
              <small>Katalog buku dari Open Library</small>
            </span>
          </NavLink>

          <nav className="tugas8-nav" aria-label="Navigasi aplikasi">
            <NavLink to="/" end>Katalog</NavLink>
            <NavLink to="/favorites">Koleksi Saya</NavLink>
            <NavLink to="/about">Tentang</NavLink>
          </nav>

          <a className="tugas8-portfolio-link" href="./tugas.html">Portofolio</a>
        </div>
      </header>

      <main className="tugas8-main">
        <Outlet />
      </main>

      <footer className="tugas8-footer">
        Data dan sampul buku dari{' '}
        <a href="https://openlibrary.org" target="_blank" rel="noreferrer">
          Open Library
        </a>
        . Aplikasi ini tidak memerlukan API key atau layanan berbayar.
      </footer>
    </div>
  );
}
