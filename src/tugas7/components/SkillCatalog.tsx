import { useState, type FormEvent } from 'react';
import type { SkillCategory, SkillFilter, StudentSkill } from '../types';
import { ActionButton } from './ActionButton';
import { TagBadge } from './TagBadge';

interface SkillCatalogProps {
  skills: StudentSkill[];
  onAddSkill: (skill: { name: string; category: SkillCategory; level: string }) => void;
  onDeleteSkill: (id: string) => void;
}

const CATEGORY_FILTERS: { value: SkillFilter; label: string }[] = [
  { value: 'semua', label: 'Semua' },
  { value: 'frontend', label: 'Frontend' },
  { value: 'backend', label: 'Backend' },
  { value: 'tools', label: 'Tools' },
];

/**
 * Komponen katalog keahlian mahasiswa: filter kategori, pencarian, tambah, dan hapus keahlian.
 */
export function SkillCatalog({ skills, onAddSkill, onDeleteSkill }: SkillCatalogProps) {
  const [filter, setFilter] = useState<SkillFilter>('semua');
  const [search, setSearch] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SkillCategory>('frontend');
  const [level, setLevel] = useState('Menengah');

  const visibleSkills = skills.filter((skill) => {
    const matchesCat = filter === 'semua' || skill.category === filter;
    const query = search.trim().toLowerCase();
    const matchesSearch = query === '' || skill.name.toLowerCase().includes(query);
    return matchesCat && matchesSearch;
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) return;
    onAddSkill({ name: name.trim(), category, level });
    setName('');
  }

  return (
    <section id="keahlian-mahasiswa">
      <h2>Keahlian &amp; Teknologi</h2>

      <form className="task-form" onSubmit={handleSubmit}>
        <div className="form-grid">
          <div className="form-field">
            <label htmlFor="skill-name">Nama Keahlian / Teknologi</label>
            <input
              id="skill-name"
              type="text"
              required
              placeholder="Contoh: React, PostgreSQL, Docker"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="form-field">
            <label htmlFor="skill-category">Kategori</label>
            <select
              id="skill-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as SkillCategory)}
            >
              <option value="frontend">Frontend</option>
              <option value="backend">Backend</option>
              <option value="tools">Tools</option>
            </select>
          </div>
          <div className="form-field">
            <label htmlFor="skill-level">Tingkat Penguasaan</label>
            <select id="skill-level" value={level} onChange={(e) => setLevel(e.target.value)}>
              <option value="Dasar">Dasar</option>
              <option value="Menengah">Menengah</option>
              <option value="Lanjutan">Lanjutan</option>
            </select>
          </div>
          <div className="form-field" style={{ justifyContent: 'flex-end' }}>
            <div>
              <ActionButton type="submit" variant="primary">Tambah Keahlian</ActionButton>
            </div>
          </div>
        </div>
      </form>

      <div className="filter-bar-wrap">
        <div className="filter-group" role="group" aria-label="Filter kategori keahlian">
          {CATEGORY_FILTERS.map((item) => (
            <ActionButton
              key={item.value}
              className="filter-btn"
              active={filter === item.value}
              onClick={() => setFilter(item.value)}
            >
              {item.label}
            </ActionButton>
          ))}
        </div>

        <input
          type="search"
          className="search-input"
          aria-label="Cari keahlian"
          placeholder="Cari keahlian..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {visibleSkills.length === 0 ? (
        <p className="empty-state">Tidak ada keahlian yang cocok dengan filter saat ini.</p>
      ) : (
        <div className="skill-list">
          {visibleSkills.map((skill) => (
            <div key={skill.id} className="skill-card">
              <div>
                <strong>{skill.name}</strong>
                <div className="skill-badges">
                  <TagBadge label={skill.category.toUpperCase()} tone="neutral" />
                  <TagBadge label={skill.level} tone="success" />
                </div>
              </div>
              <ActionButton variant="danger" onClick={() => onDeleteSkill(skill.id)}>
                Hapus
              </ActionButton>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
