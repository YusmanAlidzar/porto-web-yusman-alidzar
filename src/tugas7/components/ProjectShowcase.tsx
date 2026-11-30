import { useState, type FormEvent } from 'react';
import type { ProjectStatus, StudentProject } from '../types';
import { ActionButton } from './ActionButton';
import { TagBadge } from './TagBadge';

interface ProjectShowcaseProps {
  projects: StudentProject[];
  onAddProject: (project: { title: string; tech: string; year: number }) => void;
  onToggleProjectStatus: (id: string) => void;
  onDeleteProject: (id: string) => void;
}

/**
 * Komponen daftar proyek portofolio mahasiswa dengan tambah, ubah status, dan hapus proyek.
 */
export function ProjectShowcase({
  projects,
  onAddProject,
  onToggleProjectStatus,
  onDeleteProject,
}: ProjectShowcaseProps) {
  const [title, setTitle] = useState('');
  const [tech, setTech] = useState('');
  const [year, setYear] = useState(2026);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!title.trim() || !tech.trim()) return;
    onAddProject({ title: title.trim(), tech: tech.trim(), year });
    setTitle('');
    setTech('');
  }

  function renderStatusBadge(status: ProjectStatus) {
    return status === 'selesai' ? (
      <TagBadge label="Selesai" tone="success" />
    ) : (
      <TagBadge label="Berjalan" tone="warning" />
    );
  }

  return (
    <section id="proyek-mahasiswa">
      <h2>Portofolio Proyek</h2>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="project-title">Nama Proyek</label>
            <input
              id="project-title"
              type="text"
              required
              placeholder="Contoh: Aplikasi Catatan Kuliah"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="project-tech">Teknologi Utama</label>
            <input
              id="project-tech"
              type="text"
              required
              placeholder="Contoh: React, TypeScript, Vite"
              value={tech}
              onChange={(e) => setTech(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="project-year">Tahun</label>
            <input
              id="project-year"
              type="number"
              min={2020}
              max={2030}
              value={year}
              onChange={(e) => setYear(Number(e.target.value) || 2026)}
            />
          </div>
          <div className="form-field" style={{ justifyContent: 'flex-end' }}>
            <div>
              <ActionButton type="submit" variant="primary">Tambah Proyek</ActionButton>
            </div>
          </div>
        </div>
      </form>

      {projects.length === 0 ? (
        <p className="empty-state">Belum ada proyek yang ditambahkan.</p>
      ) : (
        <div className="table-responsive">
          <table>
            <thead>
              <tr>
                <th>Proyek &amp; Teknologi</th>
                <th>Tahun</th>
                <th>Status</th>
                <th>Aksi</th>
              </tr>
            </thead>
            <tbody>
              {projects.map((project) => (
                <tr key={project.id}>
                  <td>
                    <strong>{project.title}</strong>
                    <div className="task-meta">Stack: {project.tech}</div>
                  </td>
                  <td>{project.year}</td>
                  <td>{renderStatusBadge(project.status)}</td>
                  <td>
                    <div className="task-actions">
                      <ActionButton onClick={() => onToggleProjectStatus(project.id)}>
                        {project.status === 'selesai' ? 'Set Berjalan' : 'Set Selesai'}
                      </ActionButton>
                      <ActionButton variant="danger" onClick={() => onDeleteProject(project.id)}>
                        Hapus
                      </ActionButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
