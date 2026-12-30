# Jaringan

> Lihat setiap antarmuka jaringan di drone dan pilih apakah Wi-Fi atau modem 4G/LTE yang membawa lalu lintas, agar link tetap lewat seluler saat Anda terbang di luar jangkauan Wi-Fi.

Halaman **Jaringan** menampilkan setiap antarmuka jaringan di drone (Ethernet, Wi-Fi, modem, VPN) dan mana yang menjadi rute default. Di sini Anda juga memilih apakah Wi-Fi atau modem seluler yang diutamakan saat keduanya tersambung. Buka **Jaringan** di bilah samping.

![Halaman Jaringan dengan kartu ringkasan, Prioritas jaringan diatur ke Auto, dan tabel antarmuka yang berisi eth0 dan wlan0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Jaringan dengan Auto (bawaan sistem) aktif dan Wi-Fi sebagai rute default.*

## Pilih prioritas jaringan

Saat Wi-Fi dan modem sama-sama tersambung, Linux mengirim lalu lintas lewat yang memiliki metrik rute terendah. **Prioritas jaringan** mengatur metrik itu untuk Anda:

| Opsi | Gunakan saat | Efek |
| --- | --- | --- |
| **Prioritas WiFi (Mode dalam ruangan)** | Di meja kerja atau di rumah, untuk menghemat data seluler. | Metrik Wi-Fi 100, metrik modem 600. |
| **Prioritas modem (Mode luar ruangan)** | Sebelum setiap penerbangan lewat seluler. | Metrik modem 100, metrik Wi-Fi 600. |
| **Auto (bawaan sistem)** | Anda tidak ingin UAVcast-Pro mengubah apa pun. | Metrik bawaan NetworkManager. |

> **Beralih ke Prioritas modem sebelum lepas landas**
>
> Jika drone lepas landas dengan prioritas Wi-Fi, link tetap di Wi-Fi sampai Wi-Fi hilang, lalu harus berpindah ke modem di udara. Itu menyebabkan terputusnya telemetri dan video. Pilih **Prioritas modem (Mode luar ruangan)** di darat.

Perubahan langsung berlaku pada koneksi aktif tanpa memulainya ulang (*Menerapkan perubahan...*).

> **Koneksi mana yang diubah**
>
> Metrik Wi-Fi diatur pada koneksi NetworkManager bernama `preconfigured`, yaitu nama yang diberikan Raspberry Pi Imager untuk Wi-Fi yang Anda masukkan saat flashing. Wi-Fi yang diatur dengan cara lain tetap memakai metriknya sendiri, dan Ethernet tidak pernah diubah.

## Informasi antarmuka

Kartu ringkasan menampilkan **Antarmuka aktif**, **Gateway default** (dan antarmuka yang dilaluinya), dan **Total antarmuka**. **Antarmuka jaringan** mencantumkan setiap antarmuka dengan **Nama**, **Alamat IP**, **Gateway**, **Status** (**Aktif**, **Nonaktif**, **VPN**), **Kecepatan**, **Jenis**, dan mana yang berstatus **Default**.

Nama antarmuka yang umum:

| Nama | Keterangan |
| --- | --- |
| `eth0`, `end0` | Ethernet (kabel) |
| `wlan0` | Wi-Fi |
| `ppp0`, `wwan0` | Modem tradisional |
| `usb0`, `eth1` | Modem HiLink |
| `zt…` | ZeroTier |
| `tailscale0` | Tailscale |

Source: https://docs.uavmatrix.com/id/uavcast-pro/connectivity/networks/
