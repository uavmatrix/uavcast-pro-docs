# Output HUD

> Guna Output HUD dalam MavCraft GCS untuk berkongsi video dengan HUD melalui RTSP atau RTP/UDP, atau merakamnya. Contoh salin-tampal untuk OBS, VLC, ffplay dan QGroundControl.

**Output HUD** menghantar video dengan HUD ke program lain di komputer ini atau di rangkaian anda, dan boleh merakamnya. Untuk strim ke YouTube atau perkhidmatan lain di internet, gunakan [Siaran langsung](https://docs.uavmatrix.com/ms/mavcraft/settings/go-live/) sebaliknya.

Buka tab **Video** di tepi kanan dan buka bahagian **Output HUD**.

## Mulakannya

![Bahagian Output HUD: Hantar Video + HUD, Pelayan RTSP dihidupkan, port 8554, Siapa boleh menonton Komputer ini, pautan rtsp://127.0.0.1:8554/hud dengan butang salin, RTP/UDP dimatikan, Rakam dimatikan, saiz, kadar bingkai, kadar bit, gaya HUD dan butang Mula output HUD](https://docs.uavmatrix.com/ms/img/mavcraft/settings/video-hud-out.webp)

1. Pilih apa yang akan dihantar di bawah **Hantar**: **Video + HUD**, **HUD sahaja** atau **Video sahaja**.

2. Hidupkan satu atau lebih cara keluar:

   - **Pelayan RTSP:** program lain membuka pautan. Ini cara yang paling mudah.
   - **RTP/UDP:** MavCraft menghantar video ke satu alamat dan port.
   - **Rakam:** menyimpan fail dalam folder Video anda.

3. Klik **Mula output HUD**.

4. Salin pautan dengan butang di sebelahnya dan tampalkannya dalam program lain.

> **Siapa boleh menonton**
>
> **Komputer ini** memastikan pautan hanya untuk program di komputer ini. **Komputer lain** turut memaparkan pautan dengan alamat rangkaian komputer ini. Strim tidak mempunyai kata laluan, jadi sesiapa yang boleh sampai ke komputer ini boleh menontonnya.

## Buka dalam program lain

**OBS Studio**

1. Dalam **Sumber**, klik **+** dan pilih **Media Source**.
2. Kosongkan **Fail tempatan**.
3. Tampal pautan dalam **Input**.

```text
rtsp://127.0.0.1:8554/hud
```

**VLC**

Pilih **Media › Open Network Stream** dan tampal pautan, atau mulakan VLC dari terminal dengan lengah pendek:

```bash
vlc --network-caching=200 rtsp://127.0.0.1:8554/hud
```

**ffplay**

```bash
ffplay -fflags nobuffer -flags low_delay -rtsp_transport tcp rtsp://127.0.0.1:8554/hud
```

**QGroundControl**

Hidupkan **RTP/UDP** dalam MavCraft dan tetapkan **Hantar kepada** kepada alamat komputer lain dan port 5600, contohnya `192.168.1.30:5600`. Dalam QGroundControl, buka **Application Settings › Video**, tetapkan **Source** kepada **UDP h.264 Video Stream** dan guna port 5600.

Di komputer lain, gantikan `127.0.0.1` dengan alamat yang dipaparkan MavCraft selepas anda memulakan output dengan **Komputer lain** dipilih.

## Butiran RTP/UDP

Strim ialah H.264 melalui RTP dengan jenis muatan 96. VLC tidak boleh membukanya hanya dengan alamat. Klik **Salin SDP untuk VLC** semasa MavCraft sedang menghantar, simpan teks itu sebagai `hud.sdp` dan buka fail itu dalam VLC.

Contoh GStreamer untuk bahagian penerima:

```bash
gst-launch-1.0 udpsrc port=5700 caps="application/x-rtp,media=video,encoding-name=H264,payload=96" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

## Perkara yang perlu diketahui

- **Video sahaja** menghantar strim kamera tanpa mengekodkannya semula. Ia memerlukan strim RTSP atau RTP/UDP dalam paparan utama.
- Output HUD dan [Siaran langsung](https://docs.uavmatrix.com/ms/mavcraft/settings/go-live/) boleh berjalan serentak.
- Lencana **OUT** pada video utama menunjukkan output sedang dihidupkan.
- Rakaman menggunakan format dan had saiz di bawah [Video › Storan video tempatan](https://docs.uavmatrix.com/ms/mavcraft/settings/video/#storage).

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/hud-output/
