# Dua kamera: pergantian RC dan dual stream

> Hubungkan dua kamera ke UAVcast-Pro dan ganti kamera dari transmitter RC, atau stream keduanya sekaligus ke QGroundControl atau Mission Planner lewat port UDP terpisah.

UAVcast-Pro mendukung dua kamera, misalnya kamera FPV depan dan kamera bawah atau kamera gimbal. Anda bisa menggunakannya dengan dua cara:

- **Pergantian**: satu stream, dan Anda memilih kamera mana yang mengisinya, dari antarmuka web atau dari channel RC di transmitter Anda. Memakai bandwidth dan CPU satu stream.
- **Dual stream**: kedua kamera stream bersamaan, masing-masing ke port UDP sendiri, masing-masing dengan resolusi, FPS, dan bitrate sendiri. Memakai bandwidth dan CPU dua kali lipat.

Kombinasi yang didukung: CSI + USB, dua kamera USB, atau dua kamera CSI pada board dengan dua konektor kamera (Raspberry Pi 5, board carrier Compute Module).

## Tambahkan kamera kedua

1. Buka **Kamera → Pengaturan kamera**. Pastikan **KAM 1** sudah berisi kamera.
2. Pilih **Tambah Kamera** di samping KAM 1, lalu pilih kamera kedua. Kamera itu muncul di slot **KAM 2**.
3. Klik sebuah slot untuk menjadikan kamera itu yang aktif (*Klik untuk beralih ke Kamera 2*).

Dalam mode pergantian, kedua kamera memakai resolusi dan frame rate Kamera 1 (*Resolusi dan FPS dari Kamera 1 akan dipakai*). Jika Kamera 2 tidak mendukung ukuran itu, ia memakai resolusi aslinya dan diskalakan, kecuali Anda mengaktifkan **Samakan dengan resolusi Kamera 1** untuk kamera yang mendukungnya.

## Ganti kamera dari transmitter RC

**Pergantian Kamera lewat Channel RC** muncul saat dua kamera sudah diatur dan dual stream nonaktif.

1. Di transmitter Anda, tetapkan sakelar dua posisi ke channel kosong, misalnya channel 7. Periksa di Mission Planner atau di **Peta Penerbangan → Radio** bahwa channel bergerak antara sekitar 1000 dan 2000 µs.
2. Di bawah **Pergantian Kamera lewat Channel RC**, aktifkan **Aktifkan pergantian kamera lewat channel RC**.
3. Pilih **Channel RC**.
4. Geser sakelar dan perhatikan **PWM saat ini**. Di bawah 1500 memilih Kamera 1, di atas 1500 memilih Kamera 2.

![Panel kontrol kamera dengan KAM 1 terisi dan slot Tambah Kamera yang masih kosong](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Slot kamera: KAM 1 sudah dipakai dan Tambah Kamera untuk kamera kedua. Pergantian Kamera lewat Channel RC muncul setelah kedua slot terisi dan dual stream nonaktif.*

Saat pergantian RC aktif, mengklik slot kamera tidak berpengaruh: transmitter yang mengendalikan. Matikan pergantian RC untuk memilih kamera secara manual.

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan pergantian kamera lewat channel RC** | Nonaktif | Aktif, nonaktif |  |
| **Channel RC** | Channel 7 | Channel 1–18 | Dibaca dari input RC flight controller. |
| Titik pergantian | 1500 µs | tetap | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |

## Stream kedua kamera sekaligus (dual stream)

1. Dengan dua kamera sudah diatur, aktifkan **Dual stream** di halaman Kamera. Lencananya menampilkan **Keduanya langsung**.
2. Di bawah **Pengaturan per kamera**, atur resolusi, FPS, dan bitrate untuk tiap kamera.
3. Di [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/), setiap tujuan kini memiliki **Port video (Kamera 2)**. Biarkan kosong untuk memakai **Port video** + 1 (`5601`), atau masukkan port lain. Jika beberapa tujuan berada di satu komputer, beri jarak 3 pada port video mereka (`5600`, `5603` …) agar kamera 2 dan audio tidak masuk ke port tujuan lain.
4. Atur penerima video kedua di stasiun darat untuk port tersebut.

Kamera 1 dikirim ke **Port video** setiap stasiun darat (bawaan `5600`), Kamera 2 ke **Port video (Kamera 2)** (bawaan `5601`).

QGroundControl hanya menampilkan satu stream video dalam satu waktu. Untuk menonton Kamera 2, jalankan penerima kedua, misalnya instans QGroundControl kedua di port 5601, Mission Planner dengan sumber GStreamer di 5601, atau langsung GStreamer:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Perhatikan CPU dan link**
>
> Dua stream menggandakan beban encoding dan bandwidth. Pantau **Beban sistem** (*CPU hampir mencapai batasnya. Turunkan resolusi/bitrate salah satu stream, atau matikan stream kedua.*) dan pastikan total bitrate tetap jauh di bawah uplink seluler Anda. Pembagian yang umum adalah 1280x720 pada 1500 kbps untuk kamera utama dan 854x480 pada 600 kbps untuk kamera kedua.

Peta Penerbangan menampilkan satu jendela video per stream aktif. Rekaman bisa mencakup kedua kamera: lihat **Rekam kamera 2** di [Rekaman](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/).

## Pemecahan masalah

- **Kamera kedua tidak ada di daftar**: dua kamera CSI membutuhkan board dengan dua port kamera. Di Raspberry Pi, mulai ulang setelah memasang UAVcast-Pro: installer memperbesar camera memory pool (CMA) agar dua kamera bisa berjalan bersamaan.
- **Gambar Kamera 2 melar**: Kamera 2 diskalakan ke resolusi Kamera 1 dalam mode pergantian. Gunakan kamera dengan rasio aspek yang sama, atau aktifkan **Samakan dengan resolusi Kamera 1**.
- **Sakelar tidak berpengaruh**: periksa **PWM saat ini**. *Tidak ada sinyal* berarti flight controller tidak melaporkan input RC pada channel tersebut.

Source: https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/
