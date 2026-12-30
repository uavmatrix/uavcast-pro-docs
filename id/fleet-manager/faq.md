# FAQ Fleet Manager

> Jawaban untuk pertanyaan umum tentang Fleet Manager: batas drone, lisensi, VPN, stasiun darat, ArduPilot dan PX4, penyimpanan data, dan memindahkan drone.

### Apa yang saya perlukan untuk memakai Fleet Manager?

Akun UAVmatrix, dan drone yang menjalankan UAVcast-Pro dengan lisensi yang sudah diaktifkan. Lisensi setiap drone harus dimiliki oleh anggota organisasi Anda. Lihat [Lisensi dan slot](https://docs.uavmatrix.com/id/fleet-manager/licenses/).

### Apakah Fleet Manager berbayar tambahan?

Tidak. Fleet Manager sudah termasuk dalam lisensi UAVcast-Pro Anda. Tidak ada langganan terpisah, dan anggota tim gratis.

### Berapa banyak drone yang bisa saya kelola?

Fleet Manager sendiri tidak membatasi jumlah. Setiap drone memerlukan aktivasi lisensi UAVcast-Pro sendiri, jadi jumlah drone mengikuti lisensi dan slot perangkat yang Anda miliki.

### Apakah anggota tim memerlukan lisensi?

Tidak. Undang sebanyak Admin dan Pengamat yang Anda perlukan. Lihat [Undang tim Anda](https://docs.uavmatrix.com/id/fleet-manager/team/).

### Peran apa saja yang ada?

**Pemilik**, **Admin**, dan **Pengamat**. Tidak ada peran "Member". Lihat [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/).

### Dari mana kode pemasangan berasal?

Dari drone. Di UAVcast-Pro, buka **Manajemen armada → Hubungkan ke Fleet Manager**. Kode 8 digit muncul dan berlaku 5 menit. Anda memasukkannya ke Fleet Manager di bawah **Armada → Pasangkan perangkat**. Lihat [Tambahkan drone pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/).

### Apakah Fleet Manager bisa dipakai lewat 4G/LTE?

Bisa. Drone terhubung keluar ke Fleet Manager lewat TCP 8883, jadi tetap berfungsi di balik NAT operator tanpa IP publik. Operator tidak boleh memblokir port 8883.

### Apakah saya perlu VPN?

Tidak. Fleet Manager tidak lagi menjalankan VPN sendiri. Fleet Manager menampilkan, memetakan, dan mengontrol drone lewat koneksi terenkripsi drone itu sendiri, tanpa perlu pengaturan apa pun. Untuk terbang dari MavCraft, hubungkan lewat tautan langsung drone, yang tidak memerlukan VPN. Hanya QGroundControl dan Mission Planner yang memerlukan jaringan ke drone, dan untuk itu gunakan VPN Tailscale atau ZeroTier milik drone. Lihat [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

### Bisakah satu stasiun darat menerima beberapa drone?

Bisa. Di MavCraft, hubungkan setiap drone dengan Connect ID-nya. Untuk QGroundControl atau Mission Planner lewat VPN Anda sendiri, tambahkan tujuan di UAVcast-Pro untuk setiap drone, masing-masing dengan port sendiri. Lihat [Stream ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/).

### Bisakah saya memakai jaringan ZeroTier atau Tailscale sendiri?

Bisa. Atur Tailscale atau ZeroTier di UAVcast-Pro, dan Fleet Manager tidak mengubahnya. Pemasangan tidak lagi memiliki langkah VPN, dan Fleet Manager tidak lagi menjalankan VPN sendiri, jadi jaringan Anda sendiri adalah cara QGroundControl atau Mission Planner menjangkau drone.

### Apakah berfungsi dengan ArduPilot dan PX4?

Fleet Manager bekerja dengan flight controller MAVLink apa pun yang didukung UAVcast-Pro, ArduPilot atau PX4: peta langsung, telemetri, status, dan terminal sama saja. Kontrol mode terbang memakai mode ArduPilot untuk Copter, Plane, Rover, dan Sub, dan daftar perintah misi mengikuti penamaan ArduPilot. Jadi di PX4, ubah mode dan rencanakan misi dari stasiun darat Anda.

### Bisakah saya menerbangkan drone dari Fleet Manager saja?

Fleet Manager dapat mengubah mode, arm, serta memulai, menjeda, dan menghentikan misi. Fleet Manager tidak dirancang untuk kendali manual dengan stik. Selalu pastikan pilot dengan stasiun darat atau transmiter RC tetap memegang kendali, dan ikuti peraturan setempat.

### Berapa lama riwayat penerbangan disimpan?

Hingga 1 tahun secara bawaan. Pemilik dan Admin dapat memperpendeknya menjadi 7, 14, 30, 60, atau 90 hari, atau 6 bulan. Lihat [Riwayat penerbangan](https://docs.uavmatrix.com/id/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Bisakah saya mengekspor log penerbangan?

Belum saat ini. Fleet Manager memutar ulang penerbangan di peta, tetapi tidak mengekspor file dan tidak menyimpan `.tlog`, DataFlash, atau video.

### Apakah Fleet Manager mengirim peringatan lewat email?

Belum. Status ditampilkan langsung di peta, daftar armada, dan halaman UAV. Lihat [Indikator status dan notifikasi](https://docs.uavmatrix.com/id/fleet-manager/alerts-and-status/).

### Apa yang terjadi saat drone kehilangan koneksi?

Setelah 20 detik tanpa data, drone ditampilkan sebagai **LURING**, dan drone terhubung lagi dengan sendirinya saat link-nya kembali. Failsafe bawaan flight controller yang menentukan apa yang dilakukan pesawat. Fleet Manager tidak memberi perintah apa pun saat koneksi putus.

### Bagaimana cara memindahkan drone ke organisasi lain?

Hapus drone dari organisasi saat ini (ini juga menghapus riwayatnya di sana), lalu pasangkan ke organisasi baru. Lihat [Hapus atau alihkan drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/).

### Saya membeli lisensi dengan email lain. Apa yang harus dilakukan?

Undang email tersebut ke organisasi, atau minta dukungan menambahkannya sebagai email lisensi tambahan di akun Anda. Lihat [Lisensi yang dibeli dengan email lain](https://docs.uavmatrix.com/id/fleet-manager/licenses/#licenses-bought-with-another-email).

### Apakah ada aplikasi seluler?

Ada [Tampilan ringkas](https://docs.uavmatrix.com/id/fleet-manager/lite-view/) yang ramah untuk ponsel di browser.

### Apakah data saya aman?

Setiap drone memiliki sertifikat klien TLS sendiri, terhubung ke Fleet Manager lewat koneksi terenkripsinya sendiri, dan peran ditegakkan di server. Lihat [Keamanan dan privasi](https://docs.uavmatrix.com/id/fleet-manager/security/).

Source: https://docs.uavmatrix.com/id/fleet-manager/faq/
