# Pipeline GStreamer kustom

> Gunakan pipeline GStreamer kustom di UAVcast-Pro untuk men-stream kamera IP RTSP, kamera termal, H.265, atau pola uji, dengan contoh serta cara kerja pratinjau dan tujuan.

Jika dukungan kamera bawaan tidak mencakup kamera Anda, berikan pipeline GStreamer Anda sendiri ke UAVcast-Pro. Kasus umumnya adalah kamera IP atau gimbal RTSP, kamera termal, H.265, atau pengiriman ke alamat tetap. UAVcast-Pro menjalankan pipeline sebagai layanan kamera, memulainya ulang jika gagal, dan tetap bisa mengisi pratinjau langsung serta perekam.

> **Kamera IP RTSP atau gimbal tidak memerlukan pipeline**
>
> Tambahkan sebagai [kamera jaringan](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/). Kamera ini lalu memakai daftar stasiun darat Anda, link langsung, dual stream, dan pergantian RC seperti kamera lain, serta tersambung ulang sendiri.

## Atur pipeline kustom

1. Buka **Kamera → Pengaturan kamera**.
2. Klik slot **KAM 1**, lalu pilih **Masukkan pipeline kustom**.
3. Ketik pipeline di **Pipeline Kustom**, tanpa awalan `gst-launch-1.0`. (Jika Anda menempelkannya dengan awalan, UAVcast-Pro akan menghapusnya.)
4. Pilih **Mulai** (atau **Mulai ulang**), lalu periksa **Log Aksi** untuk galat.

> **Pipeline kustom mengabaikan daftar stasiun darat Anda**
>
> Pipeline menentukan ke mana video dikirim. **Port video** dan **Aktifkan Video** pada [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) tidak berpengaruh: tulis alamat dan port stasiun darat di `udpsink` pipeline.

Uji pipeline lewat SSH dengan `gst-launch-1.0 -v <pipeline>` sebelum Anda menempelkannya. Pesan galatnya lebih jelas di sana.

## Contoh

```text
videotestsrc ! x264enc ! video/x-h264, stream-format=byte-stream ! rtph264pay ! udpsink host=192.168.0.100 port=5600
```

```text
rtspsrc location=rtsp://192.168.144.25:8554/main.264 latency=0 ! rtph264depay ! h264parse ! rtph264pay config-interval=1 pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
v4l2src device=/dev/video0 ! video/x-raw,width=1280,height=720,framerate=30/1 ! videoconvert ! x264enc tune=zerolatency speed-preset=superfast bitrate=1500 key-int-max=30 ! h264parse config-interval=1 ! rtph264pay pt=96 ! udpsink host=10.147.17.20 port=5600 sync=false
```

```text
videotestsrc ! x264enc tune=zerolatency ! rtph264pay pt=96 ! multiudpsink clients=10.147.17.20:5600,10.147.17.21:5600
```

Ganti alamat IP dengan alamat stasiun darat Anda (alamat VPN melalui 4G).

## Pratinjau langsung dan perekaman

Saat **Aktifkan pratinjau langsung?** dicentang, UAVcast-Pro menambahkan cabang ke pipeline Anda yang mengirim video terkode ke server media bawaan, sehingga pratinjau, jendela video di Peta Penerbangan, dan perekaman tetap berfungsi. Aplikasi ini menemukan tempat yang tepat secara otomatis:

- Jika pipeline Anda memiliki `tee name=t`, aplikasi ini menambahkan cabang dari tee tersebut.
- Jika tidak, aplikasi ini memisahkan aliran tepat sebelum `rtph264pay` atau `rtph265pay`.
- Untuk sumber RTSP tanpa parser yang dikenali, pipeline dibiarkan apa adanya dan tidak ada pratinjau.

Agar hasilnya paling mudah diprediksi, akhiri aliran terkode Anda dengan `h264parse` dan `tee name=t`, lalu letakkan `udpsink` Anda sendiri pada salah satu cabang tee tersebut.

## Batasan

- Dual stream, pergantian kamera lewat channel RC, dan pengaturan per kamera tidak berlaku untuk pipeline kustom. Pipeline adalah seluruh pengaturan video.
- Pengaturan resolusi, FPS, bitrate, dan balik disembunyikan karena pipeline yang mengaturnya.

Source: https://docs.uavmatrix.com/id/uavcast-pro/camera/custom-pipeline/
