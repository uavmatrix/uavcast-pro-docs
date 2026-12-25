# GStreamer di macOS

> Pasang GStreamer di Mac dengan Homebrew atau paket resmi dan putar video H.264 drone UAVcast-Pro serta audio Opus dengan gst-launch-1.0, plus prompt firewall macOS.

GStreamer memutar stream video UAVcast-Pro dalam jendela dari Terminal. Gunakan untuk menguji jalur video, menonton kamera kedua di samping QGroundControl, atau mendengarkan audio. Berfungsi di Mac Apple silicon maupun Intel.

## Sebelum memulai

Di drone, tambahkan tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan alamat IP Mac ini (**System Settings → Network**; gunakan alamat VPN lewat 4G) dan nyalakan **Aktifkan Video**.

## Pasang GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Formula Homebrew menyertakan kumpulan plugin base, good, bad, ugly, dan libav, sehingga `avdec_h264` sudah tersedia.

**Paket resmi**

1. Unduh paket **runtime** macOS dari [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) lalu pasang.

2. Tambahkan ke PATH di Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Periksa pemasangan dengan `gst-launch-1.0 --version`, dan periksa decoder H.264 dengan `gst-inspect-1.0 avdec_h264` (perintah ini menampilkan detail elemen; *No such element or plugin* berarti belum ada).

## Putar video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Pertama kali, macOS meminta izin apakah `gst-launch-1.0` boleh menerima koneksi jaringan masuk. Pilih **Allow**. Jendela terbuka setelah keyframe pertama tiba; tekan **Ctrl+C** di Terminal untuk berhenti.

> **Yang seharusnya terlihat**
>
> 1. Terminal mencetak `Setting pipeline to PLAYING ...` lalu menunggu video.
> 2. Saat paket pertama tiba, `-v` mencetak baris yang berisi `caps = application/x-rtp`.
> 3. Jendela video terbuka dengan gambar kamera.
>
> Jika berhenti setelah langkah 1, tidak ada video yang sampai ke komputer ini: lihat tabel pemecahan masalah di bawah.

- **Kamera 2** pada [dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/): jalankan lagi dengan `port=5601`.
- **Latensi lebih rendah** pada link yang bagus: ganti `rtpjitterbuffer` dengan `rtpjitterbuffer latency=0`.
- Jika tidak ada jendela muncul padahal paket sudah datang, ganti `autovideosink` dengan `osxvideosink`.

## Dengarkan audio

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Jika **Format** audio diatur ke [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Audio memerlukan **Audio** dan **Kirim audio ke stasiun darat** yang aktif di halaman **Kamera** drone.

## Pemecahan masalah

| Pesan atau gejala | Solusi |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: jalankan `brew doctor`. Paket resmi: tambahkan folder `bin` framework ke PATH seperti di atas. |
| *no element "avdec_h264"* | Plugin libav tidak ada. Pasang ulang dengan Homebrew, atau pasang paket runtime resmi yang lengkap. |
| Berjalan, tetapi tidak ada jendela | Tidak ada yang masuk. Periksa IP tujuan, **Aktifkan Video**, dan pastikan Anda mengizinkan koneksi masuk (**System Settings → Network → Firewall → Options**). |
| Error bind saat memulai | QGroundControl atau GStreamer lain sudah memakai port. Tutup program itu. |

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/
