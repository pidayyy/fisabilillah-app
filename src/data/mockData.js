export const mockBukuPranikah = [
  { id: 1, bab: 1, judul: "Hakikat & Nikmat Pernikahan dalam Islam", ringkasan: "Memahami tujuan mulia pernikahan sebagai ibadah terpanjang." },
  { id: 2, bab: 2, judul: "Fikih Ta'aruf & Batasan Syar'i", ringkasan: "Aturan interaksi pra-nikah sesuai tuntunan sunnah." },
  { id: 3, bab: 3, judul: "Mengenali Visi Misi Hidup Berumah Tangga", ringkasan: "Pentingnya menyamakan frekuensi akhirat dan dunia." },
  { id: 4, bab: 4, judul: "Manajemen Emosi & Komunikasi Pasangan", ringkasan: "Membangun hubungan yang sakinah dan penuh kelembutan." },
  { id: 5, bab: 5, judul: "Tanggung Jawab & Hak Suami Istri", ringkasan: "Memahami tugas pokok masing-masing pihak secara syar'i." },
  { id: 6, bab: 6, judul: "Manajemen Keuangan Rumah Tangga Islam", ringkasan: "Mengelola rezeki dengan berkah dan transparan." },
  { id: 7, bab: 7, judul: "Parenting & Pendidikan Anak", ringkasan: "Menyiapkan generasi robbani sejak awal." },
  { id: 8, bab: 8, judul: "Menjaga Hubungan dengan Mertua & Keluarga", ringkasan: "Adab dan etika bermasyarakat serta berkerabat." },
  { id: 9, bab: 9, judul: "Menghadapi Konflik Berumah Tangga", ringkasan: "Solusi syar'i dalam menyelesaikan perselisihan." },
  { id: 10, bab: 10, judul: "Kesehatan Reproduksi & Keharmonisan", ringkasan: "Ilmu dasar kesehatan suami istri dalam Islam." },
  { id: 11, bab: 11, judul: "Pentingnya Doa & Zikir Pertolongan", ringkasan: "Sandaran spiritual utama keluarga muslim." },
  { id: 12, bab: 12, judul: "Persiapan Mental & Finansial Menuju Akad", ringkasan: "Kesiapan lahir batin menyambut gerbang pernikahan." }
];

export const mockCurrentUser = {
  id: "u-001",
  nama: "Siti Aisyah",
  role: "akhwat",
  isBukuCompleted: false,
  bukuProgress: 3,
};

export const mockAmaliyahList = [
  { id: 1, nama: "Sholat Fardhu Berjamaah", target: "5 Waktu", realisasi: "5 Waktu", evaluasi: "Alhamdulillah konsisten tepat waktu." },
  { id: 2, nama: "Sholat Dhuha", target: "4 Rakaat", realisasi: "2 Rakaat", evaluasi: "Perlu ditingkatkan lebih awal." },
  { id: 3, nama: "Tadarus Al-Qur'an", target: "1 Juz", realisasi: "1 Juz", evaluasi: "Membaca surah Al-Waqiah ba'da subuh." },
  { id: 4, nama: "Shodaqoh Harian", target: "Rp 5.000", realisasi: "Rp 10.000", evaluasi: "Dimasukkan kotak amal masjid." },
  { id: 5, nama: "Sholat Tahajud", target: "2 Rakaat + Witr", realisasi: "2 Rakaat", evaluasi: "Bangun jam 3 pagi." },
  { id: 6, nama: "Dzikir Pagi", target: "1 kali", realisasi: "1 kali", evaluasi: "" },
  { id: 7, nama: "Dzikir Petang", target: "1 kali", realisasi: "", evaluasi: "" },
  { id: 8, nama: "Sholat Rawatib", target: "12 Rakaat", realisasi: "", evaluasi: "" },
  { id: 9, nama: "Puasa Sunnah", target: "Sesuai jadwal", realisasi: "", evaluasi: "" },
  { id: 10, nama: "Doa sebelum dan sesudah aktivitas", target: "Konsisten", realisasi: "", evaluasi: "" },
  { id: 11, nama: "Membaca Al-Qur'an", target: "30 menit", realisasi: "", evaluasi: "" },
  { id: 12, nama: "Menghafal Al-Qur'an", target: "3 Ayat", realisasi: "", evaluasi: "" },
  { id: 13, nama: "Murojaah Hafalan", target: "15 menit", realisasi: "", evaluasi: "" },
  { id: 14, nama: "Membaca Buku Islami", target: "10 halaman", realisasi: "", evaluasi: "" },
  { id: 15, nama: "Menjaga Wudhu", target: "Semampunya", realisasi: "", evaluasi: "" },
  { id: 16, nama: "Menjaga Lisan", target: "Sepanjang hari", realisasi: "", evaluasi: "" },
  { id: 17, nama: "Berbakti kepada Orang Tua", target: "1 kebaikan", realisasi: "", evaluasi: "" },
  { id: 18, nama: "Muhasabah Harian", target: "Sebelum tidur", realisasi: "", evaluasi: "" }
];

