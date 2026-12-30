# Android dan tablet

> Terima telemetri dan video langsung UAVcast-Pro pada telefon atau tablet Android dengan QGroundControl, melalui Wi-Fi atau 4G melalui VPN, serta pilihan pelayar untuk iPad.

QGroundControl untuk Android menerima telemetri UAVcast-Pro pada UDP 14550 dan video pada UDP 5600, sama seperti versi desktop. Melalui 4G, pasang aplikasi Tailscale atau ZeroTier pada tablet supaya dron boleh mencapainya.

## Sediakan QGroundControl pada Android

1. Pasang **QGroundControl** dari [Google Play](https://play.google.com/store/apps/details?id=org.mavlink.qgroundcontrol).

2. Sambungkan tablet ke rangkaian yang dihantar oleh dron:

   - **Wi-Fi yang sama**: cari alamat IP tablet di bawah **Settings → Wi-Fi → (rangkaian anda) → Advanced** atau yang serupa.
   - **Melalui 4G**: pasang aplikasi [ZeroTier One](https://play.google.com/store/apps/details?id=com.zerotier.one) atau [Tailscale](https://play.google.com/store/apps/details?id=com.tailscale.ipn), sertai rangkaian yang sama dengan dron (lihat [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/)), dan catat alamat VPN tablet.

3. Pada dron, tambah destinasi pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan IP tablet, **Dayakan Telemetri** dan **Dayakan Video** dihidupkan.

4. Buka QGroundControl. Kenderaan itu muncul apabila telemetri tiba.

5. Untuk video: ikon **Q** → **Application Settings** → **Video** (pada versi lama, bahagian **Video** dalam **General**), tetapkan **Source** kepada **UDP h.264 Video Stream** dan semak bahawa alamat UDP menggunakan port `5600`.

Apabila ia berfungsi, paparan **Fly** menunjukkan dron pada peta dengan mod penerbangan dan bateri dalam bar alat, dan gambar kamera dalam tetingkap video kecil di penjuru. Ketik tetingkap untuk menukar video dan peta.

> **Kekalkan aplikasi VPN bersambung**
>
> Android mungkin menghentikan aplikasi VPN di latar belakang untuk menjimatkan bateri. Kecualikan ZeroTier atau Tailscale daripada pengoptimuman bateri, dan kekalkan VPN dihidupkan semasa menerbang.

Butiran tetapan video, mod kependaman rendah dan masalah biasa ada dalam [halaman QGroundControl](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/qgroundcontrol/).

## iPad, iPhone dan peranti lain: gunakan pelayar

Antara muka web UAVcast-Pro berjalan dalam mana-mana pelayar moden. Pada iPad atau telefon, buka `http://<drone-ip>` (alamat VPN melalui 4G) dan gunakan [Peta Penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/): peta langsung, HUD kokpit, video kamera, ARM/nyahdiarmkan dan RTL. Video di situ ialah pratonton langsung (WebRTC), jadi pelayar mesti boleh mencapai port 8889 pada dron.

## Masalah biasa

| Gejala | Penyelesaian |
| --- | --- |
| Kenderaan tidak muncul melalui 4G | Aplikasi VPN pada tablet dimatikan atau destinasi menggunakan IP Wi-Fi. Gunakan alamat VPN tablet. |
| Berfungsi sehingga skrin dimatikan | Android menjeda aplikasi VPN. Matikan pengoptimuman bateri untuknya. |
| Telemetri berfungsi, tiada video | Semak **Dayakan Video**, kamera, dan tetapan sumber video dalam QGroundControl. |

Source: https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/android/
