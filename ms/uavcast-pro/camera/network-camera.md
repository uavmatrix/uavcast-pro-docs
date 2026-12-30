# Kamera rangkaian (IP)

> Tambah kamera IP atau gimbal RTSP seperti SIYI, ViewPro, Hikvision, Dahua atau Axis kepada UAVcast-Pro dan hantar video H.264 atau H.265 kepada stesen darat tanpa mengekod semula.

Kamera rangkaian ialah kamera IP atau gimbal yang menghantar videonya melalui Ethernet dengan RTSP: gimbal SIYI dan ViewPro, kamera terma, dan kamera keselamatan daripada Hikvision, Dahua, Axis dan lain-lain. UAVcast-Pro menangkap video itu dan menghantarnya seperti kamera lain: kepada senarai stesen darat anda, melalui pautan terus, kepada pratonton langsung dan kepada perakam. Ia boleh berfungsi sendiri, bersama [pertukaran RC dan strim dua](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/), dan bersebelahan kamera USB atau CSI.

Video H.264 dan H.265 dihantar seperti sedia ada. Drone tidak menyahkod atau mengodkannya, jadi ia hampir tidak menambah kependaman dan hampir tidak membebankan CPU.

Kamera rangkaian memerlukan versi UAVcast-Pro v6.6.7 atau yang lebih baharu.

## Sambungkan kamera

Sambungkan kamera ke port Ethernet drone, atau ke suis yang turut disambungkan kepada drone. Drone dan kamera mesti mempunyai alamat dalam julat yang sama. Kamera yang datang dengan alamat IP statik, seperti gimbal SIYI pada `192.168.144.25`, memerlukan port Ethernet drone ditetapkan kepada alamat dalam julat itu, contohnya `192.168.144.20`.

Pada papan dengan NetworkManager (Raspberry Pi OS dan kebanyakan sistem lain), tetapkan sekali melalui SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Arahan pertama menyenaraikan nama sambungan. Gunakan nama yang sepadan dengan `eth0` atau `end0` dalam dua arahan yang lain.

> **Hanya untuk port Ethernet yang digunakan untuk kamera**
>
> Arahan ini memberi port Ethernet alamat tetap tanpa get laluan. Jika anda kini mencapai drone atau internet melalui port itu, anda akan kehilangan sambungan itu. Dengan modem 4G atau Wi-Fi untuk internet, tiada apa lain berubah.

Semak bahawa drone boleh mencapai kamera dengan `ping 192.168.144.25`.

## Tambah kamera

1. Pergi ke **Kamera → Tetapan kamera**.
2. Klik slot **CAM 1**, atau **Tambah Kamera** untuk kamera kedua, dan pilih **Kamera rangkaian (RTSP)…**.
3. Pilih kamera anda di bawah **Model kamera**. Ini akan mengisi **Alamat kamera**. Untuk kamera IP, gantikan `CAMERA-IP` dengan alamat IP kamera. Jika kamera anda tiada dalam senarai, taip alamat RTSP daripada manualnya.
4. Jika kamera meminta log masuk, masukkan **Nama pengguna** dan **Kata laluan**.
5. Pilih **Uji sambungan**. Selepas beberapa saat anda melihat **Kamera menjawab** dengan format, saiz dan kadar bingkai, atau apa yang salah dan apa yang perlu disemak.
6. Pilih **Tambah kamera**.

