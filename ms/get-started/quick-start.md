# Permulaan pantas

> Sambungkan pengawal penerbangan MAVLink ke UAVcast-Pro dan dapatkan telemetri serta video langsung dalam Mission Planner atau QGroundControl, mula-mula pada LAN anda, kemudian melalui 4G/LTE.

Panduan ini membawa drone yang sudah memasang UAVcast-Pro kepada telemetri dan video langsung dalam Mission Planner atau QGroundControl. Langkah pertama dilakukan pada rangkaian tempatan dahulu, kerana di situ kurang perkara yang boleh silap; kemudian beralih ke 4G/LTE. Bahagian tempatan mengambil masa kira-kira 10 minit.

## Sebelum anda mula

- UAVcast-Pro sudah dipasang dan peranti sudah dibut semula. Lihat [Pemasangan](https://docs.uavmatrix.com/ms/get-started/installation/).
- Kunci lesen anda. Lihat [Lesen dan pengaktifan](https://docs.uavmatrix.com/ms/get-started/license-activation/).
- Pengawal penerbangan disambungkan ke komputer pendamping melalui USB atau port TELEM, dan dihidupkan.
- Kamera disambungkan (pilihan).
- Komputer riba dengan Mission Planner atau QGroundControl pada **rangkaian yang sama** dengan drone. Catat alamat IP komputer riba (`ipconfig` pada Windows, `ip a` pada Linux, **System Settings → Network** pada macOS).

## 1. Aktifkan lesen

> Anda memerlukan lesen UAVcast-Pro untuk mengaktifkan dron. Beli satu dalam kedai UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/ms/checkout) · [Lihat pelan dan harga](https://uavmatrix.com/ms/products)

1. Buka `http://<drone-ip>` dalam pelayar. Anda akan tiba di **Aplikasi**.
2. Tampal kunci anda ke dalam **Masukkan Kunci Lesen** dan pilih **Sahkan**.

Bar sisi dibuka. Sekarang pergi ke **Pengguna**, pilih **Tambah Pengguna** dan cipta akaun pentadbir, supaya antara muka web tidak terbuka kepada sesiapa pun dalam rangkaian.

## 2. Sambungkan pengawal penerbangan

1. Pergi ke **Pengawal penerbangan → Sambungan**.
2. Di bawah **Jenis pautan**, pilih **USB** atau **UART / Bersiri** mengikut pendawaian anda.
3. Biarkan **Port** dan **Kadar baud** pada **Automatik**.
4. Jika panel status memaparkan **Pautan dihentikan**, pilih **Sambung**.
5. Tunggu sehingga keadaan bertukar kepada **Bersambung**. **Maklumat Mavlink** diisi dengan jenis kenderaan, mod penerbangan, GPS dan bateri, dan bar atas memaparkan **FC bersambung**.

![Halaman Sambungan Pengawal penerbangan menunjukkan Bersambung melalui USB, Semakan sambungan dengan empat langkah lulus, dan Pemeriksa MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Pengawal penerbangan → Sambungan dengan pautan USB yang berfungsi.*

Tersekat pada **Menunggu peranti**, **Mengesan kadar baud** atau **Tiada heartbeat**? Pilih **Kesan automatik** dan baca panel **Semakan sambungan**: ia memaparkan perkara pertama yang tidak kena. Lagi maklumat dalam [Pengawal penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/).

## 3. Hantar telemetri dan video ke komputer riba anda

1. Pergi ke **Stesen Darat**. Sudah ada satu kad destinasi kosong.
2. Masukkan **Nama**, contohnya `Laptop`.
3. Dalam **IP atau Hos Destinasi**, masukkan alamat IPv4 komputer riba anda, contohnya `192.168.1.20`, dan tekan Enter. Tanda semak hijau bermakna ia telah disimpan.
4. Biarkan **Port telemetri** pada `14550` dan **Port Video** pada `5600`.
5. Hidupkan **Dayakan Telemetri**.
6. Hidupkan **Dayakan Video** jika anda mempunyai kamera.

Medan disimpan sebaik sahaja anda meninggalkannya. Tiada butang Simpan.

## 4. Mulakan kamera

Langkau bahagian ini jika anda tiada kamera.

1. Pergi ke **Kamera → Tetapan kamera**.
2. Tetapkan **Dayakan Kamera?** kepada **Ya**.
3. Klik slot **KAM 1** dan pilih kamera anda, contohnya *Raspberry Pi Camera - imx708 (CSI)* atau webcam USB anda.
4. Di bawah **Tetapan Kamera**, pilih **Resolusi**. Mulakan dengan `1280x720` atau saiz terdekat yang ditawarkan kamera anda.
5. Biarkan **Pilih FPS** pada **Auto** dan **Kadar bit** pada `0` (auto).
6. Di bawah **Tetapan Strim**, tandakan **Dayakan Pratonton Langsung?** dan pilih **Mula**. **Pratonton Langsung** memaparkan gambar.

## 5. Buka stesen darat anda

**QGroundControl**

QGroundControl mendengar pada UDP 14550 secara lalai, jadi drone akan muncul sendiri dalam beberapa saat.

Untuk video: klik ikon **Q** → **Application Settings** → **Video** (dalam versi lama, bahagian **Video** di bawah **General**). Tetapkan **Source** kepada **UDP h.264 Video Stream** dan kekalkan port UDP lalai `5600`. Video dipaparkan dalam paparan Fly.

**Mission Planner**

Di sudut kanan atas, pilih **UDP**, pilih **Connect** dan terima port `14550`.

![Paparan Flight Data Mission Planner bersambung melalui UDP: kotak sambungan di sudut kanan atas menunjukkan UDP, pautan UDP14550-1-QUADRO dan butang DISCONNECT; HUD menunjukkan DISARMED, Unhealthy AHRS dan GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner bersambung melalui UDP 14550: kotak sambungan (kanan atas) menunjukkan pautan dan DISCONNECT. Persediaan di bangku tanpa GPS, sebab itu HUD menunjukkan Unhealthy AHRS dan GPS: No Fix.*

Untuk video: klik kanan pada HUD → **Video** → **Set GStreamer Source**, dan tampal:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Panduan penuh dengan tangkapan skrin dan penyelesaian: [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/android/), dan GStreamer pada [Windows](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-linux/) atau [macOS](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/gstreamer-macos/).

> **Tembok api Windows**
>
> Windows menyekat UDP masuk melainkan aplikasi meminta pengecualian. Jika telemetri atau video tidak sampai, benarkan Mission Planner atau QGroundControl melalui tembok api untuk rangkaian **peribadi dan awam**, atau buka UDP 14550 dan 5600.

Kini anda mempunyai telemetri dan video pada rangkaian tempatan anda. Baris **Stesen darat** pada papan pemuka memaparkan *Sending · … packets/s*.

## 6. Terbang melalui 4G/LTE

Melalui rangkaian selular, drone tidak mempunyai alamat yang dapat dicapai oleh komputer riba anda, jadi kedua-duanya menyertai VPN yang sama. VPN Fleet Manager disertakan dengan lesen anda.

1. Palamkan modem. Pada **Modem**, tetapkan **Jenis modem** kepada **HiLink** atau **Tradisional (PPP)**. Biarkan **Nama Titik Akses** kosong: UAVcast-Pro akan mencari APN. Lihat [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/).
2. Log masuk ke [Fleet Manager](https://fleet-manager.uavmatrix.com/), buka **Rangkaian** dan pilih **Dayakan rangkaian VPN** jika ia belum dihidupkan.
3. Pasangkan drone: dalam UAVcast-Pro, pergi ke **Pengurusan → Pengurusan Fleet → Sambung ke Fleet Manager**, kemudian masukkan kod dalam Fleet Manager di bawah **Armada → Pasangkan peranti**. Kekalkan **Dayakan VPN untuk UAV ini** ditandakan.
4. Masukkan komputer riba ke dalam VPN: pasang Tailscale dan jalankan **Arahan sambungan GCS** dari halaman **Rangkaian** Fleet Manager, kemudian tandakan komputer riba sebagai **Stesen kawalan darat (GCS)**.
5. Dalam **Rangkaian → Pengikatan strim**, tambahkan ikatan dari drone ke komputer riba. Fleet Manager menghantar destinasi ke drone, dan lajur **Port** menunjukkan port mana yang perlu didengar.
6. Pada **Rangkaian**, pilih **Keutamaan Modem (Mod Luar)** supaya trafik melalui modem apabila Wi-Fi terputus.

Panduan penuh: [Terbang di luar jarak penglihatan melalui 4G](https://docs.uavmatrix.com/ms/guides/bvlos-4g/). Sudah ada rangkaian Tailscale atau ZeroTier sendiri? Sertakan drone dan komputer riba ke dalamnya dan gunakan IP VPN komputer riba sebagai destinasi: lihat [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/).

> **Tetapkan failsafe GCS sebelum terbang melalui LTE**
>
> Pautan selular boleh terputus. Pastikan pengawal penerbangan mempunyai failsafe GCS dikonfigurasi (`FS_GCS_ENABLE` pada ArduPilot, `NAV_DLL_ACT` pada PX4). Bar atas memaparkan **Failsafe GCS didayakan** atau **Failsafe GCS dilumpuhkan**.

## Langkah seterusnya

- [Dua kamera, pertukaran RC dan strim dua](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/)
- [Rakam setiap penerbangan pada drone](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/)
- [Pembetulan RTK melalui 4G dengan NTRIP](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/)
- [Pasangkan drone dengan Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ms/get-started/quick-start/
