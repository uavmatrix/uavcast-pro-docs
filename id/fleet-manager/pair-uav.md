# Tambahkan drone pertama Anda

> Pasangkan drone UAVcast-Pro ke organisasi Fleet Manager Anda dengan kode pemasangan 8 digit, pilih akses VPN, dan lihat drone langsung di peta armada.

Pemasangan menghubungkan satu drone yang menjalankan UAVcast-Pro ke organisasi Anda. Setelah dipasangkan, drone menjaga koneksi yang diautentikasi dengan sertifikat ke Fleet Manager, dan terhubung lagi dengan sendirinya setelah dimulai ulang atau saat jaringan berubah. Setiap drone cukup dipasangkan sekali, dan prosesnya memakan waktu sekitar dua menit.

Anda bekerja di dua tab browser: antarmuka web UAVcast-Pro milik drone, dan Fleet Manager. Biarkan keduanya terbuka.

## Sebelum memulai

- **UAVcast-Pro sudah terpasang dengan lisensi yang diaktifkan.** UAVcast-Pro tidak akan memulai pemasangan tanpa lisensi, dan menampilkan **Tidak ada lisensi valid ditemukan. Silakan aktifkan lisensi Anda terlebih dahulu.** Lihat [Aktifkan lisensi Anda](https://docs.uavmatrix.com/id/get-started/license-activation/).
- **Lisensi dimiliki oleh anggota organisasi Anda.** Fleet Manager membandingkan email pemilik lisensi di toko UAVmatrix dengan email anggota Anda. Lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/).
- **Peran Pemilik atau Admin** di organisasi. Pengamat tidak melihat **Pasangkan perangkat**. Lihat [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/).
- **Internet di drone** lewat Ethernet, Wi-Fi, atau modem seluler, dengan HTTPS keluar (TCP 443) dan TCP **8883** terbuka. Port 8883 membawa koneksi MQTT terenkripsi ke Fleet Manager.
- **UAVcast-Pro 6 versi terbaru.** Pemasangan dimulai dari **Manajemen → Manajemen armada** di UAVcast-Pro. Arm dan disarm serta kalibrasi pra-terbang dari Fleet Manager memerlukan UAVcast-Pro 6.3.0_rc13 atau lebih baru. Fleet Manager menandainya dengan lencana versi pada drone yang lebih lama.

## Pasangkan drone

