# Pasangkan ulang, hapus, atau pindahkan drone

> Pasangkan ulang drone saat Fleet Manager memintanya, hapus dari organisasi, pindahkan ke organisasi lain, atau ganti komputer pendampingnya.

Satu drone hanya termasuk di satu organisasi dalam satu waktu. Halaman ini membahas tiga hal yang bisa Anda lakukan pada drone yang sudah ada: memasangkannya lagi, menghapusnya, dan memindahkannya ke tempat lain.

## Pasangkan ulang drone

Memasangkan ulang memperbarui sertifikat koneksi drone. Drone tetap memiliki catatannya di Fleet Manager: nama, riwayat telemetri, penerbangan tersimpan, dan binding stream tetap seperti semula.

Anda memerlukannya saat:

- Fleet Manager menampilkan **Perlu pasang ulang** pada drone, atau banner **UAV ini harus dipasangkan ulang** di halamannya. Fleet Manager telah beralih ke sertifikat yang lebih baru dan lebih ketat, sementara drone ini masih memakai yang lama.
- Seseorang memilih **Putuskan dari Fleet** di UAVcast-Pro.

![Halaman UAV dengan banner UAV ini harus dipasangkan ulang](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Halaman UAV dengan banner UAV ini harus dipasangkan ulang, yang menjelaskan langkah Putuskan dari Fleet dan Hubungkan ke Fleet Manager.*

1. Di antarmuka UAVcast-Pro drone, buka **Manajemen armada** lalu pilih **Putuskan dari Fleet**. Konfirmasi **Putuskan dari Fleet?** Jika halaman sudah menampilkan **Hubungkan ke Fleet Manager**, lewati langkah ini.
2. Pilih **Hubungkan ke Fleet Manager** untuk mendapatkan kode 8 digit baru.
3. Di Fleet Manager, buka **Armada → Pasangkan perangkat**, pilih **organisasi yang sama**, lalu masukkan kodenya. Ikuti wizard seperti di [Tambahkan drone pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).

Jangan hapus drone di Fleet Manager lebih dulu. Menghapusnya juga menghapus riwayatnya; memasangkan ulang tetap menyimpannya.

## Hapus drone

Gunakan ini saat drone dipensiunkan, dijual, atau akan pindah ke organisasi lain. Hanya Pemilik dan Admin.

1. Buka [halaman UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/) drone dan pilih **Hapus**.
2. Konfirmasi **Hapus UAV**.

Jika drone daring, Fleet Manager lebih dulu meminta UAVcast-Pro untuk melepas pasangan dan menunggu jawaban hingga 5 detik. UAVcast-Pro kemudian kembali menampilkan **Hubungkan ke Fleet Manager** dan keluar dari VPN organisasi.

Jika drone luring atau tidak menjawab, **UAVcast tidak merespons** menanyakan apakah akan dilanjutkan. **Tetap hapus** hanya menghapusnya dari Fleet Manager. Lalu, saat berikutnya Anda bisa menjangkau drone, pilih sendiri **Putuskan dari Fleet** di UAVcast-Pro. Sampai saat itu, drone masih mengira dirinya sudah dipasangkan.

![Dialog konfirmasi Hapus UAV yang memperingatkan bahwa telemetri dan riwayat perintah akan dihapus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialog Hapus UAV untuk airframe yang sudah dipensiunkan, memperingatkan bahwa semua data telemetri dan riwayat perintah akan dihapus permanen.*

### Yang dihapus saat drone dihapus

| Dihapus | Tetap disimpan |
| --- | --- |
| Catatan drone dan namanya | Entri di **Aktivitas terbaru** |
| Semua telemetri dan riwayat penerbangan yang tersimpan, termasuk penerbangan tersimpan | Misi tersimpan (misi itu milik organisasi) |
| Riwayat perintah dan binding stream | Lisensi UAVcast-Pro, yang tetap aktif di drone |
| Perangkat VPN drone |  |

> **Tindakan ini tidak dapat dibatalkan**
>
> Tidak ada ekspor riwayat penerbangan sebelum Anda menghapus drone. Jika Anda memerlukan datanya, putar ulang atau rekam dulu apa yang Anda butuhkan dari [Riwayat penerbangan](https://docs.uavmatrix.com/id/fleet-manager/map/flight-history/).

## Pindahkan drone ke organisasi lain

Fleet Manager tidak punya tombol “transfer” untuk satu drone, karena riwayat tetap berada di organisasi yang merekamnya. Untuk memindahkan drone:

1. Di organisasi saat ini, [hapus drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Riwayatnya di sana akan dihapus.
2. Pastikan lisensi UAVcast-Pro drone dimiliki oleh anggota organisasi baru. Lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/).
3. Di organisasi baru, [pasangkan drone](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).

Jika Anda mencoba memasangkan drone yang masih termasuk organisasi lain, Fleet Manager berhenti dengan pesan **UAV ini sudah dipasangkan ke suatu organisasi**. Hanya Pemilik atau Admin dari organisasi tersebut yang dapat melepaskannya.

Untuk menyerahkan **seluruh armada** beserta riwayatnya (misalnya saat perusahaan dijual), pertahankan organisasinya dan [alihkan kepemilikan](https://docs.uavmatrix.com/id/fleet-manager/team/#transfer-ownership) kepada pemilik baru.

## Ganti komputer pendamping

Fleet Manager mengenali drone dengan ID perangkat yang dihitung UAVcast-Pro dari nomor seri CPU komputer pendamping dan disk boot-nya (kartu SD atau SSD). Komputer pendamping baru, atau kartu SD atau SSD baru di komputer yang sama, akan muncul sebagai drone **baru**. Menginstal ulang UAVcast-Pro pada papan dan disk yang sama tetap menjaga ID perangkat yang sama.

1. Hapus drone lama di Fleet Manager (atau simpan sampai Anda tidak lagi memerlukan riwayatnya).
2. Instal UAVcast-Pro di komputer baru dan aktifkan lisensinya. Lihat [Aktifkan lisensi Anda](https://docs.uavmatrix.com/id/get-started/license-activation/).
3. Pasangkan sebagai drone baru dan buat ulang binding stream-nya.

Source: https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/
