# Portfolio Daffa Abrar

Situs portofolio personal **Daffa Abrar**, mahasiswa D3 Sistem Informasi di Politeknik Negeri Padang (PSDKU Tanah Datar), Sumatera Barat. Fokus pengembangan: 70% backend, 30% frontend.

🌐 **Situs:** https://daffaabrar.vercel.app
💻 **GitHub:** https://github.com/ZEY00-ai

## Fitur

**Halaman publik**
- Layar pembuka (splash) "Portfolio Daffa" dengan animasi CSS, menghormati `prefers-reduced-motion`
- Lima section satu halaman: Beranda, Tentang, Proyek, Keahlian, Kontak, dengan scroll snap dan scroll-spy
- Navbar bergaya Dynamic Island: lima menu, animasi buka-tutup, navigasi keyboard
- Beranda: judul identitas, empat folder yang memfilter proyek, kartu potret
- Tentang: terminal interaktif, kartu fokus pengembangan, riwayat pendidikan dan pengalaman
- Proyek: grid proyek, mockup mini, modal detail (arsitektur dan alur data)
- Keahlian: empat kartu interaktif dengan item default dan keterangan "Dipakai di"
- Kontak: salin Discord dan email, form pesan, status kolaborasi, footer
- Data dibaca dari Supabase, dengan **fallback** ke data lokal (`src/data`) dan skeleton saat memuat

**Panel admin (`/admin`)**
- Login dengan Supabase Auth, rute dilindungi
- Tab: Ringkasan, Kelola Proyek, Kategori, Keahlian & Stack, Pesan Masuk, Pengaturan, Pengalaman & Pendidikan
- Pengaturan: status kolaborasi, teks status Hero, bio, email, Discord, GitHub, LinkedIn
- Balas pesan masuk langsung lewat Gmail web

## Teknologi

| Lapisan | Teknologi |
|---|---|
| Framework | Vite + React (JavaScript) |
| Routing | React Router |
| Styling | Tailwind CSS v3, animasi CSS (tanpa Motion / framer-motion) |
| Backend | Supabase (Auth, Postgres, Storage) |
| Hosting | Vercel |
| Font | Anton, Plus Jakarta Sans, Geist Mono, Great Vibes |

**Gaya desain:** light mode, kertas bertekstur, dot grid, neobrutalism (border hitam, bayangan solid), lencana pastel.
**Palet:** ink `#18181B`, muted `#52525B`, line `#D4D4D8`, paper `#F8F9FA`, soft `#F1F3F5`, accent `#2563EB`, pink `#FBCFE8`, peach `#FED7AA`, sky `#BAE6FD`, lime `#D9F99D`.

## Struktur proyek

```
.env.local                  # variabel lingkungan (tidak di-commit)
vercel.json                 # rewrite semua rute ke index.html
src/
  main.jsx                  # BrowserRouter: /admin/* lazy ke AdminApp, selain itu App
  App.jsx, index.css
  data/                     # profile.js, projects.js, stack.js (fallback)
  services/                 # supabaseClient.js, supabaseData.js
  hooks/                    # useAsync, useSettings, useBackground
  admin/                    # AdminApp, AdminLogin, AdminDashboard, useAdminSession, shared.js
    tabs/                   # Overview, ProjectsTab, CategoriesTab, SkillsTab,
                            # MessagesTab, SettingsTab, BackgroundTab
  components/
    layout/                 # Navbar, Footer
    ui/                     # Splash, Reveal, Folder, Photo, SelectionBox,
                            # SpotlightPhoto, PixelCursor, Skeleton
    sections/               # About, Stack
      hero/                 # Hero, PortraitCard
      projects/             # Projects, ProjectCard, ProjectCover, ProjectModal, LikeButton, meta
      contact/              # Contact, ContactForm
```

## Menjalankan secara lokal

Prasyarat: Node.js dan akun Supabase.

```bash
git clone <URL-REPOSITORI>
cd portofolio
npm install
```

Buat file `.env.local` di akar proyek:

```env
VITE_SUPABASE_URL=https://<id-proyek>.supabase.co
VITE_SUPABASE_ANON_KEY=<publishable/anon key>
```

Lalu jalankan:

```bash
npm run dev       # server pengembangan
npm run build     # build produksi
npm run preview   # pratinjau hasil build
```

> Jika variabel lingkungan kosong, klien Supabase bernilai `null` dan halaman publik otomatis memakai data fallback dari `src/data`.

## Database Supabase

| Tabel | Kegunaan |
|---|---|
| `admins` | Daftar `user_id` yang berhak masuk ke admin |
| `projects` | Proyek (judul, kategori, deskripsi, catatan arsitektur, alur data, tech stack, tahun, peran, URL repo/demo, thumbnail, warna aksen) |
| `categories` | Kategori proyek (`projects.category` merujuk ke `categories.name`) |
| `skills` | Keahlian per kategori `01`–`04`, item default, dan "Dipakai di" |
| `contact_messages` | Pesan dari form kontak |
| `site_settings` | Satu baris (`id = 1`): status kolaborasi, teks Hero, bio, email, Discord, GitHub, LinkedIn |
| `experiences` | Riwayat pengalaman |
| `education` | Riwayat pendidikan |

Fungsi: `is_admin()` dan `set_default_skill(skill_id)`.
Storage: bucket publik `project-thumbnails` (maksimal 2 MB; png/jpg/webp).

**Row Level Security**
- Publik: hanya `SELECT` pada `projects`, `categories`, `skills`, `site_settings`, `experiences`, `education`, serta `INSERT` pada `contact_messages`
- CRUD: hanya admin, diperiksa lewat `is_admin()`

### Menyiapkan akun admin

1. Buat pengguna di Supabase → Authentication.
2. Tambahkan `user_id` pengguna itu ke tabel `admins`.
3. Buka `/admin` dan masuk.

## Deploy ke Vercel

1. Di Vercel → **Settings → Environment Variables**, isi `VITE_SUPABASE_URL` dan `VITE_SUPABASE_ANON_KEY`.
2. **Redeploy.** Vite membaca variabel saat *build*, jadi perubahan variabel baru berlaku setelah build ulang.
3. `vercel.json` sudah mengarahkan semua rute ke `index.html`, sehingga muat ulang di `/admin` tidak menghasilkan 404.

## Keamanan

- Frontend hanya memakai **anon/publishable key**. Jangan pernah menaruh `service_role` atau secret key di kode frontend atau `.env.local`.
- Pembatasan akses bergantung pada RLS dan `is_admin()`, bukan pada kerahasiaan kunci.
- Pengunjung tidak punya izin membaca `contact_messages`, sehingga insert pesan dilakukan tanpa `.select()`.
- Pastikan `.env.local` ada di `.gitignore`.

## Pengembang

**Daffa Abrar**
GitHub: [@ZEY00-ai](https://github.com/ZEY00-ai) · Situs: [daffaabrar.vercel.app](https://daffaabrar.vercel.app)