1. **Dapatkan kode pemasangan di UAVcast-Pro.** Buka antarmuka web drone. Di bilah samping pada bagian **Manajemen**, pilih **Manajemen armada**, lalu **Hubungkan ke Fleet Manager**. UAVcast-Pro menampilkan **Kode pemasangan** 8 digit, hitung mundur **Kedaluwarsa dalam**, dan **Menunggu Manager mengonfirmasi pairing...**

   ![Kartu Hubungkan ke Fleet Manager di UAVcast-Pro dengan tombol Hubungkan ke Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Manajemen armada sebelum pemasangan. Saat Anda memilih Hubungkan ke Fleet Manager, kode 8 digit, hitung mundur Kedaluwarsa dalam, dan Menunggu Manager mengonfirmasi pairing... muncul.*

   > **Kode berlaku 5 menit**
   >
   > Jika hitung mundur habis sebelum Anda memasukkannya, pilih **Hubungkan ke Fleet Manager** lagi. Selalu masukkan kode yang tampil di layar sekarang, karena UAVcast-Pro hanya menunggu kode terbarunya.

2. **Buka Pasangkan perangkat di Fleet Manager.** Buka **Armada** lalu pilih **Pasangkan perangkat**. Wizard **Pasangkan UAV** terbuka.

3. **Pilih organisasi.** Di langkah **Organisasi**, pilih organisasi tempat drone ini akan termasuk, lalu pilih **Lanjutkan**. Daftar hanya menampilkan organisasi tempat Anda menjadi Pemilik atau Admin. Jika Anda hanya punya satu, Fleet Manager memilihnya dan melewati langkah ini.

4. **Masukkan kodenya.** Di langkah **Kode pemasangan**, ketik 8 digit lalu pilih **Lanjutkan**. Fleet Manager mencari kode itu dan lanjut ke **Konfirmasi perangkat**.

   ![Wizard Pasangkan UAV pada langkah Kode pemasangan dengan kode 8 digit sudah dimasukkan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Armada → Pasangkan perangkat, langkah Kode pemasangan, dengan bilah kemajuan yang menunjukkan Organisasi sudah selesai.*

5. **Konfirmasi perangkat.** Periksa detail yang dikirim UAVcast-Pro: **Nama**, **Nama host**, **OS**, **Arsitektur**, dan **Versi UAVcast**. Pastikan semuanya cocok dengan drone di depan Anda, lalu pilih **Selesaikan pemasangan**. Jika organisasi Anda mengaktifkan VPN, tombolnya bertuliskan **Lanjutkan** dan langkah berikutnya adalah VPN.

   ![Langkah Konfirmasi perangkat yang menampilkan nama, nama host, OS, arsitektur, dan versi UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Langkah Konfirmasi perangkat: pastikan nama, nama host, OS, arsitektur, dan Versi UAVcast cocok dengan drone di depan Anda.*

6. **Pilih akses VPN (hanya jika VPN diaktifkan).** Langkah **Koneksi VPN** muncul ketika organisasi sudah [mengaktifkan VPN](https://docs.uavmatrix.com/id/fleet-manager/network/). Dengan VPN aktif, stasiun darat di jaringan organisasi Anda menerima video dan telemetri drone ini secara langsung, lewat 4G, Wi-Fi, atau satelit, tanpa port forwarding.

   - **Aktifkan VPN untuk UAV ini** sudah tercentang secara bawaan. UAVcast-Pro bergabung ke VPN organisasi Anda segera setelah pemasangan.
   - Jika drone sudah berada di jaringan Tailscale, Fleet Manager menampilkan **Koneksi VPN yang sudah ada terdeteksi** dengan server dan IP jaringan tersebut. Kotak berubah menjadi **Ganti VPN yang ada dengan jaringan Fleet Manager** dan tidak tercentang. Centang hanya jika Anda ingin drone meninggalkan jaringannya saat ini.

   Pilih **Selesaikan pemasangan**.

   ![Langkah Koneksi VPN dengan kotak Aktifkan VPN untuk UAV ini tercentang](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Langkah Koneksi VPN, dengan tiga manfaat yang tercantum dan Aktifkan VPN untuk UAV ini tercentang.*

   > **Mengganti VPN dapat memutus sesi SSH Anda**
   >
   > Jika Anda mengganti koneksi Tailscale yang ada dan sesi SSH atau browser Anda ke drone berjalan lewat koneksi itu, sesi tersebut akan putus. Hubungkan ke drone lewat jaringan lokal sebelum melanjutkan, atau gunakan alamat VPN barunya setelah itu.

7. **Beri nama drone.** **Pemasangan selesai!** muncul dengan kolom **Nama UAV**. Ketik nama yang mudah dikenali tim Anda di peta, seperti nomor ekor airframe atau "Survey-14", lalu pilih **Simpan**. Nama itu disinkronkan ke UAVcast-Pro saat drone daring. Pilih **Lihat UAV** untuk membuka halamannya.

   ![Layar Pemasangan selesai dengan kolom Nama UAV dan tombol Lihat UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Pemasangan selesai! dengan kolom Nama UAV diubah menjadi nomor ekor.*

Sementara itu, UAVcast-Pro, yang memeriksa kembali setiap 5 detik, menerima sertifikat drone dan pengaturan koneksinya (serta kunci VPN, jika Anda memilih VPN). Halaman Manajemen armada-nya berganti ke **Terhubung**.

## Periksa koneksi

Drone muncul di **Armada** dan **Peta armada** dalam beberapa detik. Lencananya menunjukkan:

| Lencana | Artinya |
| --- | --- |
| **MEMASANGKAN** | Fleet Manager sudah menerbitkan sertifikat dan sedang menunggu heartbeat pertama dari drone. |
| **DARING** | Drone terhubung. UAVcast-Pro mengirim heartbeat setiap 5 detik. |
| **LURING** | Tidak ada data yang diterima selama 20 detik. Kartu menampilkan kapan drone terakhir terlihat. |

Jika lencana tetap **MEMASANGKAN** atau berubah menjadi **LURING**, periksa dari drone bahwa drone bisa menjangkau Fleet Manager di port 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Baris yang berakhir dengan `succeeded!` berarti port terbuka. Hasil lain menunjukkan firewall atau operator yang memblokir port. Lihat [Drone luring di Fleet Manager](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/).

## Kirim video dan telemetri ke stasiun darat

Pemasangan tidak memulai stream apa pun. Untuk terbang dari QGroundControl atau Mission Planner, [hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/) ke VPN dan tambahkan [binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/). Fleet Manager memberi setiap binding blok port sendiri (video, ruang untuk kamera kedua dan audio, serta telemetri), sehingga beberapa drone bisa mengirim stream ke satu stasiun darat sekaligus. Drone pertama memakai default, 5600 dan 14550. Baca port drone lainnya dari kolom **Port** pada binding.

## Jika pemasangan gagal

| Pesan | Penyebab dan solusi |
| --- | --- |
| **Kode pemasangan tidak valid** | Kode tidak ada. Periksa digitnya, atau dapatkan kode baru di UAVcast-Pro. |
| **Kode pemasangan ini sudah kedaluwarsa** | Lebih dari 5 menit telah berlalu. Pilih **Hubungkan ke Fleet Manager** lagi di UAVcast-Pro. |
| **Kode pemasangan ini sudah digunakan** | Kode sudah diklaim, oleh Anda atau rekan. Periksa **Armada** untuk drone itu sebelum memasangkan lagi. |
| **Lisensi tidak dimiliki oleh anggota organisasi ini** | Lisensi di drone milik email yang bukan anggota. Undang orang tersebut, atau minta dukungan menambahkan email itu ke akun Anda. Lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Lisensi sudah kedaluwarsa** / **Dana lisensi sudah dikembalikan** | Lisensi di drone tidak lagi aktif. Perpanjang atau aktifkan lisensi lain di UAVcast-Pro. |
| **UAV ini sudah dipasangkan ke suatu organisasi** | Drone ini milik organisasi lain. Drone harus dihapus dulu dari sana. Lihat [Hapus atau alihkan drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/). |
| **Terlalu banyak percobaan. Tunggu satu menit lalu coba lagi.** | Lebih dari 10 pengecekan kode atau 5 percobaan pemasangan dalam satu menit. Tunggu satu menit. |

Penyebab dan pemeriksaan lainnya: [Kode pemasangan tidak valid atau kedaluwarsa](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/).

## Memasangkan ulang drone yang sama

Memasangkan ulang drone ke organisasi yang **sama** menjaga namanya, riwayat telemetrinya, dan binding stream-nya, dan hanya memperbarui sertifikatnya. Anda memerlukannya setelah memilih **Putuskan dari Fleet** di UAVcast-Pro, atau saat Fleet Manager menampilkan **Perlu pasang ulang**. Lihat [Pasang ulang drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/id/fleet-manager/pair-uav/
