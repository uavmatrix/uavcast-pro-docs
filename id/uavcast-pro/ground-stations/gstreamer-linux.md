# GStreamer di Linux

> Pasang GStreamer di Ubuntu, Debian, atau Fedora dan putar video H.264 drone UAVcast-Pro serta audio Opus dengan gst-launch-1.0, termasuk kamera kedua, latensi rendah, dan ufw.

GStreamer memutar stream video UAVcast-Pro dalam jendela dengan satu perintah. Gunakan untuk menguji jalur video, menonton kamera kedua, atau mendengarkan audio. Berfungsi di Linux desktop mana pun, termasuk Raspberry Pi yang dipakai sebagai stasiun darat.

## Sebelum memulai

Di drone, tambahkan tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan alamat IP komputer ini (`ip -4 addr`; gunakan alamat VPN lewat 4G) dan nyalakan **Aktifkan Video**.

## Pasang GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` menyediakan decoder H.264 (`avdec_h264`). Tanpanya, perintah di bawah gagal.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Repositori Fedora sendiri tidak menyertakan sebagian besar dukungan H.264 karena alasan paten, sehingga `avdec_h264` mungkin masih belum ada setelah ini. Jika pemeriksaan di bawah gagal, aktifkan [RPM Fusion](https://rpmfusion.org/) dan ikuti panduan multimedianya untuk mendapatkan pustaka codec lengkap.

Periksa apakah decoder H.264 sudah ada:

```bash
gst-inspect-1.0 avdec_h264
```

Perintah ini menampilkan detail elemen. *No such element or plugin* berarti decoder belum ada.

## Putar video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Jendela terbuka setelah keyframe pertama tiba. Tekan **Ctrl+C** untuk berhenti.

> **Yang seharusnya terlihat**
>
> 1. Terminal mencetak `Setting pipeline to PLAYING ...` lalu menunggu video.
> 2. Saat paket pertama tiba, `-v` mencetak baris yang berisi `caps = application/x-rtp`.
> 3. Jendela video terbuka dengan gambar kamera.
>
> Jika berhenti setelah langkah 1, tidak ada video yang sampai ke komputer ini: lihat tabel pemecahan masalah di bawah.

- **Kamera 2** pada [dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/): jalankan lagi dengan `port=5601`.
- **Latensi lebih rendah** pada link yang bagus: ganti `rtpjitterbuffer` dengan `rtpjitterbuffer latency=0`. Pertahankan bawaan di 4G.

## Dengarkan audio

Saat **Kirim audio ke stasiun darat** aktif, audio tiba di Port video + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Jika **Format** audio diatur ke [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Firewall

Sebagian besar distribusi desktop tidak memblokir UDP masuk. Jika `ufw` aktif:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Pemecahan masalah

| Pesan atau gejala | Solusi |
| --- | --- |
| *no element "avdec_h264"* | Pasang `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Pasang `gstreamer1.0-plugins-good`. |
| Berjalan, tetapi tidak ada jendela | Tidak ada yang masuk. Periksa IP tujuan di drone, **Aktifkan Video**, dan firewall. `sudo tcpdump -ni any udp port 5600` menunjukkan apakah paket sampai ke komputer. |
| Error bind saat memulai | Program lain (QGroundControl, GStreamer lain) mendengarkan port itu. Tutup program tersebut. |
| Jendela terbuka, gambar buram abu-abu | Kehilangan paket. Turunkan bitrate di drone dan atur **Stream Recovery Rate** ke 15–30 frame. |

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/
