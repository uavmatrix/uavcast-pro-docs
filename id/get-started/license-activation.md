# Lisensi dan aktivasi

> Cara membeli lisensi UAVcast-Pro, mengaktifkannya di drone, memeriksa slot perangkat, memperpanjang, dan memindahkannya ke Raspberry Pi atau kartu SD baru dengan membatalkan pendaftaran perangkat lama.

UAVcast-Pro memerlukan kunci lisensi yang sudah diaktifkan di setiap drone. Anda membeli lisensi di toko UAVmatrix, lalu menempelkan kuncinya di **Aplikasi → Manajer lisensi** pada drone dan memilih **Validasi**. Setiap lisensi memiliki sejumlah slot perangkat. Mengaktifkan satu drone memakai satu slot; membatalkan pendaftarannya membebaskan slot untuk drone lain.

> Anda memerlukan lisensi UAVcast-Pro untuk mengaktifkan drone. Belilah satu di toko UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

## Membeli lisensi

Lisensi dijual di [uavmatrix.com/products](https://uavmatrix.com/products/). Setiap lisensi mencakup pembaruan selama masa berlakunya dan [Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/), termasuk VPN-nya untuk menjangkau drone lewat 4G.

| Paket | Slot perangkat | Berlaku selama |
| --- | --- | --- |
| Basic | 1 | 1 tahun |
| Silver | 2 | 1 tahun |
| Gold | 4 | 2 tahun |

Halaman toko selalu menampilkan paket dan harga terbaru. Tidak ada lisensi uji coba gratis.

Setelah pembayaran, Anda menerima email konfirmasi pesanan berisi **kunci lisensi**, yaitu lima kelompok berisi empat karakter.

Kunci juga ada di akun toko Anda pada bagian **Lisensi**, beserta slot perangkat dan tanggal kedaluwarsanya.

> **Masa berlaku lisensi dimulai saat aktivasi pertama**
>
> Lisensi yang dibeli hari ini dan diaktifkan bulan depan akan berakhir satu periode setelah tanggal aktivasi, bukan tanggal pembelian.

## Aktifkan lisensi di drone

Drone memerlukan akses internet saat Anda mengaktifkannya (lewat Wi-Fi, Ethernet, atau modem).

1. Buka antarmuka web UAVcast-Pro. Perangkat yang belum berlisensi selalu membuka **Aplikasi**.
2. Di **Manajer lisensi**, tempel kunci Anda ke **Masukkan kunci lisensi**.
3. Pilih **Validasi**. Anda akan melihat *Lisensi berhasil diaktifkan* dan bagian lain bilah samping akan terbuka.

![Manajer lisensi UAVcast-Pro yang menampilkan lisensi aktif dengan nama terdaftar, perangkat yang diizinkan dan sisa perangkat, tanggal kedaluwarsa, serta tabel perangkat yang diaktifkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikasi → Manajer lisensi setelah aktivasi. Perangkat yang sedang Anda gunakan ditandai Saat ini di Perangkat yang diaktifkan.*

**Detail lisensi** menampilkan:

| Kolom | Arti |
| --- | --- |
| **Nama terdaftar** | Akun toko tempat lisensi ini dimiliki. |
| **Status lisensi** | **Aktif**, **Nonaktif**, atau **Kedaluwarsa**. |
| **Perangkat yang diizinkan** | Jumlah total slot perangkat. |
| **Sisa perangkat** | Slot yang masih kosong. |
| **Tanggal aktivasi** / **Tanggal kedaluwarsa** | Kapan masa berlaku lisensi dimulai dan berakhir. |

**Perangkat yang diaktifkan** menampilkan setiap drone pada lisensi ini beserta **Nama Perangkat**, **Nama host**, dan **Tanggal aktivasi**. Drone yang sedang Anda gunakan ditandai **Saat ini**. Pilih **Ubah** untuk memberi perangkat nama yang mudah Anda kenali.

### Pesan kesalahan aktivasi

| Pesan | Yang harus dilakukan |
| --- | --- |
| *Maximum activations reached. Please deactivate another device first or upgrade your license.* | Semua slot sudah terpakai. [Batalkan pendaftaran perangkat](https://docs.uavmatrix.com/id/get-started/license-activation/#unregister-a-device) atau tambah slot. |
| *Invalid license key* | Periksa salah ketik atau spasi berlebih. Salin kunci dari akun toko Anda. |
| *License already activated on this device* | Tidak perlu tindakan. Perangkat ini sudah punya slot (misalnya setelah instal ulang di kartu SD yang sama). |
| *Network error! Could not fetch license details…* | Perangkat tidak punya akses internet. Periksa **Jaringan** lalu coba lagi. |

## Cara lisensi diperiksa

- Drone memeriksa lisensi ke server lisensi UAVmatrix setiap **4 jam**.
- Jika server tidak bisa dihubungi, drone tetap memakai status terakhir yang diketahui. Anda bisa terbang tanpa koneksi internet sama sekali; tidak ada yang terkunci saat offline.
- Perangkat dikenali dari nomor seri CPU dan nomor seri disk boot-nya (kartu SD atau SSD). Menginstal ulang di Pi dan kartu yang sama tetap mempertahankan identitas dan slot yang sama. Kartu SD atau SSD baru dihitung sebagai **perangkat baru**.
- Data lisensi di drone dienkripsi dengan identitas tersebut, jadi [cadangan basis data](https://docs.uavmatrix.com/id/uavcast-pro/application-settings/#database) yang dipulihkan ke hardware lain memerlukan aktivasi lisensi ulang.

## Batalkan pendaftaran perangkat

Membatalkan pendaftaran langsung membebaskan slot. Anda bisa membatalkan pendaftaran **perangkat mana pun** pada lisensi ini dari **drone mana pun** yang lisensinya aktif, tidak hanya drone yang sedang Anda gunakan.

1. Buka **Aplikasi → Manajer lisensi → Perangkat yang diaktifkan**.
2. Cari perangkat, lalu pilih **Batalkan pendaftaran**. Anda akan melihat *Pendaftaran perangkat berhasil dibatalkan*.

Jika Anda membatalkan pendaftaran drone yang sedang Anda kerjakan, drone menjadi tidak berlisensi dan antarmuka web terkunci di halaman **Aplikasi** sampai Anda mengaktifkan kunci lagi.

> **Pendaftaran tidak bisa dibatalkan dari toko**
>
> Toko hanya menampilkan perangkat yang terdaftar dan tidak bisa menghapusnya. Batalkan pendaftaran dari UAVcast-Pro di salah satu perangkat pada lisensi ini. Jika semua perangkat pada lisensi hilang atau datanya dihapus, kirim email ke [support@uavmatrix.com](mailto:support@uavmatrix.com) dengan kunci lisensi Anda.

## Pindah ke hardware baru

Gunakan langkah ini saat Anda mengganti Pi, menukar kartu SD, atau memindahkan drone dari meja uji ke pesawat.

1. Di perangkat **lama**, buka **Aplikasi → Manajer lisensi** lalu pilih **Batalkan pendaftaran** di sebelah perangkat itu. Lakukan ini sebelum Anda menghapus kartu.
2. Instal UAVcast-Pro di hardware baru. Lihat [Instalasi](https://docs.uavmatrix.com/id/get-started/installation/).
3. Aktifkan kunci yang sama di perangkat baru.

Jika perangkat lama sudah rusak, batalkan pendaftarannya dari drone lain pada lisensi yang sama, atau hubungi dukungan.

## Perpanjang atau tingkatkan

Dari akun toko Anda, buka lisensi lalu pilih **Opsi peningkatan**:

- **Perpanjang langganan** menambah satu periode lagi. Jika lisensi masih berlaku, periode baru ditambahkan ke tanggal kedaluwarsa saat ini; jika sudah kedaluwarsa, periode baru dimulai pada tanggal perpanjangan. Kuncinya tetap sama.
- **Tambah perangkat** menambah slot pada lisensi. Lisensi yang sudah kedaluwarsa harus diperpanjang dulu.
- **Tingkatkan paket** memindahkan lisensi ke paket dengan lebih banyak slot.

Drone akan mengambil tanggal kedaluwarsa dan slot baru pada pemeriksaan berikutnya, dalam 4 jam. Untuk memperbarui langsung, pilih **Ubah** di **Manajer lisensi**, masukkan kunci yang sama, lalu pilih **Validasi**.

## Saat lisensi kedaluwarsa

> **Lisensi yang kedaluwarsa mengunci UAVcast-Pro**
>
> Saat lisensi kedaluwarsa, UAVcast-Pro tidak bisa lagi dipakai di drone mana pun pada lisensi itu. Aplikasi tidak tetap berjalan di versi yang sudah terpasang.

Saat server lisensi melaporkan lisensi sudah kedaluwarsa, drone menandai dirinya sebagai tidak berlisensi: antarmuka web hanya membuka **Aplikasi**, dan telemetri, video, NTRIP, serta DNS Dinamis berhenti saat service-nya dimulai ulang berikutnya. Perpanjang lisensi sebelum tanggal kedaluwarsa agar tidak ada downtime, lalu validasi kunci lagi di drone (atau tunggu pemeriksaan berikutnya, dalam 4 jam) untuk membukanya kembali.

## Lisensi dan Fleet Manager

Fleet Manager sudah termasuk dalam lisensi UAVcast-Pro Anda dan memakai lisensi yang sama. Drone hanya bisa dipasangkan dengan organisasi jika lisensinya milik anggota organisasi tersebut. Jika Anda membeli lisensi dengan email yang berbeda dari email yang Anda pakai untuk masuk ke Fleet Manager, tambahkan email itu di Fleet Manager (lihat [Lisensi di Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/licenses/)). Lihat [Pasangkan drone dengan Fleet Manager](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/).

Masalah aktivasi: lihat [Aktivasi lisensi gagal](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/id/get-started/license-activation/
