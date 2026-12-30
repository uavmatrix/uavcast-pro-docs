# Rekaman dan tinjauan penerbangan

> Rekam video kamera dan log telemetri MAVLink di drone dengan UAVcast-Pro, otomatis saat motor di-arm, ke kartu SD atau SSD USB, lalu tinjau penerbangan dengan video, peta, dan data.

UAVcast-Pro merekam setiap penerbangan di drone itu sendiri: video kamera dan log telemetri MAVLink (`.tlog`). Perekaman memakai stream yang sudah terkode, jadi tidak menambah beban CPU dan tidak pernah mengganggu video langsung ke stasiun darat Anda. Karena file ditulis di drone, Anda tetap mendapat video kualitas penuh meskipun link seluler terputus. Perekaman dimulai otomatis saat motor di-arm, atau secara manual dari Peta Penerbangan. Membutuhkan v6.5.1 atau yang lebih baru.

Buka **Kamera → Rekaman**. Halaman ini memiliki dua tab: **Pustaka** dan **Pengaturan**.

![Pustaka rekaman dengan bilah penyimpanan dan dua penerbangan terekam, lengkap dengan durasi serta lencana KAM 1 dan Telemetri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Rekaman → Pustaka dengan dua penerbangan terekam.*

## Rekam otomatis saat armed

Fitur ini aktif secara bawaan. Perekaman dimulai saat motor di-arm dan berhenti saat motor di-disarm. Jika link terputus di udara, perekaman tetap berjalan.

Sebelum Anda mengandalkannya:

- Periksa ruang kosong di **Penyimpanan rekaman** pada Peta Penerbangan atau di **Pengaturan**.
- Perekaman tidak memerlukan **Aktifkan pratinjau langsung?**. Dengan perekaman aktif, kamera tetap menyimpan salinan stream di server media bawaan meskipun pratinjau nonaktif.

## Rekam secara manual

Bilah atas Peta Penerbangan memiliki grup **Perekaman**: **KAM 1** (dan **KAM 2** dengan dual stream) untuk memulai dan menghentikan video, serta **Telemetri** untuk memulai dan menghentikan log telemetri. Titik merah menunjukkan apa yang sedang direkam. Pengguna hanya-baca tidak bisa memulai perekaman.

## Pengaturan penyimpanan

Buka **Kamera → Rekaman → Pengaturan**.

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Lokasi penyimpanan** | **Penyimpanan internal** | Penyimpanan internal, drive atau SSD USB yang terdeteksi, **Atau folder lain** | Colokkan disk, lalu pilih **Cari disk lagi** untuk melihatnya. Penyimpanan internal berada di `/opt/uavcast-pro/recordings/video`. |
| **Sisakan kosong** | `2` GB | 0.5–1000 GB | Perekaman tidak pernah mengisi disk melebihi batas ini. Sistem juga membutuhkan ruang. |
| **Hapus rekaman tertua saat ruang hampir habis** | Aktif | Aktif, nonaktif | Seperti dashcam: perekaman tidak pernah berhenti karena kehabisan ruang. Jika nonaktif, perekaman berhenti sebagai gantinya. |
| **Hapus rekaman yang lebih lama dari** | `0` hari | 0–3650 hari | `0` menyimpan rekaman sampai ruangnya dibutuhkan. |
| **Rekam otomatis saat armed** | Aktif | Aktif, nonaktif |  |
| **Rekam kamera 1** | Aktif | Aktif, nonaktif | Berlaku untuk perekaman otomatis. |
| **Rekam kamera 2** | Aktif | Aktif, nonaktif | Hanya saat dual stream aktif. |
| **Panjang file** | `1` mnt | 1–30 mnt | Video disimpan dalam potongan sepanjang ini. Potongan yang lebih pendek kehilangan lebih sedikit data saat listrik padam. |
| **Rekam telemetri** | **Saat armed** | **Saat armed**, **Selalu saat terhubung**, **Mati** | File `.tlog` yang tampil di samping video. **Selalu** juga mencatat saat di darat, dan memulai file baru pada setiap arm, disarm, dan setiap jam. |

![Pengaturan rekaman dengan Penyimpanan internal dipilih, Sisakan kosong 2 GB, Hapus rekaman tertua saat ruang hampir habis aktif, dan Rekam otomatis saat armed aktif](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Penyimpanan internal dipilih, dengan perekaman otomatis saat armed aktif.*

> **Merekam ke SSD USB**
>
> SSD USB 3 lebih cepat dan jauh lebih awet daripada kartu microSD untuk video yang terus-menerus. Colokkan, pilih **Cari disk lagi**, lalu pilih di bawah **Lokasi penyimpanan**.

## Format file

- Video ditulis sebagai segmen MP4 terfragmentasi, yang tetap bisa diputar jika listrik terputus di tengah penerbangan. Unduhan berformat MP4.
- Telemetri berupa `.tlog` MAVLink standar, yang bisa dibaca di Mission Planner, MAVExplorer, UAV Log Viewer, dan [Analitik penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/flight-analytics/).
- Satu rekaman di pustaka adalah satu klip, selama tiap file berurutan tanpa celah lebih dari 15 detik.

## Tinjau penerbangan

Pilih **Putar** pada sebuah rekaman untuk membuka **Tinjauan penerbangan**: video, jejak peta, tampilan kokpit, dan data penerbangan dalam satu linimasa.

- Linimasa menandai **Armed**, **Disarmed**, dan perubahan mode terbang.
- **Mundur 10 detik**, **Putar**/**Jeda**, **Maju 10 detik**, dan **Kecepatan putar** (0.5× sampai 4×).
- Dengan dua kamera, **Ubah tata letak video** beralih antara **Gambar dalam gambar** dan **Berdampingan**; **Tampilkan kamera ini besar** menukarnya.
- Panel data menampilkan **Ketinggian**, **Kecepatan**, **Baterai**, **Satelit**, dan **Mode** pada saat itu.
- **Unduh** menyimpan klip sebagai MP4.

![Pemutar tinjauan penerbangan dengan area video, jejak peta, tampilan kokpit, dan linimasa dengan kontrol pemutaran](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Tinjauan penerbangan: video, peta, kokpit, dan telemetri dalam satu linimasa.*

Jika pemutar menampilkan *Tidak ada log telemetri untuk rekaman ini*, telemetri tidak sedang direkam saat itu (secara bawaan, telemetri hanya dicatat saat armed).

## Hapus rekaman

Pilih **Hapus** pada sebuah rekaman. Jika rekaman punya log telemetri, pilih **Hapus video saja** atau **Hapus video dan telemetri**. Penghapusan bersifat permanen. Rekaman yang masih berjalan harus dihentikan dulu.

Source: https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/
