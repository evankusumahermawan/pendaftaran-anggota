[README.md](https://github.com/user-attachments/files/36135979/README.md)
# Website Sistem Pendaftaran Anggota Organisasi Mahasiswa

## Nama proyek
Pendaftaran Anggota Baru – Himpunan Mahasiswa Informatika

## Tujuan
Menggantikan pendaftaran manual dengan formulir online agar panitia tidak lagi merekap data calon anggota dari kertas atau chat.

## Fitur
- Halaman utama: profil organisasi, informasi kegiatan, tujuan organisasi
- Formulir: nama lengkap, NIM, email, program studi, alasan bergabung
- Validasi: semua kolom wajib, NIM 8–12 digit angka, format email, alasan minimal 20 karakter, pesan error per kolom
- Interaktivitas JavaScript: menu mobile, penghitung karakter, kartu anggota real-time yang ikut berubah saat formulir diisi (dengan stempel "TERDAFTAR" setelah berhasil), validasi saat blur/submit, notifikasi berhasil/gagal, data tersimpan di localStorage
- Responsif: komputer, tablet, smartphone

## Teknologi
HTML5, CSS3 (flexbox, grid, media query, CSS variables), JavaScript (vanilla, tanpa framework)

## Struktur berkas
```
index.html   struktur halaman
style.css    tampilan dan responsif
script.js    validasi dan interaksi
README.md    dokumentasi
```

## Wireframe
```
+------------------------------------------+
| LOGO              Profil Kegiatan Tujuan [Daftar] |
+------------------------------------------+
|  Belajar bersama,                        |
|  berkarya bersama.     [Daftar sekarang] |
+------------------------------------------+
|  Profil organisasi (paragraf)            |
+------------------------------------------+
|  Informasi kegiatan: [kartu][kartu][kartu][kartu] |
+------------------------------------------+
|  Tujuan organisasi (daftar)              |
+------------------------------------------+
|  Formulir: Nama / NIM / Email / Prodi /  |
|  Alasan   [Kirim] [Kosongkan]            |
|  [Notifikasi]                            |
+------------------------------------------+
| Footer                                   |
+------------------------------------------+
Mobile: satu kolom, menu menjadi tombol "Menu".
```

## Cara menjalankan
1. Unduh atau clone repositori.
2. Buka `index.html` di browser (klik dua kali), atau jalankan `python -m http.server` lalu buka `http://localhost:8000`.

## Deployment (GitHub Pages)
1. Buat repositori baru di GitHub, lalu unggah keempat berkas.
2. Buka Settings → Pages → Source: Deploy from a branch → branch `main`, folder `/ (root)` → Save.
3. Situs tampil di `https://<username>.github.io/<nama-repo>/`.

## Pengujian
| Skenario | Hasil yang diharapkan |
|---|---|
| Kirim formulir kosong | Semua kolom menampilkan error, fokus ke kolom pertama |
| NIM berisi huruf / kurang dari 8 digit | Error NIM |
| Email tanpa `@` atau domain | Error format email |
| Alasan < 20 karakter | Error dengan jumlah karakter saat ini |
| Semua valid | Notifikasi sukses, formulir dikosongkan |
| Tombol Kosongkan | Isi dan pesan error terhapus |
| Layar 360px / 768px / 1280px | Tata letak menyesuaikan, menu mobile berfungsi |

## Alasan pemilihan desain dan teknologi
- Satu halaman dengan navigasi anchor: calon anggota melihat informasi lalu langsung mendaftar tanpa pindah halaman. Gaya visual chunky (border tebal, bayangan keras, warna ngejreng) dipilih agar terasa muda dan energik sesuai audiens mahasiswa, dengan kartu anggota interaktif sebagai pusat perhatian.
- Font Bricolage Grotesque (judul) dan Figtree (isi) dari Google Fonts, dengan fallback font sistem. Kontras tinggi dan animasi menghormati pengaturan reduced motion.
- Vanilla JS: cukup untuk kebutuhan, mudah dipahami dan dipelihara pengurus baru, dan langsung berjalan di GitHub Pages yang hanya melayani berkas statis.
- Validasi di sisi klien memberi umpan balik cepat dan mengurangi data salah.

## Kebutuhan organisasi yang dipenuhi
Calon anggota mendaftar kapan saja dari ponsel, data yang masuk sudah seragam dan tervalidasi, dan panitia tidak perlu mengetik ulang. Catatan: karena GitHub Pages statis, data disimpan di browser sebagai demo. Untuk produksi, sambungkan `saveLocal()` ke Google Sheets/Apps Script, Formspree, atau backend sendiri.
