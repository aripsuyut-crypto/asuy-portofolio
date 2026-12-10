import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Ganti dengan nama repository GitHub Anda.
const REPO_NAME = 'asuy-portofolio';

// Saat dijalankan di GitHub Actions, base diatur ke /nama-repo/ agar aset tampil di GitHub Pages.
// Saat development lokal, base tetap '/'.
export default defineConfig({
  plugins: [react()],
  base: process.env.GITHUB_ACTIONS ? `/${REPO_NAME}/` : '/',
});
