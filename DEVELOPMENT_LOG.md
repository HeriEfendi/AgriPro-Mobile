# Catatan Rencana & Perubahan — AgriPro Mobile

Dokumen ini adalah sumber ringkas untuk memantau arah pengembangan, keputusan, dan perubahan AgriPro Mobile. Perbarui setiap kali diskusi menghasilkan rencana/keputusan baru atau pekerjaan mengubah aplikasi. Pisahkan usulan dari pekerjaan yang benar-benar selesai.

## Konteks proyek

- **Tujuan:** super-app offline-first untuk pertanian, pertambakan, dan peternakan di area dengan konektivitas terbatas.
- **Platform dan teknologi yang didokumentasikan:** Vue 3, Ionic Vue, Vite, Tailwind CSS, Pinia, Dexie/IndexedDB, Apache ECharts melalui `vue-echarts`, Capacitor, dan PWA/Workbox.
- **Modul utama:** Core & profil; Agri; Aqua; Livestock; pustaka taktis offline.
- **Prinsip implementasi:** separation of concerns, komponen reusable, reuse-first, logika bisnis di service/use case, dan styling mengikuti framework yang sudah tersedia. Rujuk [AGENTS.md](./AGENTS.md) untuk standar lengkap.
- **Sumber konteks awal:** [README.md](./README.md) menjelaskan visi, fitur, stack, dan struktur yang direncanakan. Informasi README adalah deskripsi proyek, bukan bukti bahwa setiap fitur telah diverifikasi implementasinya.

## Status saat ini

| Area | Status | Catatan |
| --- | --- | --- |
| Konteks dokumentasi | Tercatat | Membaca `AGENTS.md` dan `README.md`; keduanya adalah file Markdown yang ditemukan di repositori saat catatan ini dibuat. |
| Inventaris fitur | Audit kode awal | Status di bawah berdasarkan pemeriksaan sumber; bukan hasil uji runtime. |
| Rencana pengembangan | Belum ditetapkan | Tambahkan setelah rencana disepakati dalam diskusi; hindari mengubah ide sementara menjadi komitmen. |

## Checklist fitur aplikasi

Daftar ini merangkum fitur README dan fitur nyata yang ditemukan di kode. Gunakan status `✅ Selesai di kode`, `🟡 Sebagian / belum lengkap`, `⬜ Belum ditemukan`, dan `❔ Belum diverifikasi`. Checklist bukan jaminan bebas bug: fitur perlu uji penggunaan untuk dinyatakan berjalan dengan baik.

