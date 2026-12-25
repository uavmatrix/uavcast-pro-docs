# GStreamer di Windows

> Pasang GStreamer di Windows (MSVC 64-bit, Complete), tambahkan ke PATH, dan putar video H.264 serta audio Opus UAVcast-Pro dengan gst-launch-1.0 di PowerShell atau cmd. Firewall dan solusi.

GStreamer memutar stream video UAVcast-Pro di jendelanya sendiri, tanpa program stasiun darat. Gunakan untuk menguji apakah video sampai ke PC, menonton kamera kedua di samping Mission Planner atau QGroundControl, atau mendengarkan track audio. Pemasangannya sekitar lima menit.

## Sebelum memulai

Di drone, tambahkan tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan alamat IP PC ini (`ipconfig` menampilkannya; gunakan alamat VPN lewat 4G) dan nyalakan **Aktifkan Video**.

## Langkah 1: Pasang GStreamer

1. Buka [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) dan unduh installer **runtime** Windows untuk **MSVC 64-bit** (bukan installer development, dan bukan MinGW).
2. Jalankan, dan pilih **Complete** saat diminta jenis pemasangan.
3. Catat folder pemasangan. Installer baru memakai `C:\Program Files\gstreamer\1.0\msvc_x86_64`, installer lama memakai `C:\gstreamer\1.0\msvc_x86_64`.

> **Pilih Complete, bukan Typical**
>
> Pemasangan **Typical** tidak menyertakan decoder H.264 (`avdec_h264`). Perintah di bawah kemudian gagal dengan *no element "avdec_h264"*. Jalankan installer lagi dan pilih **Complete**.

## Langkah 2: Tambahkan GStreamer ke PATH

Agar `gst-launch-1.0` bisa dijalankan dari folder mana pun, tambahkan folder `bin`-nya ke PATH pengguna Anda. Di PowerShell (tidak perlu hak administrator), dengan folder pemasangan Anda:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Tutup dan buka lagi terminal, lalu periksa:

```powershell
gst-launch-1.0 --version
```

Atau gunakan pengaturan Windows: cari **Edit environment variables for your account**, pilih **Path** → **Edit** → **New**, lalu tempel folder `bin`.

## Langkah 3: Putar video

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Pertahankan tanda kutip tunggal di sekitar `caps=…`: tanpanya PowerShell memecah nilai di tanda koma.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Jendela terbuka begitu keyframe pertama tiba. Tutup jendela itu, atau tekan **Ctrl+C** di terminal, untuk berhenti.

> **Yang seharusnya terlihat**
>
> 1. Terminal mencetak `Setting pipeline to PLAYING ...` lalu menunggu video.
> 2. Saat paket pertama tiba, `-v` mencetak baris yang berisi `caps = application/x-rtp`.
> 3. Jendela video terbuka dengan gambar kamera.
>
> Jika berhenti setelah langkah 1, tidak ada video yang sampai ke komputer ini: lihat tabel pemecahan masalah di bawah.

Untuk kamera 2 pada [dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/), jalankan perintah yang sama di terminal kedua dengan `port=5601`.

### Varian latensi lebih rendah

Pada link yang bagus, kurangi penundaan jitter buffer:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Di 4G, pertahankan jitter buffer bawaan (perintah pertama); buffer ini menyembunyikan paket yang terlambat.

### Pintasan klik dua kali

Simpan ini sebagai `uavcast-video.cmd` di desktop lalu klik dua kali:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Jika GStreamer belum ada di PATH, tambahkan `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` sebagai baris kedua.

## Dengarkan audio

Nyalakan **Audio** dan **Kirim audio ke stasiun darat** di halaman **Kamera** drone. Audio tiba di Port video + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Jika **Format** audio diatur ke [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Izinkan lewat firewall

Pertama kali `gst-launch-1.0` mendengarkan, Windows meminta izin. Centang **Private** dan **Public** (adaptor VPN sering berstatus Public). Untuk membuka port bagi program apa pun, di PowerShell sebagai administrator:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Pemecahan masalah

| Pesan atau gejala | Solusi |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer belum ada di PATH. Lakukan langkah 2 dan buka terminal baru, atau jalankan dari folder `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Pemasangan Typical. Pasang ulang dengan **Complete**. |
| *no element "rtph264depay"* atau *"udpsrc"* | Penyebabnya sama: kumpulan plugin belum terpasang. Pasang ulang dengan **Complete**. |
| Berjalan, tetapi tidak ada jendela yang terbuka | Tidak ada yang masuk. Periksa IP tujuan di drone (IP VPN lewat 4G), **Aktifkan Video**, kamera, dan firewall. Dengan `-v`, baris dengan `caps = application/x-rtp` muncul begitu paket tiba. |
| *Could not get/set settings from/on resource* atau error bind | Program lain (Mission Planner, QGroundControl, GStreamer kedua) sudah mendengarkan port itu. Tutup program tersebut. |
| Gambar buram abu-abu atau membeku | Kehilangan paket. Turunkan bitrate di drone dan atur **Stream Recovery Rate** ke 15–30 frame. |
| *erroneous pipeline: could not parse caps* di PowerShell | Tanda kutip di sekitar `caps=…` hilang, atau memakai tanda kutip ganda dengan spasi. Gunakan perintah PowerShell persis seperti yang ditampilkan. |

Linux atau Mac? Lihat [GStreamer di Linux](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/) atau [GStreamer di macOS](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/