export const mockCVData = {
  preview: {
    usia: 24,
    domisili: "Bandung, Jawa Barat",
    pendidikan: "S1 Manajemen",
    pekerjaan: "UI/UX Designer & Content Creator",
    sifatSingkat: "Tenang, suka belajar hal baru, dan penyayang keluarga."
  },
  kriteria: {
    usiaIdeal: "24 - 28 Tahun",
    domisiliHarapan: "Bandung / Jabodetabek",
    pendidikanMin: "S1 / Sederajat",
    kriteriaKhusus: "Taat beragama, sholeh, berkomitmen tinggi pada keluarga, dan memiliki visi akhirat yang sejalan."
  },
  lengkap: {
    namaLengkap: "Siti Aisyah binti Ahmad",
    tanggalLahir: "12 Mei 2002",
    riwayatPendidikan: "Universitas Telkom (S1 Sistem Informasi)",
    namaWali: "Bapak Ahmad (Ayah Kandung)",
    kontakWali: "081234567890",
    isProfileHidden: false
  }
};

export const mockKandidatList = [
  {
    id: "k-101",
    namaInisial: "A. R.",
    usia: 27,
    domisili: "Jakarta Selatan",
    pendidikan: "S1 Teknik Informatika",
    pekerjaan: "Software Engineer",
    ringkasan: "Mencari pasangan yang sevisi dalam membangun keluarga Qur'ani.",
    fotoBlur: true
  },
  {
    id: "k-102",
    namaInisial: "M. F.",
    usia: 29,
    domisili: "Bandung",
    pendidikan: "S2 Hukum Islam",
    pekerjaan: "Dosen & Peneliti",
    ringkasan: "Aktif di kegiatan dakwah sosial dan mengajar.",
    fotoBlur: true
  }
];

export const mockTaarufState = {
  status: "ON_TAARUF",
  pasanganNama: "A. R. (Ikhwan)",
  tahapAktif: "Sesi Tanya-Jawab Terjaga",
  pendamping: "Ustadz Abdullah (Pembimbing Komunitas)"
};

export const mockAdminUsers = [
  { id: "u-001", nama: "Siti Aisyah", email: "siti.aisyah@example.com", role: "Akhwat", status: "Aktif", verifikasi: "Terverifikasi Wali" },
  { id: "u-002", nama: "Ahmad Fauzi", email: "ahmad.fauzi@example.com", role: "Ikhwan", status: "Aktif", verifikasi: "Terverifikasi Wali" },
  { id: "u-003", nama: "Budi Santoso", email: "budi.santoso@example.com", role: "Ikhwan", status: "Suspended", verifikasi: "Belum Lengkap" }
];

export const mockAdminReports = [
  { id: "r-101", pelapor: "Siti Aisyah", profil: "A. R.", kategori: "Komunikasi di luar alur", waktu: "16 Nov 2026", status: "Baru" },
  { id: "r-102", pelapor: "Ahmad Fauzi", profil: "M. F.", kategori: "Informasi profil perlu ditinjau", waktu: "15 Nov 2026", status: "Ditinjau" },
  { id: "r-103", pelapor: "Anggota Demo", profil: "Kandidat k-104", kategori: "Permintaan pemeriksaan keamanan", waktu: "14 Nov 2026", status: "Baru" },
  { id: "r-104", pelapor: "Tim Moderasi", profil: "B. S.", kategori: "Verifikasi akun", waktu: "13 Nov 2026", status: "Ditinjau" },
  { id: "r-105", pelapor: "Maryam Nabila", profil: "Amaliyah 30 hari", kategori: "Aktivitas berhasil diverifikasi", waktu: "12 Nov 2026", status: "Selesai" },
];

