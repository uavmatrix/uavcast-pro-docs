# Mission Planner

> Sambungkan Mission Planner ke dron UAVcast-Pro: MAVLink melalui UDP 14550, video H.264 langsung dalam HUD dengan sumber GStreamer yang tepat, tembok api Windows, kamera kedua dan ralat biasa.

Mission Planner menerima telemetri UAVcast-Pro melalui port UDP 14550 dan menunjukkan video langsung dalam HUD-nya melalui sumber GStreamer pada port 5600. Telemetri memerlukan satu klik; video memerlukan saluran paip (pipeline) yang ditampal sekali, yang diingati oleh Mission Planner.

## Sebelum anda mula

- Pada dron, destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan alamat IP PC ini (alamat VPN melalui 4G), **Dayakan Telemetri** dihidupkan, dan **Dayakan Video** dihidupkan untuk video.
- Kamera sedang menstrim pada **Kamera → Tetapan Kamera**.
- Mission Planner versi terkini pada Windows. Cari alamat IP PC ini dengan `ipconfig` dalam Command Prompt.

## Sambungkan telemetri

1. Di sudut kanan atas Mission Planner, pilih **UDP** dalam menu lungsur sambungan. Kadar baud diabaikan.
2. Pilih **Connect**.
3. Apabila diminta port dengar, kekalkan `14550` (atau **Port telemetri** yang anda tetapkan pada dron) dan pilih **OK**.
4. Mission Planner memuat turun parameter, dan dron muncul pada peta.

![Paparan Flight Data Mission Planner bersambung melalui UDP: kotak sambungan di sudut kanan atas menunjukkan UDP, pautan UDP14550-1-QUADRO dan butang DISCONNECT; HUD menunjukkan DISARMED, Unhealthy AHRS dan GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Bersambung. Kotak di sudut kanan atas menunjukkan UDP dan pautan UDP14550-1-QUADRO, dan butang kini berbunyi DISCONNECT. Ini persediaan meja ujian tanpa GPS, jadi HUD menunjukkan DISARMED, Unhealthy AHRS dan GPS: No Fix.*

## Tunjukkan video dalam HUD

1. Klik kanan HUD (ufuk buatan) dan pilih **Video → Set GStreamer Source**.

2. Tampal saluran paip ini dan pilih **OK**:

   ```text
   udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
   ```

3. Video menggantikan latar belakang HUD dalam beberapa saat. Data penerbangan kekal di atasnya.

*Ilustrasi Mission Planner: menu klik kanan pada HUD dengan Video diserlahkan dan item submenunya Set GStreamer Source.*

*Ilustrasi Mission Planner, ringkas. (1) Klik kanan HUD, (2) Video, (3) Set GStreamer Source, kemudian tampal saluran paip.*

Mission Planner menggunakan salinan GStreamer sendiri untuk HUD, jadi anda tidak perlukan pemasangan berasingan dari [GStreamer pada Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/) untuk ini. Jika Mission Planner menawarkan untuk memuat turun GStreamer, benarkannya.

Kekalkan hujung saluran paip tepat seperti yang ditunjukkan: Mission Planner memerlukan `video/x-raw,format=BGRA ! appsink name=outsink` untuk melukis gambar. Tukar port sahaja.

### Kependaman lebih rendah

`rtpjitterbuffer` melicinkan paket yang tiba lewat, dengan kos kira-kira 200 ms lengah. Pada pautan yang baik anda boleh mengurangkannya:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer latency=0 ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink sync=false
```

Pada 4G yang lemah, kekalkan penimbal jitter lalai; gambar pecah kurang.

## Benarkan Mission Planner melalui tembok api Windows

Windows bertanya kali pertama Mission Planner mendengar pada rangkaian. Benarkannya pada rangkaian **Private** dan **Public**. Adapter ZeroTier atau Tailscale selalunya diklasifikasikan sebagai **Public**, jadi jika hanya Private ditandakan, VPN disekat.

Jika anda menutup gesaan itu, buka port dalam PowerShell pentadbir:

```powershell
New-NetFirewallRule -DisplayName "UAVcast-Pro telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAVcast-Pro video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

## Kamera kedua (strim berganda)

Dengan [strim berganda](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/) dihidupkan, kamera 2 pergi ke **Port Video (Kamera 2)**, secara lalai `5601`. HUD Mission Planner menunjukkan satu sumber. Sama ada tukar sumber HUD ke port 5601 apabila anda perlukan kamera 2, atau tonton kamera 2 dalam tetingkap GStreamer berasingan: lihat [GStreamer pada Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/).

Audio (Port Video + 2) diabaikan oleh Mission Planner. Mainkannya dengan GStreamer.

## Masalah biasa

| Gejala | Punca dan penyelesaian |
| --- | --- |
| Bersambung melalui Wi-Fi, tiada apa melalui 4G | Destinasi menggunakan IP LAN. Gunakan IP VPN PC ini. |
| *No heartbeat packets received* | Dron tidak menghantar ke PC ini: IP salah, **Dayakan Telemetri** mati, atau tembok api menyekat UDP 14550. |
| Telemetri berfungsi, HUD kekal hitam | **Dayakan Video** mati untuk destinasi ini, kamera tidak berjalan, atau UDP 5600 disekat. Uji dengan [GStreamer pada Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/). |
| Video beku atau kabur kelabu | Kehilangan paket. Turunkan kadar bit pada dron dan tetapkan **Kadar Pemulihan Strim** kepada 15–30 bingkai. |
| Video berhenti apabila program lain dibuka | Hanya satu program boleh mendengar pada port UDP. Tutup tetingkap GStreamer atau QGroundControl yang juga menggunakan 5600. |

Semakan lanjut: [Tiada video dalam QGroundControl atau Mission Planner](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/) dan [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/
