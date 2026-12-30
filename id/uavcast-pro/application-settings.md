# Pengaturan aplikasi, log, dan cadangan

> Ubah port dan bahasa web UAVcast-Pro, unduh log untuk dukungan dengan mode debug, serta cadangkan, pulihkan, atau atur ulang basis data pengaturan dari halaman Aplikasi.

Halaman **Aplikasi** berisi semua hal tentang UAVcast-Pro itu sendiri: lisensi, pembaruan, pengaturan antarmuka, unduhan log, dan basis data pengaturan. Hanya admin yang bisa melihat halaman ini, dan ini satu-satunya halaman yang bisa dipakai sebelum perangkat dilisensikan. Buka **Manajemen → Aplikasi**.

![Halaman Aplikasi dengan Manajer lisensi dan Perbarui aplikasi di sebelah kiri, serta kartu Pengaturan, Perekaman, dan Basis data di sebelah kanan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Manajemen → Aplikasi.*

| Kartu | Dibahas di |
| --- | --- |
| **Manajer lisensi** | [Lisensi dan aktivasi](https://docs.uavmatrix.com/id/get-started/license-activation/) |
| **Perbarui aplikasi** | [Perbarui UAVcast-Pro](https://docs.uavmatrix.com/id/get-started/updating/) |
| **Pengaturan**, **Perekaman**, **Basis data** | Halaman ini |

## Pengaturan

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Ikuti tur** |  |  | Memulai ulang tur panduan antarmuka. |
| **Tema gelap** | Aktif | Aktif, nonaktif | Disimpan per browser. Juga ada di tombol tema pada bilah atas. |
| **Port server** | `80` | 1–65535 | Port antarmuka web. Lihat di bawah. |
| **Bahasa** | Bahasa browser, jika tidak ada maka English | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Juga ada di menu pengguna di bagian bawah bilah samping. |

### Ubah port antarmuka web

1. Masukkan port baru di **Port server**.
2. Pilih **Kirim dan mulai ulang server**. Dialog menampilkan **URL baru**, misalnya `http://192.168.1.50:8080`.
3. Tunggu beberapa detik, lalu buka URL baru.

Bookmark dan tautan ke alamat lama tidak berfungsi lagi. Setelah port diubah, muncul peringatan *Port server telah diubah dari port bawaan 80.* Mulai UAVcast-Pro 6.5.3, port tetap dipertahankan saat Anda memperbarui; versi sebelumnya mengembalikannya ke 80.

## Perekaman log

UAVcast-Pro mencatat log setiap layanan secara terpisah. Unduh log saat terjadi masalah, lalu kirim ke tim dukungan.

1. Aktifkan **Mode Debug** untuk detail yang lebih lengkap. Ulangi masalahnya.
2. Di **Pilih log untuk diunduh**, biarkan **Semua log** atau pilih satu layanan.
3. Di **Pilih rentang waktu**, pilih rentang yang mencakup masalahnya (**10 menit terakhir** sampai **Sepanjang waktu**).
4. Pilih **Unduh**. Anda akan mendapatkan file zip.
5. Kirim file tersebut lewat email ke [support@uavmatrix.com](mailto:support@uavmatrix.com) beserta deskripsi singkat apa yang terjadi. Setelah itu, matikan lagi **Mode Debug**.

Unduhan menyertakan snapshot `diagnostics.txt` (pengaturan, port serial, peristiwa daya dan USB) yang mempercepat dukungan.

| Log | Mencakup |
| --- | --- |
| **Manajer Mavlink**, **Penerbit Mavlink** | Link flight controller, perutean ke stasiun darat |
| **Server kamera**, **Detektor kamera** | Pipeline video, deteksi kamera |
| **Manajer modem**, **Detektor modem** | Koneksi modem, percobaan APN |
| **Manajer VPN** | ZeroTier dan Tailscale |
| **Klien NTRIP** | Koreksi RTK |
| **Manajer DNS** | Pembaruan DNS dinamis |
| **Manajer lisensi** | Aktivasi dan pemeriksaan lisensi setiap 4 jam |
| **Pembaru aplikasi**, **Installer aplikasi** | Pembaruan dan instalasi |
| **Server API backend** | API internal |

**Hapus Semua Log** menghapus semua file log. Tindakan ini tidak bisa dibatalkan, jadi lakukan sebelum mengulangi masalah jika Anda ingin log yang bersih. Di drone, log tersimpan di `/opt/uavcast-pro/logs`.

Setiap halaman juga punya konsol **Log Aksi** yang menampilkan log langsung dari layanan halaman tersebut.

## Basis data

Semua pengaturan (stasiun darat, flight controller, kamera, modem, VPN, NTRIP, pengguna, dasbor, injektor, data lisensi) tersimpan dalam satu basis data SQLite, `/opt/uavcast-pro/uavcast.db`.

| Tindakan | Fungsinya |
| --- | --- |
| **Cadangkan basis data** | Mengunduh basis data sebagai `uavcast_backup.db`. |
| **Pulihkan basis data** | Mengunggah cadangan `.db` dan menggantikan pengaturan saat ini, termasuk pengguna. |
| **Atur ulang basis data** | Mengatur ulang stasiun darat, flight controller, kamera, VPN, dan DNS dinamis ke nilai bawaan. Pengguna, lisensi, modem, NTRIP, pengaturan rekaman, dasbor, injektor, dan pemasangan Fleet Manager tetap disimpan. Tidak bisa dibatalkan. |

Gunakan cadangan untuk menyimpan konfigurasi yang sudah terbukti berfungsi sebelum perubahan, atau untuk menyiapkan drone kedua dengan cara yang sama. Mulai ulang drone setelah memulihkan cadangan agar setiap layanan berjalan dengan pengaturan yang dipulihkan.

> **Memulihkan ke perangkat keras yang berbeda**
>
> Data lisensi dalam basis data terikat pada perangkat asalnya. Setelah memulihkan cadangan di Raspberry Pi atau kartu SD lain, aktifkan lisensi di perangkat baru. Pemulihan juga membawa pengguna dan kata sandi dari cadangan.

Source: https://docs.uavmatrix.com/id/uavcast-pro/application-settings/
