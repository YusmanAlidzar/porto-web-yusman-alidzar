import { useState } from 'react';
import { ActionButton } from './ActionButton';

/**
 * Komponen penjelasan singkat React dengan fitur show/hide (Conditional Rendering).
 */
export function ReactExplanation() {
  const [isVisible, setIsVisible] = useState(true);

  return (
    <section id="penjelasan-react" className="tech-article">
      <h2>Penjelasan Komponen React, Props, State, dan Event Handling</h2>
      <div style={{ marginBottom: '0.75rem' }}>
        <ActionButton onClick={() => setIsVisible((prev) => !prev)}>
          {isVisible ? 'Sembunyikan Penjelasan' : 'Tampilkan Penjelasan'}
        </ActionButton>
      </div>

      {isVisible && (
        <div>
          <h3>1. Pemecahan Komponen (Component-Based UI)</h3>
          <p>
            Halaman Website Profil Mahasiswa ini dipecah menjadi file komponen terpisah di{' '}
            <code>src/tugas7/components/</code>, yaitu <code>WikiLayout</code>,{' '}
            <code>StudentProfileInfobox</code>, <code>BioSection</code>, <code>SkillCatalog</code>,{' '}
            <code>ProjectShowcase</code>, <code>ReactExplanation</code>, serta dua{' '}
            <em>reusable components</em> (<code>TagBadge</code> dan <code>ActionButton</code>).
          </p>

          <h3>2. Props (Parent ke Child)</h3>
          <p>
            Komponen induk <code>App</code> mengirimkan data dan callback melalui <code>props</code>{' '}
            ke komponen anak. Misalnya <code>StudentProfileInfobox</code> menerima{' '}
            <code>profile</code>, <code>skillCount</code>, dan <code>projectCount</code>, sedangkan{' '}
            <code>SkillCatalog</code> dan <code>ProjectShowcase</code> menerima array data serta
            handler tambah/ubah/hapus.
          </p>

          <h3>3. State (useState)</h3>
          <p>
            Hook <code>useState</code> mengelola data profil (<code>profile</code>), daftar keahlian
            (<code>skills</code>), daftar proyek (<code>projects</code>), kata kunci pencarian,
            filter kategori, mode sunting bio, serta visibilitas panel penjelasan ini.
          </p>

          <h3>4. Event Handling, Conditional Rendering, dan List Rendering</h3>
          <p>
            Interaksi pengguna ditangani via <code>onSubmit</code>, <code>onChange</code>, dan{' '}
            <code>onClick</code>. Daftar keahlian dan proyek dirender menggunakan{' '}
            <code>map()</code> dengan <code>key</code> unik, sedangkan mode edit bio, hasil kosong,
            dan panel penjelasan dikendalikan dengan <em>conditional rendering</em>.
          </p>
        </div>
      )}
    </section>
  );
}
