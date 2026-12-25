# Pasangkan dengan Fleet Manager

> Hubungkan drone yang menjalankan UAVcast-Pro ke UAVmatrix Fleet Manager: dapatkan kode pemasangan di drone, masukkan di Fleet Manager, periksa koneksi, ganti nama, atau lepas pasangan.

Pemasangan menghubungkan drone yang menjalankan UAVcast-Pro ke organisasi Anda di [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/), dasbor cloud untuk armada Anda. Setelah dipasangkan, drone menjaga koneksi terenkripsi yang diautentikasi dengan sertifikat ke Fleet Manager dan menyambung ulang sendiri setelah memulai ulang atau perubahan jaringan. Anda memulai pemasangan di drone dan menyelesaikannya di Fleet Manager. Prosesnya sekitar dua menit.

## Sebelum mulai

- UAVcast-Pro dengan **lisensi yang sudah diaktifkan** di drone. Pemasangan ditolak tanpa lisensi itu (*Tidak ada lisensi valid. Aktifkan lisensi Anda terlebih dahulu.*).
- Pengguna **admin** di UAVcast-Pro. **Manajemen Fleet** disembunyikan bagi pengguna hanya-baca.
- Akun Fleet Manager dengan peran **Pemilik** atau **Admin** dalam organisasi. Lisensi drone harus dimiliki oleh anggota organisasi tersebut.
- Internet di drone, dengan TCP keluar **8883** (MQTT melalui TLS) dan HTTPS (443) diizinkan.

## Pasangkan drone

1. Di antarmuka web drone, buka **Manajemen → Manajemen Fleet**.
2. Pilih **Hubungkan ke Fleet Manager**. Drone meminta kode ke Fleet Manager dan menampilkan **Kode Pairing** dengan hitung mundur **Kedaluwarsa dalam**, lalu *Menunggu Manager mengonfirmasi pairing...*.
3. Di tab lain, masuk di [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) dan buka **Armada → Pasangkan perangkat**.
4. Masukkan kode dari drone dan pastikan detail perangkat (nama host, arsitektur, versi UAVcast-Pro) sesuai dengan drone di depan Anda.
5. Selesaikan langkah di Fleet Manager (pilihan VPN dan nama).
6. Kembali ke drone, halaman beralih ke **Koneksi Fleet** dengan status **Terhubung**.

![Kartu Hubungkan ke Fleet Manager dengan tombol Hubungkan ke Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Manajemen → Manajemen Fleet pada drone yang belum dipasangkan. Memilih Hubungkan ke Fleet Manager menggantikan kartu ini dengan Kode Pairing 8 digit dan hitung mundur Kedaluwarsa dalam.*

> **Kode berlaku 5 menit**
>
> Jika kode habis sebelum Anda memasukkannya, pilih **Hubungkan ke Fleet Manager** lagi untuk mendapatkan kode baru.

Sisi Fleet Manager, termasuk organisasi, VPN, dan apa yang harus dilakukan dengan drone setelah masuk ke armada, dibahas di [Tambahkan drone pertama Anda ke Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).

## Setelah pemasangan

Kartu **Koneksi Fleet** menampilkan:

| Field | Arti |
| --- | --- |
| **Terhubung** / **Terputus** | Apakah drone sedang berkomunikasi dengan Fleet Manager saat ini. |
| **Nama Perangkat** | Nama yang ditampilkan di Fleet Manager. Ubah di sini atau di Fleet Manager. *Dikelola oleh Fleet Manager* berarti nama diatur di sana. |
| **Nama host**, **ID Perangkat** | Cara Fleet Manager mengenali drone ini. |
| **URL Manager** | Instans Fleet Manager tempat drone dipasangkan. |
| **Terakhir Terhubung** | Kapan drone terakhir terhubung ke Fleet Manager. |

Fleet Manager menerima dari drone: telemetri langsung (posisi, baterai, GPS, status penerbangan), status sistem UAVcast-Pro, dan kontrol layanan jarak jauh. Tujuan stasiun darat yang dibuat Fleet Manager melalui stream binding akan muncul di [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan ikon cloud.

Untuk menambahkan drone ke VPN organisasi Anda nanti, gunakan tab **Fleet Manager** di [Jaringan privat virtual (VPN)](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/).

## Lepas pasangan

1. Buka **Manajemen → Manajemen Fleet**.
2. Pilih **Putuskan dari Fleet**, lalu konfirmasi.

Langkah ini menghapus pasangan dan sertifikat drone. Untuk memakai drone di Fleet Manager lagi, pasangkan kembali dengan kode baru. Hapus juga drone dari armada Anda di Fleet Manager, agar tidak tetap tercantum sebagai offline.

## Pemecahan masalah

| Gejala | Periksa |
| --- | --- |
| *Tidak ada lisensi valid. Aktifkan lisensi Anda terlebih dahulu.* | Aktifkan lisensi di **Aplikasi**. Lihat [Lisensi dan aktivasi](https://docs.uavmatrix.com/id/get-started/license-activation/). |
| Fleet Manager menyatakan lisensi tidak dimiliki oleh anggota organisasi | Lisensi dibeli dengan email yang bukan anggota. Tambahkan email tersebut di Fleet Manager (lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/)), atau undang akun itu ke organisasi. |
| Kode kedaluwarsa | Pilih **Hubungkan ke Fleet Manager** lagi. |
| Sudah dipasangkan, tetapi status tetap **Terputus** | Drone tidak bisa menjangkau Fleet Manager di TCP 8883. Beberapa jaringan memblokirnya. Periksa koneksi internet dan firewall drone. |

Bantuan lainnya: [Kode pemasangan tidak valid](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/) dan [Drone offline di Fleet Manager](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/
