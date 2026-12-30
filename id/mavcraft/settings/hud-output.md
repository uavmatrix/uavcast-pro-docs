# Output HUD

> Pakai output HUD di MavCraft GCS untuk membagikan video dengan HUD lewat RTSP atau RTP/UDP, atau merekamnya. Contoh salin-tempel untuk OBS, VLC, ffplay, dan QGroundControl.

**Output HUD** mengirim video dengan HUD ke program lain di komputer ini atau di jaringan Anda, dan juga bisa merekamnya. Untuk streaming ke YouTube atau layanan lain di internet, gunakan [Siaran langsung](https://docs.uavmatrix.com/id/mavcraft/settings/go-live/) sebagai gantinya.

Buka tab **Video** di tepi kanan, lalu buka bagian **Output HUD**.

## Mulai

![Bagian Output HUD: Kirim Video + HUD, server RTSP aktif, port 8554, Siapa yang bisa menonton Komputer ini, alamat rtsp://127.0.0.1:8554/hud dengan tombol salin, RTP/UDP mati, Rekam mati, ukuran, frame rate, bitrate, gaya HUD, dan tombol Mulai output HUD](https://docs.uavmatrix.com/id/img/mavcraft/settings/video-hud-out.webp)

1. Pilih isi yang dikirim di kotak **Kirim**: **Video + HUD**, **HUD saja**, atau **Video saja**.

2. Nyalakan satu atau lebih jalur keluar:

   - **Server RTSP:** program lain membuka sebuah alamat. Ini yang paling mudah.
   - **RTP/UDP:** MavCraft mengirim video ke satu alamat dan port.
   - **Rekam:** menyimpan file di folder Video Anda.

3. Klik **Mulai output HUD**.

4. Salin alamatnya dengan tombol di sebelahnya, lalu tempel di program lain.

> **Siapa yang bisa menonton**
>
> **Komputer ini** menjaga alamat tetap pribadi, hanya untuk program di komputer ini. **Komputer lain** juga menampilkan alamat yang memakai alamat jaringan komputer ini. Stream tidak memakai kata sandi, jadi siapa pun yang bisa menjangkau komputer ini kemudian bisa menontonnya.

## Buka di program lain

**OBS Studio**

1. Di **Sources**, klik **+** lalu pilih **Media Source**.
2. Hapus centang **Local File**.
3. Tempel alamatnya di **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Pilih **Media › Open Network Stream** dan tempel alamatnya, atau jalankan VLC dari terminal dengan penundaan singkat:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Nyalakan **RTP/UDP** di MavCraft dan atur **Kirim ke** ke alamat dan port 5600 komputer lain, misalnya `192.168.1.30:5600`. Di QGroundControl, buka **Application Settings › Video**, atur **Source** ke **UDP h.264 Video Stream**, lalu gunakan port 5600.

Di komputer lain, ganti `127.0.0.1` dengan alamat yang ditampilkan MavCraft setelah Anda memulai output dengan **Komputer lain** dipilih.

## Rincian RTP/UDP

Stream berupa H.264 melalui RTP dengan payload type 96. VLC tidak bisa membukanya hanya dari alamat. Klik **Salin SDP untuk VLC** saat MavCraft sedang mengirim, simpan teksnya sebagai `hud.sdp`, lalu buka file itu di VLC.

Contoh GStreamer untuk sisi penerima:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Yang perlu diketahui

- **Video saja** meneruskan stream kamera tanpa mengodekannya ulang. Ia memerlukan stream RTSP atau RTP/UDP di tampilan utama.
- Output HUD dan [Siaran langsung](https://docs.uavmatrix.com/id/mavcraft/settings/go-live/) bisa berjalan bersamaan.
- Badge **OUT** di video utama menunjukkan bahwa output sedang menyala.
- Rekaman memakai format dan batas ukuran di [Video › Penyimpanan video lokal](https://docs.uavmatrix.com/id/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/id/mavcraft/settings/hud-output/
