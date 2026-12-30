# Tidak ada heartbeat MAVLink dari flight controller

> UAVcast-Pro menampilkan Tanpa heartbeat atau Menunggu perangkat? Periksa kabel USB, pengkabelan TELEM, protokol SERIAL dan baud rate, lalu gunakan Deteksi otomatis.

Halaman **Flight controller → Koneksi** menampilkan **Tanpa heartbeat**, **Menunggu perangkat**, **Mendeteksi baud rate**, atau **Mencari**, dan baris **Flight controller** di dasbor tidak pernah berubah hijau. UAVcast-Pro belum bisa mendengar flight controller.

Halaman ini memiliki **Pemeriksaan koneksi** yang berjalan langsung: ia menguji setiap langkah sekali per detik dan menjelaskan masalah pertama yang ditemukannya. Baca itu dulu, biasanya lebih cepat daripada panduan ini.

![Kartu Pemeriksaan koneksi dengan empat baris: flight controller terpasang, data flight controller yang terbaca, flight controller merespons, dan mengirim ke stasiun darat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Pemeriksaan koneksi pada link yang berfungsi: keempat langkah lulus. Saat link gagal, langkah pertama yang gagal akan ditandai dan dijelaskan.*

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Menunggu perangkat, atau Flight controller terpasang: Tidak terdeteksi | Tidak ada kabel data, atau board tidak mendapat daya | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Sinyal ada di kabel, tetapi tidak ada data yang terbaca | Baud rate salah, TX/RX tertukar, atau port tidak diatur ke MAVLink | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Data yang terbaca menampilkan % rusak yang tinggi | Kabel longgar atau panjang, ground hilang, atau gangguan listrik | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port menampilkan sedang dipakai program lain | Ada program lain yang memegang port serial | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Status Mati atau Berhenti | Link dimatikan | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Cek 1: Apakah flight controller terlihat sama sekali?

**Lewat USB:**

1. Pastikan flight controller mendapat daya dan kabel USB-nya terhubung ke komputer pendamping.
2. Coba kabel lain. Banyak kabel USB hanya untuk mengisi daya dan tidak membawa data. Jika board menyala tetapi **Flight controller terpasang** menampilkan **Tidak terdeteksi**, kabelnya biasanya penyebabnya.
3. Di bawah **Jenis tautan**, pilih **USB** dan biarkan **Port** pada **Otomatis**. Otomatis akan menemukan flight controller dan mengikutinya jika nomor perangkatnya berubah.

**Lewat port TELEM (UART / Serial):**

1. Di bawah **Jenis tautan**, pilih **UART / Serial**.
2. Periksa kabelnya: flight controller **TX → RX** ke komputer pendamping, **RX → TX**, dan **GND → GND**. Kabel ground yang hilang adalah penyebab yang umum.
3. Jangan pernah memberi daya Raspberry Pi lewat port TELEM. Beri daya secara terpisah.

> **Port serial Raspberry Pi**
>
> Installer mengaktifkan UART Pi dan menghapus konsol serial dari `cmdline.txt`. Pada Pi 3, 4, atau Zero 2 W, installer juga menonaktifkan Bluetooth agar UART penuh tersedia. Jika Anda memasang ulang OS setelah UAVcast-Pro, jalankan installer lagi.

## Cek 2: Cocokkan pengaturan port di flight controller

Pada port TELEM, flight controller harus berbicara MAVLink dengan kecepatan yang didengarkan UAVcast-Pro. Koneksi USB tidak memakai baud rate.

1. Hubungkan flight controller ke Mission Planner atau QGroundControl lewat USB.
2. Buka daftar parameter lengkap dan cari port serial yang Anda kabeli: `SERIAL1` untuk TELEM1, `SERIAL2` untuk TELEM2.
3. Atur `SERIALx_PROTOCOL` ke `2` (MAVLink2). Simpan parameter, lalu mulai ulang flight controller.
4. Catat `SERIALx_BAUD`. Di UAVcast-Pro, biarkan **Baud rate** pada **Otomatis**, atau pilih nilai yang sama.

Dengan **Otomatis**, UAVcast-Pro mencoba baud 57600, 115200, 921600, 1500000, 460800, 230400, dan 500000, lalu mengingat kecepatan yang berhasil. Status menampilkan *Trying … baud (n of 7)* saat sedang mencari.

> **Biarkan UAVcast-Pro mencari untuk Anda**
>
> Tekan **Deteksi otomatis**. Ia menjeda link, mendengarkan setiap port dan baud rate, lalu menyimpan apa yang ditemukan. Proses ini bisa memakan waktu hingga satu menit. Jika melaporkan **Flight controller tidak ditemukan**, buka **Tampilkan yang sudah dicoba** untuk melihat setiap port dan kecepatan yang diuji.

## Cek 3: Data yang rusak

Jika **Data flight controller yang terbaca** menampilkan persentase *rusak*, byte datang tetapi sudah rusak. Biasanya ini karena kabel longgar atau panjang, kabel ground yang hilang, atau gangguan dari motor dan kabel daya.

- Pasang ulang konektor dan perpendek kabel.
- Jauhkan kabel sinyal dari kabel ESC dan baterai.
- Coba `SERIALx_BAUD` yang lebih rendah, misalnya 57600 atau 115200.

## Cek 4: Port sedang dipakai

Daftar **Port** menandai port yang dipegang program lain (*sedang dipakai oleh …*). Hentikan program itu, misalnya MAVProxy atau router kedua yang Anda jalankan sendiri, atau pilih port lain.

## Cek 5: Apakah link dinyalakan?

Di bagian atas halaman, **Tautan aktif** harus menyala. Jika statusnya **Tautan berhenti**, tekan **Hubungkan**. Pengaturan langsung berlaku tanpa perlu dimulai ulang.

## Masih tidak ada heartbeat?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Manajer Mavlink** dipilih. `diagnostics.txt` yang disertakan mencantumkan perangkat serial, pemakainya, serta peristiwa USB dan daya dari kernel, yang dibutuhkan tim dukungan untuk masalah link.

Jika flight controller sudah menampilkan **Terhubung** tetapi stasiun darat Anda masih menunggu, buka [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/).

Terkait: [Koneksi flight controller](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/) · [Persyaratan perangkat keras](https://docs.uavmatrix.com/id/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/
