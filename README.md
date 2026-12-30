# Portofolio Web — Raka Pratama

Website portofolio multi-halaman yang interaktif, elegan, dan minimal, dibangun dengan **HTML, CSS, dan JavaScript terpisah** (tanpa framework, ringan, dan cepat dibuka).

## Struktur Berkas

```
Portofolio/
├── index.html             # Halaman Utama (Hero, Ringkasan Karya, Keahlian, CTA, Footer)
├── about.html             # Halaman Tentang Saya (Cerita, Foto, Pendidikan & Pengalaman, Unduh CV)
├── projects.html          # Halaman Galeri Karya (Filter kategori & toggle Grid/List)
├── project-detail.html    # Halaman Detail Proyek / Studi Kasus (dinamis via ?id=...)
├── contact.html           # Halaman Kontak (Email karya, Formulir tervalidasi, Media sosial, FAQ)
├── css/
│   ├── style.css          # Sistem desain, tipografi, tema terang/gelap, navbar, footer, lightbox
│   └── pages.css          # Tata letak khusus per halaman & aturan responsif
├── js/
│   ├── projects-data.js   # Data 6 karya & studi kasus (ubah di sini untuk mengganti isi proyek)
│   ├── main.js            # Theme toggle, scroll progress, menu mobile, reveal, toast, lightbox
│   ├── projects.js        # Render kartu featured di beranda & filter/tampilan di galeri
│   ├── case-study.js      # Render halaman detail proyek, tab proses interaktif, prev/next nav
│   └── contact.js         # Validasi formulir, salin email, penghitung karakter, fallback mailto, FAQ
└── assets/
    ├── CV-Raka-Pratama.pdf  # CV publik format PDF (tanpa alamat lengkap/nomor telepon)
    └── images/              # Ilustrasi & mockup SVG rapi (mudah diganti foto/screenshot asli)
```

## Cara Menyesuaikan

1. **Identitas & Teks**: Ganti nama `Raka Pratama`, peran, kota, dan email `halo.rakapratama@gmail.com` pada file HTML dan `js/contact.js`.
2. **Daftar Proyek & Studi Kasus**: Sunting `js/projects-data.js` untuk menambah, menghapus, atau memperbarui gambar, latar belakang masalah, peran, tools, proses, serta tautan live demo.
3. **Foto Diri & Mockup Karya**: Simpan foto/tangkapan layar aslimu di `assets/images/`, lalu perbarui atribut `src` pada `index.html`, `about.html`, dan `js/projects-data.js`.
4. **CV / Resume**: Ganti berkas `assets/CV-Raka-Pratama.pdf` dengan CV pribadimu. Pastikan tidak mencantumkan alamat rumah lengkap atau nomor telepon sensitif untuk publik.

## Cara Menjalankan Secara Lokal

Cukup buka `index.html` langsung di browser, atau jalankan server statis sederhana:

```bash
python3 -m http.server 8000
```

Lalu kunjungi `http://localhost:8000`.
