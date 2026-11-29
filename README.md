SD Islam As-Salam Malang
A Journey of Educational Excellence
Website profil digital interaktif SD Islam As-Salam Malang
</div>Tentang Proyek
Website ini merupakan media profil digital interaktif untuk memperkenalkan SD Islam As-Salam Malang. Dirancang dengan pendekatan presentasi berbasis bab (chapter), website menyajikan informasi sekolah melalui pengalaman visual yang modern, responsif, dan interaktif.

Konten mencakup pengenalan sekolah, identitas dan sejarah, visi dan misi, struktur organisasi, tata kelola administrasi, program unggulan, fasilitas, serta informasi Penerimaan Peserta Didik Baru (PPDB).
Fitur
- Presentasi berbasis chapter: informasi sekolah disajikan dalam bagian-bagian yang terstruktur.
- Navigasi interaktif: berpindah antarbagian dan melihat progres presentasi.
- Mode presentasi: tampilan presentasi dan opsi layar penuh.
- Ringkasan eksekutif: akses ke ringkasan informasi sekolah.
- Profil dan identitas sekolah: informasi dasar, sejarah, visi, dan misi.
- Struktur organisasi: visualisasi struktur dan peran organisasi sekolah.
- Administrasi dan program unggulan: informasi tata kelola dan program pendidikan.
- Fasilitas dan PPDB: informasi fasilitas serta penerimaan peserta didik baru.
- Desain responsif: menyesuaikan tampilan dengan ukuran layar yang berbeda.
Teknologi
- React — membangun antarmuka pengguna.
- TypeScript — bahasa pemrograman dengan dukungan tipe.
- Vite — development server dan build tool.
- Tailwind CSS — styling antarmuka.
- Lucide React — ikon.
- Motion — animasi dan interaksi.
Menjalankan Proyek secara Lokal
Prasyarat
Pastikan Node.js dan npm telah terpasang.
Instalasi
1. Clone repository:git clone https://github.com/sempurnain/SDI-As-Salam-Malang.git
2. Masuk ke direktori proyek:cd SDI-As-Salam-Malang
3. Instal dependensi:npm install
4. Jalankan development server:npm run dev
5. Buka URL yang ditampilkan terminal (secara default http://localhost:3000).
Perintah yang Tersedia
Perintah	Keterangan
npm run dev	Menjalankan server pengembangan.
npm run build	Membuat build untuk deployment di folder dist.
npm run preview	Meninjau hasil build secara lokal.
npm run lint	Memeriksa TypeScript dengan tsc --noEmit.


Deployment
Proyek ini dikonfigurasi untuk deployment ke GitHub Pages melalui GitHub Actions. Konfigurasi workflow tersedia di .github/workflows/deploy.yml.

Untuk deployment menggunakan repository bernama SDI-As-Salam-Malang:
1. Push kode proyek ke repository GitHub dengan nama SDI-As-Salam-Malang.
2. Buka Settings → Pages pada repository.
3. Pada bagian Build and deployment, pilih GitHub Actions sebagai sumber deployment.
4. Pastikan workflow deployment tersedia dan berjalan pada tab Actions.
5. Setelah workflow berhasil, buka URL GitHub Pages repository tersebut.
Vite telah dikonfigurasi dengan base path /SDI-As-Salam-Malang/ untuk build. Jika nama repository berubah, sesuaikan base path di vite.config.ts.
Struktur Proyek
├── .github/workflows/   # Workflow deployment GitHub Actions
├── public/             # Aset publik
├── src/
│   ├── assets/         # Aset visual dan gambar
│   ├── components/     # Komponen UI dan chapter website
│   │   └── chapters/   # Bagian-bagian presentasi sekolah
│   ├── data/           # Data konten sekolah
│   ├── utils/          # Utilitas, termasuk efek suara
│   ├── App.tsx         # Komponen utama aplikasi
│   ├── index.css       # Styling global
│   └── main.tsx        # Entry point aplikasi
├── index.html
├── package.json
└── vite.config.ts
Tujuan
Menjadi media digital yang merepresentasikan identitas, nilai, program, dan lingkungan pendidikan SD Islam As-Salam Malang serta membantu penyampaian informasi sekolah secara lebih menarik dan mudah diakses.
Catatan
Konten informasi sekolah pada website ini disusun sebagai materi profil digital. Silakan verifikasi kembali informasi, kontak, data, dan detail PPDB kepada pihak sekolah sebelum digunakan sebagai informasi resmi.
<div align="center">SD Islam As-Salam Malang
Cerdas, Berakhlak Mulia, dan Bertaqwa
</div>
