# GStreamer pada Windows

> Pasang GStreamer pada Windows (MSVC 64-bit, Complete), tambahkan ke PATH dan mainkan video H.264 UAVcast-Pro serta audio Opus dengan gst-launch-1.0 dalam PowerShell atau cmd. Tembok api dan pembetulan.

GStreamer memainkan strim video UAVcast-Pro dalam tetingkapnya sendiri, tanpa program stesen darat. Gunakannya untuk menguji sama ada video sampai ke PC, untuk menonton kamera kedua di sebelah Mission Planner atau QGroundControl, atau untuk mendengar trek audio. Ia mengambil masa kira-kira lima minit untuk disediakan.

## Sebelum anda mula

Pada dron, tambah destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan alamat IP PC ini (`ipconfig` menunjukkannya; gunakan alamat VPN melalui 4G) dan **Dayakan Video** dihidupkan.

## Langkah 1: Pasang GStreamer

1. Pergi ke [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) dan muat turun pemasang **runtime** Windows untuk **MSVC 64-bit** (bukan pemasang pembangunan, dan bukan MinGW).
2. Jalankan pemasang dan pilih **Complete** apabila diminta jenis pemasangan.
3. Catat folder pemasangan. Pemasang baharu menggunakan `C:\Program Files\gstreamer\1.0\msvc_x86_64`, yang lama `C:\gstreamer\1.0\msvc_x86_64`.

> **Pilih Complete, bukan Typical**
>
> Pemasangan **Typical** tidak menyertakan penyahkod H.264 (`avdec_h264`). Arahan di bawah kemudian gagal dengan *no element "avdec_h264"*. Jalankan pemasang semula dan pilih **Complete**.

## Langkah 2: Tambahkan GStreamer ke PATH

Supaya anda boleh menjalankan `gst-launch-1.0` dari mana-mana folder, tambahkan folder `bin` GStreamer ke PATH pengguna anda. Dalam PowerShell (tidak perlu hak pentadbir), dengan folder pemasangan anda:

```powershell
$bin = "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"
$userPath = [Environment]::GetEnvironmentVariable("Path", "User")
[Environment]::SetEnvironmentVariable("Path", "$userPath;$bin", "User")
```

Tutup dan buka semula terminal, kemudian semak:

```powershell
gst-launch-1.0 --version
```

Atau gunakan tetapan Windows: cari **Edit environment variables for your account**, pilih **Path** → **Edit** → **New**, dan tampal folder `bin`.

## Langkah 3: Mainkan video

**PowerShell**

```powershell
gst-launch-1.0 -v udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Kekalkan petikan tunggal di sekeliling `caps=…`: tanpanya PowerShell memecahkan nilai pada koma.

**Command Prompt (cmd)**

```bat
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Tetingkap dibuka sebaik sahaja bingkai kunci pertama tiba. Tutupnya, atau tekan **Ctrl+C** dalam terminal, untuk berhenti.

> **Apa yang anda patut lihat**
>
> 1. Terminal mencetak `Setting pipeline to PLAYING ...` dan menunggu video.
> 2. Apabila paket pertama tiba, `-v` mencetak baris yang mengandungi `caps = application/x-rtp`.
> 3. Tetingkap video dibuka dengan gambar kamera.
>
> Jika ia berhenti selepas langkah 1, tiada video sampai ke komputer ini: lihat jadual penyelesaian masalah di bawah.

Untuk kamera 2 dalam [strim berganda](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/), jalankan arahan yang sama dalam terminal kedua dengan `port=5601`.

### Varian kependaman lebih rendah

Pada pautan yang baik, kurangkan lengah penimbal jitter:

```powershell
gst-launch-1.0 udpsrc port=5600 'caps=application/x-rtp,media=video,clock-rate=90000,encoding-name=H264,payload=96' ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Pada 4G, kekalkan penimbal jitter lalai (arahan pertama); ia menyembunyikan paket yang lewat.

### Pintasan klik dua kali

Simpan ini sebagai `uavcast-video.cmd` pada desktop dan klik dua kali padanya:

```bat
@echo off
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
pause
```

Jika GStreamer tidak ada dalam PATH, tambahkan `cd /d "C:\Program Files\gstreamer\1.0\msvc_x86_64\bin"` sebagai baris kedua.

## Dengar audio

Hidupkan **Audio** dan **Hantar audio ke stesen darat** pada halaman **Kamera** dron. Audio tiba pada Port Video + 2:

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,encoding-name=OPUS,clock-rate=48000,payload=97' ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Dengan **Format** audio ditetapkan kepada [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac):

```powershell
gst-launch-1.0 udpsrc port=5602 'caps=application/x-rtp,media=audio,clock-rate=48000,encoding-name=MPEG4-GENERIC,payload=98,mode=(string)AAC-hbr,sizelength=(string)13,indexlength=(string)3,indexdeltalength=(string)3,config=(string)1190' ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Benarkan melalui tembok api

Kali pertama `gst-launch-1.0` mendengar, Windows bertanya sama ada hendak membenarkannya. Tandakan **Private** dan **Public** (adapter VPN selalunya Public). Untuk membuka port bagi mana-mana program, dalam PowerShell pentadbir:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro video and audio" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Penyelesaian masalah

| Mesej atau gejala | Penyelesaian |
| --- | --- |
| *'gst-launch-1.0' is not recognized…* | GStreamer tiada dalam PATH. Buat langkah 2 dan buka terminal baharu, atau jalankannya dari folder `bin`. |
| *WARNING: erroneous pipeline: no element "avdec_h264"* | Pemasangan Typical. Pasang semula dengan **Complete**. |
| *no element "rtph264depay"* atau *"udpsrc"* | Punca sama: set plugin tidak dipasang. Pasang semula dengan **Complete**. |
| Berjalan, tetapi tiada tetingkap dibuka | Tiada apa yang tiba. Semak IP destinasi pada dron (IP VPN melalui 4G), **Dayakan Video**, kamera, dan tembok api. Dengan `-v`, baris yang mengandungi `caps = application/x-rtp` muncul apabila paket tiba. |
| *Could not get/set settings from/on resource* atau ralat bind | Program lain (Mission Planner, QGroundControl, GStreamer kedua) sudah mendengar pada port itu. Tutupnya. |
| Gambar kabur kelabu atau beku | Kehilangan paket. Turunkan kadar bit pada dron dan tetapkan **Kadar Pemulihan Strim** kepada 15–30 bingkai. |
| *erroneous pipeline: could not parse caps* dalam PowerShell | Petikan di sekeliling `caps=…` hilang atau petikan berganda dengan ruang. Gunakan arahan PowerShell tepat seperti yang ditunjukkan. |

Linux atau Mac? Lihat [GStreamer pada Linux](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/) atau [GStreamer pada macOS](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/
