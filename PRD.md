# 📑 PRD (Product Requirements Document)
## Sistem Informasi Ta'aruf Jodoh Online Komunitas Jodoh Fisabilillah

### Visi Produk
Platform ta'aruf modern berbasis web dengan alur terstruktur, aman, transparan, dan syar'i untuk Komunitas Jodoh Fisabilillah menggunakan metode *prototype*.

### 8 Modul Utama:
1. **Autentikasi & Landing Page:** Landing Page, pendaftaran peran (Ikhwan/Akhwat), login, lupa password, logout.
2. **Onboarding & Buku Pra-Nikah:** System Gated wajib menyelesaikan 12 Bab Buku Pra-Nikah + CMS Admin.
3. **Amaliyah Harian:** Tracker 18 ibadah harian (30 hari), progress bar, dan edit target amaliyah admin.
4. **Manajemen CV 3 Tingkat:** Tiered CV (Preview, Kriteria, Lengkap + Wali tanpa KTP), progress kelengkapan CV, & manajemen foto perfil (blur/siluet).
5. **Pencocokan & Discovery:** Filter, *Card Swipe* (Geser kanan/kiri/undo), batasan gender ketat, & halaman "Yang Tertarik Padamu".
6. **Proses Ta'aruf, Nadzhar & Khitbah:** Pengajuan Nadzhar, data pendamping privat, *State Machine* status ta'aruf (`MATCHED` ➔ `REQUEST_NADZHAR` ➔ `ON_TAARUF` ➔ `KHITBAH`/`STOPPED`), & pembentukan grup khusus.
7. **Keamanan, Notifikasi & Legal:** Fitur Laporkan/Blokir, halaman legal, notifikasi *in-app*, & kontak admin.
8. **Panel Admin & Endpoint Testing:** User management, moderasi laporan, audit trail, export CSV, & route khusus testing (`/api/test/...`) untuk auto-fill amaliyah & simulasi ta'aruf.
