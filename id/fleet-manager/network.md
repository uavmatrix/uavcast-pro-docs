# Jaringan dan VPN

> Aktifkan VPN WireGuard privat organisasi di Fleet Manager, hubungkan drone dan laptop stasiun darat, dan kelola tabel perangkat.

Setiap organisasi dapat memiliki VPN privatnya sendiri: jaringan mesh WireGuard antara drone dan stasiun darat Anda, dikelola oleh Fleet Manager. Di dalamnya, setiap perangkat mendapat alamat tetap `100.x.y.z` dan dapat saling terhubung langsung, baik saat berada di 4G, Wi-Fi, atau satelit, tanpa port forwarding atau alamat IP publik.

Fleet Manager memakai jaringan ini untuk merutekan [binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/): video dan MAVLink dari drone ke laptop tempat pilot menjalankan QGroundControl atau Mission Planner.

Semua ini ada di **Jaringan** (bilah samping **Manajemen armada → Jaringan**).

## Kapan perlu VPN?

VPN itu **opsional**: Fleet Manager tetap menampilkan, memetakan, dan mengontrol drone tanpa VPN, lewat koneksi terenkripsi drone itu sendiri. Aktifkan saat Anda ingin stream sampai ke stasiun darat.

| VPN disarankan | VPN tidak diperlukan |
| --- | --- |
| Drone dan stasiun darat berada di jaringan berbeda (4G, lokasi terpencil) | Drone dan stasiun darat berada di Wi-Fi lokal yang sama |
| Anda ingin streaming video dan telemetri langsung | Anda memakai koneksi telemetri USB atau serial langsung |
| Anda memerlukan koneksi terenkripsi antarlokasi | Anda sedang menguji di lingkungan terkendali |
| Anda beroperasi di beberapa lokasi |  |

## Aktifkan VPN

Hanya Pemilik dan Admin.

1. Buka **Jaringan**. Jika VPN mati, halaman menampilkan **Aktifkan jaringan VPN** beserta manfaatnya: koneksi aman berbasis WireGuard, streaming video dan telemetri berlatensi rendah, dan berfungsi di jaringan apa pun.
2. Pilih **Aktifkan jaringan VPN**.

