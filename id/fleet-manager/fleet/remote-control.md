# Kontrol jarak jauh

> Ubah mode terbang, arm atau disarm, jalankan misi, dan mulai kalibrasi pra-terbang dari panel kontrol UAV di Fleet Manager, dengan pemeriksaan keselamatan.

**Panel kontrol UAV** mengirim perintah ke flight controller lewat UAVcast-Pro, melalui koneksi terenkripsi Fleet Manager. Panel ini bekerja lewat koneksi internet apa pun yang dimiliki drone, termasuk 4G, dan tidak perlu VPN.

Buka dengan **Operasi** pada kartu [Armada](https://docs.uavmatrix.com/id/fleet-manager/fleet/), atau **Kontrol** di popup drone pada [Peta armada](https://docs.uavmatrix.com/id/fleet-manager/map/). Di peta, panel ini juga punya tab **Terminal** dan **Log**.

![Panel kontrol UAV dengan kolom Mode terbang, Misi, dan Tindakan untuk quadcopter yang sudah di-arm](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Panel kontrol UAV untuk quadcopter yang sudah di-arm dalam LOITER: Mode terbang dengan tombol RTL, Circle dan Loiter, Misi dengan survei 18 waypoint yang dipilih, dan Tindakan dengan Arm dan Disarm.*

Hanya **Pemilik** dan **Admin** yang dapat mengirim perintah. Lihat [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/).

> **Perintah jarak jauh menggerakkan pesawat sungguhan**
>
> Perintah dari Fleet Manager bekerja pada pesawat seolah-olah dikirim dari stasiun darat. Pastikan pilot dengan stasiun darat atau transmitter RC tetap memegang kendali atas setiap penerbangan, ikuti aturan setempat untuk operasi jarak jauh dan BVLOS, dan anggap Fleet Manager sebagai alat pengawasan dan pengiriman, bukan satu-satunya koneksi Anda.

## Bagian atas

Bagian atas menampilkan status drone, penanda **ARMED** dan **FAILSAFE**, lencana **Failsafe GCS**, pemilih warna peta (**Ubah warna di peta**, dengan **Kembalikan ke otomatis**) dan tautan **Detail** ke [halaman UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/).

Jika failsafe GCS pada flight controller mati, panel akan memberi peringatan: **Failsafe GCS tidak aktif. Tanpa failsafe GCS, kendaraan tidak akan kembali ke titik lepas landas jika kehilangan koneksi ke stasiun darat.** Atur failsafe di perangkat lunak stasiun darat Anda (parameter ArduPilot `FS_GCS_ENABLE`) sebelum terbang di luar jarak pandang langsung.

## Mode terbang

Pilih mode dari menu tarik-turun, atau gunakan tombol cepat **RTL**, **Circle** dan **Loiter** (**Hold** pada rover). Setiap perubahan mode meminta konfirmasi, dan makin berbahaya modenya, makin ketat pemeriksaannya:

| Konfirmasi | Mode |
| --- | --- |
| Sederhana, **Ubah ke *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Konfirmasi dengan penjelasan apa yang dilakukan mode itu | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Ketik nama mode untuk konfirmasi | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog konfirmasi perubahan mode yang meminta Anda mengetik LAND untuk konfirmasi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Konfirmasi untuk LAND, mode yang harus diketik untuk dikonfirmasi.*

Daftar mode ini milik ArduPilot (Copter, Plane, Rover dan Sub). Pada flight controller PX4, gunakan stasiun darat Anda untuk mengubah mode.

## Misi

Menjalankan [misi](https://docs.uavmatrix.com/id/fleet-manager/missions/) yang tersimpan di organisasi Anda:

- **Pilih misi** memilih misi yang tersimpan. Penghitung menampilkan waypoint saat ini dan total, misalnya `3/18`, atau **Tidak ada**.
- **Mulai** lebih dulu membaca misi di drone dan membandingkannya dengan misi yang Anda pilih. Jika berbeda, **Misi belum dimuat di drone** menawarkan **Unggah & mulai**.
- **Hentikan**, **Baca** (mengambil misi dari drone) dan **Bersihkan**.

Setiap tindakan meminta Anda untuk mengonfirmasi.

## Tindakan

- **Arm** dan **Disarm**. Dialog arm menampilkan **Tindakan ini akan meng-arm UAV. Pastikan semua orang menjauhi baling-baling sebelum arm.** Centang **Paksa arm (lewati pemeriksaan pra-arm)** hanya di bengkel: opsi ini melewati pemeriksaan yang mencegah lepas landas yang tidak aman.
- **Pilih tindakan... → Kalibrasi pra-terbang** mengkalibrasi giroskop dan meratakan akselerometer. Diamkan kendaraan sepenuhnya di permukaan yang rata, lalu pilih **Mulai kalibrasi**.

![Dialog arm dengan peringatan baling-baling dan kotak Paksa arm (lewati pemeriksaan pra-arm) tidak dicentang](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialog arm dengan peringatan baling-baling dan kotak Paksa arm (lewati pemeriksaan pra-arm) belum dicentang.*

Arm, disarm, dan kalibrasi pra-terbang memerlukan UAVcast-Pro **6.3.0_rc13** atau yang lebih baru di drone. Pada versi lama, panel menampilkan **Perlu upgrade UAVcast**. Lihat [Pembaruan](https://docs.uavmatrix.com/id/get-started/updating/).

## Saat perintah tidak berhasil

- Drone harus daring. Perintah ke drone luring akan gagal.
- Fleet Manager menunggu drone mengonfirmasi setiap perintah. Jika flight controller menolak, misalnya arm saat pemeriksaan pra-arm gagal, galatnya muncul di panel dan di pesan status drone.
- Pesan dari flight controller (kegagalan pra-arm, perubahan mode) tampil di popup drone pada peta dan di tab [Log](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/#logs).

Untuk layar ukuran ponsel, lihat [Tampilan ringkas](https://docs.uavmatrix.com/id/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/
