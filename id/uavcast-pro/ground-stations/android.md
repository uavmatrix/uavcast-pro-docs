# Android dan tablet

> Terima telemetri dan video UAVcast-Pro di ponsel atau tablet Android dengan QGroundControl, lewat Wi-Fi atau 4G melalui VPN, plus opsi browser untuk iPad.

QGroundControl untuk Android menerima telemetri UAVcast-Pro di UDP 14550 dan video di UDP 5600, sama persis seperti versi desktop. Lewat 4G, pasang aplikasi Tailscale atau ZeroTier di tablet agar drone bisa menjangkaunya.

## Atur QGroundControl di Android

1. Pasang **QGroundControl** dari [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Hubungkan tablet ke jaringan tempat drone mengirim:

   - **Wi-Fi yang sama**: cari IP tablet di **Pengaturan → Wi-Fi → (jaringan Anda) → Lanjutan** atau yang serupa.
   - **Lewat 4G**: pasang aplikasi [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) atau [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), bergabung ke jaringan yang sama dengan drone (lihat [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/)), dan catat alamat VPN tablet.

3. Di drone, tambahkan tujuan di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) dengan IP tablet, lalu nyalakan **Aktifkan Telemetri** dan **Aktifkan Video**.

4. Buka QGroundControl. Kendaraan muncul saat telemetri tiba.

5. Untuk video: ikon **Q** → **Application Settings** → **Video** (pada versi lama, bagian **Video** di **General**), atur **Source** ke **UDP h.264 Video Stream** dan pastikan alamat UDP memakai port `5600`.

Saat berhasil, tampilan **Fly** menampilkan drone di peta dengan mode terbang dan baterai di toolbar, serta gambar kamera di jendela video kecil di pojok. Ketuk jendela itu untuk menukar video dan peta.

> **Biarkan aplikasi VPN tetap tersambung**
>
> Android mungkin menghentikan aplikasi VPN di latar belakang untuk menghemat baterai. Kecualikan ZeroTier atau Tailscale dari pengoptimalan baterai, dan biarkan VPN tetap menyala saat terbang.

Rincian pengaturan video, mode latensi rendah, dan masalah umum ada di [halaman QGroundControl](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone, dan perangkat lain: gunakan browser

Antarmuka web UAVcast-Pro berjalan di browser modern mana pun. Di iPad atau ponsel, buka `http://<drone-ip>` (alamat VPN lewat 4G) dan gunakan [Peta Penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/): peta langsung, HUD kokpit, video kamera, arm/disarm, dan RTL. Video di sana adalah pratinjau langsung (WebRTC), sehingga browser harus bisa menjangkau port 8889 pada drone.

## Masalah umum

| Gejala | Solusi |
| --- | --- |
| Kendaraan tidak pernah muncul lewat 4G | Aplikasi VPN di tablet mati atau tujuannya memakai IP Wi-Fi. Gunakan alamat VPN tablet. |
| Berfungsi sampai layar mati | Android menjeda aplikasi VPN. Nonaktifkan pengoptimalan baterai untuk aplikasi itu. |
| Telemetri berfungsi, tidak ada video | Periksa **Aktifkan Video**, kamera, dan pengaturan sumber video di QGroundControl. |

Source: https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/android/
