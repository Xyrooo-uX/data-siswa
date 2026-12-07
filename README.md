# 🎓 SIP Data Siswa: Sistem Pendataan Sosial Ekonomi & Status Tempat Tinggal

Aplikasi web fullstack berbasis **React** (Frontend), **Laravel** (Backend), dan **MySQL** (Database), terhubung melalui REST API menggunakan **Axios**, dilengkapi sistem **Login & Register**, **Pembagian Role Siswa & Admin**

---

## 📌 Kriteria Tugas & Pemenuhan Fitur

| Kriteria Tugas | Implementasi dalam Aplikasi |
|---|---|
| **Sistem Login & Register** | Halaman autentikasi terpadu: **Login** (via Email atau NISN) dan **Register Siswa Baru**. Sesi berakhir setelah 15 menit tidak aktif dan pengguna harus login ulang setelah refresh. |
| **Pembagian Role (Siswa & Admin)** | Pembatasan hak akses ketat: <br>• **Siswa**: Hanya dapat mengakses formulir pengisian data, melihat data pengajuan diri sendiri, status verifikasi sekolah, dan cetak tanda terima.<br>• **Admin**: Mengakses seluruh dashboard analitik, 3 filter kriteria, modal detail foto rumah, status verifikasi, dan ekspor CSV. |
| **Dikerjakan oleh siswa XII RPL 1 SMKN 12 Malang** | Terbagi menjadi (Frontend & UI/UX Specialist) dan (Backend & Database Engineer). |
| **Upload ke Domain & Hosting Gratis** | Siap dideploy ke **Vercel / Netlify** (Domain gratis `.vercel.app`) dan backend di **Render.com / InfinityFree**. Panduan lengkap tersedia di `docs/PANDUAN_HOSTING_GRATIS.md`. |
| **Siswa menginput data kondisi ortu & ekonomi** | Formulir memuat: nama/pekerjaan/penghasilan ayah dan ibu, status keluarga (*Lengkap, Yatim, Piatu, Yatim Piatu, Bersama Wali*), kategori ekonomi, total penghasilan, dan bansos (*KIP/PKH*). |
| **Siswa memasukkan alamat saat ini & foto terbaru rumah** | Alamat lengkap dapat diketik manual; pilihan kabupaten/kota mengikuti provinsi. Siswa juga dapat menandai rumah dengan pin yang bisa digeser di peta OpenStreetMap atau memakai lokasi perangkat. Koordinat tersimpan bersama data alamat. Foto terbaru rumah mendukung drag-and-drop, validasi, dan live preview. |
| **Admin melihat kondisi siswa berdasarkan ekonomi** | Filter interaktif kategori ekonomi: *Sangat Kurang (< 1 Jt)*, *Kurang Mampu (1 - 3 Jt)*, *Menengah (3 - 5 Jt)*, *Mampu (> 5 Jt)*, lengkap dengan badge warna. |
| **Admin melihat kondisi siswa berdasarkan status keluarga** | Filter interaktif status keluarga: *Orang Tua Lengkap*, *Yatim*, *Piatu*, *Yatim Piatu*, dan *Bersama Wali*. |
| **Admin melihat kondisi siswa berdasarkan status rumah** | Filter interaktif status rumah: *Milik Sendiri*, *Sewa/Kontrak*, *Menumpang*, dan *Rumah Dinas*, lengkap dengan foto rumah terkini yang dapat diperbesar (*zoom modal*). |

---

## 🔑 Akun Demo Pengujian (Login Cepat)

Untuk keperluan penilaian / presentasi, sistem telah menyediakan akun demo bawaan:

| Role | Email / NISN | Password | Hak Akses |
|---|---|---|---|
| **User 1: Siswa** | `siswa@sekolah.sch.id` *(atau NISN `0068192341`)* | `siswa123` | Form Input Data, Status Pengajuan Diri, Cetak Bukti |
| **User 2: Admin** | `admin@sekolah.sch.id` | `@AkunAdmin1234` | Dashboard Lengkap, Filter 3 Kriteria, Zoom Foto Rumah, Verifikasi Data, Ekspor CSV |

*(Siswa baru dapat mendaftar melalui tab **Daftar Siswa (Register)**, lalu login menggunakan akun yang dibuat).*

### Penyimpanan database

Data akun disimpan di tabel `users`, data formulir siswa di `students`, dan aktivitas registrasi serta login berhasil di `auth_activities`. Kata sandi tidak dicatat dalam log dan disimpan sebagai hash oleh Laravel. Kata sandi pendaftaran minimal 8 karakter; simbol tidak diwajibkan.

