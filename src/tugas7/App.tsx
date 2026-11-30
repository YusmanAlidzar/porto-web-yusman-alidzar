import { useEffect, useState } from 'react';
import { loadFromStorage, saveToStorage } from '../utils/storage';
import { BioSection } from './components/BioSection';
import { ProjectShowcase } from './components/ProjectShowcase';
import { ReactExplanation } from './components/ReactExplanation';
import { SkillCatalog } from './components/SkillCatalog';
import { StudentProfileInfobox } from './components/StudentProfileInfobox';
import { WikiLayout } from './components/WikiLayout';
import type { SkillCategory, StudentProfile, StudentProject, StudentSkill } from './types';

const PROFILE_KEY = 'paw_tugas7_profile_v1';
const SKILLS_KEY = 'paw_tugas7_skills_v1';
const PROJECTS_KEY = 'paw_tugas7_projects_v1';

const INITIAL_PROFILE: StudentProfile = {
  name: 'Yusman Alidzar Abdulah',
  nim: '1247050022',
  university: 'UIN Sunan Gunung Djati Bandung',
  faculty: 'Sains dan Teknologi',
  program: 'Teknik Informatika',
  semester: 5,
  bio: 'Mahasiswa Teknik Informatika TA 2024 yang sedang mempelajari pengembangan web modern mulai dari fundamental HTML5/CSS, TypeScript & Vite, hingga Component-Based UI Development menggunakan React.',
};

const INITIAL_SKILLS: StudentSkill[] = [
  { id: 's-1', name: 'HTML5 & CSS3', category: 'frontend', level: 'Lanjutan' },
  { id: 's-2', name: 'TypeScript', category: 'frontend', level: 'Menengah' },
  { id: 's-3', name: 'React & JSX', category: 'frontend', level: 'Menengah' },
  { id: 's-4', name: 'Git & GitHub', category: 'tools', level: 'Menengah' },
  { id: 's-5', name: 'Vite & npm', category: 'tools', level: 'Menengah' },
];

const INITIAL_PROJECTS: StudentProject[] = [
  {
    id: 'p-1',
    title: 'Website Portofolio & Hub Tugas PAW',
    tech: 'HTML5, Vanilla CSS, Vite',
    year: 2026,
    status: 'selesai',
  },
  {
    id: 'p-2',
    title: 'Manajer Tugas Kuliah (Tugas 6)',
    tech: 'TypeScript, Vite, Environment Variables',
    year: 2026,
    status: 'selesai',
  },
  {
    id: 'p-3',
    title: 'Website Profil Mahasiswa Interaktif (Tugas 7)',
    tech: 'React, TypeScript, Vite',
    year: 2026,
    status: 'berjalan',
  },
];

export function App() {
  const [profile, setProfile] = useState<StudentProfile>(() =>
    loadFromStorage<StudentProfile>(PROFILE_KEY, INITIAL_PROFILE)
  );
  const [skills, setSkills] = useState<StudentSkill[]>(() =>
    loadFromStorage<StudentSkill[]>(SKILLS_KEY, INITIAL_SKILLS)
  );
  const [projects, setProjects] = useState<StudentProject[]>(() =>
    loadFromStorage<StudentProject[]>(PROJECTS_KEY, INITIAL_PROJECTS)
  );

  useEffect(() => {
    saveToStorage<StudentProfile>(PROFILE_KEY, profile);
  }, [profile]);

  useEffect(() => {
    saveToStorage<StudentSkill[]>(SKILLS_KEY, skills);
  }, [skills]);

  useEffect(() => {
    saveToStorage<StudentProject[]>(PROJECTS_KEY, projects);
  }, [projects]);

  function handleUpdateBio(nextBio: string) {
    setProfile((prev) => ({ ...prev, bio: nextBio }));
  }

  function handleAddSkill(data: { name: string; category: SkillCategory; level: string }) {
    const newSkill: StudentSkill = {
      id: `s-${Date.now()}`,
      ...data,
    };
    setSkills((prev) => [newSkill, ...prev]);
  }

  function handleDeleteSkill(id: string) {
    setSkills((prev) => prev.filter((item) => item.id !== id));
  }

  function handleAddProject(data: { title: string; tech: string; year: number }) {
    const newProject: StudentProject = {
      id: `p-${Date.now()}`,
      ...data,
      status: 'berjalan',
    };
    setProjects((prev) => [newProject, ...prev]);
  }

  function handleToggleProjectStatus(id: string) {
    setProjects((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: item.status === 'selesai' ? 'berjalan' : 'selesai' }
          : item
      )
    );
  }

  function handleDeleteProject(id: string) {
    setProjects((prev) => prev.filter((item) => item.id !== id));
  }

  return (
    <WikiLayout studentName={profile.name} studentNim={profile.nim}>
      <article>
        <h1>Tugas 7: Website Profil Mahasiswa (React)</h1>
        <div className="site-sub">
          Dari Yusman's Page, profil interaktif berbasis Component-Based UI Development dengan React
        </div>

        <section>
          <StudentProfileInfobox
            profile={profile}
            skillCount={skills.length}
            projectCount={projects.length}
          />

          <p>
            Halaman ini adalah implementasi <strong>Tugas Pertemuan 7</strong> mata kuliah
            Pengembangan Aplikasi Web berupa <strong>Website Profil Mahasiswa</strong> interaktif
            untuk <strong>{profile.name}</strong> (NIM: <strong>{profile.nim}</strong>). Aplikasi
            dibangun menggunakan <strong>React</strong>, <strong>TypeScript</strong>, dan{' '}
            <strong>Vite</strong> dengan komponen yang terstruktur dan dapat digunakan kembali.
          </p>

          <nav className="toc" aria-label="Daftar Isi">
            <div className="toc-title">Daftar isi</div>
            <ol>
              <li><a href="#tentang-mahasiswa">Profil Singkat</a></li>
              <li><a href="#keahlian-mahasiswa">Keahlian &amp; Teknologi</a></li>
              <li><a href="#proyek-mahasiswa">Portofolio Proyek</a></li>
              <li><a href="#penjelasan-react">Penjelasan Komponen React</a></li>
            </ol>
          </nav>
        </section>

        <BioSection
          name={profile.name}
          nim={profile.nim}
          bio={profile.bio}
          onUpdateBio={handleUpdateBio}
        />

        <SkillCatalog
          skills={skills}
          onAddSkill={handleAddSkill}
          onDeleteSkill={handleDeleteSkill}
        />

        <ProjectShowcase
          projects={projects}
          onAddProject={handleAddProject}
          onToggleProjectStatus={handleToggleProjectStatus}
          onDeleteProject={handleDeleteProject}
        />

        <ReactExplanation />

        <div className="catlinks">
          <strong>Kategori:</strong>{' '}
          <a href="./tugas-7.html">Website Profil Mahasiswa</a> |{' '}
          <a href="./tugas.html">React &amp; Vite</a> |{' '}
          <a href="./index.html">Pengembangan Aplikasi Web</a>
        </div>
      </article>
    </WikiLayout>
  );
}
