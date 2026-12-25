# Siapkan armada drone dengan Fleet Manager

> Rencanakan lisensi, lalu beri nama, pasangkan, dan hubungkan 20+ drone UAVcast-Pro ke UAVmatrix Fleet Manager, dengan peran tim, VPN organisasi, dan binding stream.

Panduan ini menjelaskan cara memasukkan armada, misalnya 20 drone, ke [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/) sekaligus: lisensi, penamaan, pemasangan, VPN organisasi, dan menghubungkan stasiun darat ke drone. Panduan ini mengasumsikan setiap drone sudah menjalankan UAVcast-Pro dengan flight controller tersambung dan akses internet.

## 1. Rencanakan lisensinya

Dua aturan menentukan apakah drone bisa dipasangkan:

- **Setiap drone memerlukan lisensi UAVcast-Pro yang aktif** pada perangkatnya. Satu lisensi bisa mencakup beberapa drone: jumlah **Perangkat yang diizinkan** adalah jumlah slotnya. Untuk 20 drone, Anda memerlukan 20 slot di total, dari satu atau beberapa lisensi.
- **Lisensi harus dimiliki oleh anggota organisasi** tempat Anda memasangkan. Fleet Manager mencocokkan alamat e-mail akun toko yang membeli lisensi dengan alamat e-mail anggota. Jika pembelian dilakukan lewat akun lain, undang akun itu ke organisasi, atau minta dukungan untuk menambahkan e-mail pembelian ke pengguna Anda.

Periksa ini sebelum hari pemasangan: drone yang lisensinya dimiliki orang luar akan ditolak dengan pesan **Lisensi tidak dimiliki oleh anggota organisasi ini**.

## 2. Siapkan organisasi dan tim

1. Masuk ke [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) dengan akun uavmatrix.com Anda, lalu buat organisasi. Lihat [Siapkan organisasi](https://docs.uavmatrix.com/id/fleet-manager/set-up-organization/).
2. Di bawah **Tim**, undang orang Anda. Owner dan Admin bisa memasangkan, mengendalikan, dan menghapus drone; Viewer hanya bisa menonton. Lihat [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/).
3. Bagi pekerjaan pemasangan di antara dua atau tiga Admin jika Anda punya banyak drone. Setiap pengguna dapat menyelesaikan 5 pemasangan per menit; batas ini mencegah tebakan brute-force, dan juga memperlambat satu orang yang memasangkan 20 drone berturut-turut.

## 3. Beri nama setiap drone sebelum dipasangkan

Nama drone di UAVcast-Pro menjadi namanya di Fleet Manager. Sepakati satu pola, misalnya `SURVEY-01` … `SURVEY-20`, dan beri label pada rangka drone agar sesuai.

Di setiap drone, buka UAVcast-Pro → **Manajemen Fleet** lalu isi **Nama Perangkat**. Tanpa nama, drone muncul dengan nama host-nya. Anda bisa mengubah namanya di Fleet Manager nanti.

## 4. Pasangkan setiap drone

Ulangi untuk setiap drone. Dengan dua jendela browser berdampingan (UAVcast-Pro drone dan Fleet Manager), setiap pemasangan memakan waktu sekitar satu menit.

1. Di UAVcast-Pro, buka **Manajemen Fleet** lalu tekan **Hubungkan ke Fleet Manager**. **Kode Pairing** 8 digit muncul. Kode ini kedaluwarsa setelah 5 menit.
2. Di Fleet Manager, buka **Armada → Pasangkan perangkat**.
3. **Pilih organisasi**, lalu **Masukkan kode pemasangan**.
4. **Konfirmasi perangkat**: periksa nama, host name, arsitektur, dan versi UAVcast, supaya Anda memasangkan drone yang memang Anda maksud.
5. **Koneksi VPN**: centang **Aktifkan VPN untuk UAV ini** jika stasiun darat harus menjangkau drone lewat VPN organisasi. Jika drone sudah memakai Tailscale, **Ganti VPN yang ada dengan jaringan Fleet Manager** memindahkannya ke jaringan organisasi.
6. **Selesaikan pemasangan**. Di UAVcast-Pro, **Koneksi Fleet** berubah menjadi **Terhubung**.

![Wizard pemasangan Fleet Manager pada langkah Konfirmasi perangkat, menampilkan nama UAV, host name, arsitektur, dan versi UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Armada → Pasangkan perangkat, langkah Konfirmasi perangkat.*

Galat dan artinya: [Kode pairing tidak valid atau kedaluwarsa](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/). Wizard lengkapnya dijelaskan di [Pasangkan UAV pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).

## 5. Periksa armada

Buka **Armada**. Setiap drone seharusnya tercantum sebagai daring. Di **Peta armada**, setiap drone muncul di posisi GPS-nya setelah flight controller-nya mendapat fix. Drone yang menampilkan **Luring** belum melapor selama 20 detik: lihat [Drone luring di Fleet Manager](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/).

## 6. Hubungkan stasiun darat

1. Buka **Jaringan** dan tekan **Aktifkan jaringan VPN** jika VPN organisasi belum aktif.
2. Tekan **Hubungkan perangkat**, pilih **Stasiun kendali darat (GCS)** dan salin **Perintah koneksi GCS**. Jalankan di terminal **pada laptop stasiun darat**, dengan Tailscale sudah terpasang. Jangan tempelkan ke UAVcast-Pro.
3. Laptop muncul di bawah **Stasiun Darat** setelah terhubung.
4. Di bawah **Binding stream**, tekan **Tambah binding stream** dan hubungkan setiap drone ke stasiun darat yang harus menerimanya. Drone harus daring, karena Fleet Manager mengirim tujuan ke drone.
5. Setiap binding mendapat blok port sendiri di stasiun darat itu: drone pertama memakai bawaan, 5600 (video) dan 14550 (telemetri), dan setiap drone berikutnya mendapat blok bebas berikutnya. Atur perangkat lunak stasiun darat dengan port yang ditampilkan pada setiap binding.

![Halaman Jaringan Fleet Manager dengan binding stream yang menghubungkan beberapa drone ke satu stasiun darat dengan port yang ditetapkan otomatis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Jaringan → Binding stream: setiap binding menampilkan stasiun darat, serta port video dan telemetrinya.*

Detail: [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/) dan [Binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/).

> **Dual stream dan audio**
>
> Setiap binding mendapat blok port sendiri di stasiun darat, dengan ruang untuk kamera kedua drone dan audio setelah port videonya, sehingga beberapa drone bisa memakai satu stasiun darat.

## 7. Penggunaan sehari-hari

- **Perlu pasang ulang**: saat Fleet Manager menampilkan lencana ini, pasang ulang drone sekali dari UAVcast-Pro. Nama dan riwayatnya tetap tersimpan. Lihat [Hapus atau pindahkan UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/).
- **Mengganti kartu SD atau papan drone** tidak otomatis membebaskan slot: batalkan pendaftaran perangkat lama di **Aplikasi → Manajer lisensi → Perangkat yang diaktifkan** pada drone mana pun yang memakai lisensi yang sama, lalu pasangkan yang baru.
- **Bekerja jarak jauh pada drone**: halaman detail UAV di Fleet Manager memiliki terminal, log, dan tindakan seperti memulai ulang. Lihat [Detail UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/id/guides/fleet-onboarding/
