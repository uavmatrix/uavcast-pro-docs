# GStreamer pada Linux

> Pasang GStreamer pada Ubuntu, Debian atau Fedora dan mainkan video H.264 dron UAVcast-Pro serta audio Opus dengan gst-launch-1.0, termasuk kamera kedua, kependaman rendah dan ufw.

GStreamer memainkan strim video UAVcast-Pro dalam tetingkap dengan satu arahan. Gunakannya untuk menguji laluan video, menonton kamera kedua, atau mendengar audio. Berfungsi pada mana-mana Linux desktop, termasuk Raspberry Pi yang digunakan sebagai stesen darat.

## Sebelum anda mula

Pada dron, tambah destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan alamat IP komputer ini (`ip -4 addr`; gunakan alamat VPN melalui 4G) dan **Dayakan Video** dihidupkan.

## Pasang GStreamer

**Ubuntu / Debian / Raspberry Pi OS**

```bash
sudo apt update
sudo apt install gstreamer1.0-tools gstreamer1.0-plugins-good gstreamer1.0-plugins-bad gstreamer1.0-libav
```

`gstreamer1.0-libav` menyediakan penyahkod H.264 (`avdec_h264`). Tanpanya, arahan di bawah gagal.

**Fedora**

```bash
sudo dnf install gstreamer1 gstreamer1-plugins-good gstreamer1-plugins-bad-free gstreamer1-plugin-libav
```

Repositori Fedora sendiri tidak menyertakan kebanyakan sokongan H.264 atas sebab paten, jadi `avdec_h264` mungkin masih hilang selepas ini. Jika semakan di bawah gagal, dayakan [RPM Fusion](https://rpmfusion.org/) dan ikuti panduan multimedianya untuk mendapatkan pustaka codec yang lengkap.

Semak bahawa penyahkod H.264 ada:

```bash
gst-inspect-1.0 avdec_h264
```

Ia mencetak butiran elemen itu. *No such element or plugin* bermakna penyahkod hilang.

## Mainkan video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Tetingkap dibuka sebaik sahaja bingkai kunci pertama tiba. Tekan **Ctrl+C** untuk berhenti.

> **Apa yang anda patut lihat**
>
> 1. Terminal mencetak `Setting pipeline to PLAYING ...` dan menunggu video.
> 2. Apabila paket pertama tiba, `-v` mencetak baris yang mengandungi `caps = application/x-rtp`.
> 3. Tetingkap video dibuka dengan gambar kamera.
>
> Jika ia berhenti selepas langkah 1, tiada video sampai ke komputer ini: lihat jadual penyelesaian masalah di bawah.

- **Kamera 2** dalam [strim berganda](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/): jalankan semula dengan `port=5601`.
- **Kependaman lebih rendah** pada pautan yang baik: gantikan `rtpjitterbuffer` dengan `rtpjitterbuffer latency=0`. Kekalkan lalai pada 4G.

## Dengar audio

Dengan **Hantar audio ke stesen darat** dihidupkan, audio tiba pada Port Video + 2:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Dengan **Format** audio ditetapkan kepada [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

## Tembok api

Kebanyakan taburan desktop tidak menyekat UDP masuk. Jika `ufw` aktif:

```bash
sudo ufw allow 5600:5602/udp
sudo ufw allow 14550/udp
```

## Penyelesaian masalah

| Mesej atau gejala | Penyelesaian |
| --- | --- |
| *no element "avdec_h264"* | Pasang `gstreamer1.0-libav`. |
| *no element "rtph264depay"* | Pasang `gstreamer1.0-plugins-good`. |
| Berjalan, tetapi tiada tetingkap | Tiada apa yang tiba. Semak IP destinasi pada dron, **Dayakan Video**, dan tembok api. `sudo tcpdump -ni any udp port 5600` menunjukkan sama ada paket sampai ke komputer. |
| Ralat bind semasa mula | Program lain (QGroundControl, GStreamer lain) mendengar pada port itu. Tutupnya. |
| Tetingkap dibuka, gambar kabur kelabu | Kehilangan paket. Turunkan kadar bit pada dron dan tetapkan **Kadar Pemulihan Strim** kepada 15–30 bingkai. |

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/
