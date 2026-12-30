# Kamera jaringan (IP)

> Tambahkan kamera IP atau gimbal RTSP seperti SIYI, ViewPro, Hikvision, Dahua, atau Axis ke UAVcast-Pro dan kirim video H.264 atau H.265-nya ke stasiun darat tanpa mengodekan ulang.

Kamera jaringan adalah kamera IP atau gimbal yang mengirim videonya lewat Ethernet dengan RTSP: gimbal SIYI dan ViewPro, kamera termal, dan kamera keamanan dari Hikvision, Dahua, Axis, dan lainnya. UAVcast-Pro menangkap video itu dan meneruskannya seperti kamera lain: ke daftar stasiun darat Anda, lewat link langsung, ke pratinjau langsung, dan ke perekam. Kamera ini bisa berjalan sendiri, bersama [pergantian RC dan dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/), dan di samping kamera USB atau CSI.

Video H.264 dan H.265 diteruskan apa adanya. Drone tidak mendekode atau mengodekannya, sehingga hampir tidak menambah latensi dan hampir tidak membebani CPU.

Kamera jaringan membutuhkan UAVcast-Pro v6.6.7 atau yang lebih baru.

## Hubungkan kamera

Pasang kamera ke port Ethernet drone, atau ke switch yang juga terhubung ke drone. Drone dan kamera harus memiliki alamat dalam rentang yang sama. Kamera yang sudah memiliki alamat IP statis, misalnya gimbal SIYI di `192.168.144.25`, memerlukan port Ethernet drone diatur ke alamat dalam rentang itu, misalnya `192.168.144.20`.

Pada board dengan NetworkManager (Raspberry Pi OS dan kebanyakan sistem lain), atur sekali lewat SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Perintah pertama menampilkan nama koneksi. Pada dua perintah lainnya, gunakan nama yang merujuk ke `eth0` atau `end0`.

> **Hanya untuk port Ethernet yang dipakai kamera**
>
> Perintah ini memberi port Ethernet alamat tetap tanpa gateway. Jika saat ini Anda menjangkau drone atau internet lewat port itu, koneksi tersebut akan hilang. Dengan modem 4G atau Wi-Fi untuk internet, tidak ada yang lain berubah.

Pastikan drone menjangkau kamera dengan `ping 192.168.144.25`.

## Tambahkan kamera

1. Buka **Kamera → Pengaturan kamera**.
2. Klik slot **KAM 1**, atau **Tambah Kamera** untuk kamera kedua, lalu pilih **Kamera jaringan (RTSP)…**.
3. Pilih kamera Anda di **Model kamera**. Itu akan mengisi **Alamat kamera**. Untuk kamera IP, ganti `CAMERA-IP` dengan alamat IP kamera. Jika kamera Anda tidak ada di daftar, ketik alamat RTSP dari manualnya.
4. Jika kamera meminta login, isi **Nama pengguna** dan **Kata sandi**.
5. Pilih **Uji koneksi**. Beberapa detik kemudian Anda melihat **Kamera merespons** beserta format, ukuran, dan frame rate, atau apa yang salah dan apa yang perlu diperiksa.
6. Pilih **Tambah kamera**.

