# Terbang di luar jarak pandang lewat 4G

> Terbangkan drone lewat 4G/LTE dengan UAVcast-Pro, modem seluler, dan VPN Tailscale atau ZeroTier milik Anda, dengan telemetri dan video langsung di QGroundControl atau Mission Planner.

Panduan ini membawa drone dari meja kerja sampai terbang di atas jaringan seluler: telemetri dan video langsung di QGroundControl atau Mission Planner, selama kedua sisinya punya jangkauan seluler. Lewat 4G drone tidak punya alamat publik yang bisa dijangkau laptop Anda, jadi drone dan laptop bergabung ke VPN yang sama — tailnet Tailscale atau jaringan ZeroTier milik Anda sendiri — dan tidak satu sisi pun memerlukan IP publik atau port forwarding.

[Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/) menampilkan dan mengendalikan drone tanpa VPN sama sekali; panduan ini untuk saat Anda juga ingin stasiun darat sendiri di atasnya.

**Waktu:** sekitar satu jam. **Yang Anda perlukan:**

- Komputer pendamping (Raspberry Pi 4 atau 5, atau [papan yang didukung](https://docs.uavmatrix.com/id/reference/supported-hardware/) lainnya) dengan UAVcast-Pro yang sudah [terpasang](https://docs.uavmatrix.com/id/get-started/installation/) dan [lisensinya sudah diaktifkan](https://docs.uavmatrix.com/id/get-started/license-activation/).
- Flight controller MAVLink (ArduPilot atau PX4), kabel data USB atau kabel TELEM.
- Modem USB 4G/LTE dan kartu SIM data. Nonaktifkan PIN SIM di ponsel terlebih dahulu, supaya tidak repot.
- Kamera, jika Anda ingin video.
- Laptop dengan QGroundControl atau Mission Planner, dan [klien Tailscale](https://tailscale.com/download) atau ZeroTier.
- Tailnet Tailscale atau jaringan ZeroTier milik Anda sendiri, dengan akun yang bisa dipakai untuk memasukkan perangkat.

> **Aturan untuk terbang di luar jarak pandang**
>
> Terbang di luar jarak pandang visual (BVLOS) memerlukan izin di sebagian besar negara. UAVcast-Pro hanya menyediakan link; persetujuan operasional, penilaian risiko, dan failsafe menjadi tanggung jawab Anda.

## Cara kerjanya

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Drone mengirim MAVLink dan video H.264 ke alamat VPN laptop Anda. VPN membuat laptop bisa dijangkau lewat 4G seolah-olah keduanya berada di jaringan lokal yang sama.

## 1. Hubungkan flight controller

1. Colokkan flight controller ke komputer pendamping lewat USB, atau sambungkan port TELEM (TX→RX, RX→TX, GND→GND) dan aktifkan MAVLink di port itu (`SERIALx_PROTOCOL = 2` di ArduPilot, `MAV_x_CONFIG` di PX4).
2. Di UAVcast-Pro, buka **Flight controller → Koneksi**. Pilih **USB** atau **UART / Serial** di bawah **Jenis tautan**, lalu biarkan **Port** dan **Baud rate** pada **Otomatis**.
3. Tunggu status **Terhubung** dan kendaraan muncul di **Kendaraan**. Jika tetap di **Tanpa heartbeat**, lihat [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/).

## 2. Siapkan modem

1. Colokkan modem dan buka **Modem**.
2. Atur **Aktifkan modem seluler?** ke **Ya** lalu pilih **Jenis modem**: **HiLink** untuk modem yang berfungsi sebagai adaptor jaringan USB (misalnya Huawei E3372h), **Tradisional (PPP)** untuk modem lainnya.
3. Untuk modem Tradisional, kosongkan **Access Point Name (opsional)**. UAVcast-Pro mencari APN untuk kartu SIM Anda dan menyimpannya.
4. Di bagian **Informasi modem**, tunggu sampai operator dan alamat IPv4 muncul.
5. Buka **Jaringan** dan pilih **Prioritas modem (Mode luar ruangan)**, supaya lalu lintas data lewat modem walaupun ada Wi-Fi di sekitar.

Detail: [Modem seluler](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/). Jika modem tersambung tetapi tidak ada yang bisa dimuat: [Modem tersambung, tanpa internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/).

## 3. Masukkan drone ke VPN

1. Di UAVcast-Pro, buka pengaturan **VPN** dan atur **Aktifkan VPN** ke **Ya**.
2. Pilih **Tailscale** atau **ZeroTier** dan masukkan drone ke jaringan: untuk Tailscale, gunakan **Login web → Buat URL login** atau **Kunci autentikasi**; untuk ZeroTier, masukkan **ID jaringan** Anda dan otorisasi drone di controller ZeroTier Anda.
3. Tunggu sampai **Informasi VPN** menampilkan **Terhubung** dengan alamat `100.x.y.z` (Tailscale) atau `10.x` (ZeroTier).

Detail: [Jangkau drone lewat 4G dengan VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/) dan [Akses jarak jauh dengan Tailscale](https://docs.uavmatrix.com/id/guides/remote-access-tailscale/).

## 4. Masukkan laptop ke VPN yang sama

1. Pasang klien Tailscale atau ZeroTier di laptop dan gabung ke tailnet atau jaringan yang sama.
2. Catat alamat VPN laptop: `tailscale ip` (atau aplikasi Tailscale), atau alamat adaptor ZeroTier.
3. Uji: `ping <drone VPN IP>` dari laptop. Sekarang Anda bisa membuka antarmuka web drone di `http://<drone VPN IP>/`.

## 5. Kirim telemetri dan video ke laptop

1. Di UAVcast-Pro, buka **Stasiun Darat** dan pilih **Tambah tujuan**.
2. Di **IP atau host tujuan**, masukkan alamat **VPN** laptop, bukan alamat Wi-Fi-nya.
3. Atur **Port telemetri** dan **Port video**. Bawaannya `14550` dan `5600`. Nyalakan **Aktifkan Telemetri** dan **Aktifkan Video**.
4. Di laptop, izinkan UDP masuk di port-port itu pada firewall (perintahnya ada di [Tidak ada video, pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Jalankan kamera

1. Buka **Kamera → Pengaturan kamera**, atur **Aktifkan kamera?** ke **Ya**, lalu pilih kamera di **Pilih kamera**.
2. Untuk LTE, mulai dengan **Resolusi** 1280×720, **Pilih FPS** 15–20, dan **Bitrate:** sekitar 1000–1500 kbps.
3. Pengaturan tersimpan otomatis saat Anda mengubahnya. Tekan **Mulai** jika kamera belum berjalan.

## 7. Buka stasiun darat

- **QGroundControl** terhubung ke UDP 14550 secara otomatis. Untuk video, atur **Source** ke **UDP h.264 Video Stream** pada port video tujuan di pengaturan video.
- **Mission Planner**: pilih **UDP**, tekan **Connect**, lalu masukkan port telemetri tujuan. Untuk video, atur sumber GStreamer seperti dijelaskan di halaman [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/).

## 8. Uji di 4G sebelum terbang

1. Matikan Wi-Fi komputer pendamping, atau bawa drone menjauh darinya, supaya satu-satunya jalur adalah modem.
2. Periksa dashboard: **Seluler** terhubung, **VPN** terhubung, **Stasiun darat** *Mengirim*, **Video** berjalan.
3. Pantau link selama 10 menit di darat, idealnya di lokasi lepas landas. Perhatikan video yang membeku dan telemetri yang terputus.
4. Di **Flight controller → Koneksi**, periksa **Informasi Failsafe GCS**. Jika menampilkan **Peringatan - Failsafe Dinonaktifkan**, aktifkan failsafe GCS di flight controller (ArduPilot: `FS_GCS_ENABL` pada Plane, `FS_GCS_ENABLE` pada Copter; PX4: `NAV_DLL_ACT`) lalu pilih tindakannya, supaya drone bertindak sendiri saat link putus.

> **Rekam setiap penerbangan**
>
> Aktifkan **Rekam otomatis saat armed** di **Kamera → Rekaman → Pengaturan**. Anda mendapat video dan log telemetri setiap penerbangan untuk ditinjau nanti: [Rekam penerbangan dan tinjau ulang](https://docs.uavmatrix.com/id/guides/recording-flight-review/).

> **UAVnet akan dihentikan**
>
> UAVnet, pengontrol ZeroTier yang di-host UAVmatrix, akan dihentikan. Jika drone Anda saat ini memakai jaringan UAVnet, pindahkan ke jaringan Tailscale atau ZeroTier milik Anda sendiri seperti dijelaskan di atas.

## Langkah berikutnya

- [Kirim ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/)
- [Tambahkan koreksi RTK dari caster NTRIP](https://docs.uavmatrix.com/id/guides/rtk-ntrip-caster/)
- Mengelola beberapa drone? [Siapkan armada dengan Fleet Manager](https://docs.uavmatrix.com/id/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/id/guides/bvlos-4g/
