# Dua kamera: pergantian RC atau dual stream

> Hubungkan dua kamera ke UAVcast-Pro dan ganti kamera dari transmitter RC, atau alirkan keduanya sekaligus dengan dual stream. Pengaturan, port, dan CPU.

UAVcast-Pro mendukung dua kamera, misalnya kamera depan dan kamera bawah atau kamera zoom. Anda memilih salah satu dari dua mode:

|  | **Pergantian** (bawaan) | **Dual stream** |
| --- | --- | --- |
| Yang diterima stasiun darat | Satu stream video, menampilkan kamera 1 atau kamera 2 | Dua stream video sekaligus |
| Cara memilih | Lencana kamera di antarmuka web, atau channel RC | Keduanya selalu langsung |
| Port | **Port video** | Kamera 1 di **Port video**, kamera 2 di **Port video (Kamera 2)** (bawaan: Port video + 1) |
| CPU dan bandwidth | Satu encoding | Dua encoding, uplink sekitar dua kali lipat |

## 1. Tambahkan kamera kedua

1. Hubungkan kedua kamera. Dua kamera CSI di Pi 5, satu CSI dan satu USB, atau dua kamera USB, semuanya bisa dipakai.
2. Buka **Kamera → Pengaturan kamera**. Slot kamera menampilkan **KAM 1** dan **KAM 2**.
3. Klik **Tambah Kamera** pada slot kedua lalu pilih kameranya.
4. **Resolusi dan FPS dari Kamera 1 akan dipakai** pada mode pergantian. Jika kamera 2 mendukung resolusi kamera 1, aktifkan **Samakan dengan resolusi Kamera 1**; jika tidak, kamera 2 memakai resolusinya sendiri dan diskalakan agar sama.

Jika kamera tidak ada di daftar, lihat [Kamera tidak terdeteksi](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/).

## 2a. Ganti kamera dari transmitter Anda

1. Di bawah **Pergantian Kamera lewat Channel RC**, aktifkan **Aktifkan pergantian kamera lewat channel RC**.
2. Pilih channel yang kosong di **Channel RC**. Bawaannya channel 7.
3. Petakan saklar dua posisi di transmitter ke channel itu.
4. Geser saklarnya dan perhatikan **PWM saat ini**: di bawah 1500 µs memilih kamera 1, di atas 1500 µs memilih kamera 2.

![Panel kontrol kamera dengan Aktifkan kamera? diatur ke Ya, KAM 1 terisi, dan slot Tambah Kamera yang kosong](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Panel kontrol kamera dengan satu kamera. Panel Pergantian Kamera lewat Channel RC muncul di bawahnya hanya setelah KAM 2 ditambahkan dan dual stream mati.*

Selama pergantian RC aktif, lencana kamera di antarmuka web tidak mengganti kamera. Matikan pergantian RC untuk memilih kamera secara manual lagi.

## 2b. Alirkan kedua kamera sekaligus

1. Aktifkan **Dual stream**. Lencananya menampilkan **Keduanya langsung**.
2. Setiap kamera sekarang punya resolusi, FPS, dan bitrate sendiri di bawah **Pengaturan per kamera**.
3. Buka **Stasiun Darat**. Setiap tujuan sekarang menampilkan **Port video (Kamera 2)**. Kosongkan untuk memakai **Port video** + 1 (5601), atau masukkan port.
4. Di stasiun darat, terima stream kedua di port itu, misalnya dengan sumber video QGroundControl kedua atau jendela GStreamer: lihat [Stasiun darat & video](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/#set-up-the-receiving-side) untuk QGroundControl, Mission Planner, dan GStreamer di setiap OS.

> **Perhatikan CPU**
>
> UAVcast-Pro melakukan encoding video secara perangkat lunak. Dengan dua stream, pantau **Beban sistem**. Jika tertulis **CPU hampir mencapai batasnya**, turunkan resolusi atau bitrate salah satu stream, atau matikan stream kedua. Raspberry Pi 4 atau 5 direkomendasikan untuk dual stream.

**Peta Penerbangan** menampilkan satu jendela video untuk setiap stream aktif. Anda bisa menyembunyikannya sebagai tab di bagian bawah peta.

## Perencanaan port

Saat dual stream aktif, setiap tujuan memakai dua port video, dan audio (jika **Kirim audio ke stasiun darat** aktif) memakai port video + 2. Jika Anda menambah tujuan di komputer yang sama, beri jarak port video minimal tiga, misalnya 5600 dan 5610.

## Merekam kedua kamera

Di **Kamera → Rekaman → Pengaturan**, **Rekam kamera 2** hanya berfungsi saat dual stream aktif. Lihat [Rekam penerbangan dan tinjau ulang](https://docs.uavmatrix.com/id/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/id/guides/dual-camera-rc-switching/
