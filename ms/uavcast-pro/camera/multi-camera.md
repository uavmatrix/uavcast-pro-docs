# Dua kamera: pertukaran RC dan strim dua

> Sambungkan dua kamera ke UAVcast-Pro dan tukar antara kamera dari transmitter RC anda, atau strim kedua-duanya serentak ke QGroundControl atau Mission Planner pada port UDP yang berasingan.

UAVcast-Pro mengendalikan dua kamera, contohnya kamera FPV ke hadapan dan kamera ke bawah atau gimbal. Ia boleh digunakan dengan dua cara:

- **Pertukaran**: satu strim, dan anda memilih kamera mana yang menyalurkan strim itu, sama ada daripada antara muka web atau daripada saluran RC pada transmitter anda. Menggunakan lebar jalur dan CPU bagi satu strim.
- **Strim dua**: kedua-dua kamera distrim serentak, setiap satu ke port UDP sendiri, dengan resolusi, FPS dan kadar bit sendiri. Menggunakan dua kali ganda lebar jalur dan CPU.

Gabungan yang disokong: CSI + USB, dua kamera USB, atau dua kamera CSI pada papan yang mempunyai dua penyambung kamera (Raspberry Pi 5, papan pembawa Compute Module).

## Tambah kamera kedua

1. Pergi ke **Kamera → Tetapan kamera**. Pastikan **CAM 1** mempunyai kamera.
2. Pilih **Tambah Kamera** di sebelah CAM 1 dan pilih kamera kedua. Ia muncul dalam slot **CAM 2**.
3. Klik slot untuk menjadikan kamera itu kamera aktif (*Klik untuk beralih ke Kamera 2*).

Dalam mod pertukaran, kedua-dua kamera berkongsi resolusi dan kadar bingkai Kamera 1 (*Resolusi dan FPS daripada Kamera 1 akan digunakan*). Jika Kamera 2 tidak menyokong saiz itu, ia menggunakan resolusi asalnya dan diskalakan, melainkan anda menghidupkan **Padankan Resolusi Kamera 1** bagi kamera yang menyokongnya.

## Tukar kamera dari transmitter RC anda

**Pertukaran Saluran RC** muncul apabila dua kamera telah ditetapkan dan strim dua dimatikan.

1. Pada transmitter anda, tetapkan suis dua kedudukan pada saluran kosong, contohnya saluran 7. Semak dalam Mission Planner atau pada **Peta Penerbangan → Radio** bahawa saluran itu bergerak antara kira-kira 1000 dan 2000 µs.
2. Di bawah **Pertukaran Saluran RC**, hidupkan **Dayakan pertukaran kamera melalui saluran RC**.
3. Pilih **Saluran RC**.
4. Togolkan suis dan perhatikan **PWM semasa**. Di bawah 1500 memilih Kamera 1, di atas 1500 memilih Kamera 2.

![Panel kawalan kamera dengan CAM 1 diisi dan slot Tambah Kamera kosong](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Slot kamera: CAM 1 sedang digunakan dan Tambah Kamera untuk kamera kedua. Pertukaran Saluran RC muncul apabila kedua-dua slot diisi dan strim dua dimatikan.*

Semasa pertukaran RC dihidupkan, mengklik slot kamera tidak memberi kesan: transmitter yang mengawal. Matikan pertukaran RC untuk memilih kamera secara manual.

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Dayakan pertukaran kamera melalui saluran RC** | Mati | Hidup, mati |  |
| **Saluran RC** | Saluran 7 | Saluran 1–18 | Dibaca daripada input RC pengawal penerbangan. |
| Titik tukar | 1500 µs | tetap | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |

## Strim kedua-dua kamera serentak (strim dua)

1. Dengan dua kamera ditetapkan, hidupkan **Strim dua** pada halaman Kamera. Lencana akan memaparkan **Kedua-dua langsung**.
2. Di bawah **Tetapan setiap kamera**, tetapkan resolusi, FPS dan kadar bit bagi setiap kamera.
3. Pada [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/), setiap destinasi kini mempunyai **Port Video (Kamera 2)**. Biarkannya kosong untuk menggunakan **Port Video** + 1 (`5601`), atau masukkan port lain. Jika beberapa destinasi berada pada satu komputer, jarakkan port video mereka sebanyak 3 (`5600`, `5603` …) supaya kamera 2 dan audio tidak jatuh ke port destinasi lain.
4. Sediakan penerima video kedua pada stesen darat untuk port itu.

Kamera 1 dihantar ke **Port Video** setiap stesen darat (lalai `5600`), dan Kamera 2 ke **Port Video (Kamera 2)** (lalai `5601`).

QGroundControl memaparkan satu strim video pada satu-satu masa. Untuk menonton Kamera 2, jalankan penerima kedua, contohnya contoh QGroundControl kedua pada port 5601, Mission Planner dengan sumber GStreamer pada 5601, atau GStreamer secara terus:

```bash
gst-launch-1.0 udpsrc port=5601 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Perhatikan CPU dan pautan**
>
> Dua strim menggandakan beban pengekodan dan lebar jalur. Pantau **Beban sistem** (*CPU hampir had. Turunkan resolusi/kadar bit satu strim, atau matikan strim kedua.*) dan pastikan jumlah kadar bit berada jauh di dalam uplink selular anda. Pembahagian yang biasa ialah 1280x720 pada 1500 kbps untuk kamera utama dan 854x480 pada 600 kbps untuk kamera kedua.

Peta Penerbangan memaparkan satu tetingkap video bagi setiap strim aktif. Rakaman boleh merangkumi kedua-dua kamera: lihat **Rakam kamera 2** dalam [Rakaman](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/).

## Penyelesaian masalah

- **Kamera kedua tiada dalam senarai**: dua kamera CSI memerlukan papan dengan dua port kamera. Pada Raspberry Pi, but semula selepas memasang UAVcast-Pro: pemasang akan membesarkan kolam memori kamera (CMA) supaya dua kamera boleh berjalan bersama.
- **Gambar Kamera 2 diregangkan**: Kamera 2 diskalakan kepada resolusi Kamera 1 dalam mod pertukaran. Gunakan kamera yang mempunyai nisbah aspek yang sama, atau hidupkan **Padankan Resolusi Kamera 1**.
- **Suis tidak berbuat apa-apa**: semak **PWM semasa**. *Tiada isyarat* bermakna pengawal penerbangan tidak melaporkan input RC pada saluran itu.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/
