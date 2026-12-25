# Terbang di luar penglihatan visual melalui 4G

> Terbangkan dron melalui 4G/LTE dengan UAVcast-Pro, modem selular dan VPN Fleet Manager, dengan telemetri dan video langsung dalam QGroundControl atau Mission Planner.

Panduan ini membawa dron anda dari meja kerja ke penerbangan melalui rangkaian selular: telemetri dan video langsung dalam QGroundControl atau Mission Planner, di mana sahaja kedua-dua hujung mempunyai liputan mudah alih. Ia menggunakan VPN yang disertakan dengan [Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/), yang termasuk dalam lesen UAVcast-Pro anda, jadi kedua-dua pihak tidak memerlukan IP awam atau pemajuan port.

**Masa:** kira-kira sejam. **Anda perlukan:**

- Komputer pendamping (Raspberry Pi 4 atau 5, atau [papan yang disokong](https://docs.uavmatrix.com/ms/reference/supported-hardware/) lain) dengan UAVcast-Pro [dipasang](https://docs.uavmatrix.com/ms/get-started/installation/) dan [lesen diaktifkan](https://docs.uavmatrix.com/ms/get-started/license-activation/).
- Pengawal penerbangan MAVLink (ArduPilot atau PX4), kabel data USB atau pendawaian TELEM.
- Modem USB 4G/LTE dan kad SIM data. Nyahdayakan PIN SIM dalam telefon dahulu, ia menjimatkan masalah.
- Kamera, jika anda mahukan video.
- Komputer riba dengan QGroundControl atau Mission Planner, dan [klien Tailscale](https://tailscale.com/download).
- Sebuah [organisasi Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/set-up-organization/) di mana anda ialah Pemilik atau Admin.

> **Peraturan untuk penerbangan di luar garis penglihatan visual**
>
> Penerbangan di luar garis penglihatan visual (BVLOS) memerlukan kebenaran di kebanyakan negara. UAVcast-Pro menyediakan pautan; kelulusan operasi, penilaian risiko dan failsafe adalah tanggungjawab anda.

## Cara ia berfungsi bersama

```text
Pengawal penerbangan ──USB/UART── UAVcast-Pro ──4G──► internet ──► komputer riba
                                       │                                    │
                                       └──── Fleet Manager VPN ─────────────┘
                  telemetri dan video pada port pengikatan strim
```

Dron menghantar MAVLink dan video H.264 ke alamat VPN komputer riba anda. VPN menjadikan komputer riba boleh dicapai melalui 4G seolah-olah kedua-duanya berada pada rangkaian setempat yang sama.

> **Lebih suka menjalankan VPN sendiri?**
>
> Anda boleh guna rangkaian ZeroTier atau tailnet Tailscale sendiri dan bukannya Fleet Manager: lihat [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/) dan [Akses jauh dengan Tailscale](https://docs.uavmatrix.com/ms/guides/remote-access-tailscale/). Langkah 1, 2 dan 7 hingga 9 di bawah kekal sama.

## 1. Sambungkan pengawal penerbangan

1. Pasangkan pengawal penerbangan ke komputer pendamping melalui USB, atau sambungkan port TELEM (TX→RX, RX→TX, GND→GND) dan dayakan MAVLink pada port itu (`SERIALx_PROTOCOL = 2` pada ArduPilot, `MAV_x_CONFIG` pada PX4).
2. Dalam UAVcast-Pro, buka **Pengawal penerbangan → Sambungan**. Pilih **USB** atau **UART / Serial** di bawah **Jenis pautan**, dan biarkan **Port** serta **Kadar baud** pada **Automatik**.
3. Tunggu status **Bersambung** dan kenderaan dalam **Kenderaan**. Jika ia kekal pada **Tiada heartbeat**, lihat [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/).

## 2. Sediakan modem

1. Pasang modem dan buka **Modem**.
2. Tetapkan **Dayakan modem selular?** kepada **Ya** dan pilih **Jenis modem**: **HiLink** untuk modem yang bertindak sebagai penyesuai rangkaian USB (contohnya Huawei E3372h), **Tradisional (PPP)** untuk yang lain.
3. Untuk modem Tradisional, biarkan **Nama Titik Akses (Pilihan)** kosong. UAVcast-Pro mencari APN untuk SIM anda dan mengingatinya.
4. Di bawah **Maklumat Modem**, tunggu pengendali mudah alih dan alamat IPv4.
5. Pergi ke **Rangkaian** dan pilih **Keutamaan Modem (Mod Luar)**, supaya trafik keluar melalui modem walaupun Wi-Fi ada berdekatan.

Butiran: [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/). Jika modem bersambung tetapi tiada apa yang dimuatkan: [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).

## 3. Hidupkan VPN dalam Fleet Manager

Dalam Fleet Manager, buka **Rangkaian**. Jika ia memaparkan **Dayakan rangkaian VPN**, pilihnya. Ini mencipta rangkaian persendirian organisasi anda. Lihat [Rangkaian dan VPN](https://docs.uavmatrix.com/ms/fleet-manager/network/).

## 4. Pasangkan dron dan letakkannya pada VPN

1. Dalam UAVcast-Pro, pergi ke **Pengurusan → Pengurusan Fleet** dan pilih **Sambung ke Fleet Manager**. Catat kod 8 digit.
2. Dalam Fleet Manager, pergi ke **Armada → Pasangkan peranti**, masukkan kod dan sahkan peranti.
3. Pada langkah **Sambungan VPN**, kekalkan **Dayakan VPN untuk UAV ini** ditandakan dan pilih **Selesaikan pemasangan**.
4. Dron muncul di bawah **Rangkaian → Peranti bersambung** dengan jenis **UAV** dan alamat `100.x.y.z`.

Panduan penuh: [Tambah dron pertama anda ke Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).

## 5. Letakkan komputer riba pada VPN

1. Pasang Tailscale pada komputer riba. Anda tidak perlukan akaun Tailscale: Fleet Manager menjalankan pelayan VPN sendiri.
2. Dalam Fleet Manager, pada **Rangkaian → Peranti**, salin **Arahan sambungan GCS** di bawah **Sambungkan peranti** dan jalankannya pada komputer riba sebagai pentadbir (`sudo` pada macOS dan Linux).
3. Komputer riba muncul dalam **Peranti bersambung**. Dalam lajur **Jenis**, pilih **Konfigurasi**, pilih **Stesen kawalan darat (GCS)** dan pilih **Selesaikan persediaan**.
4. Ujian: `ping <drone VPN IP>` dari komputer riba. Anda kini boleh membuka antara muka web dron di `http://<drone VPN IP>/`.

Butiran dan tangkapan skrin: [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).

## 6. Hantar telemetri dan video ke komputer riba

1. Dalam Fleet Manager, pergi ke **Rangkaian → Pengikatan strim** dan pilih **Tambah pengikatan**.
2. Pilih dron dan komputer riba, kemudian pilih **Cipta pengikatan**. Fleet Manager menghantar destinasi ke dron; ia muncul pada halaman **Stesen Darat** dron dengan ikon awan.
3. Baca port video dan telemetri pada lajur **Port** pengikatan. Untuk dron pertama pada komputer riba, ini ialah nilai lalai, `5600` dan `14550`.
4. Pada komputer riba, benarkan UDP masuk pada port tersebut dalam tembok api (arahan dalam [Tiada video, semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Mulakan kamera

1. Buka **Kamera → Tetapan Kamera**, tetapkan **Dayakan Kamera?** kepada **Ya** dan pilih kamera dalam **Pilih Kamera**.
2. Untuk LTE, mulakan dengan **Resolusi** 1280×720, **Pilih FPS** 15–20 dan **Kadar bit:** sekitar 1000–1500 kbps.
3. Tetapan disimpan semasa anda menukarnya. Tekan **Mula** jika kamera belum berjalan.

## 8. Buka stesen darat

- **QGroundControl** bersambung ke UDP 14550 dengan sendirinya. Untuk video, tetapkan **Source** kepada **UDP h.264 Video Stream** pada port video pengikatan dalam tetapan video.
- **Mission Planner**: pilih **UDP**, tekan **Sambung**, masukkan port telemetri pengikatan. Untuk video, tetapkan sumber GStreamer seperti diterangkan pada halaman [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/).

## 9. Uji pada 4G sebelum anda terbang

1. Matikan Wi-Fi komputer pendamping, atau bawa dron jauh daripadanya, supaya satu-satunya laluan ialah modem.
2. Semak papan pemuka: **Selular** bersambung, **VPN** bersambung, **Stesen darat** *Menghantar*, **Video** berjalan.
3. Pantau pautan selama 10 minit di darat, sebaik-baiknya di tapak berlepas. Cari video yang beku dan jurang telemetri.
4. Pada **Pengawal penerbangan → Sambungan**, semak **Maklumat Failsafe GCS**. Jika ia memaparkan **Amaran - Failsafe Dilumpuhkan**, dayakan failsafe GCS pada pengawal penerbangan (ArduPilot: `FS_GCS_ENABL` pada Plane, `FS_GCS_ENABLE` pada Copter; PX4: `NAV_DLL_ACT`) dan pilih tindakannya, supaya dron bertindak sendiri apabila pautan terputus.

> **Rakam setiap penerbangan**
>
> Hidupkan **Rakam secara automatik apabila diarmkan** di bawah **Kamera → Rakaman → Tetapan**. Anda mendapat video dan log telemetri bagi setiap penerbangan untuk semakan kemudian: [Rakam dan semak penerbangan](https://docs.uavmatrix.com/ms/guides/recording-flight-review/).

> **UAVnet sedang dihentikan**
>
> UAVnet, pengawal ZeroTier yang dihoskan oleh UAVmatrix, sedang dihentikan dan digantikan oleh Fleet Manager. Jika dron anda menggunakan rangkaian UAVnet hari ini, pindahkannya ke VPN Fleet Manager seperti diterangkan di atas.

## Langkah seterusnya

- [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/)
- [Tambah pembetulan RTK dari pengagih NTRIP](https://docs.uavmatrix.com/ms/guides/rtk-ntrip-caster/)
- Mengurus beberapa dron? [Sediakan armada dengan Fleet Manager](https://docs.uavmatrix.com/ms/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/ms/guides/bvlos-4g/
