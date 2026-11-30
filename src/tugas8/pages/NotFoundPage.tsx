import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <section className="tugas8-page">
      <p className="tugas8-eyebrow">404</p>
      <h1>Halaman tidak ditemukan</h1>
      <p>Alamat yang diminta tidak tersedia di aplikasi ini.</p>
      <Link className="tugas8-button tugas8-button-primary" to="/">Kembali ke katalog</Link>
    </section>
  );
}
