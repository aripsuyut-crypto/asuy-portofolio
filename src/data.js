import {
  Globe, FileCode, Palette, Braces, Terminal, Database, Server,
  Network, GitBranch, Wrench, Mail, MessageCircle, Instagram, Github,
} from 'lucide-react';

// Semua teks berbahasa ganda memakai format { en, id }.
export const profile = {
  name: 'MUHAMMAD ARIF SUYUTI',
  brand: 'ASUY',
  headline: { en: 'Programmer & Web Developer', id: 'Programmer & Web Developer' },
  tagline: 'Code. Create. Innovate.',
  location: { en: 'Indonesia', id: 'Indonesia' },
  status: { en: 'Student Developer', id: 'Student Developer' },
  intro: {
    en: 'I am a student developer focused on programming, networking, and website development. I enjoy learning new things and building digital projects.',
    id: 'Saya pelajar developer yang fokus pada programming, jaringan komputer, dan pengembangan website. Saya senang mempelajari hal baru dan membangun proyek digital.',
  },
  about: {
    en: 'Hello, I am Muhammad Arif Suyuti, a Computer and Network Engineering (TKJ) student with a strong interest in programming, technology, and website development. I enjoy learning new things and building digital projects.',
    id: 'Halo, saya Muhammad Arif Suyuti, seorang pelajar jurusan TKJ yang memiliki ketertarikan dalam dunia programming, teknologi, dan pengembangan website. Saya senang mempelajari hal baru dan membangun proyek digital.',
  },
};

// Kata yang dipakai pada animasi typing di halaman Home.
export const typingWords = ['Programmer', 'Web Developer', 'Student'];

export const education = [
  { key: 'school', value: 'SMK Jakarta Timur 1' },
  { key: 'major', value: 'Teknik Komputer Jaringan (TKJ)' },
  { key: 'grade', value: 'XI' },
  { key: 'started', value: '2025' },
  { key: 'graduation_target', value: '2028' },
];

export const careers = ['Full-Stack Developer', 'Web Developer', 'Professional Programmer'];

export const skills = [
  { name: 'HTML', icon: FileCode },
  { name: 'CSS', icon: Palette },
  { name: 'JavaScript', icon: Braces },
  { name: 'Python', icon: Terminal },
  { name: 'MySQL / Database', icon: Database },
  { name: 'Node.js', icon: Server },
  { name: 'Computer Networking', icon: Network },
  { name: 'Git & GitHub', icon: GitBranch },
  { name: 'Troubleshooting', icon: Wrench },
  { name: 'Website Development', icon: Globe },
];

// Status semua proyek: In Development. Isi demo/repo hanya jika link sudah tersedia; biarkan '' jika belum.
export const projects = [
  {
    title: 'Smart Coffee POS',
    desc: {
      en: 'Concept of a point-of-sale and business management app for a coffee shop.',
      id: 'Konsep aplikasi kasir dan manajemen bisnis kedai kopi.',
    },
    demo: '',
    repo: '',
  },
  {
    title: 'School Attendance Website',
    desc: {
      en: 'Concept of a website for managing student attendance data.',
      id: 'Konsep website untuk mengelola data kehadiran siswa.',
    },
    demo: '',
    repo: '',
  },
  {
    title: 'Learn Coding Website',
    desc: {
      en: 'Concept of a programming learning platform.',
      id: 'Konsep platform pembelajaran programming.',
    },
    demo: '',
    repo: '',
  },
  {
    title: 'ASUY Portfolio',
    desc: {
      en: 'Personal portfolio website to showcase profile and abilities.',
      id: 'Website personal portfolio untuk menampilkan profil dan kemampuan.',
    },
    demo: '',
    repo: '',
  },
  {
    title: 'GTA SAMP / Agartha Roleplay',
    desc: {
      en: 'Community roleplay project related to server development and exploring Pawn scripting.',
      id: 'Proyek komunitas roleplay yang berkaitan dengan pengembangan server dan eksplorasi scripting Pawn.',
    },
    demo: '',
    repo: '',
  },
];

export const experiences = [
  {
    title: { en: 'Paskibra', id: 'Paskibra' },
    desc: {
      en: 'Active participant in Paskibra activities.',
      id: 'Aktif mengikuti kegiatan Paskibra.',
    },
  },
];

export const traits = [
  { en: 'Discipline', id: 'Kedisiplinan' },
  { en: 'Responsibility', id: 'Tanggung jawab' },
  { en: 'Teamwork', id: 'Kerja sama tim' },
  { en: 'Leadership', id: 'Kepemimpinan' },
];

export const achievement = {
  competition: 'LOMBA LKBB ALASKA',
  award: { en: 'Juara Harapan Madya 2', id: 'Juara Harapan Madya 2' },
  year: '2026',
};

export const contactLinks = [
  {
    key: 'whatsapp',
    value: '081932999602',
    href: 'https://wa.me/6281932999602',
    icon: MessageCircle,
  },
  {
    key: 'email',
    value: 'aripsuyut14@gmail.com',
    href: 'mailto:aripsuyut14@gmail.com',
    icon: Mail,
  },
  {
    key: 'instagram',
    value: '@zyraxx_18',
    href: 'https://instagram.com/zyraxx_18',
    icon: Instagram,
  },
  {
    key: 'github',
    value: 'github.com/aripsuyut-crypto',
    href: 'https://github.com/aripsuyut-crypto',
    icon: Github,
  },
];

// Kutipan yang tampil di intro dan di bagian kutipan. Sumber disebutkan sesuai atribusi umum.
export const quotes = [
  {
    text: {
      en: 'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
      id: 'Orang bodoh pun bisa menulis kode yang dimengerti komputer. Programmer yang baik menulis kode yang bisa dimengerti manusia.',
    },
    by: 'Martin Fowler',
  },
  {
    text: {
      en: 'Simplicity is prerequisite for reliability.',
      id: 'Kesederhanaan adalah syarat utama keandalan.',
    },
    by: 'Edsger W. Dijkstra',
  },
  {
    text: {
      en: 'The best way to predict the future is to invent it.',
      id: 'Cara terbaik untuk meramal masa depan adalah dengan menciptakannya.',
    },
    by: 'Alan Kay',
  },
];