| Cek | Modul | Fitur | Status | Catatan / bukti |
| --- | --- | --- | --- | --- |
| [x] | Core | Navigasi Dashboard, Agri, Aqua, Livestock, dan Library | ✅ Selesai di kode | Route tersedia di `src/router/index.js`, tab di `src/components/AppTabBar.vue`. |
| [x] | Core | Profil peran Tani, Tambak, Ternak tersimpan lokal | ✅ Selesai di kode | Pinia + Dexie di `src/stores/useProfileStore.js`; seeding profil awal di `src/services/seedService.js`. |
| [x] | Core | Edit nama pengguna/lahan dan avatar | ✅ Selesai di kode | Form dan pilihan avatar di `src/components/ProfileEditModal.vue`. |
| [x] | Core | Konverter Ubin, Bahu, Gembor, Sendok, ppm | ✅ Selesai di kode | Modal dan kalkulasi tersedia di `src/components/UnitConverterModal.vue`, `src/utils/calculators/unitConverter.js`. |
| [x] | Core | Haptic feedback | ✅ Selesai di kode | Helper Capacitor dengan fallback di `src/utils/haptics.js`. Perlu uji di perangkat. |
| [x] | Core | Dashboard ringkasan data, agenda lokal per tanggal, dan pencarian cepat ke Library | ✅ Selesai di kode | Agenda sekarang dapat ditambah, ditandai selesai, dihapus, serta disimpan di Dexie. |
| [x] | Agri | Kalkulator dosis racik tangki AgriMix | ✅ Selesai di kode | Fungsi kalkulasi dan UI ditemukan di `src/utils/calculators/agriMixCalc.js`, `src/views/AgriModuleView.vue`. |
| [x] | Agri | Preset dosis dan isian bahan racikan | ✅ Selesai di kode | Preset tersedia di tampilan AgriMix. |
| [x] | Agri | Cek kompatibilitas dua bahan aktif | ✅ Selesai di kode | Input manual/pilihan bahan aktif, status matriks, dan peringatan kombinasi yang belum terdaftar tersedia. Matriks memiliki pasangan terbatas; hasil bukan pengganti label produk/jar test. |
| [x] | Agri | Kalkulator populasi dan kebutuhan benih + margin cadangan | ✅ Selesai di kode | `calculatePlantPopulation` menghitung populasi dan cadangan 10%; UI tersedia di Agri. |
| [x] | Agri | Jadwal tanam dan WTH tersimpan lokal | ✅ Selesai di kode | Tambah, daftar, hapus jadwal melalui Dexie pada `src/views/AgriModuleView.vue`. |
| [x] | Agri | Notifikasi lokal saat masa WTH berakhir | ✅ Selesai di kode | Izin harus diberikan, tanggal lampau ditolak, status pengingat ditampilkan, dan notifikasi dibatalkan saat jadwal dihapus. Uji perangkat masih diperlukan. |
| [x] | Aqua | Catat, tampilkan, hapus kualitas air (pH, suhu, salinitas, DO) | ✅ Selesai di kode | CRUD Dexie dan form di `src/views/AquaModuleView.vue`. Saat database kosong, kode mengisi contoh pengukuran awal; tandai agar tidak disangka data nyata. |
| [x] | Aqua | Grafik kualitas air offline | ✅ Selesai di kode | Apache ECharts melalui `vue-echarts`, memakai log lokal, tooltip/gradient responsif, sumbu terpisah untuk pH/suhu/DO, dan state kosong tanpa data contoh. Perlu uji runtime offline. |
| [x] | Aqua | Kalkulator FCR dan biomassa | ✅ Selesai di kode | Fungsi FCR tersedia di `src/utils/calculators/aquaFcrCalc.js` dan dipakai di tampilan Aqua. |
| [x] | Aqua | Estimasi pakan harian dan porsi 3x/4x | ✅ Selesai di kode | Total kebutuhan harian dan estimasi porsi per sesi 3 atau 4 kali ditampilkan. |
| [x] | Aqua | Kalkulasi ADG dari berat dan rentang hari | ✅ Selesai di kode | Formula dan UI hasil tersedia. |
| [x] | Aqua | Riwayat sampling tersimpan dan grafik pertumbuhan dari riwayat aktual | ✅ Selesai di kode | Sampling tanggal, kolam, dan ABW dapat disimpan/dihapus di Dexie; grafik ECharts memakai catatan nyata dengan area gradient, tanpa data contoh. |
| [x] | Livestock | Formulasi pakan Pearson Square | ✅ Selesai di kode | Kalkulator dua bahan, target protein, dan batch di `src/utils/calculators/feedBlenderCalc.js`; UI/preset tersedia. |
| [x] | Livestock | Catatan IB, estimasi kelahiran Sapi/Kambing | ✅ Selesai di kode | Form, hitung tanggal, simpan/daftar/hapus lokal ditemukan di `src/views/LivestockModuleView.vue`. |
| [x] | Livestock | Pengingat tanggal perkiraan kelahiran | ✅ Selesai di kode | Izin/status pengingat ditangani service lokal; uji perangkat masih diperlukan. |
| [x] | Livestock | Jadwal vaksin yang dapat dikelola | ✅ Selesai di kode | Jadwal vaksin dapat ditambah, ditampilkan, dihapus, dan diberi pengingat lokal. |
| [x] | Library | Pustaka pengetahuan penyakit dan solusi offline | ✅ Selesai di kode | Seed pengetahuan dan herbal dimuat ke IndexedDB; daftar/detail lokal tersedia. |
| [x] | Library | Cari kata kunci, filter kategori/tag, favorit, resep | ✅ Selesai di kode | UI serta filter/favorit/resep tersedia di `src/views/LibraryView.vue`; cakupan istilah pencarian perlu uji kasus. |
| [x] | Library | Bagikan panduan/resep | ✅ Selesai di kode | Capacitor Share, Web Share, Clipboard API, dan fallback clipboard browser lama tersedia; uji perangkat masih diperlukan. |
| [x] | PWA / Offline | Database lokal Dexie untuk profil, log air, jadwal, breeding, pustaka | ✅ Selesai di kode | Skema dan operasi tersedia di `src/services/db.js`; ketahanan/offline belum diuji end-to-end. |
| [x] | PWA / Offline | PWA dan service worker | ✅ Build berhasil | Manifest, ikon, service worker, dan precache dihasilkan oleh production build. Mode airplane/installability belum diuji di browser. |
| [x] | Android | Shell Android Capacitor | ✅ Build debug berhasil | `npx cap sync android` dan `./gradlew assembleDebug` berhasil. Instalasi/perilaku pada perangkat fisik belum diuji. |
| [x] | Data / akun | Ekspor dan impor backup lokal untuk memindahkan data antar perangkat | ✅ Selesai di kode | JSON backup mencakup seluruh tabel lokal, impor mengganti data setelah konfirmasi, dan tidak menggunakan cloud. Perlu uji transfer aktual di dua perangkat. |
| [x] | Operasional Agri | Siklus tanam, catatan tanam/pupuk/obat/irigasi/panen/biaya, dan pengingat | ✅ Selesai di kode | Dicatat terpisah per siklus pertanian di tab Operasional; pengingat tanggal bersifat opsional. |
| [x] | Operasional Aqua | Siklus tebar, catatan tebar/pakan/obat/perawatan air/panen/biaya, dan pengingat | ✅ Selesai di kode | Data siklus tambak terpisah dari Agri dan Livestock; kuantitas memiliki satuan. |
| [x] | Operasional Livestock | Siklus pemeliharaan, catatan pakan/obat/produksi/panen/biaya, dan pengingat | ✅ Selesai di kode | Data operasional per kelompok/kandang terpisah; pengingat memakai notifikasi lokal. |

