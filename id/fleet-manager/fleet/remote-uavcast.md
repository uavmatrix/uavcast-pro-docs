# Buka UAVcast-Pro dari jarak jauh

> Akses pengaturan UAVcast-Pro drone dari mana saja lewat Fleet Manager, baik melalui proxy bawaan tanpa VPN maupun langsung lewat VPN organisasi Anda.

Anda dapat mengubah pengaturan UAVcast-Pro drone (kamera, modem, stasiun darat, dan lainnya) tanpa berada di jaringan yang sama dengan drone. Di [halaman UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/), kartu **Aplikasi UAVcast** memiliki dua tombol:

| Tombol | Cara terhubung | Untuk apa |
| --- | --- | --- |
| **Buka via proxy** | Melalui koneksi terenkripsi Fleet Manager ke drone. Berfungsi untuk drone daring mana pun, tanpa perlu VPN. | Perubahan konfigurasi dan pengelolaan dasar. |
| **Buka via VPN** | Membuka `http://<drone VPN address>` secara langsung. Hanya tampil jika drone ada di VPN organisasi Anda, dan komputer Anda juga harus ada di VPN tersebut. | Semua hal, termasuk peta penerbangan dan telemetri langsung. |

Proxy hanya untuk Pemilik dan Admin. Fleet Manager menolaknya untuk Pengamat dengan pesan **Akses ditolak. Hanya administrator yang dapat mengakses UAVcast dari jarak jauh.**

## Buka via proxy

1. Di halaman UAV, pilih **Buka via proxy**.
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

## Buka via VPN

Gabungkan komputer Anda ke VPN organisasi dengan cara yang sama seperti stasiun darat (lihat [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/)). Lalu **Buka via VPN** membuka antarmuka drone secara langsung, dengan semua fitur langsung. Pilihan ini lebih baik untuk apa pun selain mengubah pengaturan.

Source: https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-uavcast/
