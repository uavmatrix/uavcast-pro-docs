# GStreamer pada macOS

> Pasang GStreamer pada Mac dengan Homebrew atau pakej rasmi dan mainkan video H.264 dron UAVcast-Pro serta audio Opus dengan gst-launch-1.0, termasuk gesaan tembok api macOS.

GStreamer memainkan strim video UAVcast-Pro dalam tetingkap dari Terminal. Gunakannya untuk menguji laluan video, menonton kamera kedua di sebelah QGroundControl, atau mendengar audio. Berfungsi pada Mac Apple silicon dan Intel.

## Sebelum anda mula

Pada dron, tambah destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan alamat IP Mac ini (**System Settings → Network**; gunakan alamat VPN melalui 4G) dan **Dayakan Video** dihidupkan.

## Pasang GStreamer

**Homebrew**

```bash
brew install gstreamer
```

Formula Homebrew menyertakan set plugin base, good, bad, ugly dan libav, jadi `avdec_h264` ada.

**Pakej rasmi**

1. Muat turun pakej **runtime** macOS dari [gstreamer.freedesktop.org/download](https://gstreamer.freedesktop.org/download/) dan pasangnya.

2. Tambahkannya ke PATH anda dalam Terminal:

   ```bash
   echo 'export PATH="/Library/Frameworks/GStreamer.framework/Versions/1.0/bin:$PATH"' >> ~/.zshrc
   source ~/.zshrc
   ```

Semak pemasangan dengan `gst-launch-1.0 --version`, dan semak penyahkod H.264 dengan `gst-inspect-1.0 avdec_h264` (ia mencetak butiran elemen; *No such element or plugin* bermakna ia hilang).

## Mainkan video

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264, payload=(int)96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

Kali pertama, macOS bertanya sama ada `gst-launch-1.0` dibenarkan menerima sambungan rangkaian masuk. Pilih **Allow**. Tetingkap dibuka sebaik sahaja bingkai kunci pertama tiba; tekan **Ctrl+C** dalam Terminal untuk berhenti.

> **Apa yang anda patut lihat**
>
> 1. Terminal mencetak `Setting pipeline to PLAYING ...` dan menunggu video.
> 2. Apabila paket pertama tiba, `-v` mencetak baris yang mengandungi `caps = application/x-rtp`.
> 3. Tetingkap video dibuka dengan gambar kamera.
>
> Jika ia berhenti selepas langkah 1, tiada video sampai ke komputer ini: lihat jadual penyelesaian masalah di bawah.

- **Kamera 2** dalam [strim berganda](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/): jalankan semula dengan `port=5601`.
- **Kependaman lebih rendah** pada pautan yang baik: gantikan `rtpjitterbuffer` dengan `rtpjitterbuffer latency=0`.
- Jika tiada tetingkap muncul walaupun paket tiba, gantikan `autovideosink` dengan `osxvideosink`.

## Dengar audio

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpjitterbuffer ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Dengan **Format** audio ditetapkan kepada [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac):

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Audio memerlukan **Audio** dan **Hantar audio ke stesen darat** dihidupkan pada halaman **Kamera** dron.

## Penyelesaian masalah

| Mesej atau gejala | Penyelesaian |
| --- | --- |
| *command not found: gst-launch-1.0* | Homebrew: jalankan `brew doctor`. Pakej rasmi: tambahkan folder `bin` rangka kerja ke PATH seperti yang ditunjukkan di atas. |
| *no element "avdec_h264"* | Plugin libav hilang. Pasang semula dengan Homebrew, atau pasang pakej runtime rasmi yang lengkap. |
| Berjalan, tetapi tiada tetingkap | Tiada apa yang tiba. Semak IP destinasi, **Dayakan Video**, dan pastikan anda membenarkan sambungan masuk (**System Settings → Network → Firewall → Options**). |
| Ralat bind semasa mula | QGroundControl atau GStreamer lain sudah menggunakan port itu. Tutupnya. |

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/
