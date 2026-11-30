# Laporan Tugas Pertemuan 7: Component-Based UI Development with React

## 1. Identitas & Tautan Pengumpulan

* **Nama**: Yusman Alidzar Abdulah
* **NIM**: 1247050022
* **Mata Kuliah**: Pengembangan Aplikasi Web
* **Website Pribadi (Portofolio)**: [https://yusmanalidzar.me](https://yusmanalidzar.me)
* **Aplikasi Tugas 7 (React)**: [https://yusmanalidzar.me/tugas-7.html](https://yusmanalidzar.me/tugas-7.html)
* **Repository GitHub**: [https://github.com/YusmanAlidzar/porto-web-yusman-alidzar](https://github.com/YusmanAlidzar/porto-web-yusman-alidzar)

---

## 2. Ringkasan Aplikasi: Website Profil Mahasiswa Interaktif

Aplikasi dibangun menggunakan **React**, **TypeScript**, dan **Vite** dengan tema Wikipedia Vector. Aplikasi menampilkan profil mahasiswa secara interaktif dengan fitur:

1. **Infobox Profil** menampilkan nama, NIM, universitas, fakultas, program studi, semester, jumlah skill, dan jumlah proyek.
2. **Edit Bio Profil** untuk mengedit deskripsi singkat mahasiswa (conditional rendering mode edit/tampil).
3. **Katalog Keahlian & Teknologi** untuk menambah, menghapus, memfilter berdasarkan kategori (Frontend/Backend/Tools), dan mencari keahlian.
4. **Portofolio Proyek** untuk menambah, menghapus, dan mengubah status proyek (Berjalan/Selesai).
5. **Penjelasan Komponen React** yang dapat ditampilkan atau disembunyikan.
6. Semua data tersimpan di **localStorage** sehingga tetap ada meskipun halaman direfresh.

---

## 3. Daftar Komponen React (9 Komponen: 1 Root + 8 Komponen Anak)

Komponen root `App` berada di `src/tugas7/App.tsx`. Delapan komponen anak berada di
`src/tugas7/components/`, masing-masing dalam file terpisah:

| No | Komponen | File | Jenis | Peran |
|----|----------|------|-------|-------|
| 1 | `App` | `App.tsx` | Root Component | Mengelola seluruh state (profile, skills, projects) dan mengirimkan data via props ke komponen anak |
| 2 | `WikiLayout` | `WikiLayout.tsx` | Layout Component | Tata letak halaman bergaya Wikipedia Vector (masthead, sidebar, tabs, footer); menerima props `studentName`, `studentNim`, `children` |
| 3 | `StudentProfileInfobox` | `StudentProfileInfobox.tsx` | Presentational | Infobox profil (foto, nama, NIM, universitas, statistik); menerima props `profile`, `skillCount`, `projectCount` |
| 4 | `BioSection` | `BioSection.tsx` | Stateful | Edit bio profil dengan mode tampil/edit; menggunakan `useState` dan conditional rendering |
| 5 | `SkillCatalog` | `SkillCatalog.tsx` | Stateful | Tambah, hapus, filter, dan cari keahlian; menggunakan `useState`, `map()` + `key`, event handling |
| 6 | `ProjectShowcase` | `ProjectShowcase.tsx` | Stateful | Tambah, hapus, toggle status proyek; menggunakan `useState`, list rendering, conditional rendering |
| 7 | `ReactExplanation` | `ReactExplanation.tsx` | Stateful | Panel penjelasan React yang bisa di-show/hide; menggunakan `useState` dan conditional rendering |
| 8 | `ActionButton` | `ActionButton.tsx` | Reusable | Tombol aksi serbaguna (primary/secondary/danger, active state); menerima props `variant`, `active`, `onClick`, `children` |
| 9 | `TagBadge` | `TagBadge.tsx` | Reusable | Badge/label serbaguna (neutral/success/warning); menerima props `label`, `tone` |

> Total: **9 komponen**, terdiri dari 1 root (`App`) dan 8 komponen anak di file terpisah.

---

## 4. Penjelasan Konsep React yang Diterapkan

### A. Components (Pemecahan Komponen)

Halaman dipecah menjadi 9 komponen kecil yang masing-masing bertanggung jawab atas satu bagian tampilan. Setiap komponen diletakkan di file `.tsx` terpisah sehingga kode mudah dibaca, diuji, dan digunakan ulang.

### B. Props (Parent ke Child)

Komponen induk `App` mengirimkan data dan fungsi callback ke komponen anak melalui props:

```tsx
// App.tsx mengirim data profil ke StudentProfileInfobox
<StudentProfileInfobox
  profile={profile}
  skillCount={skills.length}
  projectCount={projects.length}
/>

// App.tsx mengirim array skills dan callback ke SkillCatalog
<SkillCatalog
  skills={skills}
  onAddSkill={handleAddSkill}
  onDeleteSkill={handleDeleteSkill}
/>
```

### C. State (useState)

Hook `useState` digunakan untuk mengelola data yang berubah:

```tsx
// App.tsx: state utama
const [profile, setProfile] = useState<StudentProfile>(...);
const [skills, setSkills] = useState<StudentSkill[]>(...);
const [projects, setProjects] = useState<StudentProject[]>(...);

// BioSection.tsx: state lokal edit mode
const [isEditing, setIsEditing] = useState(false);
const [draftBio, setDraftBio] = useState(bio);

// SkillCatalog.tsx: state lokal filter dan pencarian
const [filter, setFilter] = useState<SkillFilter>('semua');
const [search, setSearch] = useState('');
```

### D. Event Handling

Interaksi pengguna ditangani melalui event handler:

- **`onSubmit`**: Menangani form tambah keahlian dan proyek (`event.preventDefault()` mencegah reload halaman)
- **`onChange`**: Menangani perubahan input teks, textarea, select, dan search
- **`onClick`**: Menangani klik tombol hapus, ubah status, filter kategori, dan toggle penjelasan

### E. Conditional Rendering

Konten ditampilkan berdasarkan kondisi tertentu:

```tsx
// BioSection.tsx: mode edit vs mode tampil
{isEditing ? (<form>...</form>) : (<div><p>{bio}</p>...</div>)}

// SkillCatalog.tsx: pesan kosong vs daftar skill
{visibleSkills.length === 0 ? (
  <p>Tidak ada keahlian yang cocok...</p>
) : (
  <div>{visibleSkills.map(...)}</div>
)}

// ReactExplanation.tsx: panel show/hide
{isVisible && (<div>...penjelasan lengkap...</div>)}
```

### F. List Rendering (map + key)

Data array dirender menggunakan `map()` dengan properti `key` unik:

```tsx
// SkillCatalog.tsx: daftar keahlian
{visibleSkills.map((skill) => (
  <div key={skill.id} className="skill-card">
    <strong>{skill.name}</strong>
    ...
  </div>
))}

// ProjectShowcase.tsx: tabel proyek
{projects.map((project) => (
  <tr key={project.id}>
    <td><strong>{project.title}</strong></td>
    ...
  </tr>
))}
```

---

## 5. Fitur Interaktif (Minimal 3 Terpenuhi)

| No | Fitur | Komponen | Konsep React |
|----|-------|----------|--------------|
| 1 | Menambahkan keahlian baru | `SkillCatalog` | State, Event Handling, List Rendering |
| 2 | Menghapus keahlian | `SkillCatalog` | Event Handling, State |
| 3 | Mencari/memfilter keahlian | `SkillCatalog` | State, Conditional Rendering |
| 4 | Menambahkan proyek baru | `ProjectShowcase` | State, Event Handling, List Rendering |
| 5 | Menghapus proyek | `ProjectShowcase` | Event Handling, State |
| 6 | Mengubah status proyek | `ProjectShowcase` | Event Handling, Conditional Rendering |
| 7 | Mengedit bio profil | `BioSection` | State, Conditional Rendering, Event Handling |
| 8 | Menampilkan/menyembunyikan penjelasan | `ReactExplanation` | State, Conditional Rendering |

---

## 6. Struktur File Proyek (Tugas 7)

```
src/tugas7/
  types.ts                        # Interface & type alias (StudentProfile, StudentSkill, StudentProject, dll.)
  main.tsx                        # Entry point React (ReactDOM.createRoot)
  App.tsx                         # Root component, state management, localStorage persistence
  components/
    WikiLayout.tsx                # Layout utama (header, sidebar, tabs, footer)
    StudentProfileInfobox.tsx     # Infobox profil mahasiswa
    BioSection.tsx                # Profil singkat + edit bio
    SkillCatalog.tsx              # Tambah, hapus, filter, cari keahlian
    ProjectShowcase.tsx           # Tambah, hapus, toggle status proyek
    ReactExplanation.tsx          # Penjelasan React (show/hide)
    ActionButton.tsx              # Reusable button component
    TagBadge.tsx                  # Reusable badge component
tugas-7.html                     # Halaman HTML shell dengan <div id="root">
```

---

## 7. Screenshot Tampilan Aplikasi

Screenshot berikut menunjukkan aplikasi berjalan pada halaman `tugas-7.html`, termasuk profil,
fitur interaktif keahlian dan proyek, serta penjelasan konsep React.

![Tampilan aplikasi Tugas 7 - Website Profil Mahasiswa Interaktif](./01-tampilan-aplikasi.png)

---

## 8. Teknologi yang Digunakan

| Teknologi | Rentang versi di `package.json` | Peran |
|-----------|-----------------------------------|-------|
| React | ^19.3.1 | Library UI berbasis komponen |
| React DOM | ^19.3.0 | Rendering React ke DOM browser |
| TypeScript | ^5.7.2 | Type safety dan developer experience |
| Vite | ^6.0.0 | Dev server, bundler, dan HMR |
| @vitejs/plugin-react | ^4.7.0 | JSX transform dan React Fast Refresh |
| Vanilla CSS | - | Styling tema Wikipedia Vector |
| localStorage | Web API | Penyimpanan data persisten di browser |
