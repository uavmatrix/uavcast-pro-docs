# Rangkaian

> Lihat setiap antara muka rangkaian pada dron dan pilih sama ada Wi-Fi atau modem 4G/LTE membawa trafik, supaya pautan kekal pada selular apabila anda terbang keluar dari jarak Wi-Fi.

Halaman Rangkaian memaparkan setiap antara muka rangkaian pada dron (Ethernet, Wi-Fi, modem, VPN) dan yang mana satu ialah laluan lalai. Di sinilah anda juga memilih sama ada Wi-Fi atau modem selular diutamakan apabila kedua-duanya bersambung. Buka **Rangkaian** di bar sisi.

![Halaman Rangkaian dengan kad ringkasan, Keutamaan Rangkaian ditetapkan kepada Auto (Lalai Sistem), dan jadual antara muka yang menyenaraikan eth0 dan wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Rangkaian dengan Auto (Lalai Sistem) aktif dan Wi-Fi sebagai laluan lalai.*

## Pilih keutamaan rangkaian

Apabila Wi-Fi dan modem kedua-duanya bersambung, Linux menghantar trafik melalui yang mempunyai metrik laluan terendah. **Keutamaan Rangkaian** menetapkan metrik itu untuk anda:

| Pilihan | Gunakan apabila | Kesan |
| --- | --- | --- |
| **Keutamaan WiFi (Mod Dalam)** | Di meja ujian atau di rumah, untuk menjimatkan data mudah alih. | Metrik Wi-Fi 100, metrik modem 600. |
| **Keutamaan Modem (Mod Luar)** | Sebelum setiap penerbangan melalui selular. | Metrik modem 100, metrik Wi-Fi 600. |
| **Auto (Lalai Sistem)** | Anda tidak mahu UAVcast-Pro menukar apa-apa. | Metrik NetworkManager sendiri. |

> **Tukar kepada Keutamaan Modem sebelum berlepas**
>
> Jika dron berlepas dengan keutamaan Wi-Fi, pautan kekal pada Wi-Fi sehingga Wi-Fi hilang, dan kemudian terpaksa beralih ke modem semasa di udara. Itu menyebabkan jurang dalam telemetri dan video. Pilih **Keutamaan Modem (Mod Luar)** di darat.

Perubahan digunakan pada sambungan aktif tanpa memulakan semula sambungan itu (*Menggunakan perubahan...*).

> **Sambungan mana yang diubah**
>
> Metrik Wi-Fi ditetapkan pada sambungan NetworkManager bernama `preconfigured`, iaitu nama yang diberikan oleh Raspberry Pi Imager kepada Wi-Fi yang anda masukkan semasa memflash. Wi-Fi yang disediakan dengan cara lain mengekalkan metriknya sendiri, dan Ethernet tidak pernah diubah.

## Maklumat antara muka

Kad ringkasan memaparkan **Antara Muka Aktif**, **Get Laluan Lalai** (dan antara muka yang dilaluinya) dan **Jumlah Antara Muka**. **Antara Muka Rangkaian** menyenaraikan setiap antara muka dengan **Nama**, **Alamat IP**, **Gateway**, **Status** (**Aktif**, **Tidak aktif**, **VPN**), **Kelajuan**, **Jenis** dan antara muka yang **Lalai**.

Nama antara muka yang biasa:

| Nama | Maksudnya |
| --- | --- |
| `eth0`, `end0` | Ethernet berwayar |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Modem tradisional |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/networks/
