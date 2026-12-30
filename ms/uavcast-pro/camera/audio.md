# Audio

> Tambah bunyi daripada mikrofon USB atau mikrofon terbina dalam webcam ke pratonton langsung UAVcast-Pro, dan hantarkannya ke stesen darat sebagai Opus atau AAC melalui RTP pada Port Video + 2.

UAVcast-Pro boleh menambah bunyi daripada mikrofon USB atau mikrofon terbina dalam kamera USB. Audio dikodkan sebagai Opus atau AAC, yang menggunakan sedikit CPU dan lebar jalur. Audio sentiasa dimainkan dalam pratonton langsung, dan anda juga boleh menghantarnya ke stesen darat sebagai strim RTP berasingan. Cari kad **Audio** pada **Kamera → Tetapan kamera**.

## Hidupkan audio

1. Pasang mikrofon USB, atau gunakan webcam dengan mikrofon terbina dalam.
2. Pada **Kamera → Tetapan kamera**, hidupkan **Audio**.
3. Biarkan **Peranti audio** pada **Automatik (mikrofon kamera jika ada)**, atau pilih peranti. Gunakan **Nada ujian (tiada mikrofon diperlukan)** untuk menguji laluan tanpa mikrofon.
4. Perhatikan penunjuknya. **Audio langsung** dengan meter aras yang bergerak bermakna bunyi sedang dirakam.
5. Dalam **Pratonton langsung**, nyahbisukan pemain. Pelayar memulakan pratonton dalam keadaan bisu.

![Kad Audio pada halaman Kamera dengan suis Audio dimatikan dan status Audio mati](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--audio.webp)

*Kamera → Audio, dimatikan. Hidupkan untuk memilih mikrofon dan kadar bit.*

Mikrofon yang gagal tidak sekali-kali mengganggu video. Penunjuk akan memaparkan **Ralat audio** beserta sebabnya.

## Hantar audio ke stesen darat

Hidupkan **Hantar audio ke stesen darat**. UAVcast-Pro kemudian menghantar strim RTP berasingan kepada setiap stesen darat yang menerima video, pada **Port Video + 2** destinasi itu. Dengan port video lalai, ia ialah `5602`. Oleh itu, dua destinasi pada komputer yang sama memerlukan port video yang berjarak sekurang-kurangnya 3, contohnya `5600` dan `5603`.

QGroundControl dan Mission Planner mengabaikan audio. Mainkannya dengan GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)OPUS, payload=(int)97" ! rtpopusdepay ! opusdec ! audioconvert ! autoaudiosink
```

Strim ini ialah Opus pada 48 kHz, jenis muatan RTP 97. VLC boleh memainkannya dengan fail SDP yang menerangkan nilai-nilai tersebut.

## Pilih Opus atau AAC

> **nota**
>
> Tetapan **Format** memerlukan UAVcast-Pro v6.6.5 atau yang lebih baru.

**Format** menentukan cara bunyi dikodkan. Kekalkan **Opus** melainkan penerima anda tidak menyokong Opus. Ramai pelayan penstriman tidak menyokongnya, dan dalam keadaan itu, pilih **AAC**. Ia menambah sedikit lengah.

Pelayan penstriman dan perakam mendapat gambar dan bunyi dalam satu strim apabila mereka [menarik strim melalui RTSP](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/vlc-and-rtsp/#pull-the-video-from-the-drone-over-rtsp). Cara ini menghantar video H.264 dan bunyi AAC ke pelayan RTMP tanpa dikodkan semula:

```bash
ffmpeg -rtsp_transport tcp -i rtsp://<drone-ip>:8554/camera -c copy -f flv rtmp://<server>/<path>
```

Dengan **Hantar audio ke stesen darat** dihidupkan, AAC dihantar ke port yang sama dengan Opus, dengan jenis muatan 98. Mainkannya dengan GStreamer:

```bash
gst-launch-1.0 udpsrc port=5602 caps="application/x-rtp, media=(string)audio, clock-rate=(int)48000, encoding-name=(string)MPEG4-GENERIC, payload=(int)98, mode=(string)AAC-hbr, sizelength=(string)13, indexlength=(string)3, indexdeltalength=(string)3, config=(string)1190" ! rtpjitterbuffer ! rtpmp4gdepay ! decodebin ! audioconvert ! autoaudiosink
```

Ia ialah AAC-LC pada 48 kHz secara stereo, dihantar sebagai `mpeg4-generic` (RFC 3640). Baris SDP yang sepadan terdapat pada [halaman VLC](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/vlc-and-rtsp/).

- MavCraft memainkan kedua-dua format. Kemas kini dahulu: versi lama tidak mengenali AAC melalui UDP atau pautan terus.
- **Pratonton langsung** pada halaman Kamera mempunyai bunyi bagi kedua-dua format. Pelayar tidak boleh memainkan AAC melalui WebRTC, jadi halaman pelayan media sendiri pada port 8889 senyap dengan AAC.

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Audio** | Mati | Hidup, mati | Menukar mana-mana tetapan audio akan memulakan semula perkhidmatan kamera. |
| **Peranti audio** | **Automatik (mikrofon kamera jika ada)** | Automatik, peranti rakaman yang dikesan, **Nada ujian (tiada mikrofon diperlukan)** | Peranti tersimpan yang dicabut dipaparkan sebagai *(tidak bersambung)*. |
| **Format** | **Opus** | Opus, AAC | AAC untuk pelayan penstriman dan pemain yang tidak menyokong Opus. Memerlukan v6.6.5 atau yang lebih baru. |
| **Kadar bit** | `64 kbps` | 24, 32, 48, 64, 96, 128 kbps | 32–64 kbps sudah memadai untuk pertuturan dan bunyi enjin. |
| **Hantar audio ke stesen darat** | Mati | Hidup, mati | RTP (Opus atau AAC) ke Port Video + 2 pada setiap destinasi yang mempunyai **Dayakan Video** dihidupkan. |

## Penyelesaian masalah

- *Tiada peranti rakaman audio dijumpai*: pasang mikrofon USB atau kamera dengan mikrofon terbina dalam. Pada drone, `arecord -l` menyenaraikan peranti rakaman.
- **Tiada isyarat**: peranti sudah dibuka tetapi senyap. Semak suis bisu pada mikrofon, atau cuba **Nada ujian**.
- Audio ada dalam pratonton tetapi tiada di stesen darat: pastikan **Hantar audio ke stesen darat** dihidupkan, destinasi itu mempunyai **Dayakan Video** dihidupkan, dan penerima anda mendengar pada Port Video + 2 serta menjangka **Format** yang dipilih.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/
