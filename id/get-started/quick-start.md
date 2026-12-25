# Panduan cepat

> Hubungkan flight controller MAVLink ke UAVcast-Pro dan dapatkan telemetri serta video langsung di Mission Planner atau QGroundControl, pertama di LAN Anda, lalu lewat 4G/LTE.

Panduan ini membawa drone yang sudah terpasang UAVcast-Pro ke telemetri dan video langsung di Mission Planner atau QGroundControl. Anda akan melakukannya di jaringan lokal dulu, karena di sana lebih sedikit hal yang bisa salah, lalu beralih ke 4G/LTE. Bagian lokal memakan waktu sekitar 10 menit.

## Sebelum memulai

- UAVcast-Pro sudah terinstal dan perangkat sudah dimulai ulang. Lihat [Instalasi](https://docs.uavmatrix.com/id/get-started/installation/).
- Kunci lisensi Anda. Lihat [Lisensi dan aktivasi](https://docs.uavmatrix.com/id/get-started/license-activation/).
- Flight controller terhubung ke komputer pendamping lewat USB atau port TELEM, dan sudah mendapat daya.
- Kamera terhubung (opsional).
- Laptop dengan Mission Planner atau QGroundControl di **jaringan yang sama** dengan drone. Catat alamat IP laptop (`ipconfig` di Windows, `ip a` di Linux, **System Settings → Network** di macOS).

## 1. Aktifkan lisensi

> Anda memerlukan lisensi UAVcast-Pro untuk mengaktifkan drone. Belilah satu di toko UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

1. Buka `http://<drone-ip>` di browser. Anda akan masuk ke **Aplikasi**.
2. Tempel kunci Anda ke **Masukkan kunci lisensi**, lalu pilih **Validasi**.

Bilah samping akan terbuka. Sekarang buka **Pengguna**, pilih **Tambah pengguna**, lalu buat akun admin agar antarmuka web tidak terbuka untuk siapa pun di jaringan.

## 2. Hubungkan flight controller

1. Buka **Flight controller → Koneksi**.
2. Di bagian **Jenis tautan**, pilih **USB** atau **UART / Serial** sesuai pengkabelan Anda.
3. Biarkan **Port** dan **Baud rate** di **Otomatis**.
4. Jika panel status menampilkan **Tautan berhenti**, pilih **Hubungkan**.
5. Tunggu sampai statusnya berubah menjadi **Terhubung**. **Informasi MAVLink** akan terisi dengan jenis kendaraan, mode terbang, GPS, dan baterai, dan bilah atas menampilkan **FC terhubung**.

![Halaman Koneksi Flight Controller menampilkan Terhubung lewat USB, Pemeriksaan koneksi dengan empat langkah yang lolos, dan MAVLink Inspector](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Flight controller → Koneksi dengan link USB yang berfungsi.*

Macet di **Menunggu perangkat**, **Mendeteksi baud rate**, atau **Tanpa heartbeat**? Pilih **Deteksi otomatis** dan baca panel **Pemeriksaan koneksi**: panel itu menyebut hal pertama yang salah. Info selengkapnya di [Flight controller](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/).

## 3. Kirim telemetri dan video ke laptop Anda

1. Buka **Stasiun Darat**. Sudah ada satu kartu tujuan yang kosong.
2. Masukkan **Nama**, misalnya `Laptop`.
3. Di **IP atau host tujuan**, masukkan alamat IPv4 laptop Anda, misalnya `192.168.1.20`, lalu tekan Enter. Tanda centang hijau berarti sudah tersimpan.
4. Biarkan **Port telemetri** di `14550` dan **Port video** di `5600`.
5. Nyalakan opsi **Aktifkan Telemetri**.
6. Nyalakan opsi **Aktifkan Video** jika Anda punya kamera.

Kolom disimpan otomatis saat Anda berpindah dari kolom tersebut. Tidak ada tombol Simpan.

## 4. Mulai kamera

Lewati langkah ini jika Anda tidak punya kamera.

1. Buka **Kamera → Pengaturan kamera**.
2. Atur **Aktifkan kamera?** ke **Ya**.
3. Klik slot **KAM 1** lalu pilih kamera Anda, misalnya *Raspberry Pi Camera - imx708 (CSI)* atau webcam USB Anda.
4. Di bagian **Pengaturan Kamera**, pilih **Resolusi**. Mulai dengan `1280x720` atau ukuran terdekat yang didukung kamera Anda.
5. Biarkan **Pilih FPS** di **Auto** dan **Bitrate** di `0` (auto).
6. Di bagian **Pengaturan stream**, centang **Aktifkan pratinjau langsung?** lalu pilih **Mulai**. **Pratinjau langsung** akan menampilkan gambarnya.

## 5. Buka stasiun darat Anda

**QGroundControl**

QGroundControl mendengarkan UDP 14550 secara bawaan, jadi drone akan muncul sendiri dalam beberapa detik.

Untuk video: klik ikon **Q** → **Application Settings** → **Video** (di versi lama, bagian **Video** pada **General**). Atur **Source** ke **UDP h.264 Video Stream** dan biarkan port UDP bawaan `5600`. Video akan tampil di tampilan Fly.

**Mission Planner**

Di pojok kanan atas, pilih **UDP**, pilih **Connect**, lalu terima port `14550`.

![Tampilan Flight Data Mission Planner yang terhubung lewat UDP: kotak koneksi di kanan atas menampilkan UDP, link UDP14550-1-QUADRO, dan tombol DISCONNECT; HUD menampilkan DISARMED, Unhealthy AHRS, dan GPS: No Fix](https://docs.uavmatrix.com/img/screenshots/gcs/mission-planner--connected.webp)

*Mission Planner terhubung lewat UDP 14550: kotak koneksi (kanan atas) menampilkan link dan DISCONNECT. Ini pengaturan di meja uji tanpa GPS, sebab itu HUD menampilkan Unhealthy AHRS dan GPS: No Fix.*

Untuk video: klik kanan HUD → **Video** → **Set GStreamer Source**, lalu tempel:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Panduan lengkap dengan tangkapan layar dan solusinya: [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/), [Android](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/android/), dan GStreamer di [Windows](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-windows/), [Linux](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-linux/), atau [macOS](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/gstreamer-macos/).

> **Firewall Windows**
>
> Windows memblokir UDP masuk kecuali aplikasi meminta pengecualian. Jika telemetri atau video tidak masuk, izinkan Mission Planner atau QGroundControl melewati firewall untuk jaringan **privat dan publik**, atau buka UDP 14550 dan 5600.

Sekarang Anda sudah punya telemetri dan video di jaringan lokal. Baris **Stasiun darat** di dasbor menampilkan *Mengirim · … paket/detik*.

## 6. Terbang lewat 4G/LTE

Lewat jaringan seluler, drone tidak punya alamat yang bisa dijangkau laptop Anda, jadi keduanya bergabung ke VPN yang sama. VPN Fleet Manager disertakan dalam lisensi Anda.

1. Pasang modem. Di **Modem**, atur **Jenis modem** ke **HiLink** atau **Tradisional (PPP)**. Biarkan **Access Point Name (opsional)** kosong: UAVcast-Pro akan mencari APN-nya sendiri. Lihat [Modem seluler](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/).
2. Masuk ke [Fleet Manager](https://fleet-manager.uavmatrix.com/), buka **Jaringan**, lalu pilih **Aktifkan jaringan VPN** jika belum aktif.
3. Pasangkan drone: di UAVcast-Pro, buka **Manajemen → Manajemen Fleet → Hubungkan ke Fleet Manager**, lalu masukkan kodenya di Fleet Manager pada **Armada → Pasangkan perangkat**. Biarkan **Aktifkan VPN untuk UAV ini** tercentang.
4. Pasang laptop ke VPN: instal Tailscale, jalankan **Perintah koneksi GCS** dari halaman **Jaringan** di Fleet Manager, lalu tandai laptop sebagai **Stasiun kendali darat (GCS)**.
5. Di **Jaringan → Binding stream**, tambahkan binding dari drone ke laptop. Fleet Manager mengirim tujuan ke drone, dan kolom **Port** menunjukkan port mana yang harus didengarkan.
6. Di **Jaringan**, pilih **Prioritas modem (Mode luar ruangan)** agar lalu lintas lewat modem saat Wi-Fi putus.

Panduan lengkap: [Terbang di luar jangkauan visual (BVLOS) lewat 4G](https://docs.uavmatrix.com/id/guides/bvlos-4g/). Sudah punya jaringan Tailscale atau ZeroTier sendiri? Gabungkan drone dan laptop ke jaringan itu, lalu gunakan IP VPN laptop sebagai tujuan. Lihat [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/).

> **Atur failsafe GCS sebelum terbang lewat LTE**
>
> Link seluler bisa terputus. Pastikan flight controller sudah mengatur failsafe GCS (`FS_GCS_ENABLE` di ArduPilot, `NAV_DLL_ACT` di PX4). Bilah atas menampilkan **Failsafe GCS diaktifkan** atau **Failsafe GCS dinonaktifkan**.

## Langkah berikutnya

- [Dua kamera, pergantian RC, dan dual stream](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/)
- [Rekam setiap penerbangan di drone](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/)
- [Koreksi RTK lewat 4G dengan NTRIP](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/ntrip-rtk/)
- [Pasangkan drone dengan Fleet Manager](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/id/get-started/quick-start/