![Dialog kamera jaringan dengan alamat kamera, nama pengguna, kata sandi tersimpan, dan uji koneksi yang lolos dengan H.264, 1280×720 dan 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Uji yang lolos menunjukkan apa yang dikirim kamera. Video H.264 kamera ini diteruskan apa adanya.*

Stream dimulai dengan sendirinya. Setiap kamera jaringan memiliki baris sendiri di bawah slot kamera, berisi alamatnya, statusnya, dan apa yang dikirimnya. **Ubah** membuka pengaturan lagi.

![Dua kamera jaringan, Gimbal dan Thermal, keduanya Langsung, dengan alamat, format, ukuran, dan frame rate masing-masing](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dua kamera jaringan dalam dual stream. Titik hijau dan Langsung berarti kamera sedang mengirim.*

### Alamat kamera

**Model kamera** mengenal alamat-alamat ini. Banyak kamera memiliki stream utama berukuran penuh dan sub stream yang lebih kecil. Lewat 4G, sub stream sering menjadi pilihan yang lebih baik.

| Kamera | Alamat |
| --- | --- |
| SIYI A8 mini, ZR10 dan lainnya | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termal), `/video2` (siang hari) |
| ViewPro (seri T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (sub stream: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (sub stream: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (sub stream: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Ini adalah alamat bawaan pabrikan. Kamera dengan pengaturan yang diubah atau firmware lain dapat memakai alamat yang berbeda: manual kamera atau halaman pengaturannya memuat alamat itu.

## Teruskan apa adanya atau kodekan ulang

Di bawah **Video**, Anda memilih apa yang dilakukan drone terhadap video kamera:

| Pilihan | Yang terjadi | Gunakan saat |
| --- | --- | --- |
| **Teruskan apa adanya** (bawaan) | Video dikirim ke stasiun darat persis seperti yang dikirim kamera. Latensi paling rendah dan hampir tanpa beban CPU. | Hampir selalu. Atur ukuran, frame rate, dan bitrate di kamera itu sendiri. |
| **Kodekan ulang di drone** | Drone mendekode video dan mengodekannya ke H.264 dengan **Resolusi**, **Frame rate**, dan **Bitrate** yang Anda pilih di halaman Kamera. Anda juga bisa membalik atau memutar gambarnya. Memakai CPU dan menambah sedikit latensi. | Bitrate kamera terlalu tinggi untuk link Anda dan Anda tidak bisa menurunkannya di kamera, atau stasiun darat tidak bisa memutar H.265. |

Selagi kamera diteruskan apa adanya, pengaturan **Resolusi**, **Frame rate**, **Bitrate**, serta pengaturan flip dan rotasi disembunyikan di halaman Kamera, karena drone tidak mengubah gambar. Pengaturan itu muncul lagi saat Anda memilih **Kodekan ulang di drone**.

Video selalu dikodekan ulang dalam dua kasus:

- Kamera mengirim MJPEG. Drone lalu mengodekannya ke H.264. Jika kamera bisa mengirim H.264 atau H.265, pilih itu di kamera untuk menghemat CPU.
- Dua kamera dengan [pergantian RC](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/). Pergantian membutuhkan satu gambar bersama. Dalam dual stream, setiap kamera diteruskan apa adanya.

### Kamera H.265

H.265 diteruskan sebagai H.265, jadi penerima harus siap menerimanya:

- **MavCraft GCS** memutar H.264 dan H.265 pada port yang sama. Tidak ada yang perlu diubah.
- **QGroundControl**: atur **Source** ke **UDP h.265 Video Stream** alih-alih **UDP h.264 Video Stream**. Lihat [QGroundControl](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: klik kanan HUD, pilih **Video → Set GStreamer Source** dan masukkan pipeline ini. Lihat [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Beberapa browser tidak bisa memutar H.265. Maka pratinjau langsung tetap hitam dan halaman Kamera memberi tahu hal itu. Stasiun darat Anda tetap menerima video. Rekaman dari kamera H.265 berupa file H.265: putar di VLC jika browser Anda tidak bisa.

## Pengaturan lainnya

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Nama** | Kosong | Teks bebas | Tampil di slot kamera dan di pratinjau, misalnya *Gimbal*. |
| **Koneksi** | **Otomatis (UDP, lalu TCP)** | Otomatis, **UDP (latensi terendah)**, **TCP (tidak ada paket hilang)** | Cara drone menerima video dari kamera. Pilih TCP jika gambar pecah antara kamera dan drone. |
| **Buffer** | **Tidak ada (latensi terendah)** | Tidak ada, 100 ms, 300 ms, 1000 ms | Menghaluskan kamera yang tersendat. Menambah latensi sebesar itu. |

## Saat kamera tidak merespons

Drone menunggu kamera jaringan alih-alih berhenti. Saat boot, drone memulai stream begitu kamera merespons. Jika kamera berhenti mengirim di tengah penerbangan, drone menyambung ulang sendiri. Dalam dual stream dan pergantian RC, kamera lainnya tetap men-stream selama itu. Baris kamera menampilkan alasannya:

| Pesan | Yang perlu diperiksa |
| --- | --- |
| **Tidak ada respons dari** alamat kamera | Kabel, daya kamera, dan apakah drone punya alamat dalam rentang yang sama dengan kamera. Lihat [Hubungkan kamera](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera menolak login** | Nama pengguna dan kata sandi. |
| **Kamera merespons, tetapi tidak ada video di alamat ini** | Bagian alamat setelah alamat IP. Ini berbeda untuk tiap model kamera. |
| **Kamera merespons, tetapi video tidak datang tepat waktu** | Coba lagi. Jika terus terjadi, atur **Koneksi** ke TCP. |
| **Kamera mengirim format video yang tidak dapat dipakai** | Atur kamera ke H.264 atau H.265 di pengaturannya sendiri. |
| **Kamera berhenti mengirim** | Kabel dan daya kamera. |

## Kata sandi

Kata sandi kamera hanya disimpan di drone. Kata sandi tidak pernah dikirim kembali ke browser dan tidak pernah ditulis ke log, sehingga tidak bisa dibaca dari antarmuka web setelahnya. Untuk mengubahnya, buka **Ubah** dan ketik yang baru. Kolom kosong mempertahankan kata sandi yang tersimpan, dan **Hapus** akan menghapusnya.

## Batasan

- Suara dari kamera jaringan tidak diteruskan. Untuk suara, tambahkan mikrofon di drone: lihat [Audio](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/).
- Kamera tidak ditemukan secara otomatis. Anda memasukkan alamatnya atau memilih model kamera.
- Hanya kamera RTSP. Untuk kamera yang mengirim format lain, gunakan [pipeline kustom](https://docs.uavmatrix.com/id/uavcast-pro/camera/custom-pipeline/).

## Terkait

- [Pengaturan kamera](https://docs.uavmatrix.com/id/uavcast-pro/camera/)
- [Dua kamera: pergantian RC dan dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/)
- [Rekaman dan tinjauan penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/)
- [Pemecahan masalah: tidak ada video di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/
