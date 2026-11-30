import type { AppConfig, CourseTask, TaskFilter, TaskPriority, TaskStatus } from './types/task';
import { filterItems, loadFromStorage, saveToStorage } from './utils/storage';

const STORAGE_KEY = 'paw_tugas_kuliah_v1';

// Konfigurasi non-rahasia dibaca dari file .env melalui Vite import.meta.env
const appConfig: AppConfig = {
  appName: import.meta.env.VITE_APP_NAME || 'Manajer Tugas Kuliah',
  appVersion: import.meta.env.VITE_APP_VERSION || '1.0.0',
  author: import.meta.env.VITE_APP_AUTHOR || 'Yusman Alidzar Abdulah',
};

// Data awal contoh jika localStorage masih kosong
const INITIAL_TASKS: CourseTask[] = [
  {
    id: 'task-1',
    title: 'Tugas Pertemuan 6: Aplikasi Daftar Tugas (TS & Vite)',
    course: 'Pengembangan Aplikasi Web',
    deadline: '2026-12-05',
    sks: 3,
    priority: 'tinggi',
    status: 'belum-selesai',
    isImportant: true,
    createdAt: '2026-11-30',
  },
  {
    id: 'task-2',
    title: 'Analisis Normalisasi Basis Data (1NF - 3NF)',
    course: 'Sistem Basis Data',
    deadline: '2026-12-03',
    sks: 3,
    priority: 'sedang',
    status: 'selesai',
    isImportant: false,
    createdAt: '2026-11-28',
  },
];

// State aplikasi menggunakan Array bertipe CourseTask[] dan primitive types
let tasks: CourseTask[] = loadFromStorage<CourseTask[]>(STORAGE_KEY, INITIAL_TASKS);
let activeFilter: TaskFilter = 'semua';
let editingTaskId: string | null = null;

function escapeHtml(text: string): string {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function getStatusLabel(status: TaskStatus): string {
  return status === 'selesai' ? 'Selesai' : 'Belum Selesai';
}

function getPriorityLabel(priority: TaskPriority): string {
  const labels: Record<TaskPriority, string> = {
    rendah: 'Rendah',
    sedang: 'Sedang',
    tinggi: 'Tinggi',
  };
  return labels[priority];
}

function getElement<T extends HTMLElement>(id: string): T {
  const el = document.getElementById(id);
  if (!el) {
    throw new Error(`Elemen dengan id "${id}" tidak ditemukan.`);
  }
  return el as T;
}

function renderAppInfo(): void {
  const nameEl = getElement<HTMLElement>('env-app-name');
  const versionEl = getElement<HTMLElement>('env-app-version');
  const authorEl = getElement<HTMLElement>('env-app-author');

  nameEl.textContent = appConfig.appName;
  versionEl.textContent = `v${appConfig.appVersion}`;
  authorEl.textContent = appConfig.author;
}

function renderSummary(): void {
  const totalCount: number = tasks.length;
  const doneCount: number = filterItems(tasks, (t) => t.status === 'selesai').length;
  const pendingCount: number = totalCount - doneCount;

  getElement<HTMLElement>('stat-total').textContent = String(totalCount);
  getElement<HTMLElement>('stat-pending').textContent = String(pendingCount);
  getElement<HTMLElement>('stat-done').textContent = String(doneCount);
}

function renderTaskList(): void {
  const tbody = getElement<HTMLTableSectionElement>('task-table-body');
  const emptyMsg = getElement<HTMLElement>('task-empty-state');

  const visibleTasks: CourseTask[] =
    activeFilter === 'semua'
      ? tasks
      : filterItems(tasks, (task) => task.status === activeFilter);

  if (visibleTasks.length === 0) {
    tbody.innerHTML = '';
    emptyMsg.hidden = false;
    return;
  }

  emptyMsg.hidden = true;
  tbody.innerHTML = visibleTasks
    .map((task) => {
      const isDone: boolean = task.status === 'selesai';
      const badgeClass = isDone ? 'badge-selesai' : 'badge-belum';
      const starMark = task.isImportant ? ' [Prioritas]' : '';

      return `
        <tr data-id="${escapeHtml(task.id)}">
          <td>
            <strong>${escapeHtml(task.title)}</strong>${escapeHtml(starMark)}
            <div class="task-meta">
              ${escapeHtml(task.course)} (${task.sks} SKS) | Prioritas: ${getPriorityLabel(task.priority)}
            </div>
          </td>
          <td>${escapeHtml(task.deadline)}</td>
          <td>
            <span class="badge ${badgeClass}">${getStatusLabel(task.status)}</span>
          </td>
          <td>
            <div class="task-actions">
              <button type="button" class="btn-action" data-action="toggle" data-id="${escapeHtml(task.id)}">
                ${isDone ? 'Tandai Belum' : 'Selesai'}
              </button>
              <button type="button" class="btn-action" data-action="edit" data-id="${escapeHtml(task.id)}">
                Edit
              </button>
              <button type="button" class="btn-action btn-danger" data-action="delete" data-id="${escapeHtml(task.id)}">
                Hapus
              </button>
            </div>
          </td>
        </tr>
      `;
    })
    .join('');
}

function renderFilterButtons(): void {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-filter]');
  buttons.forEach((btn) => {
    const filterValue = btn.dataset.filter as TaskFilter | undefined;
    btn.classList.toggle('active', filterValue === activeFilter);
  });
}

