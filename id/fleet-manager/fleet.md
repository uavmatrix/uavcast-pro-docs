# Armada

> Halaman Armada mencantumkan setiap UAV di organisasi Anda dengan status langsung, baterai, dan check-in terakhir, serta tempat Anda memasangkan drone dan membuka kontrol.

**Armada** (bilah samping **Manajemen armada → Armada**) mencantumkan setiap UAV di organisasi yang dipilih. Daftar ini diperbarui langsung, jadi Anda bisa membiarkannya terbuka di layar dinding di samping [peta](https://docs.uavmatrix.com/id/fleet-manager/map/).

![Halaman Armada berisi kisi kartu UAV yang menampilkan status daring dan luring, baterai, dan terakhir terlihat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Halaman Armada dengan UAV (46): kartu DARING dengan level baterai, dan kartu LURING yang diredupkan dengan waktu Terakhir terlihat.*

## Kartu UAV

Judul menampilkan **UAV (n)**. Setiap kartu menampilkan:

- **Nama** dan lencana status: **DARING**, **LURING** atau **MEMASANGKAN**.
- **Baterai** dalam persen. Warnanya menjadi kuning di bawah 50% dan merah di bawah 20%.
- **Terakhir terlihat**, dalam waktu relatif. Kartu luring diredupkan.
- **Perlu pasang ulang**, saat drone harus dipasangkan sekali lagi (lihat [Pasangkan ulang drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Drone dianggap luring setelah **20 detik** tanpa pesan dari UAVcast-Pro, yang mengirim heartbeat setiap 5 detik.

Dua tombol di setiap kartu:

- **Operasi** membuka [panel kontrol](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/): mode terbang, arm dan disarm, misi.
- **Detail** membuka [halaman UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/): telemetri langsung, terminal, log, tindakan sistem, ganti nama, dan hapus.

## Tombol di halaman

- **Pasangkan perangkat** memulai [wizard pemasangan](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/). Hanya Pemilik dan Admin.
- **Muat ulang** memuat ulang daftar.
- **Perlu lebih banyak perangkat?** → **Lihat paket** membuka toko UAVmatrix, tempat Anda membeli lisensi UAVcast-Pro tambahan. Lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/).

## Banner pasang ulang

Saat satu atau lebih drone memakai sertifikat koneksi yang lebih lama, banner di bagian atas menampilkan **n UAV harus dipasangkan ulang**. Pasangkan ulang setiap drone yang tercantum sekali saja; namanya dan riwayatnya tetap. Lihat [Pasangkan ulang drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Halaman Armada dengan banner pasang ulang dan lencana Perlu pasang ulang pada dua kartu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Halaman Armada dengan banner 2 UAV harus dipasangkan ulang dan lencana Perlu pasang ulang pada dua kartu yang terdampak.*

## Tips untuk armada besar

- **Beri nama drone untuk peta.** Nama muncul di label peta dan di daftar binding. Nomor registrasi atau peran (“Inspection-07”) lebih baik daripada nama host bawaan. Ganti nama dari halaman UAV.
- **Beri setiap drone warnanya sendiri.** Fleet Manager memberi warna secara otomatis dari palet 24 warna. Atur warna tetap di panel kontrol (**Ubah warna di peta**) untuk drone yang harus dikenali tim Anda sekilas.
- **Gunakan organisasi untuk memisahkan pelanggan.** Drone hanya termasuk di satu organisasi. Jika Anda melayani beberapa pelanggan yang masing-masing hanya boleh melihat drone mereka, berikan setiap pelanggan satu organisasi.

Source: https://docs.uavmatrix.com/id/fleet-manager/fleet/
