# ASUY Portfolio

Website portofolio personal **ASUY** milik **Muhammad Arif Suyuti**, dibuat dengan React, Vite, Tailwind CSS, Framer Motion, React Router, dan Lucide React.

## Fitur

- Loading screen dengan logo ASUY
- Dark mode dan light mode
- Bahasa English (default) dan Indonesia
- Animasi typing text pada halaman Home
- Intro animasi sekitar 5 detik dengan kutipan
- Kutipan yang bergantian
- Animasi muncul saat scroll
- Jam dan tanggal digital di footer
- Download CV dalam format PDF
- Navigasi single page (scroll) dengan menu responsif untuk HP
- Footer profesional

Bagian: Home, Kutipan, About, Skills, Projects, Experience, Contact.

## Struktur Folder

```
public/
  images/          -> letakkan logo, foto profil, dan sertifikat di sini
  cv-asuy.pdf      -> file CV yang diunduh pengunjung
src/
  components/      -> komponen yang dipakai ulang (Navbar, Footer, dll.)
  sections/        -> bagian halaman: Hero, About, Skills, Projects, Experience, Contact
  assets/          -> cadangan untuk aset tambahan
  App.jsx          -> routing dan layout utama
  main.jsx         -> titik masuk aplikasi
  data.js          -> data profil, skill, proyek, pengalaman, dan kontak
  i18n.js          -> kamus teks Indonesia dan English
  context.jsx      -> state tema dan bahasa
  styles.css       -> gaya global dan tema warna
```

## Panduan Instalasi

### 1. Pasang Node.js 22 LTS

Unduh Node.js 22 LTS dari nodejs.org, lalu pasang. Cek versinya di terminal:

```
node -v
npm -v
```

### 2. Install dependensi

Masuk ke folder proyek, lalu jalankan:

```
npm install
```

### 3. Jalankan mode development

```
npm run dev
```

Buka alamat yang muncul di terminal (biasanya http://localhost:5173).

### 4. Build untuk produksi

```
npm run build
```

Hasil build ada di folder `dist/`. Untuk mencobanya secara lokal:

```
npm run preview
```

## Mengganti Gambar

Letakkan file berikut di `public/images/` dengan nama yang persis sama:

| File | Dipakai di |
|---|---|
| `logo-asuy.png` | Navbar, loading screen, footer |
| `foto-profil.jpg` | Halaman Home |
| `sertifikat-lkbb.jpg` | Halaman Experience |

Jika file belum ada, website tetap berjalan dan menampilkan kotak placeholder.

## Mengganti CV

Ganti file `public/cv-asuy.pdf` dengan CV versi terbaru dengan nama yang sama.

## Mengisi Link Proyek

Buka `src/data.js`, lalu isi `demo` dan `repo` pada proyek yang sudah punya link. Biarkan `''` jika belum ada. Tombol hanya tampil jika link sudah diisi.

## Mengubah Data Kontak

Edit array `contactLinks` di `src/data.js`.

## Upload ke GitHub

1. Buat repository baru di GitHub, misalnya `asuy-portfolio`.
2. Di folder proyek, jalankan:

```
git init
git add .
git commit -m "Initial commit: ASUY portfolio"
git branch -M main
git remote add origin https://github.com/USERNAME/asuy-portfolio.git
git push -u origin main
```

Ganti `USERNAME` dengan username GitHub Anda.

3. Jika nama repository berbeda dari `asuy-portfolio`, ubah `REPO_NAME` di `vite.config.js` agar sama dengan nama repository.

## Mengaktifkan GitHub Pages

1. Buka repository di GitHub, lalu masuk ke **Settings → Pages**.
2. Di bagian **Build and deployment**, pada **Source**, pilih **GitHub Actions**.
3. Setiap kali ada push ke branch `main`, workflow di `.github/workflows/deploy.yml` akan membangun dan mempublikasikan website secara otomatis.
4. Setelah selesai, website tersedia di:

```
https://USERNAME.github.io/asuy-portfolio/
```

Cek progresnya di tab **Actions** pada repository.

## Catatan

- Navigasi berupa anchor di satu halaman (misalnya `#about`), jadi tidak ada masalah 404 saat refresh di GitHub Pages.
- Intro dan kutipan ada di `src/components/IntroScreen.jsx` dan `src/components/Quotes.jsx`. Teks kutipan ada di `src/data.js`.
- Semua proyek ditandai **In Development**. Tidak ada link demo atau repository yang dibuat-buat.