function renderAll(): void {
  saveToStorage<CourseTask[]>(STORAGE_KEY, tasks);
  renderSummary();
  renderFilterButtons();
  renderTaskList();
}

function resetForm(): void {
  const form = getElement<HTMLFormElement>('task-form');
  const submitBtn = getElement<HTMLButtonElement>('submit-task-btn');
  const cancelBtn = getElement<HTMLButtonElement>('cancel-edit-btn');
  const formHeading = getElement<HTMLElement>('form-heading');

  form.reset();
  getElement<HTMLInputElement>('task-sks').value = '3';
  editingTaskId = null;
  formHeading.textContent = 'Tambah Tugas Kuliah Baru';
  submitBtn.textContent = 'Tambah Tugas';
  cancelBtn.hidden = true;
}

function startEditTask(taskId: string): void {
  const target = tasks.find((t) => t.id === taskId);
  if (!target) return;

  editingTaskId = target.id;
  getElement<HTMLInputElement>('task-title').value = target.title;
  getElement<HTMLInputElement>('task-course').value = target.course;
  getElement<HTMLInputElement>('task-deadline').value = target.deadline;
  getElement<HTMLInputElement>('task-sks').value = String(target.sks);
  getElement<HTMLSelectElement>('task-priority').value = target.priority;
  getElement<HTMLInputElement>('task-important').checked = target.isImportant;

  getElement<HTMLElement>('form-heading').textContent = 'Edit Tugas Kuliah';
  getElement<HTMLButtonElement>('submit-task-btn').textContent = 'Simpan Perubahan';
  getElement<HTMLButtonElement>('cancel-edit-btn').hidden = false;
  getElement<HTMLInputElement>('task-title').focus();
}

function toggleTaskStatus(taskId: string): void {
  tasks = tasks.map((task) => {
    if (task.id !== taskId) return task;
    const nextStatus: TaskStatus = task.status === 'selesai' ? 'belum-selesai' : 'selesai';
    return { ...task, status: nextStatus };
  });
  renderAll();
}

function deleteTask(taskId: string): void {
  tasks = filterItems(tasks, (task) => task.id !== taskId);
  if (editingTaskId === taskId) {
    resetForm();
  }
  renderAll();
}

function handleFormSubmit(event: SubmitEvent): void {
  event.preventDefault();

  const title: string = getElement<HTMLInputElement>('task-title').value.trim();
  const course: string = getElement<HTMLInputElement>('task-course').value.trim();
  const deadline: string = getElement<HTMLInputElement>('task-deadline').value;
  const sks: number = Number(getElement<HTMLInputElement>('task-sks').value) || 3;
  const priority = getElement<HTMLSelectElement>('task-priority').value as TaskPriority;
  const isImportant: boolean = getElement<HTMLInputElement>('task-important').checked;

  if (!title || !course || !deadline) {
    return;
  }

  if (editingTaskId) {
    tasks = tasks.map((task) => {
      if (task.id !== editingTaskId) return task;
      return {
        ...task,
        title,
        course,
        deadline,
        sks,
        priority,
        isImportant,
      };
    });
  } else {
    const newTask: CourseTask = {
      id: `task-${Date.now()}`,
      title,
      course,
      deadline,
      sks,
      priority,
      status: 'belum-selesai',
      isImportant,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    tasks = [newTask, ...tasks];
  }

  resetForm();
  renderAll();
}

function initApp(): void {
  renderAppInfo();
  renderAll();

  const form = getElement<HTMLFormElement>('task-form');
  form.addEventListener('submit', handleFormSubmit);

  const cancelBtn = getElement<HTMLButtonElement>('cancel-edit-btn');
  cancelBtn.addEventListener('click', resetForm);

  const filterGroup = getElement<HTMLElement>('filter-group');
  filterGroup.addEventListener('click', (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>('[data-filter]');
    if (!button || !button.dataset.filter) return;
    activeFilter = button.dataset.filter as TaskFilter;
    renderAll();
  });

  const tbody = getElement<HTMLTableSectionElement>('task-table-body');
  tbody.addEventListener('click', (event: MouseEvent) => {
    const target = event.target as HTMLElement;
    const button = target.closest<HTMLButtonElement>('[data-action]');
    if (!button) return;

    const action = button.dataset.action;
    const taskId = button.dataset.id;
    if (!action || !taskId) return;

    if (action === 'toggle') toggleTaskStatus(taskId);
    if (action === 'edit') startEditTask(taskId);
    if (action === 'delete') deleteTask(taskId);
  });
}

document.addEventListener('DOMContentLoaded', initApp);
