# Buka UAVcast-Pro dari jarak jauh

> Akses pengaturan UAVcast-Pro drone dari mana saja lewat proxy bawaan Fleet Manager, tanpa VPN dan tanpa port forwarding.

Anda dapat mengubah pengaturan UAVcast-Pro drone (kamera, modem, stasiun darat, dan lainnya) tanpa berada di jaringan yang sama dengan drone. Di [halaman UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/), kartu **Aplikasi UAVcast** memiliki tombol **Open via Proxy**, yang menjangkau drone melalui koneksi terenkripsi Fleet Manager: drone daring mana pun, tanpa perlu VPN. Gunakan untuk perubahan konfigurasi dan pengelolaan dasar.

Proxy hanya untuk Pemilik dan Admin. Fleet Manager menolaknya untuk Pengamat dengan pesan **Akses ditolak. Hanya administrator yang dapat mengakses UAVcast dari jarak jauh.**

## Open via Proxy

1. Di halaman UAV, pilih **Open via Proxy**.
2. Baca dialog **Akses UAVcast jarak jauh melalui proxy**, lalu pilih **Lanjutkan**.
3. UAVcast-Pro terbuka di tab baru pada halaman **Aplikasi**. Masuk dengan pengguna UAVcast-Pro milik drone: proxy tidak meneruskan login Fleet Manager Anda. (Drone yang belum memiliki pengguna UAVcast-Pro akan terbuka tanpa login.)

![Dialog Akses UAVcast jarak jauh melalui proxy yang mencantumkan fitur yang tidak tersedia](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialog Akses UAVcast jarak jauh melalui proxy, mencantumkan Fitur WebSocket tidak tersedia: telemetri langsung, status koneksi MAVLink, dan peta penerbangan.*

Proxy hanya meneruskan permintaan halaman biasa, bukan koneksi langsung. **Fitur WebSocket tidak tersedia** berarti fitur berikut tidak berfungsi lewat proxy:

- telemetri langsung dan pembaruan waktu nyata
- status koneksi MAVLink
- peta penerbangan

Setiap permintaan diberi waktu 30 detik untuk selesai. Pada koneksi lambat, halaman besar bisa habis waktu dengan pesan **Waktu permintaan habis. UAVcast mungkin tidak dapat dijangkau.** Jika drone luring, Anda akan melihat **Drone luring. Antarmuka UAVcast tidak tersedia.**

> **Berhati-hatilah dengan pengaturan jaringan lewat proxy**
>
> Proxy berjalan di atas koneksi internet drone itu sendiri. Jika Anda mengubah modem, prioritas jaringan, atau pengaturan VPN dan drone kehilangan internet, proxy ikut terputus, dan Anda memerlukan akses lokal untuk memperbaikinya.

Source: https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-uavcast/
