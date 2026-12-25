# Fleet Manager

> UAVmatrix Fleet Manager melacak setiap drone UAVcast-Pro di satu peta langsung, dengan kontrol jarak jauh, misi, stream VPN ke stasiun darat, dan peran tim.

UAVmatrix Fleet Manager adalah aplikasi web di [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) untuk menjalankan banyak drone dari satu tempat. Setiap drone yang menjalankan UAVcast-Pro dapat dipasangkan ke organisasi Anda. Setelah itu, Anda melihatnya di peta langsung, membuka terminalnya, mengirim perintah, mengunggah misi, dan mengarahkan video serta telemetrinya ke stasiun darat yang dipakai pilot Anda.

![Dasbor Fleet Manager dengan kartu statistik, daftar status UAV, dan aktivitas terbaru](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Dasbor: kartu statistik, daftar Status UAV, dan Aktivitas terbaru dari beberapa anggota tim.*

## Yang bisa Anda lakukan

[Tambahkan drone pertama AndaPasangkan drone UAVcast-Pro dengan kode 8 digit dalam sekitar dua menit.](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/)[Lacak armada secara langsungSetiap drone di satu peta, dengan cincin status, jejak 5 menit, dan mode ikuti.](https://docs.uavmatrix.com/id/fleet-manager/map/)[Kendalikan drone dari jarak jauhMode terbang, arm dan disarm, misi, dan kalibrasi pra-terbang dari browser.](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/)[Stream ke stasiun daratKirim video dan MAVLink dari banyak drone ke QGroundControl atau Mission Planner lewat VPN.](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/)[Undang tim AndaPeran Pemilik, Admin, dan Pengamat per organisasi.](https://docs.uavmatrix.com/id/fleet-manager/team/)[Rencanakan misiGambar waypoint, simpan misi untuk organisasi, dan unggah ke drone mana pun.](https://docs.uavmatrix.com/id/fleet-manager/missions/)

## Cara kerjanya

Fleet Manager tidak pernah berbicara langsung dengan flight controller. UAVcast-Pro di komputer pendamping drone yang melakukannya, dan menjaga satu koneksi terenkripsi ke Fleet Manager:

1. **Pemasangan.** UAVcast-Pro meminta kode pemasangan. Anda memasukkan kode itu ke Fleet Manager. Fleet Manager lalu memberi drone sertifikat kliennya sendiri.
2. **Kanal kontrol.** Drone terhubung ke broker MQTT Fleet Manager lewat TLS di port **8883**, diautentikasi dengan sertifikat itu. Telemetri, heartbeat, perintah, sesi terminal, dan akses jarak jauh ke antarmuka web UAVcast-Pro semuanya lewat koneksi ini. Koneksi ini tetap berfungsi melewati NAT dan jaringan seluler karena drone selalu terhubung keluar.
3. **Kanal data (opsional).** Video dan MAVLink ke stasiun darat berjalan peer to peer lewat VPN pribadi organisasi Anda, yaitu jaringan WireGuard yang dijalankan Fleet Manager. Tanpa VPN, Fleet Manager tetap menampilkan dan mengontrol drone, tetapi tidak meneruskan stream.

## Konsep

| Istilah | Artinya di Fleet Manager |
| --- | --- |
| **Organisasi** | Perusahaan atau tim Anda. Drone, misi, jaringan VPN, dan anggota termasuk dalam satu organisasi. Setiap pengguna bisa memiliki satu organisasi dan menjadi anggota organisasi lain dalam jumlah berapa pun. |
| **UAV** | Drone (atau rover, kapal, atau kendaraan lain) yang menjalankan UAVcast-Pro, dipasangkan ke satu organisasi pada satu waktu. Fleet Manager mengenalinya lewat ID perangkat yang diturunkan UAVcast-Pro dari serial CPU dan disk boot komputer pendamping, sehingga identitasnya tetap sama setelah dimulai ulang dan saat jaringan berubah. |
| **Pemasangan** | Menghubungkan UAV ke organisasi dengan kode 8 digit yang ditampilkan UAVcast-Pro. Kode berlaku 5 menit. |
| **Stasiun darat (GCS)** | Laptop atau PC yang menjalankan QGroundControl, Mission Planner, atau sejenisnya, dan bergabung ke VPN organisasi Anda agar bisa menerima stream. |
| **Binding stream** | Aturan yang menyatakan "kirim video dan telemetri UAV ini ke stasiun darat itu". Setiap binding mendapat port UDP sendiri, sehingga satu stasiun darat bisa menerima banyak drone sekaligus. |
| **Peran** | **Pemilik**, **Admin**, atau **Pengamat**, diatur per organisasi. Pengamat hanya dapat melihat; Admin dan Pemilik dapat memasangkan, mengendalikan, dan mengonfigurasi. Lihat [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/). |
| **Lisensi dan slot** | Setiap UAV yang dipasangkan memerlukan lisensi UAVcast-Pro aktif yang dimiliki oleh anggota organisasi. Anggota tim tidak memakai slot. Lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/). |
| **Status dan peringatan** | Indikator luring, tanpa MAVLink, dan GPS di peta dan daftar armada, serta pengumuman sistem. Lihat [Indikator status dan notifikasi](https://docs.uavmatrix.com/id/fleet-manager/alerts-and-status/). |

## Yang Anda perlukan

Fleet Manager sudah termasuk dalam lisensi UAVcast-Pro Anda: tanpa langganan terpisah, tanpa slot tambahan.

> Fleet Manager sudah termasuk dalam lisensi UAVcast-Pro. Setiap drone yang Anda pasangkan memerlukan satu lisensi.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

- Akun UAVmatrix (akun yang sama dengan yang Anda pakai di [uavmatrix.com](https://uavmatrix.com/) untuk membeli lisensi).
- Minimal satu komputer pendamping dengan UAVcast-Pro terpasang dan lisensinya sudah diaktifkan. Lihat [Instalasi](https://docs.uavmatrix.com/id/get-started/installation/) dan [Aktifkan lisensi Anda](https://docs.uavmatrix.com/id/get-started/license-activation/).
- Internet di drone dengan HTTPS keluar (443), dan TCP **8883** terbuka.

## Mulai di sini

1. [Siapkan organisasi Anda](https://docs.uavmatrix.com/id/fleet-manager/set-up-organization/)
2. [Tambahkan drone pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/)
3. [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/)
4. [Undang tim Anda](https://docs.uavmatrix.com/id/fleet-manager/team/)

Source: https://docs.uavmatrix.com/id/fleet-manager/
