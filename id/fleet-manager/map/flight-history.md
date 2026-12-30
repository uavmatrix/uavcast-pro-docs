# Riwayat penerbangan

> Putar ulang penerbangan drone yang terekam di peta Fleet Manager, baca durasi, ketinggian dan kecepatan maksimum, simpan penerbangan bernama, dan atur retensi telemetri.

Fleet Manager merekam telemetri setiap drone setiap detik selama drone terhubung: posisi, ketinggian, kecepatan, heading, baterai, mode terbang, status armed, dan GPS. **Riwayat penerbangan** memutar ulang rekaman itu di peta.

## Buka riwayat drone

Di **Peta armada**, pilih penanda drone lalu pilih **Riwayat** di popup. Panel ***nama* - Riwayat penerbangan** terbuka di bagian bawah peta.

![Panel riwayat penerbangan di bawah peta dengan pemilih sesi, kontrol pemutaran, statistik, dan jalur penerbangan yang diputar ulang](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Riwayat penerbangan untuk drone inspeksi: penerbangan tersimpan Turbine blade inspection dipilih, pemutaran 4x, serta Durasi, Alt maks, Kec. maks dan Rata-rata baterai.*

## Pilih sesi

**Pilih sesi penerbangan** mencantumkan:

1. **Penerbangan tersimpan** lebih dulu (dengan ikon penanda), yaitu penerbangan yang diberi nama oleh tim Anda.
2. Lalu satu entri per **hari** dengan telemetri yang terekam, untuk 30 hari terakhir.

Satu hari mengelompokkan semua telemetri dari tanggal tersebut, sehingga beberapa penerbangan dalam satu hari tampil sebagai satu sesi. Simpan rentang waktu yang Anda perlukan sebagai penerbangan bernama agar mudah ditemukan lagi.

## Putar ulang

- Putar dan jeda, mundur atau maju 5% dari sesi, atau lompat ke awal atau akhir. Seret garis waktu untuk menggeser posisi putar.
- Kecepatan: **0.5x**, **1x** (waktu nyata), **2x**, **4x**, **8x**, **10x** dan **20x**.
- Papan ketik: **Spasi** putar/jeda, **←** / **→** maju atau mundur, **Esc** tutup.

Di peta, penanda hijau **Mulai** dan penanda merah **Akhir** membingkai penerbangan. Bagian yang sudah diputar digambar dengan warna cyan, sisanya putus-putus abu-abu, dan ikon drone yang diberi label ketinggiannya bergerak sepanjang jalur.

Panel statistik menampilkan **Durasi**, **Alt maks**, **Kec. maks** dan **Rata-rata baterai**, dan **Posisi saat ini** menampilkan **Alt**, **Kecepatan**, **Heading** dan **Mode** pada titik pemutaran.

## Simpan, ganti nama, dan hapus penerbangan

Pemilik dan Admin dapat menyimpan, mengganti nama, dan menghapus penerbangan bernama. Pengamat dapat memutarnya kembali.

- **Simpan dan beri nama penerbangan ini** menyimpan rentang waktu saat ini dengan sebuah nama (hingga 100 karakter), misalnya “Survey over Field A”. Dua penerbangan tersimpan tidak boleh tumpang-tindih: **Sesi tersimpan untuk rentang waktu ini sudah ada**.
- **Ganti nama penerbangan** mengubah namanya.
- **Hapus penerbangan tersimpan** hanya menghapus namanya. **Hapus penerbangan tersimpan?** menjelaskan bahwa telemetrinya sendiri tidak dihapus.

## Berapa lama riwayat disimpan

Pemilik dan Admin mengatur retensi per organisasi di **Pengaturan → Riwayat** (**Riwayat telemetri**):

- **Retensi:** 7, 14, 30, 60 atau 90 hari, **6 bulan** atau **1 tahun**. Nilai bawaan dan nilai maksimumnya adalah 1 tahun.
- **Pangkas sekarang** langsung menghapus data yang lebih lama dari 7, 14, 30, 60 atau 90 hari (bawaan 30), setelah konfirmasi **Pangkas riwayat lama**.
- **Hapus riwayat drone** (ikon tong sampah per drone) atau **Pilih semua** → **Hapus yang dipilih (n)** menghapus riwayat untuk drone yang dipilih.
- Kartu menampilkan **Penyimpanan terpakai**, **Total rekaman** dan **Retensi**.

Fleet Manager menghapus data yang melewati masa retensi sekali sehari. Data yang lebih lama dikompresi setelah 7 hari, sehingga riwayat setahun untuk armada besar tetap praktis.

![Tab Riwayat di Pengaturan dengan pemilih retensi, opsi pangkas, dan daftar riwayat per drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Pengaturan → Riwayat untuk organisasi dengan 46 drone: Penyimpanan terpakai, Total rekaman, Retensi 90 hari, dan daftar per drone dengan tombol Hapus.*

> **Tidak ada ekspor log**
>
> Fleet Manager tidak mengekspor riwayat penerbangan sebagai file, dan tidak menyimpan video atau log flight controller (`.tlog`, DataFlash). Simpan file-file itu dari perangkat lunak stasiun darat atau kartu SD flight controller. Untuk rekaman video di drone, lihat [Rekam penerbangan dan tinjau ulang](https://docs.uavmatrix.com/id/guides/recording-flight-review/).

Menghapus drone juga menghapus seluruh riwayatnya, termasuk penerbangan tersimpan. Lihat [Pasangkan ulang, hapus, atau pindahkan drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/id/fleet-manager/map/flight-history/
