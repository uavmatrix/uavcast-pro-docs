# Tampilan Terbang

> Gunakan tampilan Terbang MavCraft GCS: HUD dan opsinya, editor tata letak HUD, menu klik kanan di peta dan kendaraan, serta garis arah, label, dan ruang udara di peta.

Tampilan Terbang adalah tempat Anda mengamati dan mengontrol kendaraan. Peta mengisi layar. HUD berada di panel kiri atas, dan strip pesan berjalan di bagian bawah. Bilah atas menampilkan nama kendaraan, firmware, status arm, mode terbang, fix GPS, baterai, dan link.

![Tampilan Terbang dengan kopter terhubung: HUD di kiri atas, peta, strip telemetri di kiri bawah, dan tab panel samping di kanan](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Panel kiri:** berpindah antara Terbang, Rencana, Setup, Params, dan Alat. Log, Aplikasi, dan Bantuan ada di bagian bawah.
- **Panel kanan:** membuka panel pengaturan kendaraan. Lihat [Panel pengaturan](https://docs.uavmatrix.com/id/mavcraft/settings/).
- **Strip telemetri:** ketinggian, kecepatan darat, laju naik, heading, jarak ke home, waypoint, throttle, dan arus. Matikan lewat **Peta › Strip telemetri** jika Anda ingin peta yang lebih jelas.
- **Kontrol penerbangan** dan **Gadget** (kanan atas) menambahkan instrumen Anda sendiri. Lihat [Gadget](https://docs.uavmatrix.com/id/mavcraft/gadgets/).
- **Peta atau video di tampilan utama:** klik dua kali panel HUD atau video untuk menukarnya dengan tampilan utama.

## HUD

HUD adalah layar kokpit: horizon buatan, tangga pitch, pita heading, pita kecepatan dan ketinggian, serta item status. Seret untuk memindahkannya, dan seret sudutnya untuk mengubah ukurannya. Klik kanan untuk membuka menunya.

Pasang HUD ke satu kendaraan dengan **Tetap tampilkan HUD pada kendaraan ini** (di menu klik kanan kendaraan), agar memilih kendaraan lain tidak memindahkannya.

### Opsi HUD

Klik kanan HUD (atau video) untuk membuka menunya:

| Opsi | Fungsinya |
| --- | --- |
| **Overlay HUD: Penuh, Minimal, Mati** | Seberapa banyak HUD digambar di atas video. |
| **Tampilan utama: Peta atau Video** | Tampilan mana yang mengisi layar. |
| **Edit tata letak HUD…** | Pindahkan, ubah ukuran, sembunyikan, atau atur gaya setiap elemen. Lihat di bawah. |
| **Item pengguna** | Tambahkan nilai telemetri tambahan ke HUD. |
| **Warna langit dan tanah** | Ubah dua warna horizon, atau atur ulang. |
| **Tegangan sel baterai** | Tampilkan volt per sel: mati, otomatis dari tegangan, atau jumlah sel yang diatur. |
| **Penglihatan sintetis** | Tampilkan medan di belakang HUD, dengan peta dilapiskan di atasnya. |
| **Tampilkan ikon** | Tampilkan atau sembunyikan bilah link serta penanda home dan waypoint. |
| **Pita kecepatan dan ketinggian** | Kecepatan dari darat atau dari udara, dan ketinggian di atas home atau di atas permukaan laut. |
| **Item HUD** | Tampilkan atau sembunyikan setiap item: heading, kecepatan, ketinggian, koneksi, cross-track error, roll dan pitch, GPS, baterai, baterai 2, EKF, getaran, status pre-arm, sudut serang, angin, jam, dan pesan autopilot. |
| **Tukar peta dan video** | Tukar tampilannya (tekan **V**). |
| **Layar penuh** | Penuhi jendela dengan HUD atau video. |

Menu juga punya **Video** (pilih stream, rekam, atau buka di jendelanya sendiri), **Statistik stream**, dan **Ketuk untuk mengarahkan gimbal**. Semuanya dibahas di tab Video pada [Panel pengaturan](https://docs.uavmatrix.com/id/mavcraft/settings/#video).

### Editor tata letak HUD

Pilih **Edit tata letak HUD…** untuk mengubah HUD. Setiap jenis kendaraan punya tata letaknya sendiri: multikopter, helikopter, pesawat, pesawat VTOL, rover, kapal, kapal selam, dan lainnya. Perubahan pertama Anda memberi jenis itu tata letaknya sendiri. Tanpa kendaraan yang terhubung, editor menampilkan nilai contoh.

- **Gerakkan** elemen dengan menyeretnya. **Ubah ukuran** dari sudutnya. Tahan **Alt** untuk meletakkannya tanpa menempel ke kisi.
- **Sembunyikan** elemen dengan **Del** atau ikon mata di daftar **Elemen**.
- **Urungkan** dan **Ulangi** dengan **Ctrl+Z** dan **Ctrl+Shift+Z**.
- Untuk setiap elemen Anda bisa mengatur warna, opasitas, latar belakang, ukuran, ketebalan garis, garis tepi, serta ukuran dan ketebalan teks. Tangga pitch punya pengaturan jarak, rentang, busur roll, dan tanda.
- **Salin ke…** memberi jenis kendaraan lain tata letak ini. **Ekspor** menyimpan tata letak ke file, dan **Impor** memuat satu file.
- **Kembalikan ke bawaan** mengembalikan setiap elemen untuk jenis kendaraan itu.
- **Tambah nilai** menempatkan nilai telemetri apa pun di HUD.

Tekan **Selesai** untuk keluar dari editor.

![Editor tata letak HUD untuk multikopter, dengan daftar Elemen di kanan](https://docs.uavmatrix.com/id/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Menu klik kanan HUD](https://docs.uavmatrix.com/id/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Klik kanan peta

Klik kanan di mana saja di peta. Bagian atas menu menampilkan koordinat serta ketinggian dan bearing dari kendaraan. Item yang butuh kendaraan yang sedang terbang akan abu-abu sampai ada kendaraan yang terhubung.

| Opsi | Fungsinya |
| --- | --- |
| **Terbang ke sini** | Mengirim kendaraan ke titik ini, dengan ketinggiannya tetap. Pratinjau dulu. |
| **Terbang ke sini pada ketinggian…** | Sama, pada ketinggian yang Anda pilih. |
| **Terbang ke koordinat…** | Ketik posisi untuk diterbangi. |
| **Orbit di sini…** | Mengorbit titik ini: radius, arah, kecepatan, dan ketinggian. Seret gagang di peta untuk mengubah radius. |
| **Lepas landas…** | Lepas landas dan pilih ketinggian. Pratinjau dulu. |
| **Arahkan kamera ke sini** | Arahkan kendaraan dan gimbal ke titik ini. **Arahkan kamera ke koordinat…** melakukan hal yang sama untuk posisi yang diketik. |
| **Ambil foto sekarang** dan **Gimbal** | Memicu kamera, atau melihat lurus ke bawah atau ke depan. **Berhenti mengarahkan** menghapus target. |
| **Jejak kamera** | Gambar apa yang dilihat kamera, dan satu jejak per foto untuk memeriksa tumpang tindih. |
| **Atur home** | Atur home di sini, atau atur asal EKF untuk terbang tanpa GPS. |
| **Lompat ke item misi** | Lanjutkan misi dari salah satu itemnya. |
| **Titik minat** | Tambahkan titik di sini, hapus titik, atau simpan dan muat titik sebagai file. |
| **Ukur jarak dari sini** | Klik untuk menentukan titik akhir. Klik lagi atau tekan **Esc** untuk menghapus. |
| **Salin koordinat** | Salin posisi sebagai derajat desimal atau sebagai derajat, menit, dan detik. |
| **Jarak pagar** | Gambar cincin pada radius geofence di sekitar home. |
| **Simulasi di sini** | Mulai simulator ArduPilot dengan home di titik ini. |

![Menu klik kanan peta tanpa kendaraan yang terhubung](https://docs.uavmatrix.com/id/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Klik kanan kendaraan

Klik kanan kendaraan di daftar armada untuk membuka menunya. Itemnya mencakup **Tampilkan di peta**, **Jadikan aktif**, **Pasang HUD**, **Setup**, **Parameter**, **Video**, **Nama dan warna**, gaya dan ukuran ikon, **Label kendaraan**, serta pengelompokan.

## Overlay peta

Tab **Peta** di tepi kanan mengatur apa yang digambar di peta. Lihat [Panel pengaturan › Peta](https://docs.uavmatrix.com/id/mavcraft/settings/#map) untuk daftar lengkapnya. Overlay yang paling sering dipakai adalah:

- **Garis arah:** setiap garis punya warnanya sendiri dan hanya muncul saat berguna.

  - **Heading** (merah): ke mana hidung menghadap.
  - **Nav** (hijau, saat di-arm): heading yang diinginkan autopilot.
  - **Waypoint** (oranye, saat di-arm): bearing ke waypoint saat ini.
  - **Course** (hitam, di atas 1 m/s): arah yang sebenarnya dilalui kendaraan.
  - **Belok** (sian): busur yang dilalui kendaraan pada kecepatan dan kemiringannya saat ini.

- **Legenda:** kunci kecil yang menamai setiap warna garis. Anda bisa menyembunyikannya tanpa menyembunyikan garisnya.

- **Panah angin:** arah dan kecepatan angin di samping kendaraan, dari perkiraan anginnya sendiri.

- **Kendaraan lain:** menggambar garis juga untuk kendaraan armada lain: mati, hanya yang dipilih, atau semua.

- **Label kendaraan:** menampilkan label di atas setiap kendaraan dengan nama, mode, ketinggian, kecepatan, baterai, atau link. Pilih **Mati**, **Armada**, atau **Selalu**.

- **Ruang udara dan bandara:** menampilkan bandara beserta cincinnya, dan memeriksa misi terhadapnya. Data ruang udara membutuhkan kunci openAIP, dan daftar bandara diunduh saat pertama kali dipakai.

- **Peta dasar:** pilih penyedia, jenis jalan atau satelit, dan gaya gelap jika penyedianya punya.

> **Ubin peta**
>
> Peta dasar memuat ubin dari penyedia yang Anda pilih. Jika tidak ada koneksi internet, unduh area luring di **Peta › Peta luring** sebelum berangkat, atau gunakan server ubin milik Anda sendiri.

Source: https://docs.uavmatrix.com/id/mavcraft/fly/
