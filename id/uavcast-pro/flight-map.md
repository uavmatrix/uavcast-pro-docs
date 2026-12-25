# Peta Penerbangan

> Lacak drone Anda langsung di Peta Penerbangan UAVcast-Pro dengan HUD kokpit, jendela video, arm dan disarm, mode terbang, RTL, loiter, failsafe GCS, dan pesan flight controller.

**Peta Penerbangan** adalah stasiun darat berbasis browser yang sudah ada di UAVcast-Pro. Peta ini menampilkan drone di atas peta dengan jejaknya, misi yang aktif, dan posisi home, HUD kokpit, video langsung, serta pesan dari flight controller. Anda bisa melakukan arm dan disarm, mengganti mode terbang, memulai misi, dan memicu RTL atau loiter, dan semuanya melalui dialog konfirmasi. Buka **Peta Penerbangan → Tampilan peta**.

Peta ini dibuat untuk memantau dan memberi perintah sederhana dari ponsel, tablet, atau laptop mana pun. Untuk perencanaan misi lengkap dan pengaturan parameter, tetap gunakan Mission Planner atau QGroundControl bersamanya.

![Peta Penerbangan dengan peta, HUD kokpit di sebelah kanan, dan tab Status dengan kartu link, baterai, flight controller, telemetri, GPS, dan attitude](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Peta Penerbangan → Tampilan peta pada unit uji di meja tanpa fix GPS, sehingga peta tidak menampilkan posisi drone.*

## Tata letak

- **Peta** (kiri): drone dengan heading, jejak, penanda home, dan misi. **Satelit** menampilkan jumlah satelit; **Geser Otomatis** menjaga drone tetap di tengah. Ganti lapisan dengan tombol lapisan (**Peta Jalan**, **Satelit**, dan lainnya). Jika drone belum punya fix, Anda akan melihat **Tanpa Fix GPS**: *Diperlukan minimal 4 satelit*.
- **Bilah atas**: tombol **Merekam** (**Telemetri**, **KAM 1**, **KAM 2**), ruang penyimpanan rekaman yang tersisa, laju pembaruan telemetri (**1 Hz** sampai **10 Hz**), laju data saat ini, dan tombol yang membuka peta di jendelanya sendiri.
- **Kokpit** (kanan): HUD attitude dengan skala kecepatan dan ketinggian, mode terbang saat ini, status arm, tegangan baterai, dan pesan pre-arm terbaru.
- **Tab samping**: **Status**, **Pengukur**, **Aksi**, **Pesan**, dan **Rekaman**. Seret tepi panel untuk mengubah ukurannya; klik dua kali gagangnya untuk mengatur ulang.
- **Jendela video**: satu untuk setiap stream kamera yang aktif. Seret, maksimalkan, minimalkan, atau sembunyikan; jendela yang disembunyikan akan menempel sebagai tab di bagian bawah peta.

Bilah atas di setiap halaman juga menampilkan **FC terhubung**, **Armed** atau **Disarmed**, jenis kendaraan, mode terbang, dan **Failsafe GCS diaktifkan** atau **Failsafe GCS dinonaktifkan**.

## Arm dan disarm

1. Buka tab **Aksi**, atau gunakan kontrol arm di bawah kokpit.
2. Pilih **Arm**. Dialog memperingatkan *Baling-baling bisa mulai berputar. Pastikan tidak ada orang di dekat drone dan area di sekitarnya kosong.*
3. Konfirmasi dengan **Arm**.

Pemeriksaan pre-arm milik flight controller tetap menentukan. Jika menolak, Anda akan melihat *Drone menolak untuk di-arm. Periksa pesan PreArm di layar.* Alasannya muncul di bawah kokpit dan di **Pesan**.

**Disarm** langsung menghentikan motor. Flight controller menolaknya selama drone sedang terbang.

## Ganti mode terbang

Pilih mode dari kontrol mode terbang. Daftarnya menyesuaikan jenis kendaraan (Copter, Plane, Rover, Sub) dan dikelompokkan menjadi **Mode Aman** (tahan posisi dan stabilisasi), **Navigasi** (mode otonom), dan **Lanjutan** (mode manual dan darurat). Mode dengan risiko lebih tinggi ditandai ikon peringatan dan meminta konfirmasi sebelum perintah dikirim.

## Tab Aksi

| Grup | Tombol | Yang terjadi |
| --- | --- | --- |
| **Misi** | **Baca**, **Sembunyikan**, **Mulai**, **Hapus** | **Baca** memuat misi dari flight controller ke peta. **Mulai** memulai misi (dengan konfirmasi). **Hapus** menghapus misi dari flight controller dan menunggu konfirmasi dari flight controller. |
| **Mode** | **Loiter Tak Terbatas**, **RTL** | Pergantian mode cepat. |
| **Pra Terbang** | **Kalibrasi Pra Terbang**, **Muat Misi**, **Hapus Misi** | Kalibrasi menjalankan kalibrasi darat flight controller (giroskop, baro). Hanya di darat. |
| **Perintah Darurat** | **Kembali ke titik lepas landas**, **Loiter Tak Terbatas** | Harus dikonfirmasi dulu. RTL kembali lalu mendarat atau loiter sesuai pengaturan flight controller. Loiter Tak Terbatas berputar di posisi saat ini. |
| **Failsafe** | Sakelar **Failsafe GCS** | Menulis `FS_GCS_ENABLE` (Copter) dan `FS_GCS_ENABL` (Plane) di flight controller. |

> **Aktifkan failsafe GCS untuk penerbangan seluler**
>
> Failsafe GCS aktif saat flight controller berhenti menerima heartbeat MAVLink dari stasiun darat. Lewat 4G/LTE, link bisa putus kapan saja. Atur apa yang dilakukan failsafe (aksi `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`) di stasiun darat Anda sebelum Anda mengandalkannya.

Pengguna hanya-lihat dapat melihat tab Aksi tetapi tidak bisa memakainya (*Pengguna hanya-lihat tidak dapat mengendalikan drone*).

## Pesan

**Pesan** mencantumkan setiap pesan teks dari flight controller. **Peringatan aktif** menampilkan masalah yang sedang berlangsung (misalnya kegagalan pre-arm) terpisah dari **Log pesan**. Aktifkan **Hanya masalah** untuk menyembunyikan pesan rutin, dan pilih **Hapus log** untuk mulai dari awal. Tab ini menampilkan lencana dengan jumlah peringatan aktif.

## Tab Status dan Pengukur

- **Status**: kartu untuk **LINK** (kehilangan paket, terhubung), **FLIGHT CONTROLLER** (armed, mode, kendaraan), laju data telemetri, posisi, **GPS** (fix, satelit, **KETINGGIAN (AGL)**, **KETINGGIAN (AMSL)**), dan **BATERAI**.
- **Pengukur**: instrumen bulat untuk data yang sama.

AGL adalah ketinggian di atas titik lepas landas; AMSL adalah ketinggian di atas permukaan laut rata-rata.

## Pengaturan peta

| Pengaturan | Fungsinya |
| --- | --- |
| **Geser Otomatis** | Menjaga drone di tengah peta. |
| **Tampilkan Heading Pesawat** | Menggambar garis heading dari drone. |
| **Panjang Jejak** | Jumlah titik yang disimpan dalam jejak jalur terbang. |
| **Warna Jejak** | Warna jejak. **Hapus Jejak** menghapusnya. |
| **Tampilkan Jarak dari Home** | Menampilkan jarak ke penanda home. |
| **Kembalikan ke Default** | Mengembalikan semua pengaturan peta. |

## Jendela terpisah

- **Jendela peta penerbangan**: tombol di kanan bilah atas membuka peta sendirian di jendela baru (`/flightmapwindow`), berukuran untuk monitor kedua.
- **Jendela HUD**: dari kokpit, buka HUD di jendelanya sendiri (`/hud`).

![HUD kokpit dengan indikator attitude, skala kecepatan dan ketinggian, heading, dan mode terbang](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*HUD kokpit di /hud. Horizon terbalik di sini karena flight controller unit uji ini dipasang terbalik.*

## Laju pembaruan telemetri

Pemilih laju di bilah atas (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) mengatur seberapa sering UAVcast-Pro mengirim telemetri ke browser. Ini tidak mengubah apa yang diterima stasiun darat Anda. Gunakan laju rendah jika koneksi ke antarmuka web lambat.

## Terkait

- [Tab Perencanaan misi](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/mission-planner/)
- [Radio (kanal RC)](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/radio/)
- [Inspektur MAVLink](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/inspector/)
- [Analitik Penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/flight-map/flight-analytics/)
- [Rekaman dan tinjauan penerbangan](https://docs.uavmatrix.com/id/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-map/