`backend/database/data_synced.json` adalah penyimpanan file dari API PHP lama dan bukan sumber data aplikasi Laravel saat ini. Aplikasi aktif membaca dan menulis database MySQL melalui model Laravel; file JSON tersebut dipertahankan sebagai arsip kompatibilitas dan tidak perlu diedit untuk mengelola data siswa.

---

## 📂 Struktur Proyek

```
data_siswa/
├── backend/                       # Backend Laravel 12 REST API
│   ├── app/
│   │   ├── Http/Controllers/Api/
│   │   │   ├── AuthController.php # Login & Registrasi Siswa
│   │   │   └── StudentController.php # CRUD, filter 3 kriteria, upload foto & stats
│   │   └── Models/                # Student.php, User.php, AuthActivity.php
│   ├── database/
│   │   ├── migrations/            # Tabel users, students, auth_activities
│   │   └── seeders/               # DatabaseSeeder.php (Dummy data siswa realistis)
│   ├── routes/api.php             # Endpoint RESTful API
│   ├── config/                     # MySQL, filesystem, dan CORS
│   └── .env.example
├── src/                           # Frontend React (Vite)
│   ├── components/
│   │   ├── Admin/                 # Dashboard dan detail siswa admin
│   │   ├── User/                  # Form dan profil siswa
│   │   └── Auth/                  # Login dan registrasi
│   ├── services/
│   │   ├── api.js                 # Integrasi Axios dengan Laravel REST API
│   │   └── initialData.js         # Data awal siswa realistis
│   ├── App.jsx                    # Routing & pembagian role siswa/admin
│   ├── App.css                    # Styling modern responsif & print-friendly
│   └── main.jsx
├── docs/
│   ├── PANDUAN_TUGAS_2_ORANG.md   # Pembagian tugas, alur Git, dan naskah demo
│   └── PANDUAN_HOSTING_GRATIS.md  # Langkah upload ke Vercel, Render, dan InfinityFree
└── README.md
```

---

## 🚀 Cara Menjalankan di Komputer Lokal

### 1. Siapkan MySQL

Jalankan MySQL, lalu buat database kosong:

```sql
CREATE DATABASE data_siswa CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

Atur `DB_CONNECTION`, `DB_HOST`, `DB_PORT`, `DB_DATABASE`, `DB_USERNAME`, dan `DB_PASSWORD` di `backend/.env` sesuai konfigurasi MySQL lokal. Nilai contoh tersedia di `backend/.env.example`.

### 2. Menjalankan Backend Laravel

```bash
cd backend
composer install
# Atur koneksi MySQL di .env; buat database data_siswa sebelum migrasi.
php artisan migrate --seed
php artisan storage:link
php artisan serve --host=0.0.0.0 --port=8000
```

### 3. Menjalankan Frontend (React)

Di terminal terpisah dari backend:

```bash
npm run dev
```

Frontend menggunakan Axios untuk memanggil endpoint Laravel (`/api/auth/login`, `/api/auth/register`, dan `/api/students`). Secara default Vite meneruskan request `/api` ke Laravel di port `8000`; untuk backend pada host lain, atur `VITE_API_URL` ke base URL API, misalnya `https://domain-backend.example/api`. Buka `http://localhost:5173`; backend dan MySQL harus tetap berjalan agar login, registrasi, serta penyimpanan formulir tersimpan di database.

---

## 🌐 Cara Deploy ke Domain & Hosting Gratis
1. **Frontend (React)**: Hubungkan repository GitHub ke [Vercel](https://vercel.com) &rarr; otomatis aktif dengan domain gratis `*.vercel.app`. Atur `VITE_API_URL` ke URL API Laravel, misalnya `https://domain-backend.example/api`.
2. **Backend (Laravel di Railway)**: Buat service dari repository ini dan atur **Root Directory** ke `/backend`. Railway akan memakai `backend/Dockerfile`, yang menyediakan ekstensi `pdo_mysql`, menjalankan migrasi saat container mulai, lalu melayani aplikasi di port Railway.
3. Tambahkan service **MySQL** di project Railway. Pada Variables backend, set `DB_CONNECTION=mysql` dan `DB_URL` ke referensi `MYSQL_URL` dari service MySQL, misalnya `${{MySQL.MYSQL_URL}}` (ganti `MySQL` dengan nama service database). Pastikan `APP_KEY` juga diatur pada service backend.
4. Atur `VITE_API_URL` di hosting frontend ke URL service backend Railway, misalnya `https://nama-service.up.railway.app/api`.
