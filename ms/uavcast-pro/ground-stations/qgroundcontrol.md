# QGroundControl

> Dapatkan telemetri UAVcast-Pro dan video H.264 langsung ke dalam QGroundControl pada Windows, macOS atau Linux: sambung auto UDP 14550, Video Source UDP h.264 pada port 5600, mod kependaman rendah dan pembetulan.

QGroundControl mendengar MAVLink pada port UDP 14550 secara lalai, jadi dron UAVcast-Pro muncul sebaik sahaja telemetrinya tiba. Untuk video, tetapkan sumber video kepada **UDP h.264 Video Stream** pada port 5600 sekali sahaja. QGroundControl sudah mempunyai GStreamer terbina dalam, jadi tiada apa lagi yang perlu dipasang. Ini berfungsi sama pada Windows, macOS dan Linux; untuk tablet lihat [Android](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/android/).

## Sebelum anda mula

- Pada dron, destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan alamat IP komputer ini (alamat VPN melalui 4G), **Dayakan Telemetri** dihidupkan, dan **Dayakan Video** dihidupkan untuk video.
- Kamera sedang menstrim pada **Kamera → Tetapan Kamera**.
- QGroundControl dari [qgroundcontrol.com](https://qgroundcontrol.com/).

## Telemetri

Mulakan QGroundControl. Dalam beberapa saat selepas paket pertama, kenderaan muncul dan bar alat memaparkan mod penerbangan dan bateri.

![Paparan Fly QGroundControl bersambung kepada kenderaan ArduPilot: bar alat dengan Not Ready dan Stabilize, misi lima titik laluan di atas peta dengan No GPS Lock for Vehicle, dan tetingkap video di penjuru kiri bawah yang menunjukkan WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Telemetri berfungsi: bar alat menunjukkan keadaan kenderaan dan mod penerbangan (Not Ready, Stabilize). Ini persediaan meja ujian tanpa GPS, sebab itu No GPS Lock for Vehicle. Tetingkap video (kiri bawah) berbunyi WAITING FOR VIDEO sehingga video disediakan di bawah.*

Tiada apa muncul? Semak bahawa sambungan UDP automatik dihidupkan: ikon **Q** → **Application Settings**, kemudian **AutoConnect to the following devices** → **UDP** ditandakan (lalai). Bergantung pada versi QGroundControl anda, senarai AutoConnect ada pada halaman **Comm Links** atau halaman **General**. Jika anda menetapkan **Port telemetri** selain 14550 pada dron, tambah pautan sebaliknya: **Application Settings** → **Comm Links** → **Add**, taip **UDP**, port yang anda pilih, kemudian **Connect**.

## Video

1. Klik ikon **Q** (kiri atas) → **Application Settings**.
2. Buka halaman **Video**. Dalam versi lama, video ialah bahagian **Video** pada halaman **General**.
3. Tetapkan **Source** kepada **UDP h.264 Video Stream**.
4. Semak alamat UDP. Lalai `0.0.0.0:5600` mendengar pada port 5600, yang sepadan dengan **Port Video** lalai dron. Jika anda menukar **Port Video** pada dron, gunakan port itu di sini. Versi semasa memanggil medan itu **UDP URL**; versi lama memaparkan nombor **UDP Port**.
5. Kembali ke paparan **Fly**. Video muncul dalam tetingkap kecil di penjuru. Klik tetingkap itu untuk menukar video dan peta.

*Ilustrasi Tetapan Aplikasi QGroundControl: halaman Video dengan Source ditetapkan kepada UDP h.264 Video Stream, alamat UDP 0.0.0.0:5600 dan Low Latency Mode.*

*Ilustrasi QGroundControl, ringkas. (1) Ikon Q → Application Settings, (2) Video, (3) Source UDP h.264 Video Stream, (4) UDP URL dengan port 5600.*

### Mod kependaman rendah

Dalam tetapan video yang sama, hidupkan **Low Latency Mode**. QGroundControl kemudian menggugurkan bingkai lewat dan bukannya menimbalnya, yang mengurangkan kelewatan dengan ketara pada pautan yang baik. Pada pautan 4G yang lemah ia boleh menyebabkan gambar tersekat; matikannya semula jika itu berlaku.

## Tembok api

- **Windows**: benarkan QGroundControl pada rangkaian **Private** dan **Public** apabila Windows bertanya. Adapter VPN (ZeroTier, Tailscale) selalunya diklasifikasikan sebagai Public. Untuk membuka port dengan tangan, lihat [Mission Planner: tembok api Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/#allow-mission-planner-through-the-windows-firewall); peraturan yang sama terpakai.
- **macOS**: benarkan sambungan masuk untuk QGroundControl apabila macOS bertanya.
- **Linux**: jika `ufw` aktif, jalankan `sudo ufw allow 14550/udp` dan `sudo ufw allow 5600:5602/udp`.

## Kamera kedua dan audio

QGroundControl memainkan satu strim video. Dengan [strim berganda](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/) dihidupkan, kamera 2 pergi ke port 5601: tukar port UDP kepada `5601` untuk menontonnya, atau buka kamera 2 dalam tetingkap GStreamer ([Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/), [macOS](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/)) di sebelah QGroundControl.

QGroundControl mengabaikan audio. Mainkannya dengan GStreamer pada Port Video + 2 (`5602`).

## Masalah biasa

| Gejala | Punca dan penyelesaian |
| --- | --- |
| *Waiting For Vehicle Connection* | Tiada telemetri sampai ke komputer ini. Semak IP destinasi (IP VPN melalui 4G), **Dayakan Telemetri**, dan tembok api. |
| Telemetri berfungsi, tetingkap video tiada video | **Dayakan Video** mati, kamera tidak berjalan, sumber bukan **UDP h.264 Video Stream**, atau UDP 5600 disekat. |
| Video muncul, kemudian beku melalui 4G | Kehilangan paket. Turunkan kadar bit pada dron, tetapkan **Kadar Pemulihan Strim** kepada 15–30 bingkai, dan matikan **Low Latency Mode**. |
| Kenderaan muncul dua kali | Dua destinasi menunjuk ke komputer ini, atau pautan kedua menduplikasi sambungan auto. Keluarkan satu. |
| Video berhenti apabila anda mula ujian GStreamer | Hanya satu program boleh mendengar pada port UDP. Tutup salah satu daripadanya. |

Semakan lanjut: [Tiada video dalam QGroundControl atau Mission Planner](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/
