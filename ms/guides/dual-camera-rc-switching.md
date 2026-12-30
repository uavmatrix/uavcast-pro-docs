# Dua kamera: pertukaran RC atau strim dua

> Sambungkan dua kamera ke UAVcast-Pro dan tukar antara keduanya dari pemancar RC anda, atau strim kedua-duanya serentak dengan strim dua. Persediaan, port dan CPU.

UAVcast-Pro mengendalikan dua kamera, contohnya kamera hadapan dan kamera bawah atau kamera zum. Anda memilih antara dua mod:

|  | **Pertukaran** (lalai) | **Strim dua** |
| --- | --- | --- |
| Apa yang diterima stesen darat | Satu aliran video, menunjukkan kamera 1 atau kamera 2 | Dua aliran video pada masa yang sama |
| Cara anda memilih | Lencana kamera dalam antara muka web, atau saluran RC | Kedua-duanya sentiasa langsung |
| Port | **Port Video** | Kamera 1 pada **Port Video**, kamera 2 pada **Port Video (Kamera 2)** (lalai: Port Video + 1) |
| CPU dan lebar jalur | Satu pengekodan | Dua pengekodan, kira-kira dua kali ganda uplink |

## 1. Tambah kamera kedua

1. Sambungkan kedua-dua kamera. Dua kamera CSI pada Pi 5, kamera CSI dan USB, atau dua kamera USB semuanya berfungsi.
2. Buka **Kamera → Tetapan Kamera**. Slot kamera memaparkan **KAM 1** dan **KAM 2**.
3. Klik **Tambah Kamera** pada slot kedua dan pilih kamera.
4. **Resolusi dan FPS daripada Kamera 1 akan digunakan** dalam mod pertukaran. Jika kamera 2 menyokong resolusi kamera 1, hidupkan **Padankan Resolusi Kamera 1**; jika tidak, kamera 2 menggunakan resolusinya sendiri dan diskalakan supaya sepadan.

Jika kamera tidak ada dalam senarai, lihat [Kamera tidak dikesan](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/).

## 2a. Tukar kamera dari pemancar anda

1. Di bawah **Pertukaran Saluran RC**, hidupkan **Dayakan pertukaran kamera melalui saluran RC**.
2. Pilih saluran kosong dalam **Saluran RC**. Lalainya ialah saluran 7.
3. Petakan suis dua kedudukan pada pemancar anda ke saluran itu.
4. Gerakkan suis dan perhatikan **PWM semasa**: di bawah 1500 µs memilih kamera 1, di atas 1500 µs memilih kamera 2.

![Panel Kawalan Kamera dengan Dayakan Kamera ditetapkan kepada Ya, KAM 1 diisi dan slot Tambah Kamera yang kosong](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--control-panel.webp)

*Panel Kawalan Kamera dengan satu kamera. Panel Pertukaran Saluran RC hanya muncul di bawahnya selepas KAM 2 ditambah dan strim dua dimatikan.*

Semasa pertukaran RC dihidupkan, lencana kamera dalam antara muka web tidak menukar kamera. Matikan pertukaran RC untuk memilih kamera secara manual semula.

## 2b. Strim kedua-dua kamera serentak

1. Hidupkan **Strim dua**. Lencana menunjukkan **Kedua-dua langsung**.
2. Setiap kamera kini mempunyai resolusi, FPS dan kadar bit sendiri di bawah **Tetapan setiap kamera**.
3. Buka **Stesen Darat**. Setiap destinasi kini menunjukkan **Port Video (Kamera 2)**. Biarkan kosong untuk guna **Port Video** + 1 (5601), atau masukkan port.
4. Pada stesen darat, terima aliran kedua pada port itu, contohnya dengan sumber video QGroundControl kedua atau tetingkap GStreamer: lihat [Stesen darat dan video](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/#set-up-the-receiving-side) untuk QGroundControl, Mission Planner dan GStreamer pada setiap OS.

> **Perhatikan CPU**
>
> UAVcast-Pro mengekod video secara perisian. Dengan dua strim, pantau **Beban sistem**. Apabila ia memaparkan **CPU hampir had**, turunkan resolusi atau kadar bit satu strim, atau matikan strim kedua. Raspberry Pi 4 atau 5 disyorkan untuk strim dua.

**Peta Penerbangan** memaparkan satu tetingkap video bagi setiap strim aktif. Anda boleh menyembunyikannya sebagai tab di bahagian bawah peta.

## Perancangan port

Dengan strim dua dihidupkan, setiap destinasi menggunakan dua port video, dan audio (jika **Hantar audio ke stesen darat** dihidupkan) menggunakan port video + 2. Jika anda menambah lebih banyak destinasi pada komputer yang sama, jarakkan port videonya sekurang-kurangnya tiga, contohnya 5600 dan 5610.

## Merakam kedua-dua kamera

Di bawah **Kamera → Rakaman → Tetapan**, **Rakam kamera 2** hanya berfungsi apabila strim dua dihidupkan. Lihat [Rakam dan semak penerbangan](https://docs.uavmatrix.com/ms/guides/recording-flight-review/).

Source: https://docs.uavmatrix.com/ms/guides/dual-camera-rc-switching/
