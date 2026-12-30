# Aplikasi, Log, dan Bantuan

> Ubah tema, bahasa, dan satuan MavCraft GCS, atur plugin dan pembaruan, temukan dan putar ulang log penerbangan, serta kirim diagnostik ke dukungan.

Panel ini ada di **panel kiri**. Panel ini tentang MavCraft itu sendiri, bukan tentang satu kendaraan.

## Tampilan

![Bagian Tampilan: tema Gelap atau Terang, ukuran antarmuka dari 80 sampai 150, bahasa, dan Layar mulai aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/app-appearance.webp)

- **Tema:** gelap, atau terang untuk cahaya siang yang terang.
- **Ukuran antarmuka:** membuat semuanya lebih besar atau lebih kecil. **Ctrl +**, **Ctrl −**, dan **Ctrl 0** melakukan hal yang sama.
- **Bahasa:** MavCraft mendukung 36 bahasa. Perubahan langsung berlaku.
- **Layar mulai:** ditampilkan di Terbang saat tidak ada drone yang tersambung, berisi drone Anda dan apa yang terakhir Anda kerjakan.

## Satuan

![Bagian Satuan: sistem Metrik, Imperial, dan Penerbangan, serta pilihan untuk jarak, ketinggian, kecepatan, laju naik, dan suhu](https://docs.uavmatrix.com/id/img/mavcraft/settings/app-units.webp)

Pilih **Sistem**, atau atur setiap satuan sendiri. **Penerbangan** memakai kaki untuk ketinggian, knot dan kaki per menit, dan meter untuk jarak.

Satuan hanya mengubah apa yang Anda lihat. Parameter di kendaraan tetap memakai satuannya sendiri.

## Plugin

![Bagian Plugin: Semua plugin nonaktif, diatur ke Mati, dan tombol Buka Plugin](https://docs.uavmatrix.com/id/img/mavcraft/settings/app-plugins.webp)

**Semua plugin nonaktif** menghentikan semua plugin sekaligus. Gunakan untuk mengetahui apakah sebuah plugin menyebabkan masalah. **Buka Plugin** menampilkan daftar plugin yang bisa Anda pasang. Lihat [Plugin](https://docs.uavmatrix.com/id/mavcraft/plugins/).

### Batas untuk plugin yang menerbangkan

![Bagian Batas untuk plugin yang menerbangkan: ketinggian tertinggi 120 m, jarak terjauh dari home 500 m, kecepatan tercepat 15 m/s, baterai terendah 25 %, kemiringan terbesar 60° dan tugas terlama 30 menit](https://docs.uavmatrix.com/id/img/mavcraft/settings/app-limits.webp)

Tidak ada plugin yang menerbangkan drone boleh melewati batas ini, termasuk agen AI. Anda juga memilih, per drone dan per plugin, apakah plugin itu boleh terbang sama sekali. Lihat [Kontrol agen](https://docs.uavmatrix.com/id/mavcraft/plugins/agent-control/).

## Pembaruan

- **Periksa pembaruan** mencari versi baru saat aplikasi dimulai dan setiap beberapa jam. Tidak ada yang diunduh atau dipasang sampai Anda memilihnya.
- **Kanal:** **Stabil** untuk semua orang. **Beta** mendapat fitur baru lebih cepat.
- **Periksa sekarang** mencari langsung.

Pembaruan tidak pernah dipasang saat kendaraan sedang armed.

## Buka file

MavCraft membuka log telemetri (`.tlog`), log penerbangan (`.bin`, `.ulg`), dan misi (`.plan`, `.waypoints`) saat Anda mengklik dua kali. Untuk menjadikannya aplikasi bawaan:

**Windows**

Klik kanan log lalu pilih **Buka dengan › Pilih aplikasi lain**. Pilih MavCraft GCS dan centang **Selalu**.

**macOS**

Pilih log di Finder lalu tekan **⌘I**. Di bawah **Buka dengan**, pilih MavCraft GCS, lalu klik **Ubah Semua**.

**Linux**

Klik kanan log lalu pilih **Buka dengan**. Pilih MavCraft GCS dan jadikan sebagai bawaan. Ini memerlukan paket `.deb` atau `.rpm`.

## Log

Panel **Log** merekam setiap penerbangan dan memutarnya kembali.

### Rekaman

![Bagian Rekaman: log telemetri Selalu, folder, simpan log setiap penerbangan aktif, hapus log lama Tidak pernah, dan simpan log CSV mati](https://docs.uavmatrix.com/id/img/mavcraft/settings/logs-recording.webp)

- **Log telemetri:** **Selalu** merekam semuanya sejak Anda tersambung. **Hanya saat di-arm** hanya menyimpan sesi saat kendaraan dalam keadaan armed.
- **Folder:** tempat log disimpan. Ikon folder membukanya.
- **Simpan log setiap penerbangan:** membuat satu file untuk setiap penerbangan.
- **Hapus log lama:** menghapus log telemetri yang lebih tua dari ini. Log yang diunduh dari kendaraan tetap disimpan.
- **Simpan log CSV:** juga menulis file yang bisa Anda buka di spreadsheet.
- **Tambah penanda:** menandai saat ini dalam log. Tekan **B** saat terbang.

### Log operator

![Bagian Log operator, masih kosong: perintah, perubahan mode, penulisan parameter, dan penanda muncul di sini](https://docs.uavmatrix.com/id/img/mavcraft/settings/logs-operator.webp)

Daftar apa yang Anda lakukan: perintah, perubahan mode, parameter yang diubah, dan penanda, beserta waktu dan jawaban kendaraan.

### File log

![Bagian Log dengan tombol Buka log untuk diputar ulang](https://docs.uavmatrix.com/id/img/mavcraft/settings/logs-files.webp)

Log Anda, yang terbaru di atas. **Putar ulang** memutar penerbangan lagi di peta dan HUD. **Ekspor** menyimpannya sebagai CSV, KML untuk Google Earth, atau GPX.

## Bantuan

Panel **Bantuan** berisi nomor versi, tautan, dan pintasan keyboard, serta membantu Anda saat ada yang salah.

### Diagnostik

![Bagian Diagnostik: Unduh diagnostik, Salin diagnostik, Buka halaman isu, pencatatan rinci mati, dan log aplikasi dengan tombol Tampilkan](https://docs.uavmatrix.com/id/img/mavcraft/settings/help-diagnostics.webp)

Jika ada yang tidak berfungsi:

1. Nyalakan **Pencatatan rinci**.
2. Buat masalahnya terjadi lagi.
3. Klik **Unduh diagnostik** dan kirim file itu ke dukungan, atau lampirkan ke isu di GitHub.

Kunci, token, dan kata sandi dihapus dari file. Tidak ada yang dikirim dengan sendirinya. Centang **Sertakan log penerbangan terbaru** hanya jika Anda ingin membagikan lokasi tempat Anda terbang.

Source: https://docs.uavmatrix.com/id/mavcraft/settings/app/
