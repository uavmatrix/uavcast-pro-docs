# Binding stream

> Arahkan video dan MAVLink dari drone mana pun ke stasiun darat mana pun lewat VPN, cara Fleet Manager memberi port UDP, dan pengaturan QGC serta Mission Planner.

Binding stream memberi tahu drone untuk mengirim video dan telemetrinya ke satu stasiun darat lewat VPN organisasi Anda. Satu drone dapat melakukan streaming ke beberapa stasiun darat, dan satu stasiun darat dapat menerima beberapa drone. Fleet Manager memilih port agar stream tidak pernah bertabrakan.

## Sebelum memulai

- [VPN aktif](https://docs.uavmatrix.com/id/fleet-manager/network/#enable-vpn) dan drone ada di VPN (jenis **UAV** di **Perangkat terhubung**).
- Stasiun darat [terhubung dan dikonfigurasi sebagai **GCS**](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).
- Peran **Pemilik** atau **Admin**.
- Drone **daring**. Fleet Manager langsung mengirim tujuan baru ke UAVcast-Pro dan menunggu konfirmasinya.

## Tambah binding

1. Buka **Jaringan → Binding stream** dan pilih **Tambah binding**.
2. Di **Tambah binding stream**, pilih **Drone** dan **Stasiun darat**.
3. Pilih **Buat binding**.

![Dialog Tambah binding stream dengan pemilih drone dan stasiun darat serta catatan bahwa port diberikan otomatis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialog Tambah binding stream dengan drone dan stasiun darat dipilih, dan catatan bahwa port ditetapkan secara otomatis.*

Binding muncul di tabel dengan **Video** dan **Telemetri** aktif beserta **Port** (video / telemetri). UAVcast-Pro mulai mengirim dalam hitungan detik.

Jika drone tidak mengonfirmasi dalam 15 detik, Fleet Manager membatalkan binding dengan pesan **Gagal mengirim konfigurasi ke drone - drone mungkin luring**. Pastikan drone daring, lalu coba lagi.

## Cara port ditetapkan

Port dihitung **per stasiun darat**. Setiap binding mendapat blok port UDP sendiri di stasiun darat tersebut, sehingga drone tidak pernah tumpang-tindih:

- sebuah port **Video** untuk kamera 1, diikuti ruang untuk **Kamera 2** (dual stream) dan **Audio**, yang dikirim UAVcast-Pro ke port berikutnya setelah port video;
- sebuah port **telemetri** untuk MAVLink.

Binding pertama di stasiun darat memakai nilai bawaan, video **5600** dan telemetri **14550**. Binding berikutnya mendapat blok port kosong berikutnya.

Beberapa akibatnya perlu diketahui:

- **Setiap stasiun darat mulai dari nilai bawaan.** Drone yang sama bisa memiliki port berbeda di dua laptop, bergantung pada apa lagi yang diterima masing-masing laptop.
- **Port yang dilepas dipakai ulang.** Menghapus binding membebaskan bloknya untuk binding baru berikutnya ke laptop itu.
- **Port tidak mengikuti drone.** Menghapus lalu menambahkan lagi binding dapat memberinya port yang berbeda. Selalu baca kolom **Port** sebelum mengatur perangkat lunak stasiun darat.
- Port ditetapkan oleh Fleet Manager dan tidak dapat diedit di aplikasi.
- **Port video (Kamera 2)** yang diatur secara manual di drone tetap dipertahankan saat Fleet Manager memperbarui tujuannya, hanya pada UAVcast-Pro 6.5.3. Pada versi sebelumnya, pembaruan berikutnya akan menghapusnya.

## Atur perangkat lunak stasiun darat

Gunakan port dari kolom **Port** pada binding. Stream tiba dari alamat VPN drone.

**QGroundControl**

- **Telemetri:** QGroundControl mendengarkan UDP 14550 secara bawaan, sehingga drone pertama terhubung sendiri. Untuk lebih banyak drone, buka **Application Settings → Comm Links**, tambahkan comm link bertipe **UDP** dengan port telemetri binding, lalu hubungkan.
- **Video:** di **Application Settings → Video** (di bawah **General** pada versi lama), atur **Source** ke **UDP h.264 Video Stream** dan port UDP ke port video binding (**UDP URL** `0.0.0.0:<port>` pada versi terbaru). QGroundControl menampilkan satu video dalam satu waktu; untuk menonton beberapa drone, jalankan instance kedua atau gunakan pemutar video untuk drone lainnya.

**Mission Planner**

- **Telemetri:** di menu koneksi di kanan atas, pilih **UDP**, pilih **Connect** dan masukkan port telemetri binding. Untuk beberapa drone, hubungkan sekali per port; Mission Planner mencantumkan setiap kendaraan berdasarkan system ID.
- **Video:** klik kanan pada HUD, pilih **Video → Set GStreamer Source** dan masukkan pipeline yang mendengarkan port video binding. Lihat [Mission Planner](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/mission-planner/) untuk pipeline yang tepat.

> **Beri setiap drone MAVLink system ID sendiri**
>
> Saat satu stasiun darat menerima beberapa drone, setiap flight controller memerlukan `SYSID_THISMAV` (ArduPilot) atau `MAV_SYS_ID` (PX4) yang unik. Jika tidak, stasiun darat akan mencampuradukkannya.

Selengkapnya tentang menjalankan banyak kendaraan dari satu stasiun: [Kirim ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/).

## Jeda atau hapus binding

- Matikan **Video** atau **Telemetri** di tabel untuk menghentikan stream itu tanpa kehilangan binding atau portnya. Lakukan saat drone daring, agar drone menerima perubahannya.
- Pilih ikon tong sampah untuk menghapus binding. Port-portnya menjadi bebas untuk binding berikutnya ke stasiun darat itu.

Gunakan kotak pencarian dan filter **Status video** (**Semua video**, **Video aktif**, **Video mati**) untuk menemukan binding di armada besar.

![Tabel Binding stream dengan daftar drone, stasiun darat, sakelar video dan telemetri, serta port](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Tab Binding stream: setiap binding mencantumkan drone, stasiun darat, sakelar Video dan Telemetri, serta portnya.*

## Binding di halaman UAV

Halaman [UAV](https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/#connected-ground-stations) setiap drone mencantumkan stasiun darat di bawah **Stasiun darat terhubung**, dengan sakelar dan **Jeda** / **Lanjutkan** yang sama. **Tambah GCS** di sana membuat binding dengan cara yang sama seperti **Tambah binding** di sini, dengan port bebas berikutnya di stasiun darat tersebut.

## Tidak ada stream yang masuk?

Lihat [Tidak ada telemetri di QGroundControl atau Mission Planner](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/) dan [Tidak ada video di QGroundControl atau Mission Planner](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/). Penyebab yang umum adalah firewall di laptop yang memblokir UDP masuk, perangkat lunak stasiun darat yang mendengarkan port yang salah, atau stream yang dimatikan di binding.

Source: https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/