**Ringkasan audit:** fitur operasional harian kini dicatat di tiap sektor lewat panel yang sama dengan kategori berbeda dan penyimpanan terpisah. Siklus dapat ditutup tanpa menghapus riwayat; setiap catatan mendukung kuantitas, biaya, dan pengingat opsional. Build web dan Android berhasil. Uji lapangan, notifikasi di perangkat, mode airplane, dan perpindahan backup masih memerlukan runtime/perangkat target.

## Rencana pengembangan

Status yang disarankan: `Usulan`, `Disepakati`, `Berjalan`, `Terblokir`, `Selesai`, atau `Dibatalkan`.

| ID | Rencana | Alasan / hasil yang diharapkan | Status | Prioritas | Target / dependensi |
| --- | --- | --- | --- | --- | --- |
| R-001 | Operasional harian terfokus per sektor | Menyimpan siklus dan kegiatan harian tanpa mencampur konteks Agri, Aqua, dan Livestock. | Selesai (MVP) | Tinggi | Fondasi siklus, catatan, biaya, hasil, dan pengingat lokal tersedia. |

## Riwayat diskusi dan keputusan

Catat keputusan yang memengaruhi ruang lingkup, perilaku, arsitektur, atau prioritas. Sertakan tanggal dan status keputusan.

| Tanggal | Topik | Keputusan / kesimpulan | Status |
| --- | --- | --- | --- |
| 2026-12-10 | Pencatatan pengembangan | Membuat dokumen ini sebagai log bersama untuk rencana, keputusan, dan perubahan; belum ada fitur baru yang disepakati. | Disepakati |
| 2026-12-10 | Checklist fitur | Menambahkan inventaris fitur berdasarkan README dan implementasi sumber; status membedakan bukti kode dari runtime yang belum diuji. | Disepakati |
| 2026-12-10 | Backup data | Arah fitur adalah ekspor/impor backup lokal untuk perpindahan antar perangkat; sinkronisasi cloud tidak diperlukan karena aplikasi offline-first. | Disepakati |
| 2026-12-10 | Farm Operations | Pencatatan operasional dibuat per sektor dengan kategori dan siklus khusus; bukan satu daftar transaksi lintas sektor. | Disepakati |

