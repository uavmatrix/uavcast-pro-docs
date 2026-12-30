# Pipeline GStreamer tersuai

> Gunakan pipeline GStreamer tersuai dalam UAVcast-Pro untuk strim kamera IP RTSP, kamera haba, H.265 atau corak ujian, dengan contoh serta cara pratonton dan destinasi berkelakuan.

Apabila sokongan kamera terbina dalam tidak meliputi kamera anda, berikan pipeline GStreamer anda sendiri kepada UAVcast-Pro. Kes biasa ialah kamera IP atau gimbal RTSP, kamera haba, H.265, atau penghantaran ke alamat tetap. UAVcast-Pro menjalankan pipeline itu sebagai perkhidmatan kamera, memulakannya semula jika ia gagal, dan masih boleh menyalurkan strim kepada pratonton langsung serta perakam.

> **Kamera IP RTSP atau gimbal tidak memerlukan pipeline**
>
> Tambah sebagai [kamera rangkaian](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/). Ia kemudian menggunakan senarai stesen darat anda, pautan terus, strim dua dan pertukaran RC seperti kamera lain, serta menyambung semula sendiri.

## Sediakan pipeline tersuai

1. Pergi ke **Kamera → Tetapan kamera**.
2. Klik slot **CAM 1** dan pilih **Masukkan Pipeline Tersuai**.
3. Taip pipeline dalam **Pipeline tersuai**, tanpa awalan `gst-launch-1.0`. (Jika anda menampalnya dengan awalan itu, UAVcast-Pro akan membuangnya.)
4. Pilih **Mula** (atau **Mulakan semula**) dan semak **Log Tindakan** untuk ralat.

> **Pipeline tersuai mengabaikan senarai stesen darat anda**
>
> Pipeline itulah yang menentukan ke mana video dihantar. **Port Video** dan **Dayakan Video** pada [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) tidak memberi kesan: letakkan alamat dan port stesen darat dalam `udpsink` pipeline itu.

Uji pipeline melalui SSH dengan `gst-launch-1.0 -v <pipeline>` sebelum anda menampalnya. Mesej ralat lebih jelas di situ.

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

Gantikan alamat IP dengan alamat stesen darat anda (alamat VPN melalui 4G).

## Pratonton langsung dan rakaman

Apabila **Dayakan Pratonton Langsung?** ditandakan, UAVcast-Pro menambah satu cabang pada pipeline anda yang menghantar video yang sudah dikod ke pelayan media terbina dalam, supaya pratonton, tetingkap video Peta Penerbangan dan rakaman terus berfungsi. Ia mencari tempat yang sesuai secara automatik:

- Jika pipeline anda mempunyai `tee name=t`, ia menambah cabang daripada tee itu.
- Jika tidak, ia memecahkan strim sejurus sebelum `rtph264pay` atau `rtph265pay`.
- Bagi sumber RTSP tanpa parser yang dikenali, ia membiarkan pipeline seperti sedia ada, dan tiada pratonton.

Untuk hasil yang paling mudah dijangka, tamatkan strim yang dikod dengan `h264parse` dan `tee name=t`, dan letakkan `udpsink` anda sendiri pada satu cabang tee itu.

## Had

- Strim dua, pertukaran RC dan tetapan setiap kamera tidak terpakai untuk pipeline tersuai. Pipeline itu ialah keseluruhan persediaan video.
- Resolusi, FPS, kadar bit dan tetapan balik disembunyikan kerana pipeline yang menetapkannya.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/camera/custom-pipeline/
