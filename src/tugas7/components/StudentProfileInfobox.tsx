import type { StudentProfile } from '../types';

interface StudentProfileInfoboxProps {
  profile: StudentProfile;
  skillCount: number;
  projectCount: number;
}

/**
 * Infobox Wikipedia untuk menampilkan biodata resmi mahasiswa (Nama, NIM, Institusi, Statistik).
 */
export function StudentProfileInfobox({
  profile,
  skillCount,
  projectCount,
}: StudentProfileInfoboxProps) {
  return (
    <aside className="infobox" aria-label="Infobox Profil Mahasiswa">
      <div className="infobox-title">{profile.name}</div>
      <img src="./assets/img/profile-2.png" alt={`Foto Profil ${profile.name}`} />
      <div className="infobox-row">
        <span className="infobox-label">Nama</span>
        <span>{profile.name}</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">NIM</span>
        <span>{profile.nim}</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">Universitas</span>
        <span>{profile.university}</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">Fakultas</span>
        <span>{profile.faculty}</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">Jurusan</span>
        <span>{profile.program}</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">Semester</span>
        <span>{profile.semester}</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">Keahlian</span>
        <span>{skillCount} teknologi</span>
      </div>
      <div className="infobox-row">
        <span className="infobox-label">Proyek</span>
        <span>{projectCount} karya</span>
      </div>
    </aside>
  );
}
