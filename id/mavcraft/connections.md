# Koneksi

> Hubungkan MavCraft GCS lewat USB, UDP, atau TCP, atau ke drone UAVcast lewat 4G atau 5G dengan Connect ID-nya. Tambahkan kendaraan, simpan armada, dan coba demo.

Buka panel samping **Koneksi** dengan mengklik chip link di bilah atas. Panel ini menampilkan apa yang sedang terhubung, dan di sinilah Anda menghubungkan, menambah kendaraan, dan mencoba demo.

![Panel Koneksi yang terhubung ke link UDP](https://docs.uavmatrix.com/id/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dua cara terhubung

Bagian **Hubungkan** punya dua tab:

- **Lokal:** kendaraan di dekat Anda, lewat USB, radio telemetri, Wi-Fi, atau port jaringan di komputer ini.
- **UAVcast 4G/5G:** drone yang menjalankan UAVcast-Pro di mana saja di internet, lewat 4G atau 5G, tanpa port forwarding dan tanpa VPN.

## Hubungkan link lokal

![Panel Hubungkan pada tab Lokal: tombol Cari kendaraan, kotak centang Hubungkan saat mulai, dan pilihan koneksi manual Serial, UDP, dan TCP dengan port dengar serta tombol Hubungkan](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Buka **Koneksi** dan tetap di tab **Lokal**.

2. Klik **Cari kendaraan**. MavCraft mencari kendaraan di UDP 14550, di TCP 5760, dan pada autopilot USB atau radio telemetri. Nyalakan **Hubungkan saat mulai** jika Anda ingin ini terjadi setiap kali aplikasi dibuka.

3. Atau pilih link di bawah **Terakhir**, atau buka **Koneksi manual** dan pilih jenisnya:

   - **Serial:** pilih port dan baud rate (dari 9600 sampai 921600).
   - **UDP:** port dengar (14550 adalah yang biasa dipakai).
   - **TCP:** host dan port. Simulator mendengarkan di TCP 5760.

## Hubungkan ke drone UAVcast (4G/5G)

Pertama, di drone:

![Halaman Stasiun Darat di UAVcast-Pro: sakelar Tautan langsung menyala, dan kotak Connect ID memiliki tombol Salin](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Di UAVcast-Pro, buka **Stasiun Darat**.
2. Nyalakan **Tautan langsung**, lalu salin **Connect ID** drone. Panjangnya 64 karakter, memakai angka 0 sampai 9 dan huruf a sampai f.

Lalu, di MavCraft:

![Panel Ganti link dengan tab UAVcast 4G/5G terpilih: kotak Connect ID, kolom Nama, tombol Tambah kendaraan yang nonaktif, dan tombol Tampilkan Connect ID komputer ini](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Buka **Koneksi** dan pilih tab **UAVcast 4G/5G**.
2. Tempel Connect ID. Beri nama drone jika Anda mau, lalu pilih **Hubungkan**.
3. MavCraft menampilkan **Menunggu persetujuan** dan kode persetujuan. Di UAVcast-Pro, di bawah **Stasiun Darat › Tautan langsung**, ketik kode ini pada permintaan dan izinkan.

![Prompt persetujuan UAVcast-Pro: permintaan dari MavCraft ingin terhubung, dengan enam kotak kode untuk kode 6 digit, serta tombol Tolak, Izinkan hanya lihat, dan Izinkan](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Setelah Anda mengizinkannya, telemetri dan video mulai dengan sendirinya. Chip menampilkan apakah jalurnya **Langsung** atau **Relay**. Relay hanya dipakai saat jalur langsung terblokir, dan link tetap terenkripsi dalam kedua kasus.

Jika Anda butuh kode, Anda juga bisa menyalin Connect ID komputer ini sendiri dengan **Tampilkan Connect ID komputer ini**. Hanya izinkan permintaan yang menampilkan kode yang Anda harapkan, karena nama bisa dipalsukan.

> **catatan**
>
> Mengaktifkan Tautan langsung di drone membutuhkan akun admin di UAVcast-Pro. Link tetap mati di drone yang tidak punya akun admin.

## Tambah kendaraan

Klik **Tambah kendaraan** untuk menerbangkan lebih dari satu kendaraan sekaligus. Kendaraan yang sudah terhubung tetap terhubung. Kendaraan baru bergabung ke armada dengan sendirinya lewat link-nya sendiri: Connect ID di tab UAVcast, atau port UDP, alamat TCP, atau port USB di tab Lokal.

Setiap kendaraan membutuhkan link sendiri. Jika dua kendaraan memakai ID sistem yang sama, MavCraft menawarkan untuk memberi salah satunya ID baru, yang akan memulai ulang autopilot drone tersebut. Drone harus di-disarm terlebih dahulu.

## Kartu status

![Kartu status saat terhubung: label Terhubung dengan tombol Putuskan, tombol simpan dan Tambah kendaraan, serta satu baris link UDP dengan menu ⋯-nya](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Kartu status di bagian atas menampilkan berapa banyak link yang terbuka dan berapa kendaraan yang OK, menunggu, atau hilang. Setiap link adalah satu baris:

- **Filter kendaraan** mencari kendaraan berdasarkan nama atau link.
- Menu **⋯** di sebuah baris berisi aksi untuk link itu, seperti menyalin Connect ID atau menutup link.
- **Klik dua kali** sebuah nama untuk mengganti namanya.
- **Putuskan semua** menutup setiap link.

## Armada tersimpan

![Bagian Armada tersimpan dengan armada bernama Survey team, tiga link, dan tombol untuk menyimpan ke file, menghapus, dan membuka, serta Buka file armada](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-fleets.webp)

**Armada tersimpan** menyimpan sekumpulan link dengan satu nama, sehingga Anda bisa membuka beberapa kendaraan bersamaan. Hubungkan drone Anda, lalu tekan tombol simpan di sebelah **Tambah kendaraan**. Klik **Buka** untuk terhubung lagi ke semuanya, atau simpan armada ke file dan buka di komputer lain.

## Posisi Anda

![Bagian Posisi Anda: sumber GPS lewat serial/USB, port serial, baud 9600, Belum ada fix, dan Posisi hilang setelah 3 detik](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-position.webp)

Memberi tahu MavCraft di mana **Anda** berada. Ikuti saya dan pelacak antena membutuhkannya. Pilih **Sumber**:

- **GPS lewat serial/USB:** penerima GPS yang dicolokkan ke komputer ini.
- **NMEA lewat TCP** atau **UDP:** aplikasi ponsel yang membagikan GPS-nya lewat Wi-Fi.
- **Lokasi komputer ini:** mudah, tetapi sering hanya akurat sampai puluhan meter.

**Posisi hilang setelah** adalah berapa lama Ikuti saya menunggu posisi baru sebelum kendaraan berhenti dan menahan.

## Demo

![Bagian Demo di panel Koneksi: tombol Mulai mode demo dan tombol yang membuka simulator lainnya, dengan deskripsi singkat](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** memulai empat drone simulasi yang terbang sendiri mengikuti misi, dengan video, peringatan, dan lalu lintas udara simulasi. Tidak ada yang di sini menyentuh perangkat keras sungguhan. Ambil alih kapan saja: ganti mode, arm, atau unggah misi. Menghubungkan kendaraan sungguhan akan mengakhiri demo.

- **Mulai mode demo** memulai demo empat drone.
- Di bawah **Simulator lainnya**, Anda bisa memulai satu simulator ArduCopter atau PX4, sekawanan 2 sampai 20 kopter, atau penerbangan balon atau roket.
- Untuk kawanan, pilih jumlah kopter, tata letak tanah (garis, kisi, atau lingkaran), dan jarak antar kopter, dari 3 sampai 50 m.

Demo menampilkan labelnya sendiri di setiap tempat ia berjalan. Hentikan dari tempat yang sama.

## Lanjutan

**Lanjutan** berisi pengaturan yang jarang diubah sebagian besar orang.

### Stasiun darat

![Pengaturan Stasiun darat: ID Sistem MAVLink 255, Kirim heartbeat menyala, dan Hanya lihat di perangkat ini mati](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-ground-station.webp)

- **ID Sistem MAVLink:** ID yang dipakai aplikasi ini saat mengirim, dari 1 sampai 255. 255 adalah ID stasiun darat yang biasa. Pakai ID lain jika dua stasiun darat mengontrol kendaraan yang sama.
- **Kirim heartbeat:** memberi tahu kendaraan bahwa ada stasiun darat. [failsafe GCS](https://docs.uavmatrix.com/id/mavcraft/settings/safety/#gcs-link) membutuhkannya.
- **Hanya lihat di perangkat ini:** mencegah aplikasi ini mengirim apa pun yang mengubah kendaraan. Lewat link UDP atau TCP biasa, hanya MavCraft yang menegakkan ini, bukan kendaraan.

### Penerusan MAVLink

![Pengaturan penerusan MAVLink: Aktifkan mati dan nama host localhost:14445](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-forwarding.webp)

Mengirim semua yang dikirim kendaraan ke program lain, misalnya QGroundControl atau skrip Anda sendiri. Ketik alamat dan port program itu di **Nama host**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Pengaturan Cursor-on-Target: Kirim kendaraan mati, alamat 239.2.3.1:6969, callsign UAV, dan Tampilkan sebagai Friendly](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-cot.webp)

Menampilkan kendaraan Anda di peta di ATAK, WinTAK, dan iTAK.

1. Nyalakan **Kirim kendaraan**.
2. Biarkan alamat `239.2.3.1:6969` jika perangkat TAK berada di jaringan yang sama. Jika tidak, ketik alamat satu perangkat TAK, atau alamat input UDP server TAK.
3. Pilih **Callsign**. ID kendaraan ditambahkan di belakangnya, misalnya UAV-1.

### Laju telemetri

![Pengaturan laju telemetri: Laju Otomatis, sekitar 3,7 kB/s dari kendaraan](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-rates.webp)

Seberapa sering kendaraan mengirim datanya. **Otomatis** cocok untuk sebagian besar link. Pilih **Kustom** untuk radio yang lambat, lalu turunkan laju sampai perkiraannya pas. Radio dengan baud 57600 membawa sekitar 5 kB/s. **Kendaraan** membiarkan laju sesuai pengaturan kendaraan.

### Penandatanganan pesan

![Pengaturan penandatanganan pesan: kolom frasa sandi dengan Buat kunci dan Kunci acak, kuncinya, Kirim kunci ke kendaraan, Hapus kunci dari kendaraan, Tandatangani tautan saya, dan Terima pesan tanpa tanda tangan](https://docs.uavmatrix.com/id/img/mavcraft/settings/link-signing.webp)

Jika penandatanganan aktif, hanya stasiun darat dengan kunci yang sama yang bisa memberi perintah ke kendaraan.

1. Hubungkan lewat link yang Anda percaya, misalnya USB.
2. Ketik frasa sandi lalu klik **Buat kunci**, atau klik **Kunci acak**.
3. Klik **Kirim kunci ke kendaraan**.
4. Nyalakan **Tandatangani tautan saya** lalu hubungkan ulang.

Frasa sandi yang sama menghasilkan kunci yang sama di Mission Planner. Simpan salinannya. Jika kunci hilang, hubungkan ke kendaraan ArduPilot lewat USB, yang bekerja tanpa kunci, lalu hapus kunci di sana.

Source: https://docs.uavmatrix.com/id/mavcraft/connections/
