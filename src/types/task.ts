/**
 * Type alias dan union type untuk status tugas kuliah.
 */
export type TaskStatus = 'belum-selesai' | 'selesai';

/**
 * Union type untuk filter tampilan daftar tugas.
 */
export type TaskFilter = 'semua' | TaskStatus;

/**
 * Union type untuk tingkat prioritas tugas.
 */
export type TaskPriority = 'rendah' | 'sedang' | 'tinggi';

/**
 * Interface utama untuk merepresentasikan satu entitas tugas kuliah.
 * Menggunakan primitive types: string, number, boolean.
 */
export interface CourseTask {
  id: string;
  title: string;
  course: string;
  deadline: string;
  sks: number;
  priority: TaskPriority;
  status: TaskStatus;
  isImportant: boolean;
  createdAt: string;
}

/**
 * Interface konfigurasi aplikasi non-rahasia dari environment variables.
 */
export interface AppConfig {
  appName: string;
  appVersion: string;
  author: string;
}
