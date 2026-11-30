export type SkillCategory = 'frontend' | 'backend' | 'tools';
export type SkillFilter = 'semua' | SkillCategory;
export type ProjectStatus = 'selesai' | 'berjalan';

export interface StudentProfile {
  name: string;
  nim: string;
  university: string;
  faculty: string;
  program: string;
  semester: number;
  bio: string;
}

export interface StudentSkill {
  id: string;
  name: string;
  category: SkillCategory;
  level: string;
}

export interface StudentProject {
  id: string;
  title: string;
  tech: string;
  year: number;
  status: ProjectStatus;
}
