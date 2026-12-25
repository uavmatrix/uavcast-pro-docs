# Terbang di luar jarak pandang lewat 4G

> Terbangkan drone lewat 4G/LTE dengan UAVcast-Pro, modem seluler, dan VPN Fleet Manager, dengan telemetri dan video langsung di QGroundControl atau Mission Planner.

Panduan ini membawa drone dari meja kerja sampai terbang di atas jaringan seluler: telemetri dan video langsung di QGroundControl atau Mission Planner, selama kedua sisinya punya jangkauan seluler. Panduan ini memakai VPN dari [Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/) yang sudah termasuk dalam lisensi UAVcast-Pro Anda, jadi kedua sisi tidak memerlukan IP publik atau port forwarding.

**Waktu:** sekitar satu jam. **Yang Anda perlukan:**

- Komputer pendamping (Raspberry Pi 4 atau 5, atau [papan yang didukung](https://docs.uavmatrix.com/id/reference/supported-hardware/) lainnya) dengan UAVcast-Pro yang sudah [terpasang](https://docs.uavmatrix.com/id/get-started/installation/) dan [lisensinya sudah diaktifkan](https://docs.uavmatrix.com/id/get-started/license-activation/).
- Flight controller MAVLink (ArduPilot atau PX4), kabel data USB atau kabel TELEM.
- Modem USB 4G/LTE dan kartu SIM data. Nonaktifkan PIN SIM di ponsel terlebih dahulu, supaya tidak repot.
- Kamera, jika Anda ingin video.
- Laptop dengan QGroundControl atau Mission Planner, dan [klien Tailscale](https://tailscale.com/download).
- [Organisasi Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/set-up-organization/) tempat Anda menjadi Owner atau Admin.

> **Aturan untuk terbang di luar jarak pandang**
>
> Terbang di luar jarak pandang visual (BVLOS) memerlukan izin di sebagian besar negara. UAVcast-Pro hanya menyediakan link; persetujuan operasional, penilaian risiko, dan failsafe menjadi tanggung jawab Anda.

## Cara kerjanya

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetri dan video di port dari binding stream
```

Drone mengirim MAVLink dan video H.264 ke alamat VPN laptop Anda. VPN membuat laptop bisa dijangkau lewat 4G seolah-olah keduanya berada di jaringan lokal yang sama.

> **Lebih suka memakai VPN sendiri?**
>
> Anda bisa memakai jaringan ZeroTier atau tailnet Tailscale sendiri sebagai pengganti Fleet Manager: lihat [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/) dan [Akses jarak jauh dengan Tailscale](https://docs.uavmatrix.com/id/guides/remote-access-tailscale/). Langkah 1, 2, dan 7 sampai 9 di bawah tetap sama.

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

## 3. Aktifkan VPN di Fleet Manager

Di Fleet Manager, buka **Jaringan**. Jika muncul **Aktifkan jaringan VPN**, pilih itu. Ini membuat jaringan privat organisasi Anda. Lihat [Jaringan dan VPN](https://docs.uavmatrix.com/id/fleet-manager/network/).

## 4. Pasangkan drone dan masukkan ke VPN

1. Di UAVcast-Pro, buka **Manajemen → Manajemen Fleet** lalu pilih **Hubungkan ke Fleet Manager**. Catat kode 8 digit.
2. Di Fleet Manager, buka **Armada → Pasangkan perangkat**, masukkan kode, lalu konfirmasi perangkatnya.
3. Pada langkah **Koneksi VPN**, biarkan **Aktifkan VPN untuk UAV ini** tercentang lalu pilih **Selesaikan pemasangan**.
4. Drone muncul di **Jaringan → Perangkat terhubung** dengan jenis **UAV** dan alamat `100.x.y.z`.

Panduan lengkap: [Tambahkan drone pertama ke Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).

## 5. Masukkan laptop ke VPN

1. Pasang Tailscale di laptop. Anda tidak perlu akun Tailscale: Fleet Manager menjalankan server VPN sendiri.
2. Di Fleet Manager, pada **Jaringan → Perangkat**, salin **Perintah koneksi GCS** di bawah **Hubungkan perangkat** lalu jalankan di laptop sebagai administrator (`sudo` di macOS dan Linux).
3. Laptop muncul di **Perangkat terhubung**. Di kolom **Jenis**, pilih **Atur**, pilih **Stasiun kendali darat (GCS)**, lalu pilih **Selesaikan penyiapan**.
4. Uji: `ping <drone VPN IP>` dari laptop. Sekarang Anda bisa membuka antarmuka web drone di `http://<drone VPN IP>/`.

Detail dan tangkapan layar: [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

## 6. Kirim telemetri dan video ke laptop

1. Di Fleet Manager, buka **Jaringan → Binding stream** lalu pilih **Tambah binding**.
2. Pilih drone dan laptop, lalu pilih **Buat binding**. Fleet Manager mengirim tujuan ke drone; tujuan itu muncul di halaman **Stasiun Darat** drone dengan ikon awan.
3. Baca port video dan telemetri binding di kolom **Port**. Untuk drone pertama di satu laptop, port tersebut adalah bawaan, yaitu `5600` dan `14550`.
4. Di laptop, izinkan UDP masuk di port-port itu pada firewall (perintahnya ada di [Tidak ada video, pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Jalankan kamera

1. Buka **Kamera → Pengaturan kamera**, atur **Aktifkan kamera?** ke **Ya**, lalu pilih kamera di **Pilih kamera**.
2. Untuk LTE, mulai dengan **Resolusi** 1280×720, **Pilih FPS** 15–20, dan **Bitrate:** sekitar 1000–1500 kbps.
3. Pengaturan tersimpan otomatis saat Anda mengubahnya. Tekan **Mulai** jika kamera belum berjalan.

## 8. Buka stasiun darat

- **QGroundControl** terhubung ke UDP 14550 secara otomatis. Untuk video, atur **Source** ke **UDP h.264 Video Stream** pada port video binding di pengaturan video.
- **Mission Planner**: pilih **UDP**, tekan **Connect**, lalu masukkan port telemetri binding. Untuk video, atur sumber GStreamer seperti dijelaskan di halaman [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/).

## 9. Uji di 4G sebelum terbang

1. Matikan Wi-Fi komputer pendamping, atau bawa drone menjauh darinya, supaya satu-satunya jalur adalah modem.
2. Periksa dashboard: **Seluler** terhubung, **VPN** terhubung, **Stasiun darat** *Mengirim*, **Video** berjalan.
3. Pantau link selama 10 menit di darat, idealnya di lokasi lepas landas. Perhatikan video yang membeku dan telemetri yang terputus.
4. Di **Flight controller → Koneksi**, periksa **Informasi Failsafe GCS**. Jika menampilkan **Peringatan - Failsafe Dinonaktifkan**, aktifkan failsafe GCS di flight controller (ArduPilot: `FS_GCS_ENABL` pada Plane, `FS_GCS_ENABLE` pada Copter; PX4: `NAV_DLL_ACT`) lalu pilih tindakannya, supaya drone bertindak sendiri saat link putus.

> **Rekam setiap penerbangan**
>
> Aktifkan **Rekam otomatis saat armed** di **Kamera → Rekaman → Pengaturan**. Anda mendapat video dan log telemetri setiap penerbangan untuk ditinjau nanti: [Rekam penerbangan dan tinjau ulang](https://docs.uavmatrix.com/id/guides/recording-flight-review/).

> **UAVnet akan dihentikan**
>
> UAVnet, pengontrol ZeroTier yang di-host UAVmatrix, akan dihentikan dan digantikan oleh Fleet Manager. Jika drone Anda saat ini memakai jaringan UAVnet, pindahkan ke VPN Fleet Manager seperti dijelaskan di atas.

## Langkah berikutnya

- [Kirim ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/)
- [Tambahkan koreksi RTK dari caster NTRIP](https://docs.uavmatrix.com/id/guides/rtk-ntrip-caster/)
- Mengelola beberapa drone? [Siapkan armada dengan Fleet Manager](https://docs.uavmatrix.com/id/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/id/guides/bvlos-4g/