![Halaman Jaringan dengan kartu Aktifkan jaringan VPN untuk organisasi tanpa VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Halaman Jaringan sebelum VPN diaktifkan, dengan tiga manfaatnya dan tombol Aktifkan jaringan VPN.*

Setelah VPN aktif, halaman menampilkan empat penghitung (**Total perangkat**, **Daring**, **UAV**, **Stasiun darat**) dan tiga tab: **Perangkat**, **Binding stream** dan **Pengaturan**.

![Halaman Jaringan tab Perangkat dengan penghitung status dan tabel perangkat terhubung](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Jaringan → Perangkat untuk operator besar: Total perangkat 51, Daring 39, UAV 44, Stasiun darat 7, dan tabel Perangkat terhubung.*

## Pasang drone ke VPN

Drone tidak pernah memerlukan perintah manual. Ada dua cara:

- **Saat memasangkan.** Jika VPN diaktifkan sebelum Anda memasangkan, langkah **Koneksi VPN** di wizard akan menggabungkan drone. Lihat [Tambahkan drone pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).
- **Kirim ke drone.** Untuk drone yang dipasangkan sebelum VPN diaktifkan, kartu **Kirim ke drone** pada tab **Perangkat** mencantumkan setiap drone yang belum ada di jaringan Anda. Pilih **Hubungkan** di sebelah drone untuk mengirim pengaturan VPN ke drone tersebut. Drone harus daring.

Jika drone sudah berada di jaringan Tailscale lain, drone memiliki lencana **VPN yang sudah ada**. **Hubungkan** kemudian meminta konfirmasi (**Koneksi VPN yang sudah ada terdeteksi**) dan **Ganti & hubungkan** memindahkannya ke jaringan organisasi Anda.

Drone muncul di **Perangkat terhubung** dengan jenis **UAV** dan alamat VPN-nya, dan halaman UAV mendapat tombol **Buka via VPN**.

## Pasang stasiun darat ke VPN

Stasiun darat bergabung dengan satu perintah Tailscale dari **Hubungkan perangkat**. Ikuti [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

## Perangkat terhubung

Tabel mencantumkan setiap perangkat di jaringan:

| Kolom | Menampilkan |
| --- | --- |
| **Status** | Daring atau luring di VPN |
| **Perangkat** | Nama dan nama host |
| **Jenis** | **UAV**, **GCS** atau **Tidak diketahui**. Perangkat yang tidak diketahui memiliki tombol **Konfigurasi**. |
| **Alamat IP** | Alamat VPN perangkat (`100.x.y.z`) |
| **Check-in terakhir** | Kapan perangkat terakhir terlihat di jaringan |

Pilih **Sinkronkan** untuk memuat ulang daftar dari server VPN. Menu tindakan di setiap baris memiliki:

- **Ganti nama**: nama yang mudah dibaca, misalnya “Laptop lapangan – Tim Utara”.
- **Ubah jenis**: beralih antara **UAV**, **GCS** dan **Tidak diketahui**. Untuk UAV, pilih drone yang sudah dipasangkan mana perangkat ini.
- **Hapus perangkat**: mengeluarkan perangkat dari jaringan. Untuk drone, Fleet Manager memintanya keluar dari VPN, dan binding stream-nya dihapus.

### Konfigurasi perangkat yang tidak diketahui

Stasiun darat baru muncul sebagai **Tidak diketahui**, dan banner menghitung perangkat yang perlu dikonfigurasi. Pilih **Konfigurasi** dan jawab **Apa jenis perangkat ini?**

- **Stasiun kendali darat (GCS):** komputer yang menjalankan QGroundControl, Mission Planner, atau sejenisnya. Perangkat ini akan **menerima** video dan telemetri, dan tersedia untuk binding stream.
- **Drone / UAV:** drone dengan UAVcast-Pro. Pilih drone yang sudah dipasangkan mana itu, agar Anda dapat mengelola streaming-nya.

Pilih **Lanjutkan**, lalu **Selesaikan penyiapan**.

## Tab Pengaturan

**Zona berbahaya → Hapus jaringan** menghapus jaringan VPN secara permanen, beserta semua perangkat terhubung, semua kunci autentikasi, dan semua binding stream. Perangkat akan keluar dari jaringan, dan Anda harus menghubungkan ulang setiap stasiun darat dan drone.

Menghapus jaringan juga mematikan VPN untuk organisasi, dan UAV yang daring diminta keluar dari VPN. Halaman Jaringan kemudian kembali menampilkan **Aktifkan jaringan VPN**, yang membuat jaringan baru dan kosong. Tidak ada sakelar terpisah untuk mematikan VPN: **Hapus jaringan** adalah cara untuk melakukannya.

## Persyaratan jaringan

| Perangkat | Perlu koneksi keluar |
| --- | --- |
| Drone (koneksi Fleet Manager) | HTTPS (TCP 443) ke `fleet-manager.uavmatrix.com`, TCP 8883 untuk MQTT melalui TLS |
| Drone dan stasiun darat (VPN) | HTTPS (TCP 443) ke `vpn-connect.uavmatrix.com`, ditambah UDP untuk WireGuard. Tailscale memakai UDP 41641 secara bawaan. |

Sebagian besar jaringan seluler dan kantor mengizinkan ini. Jika perangkat sudah bergabung ke VPN tetapi tidak dapat saling menjangkau, lihat [VPN terhubung, tetapi tidak bisa menjangkau drone](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/).

Jika dua perangkat tidak dapat saling menjangkau langsung lewat UDP, lalu lintasnya diteruskan melalui server relay DERP publik Tailscale lewat HTTPS (TCP 443). Lalu lintas tetap terenkripsi dari ujung ke ujung, tetapi relay menambah penundaan, jadi izinkan UDP keluar bila memungkinkan.

Source: https://docs.uavmatrix.com/id/fleet-manager/network/
