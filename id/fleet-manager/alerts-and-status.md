# Indikator status dan notifikasi

> Arti indikator Fleet Manager untuk drone luring, tanpa MAVLink, GPS, failsafe dan baterai, serta pengumuman sistem, halaman status dan peringatan.

Fleet Manager menampilkan masalah di tempat yang sedang Anda lihat: di peta, di daftar armada, dan di halaman setiap drone. Halaman ini memuat setiap indikator dan apa yang harus dilakukan.

## Indikator drone

| Indikator | Lokasi | Arti | Hal pertama yang diperiksa |
| --- | --- | --- | --- |
| **LURING**, penanda abu-abu dengan lencana jam | Armada, peta, halaman UAV | Tidak ada data yang diterima dari UAVcast-Pro selama 20 detik | Link internet drone dan port 8883. Lihat [Drone luring di Fleet Manager](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/). |
| **TANPA MAVLINK**, cincin oranye dengan **!** | Peta | UAVcast-Pro daring, tetapi sudah 10 detik tidak menerima data flight controller | Daya dan kabel flight controller. Lihat [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/). |
| Cincin putus-putus merah, **TANPA GPS** | Peta | Tidak ada satelit atau tidak ada fix | Pandangan antena ke langit, kabel GPS. |
| Cincin putus-putus kuning, **GPS LEMAH** | Peta | Kurang dari 6 satelit, atau hanya fix 2D | Tunggu lebih banyak satelit sebelum terbang. |
| Baterai kuning / merah | Kartu armada | Di bawah 50 % / di bawah 20 % | Rencanakan pendaratan. |
| **ARMED** | Halaman UAV, panel kontrol, popup peta | Motor sudah armed | Anggap pesawat dalam keadaan aktif. |
| **FAILSAFE** | Halaman UAV, panel kontrol | Flight controller dalam failsafe | Pesan flight controller, yang ditampilkan di popup peta dan di **Log**. |
| **Failsafe GCS** / **Failsafe GCS tidak diaktifkan** | Halaman UAV, panel kontrol | Failsafe stasiun darat terpicu, atau belum diatur | Atur `FS_GCS_ENABLE` sebelum penerbangan BVLOS. |
| **Perlu pasang ulang** | Armada, halaman UAV | Drone memakai sertifikat koneksi lama | [Pasang ulang drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Sinyal** buruk | Popup peta | Waktu pulang-pergi ke drone di atas 600 ms, atau tiga ping terlewat | Cakupan seluler, atau link yang padat. |

Indikator diperbarui langsung selama halaman terbuka. Fleet Manager memeriksa drone luring setiap 5 detik.

![Tampilan dekat peta dengan penanda LURING, TANPA MAVLINK, dan GPS LEMAH](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Tampilan dekat empat penanda: drone yang sehat, satu LURING dengan lencana jam, satu TANPA MAVLINK dengan cincin oranye, dan satu GPS LEMAH dengan cincin kuning putus-putus.*

## Log aktivitas

Perubahan yang dibuat tim Anda (pemasangan, penghapusan drone, binding stream, undangan, perubahan peran, VPN) dicatat di **Aktivitas terbaru** pada [Dasbor](https://docs.uavmatrix.com/id/fleet-manager/dashboard/), beserta siapa yang membuatnya.

## Pengumuman sistem

Saat UAVmatrix punya jadwal pemeliharaan atau insiden, sebuah banner muncul di bagian atas setiap halaman: biru untuk informasi, kuning untuk peringatan, merah untuk kritis. Jika Anda menutupnya, banner disembunyikan sampai Anda membuka Fleet Manager di sesi browser baru.

## Halaman status

**Sistem → Status** (halaman **Status sistem**) menunjukkan apakah Fleet Manager bekerja normal: **Semua sistem beroperasi normal**, atau **Kami sedang mengalami beberapa gangguan** dengan **Insiden aktif**. **Insiden sebelumnya** berisi daftar insiden terakhir yang sudah selesai, beserta **Resolusi**-nya. Periksa halaman ini dulu jika banyak drone luring sekaligus.

![Halaman Status sistem dengan Semua sistem beroperasi normal dan daftar insiden sebelumnya](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Status sistem menampilkan Semua sistem beroperasi normal dan dua Insiden sebelumnya yang bertanda Terselesaikan.*

## Peringatan email dan webhook

Fleet Manager belum mengirim peringatan email, SMS, atau webhook untuk kejadian drone (misalnya baterai rendah atau drone luring). Biarkan peta atau daftar armada terbuka di ruang kendali, dan andalkan failsafe bawaan flight controller untuk baterai dan putusnya link.

Source: https://docs.uavmatrix.com/id/fleet-manager/alerts-and-status/
