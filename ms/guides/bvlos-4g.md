# Terbang melampaui penglihatan visual melalui 4G

> Terbangkan dron melalui 4G/LTE dengan UAVcast-Pro, modem selular dan VPN Tailscale atau ZeroTier anda sendiri, dengan telemetri dan video langsung dalam QGroundControl atau Mission Planner.

Panduan ini membawa dron anda dari meja kerja ke penerbangan melalui rangkaian selular: telemetri dan video langsung dalam QGroundControl atau Mission Planner, di mana sahaja kedua-dua hujung mempunyai liputan. Melalui 4G dron tidak mempunyai alamat awam yang boleh dicapai oleh komputer riba anda, jadi dron dan komputer riba menyertai VPN yang sama — tailnet Tailscale atau rangkaian ZeroTier anda sendiri — dan kedua-dua pihak tidak memerlukan IP awam atau pemajuan port.

[Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/) memaparkan dan mengawal dron tanpa sebarang VPN; panduan ini untuk apabila anda juga mahukan stesen darat sendiri di atasnya.

**Masa:** kira-kira sejam. **Anda perlukan:**

- Komputer pendamping (Raspberry Pi 4 atau 5, atau [papan yang disokong](https://docs.uavmatrix.com/ms/reference/supported-hardware/) lain) dengan UAVcast-Pro [dipasang](https://docs.uavmatrix.com/ms/get-started/installation/) dan [lesen diaktifkan](https://docs.uavmatrix.com/ms/get-started/license-activation/).
- Pengawal penerbangan MAVLink (ArduPilot atau PX4), kabel data USB atau pendawaian TELEM.
- Modem USB 4G/LTE dan kad SIM data. Nyahdayakan PIN SIM dalam telefon dahulu, ia menjimatkan masalah.
- Kamera, jika anda mahukan video.
- Komputer riba dengan QGroundControl atau Mission Planner, dan [klien Tailscale](https://tailscale.com/download) atau ZeroTier.
- Tailnet Tailscale atau rangkaian ZeroTier anda sendiri, dengan akaun yang boleh anda gunakan untuk log masuk peranti.

> **Peraturan untuk penerbangan melampaui garis penglihatan visual**
>
> Penerbangan melampaui garis penglihatan visual (BVLOS) memerlukan kebenaran di kebanyakan negara. UAVcast-Pro menyediakan pautan; kelulusan operasi, penilaian risiko dan failsafe adalah tanggungjawab anda.

## How it fits together

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Dron menghantar MAVLink dan video H.264 ke alamat VPN komputer riba anda. VPN menjadikan komputer riba boleh dicapai melalui 4G seolah-olah kedua-duanya berada pada rangkaian setempat yang sama.

## 1. Connect the flight controller

1. Pasangkan pengawal penerbangan ke komputer pendamping melalui USB, atau sambungkan port TELEM (TX→RX, RX→TX, GND→GND) dan dayakan MAVLink pada port itu (`SERIALx_PROTOCOL = 2` pada ArduPilot, `MAV_x_CONFIG` pada PX4).
2. Dalam UAVcast-Pro, buka **Pengawal penerbangan → Sambungan**. Pilih **USB** atau **UART / Serial** di bawah **Jenis pautan**, dan biarkan **Port** serta **Kadar baud** pada **Automatik**.
3. Tunggu status **Bersambung** dan kenderaan dalam **Kenderaan**. Jika ia kekal pada **Tiada heartbeat**, lihat [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/).

## 2. Set up the modem

1. Pasang modem dan buka **Modem**.
2. Tetapkan **Dayakan modem selular?** kepada **Ya** dan pilih **Jenis modem**: **HiLink** untuk modem yang bertindak sebagai penyesuai rangkaian USB (contohnya Huawei E3372h), **Tradisional (PPP)** untuk yang lain.
3. Untuk modem Tradisional, biarkan **Nama Titik Akses (Pilihan)** kosong. UAVcast-Pro mencari APN untuk SIM anda dan mengingatinya.
4. Di bawah **Maklumat Modem**, tunggu pengendali mudah alih dan alamat IPv4.
5. Pergi ke **Rangkaian** dan pilih **Keutamaan Modem (Mod Luar)**, supaya trafik keluar melalui modem walaupun Wi-Fi ada berdekatan.

Butiran: [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/). Jika modem bersambung tetapi tiada apa yang dimuatkan: [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).

## 3. Put the drone on a VPN

1. Dalam UAVcast-Pro, buka tetapan **VPN** dan tetapkan **Dayakan VPN** kepada **Ya**.
2. Pilih **Tailscale** atau **ZeroTier** dan log masuk dron: untuk Tailscale, gunakan **Log Masuk Web → Jana URL Log Masuk** atau **Kunci Pengesahan**; untuk ZeroTier, masukkan **ID Rangkaian** anda dan benarkan dron dalam pengawal ZeroTier anda.
3. Tunggu sehingga **Maklumat VPN** memaparkan **Bersambung** dengan alamat `100.x.y.z` (Tailscale) atau `10.x` (ZeroTier).

Butiran: [Capai dron anda melalui 4G dengan VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/) dan [Akses jauh dengan Tailscale](https://docs.uavmatrix.com/ms/guides/remote-access-tailscale/).

## 4. Put the laptop on the same VPN

1. Pasang klien Tailscale atau ZeroTier pada komputer riba dan sertai tailnet atau rangkaian yang sama.
2. Catat alamat VPN komputer riba: `tailscale ip` (atau aplikasi Tailscale), atau alamat penyesuai ZeroTier.
3. Uji: `ping <drone VPN IP>` dari komputer riba. Anda kini boleh membuka antara muka web dron di `http://<drone VPN IP>/`.

## 5. Send telemetry and video to the laptop

1. Dalam UAVcast-Pro, buka **Ground Control Stations** dan **Add Destination**.
2. Dalam **Destination IP or Host**, masukkan alamat **VPN** komputer riba, bukan alamat Wi-Finya.
3. Tetapkan port telemetri dan video. Lalainya ialah `14550` dan `5600`. Hidupkan **Telemetry** dan **Video**.
4. Pada komputer riba, benarkan UDP masuk pada port tersebut dalam tembok api (arahan dalam [Tiada video, semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Start the camera

1. Buka **Camera → Camera settings**, tetapkan **Enable Camera?** kepada **Yes** dan pilih kamera dalam **Select Camera**.
2. Untuk LTE, mulakan dengan **Resolution** 1280×720, **Select FPS** 15–20 dan **Bitrate:** sekitar 1000–1500 kbps.
3. Tetapan disimpan semasa anda menukarnya. Tekan **Start** jika kamera belum berjalan.

## 7. Open the ground station

- **QGroundControl** bersambung ke UDP 14550 dengan sendirinya. Untuk video, tetapkan **Source** kepada **UDP h.264 Video Stream** pada port video destinasi dalam tetapan video.
- **Mission Planner**: pilih **UDP**, tekan **Connect**, masukkan port telemetri destinasi. Untuk video, tetapkan sumber GStreamer seperti diterangkan pada halaman [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/).

## 8. Test on 4G before you fly

1. Matikan Wi-Fi komputer pendamping, atau bawa dron jauh daripadanya, supaya satu-satunya laluan ialah modem.
2. Semak papan pemuka: **Cellular** bersambung, **VPN** bersambung, **Ground station** *Sending*, **Video** berjalan.
3. Pantau pautan selama 10 minit di darat, sebaik-baiknya di tapak berlepas. Cari video yang beku dan jurang telemetri.
4. Pada **Flight Controller → Connection**, semak **GCS Failsafe Information**. Jika ia memaparkan **Warning - Failsafe Disabled**, dayakan failsafe GCS pada pengawal penerbangan (ArduPilot: `FS_GCS_ENABL` pada Plane, `FS_GCS_ENABLE` pada Copter; PX4: `NAV_DLL_ACT`) dan pilih tindakannya, supaya dron bertindak sendiri apabila pautan terputus.

> **Rakam setiap penerbangan**
>
> Hidupkan **Record automatically when armed** di bawah **Camera → Recordings → Settings**. Anda mendapat video dan log telemetri bagi setiap penerbangan untuk semakan kemudian: [Rakam dan semak penerbangan](https://docs.uavmatrix.com/ms/guides/recording-flight-review/).

> **UAVnet sedang dihentikan**
>
> UAVnet, pengawal ZeroTier yang dihoskan oleh UAVmatrix, sedang dihentikan. Jika dron anda menggunakan rangkaian UAVnet hari ini, pindahkannya ke rangkaian Tailscale atau ZeroTier anda sendiri seperti diterangkan di atas.

## Next steps

- [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/)
- [Tambah pembetulan RTK dari pengagih NTRIP](https://docs.uavmatrix.com/ms/guides/rtk-ntrip-caster/)
- Mengurus beberapa dron? [Sediakan armada dengan Fleet Manager](https://docs.uavmatrix.com/ms/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ms/guides/bvlos-4g/