![Dialog kamera rangkaian dengan alamat kamera, nama pengguna, kata laluan tersimpan dan ujian sambungan yang berjaya menunjukkan H.264, 1280×720 dan 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Ujian yang berjaya menunjukkan apa yang dihantar kamera. Video H.264 kamera ini dihantar seperti sedia ada.*

Strim bermula dengan sendirinya. Setiap kamera rangkaian mempunyai baris sendiri di bawah slot kamera dengan alamatnya, statusnya dan apa yang dihantarnya. **Sunting** membuka semula tetapan.

![Dua kamera rangkaian, Gimbal dan Terma, kedua-duanya Langsung, dengan alamat, format, saiz dan kadar bingkai](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dua kamera rangkaian dalam strim dua. Titik hijau dan Langsung bermaksud kamera sedang menghantar.*

### Alamat kamera

**Model kamera** mengenali alamat ini. Banyak kamera mempunyai strim utama bersaiz penuh dan sub strim yang lebih kecil. Melalui 4G, sub strim selalunya pilihan yang lebih baik.

| Kamera | Alamat |
| --- | --- |
| SIYI A8 mini, ZR10 dan lain-lain | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (terma), `/video2` (siang) |
| ViewPro (siri T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (sub strim: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (sub strim: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (sub strim: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Ini ialah alamat lalai pengilang. Kamera yang tetapannya ditukar atau mempunyai perisian tegar lain boleh menggunakan alamat lain: manual kamera atau halaman tetapannya sendiri memaparkannya.

## Hantar seperti sedia ada atau kodkan semula

Di bawah **Video**, anda memilih apa yang dilakukan drone terhadap video kamera:

| Pilihan | Apa yang berlaku | Gunakannya apabila |
| --- | --- | --- |
| **Hantar seperti sedia ada** (lalai) | Video dihantar kepada stesen darat tepat seperti yang dihantar kamera. Kependaman terendah dan hampir tiada beban CPU. | Hampir selalu. Tetapkan saiz, kadar bingkai dan kadar bit dalam kamera itu sendiri. |
| **Kodkan semula pada drone** | Drone menyahkod video dan mengodkannya kepada H.264 dengan **Resolusi**, **Kadar bingkai** dan **Kadar bit** yang anda pilih pada halaman Kamera. Anda juga boleh membalikkan atau memutarkan gambar. Menggunakan CPU dan menambah sedikit kependaman. | Kadar bit kamera terlalu tinggi untuk pautan anda dan anda tidak boleh menurunkannya dalam kamera, atau stesen darat tidak boleh memainkan H.265. |

Semasa kamera dihantar seperti sedia ada, tetapan **Resolusi**, **Kadar bingkai** dan **Kadar bit**, serta pembalikan dan putaran, disembunyikan pada halaman Kamera kerana dron tidak menukar imej. Tetapan ini kembali apabila anda pilih **Kodkan semula pada drone**.

Video sentiasa dikodkan semula dalam dua keadaan:

- Kamera menghantar MJPEG. Drone kemudian mengodkannya kepada H.264. Jika kamera boleh menghantar H.264 atau H.265, pilih itu dalam kamera untuk menjimatkan CPU.
- Dua kamera dengan [pertukaran RC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/). Pertukaran memerlukan satu gambar yang sama. Dalam strim dua, setiap kamera dihantar seperti sedia ada.

### Kamera H.265

H.265 dihantar sebagai H.265, jadi penerima mesti menjangkakannya:

- **MavCraft GCS** memainkan H.264 dan H.265 pada port yang sama. Tiada apa perlu diubah.
- **QGroundControl**: tetapkan **Source** kepada **UDP h.265 Video Stream** dan bukannya **UDP h.264 Video Stream**. Lihat [QGroundControl](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: klik kanan HUD, pilih **Video → Set GStreamer Source** dan masukkan pipeline ini. Lihat [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Sesetengah pelayar tidak dapat memainkan H.265. Pratonton langsung kemudian kekal hitam dan halaman Kamera memaklumkannya. Stesen darat anda masih menerima video. Rakaman kamera H.265 ialah fail H.265: mainkannya dalam VLC jika pelayar anda tidak dapat.

## Lagi tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Nama** | Kosong | Teks bebas | Dipaparkan pada slot kamera dan dalam pratonton, contohnya *Gimbal*. |
| **Sambungan** | **Automatik (UDP, kemudian TCP)** | Automatik, **UDP (kelewatan terendah)**, **TCP (tiada paket hilang)** | Cara drone mendapat video daripada kamera. Pilih TCP apabila gambar pecah antara kamera dan drone. |
| **Penimbal** | **Tiada (kelewatan terendah)** | Tiada, 100 ms, 300 ms, 1000 ms | Melicinkan kamera yang tersentak. Ia menambah kependaman sebanyak itu. |

## Apabila kamera tidak menjawab

Drone menunggu kamera rangkaian dan tidak berhenti. Semasa but, ia memulakan strim sebaik sahaja kamera menjawab, dan apabila kamera berhenti menghantar semasa penerbangan, ia menyambung semula sendiri. Dalam strim dua dan dengan pertukaran RC, kamera lain terus distrim sementara itu. Baris kamera menunjukkan sebabnya:

| Mesej | Apa yang perlu disemak |
| --- | --- |
| **Tiada jawapan daripada** alamat kamera | Kabel, kuasa kamera, dan sama ada drone mempunyai alamat dalam julat yang sama dengan kamera. Lihat [Sambungkan kamera](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera menolak log masuk** | Nama pengguna dan kata laluan. |
| **Kamera menjawab, tetapi tiada video pada alamat ini** | Bahagian alamat selepas alamat IP. Ia berbeza mengikut model kamera. |
| **Kamera menjawab, tetapi video tidak tiba tepat pada masanya** | Cuba lagi. Jika ia berterusan, tetapkan **Sambungan** kepada TCP. |
| **Kamera menghantar format video yang tidak boleh digunakan** | Tetapkan kamera kepada H.264 atau H.265 dalam tetapannya sendiri. |
| **Kamera berhenti menghantar** | Kabel dan kuasa kamera. |

## Kata laluan

Kata laluan kamera hanya disimpan pada drone. Ia tidak pernah dihantar semula kepada pelayar dan tidak pernah ditulis dalam log, jadi ia tidak boleh dibaca daripada antara muka web selepas itu. Untuk menukarnya, buka **Sunting** dan taip yang baharu. Medan kosong mengekalkan kata laluan yang disimpan, dan **Buang** memadamkannya.

## Had

- Bunyi daripada kamera rangkaian tidak dihantar. Untuk bunyi, tambah mikrofon pada drone: lihat [Audio](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/).
- Kamera tidak dikesan secara automatik. Anda memasukkan alamat atau memilih model kamera.
- Hanya kamera RTSP. Untuk kamera yang menghantar sesuatu yang lain, gunakan [pipeline tersuai](https://docs.uavmatrix.com/ms/uavcast-pro/camera/custom-pipeline/).

## Berkaitan

- [Tetapan kamera](https://docs.uavmatrix.com/ms/uavcast-pro/camera/)
- [Dua kamera: pertukaran RC dan strim dua](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/)
- [Rakaman dan semakan penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/)
- [Penyelesaian masalah: tiada video di stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/
