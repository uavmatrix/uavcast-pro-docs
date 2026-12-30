# Audio

> Tambahkan suara dari mikrofon USB atau mikrofon bawaan webcam ke pratinjau langsung UAVcast-Pro, dan kirim ke stasiun darat sebagai RTP Opus atau AAC di Port video + 2.

UAVcast-Pro bisa menambahkan suara dari mikrofon USB atau mikrofon bawaan kamera USB. Audio dikodekan sebagai Opus atau AAC, yang membutuhkan sedikit CPU dan bandwidth. Audio selalu diputar di pratinjau langsung, dan Anda juga bisa mengirimkannya ke stasiun darat sebagai aliran RTP terpisah. Anda menemukannya di kartu **Audio** pada **Kamera → Pengaturan kamera**.

## Nyalakan audio

1. Colokkan mikrofon USB, atau gunakan webcam dengan mikrofon bawaan.
2. Di **Kamera → Pengaturan kamera**, aktifkan **Audio**.
3. Biarkan **Perangkat audio** pada **Auto (mikrofon kamera jika ada)**, atau pilih perangkat. Gunakan **Nada uji (tanpa perlu mikrofon)** untuk menguji jalur audio tanpa mikrofon.
4. Perhatikan indikatornya. **Audio langsung** dengan meter level yang bergerak berarti suara sedang ditangkap.
5. Di **Pratinjau langsung**, aktifkan suara pada pemutar. Browser memulai pratinjau dalam keadaan senyap.

![Kartu Audio di halaman Kamera dengan sakelar Audio nonaktif dan status Audio mati](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Audio, dalam keadaan mati. Aktifkan untuk memilih mikrofon dan bitrate.*

Mikrofon yang gagal tidak pernah menghentikan video. Sebagai gantinya, indikator menampilkan **Galat audio** beserta alasannya.

## Kirim audio ke stasiun darat

Aktifkan **Kirim audio ke stasiun darat**. UAVcast-Pro kemudian mengirim aliran RTP terpisah ke setiap stasiun darat yang menerima video, pada **Port video + 2** tujuan tersebut. Dengan port video bawaan, port itu adalah `5602`. Karena itu, dua tujuan di komputer yang sama membutuhkan port video yang berjarak minimal 3, misalnya `5600` dan `5603`.

QGroundControl dan Mission Planner mengabaikan audio. Putar dengan GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Aliran ini berupa Opus 48 kHz, dengan RTP payload type 97. VLC bisa memutarnya memakai file SDP yang menjelaskan nilai-nilai tersebut.

## Pilih Opus atau AAC

> **catatan**
>
> **Format** membutuhkan UAVcast-Pro v6.6.5 atau yang lebih baru.

**Format** menentukan cara suara dikodekan. Biarkan **Opus** kecuali penerimanya tidak mendukung Opus. Banyak server streaming tidak mendukungnya, dan dalam kasus itu, pilih **AAC**. AAC menambah sedikit lebih banyak penundaan.

Server streaming dan perekam menerima gambar dan suara dalam satu aliran saat mereka [mengambilnya lewat RTSP](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Perintah ini meneruskan video H.264 dan suara AAC ke server RTMP tanpa mengodekannya ulang:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Dengan **Kirim audio ke stasiun darat** aktif, AAC dikirim ke port yang sama dengan Opus, dengan payload type 98. Putar dengan GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Ini berupa AAC-LC 48 kHz stereo, dikirim sebagai `mpeg4-generic` (RFC 3640). Baris SDP yang sesuai ada di [halaman VLC](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/vlc-and-rtsp/).

- MavCraft memutar kedua format. Perbarui dulu: versi lama tidak mengenali AAC melalui UDP atau link langsung.
- **Pratinjau langsung** di halaman Kamera punya suara untuk kedua format. Browser tidak bisa memutar AAC lewat WebRTC, jadi halaman server media sendiri di port 8889 senyap jika memakai AAC.

## Referensi pengaturan

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Audio** | Nonaktif | Aktif, nonaktif | Mengubah pengaturan audio apa pun akan memulai ulang layanan kamera. |
| **Perangkat audio** | **Auto (mikrofon kamera jika ada)** | Auto, perangkat penangkap yang terdeteksi, **Nada uji (tanpa perlu mikrofon)** | Perangkat tersimpan yang sudah dicabut tampil sebagai *(tidak terhubung)*. |
| **Format** | **Opus** | Opus, AAC | AAC untuk server streaming dan pemutar yang tidak mendukung Opus. Membutuhkan v6.6.5 atau yang lebih baru. |
| **Bitrate** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps sudah cukup untuk ucapan dan derau mesin. |
| **Kirim audio ke stasiun darat** | Nonaktif | Aktif, nonaktif | RTP (Opus atau AAC) ke Port video + 2 pada setiap tujuan dengan video aktif. |

## Pemecahan masalah

- *Tidak ada perangkat penangkap audio yang ditemukan*: colokkan mikrofon USB atau kamera dengan mikrofon bawaan. Di drone, `arecord -l` menampilkan daftar perangkat penangkap.
- **Tidak ada sinyal**: perangkat terbuka tetapi senyap. Periksa sakelar bisu pada mikrofon, atau coba **Nada uji**.
- Audio ada di pratinjau tetapi tidak di stasiun darat: pastikan **Kirim audio ke stasiun darat** aktif, tujuannya punya **Aktifkan Video** yang aktif, dan penerima Anda mendengarkan di Port video + 2 serta sesuai dengan **Format** yang dipilih.

Source: https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/
