# Hubungkan flight controller

> Hubungkan Pixhawk atau flight controller ArduPilot atau PX4 lain ke UAVcast-Pro lewat USB atau UART, dengan deteksi port dan baud rate otomatis serta pemeriksaan koneksi langsung.

UAVcast-Pro membaca MAVLink dari flight controller Anda (ArduPilot, PX4, atau autopilot MAVLink lainnya) lewat USB atau UART (port TELEM), lalu meneruskannya ke setiap stasiun darat yang Anda tambahkan. Dengan **Port** dan **Baud rate** pada **Otomatis**, yang merupakan pengaturan bawaan, aplikasi ini menemukan flight controller sendiri, mengingat pengaturan yang berhasil, dan menyambung ulang setelah mulai ulang, gangguan USB, atau daya yang baru menyala. Anda menemukannya di **Flight controller → Koneksi**.

![Halaman Koneksi flight controller dengan status Terhubung, pemeriksaan koneksi dengan empat langkah lulus, dan Inspektor MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flight controller → Koneksi dengan link USB ke Pixhawk.*

## Hubungkan lewat USB

1. Colokkan port USB flight controller ke komputer pendamping dengan kabel yang mendukung data.
2. Buka **Flight controller → Koneksi** dan pilih **USB** di bawah **Jenis tautan**.
3. Biarkan **Port** pada **Otomatis**. Koneksi USB tidak memakai baud rate.
4. Jika panel status menampilkan **Tautan berhenti**, pilih **Hubungkan**.

Dalam beberapa detik, status menampilkan **TERHUBUNG** beserta jenis kendaraan dan ID sistem, misalnya *Terhubung ke Quadrotor (system 1) pada ArduPilot fmuv2 (ttyACM0)*.

## Hubungkan lewat port TELEM (UART)

1. Sambungkan port TELEM: flight controller **TX → RX** pada komputer pendamping, **RX → TX**, dan **GND → GND**. Jangan hubungkan 5 V jika kedua board punya catu daya sendiri.
2. Di flight controller, atur port ke MAVLink 2: untuk TELEM2, itu `SERIAL2_PROTOCOL = 2`. Catat `SERIAL2_BAUD`.
3. Di UAVcast-Pro, pilih **UART / Serial** di bawah **Jenis tautan**.
4. Biarkan **Port** dan **Baud rate** pada **Otomatis**, atau pilih port (di Raspberry Pi, GPIO UART ditandai **direkomendasikan**) dan baud rate yang sesuai dengan `SERIALx_BAUD`.
5. Pilih **Hubungkan** jika link berhenti.

Perubahan langsung berlaku. Anda tidak perlu memulai ulang apa pun.

> **Baud rate otomatis**
>
> Dalam mode otomatis, UAVcast-Pro mencoba 57600, 115200, 921600, 1500000, 460800, 230400, dan 500000 baud, dimulai dari rate terakhir yang berhasil. Jika heartbeat berhenti selama 20 detik sementara data masih datang (misalnya setelah Anda mengubah `SERIALx_BAUD`), aplikasi ini mencari lagi.

## Referensi pengaturan

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Tautan aktif** | Aktif | Aktif, nonaktif | Nonaktif melepaskan port serial dan menghentikan telemetri ke semua stasiun darat. |
| **Jenis tautan** | **USB** | **USB**, **UART / Serial** | Menentukan port mana yang dicari **Otomatis**. |
| **Port** | **Otomatis** | **Otomatis**, port yang terdeteksi, **Jalur kustom…** | Otomatis lebih memilih jalur stabil `/dev/serial/by-id/…` dan mengikuti perangkat jika nomornya berubah. Jalur kustom menerima perangkat apa pun, misalnya `/dev/ttyAMA0`. Port yang dipakai program lain menampilkan *dipakai oleh …*. |
| **Baud rate** | **Otomatis** | **Otomatis** atau rate tetap | Diabaikan untuk USB. Harus sama dengan `SERIALx_BAUD` jika diatur tetap. |

## Baca panel status

| Keadaan | Arti |
| --- | --- |
| **Terhubung** | Heartbeat masuk. **Terhubung selama**, **Heartbeat terakhir**, dan **Sambung ulang otomatis** menunjukkan kondisi link. |
| **Menunggu perangkat** | Port tidak ada. Flight controller tercabut, tidak mendapat daya, atau masih booting. |
| **Mendeteksi baud rate** | Mencoba baud rate (*Mencoba 115200 baud (2 dari 7)*). |
| **Tanpa heartbeat** | Port terbuka, tetapi tidak ada MAVLink yang valid masuk: baud rate salah, TX/RX tertukar, atau port tidak diatur ke MAVLink. |
| **Menyambung ulang** | Link terputus dan kembali sendiri. |
| **Mencari** | **Deteksi otomatis** memindai setiap port dan kecepatan. Proses ini bisa memakan waktu hingga satu menit. |
| **Mati** / **Berhenti** | Link dimatikan atau dihentikan. Pilih **Hubungkan**. |

### Pemeriksaan koneksi

Kartu **Pemeriksaan koneksi**, yang diperbarui setiap detik, mengikuti data dari kabel hingga ke stasiun darat. Baris pertama yang tidak hijau adalah masalahnya:

1. **Flight controller terpasang** (USB) atau **Port serial tersedia** (UART). *Tidak terdeteksi* biasanya berarti kabel USB hanya untuk pengisian daya atau tidak ada daya.
2. **Sinyal pada kabel**: byte masuk ke port.
3. **Data flight controller yang terbaca**: byte didekode sebagai MAVLink. *% rusak* menunjukkan kabel longgar atau terlalu panjang, ground yang hilang, atau derau dari kabel daya.
4. **Flight controller merespons**: heartbeat dari kendaraan.
5. **Mengirim ke stasiun darat**: paket per detik ke setiap tujuan yang aktif, atau *Belum ada stasiun darat yang diatur*.

### Deteksi otomatis

**Deteksi otomatis** menjeda link, mendengarkan setiap port serial pada setiap baud rate, menyimpan port dan kecepatan yang ditemukan, lalu memulai link dengan keduanya. Gunakan saat Anda tidak tahu port atau baud rate yang dipakai flight controller. **Tampilkan yang sudah dicoba** menampilkan semua percobaan.

## Panel Inspektor MAVLink

Kolom kanan menampilkan keadaan kendaraan secara langsung: koneksi, **Informasi Failsafe GCS**, **Informasi Kendaraan** (jenis, pengontrol, mode terbang, armed), **Status Baterai**, **Informasi GPS**, dan data penerbangan. Jika panel menampilkan **Peringatan - Failsafe Dinonaktifkan**, flight controller tidak punya failsafe GCS. Aktifkan (`FS_GCS_ENABLE` di ArduPilot) sebelum terbang melalui link seluler.

## Keamanan: tidak ada port telemetri terbuka

UAVcast-Pro tidak menerima koneksi telemetri yang masuk. Server TCP di port 5760 yang biasanya dibuka mavlink-router sudah dimatikan, sehingga hanya stasiun darat yang Anda tambahkan di [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) yang mendapat telemetri, dan hanya selama **Aktifkan Telemetri** aktif.

> **Dari versi lama**
>
> Versi sebelumnya secara bawaan memakai `/dev/ttyACM0` pada 57600 baud dan menerima koneksi TCP di port 5760. Sejak v6.4.3, setiap perangkat beralih ke **Otomatis** sekali, dengan port dan baud lama dicoba terlebih dahulu. Sejak v6.5.0, TCP 5760 ditutup: tambahkan PC Anda sebagai stasiun darat dan sambungkan lewat UDP sebagai gantinya.

## Terkait

- [Koreksi NTRIP / RTK](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektor: kirim data sensor Anda sendiri ke MAVLink](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/)
- [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/)
- [Pemecahan masalah: tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/
