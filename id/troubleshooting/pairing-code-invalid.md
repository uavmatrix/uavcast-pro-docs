# Kode pemasangan tidak valid atau kedaluwarsa

> Atasi Kode pemasangan tidak valid, Kode pemasangan ini sudah kedaluwarsa, dan Lisensi tidak dimiliki oleh anggota organisasi ini saat memasangkan UAV dengan Fleet Manager.

Anda memasukkan kode dari UAVcast-Pro di wizard **Pasangkan perangkat** Fleet Manager, dan kode itu ditolak.

Pemasangan bekerja dengan arah ini: **UAVcast-Pro menampilkan kodenya, lalu Anda mengetiknya di Fleet Manager**. Kode terdiri dari 8 digit dan berlaku selama 5 menit.

![Wizard Pasangkan perangkat di Fleet Manager dengan notifikasi galat Kode pemasangan ini sudah kedaluwarsa](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager menolak kode: galatnya muncul sebagai notifikasi pada langkah Kode Pairing, di sini Kode pemasangan ini sudah kedaluwarsa.*

| Galat di Fleet Manager | Penyebab | Perbaikan |
| --- | --- | --- |
| **Kode pemasangan harus 8 digit** / **Masukkan kode 8 digit yang valid** | Digit kurang, atau ada huruf | [Cek 1](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-1) |
| **Kode pemasangan tidak valid** | Salah ketik, atau kode yang tidak pernah ada | [Cek 1](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-1) |
| **Kode pemasangan ini sudah kedaluwarsa** | Lebih dari 5 menit telah berlalu | [Cek 2](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-2) |
| **Kode pemasangan ini sudah digunakan** | Kode sudah dipakai sekali | [Cek 2](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-2) |
| **Lisensi tidak dimiliki oleh anggota organisasi ini** | Lisensi drone milik akun di luar organisasi | [Cek 3](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-3) |
| **Kunci lisensi tidak valid** / **Lisensi sudah kedaluwarsa** / **Dana lisensi sudah dikembalikan** | Lisensi drone tidak valid di toko | [Cek 4](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-4) |
| **UAV ini sudah dipasangkan ke suatu organisasi** | Sudah dipasangkan ke organisasi lain | [Cek 5](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/#check-5) |
| **Terlalu banyak percobaan. Tunggu satu menit lalu coba lagi.** | Batas laju setelah percobaan berulang | Tunggu satu menit |

## Cek 1: Ketik kode yang terbaru

1. Di UAVcast-Pro, buka **Manajemen Fleet** dan tekan **Hubungkan ke Fleet Manager**.
2. Salin 8 digit yang tampil di bawah **Kode Pairing**.
3. Di Fleet Manager, buka **Armada → Pasangkan perangkat**, pilih organisasi, dan masukkan kode di bawah **Masukkan kode pemasangan**.

## Cek 2: Dapatkan kode baru

Kode berlaku 5 menit dan hanya bisa dipakai sekali. Saat **Kedaluwarsa dalam** mencapai nol, tekan **Hubungkan ke Fleet Manager** lagi di UAVcast-Pro untuk mendapat kode baru. Jika UAVcast-Pro sama sekali tidak bisa mendapat kode, ia menampilkan *Unable to connect to Fleet Manager. Please check your internet connection.*: perbaiki internet drone lebih dulu.

## Cek 3: Lisensi dimiliki orang di luar organisasi

Fleet Manager hanya menerima drone yang lisensi UAVcast-Pro-nya dibeli oleh anggota organisasi tempat Anda memasangkan. Pencocokannya dilakukan berdasarkan alamat email dari akun toko yang memiliki lisensi.

Perbaiki dengan salah satu cara ini:

- Undang akun yang membeli lisensi ke organisasi (**Tim**), lalu pasangkan lagi.
- Pasangkan ke organisasi yang pemilik lisensinya adalah anggota.
- Jika lisensi dibeli dengan alamat email lain milik Anda, minta **[support@uavmatrix.com](mailto:support@uavmatrix.com)** menambahkan alamat itu sebagai email lisensi pada pengguna Fleet Manager Anda.

Lihat [Lisensi di Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/licenses/).

## Cek 4: Lisensi tidak valid

Buka **Aplikasi → Manajer lisensi** di drone dan periksa **Status lisensi**. Lisensi yang kedaluwarsa atau dana-nya sudah dikembalikan harus diperpanjang di [uavmatrix.com](https://uavmatrix.com/). Jika UAVcast-Pro sendiri tidak punya lisensi aktif, ia tidak bisa meminta kode (*No valid license found. Please activate your license first.*): lihat [Lisensi tidak bisa diaktifkan](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/).

## Cek 5: Sudah dipasangkan di tempat lain

Sebuah UAV hanya milik satu organisasi. Untuk memindahkannya, hapus dulu dari organisasi lama. Memasangkan ulang ke organisasi yang sama diizinkan dan menjaga riwayat UAV. Lihat [Hapus atau pindahkan UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/).

## Masih ditolak?

Kirim teks galat persis, hostname UAV, dan nama organisasi ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Terkait: [Pemasangan Fleet Manager di UAVcast-Pro](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/) · [Pasangkan UAV pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/
