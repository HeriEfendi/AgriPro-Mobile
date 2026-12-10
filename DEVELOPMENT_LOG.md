# Catatan Rencana & Perubahan — AgriPro Mobile

Dokumen ini adalah sumber ringkas untuk memantau arah pengembangan, keputusan, dan perubahan AgriPro Mobile. Perbarui setiap kali diskusi menghasilkan rencana/keputusan baru atau pekerjaan mengubah aplikasi. Pisahkan usulan dari pekerjaan yang benar-benar selesai.

## Konteks proyek

- **Tujuan:** super-app offline-first untuk pertanian, pertambakan, dan peternakan di area dengan konektivitas terbatas.
- **Platform dan teknologi yang didokumentasikan:** Vue 3, Ionic Vue, Vite, Tailwind CSS, Pinia, Dexie/IndexedDB, Chart.js, Capacitor, dan PWA/Workbox.
- **Modul utama:** Core & profil; Agri; Aqua; Livestock; pustaka taktis offline.
- **Prinsip implementasi:** separation of concerns, komponen reusable, reuse-first, logika bisnis di service/use case, dan styling mengikuti framework yang sudah tersedia. Rujuk [AGENTS.md](./AGENTS.md) untuk standar lengkap.
- **Sumber konteks awal:** [README.md](./README.md) menjelaskan visi, fitur, stack, dan struktur yang direncanakan. Informasi README adalah deskripsi proyek, bukan bukti bahwa setiap fitur telah diverifikasi implementasinya.

## Status saat ini

| Area | Status | Catatan |
| --- | --- | --- |
| Konteks dokumentasi | Tercatat | Membaca `AGENTS.md` dan `README.md`; keduanya adalah file Markdown yang ditemukan di repositori saat catatan ini dibuat. |
| Implementasi fitur | Belum diaudit | Catatan ini tidak menganggap fitur README sudah selesai atau memeriksa kode sumber. |
| Rencana pengembangan | Belum ditetapkan | Tambahkan setelah rencana disepakati dalam diskusi; hindari mengubah ide sementara menjadi komitmen. |

## Rencana pengembangan

Status yang disarankan: `Usulan`, `Disepakati`, `Berjalan`, `Terblokir`, `Selesai`, atau `Dibatalkan`.

| ID | Rencana | Alasan / hasil yang diharapkan | Status | Prioritas | Target / dependensi |
| --- | --- | --- | --- | --- | --- |
| — | Belum ada rencana yang dikonfirmasi | Tambahkan baris ketika diskusi menetapkan rencana. | — | — | — |

## Riwayat diskusi dan keputusan

Catat keputusan yang memengaruhi ruang lingkup, perilaku, arsitektur, atau prioritas. Sertakan tanggal dan status keputusan.

| Tanggal | Topik | Keputusan / kesimpulan | Status |
| --- | --- | --- | --- |
| 2026-12-10 | Pencatatan pengembangan | Membuat dokumen ini sebagai log bersama untuk rencana, keputusan, dan perubahan; belum ada fitur baru yang disepakati. | Disepakati |

## Riwayat perubahan

Isi setelah perubahan kode atau konfigurasi benar-benar dilakukan. Fokus pada dampak yang terlihat; tautkan file terkait bila membantu.

| Tanggal | Ringkasan | Area / file | Verifikasi |
| --- | --- | --- | --- |
| 2026-12-10 | Mengabaikan keluaran rilis Android lokal agar APK dan metadata build tidak ikut dipublikasikan ke Git. | [.gitignore](./.gitignore) (`android/app/release/`) | Memastikan pola cocok dengan artefak `app-release.apk` dan `output-metadata.json`. |

## Isu, risiko, dan pertanyaan terbuka

- Belum ada isu atau risiko implementasi yang diaudit dalam sesi pencatatan ini.
- Validasi fitur yang dijelaskan README terhadap implementasi aktual masih perlu dilakukan saat relevan dengan pekerjaan berikutnya.

## Cara memperbarui catatan

1. Setiap diskusi yang menghasilkan ide pengembangan menambahkan atau memperbarui baris di **Rencana pengembangan**. Tandai jelas apakah masih usulan atau sudah disepakati.
2. Saat keputusan dibuat, ringkas di **Riwayat diskusi dan keputusan**; jangan menghapus keputusan lama tanpa mencatat perubahan arahnya.
3. Setelah pekerjaan benar-benar mengubah aplikasi, catat dampaknya di **Riwayat perubahan** dan hasil verifikasi yang memang dijalankan. Jangan klaim verifikasi yang belum dilakukan.
4. Perbarui status rencana terkait. Jika pekerjaan tertunda, catat penyebabnya di **Isu, risiko, dan pertanyaan terbuka**.
5. Gunakan tanggal `YYYY-MM-DD`, ID sederhana (`R-001`, `D-001`, `C-001`) bila daftar mulai bertambah, dan tautan relatif ke file di repositori.
