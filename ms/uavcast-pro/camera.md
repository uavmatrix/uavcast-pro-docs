# Tetapan kamera

> Sediakan kamera Raspberry Pi atau webcam USB dalam UAVcast-Pro dan strim video H.264 kependaman rendah melalui UDP ke QGroundControl atau Mission Planner. Resolusi, FPS dan kadar bit.

UAVcast-Pro menangkap video daripada kamera CSI Raspberry Pi atau webcam USB, mengodkannya sebagai H.264 dan menghantarnya sebagai RTP melalui UDP kepada setiap stesen darat yang mempunyai **Dayakan Video** dihidupkan. Mission Planner dan QGroundControl memainkannya terus pada port 5600. Satu salinan strim disalurkan kepada pratonton langsung dalam antara muka web dan kepada perakam pada drone. Buka **Kamera → Tetapan kamera**.

![Panel kawalan kamera dengan CAM 1 ditetapkan kepada kamera Raspberry Pi, tetapan kamera untuk resolusi, FPS, kadar bit dan pemulihan strim, serta panel Pratonton langsung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Tetapan kamera dengan kamera Raspberry Pi sebagai CAM 1 pada 1536×864 dan 30 FPS, kadar bit Auto. Pratonton langsung dimatikan di sini.*

## Sediakan kamera

1. Sambungkan kamera dan pergi ke **Kamera → Tetapan kamera**.
2. Tetapkan **Dayakan Kamera?** kepada **Ya**.
3. Klik slot **CAM 1** dan pilih kamera. Kamera CSI dipaparkan sebagai *Raspberry Pi Camera - imx708 (CSI)* atau yang serupa; kamera USB dipaparkan mengikut namanya.
4. Di bawah **Tetapan Kamera**, pilih **Resolusi** yang disokong oleh kamera anda. Saiz yang tidak disokong akan ditandakan.
5. Biarkan **Pilih FPS** pada **Auto** dan **Kadar bit** pada `0` (auto) untuk bermula.
6. Di bawah **Tetapan Strim**, tandakan **Dayakan Pratonton Langsung?** dan pilih **Mula**.
7. Pada [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/), hidupkan **Dayakan Video** bagi setiap stesen darat yang patut menerima video.

Jika tiada kamera muncul dalam senarai, lihat **Log Tindakan** di bahagian bawah halaman: ia menunjukkan setiap peranti yang diperiksa oleh pengesan kamera dan sebab ia dilangkau.

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Dayakan Kamera?** | **Ya** | **Ya**, **Tidak** | **Tidak** menghentikan video sepenuhnya. |
| **CAM 1** | Kamera Raspberry Pi | Kamera yang dikesan, **Kamera rangkaian (RTSP)…**, **Masukkan Pipeline Tersuai** | Pilih **Kamera rangkaian (RTSP)…** untuk kamera IP atau gimbal. Lihat [Kamera rangkaian (IP)](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/). Pilih **Masukkan Pipeline Tersuai** untuk menulis pipeline GStreamer anda sendiri. Lihat [Pipeline tersuai](https://docs.uavmatrix.com/ms/uavcast-pro/camera/custom-pipeline/). |
| **Resolusi** | `640x480` | Saiz yang dilaporkan oleh kamera | Jika kamera tidak dapat menghasilkan saiz itu, UAVcast-Pro beralih kepada saiz terbesar yang disokong dan mencatat saiz yang digunakan. |
| **Pilih FPS** | **Auto** | **Auto** atau kadar yang disokong kamera pada resolusi ini | **Auto** membenarkan kamera memilih. |
| **Kadar bit** | `0` (**Auto**) | 0–10000 kbps, dalam langkah 100 | Tetapkan nilai tetap untuk pautan selular. |
| **Kadar Pemulihan Strim** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 bingkai | Selang bingkai kunci. Nilai yang lebih rendah pulih lebih cepat selepas kehilangan paket dan membetulkan kesan kelabu yang terpalit melalui VPN, dengan kos lebar jalur. |
| **Tetapan Balik** | Mati | **Balik Menegak**, **Balik Mendatar** | Kamera CSI. |
| **Putaran** | `0°` | 0°, 90°, 180°, 270° | Kamera USB dan kamera bukan CSI yang lain. |
| **Dayakan Pratonton Langsung?** | Hidup | Hidup, mati | Pratonton pada halaman ini dan pada Peta Penerbangan. Rakaman juga menggunakan salinan strim ini. |

Tetapan disimpan semasa anda menukarnya. Jika strim yang sedang berjalan tidak menerima perubahan, pilih **Mulakan semula** di bawah **Tetapan Strim**.

## Pilih tetapan untuk pautan anda

Tiada satu tetapan yang betul: kadar bit mesti muat dalam bahagian pautan yang paling perlahan dengan ruang untuk telemetri. Ini titik permulaan bagi satu kamera:

| Pautan | Resolusi | FPS | Kadar bit | Kadar Pemulihan Strim |
| --- | --- | --- | --- | --- |
| Wi-Fi atau Ethernet setempat | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| 4G/LTE yang baik | 1280x720 | 30 | 1500–2500 kbps | 30 bingkai |
| 4G yang lemah atau jarak jauh | 1280x720 atau 854x480 | 15–20 | 800–1200 kbps | 15 bingkai |

Jika gambar beku atau terpalit kelabu selepas kehilangan paket, turunkan kadar bit dahulu, kemudian turunkan **Kadar Pemulihan Strim** supaya bingkai kunci datang lebih kerap.

### Beban CPU

Penunjuk **Beban sistem** menunjukkan betapa kuat pengekod bekerja. Pada Raspberry Pi 5, setiap strim dikodkan secara perisian (Pi 5 tidak mempunyai pengekod H.264), jadi resolusi tinggi atau dua strim boleh menyebabkan CPU mencapai had maksimum. Apabila ia memberi amaran *CPU hampir had. Turunkan resolusi atau kadar bit.*, lakukan itu sebelum anda terbang.

## Pratonton langsung

**Pratonton langsung** memainkan strim dalam pelayar melalui pelayan media terbina dalam (WebRTC pada port **8889**). Ia beberapa ratus milisaat di belakang strim UDP yang diterima oleh stesen darat anda, bergantung pada rangkaian. Gunakan butang buka dalam tab baharu untuk menontonnya skrin penuh. Pelayar memulakan pratonton dalam keadaan bisu; nyahbisukannya dalam pemain jika anda menggunakan [audio](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/).

Pratonton memerlukan pelayar mencapai port 8889 pada drone secara terus. Ia berfungsi pada LAN dan melalui VPN, tetapi tidak melalui **Open via Proxy** Fleet Manager, yang hanya membawa antara muka web. Melalui internet, capai drone pada alamat VPN sendirinya (Tailscale atau ZeroTier) untuk melihat pratonton.

## Cara strim dihantar

| Strim | Pengangkutan | Port pada stesen darat |
| --- | --- | --- |
| Video kamera 1 | H.264, RTP melalui UDP | **Port Video** (lalai `5600`) |
| Video kamera 2 (strim dua) | H.264, RTP melalui UDP | **Port Video (Kamera 2)**, lalai Port Video + 1 (`5601`) |
| Audio (pilihan) | Opus atau [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac), RTP melalui UDP | Port Video + 2 (`5602`) |
| Pratonton | WebRTC | Pelayar ke drone, port 8889 |

Drone menolak strim ke stesen darat. Stesen darat tidak perlu memintanya, dan tiada apa pada drone yang mendengar sambungan video masuk.

## Berkaitan

- [Kamera rangkaian (IP)](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/)
- [Dua kamera: pertukaran RC dan strim dua](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/)
- [Audio](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/)
- [Rakaman dan semakan penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/)
- [Pipeline GStreamer tersuai](https://docs.uavmatrix.com/ms/uavcast-pro/camera/custom-pipeline/)
- [Penyelesaian masalah: kamera tidak dikesan](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/)
- [Penyelesaian masalah: video tersekat-sekat atau lewat](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/ms/uavcast-pro/camera/
