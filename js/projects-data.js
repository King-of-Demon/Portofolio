/**
 * Data terstruktur portofolio Raka Pratama
 * Mudah diubah di satu tempat untuk memperbarui kartu karya, studi kasus, dan detail.
 */
window.PORTFOLIO_PROJECTS = [
  {
    id: 'ruang-aksara',
    index: '01',
    title: 'Ruang Aksara',
    subtitle: 'Platform Perpustakaan Digital & Catatan Baca Minimalis',
    category: 'Web Dev',
    year: '2026',
    duration: '8 Minggu',
    role: 'Perancang UI & Front-End Developer',
    context: 'Proyek Tugas Akhir / Mandiri',
    featured: true,
    image: 'assets/images/project-aksara.svg',
    imageAlt: 'Tampilan aplikasi web perpustakaan digital Ruang Aksara di layar laptop minimalis',
    summary:
      'Aplikasi web baca digital bebas distraksi untuk pelajar Indonesia, lengkap dengan bookmark, ringkasan kutipan, dan mode baca hangat.',
    tags: ['HTML', 'CSS', 'JavaScript', 'UI/UX'],
    liveUrl: 'https://example.com/ruang-aksara',
    repoUrl: 'https://github.com/rakapratama-dev/ruang-aksara',
    background: [
      'Banyak platform baca digital pelajar penuh iklan, tata letak padat, dan warna yang membuat mata cepat lelah saat membaca materi panjang di layar laptop maupun ponsel.',
      'Ruang Aksara dibuat sebagai ide pribadi sekaligus proyek portofolio untuk merancang ruang baca daring yang tenang layaknya buku cetak, cepat diakses tanpa instalasi aplikasi tambahan.'
    ],
    responsibilities: [
      'Menyusun arsitektur informasi, alur navigasi rak buku, dan fitur catatan kutipan.',
      'Mendesain sistem tipografi adaptif serta mode warna terang dan gelap.',
      'Mengembangkan antarmuka responsif menggunakan HTML semantik, CSS Grid, dan JavaScript modular.',
      'Menyimpan progres baca dan daftar bacaan secara lokal dengan localStorage.'
    ],
    tools: ['Figma', 'VS Code', 'HTML5 & CSS3', 'Vanilla JavaScript', 'Git & GitHub'],
    process: [
      {
        step: '01',
        label: 'Riset',
        title: 'Mengamati Kebiasaan Baca Pelajar',
        description:
          'Saya mewawancarai 8 teman sekolah dan mahasiswa tentang kesulitan membaca artikel panjang secara daring. Mayoritas menyebut pop-up, lebar baris terlalu panjang, dan kontras tinggi sebagai penyebab utama kelelahan mata.',
        challenge: 'Menyeimbangkan kebutuhan fitur lengkap (pencarian, tag, kutipan) dengan kesan awal yang tetap sangat lapang dan tenang.'
      },
      {
        step: '02',
        label: 'Wireframe',
        title: 'Sketsa Awal & Struktur Rak Baca',
        description:
          'Dimulai dari sketsa kertas lalu wireframe hitam-putih di Figma untuk menguji hirarki ukuran huruf, lebar ideal 62–68 karakter per baris, serta tombol aksi yang mudah dijangkau dengan satu ibu jari di ponsel.',
        challenge: 'Menentukan penempatan panel catatan kutipan agar tidak menutupi teks utama pada layar kecil.'
      },
      {
        step: '03',
        label: 'Desain & Kode',
        title: 'Implementasi Antarmuka & Mode Baca',
        description:
          'Membangun komponen reusable menggunakan CSS custom properties sehingga pengguna dapat mengganti ukuran huruf dan tema terang/sepia/gelap secara instan tanpa memuat ulang halaman.',
        challenge: 'Memastikan transisi tema terasa halus dan rasio kontras teks tetap memenuhi standar aksesibilitas WCAG AA.'
      },
      {
        step: '04',
        label: 'Uji Coba',
        title: 'Evaluasi Kecepatan & Keterbacaan',
        description:
          'Melakukan uji coba ke 6 pembaca awal dan memperbaiki spasi antar paragraf serta navigasi keyboard (tombol panah dan pintasan pencarian) agar lebih nyaman dipakai lama.',
        challenge: 'Menjaga bobot aset halaman tetap sangat ringan agar cepat dibuka di koneksi seluler pelajar.'
      }
    ],
    outcomes: [
      { value: '98', label: 'Skor Performa Lighthouse' },
      { value: '3', label: 'Mode Baca Nyaman (Terang/Sepia/Gelap)' },
      { value: '100%', label: 'Responsif di Desktop & Ponsel' }
    ],
    resultSummary:
      'Ruang Aksara berhasil menjadi proyek unggulan yang paling sering diapresiasi saat sesi berbagi portofolio komunitas pelajar Yogyakarta karena kesederhanaan visual dan perhatian pada kenyamanan membaca.'
  },
  {
    id: 'catat-uang',
    index: '02',
    title: 'CatatUang',
    subtitle: 'Aplikasi Pencatat Keuangan Harian untuk Pelajar',
    category: 'UI/UX',
    year: '2026',
    duration: '6 Minggu',
    role: 'UI/UX Designer & Prototype',
    context: 'Kompetisi Desain UI/UX Mahasiswa',
    featured: true,
    image: 'assets/images/project-catat.svg',
    imageAlt: 'Mockup aplikasi mobile keuangan pelajar CatatUang pada dua layar ponsel',
    summary:
      'Konsep aplikasi mobile pencatat uang saku dengan input 3 detik, batas pengeluaran mingguan, dan visualisasi ringkas tanpa istilah rumit.',
    tags: ['Figma', 'Design System', 'Prototyping'],
    liveUrl: 'https://example.com/catat-uang',
    repoUrl: 'https://github.com/rakapratama-dev/catat-uang-case',
    background: [
      'Mayoritas pelajar dan mahasiswa tahu pentingnya mengatur uang saku, namun berhenti mencatat pengeluaran setelah minggu pertama karena formulir aplikasi terasa panjang dan penuh istilah akuntansi.',
      'Melalui kompetisi desain UI/UX tingkat regional, saya merancang ulang alur pencatatan keuangan agar terasa ringan, ramah, dan dapat diselesaikan kurang dari tiga ketukan.'
    ],
    responsibilities: [
      'Melakukan survei singkat dan merumuskan user persona pelajar perantau.',
      'Merancang user flow, wireframe, serta interactive prototype di Figma.',
      'Membangun komponen design system (kartu, tombol, ikon, dan indikator progres).',
      'Memfasilitasi usability testing sederhana bersama 5 responden.'
    ],
    tools: ['Figma', 'FigJam', 'Maze', 'Google Sheets'],
    process: [
      {
        step: '01',
        label: 'Riset',
        title: 'Memahami Alasan Gagal Mencatat',
        description:
          'Dari survei 24 responden pelajar, 72% berhenti menggunakan aplikasi keuangan karena lupa mencatat transaksi kecil atau bingung memilih terlalu banyak kategori pengeluaran.',
        challenge: 'Menyederhanakan 20+ kategori menjadi hanya 6 kategori inti yang relevan untuk keseharian pelajar.'
      },
      {
        step: '02',
        label: 'Wireframe',
        title: 'Alur Input Tiga Ketukan',
        description:
          'Merancang layar utama dengan tombol tambah yang selalu mudah dijangkau dan keypad nominal besar sehingga pengguna bisa mencatat kopi atau ongkos transportasi sambil berjalan.',
        challenge: 'Menampilkan sisa anggaran mingguan secara jelas tanpa menimbulkan rasa cemas atau terlalu banyak angka.'
      },
      {
        step: '03',
        label: 'Desain',
        title: 'Visual Tenang & Indikator Jelas',
        description:
          'Memilih palet krem lembut dan hijau sage agar grafik terasa menenangkan dibandingkan warna merah mencolok yang sering membuat pengguna menghindari aplikasi.',
        challenge: 'Menjaga keterbacaan grafik batang dan progress ring di layar ponsel berukuran kecil.'
      },
      {
        step: '04',
        label: 'Uji Coba',
        title: 'Usability Testing & Iterasi',
        description:
          'Rata-rata waktu pencatatan satu transaksi turun menjadi 4,2 detik setelah tombol kategori favorit dipindahkan ke bagian atas keypad.',
        challenge: 'Menambahkan opsi cepat "Ulangi Transaksi Kemarin" berdasarkan masukan langsung responden.'
      }
    ],
    outcomes: [
      { value: 'Finalis', label: 'Top 8 Kompetisi UI/UX Regional' },
      { value: '4,2 dtk', label: 'Rata-rata Waktu Catat Transaksi' },
      { value: '32+', label: 'Komponen Design System Figma' }
    ],
    resultSummary:
      'Desain CatatUang masuk jajaran finalis 8 besar kompetisi desain UI/UX tingkat pelajar/mahasiswa berkat kejelasan alur masalah, dokumentasi proses yang rapi, dan antarmuka yang tenang.'
  },
  {
    id: 'kopi-senja',
    index: '03',
    title: 'Kopi Senja',
    subtitle: 'Identitas Visual & Katalog Web Roastery Lokal',
    category: 'Desain Grafis',
    year: '2025',
    duration: '5 Minggu',
    role: 'Brand Designer & Web Builder',
    context: 'Proyek Kolaborasi UMKM Lokal',
    featured: true,
    image: 'assets/images/project-kopi.svg',
    imageAlt: 'Kemasan kopi minimalis dan cangkir keramik untuk brand Kopi Senja',
    summary:
      'Pembaruan identitas merek, kemasan matte minimalis, dan halaman katalog pemesanan sederhana untuk sangrai kopi rumahan di Yogyakarta.',
    tags: ['Branding', 'Kemasan', 'HTML & CSS'],
    liveUrl: 'https://example.com/kopi-senja',
    repoUrl: 'https://github.com/rakapratama-dev/kopi-senja-web',
    background: [
      'Kopi Senja adalah usaha sangrai kopi rumahan berskala kecil yang sebelumnya hanya memasarkan produk lewat pesan instan tanpa katalog terstruktur atau identitas visual yang konsisten.',
      'Proyek ini bertujuan membantu pemilik usaha tampil lebih profesional di mata pelanggan kafe lokal melalui kemasan baru yang hemat biaya cetak sekaligus halaman katalog web ringan.'
    ],
    responsibilities: [
      'Merumuskan arah visual, palet warna hangat, dan tanda logo geometris sederhana.',
      'Mendesain tata letak label kemasan pouch kertas ramah lingkungan.',
      'Membuat halaman katalog produk statis yang terhubung langsung ke tombol pemesanan.',
      'Menyusun panduan singkat penggunaan logo dan tipografi untuk media sosial.'
    ],
    tools: ['Figma', 'Adobe Illustrator', 'HTML5 & CSS3', 'JavaScript'],
    process: [
      {
        step: '01',
        label: 'Brief',
        title: 'Mengenal Karakter Sangrai Lokal',
        description:
          'Berdiskusi dengan pemilik untuk menangkap nilai utama Kopi Senja: jujur, hangat, dan dekat dengan suasana sore Yogyakarta tanpa terasa kaku atau terlalu mahal.',
        challenge: 'Anggaran cetak kemasan terbatas sehingga desain hanya menggunakan dua warna tinta di atas kertas cokelat krem.'
      },
      {
        step: '02',
        label: 'Sketsa',
        title: 'Eksplorasi Simbol & Tipografi',
        description:
          'Membuat 12 sketsa tanda logo dari kombinasi bentuk biji kopi dan siluet horizon senja, lalu mengerucut pada satu mark geometris yang tetap tajam saat dicetak kecil.',
        challenge: 'Memastikan label tetap mudah dibaca pada stiker depan berukuran 8×10 cm.'
      },
      {
        step: '03',
        label: 'Eksekusi',
        title: 'Sistem Kemasan & Katalog Web',
        description:
          'Membuat template label modular yang memudahkan pemilik mengganti varian origin (Gayo, Kintamani, Menoreh) serta halaman web katalog dengan filter tingkat sangrai.',
        challenge: 'Menjaga konsistensi warna layar dengan hasil cetak kertas kraft matte.'
      },
      {
        step: '04',
        label: 'Peluncuran',
        title: 'Serah Terima & Evaluasi Awal',
        description:
          'Menyerahkan berkas siap cetak beserta panduan ukuran serta meluncurkan katalog web sederhana yang langsung dipakai di bio akun media sosial usaha.',
        challenge: 'Melatih pemilik cara memperbarui harga produk di satu berkas konfigurasi sederhana.'
      }
    ],
    outcomes: [
      { value: '2', label: 'Warna Cetak Hemat Biaya' },
      { value: '4', label: 'Varian Kemasan Terstandar' },
      { value: '100%', label: 'Panduan Brand Siap Pakai' }
    ],
    resultSummary:
      'Kopi Senja kini memiliki tampilan produk yang konsisten di rak kafe rekanan dan memudahkan calon pembeli meninjau profil rasa sebelum memesan.'
  },
  {
    id: 'jelajah-jogja',
    index: '04',
    title: 'Jelajah Jogja',
    subtitle: 'Peta Interaktif & Panduan Wisata Budaya Harian',
    category: 'Web Dev',
    year: '2025',
    duration: '7 Minggu',
    role: 'Front-End Developer & Curator',
    context: 'Proyek Lomba Web Design Sekolah',
    featured: true,
    image: 'assets/images/project-jelajah.svg',
    imageAlt: 'Antarmuka peta interaktif Jelajah Jogja pada perangkat tablet',
    summary:
      'Situs panduan wisata budaya Yogyakarta dengan filter rute setengah hari, detail sejarah singkat, dan antarmuka kartu yang ringan.',
    tags: ['JavaScript', 'CSS Grid', 'Responsive'],
    liveUrl: 'https://example.com/jelajah-jogja',
    repoUrl: 'https://github.com/rakapratama-dev/jelajah-jogja',
    background: [
      'Wisatawan muda sering kewalahan merencanakan kunjungan budaya di Yogyakarta karena informasi jam buka, jarak antar lokasi, dan cerita sejarah tersebar di banyak situs berbeda.',
      'Jelajah Jogja dirancang untuk lomba desain web sebagai panduan satu halaman yang ringkas, menonjolkan fotografi hangat dan pengelompokan rute berdasarkan durasi.'
    ],
    responsibilities: [
      'Mengumpulkan dan merangkum data 15 titik budaya dan ruang kreatif lokal.',
      'Merancang antarmuka kartu lokasi dan panel filter durasi kunjungan.',
      'Mengimplementasikan animasi scroll halus, filter kategori real-time, dan modal detail.'
    ],
    tools: ['HTML5', 'CSS3', 'Vanilla JS', 'Figma'],
    process: [
      {
        step: '01',
        label: 'Riset',
        title: 'Menyusun Rute yang Masuk Akal',
        description:
          'Mengelompokkan lokasi berdasarkan area jalan kaki (Kotagede, Malioboro–Kraton, Taman Sari) agar pengunjung tidak habis waktu di perjalanan.',
        challenge: 'Memadatkan cerita sejarah yang kaya agar nyaman dibaca dalam 2–3 kalimat saja.'
      },
      {
        step: '02',
        label: 'Wireframe',
        title: 'Tata Letak Majalah Digital',
        description:
          'Mengadopsi komposisi majalah perjalanan dengan whitespace lega, sehingga foto bangunan heritage dan peta menjadi fokus utama.',
        challenge: 'Menjaga konsistensi tampilan peta saat dibuka di layar ponsel vertikal.'
      },
      {
        step: '03',
        label: 'Pengembangan',
        title: 'Filter Interaktif Tanpa Framework',
        description:
          'Membangun fitur filter berdasarkan waktu tempuh, kategori tempat, dan daftar simpan favorit langsung dengan JavaScript murni.',
        challenge: 'Mengoptimalkan pemuatan gambar agar transisi antar filter terasa mulus.'
      },
      {
        step: '04',
        label: 'Presentasi',
        title: 'Umpan Balik Juri & Perbaikan',
        description:
          'Setelah presentasi lomba, saya menambahkan dukungan navigasi keyboard serta indikator jam kunjungan terbaik untuk tiap destinasi.',
        challenge: 'Memastikan seluruh aset teks dan warna tetap kontras pada kondisi cahaya luar ruang.'
      }
    ],
    outcomes: [
      { value: 'Juara 2', label: 'Lomba Web Design Tingkat Kota' },
      { value: '15+', label: 'Destinasi Budaya Terkurasi' },
      { value: '< 1 dtk', label: 'Waktu Muat Halaman Lokal' }
    ],
    resultSummary:
      'Jelajah Jogja meraih Juara 2 dalam lomba desain web tingkat pelajar karena keseimbangan estetika editorial, kerapian kode, dan relevansi informasi bagi pengunjung.'
  },
  {
    id: 'pekan-rupa',
    index: '05',
    title: 'Pekan Rupa 2026',
    subtitle: 'Sistem Poster & Identitas Pameran Seni Pelajar',
    category: 'Desain Grafis',
    year: '2026',
    duration: '3 Minggu',
    role: 'Graphic Designer (Panitia Kreatif)',
    context: 'Proyek Organisasi Sekolah',
    featured: false,
    image: 'assets/images/project-poster.svg',
    imageAlt: 'Dua poster pameran seni minimalis bergaya Swiss terpasang di dinding galeri',
    summary:
      'Seri poster cetak bergaya Swiss modern, papan penunjuk ruang, dan materi digital untuk pameran tahunan karya seni pelajar.',
    tags: ['Tipografi', 'Grid System', 'Print Design'],
    liveUrl: 'https://example.com/pekan-rupa',
    repoUrl: 'https://github.com/rakapratama-dev/pekan-rupa-visual',
    background: [
      'Pameran seni tahunan Pekan Rupa membutuhkan bahasa visual yang segar dan rapi agar dapat digunakan konsisten di poster koridor sekolah, undangan cetak, maupun unggahan Instagram.',
      'Sebagai koordinator divisi kreatif, saya merancang grid visual sederhana yang terinspirasi dari tipografi Swiss sehingga seluruh panitia mudah menghasilkan materi turunan.'
    ],
    responsibilities: [
      'Menyusun konsep visual utama, palet warna cetak, dan sistem grid modular.',
      'Mendesain 4 seri poster A2, tiket pameran, dan label karya.',
      'Mendampingi tim media sosial dalam penerapan template unggahan digital.'
    ],
    tools: ['Adobe Illustrator', 'Figma', 'Adobe InDesign'],
    process: [
      {
        step: '01',
        label: 'Konsep',
        title: 'Menemukan Tema Visual Bersama',
        description:
          'Tema pameran tahun ini menekankan kesederhanaan bentuk dan ruang kosong agar setiap karya peserta tetap menjadi pusat perhatian.',
        challenge: 'Menyatukan karya dengan gaya beragam (lukis, fotografi, instalasi) dalam satu identitas netral.'
      },
      {
        step: '02',
        label: 'Grid',
        title: 'Eksperimen Komposisi Geometris',
        description:
          'Menyusun 8 kolom grid fleksibel untuk menempatkan bentuk geometris hangat, warna hijau hutan, dan ruang teks yang mudah dibaca dari jarak 3 meter.',
        challenge: 'Menjaga keterbacaan tanggal dan lokasi pameran tanpa merusak keseimbangan artistik.'
      },
      {
        step: '03',
        label: 'Produksi',
        title: 'Persiapan Cetak & Turunan Digital',
        description:
          'Menyesuaikan mode warna CMYK untuk percetakan lokal dan RGB untuk media sosial serta membuat kit template siap pakai bagi panitia.',
        challenge: 'Menangani revisi cepat jadwal sesi bincang seniman sehari sebelum cetak akhir.'
      },
      {
        step: '04',
        label: 'Pameran',
        title: 'Evaluasi Visual di Ruang Galeri',
        description:
          'Poster dipasang simetris pada koridor masuk aula dan membantu mengarahkan alur pengunjung ke tiga zona pameran secara rapi.',
        challenge: 'Menyesuaikan ukuran huruf papan arah agar jelas di bawah pencahayaan lampu hangat aula.'
      }
    ],
    outcomes: [
      { value: '450+', label: 'Pengunjung Pameran 3 Hari' },
      { value: '4', label: 'Seri Poster Utama A2' },
      { value: '12', label: 'Template Media Sosial Panitia' }
    ],
    resultSummary:
      'Identitas visual Pekan Rupa 2026 mendapat respons positif dari guru, peserta, dan pengunjung karena tampil modern, tenang, serta mudah dikenali di seluruh area acara.'
  },
  {
    id: 'belajar-koding',
    index: '06',
    title: 'BelajarKoding',
    subtitle: 'Ruang Latihan HTML, CSS & JS Pemula yang Terarah',
    category: 'UI/UX',
    year: '2025',
    duration: '6 Minggu',
    role: 'Product Designer & Front-End',
    context: 'Proyek Komunitas Belajar',
    featured: false,
    image: 'assets/images/project-belajar.svg',
    imageAlt: 'Antarmuka web BelajarKoding di monitor meja kayu minimalis',
    summary:
      'Dasbor pembelajaran interaktif dengan modul pendek, kartu progres harian, dan pratinjau sintaks yang nyaman untuk pemula.',
    tags: ['UI/UX', 'JavaScript', 'Edukasi'],
    liveUrl: 'https://example.com/belajar-koding',
    repoUrl: 'https://github.com/rakapratama-dev/belajar-koding',
    background: [
      'Saat menjadi mentor di klub pemrograman sekolah, saya melihat banyak anggota baru bingung memulai karena sumber belajar di internet terlalu panjang dan tidak berurutan.',
      'BelajarKoding dirancang sebagai antarmuka belajar mandiri yang memecah dasar web menjadi latihan 15 menit dengan indikator kemajuan visual yang jelas.'
    ],
    responsibilities: [
      'Menyusun kurikulum pengantar HTML, CSS, dan JavaScript dasar.',
      'Mendesain layout dasbor dengan panel kode gelap dan kartu modul terang.',
      'Membangun fitur centang progres yang tersimpan otomatis di browser pengguna.'
    ],
    tools: ['Figma', 'HTML5', 'CSS3', 'JavaScript'],
    process: [
      {
        step: '01',
        label: 'Riset',
        title: 'Memetakan Hambatan Pemula',
        description:
          'Mencatat pertanyaan paling sering muncul dari 15 siswa baru klub koding mengenai tag semantik, flexbox, dan manipulasi DOM sederhana.',
        challenge: 'Menjaga istilah teknis tetap mudah dicerna tanpa menyederhanakan konsep secara keliru.'
      },
      {
        step: '02',
        label: 'Wireframe',
        title: 'Dua Kolom Fokus: Materi & Kode',
        description:
          'Memisahkan ringkasan materi di sisi kiri dengan pratinjau kode di sisi kanan agar pelajar dapat membandingkan hasil secara langsung.',
        challenge: 'Mengatur tampilan stack vertikal pada layar laptop kecil berukuran 13 inci.'
      },
      {
        step: '03',
        label: 'Kode',
        title: 'Sistem Progres Interaktif',
        description:
          'Menambahkan bilah progres mingguan, filter tingkat kesulitan, serta penanda modul selesai dengan animasi mikro yang ringan.',
        challenge: 'Menyusun warna syntax highlighting agar nyaman dilihat pada tema terang maupun gelap.'
      },
      {
        step: '04',
        label: 'Uji Coba',
        title: 'Dipakai di Sesi Klub Mingguan',
        description:
          'Digunakan oleh anggota kelas pengantar selama empat pertemuan rutin untuk membantu tugas latihan membuat halaman biodata pertama mereka.',
        challenge: 'Menyediakan tombol salin kode cepat agar pelajar bisa mencoba variasi secara mandiri.'
      }
    ],
    outcomes: [
      { value: '18', label: 'Modul Dasar Terstruktur' },
      { value: '25+', label: 'Anggota Klub Menggunakan' },
      { value: '94%', label: 'Tingkat Penyelesaian Modul 1' }
    ],
    resultSummary:
      'BelajarKoding mempermudah sesi pendampingan mingguan di klub sekolah dan menjadi fondasi bagi anggota baru untuk membangun situs portofolio pertama mereka sendiri.'
  }
];