export const mockAdminAuditTrail = [
  { id: "a-201", waktu: "16 Nov 2026 · 09.42", admin: "Administrator", aktivitas: "Meninjau laporan profil kandidat", target: "Laporan r-101", status: "Ditinjau" },
  { id: "a-202", waktu: "16 Nov 2026 · 09.18", admin: "Tim Verifikasi", aktivitas: "Memeriksa kelengkapan data wali", target: "Akun u-003", status: "Berjalan" },
  { id: "a-203", waktu: "15 Nov 2026 · 15.06", admin: "Administrator", aktivitas: "Mengekspor ringkasan anggota", target: "Data komunitas", status: "Selesai" },
  { id: "a-204", waktu: "15 Nov 2026 · 11.35", admin: "Tim Moderasi", aktivitas: "Menerima laporan keamanan", target: "Laporan r-103", status: "Baru" },
];

// CMS-ready fixture: 20 questions with A-D options and a maximum score of 25 each.
const createKuisQuestion = (id, kategori, pertanyaan, pilihan) => ({
  id,
  kategori,
  pertanyaan,
  pilihan: pilihan.map(([teks, bobot], index) => ({ id: String.fromCharCode(65 + index), teks, bobot })),
});

export const mockKuisSoal = [
  createKuisQuestion('tujuan-pernikahan', 'Tujuan pernikahan', 'Apa yang perlu menjadi landasan utama dalam membangun rumah tangga Muslim?', [
    ['Ibadah kepada Allah, kasih sayang, dan tanggung jawab bersama.', 25], ['Mengikuti standar pasangan lain tanpa membicarakannya.', 15], ['Memenuhi keinginan pribadi masing-masing saja.', 5], ['Menikah agar semua masalah hidup otomatis selesai.', 5],
  ]),
  createKuisQuestion('hak-kewajiban', 'Hak dan kewajiban', 'Bagaimana memahami hak dan kewajiban suami istri dalam rumah tangga Islam?', [
    ['Hanya satu pihak yang perlu memahami dan menjalankan kewajiban.', 5], ['Semua kebutuhan akan berjalan sendiri tanpa komunikasi.', 15], ["Saling memahami hak, menjalankan tanggung jawab, dan bergaul dengan ma'ruf.", 25], ['Hak dan kewajiban tidak perlu dibicarakan sebelum menikah.', 5],
  ]),
  createKuisQuestion('komunikasi-sehat', 'Komunikasi', 'Apa cara yang baik untuk membicarakan kebutuhan atau harapan kepada pasangan?', [
    ['Menyampaikan dengan sindiran agar pasangan memahami sendiri.', 5], ['Berbicara jujur, tenang, saling mendengarkan, dan menjaga adab.', 25], ['Menghindari semua percakapan yang berpotensi berbeda pendapat.', 15], ['Menyampaikan hanya saat marah agar perasaan lebih jelas.', 5],
  ]),
  createKuisQuestion('konflik-rumah-tangga', 'Penyelesaian konflik', 'Saat terjadi perbedaan pendapat, langkah apa yang sebaiknya diupayakan?', [
    ['Menyimpan masalah selama mungkin agar tidak perlu dibicarakan.', 5], ['Meminta keluarga memihak sebelum mendengar penjelasan pasangan.', 15], ['Membicarakannya ketika emosi masih tinggi agar cepat selesai.', 5], ['Berdialog dengan tenang dan mencari penengah tepercaya bila diperlukan.', 25],
  ]),
  createKuisQuestion('visi-keluarga', 'Visi rumah tangga', 'Bagaimana sebaiknya pasangan menyusun visi rumah tangga?', [
    ['Membahas nilai, tujuan ibadah, dan rencana realistis secara bersama.', 25], ['Mengikuti keinginan satu pihak agar keputusan lebih cepat.', 5], ['Menganggap kesamaan hobi saja sudah cukup menjadi visi.', 15], ['Menunggu sampai ada masalah besar untuk membahas masa depan.', 5],
  ]),
  createKuisQuestion('kesiapan-diri', 'Kesiapan diri', 'Sikap apa yang menunjukkan ikhtiar sehat sebelum melangkah ke pernikahan?', [
    ['Menganggap pasangan kelak harus memperbaiki semua kekurangan diri.', 5], ['Mengenali kesiapan diri, belajar, berdoa, dan terbuka untuk bertumbuh.', 25], ['Mengabaikan tanggung jawab karena yang penting sudah saling mencintai.', 5], ['Menunggu sampai hidup benar-benar tanpa tantangan.', 15],
  ]),
  createKuisQuestion('keuangan-keluarga', 'Keuangan keluarga', 'Bagaimana pasangan sebaiknya mempersiapkan pengelolaan keuangan keluarga?', [
    ['Menyembunyikan seluruh keputusan keuangan dari pasangan.', 5], ['Menghindari anggaran karena semua akan berjalan dengan sendirinya.', 5], ['Membicarakan kebutuhan, prioritas, kemampuan, dan rencana secara terbuka.', 25], ['Membagi semua pengeluaran sama rata tanpa mempertimbangkan keadaan.', 15],
  ]),
  createKuisQuestion('amanah-wali', 'Wali dan keluarga', 'Apa sikap yang baik terkait keterlibatan wali dan keluarga dalam proses pernikahan?', [
    ['Menjaga komunikasi dan mengikuti ketentuan agama serta hukum yang berlaku.', 25], ['Menyembunyikan proses dari semua pihak yang bertanggung jawab.', 5], ['Melibatkan keluarga hanya setelah semua keputusan dibuat sepihak.', 15], ['Menganggap nasihat wali tidak perlu didengarkan sama sekali.', 5],
  ]),
  createKuisQuestion('proses-taaruf', "Proses ta'aruf", "Apa tujuan utama proses ta'aruf yang dijalankan dengan baik?", [
    ['Membangun kedekatan tanpa batas dan tanpa tujuan yang jelas.', 5], ["Mengenal kecocokan dan nilai penting dengan adab serta pendampingan yang sesuai.", 25], ['Menyetujui semua hal agar proses segera berlanjut.', 5], ['Mencari informasi pribadi sebanyak mungkin tanpa persetujuan.', 15],
  ]),
  createKuisQuestion('kejujuran-taaruf', 'Kejujuran dan keterbukaan', 'Informasi penting apa yang patut disampaikan secara jujur selama proses perkenalan?', [
    ['Hanya hal yang membuat diri terlihat sempurna.', 5], ['Semua rahasia orang lain yang pernah dipercayakan kepada kita.', 5], ['Hal relevan tentang diri dan rencana hidup dengan tetap menjaga privasi pihak lain.', 25], ['Tidak perlu menyampaikan hal penting sampai setelah menikah.', 15],
  ]),
  createKuisQuestion('istikharah-musyawarah', 'Doa dan pertimbangan', 'Bagaimana menempatkan doa dan ikhtiar dalam mengambil keputusan besar?', [
    ['Berdoa, mencari informasi, bermusyawarah, lalu bertanggung jawab atas keputusan.', 25], ['Mengambil keputusan tergesa-gesa tanpa mempertimbangkan keadaan.', 5], ['Menunggu tanda tertentu tanpa melakukan ikhtiar apa pun.', 15], ['Meminta orang lain memutuskan seluruh urusan pribadi.', 5],
  ]),
  createKuisQuestion('perbedaan-pasangan', 'Mengelola perbedaan', 'Apa respons sehat ketika pasangan memiliki kebiasaan atau sudut pandang berbeda?', [
    ['Memaksakan perubahan tanpa memahami alasan di balik perbedaan.', 5], ['Membicarakan perbedaan dengan hormat dan mencari kesepakatan yang adil.', 25], ['Menganggap setiap perbedaan sebagai tanda hubungan pasti gagal.', 5], ['Membiarkan semua perbedaan tanpa pernah membahas dampaknya.', 15],
  ]),
  createKuisQuestion('emosi-dan-sabar', 'Kematangan emosi', 'Apa yang dapat dilakukan ketika emosi sedang tinggi dalam sebuah konflik?', [
    ['Mengancam mengakhiri hubungan agar keinginan dituruti.', 5], ['Mengunggah konflik ke media sosial untuk mencari dukungan.', 5], ['Mengambil jeda yang disepakati, menenangkan diri, lalu melanjutkan dialog.', 25], ['Mendiamkan pasangan tanpa batas waktu.', 15],
  ]),
  createKuisQuestion('batas-keluarga-besar', 'Keluarga besar', 'Bagaimana menjaga hubungan baik dengan keluarga besar setelah menikah?', [
    ['Menyepakati batas dan tanggung jawab bersama sambil tetap menghormati keluarga.', 25], ['Memutus hubungan dengan semua keluarga tanpa alasan keselamatan.', 5], ['Membiarkan keluarga besar menentukan seluruh keputusan pasangan.', 15], ['Menceritakan semua masalah pasangan kepada siapa saja.', 5],
  ]),
  createKuisQuestion('kesehatan-keluarga', 'Kesehatan dan kesejahteraan', 'Apa sikap yang bijak terkait kesehatan dalam persiapan pernikahan?', [
    ['Mengabaikan kondisi kesehatan karena membahasnya terasa tidak nyaman.', 5], ['Membicarakan hal relevan secara jujur dan mencari saran tenaga kesehatan bila perlu.', 25], ['Menyebarkan informasi kesehatan pribadi pasangan kepada orang lain.', 5], ['Menganggap semua kondisi kesehatan pasti sembuh setelah menikah.', 15],
  ]),
  createKuisQuestion('pengasuhan-anak', 'Pengasuhan dan anak', 'Bagaimana sebaiknya membahas rencana memiliki dan mengasuh anak?', [
    ['Membicarakan harapan, tanggung jawab, dan kemungkinan yang berbeda dengan saling menghormati.', 25], ['Menganggap semua urusan anak hanya tanggung jawab satu pihak.', 5], ['Menghindari pembicaraan karena rencana tidak pernah penting.', 15], ['Memaksakan jumlah dan waktu tanpa mendengar kesiapan pasangan.', 5],
  ]),
  createKuisQuestion('privasi-pasangan', 'Amanah dan privasi', 'Bagaimana menjaga privasi dan kepercayaan dalam hubungan?', [
    ['Membagikan pesan pribadi pasangan agar orang lain menilai siapa yang benar.', 5], ['Membuat kesepakatan tentang privasi dan tidak menyebarkan informasi tanpa izin.', 25], ['Memeriksa semua akun pasangan tanpa persetujuan.', 5], ['Menganggap privasi tidak berlaku di dalam pernikahan.', 15],
  ]),
  createKuisQuestion('tanggung-jawab-domestik', 'Kerja sama rumah tangga', 'Bagaimana pasangan sebaiknya mengelola pekerjaan dan tanggung jawab rumah tangga?', [
    ['Membicarakan pembagian tugas secara adil sesuai kondisi, kesepakatan, dan kemampuan.', 25], ['Menganggap pekerjaan rumah tidak perlu dihargai atau dibicarakan.', 5], ['Menyerahkan semua pekerjaan kepada satu pihak tanpa kesepakatan.', 5], ['Menentukan pembagian tugas berdasarkan asumsi saja.', 15],
  ]),
  createKuisQuestion('nadzhar-adab', 'Nadzhar dan adab', 'Apa prinsip yang perlu dijaga saat menjalani proses nadzhar?', [
    ['Mengutamakan adab, menjaga batas, dan mengikuti pendampingan yang disepakati.', 25], ['Mengabaikan batas karena sudah berniat menikah.', 5], ['Melakukan proses secara sembunyi-sembunyi dari pendamping.', 5], ['Menilai seseorang hanya dari penampilan tanpa percakapan bermakna.', 15],
  ]),
  createKuisQuestion('keamanan-dan-pertolongan', 'Keamanan dan pertolongan', 'Jika mengalami ancaman atau kekerasan dalam hubungan, apa langkah yang tepat?', [
    ['Merahasiakannya selamanya karena semua masalah harus diselesaikan berdua.', 5], ['Menyalahkan diri dan tidak mencari bantuan.', 5], ['Mengutamakan keselamatan dan mencari bantuan orang tepercaya atau layanan profesional.', 25], ['Membalas dengan tindakan yang sama tanpa mencari pertolongan.', 15],
  ]),
];