## Riwayat perubahan

Isi setelah perubahan kode atau konfigurasi benar-benar dilakukan. Fokus pada dampak yang terlihat; tautkan file terkait bila membantu.

| Tanggal | Ringkasan | Area / file | Verifikasi |
| --- | --- | --- | --- |
| 2026-12-10 | Mengabaikan keluaran rilis Android lokal agar APK dan metadata build tidak ikut dipublikasikan ke Git. | [.gitignore](./.gitignore) (`android/app/release/`) | Memastikan pola cocok dengan artefak `app-release.apk` dan `output-metadata.json`. |
| 2026-12-10 | Menambahkan backup/restore JSON lokal, agenda dashboard persisten, CRUD sampling ABW, jadwal vaksin, validasi status pengingat, porsi pakan 3x/4x, dan menghapus data contoh grafik air/pertumbuhan. | `src/services/backupService.js`, `src/services/db.js`, Aqua/Livestock/Dashboard views, chart dan notification services | `npm run build`, `npx cap sync android`, dan `./gradlew assembleDebug` berhasil. Uji runtime belum dilakukan. |
| 2026-12-10 | Menambahkan siklus operasional dan catatan aktivitas per sektor dengan kategori sektoral, kuantitas/satuan, biaya, rekap hasil panen, penutupan siklus, dan pengingat lokal. | `src/constants/operations.js`, `src/services/operationsService.js`, `src/composables/useSectorOperations.js`, `src/components/operations/SectorOperationsPanel.vue`, tiga modul sektor, skema Dexie v4 dan backup | `npm run build`, `npx cap sync android`, `./gradlew assembleDebug`, `git diff --check` berhasil. Uji penggunaan perangkat belum dilakukan. |
| 2026-12-10 | Mengganti seluruh grafik Chart.js/vue-chartjs dengan ECharts/vue-echarts modular dan adapter komponen reusable; menerapkan tooltip gelap, garis smooth, gradient, autoresize, data kosong, sumbu multi-metrik kualitas air, dan pemuatan ECharts async. | `src/plugins/echarts.js`, `src/utils/chartThemes.js`, `src/components/charts/EChartView.vue`, `WaterChart.vue`, `GrowthChart.vue`, `package.json`, `README.md` | `npm run build`, `npx cap sync android`, `./gradlew assembleDebug` berhasil; tidak ada referensi Chart.js/vue-chartjs tersisa. Chunk grafik 526 KB dimuat saat grafik diperlukan, bundle utama 1.43 MB. Mode runtime/offline masih perlu diuji pada perangkat. |

## Isu, risiko, dan pertanyaan terbuka

- Belum ada isu atau risiko implementasi yang diaudit dalam sesi pencatatan ini.
- Perlu uji perangkat untuk notifikasi lokal, operasi mode airplane, import/export backup antar perangkat, dan share native.
- Uji instalasi/perilaku fisik Android dan mode airplane masih belum dilakukan.

## Cara memperbarui catatan

1. Setiap diskusi yang menghasilkan ide pengembangan menambahkan atau memperbarui baris di **Rencana pengembangan**. Tandai jelas apakah masih usulan atau sudah disepakati.
2. Saat fitur baru disepakati, tambahkan baris di **Checklist fitur** dengan status awal yang sesuai; tandai selesai hanya setelah implementasi tersedia dan status verifikasinya jelas.
3. Saat keputusan dibuat, ringkas di **Riwayat diskusi dan keputusan**; jangan menghapus keputusan lama tanpa mencatat perubahan arahnya.
4. Setelah pekerjaan benar-benar mengubah aplikasi, catat dampaknya di **Riwayat perubahan** dan hasil verifikasi yang memang dijalankan. Jangan klaim verifikasi yang belum dilakukan.
5. Perbarui status rencana terkait. Jika pekerjaan tertunda, catat penyebabnya di **Isu, risiko, dan pertanyaan terbuka**.
6. Gunakan tanggal `YYYY-MM-DD`, ID sederhana (`R-001`, `D-001`, `C-001`) bila daftar mulai bertambah, dan tautan relatif ke file di repositori.
