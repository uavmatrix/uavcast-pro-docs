# Keamanan dan privasi

> Cara Fleet Manager mengamankan drone dengan sertifikat TLS per drone, menegakkan peran per organisasi, dan menyimpan data.

Halaman ini untuk orang yang harus menyetujui Fleet Manager: petugas keamanan, serta manajer IT dan operasi.

## Koneksi drone

- **Sertifikat klien per drone.** Saat pemasangan, Fleet Manager memberi setiap drone sertifikat klien TLS sendiri. Drone memakainya untuk terhubung ke broker MQTT Fleet Manager di port **8883**, satu-satunya listener publik broker. Tidak ada kata sandi bersama.
- **Setiap drone hanya bisa memakai topiknya sendiri.** Identitas sertifikat adalah ID perangkat drone, dan broker hanya mengizinkan drone mempublikasikan dan berlangganan di bawah topiknya sendiri. Satu drone yang disusupi tidak bisa membaca atau memberi perintah pada drone lain.
- **Hanya keluar.** Drone terhubung keluar ke Fleet Manager. Anda tidak membuka port masuk di drone atau jaringannya.
- **Jendela pemasangan singkat.** Kode pemasangan adalah 8 digit acak, berlaku 5 menit, dan hanya bisa dipakai sekali. Pengecekan kode dibatasi (10 pengecekan dan 5 percobaan pemasangan per pengguna per menit). Sertifikat drone hanya diberikan sampai drone terhubung pertama kali, dan paling lambat 15 menit setelah kode kedaluwarsa.
- **Peningkatan sertifikat.** Saat Fleet Manager memperketat skema sertifikat, drone yang lebih lama ditandai **Perlu pasang ulang** alih-alih dipercaya begitu saja.

## Menjangkau drone dari stasiun darat

- Fleet Manager tidak lagi menjalankan VPN sendiri. Stasiun darat menjangkau drone lewat tautan langsung drone atau VPN milik drone sendiri. Lihat [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).
- Tautan langsung disetujui per drone di drone itu sendiri, di UAVcast-Pro, sehingga stasiun darat satu organisasi tidak pernah menjangkau drone organisasi lain.

## Kontrol akses

- Masuk dilakukan lewat akun UAVmatrix Anda. Fleet Manager tidak menyimpan kata sandi.
- Tiga peran per organisasi (Pemilik, Admin, Pengamat), ditegakkan di server untuk setiap tindakan. Lihat [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/).
- Terminal SSH dan akses jarak jauh ke UAVcast-Pro hanya untuk Pemilik dan Admin.
- Tautan undangan dienkripsi, hanya bisa dipakai sekali, dan kedaluwarsa setelah 7 hari.
- UAVmatrix dapat menangguhkan akun atau organisasi yang melanggar ketentuan. Pengguna yang ditangguhkan melihat **Akun ditangguhkan** atau **Organisasi ditangguhkan** beserta alasan dan kontak dukungan.

## Data yang disimpan Fleet Manager

| Data | Disimpan |
| --- | --- |
| Telemetri (posisi, ketinggian, kecepatan, heading, baterai, mode, status armed, GPS, status layanan), sekali per detik | Sesuai pengaturan retensi organisasi: 7 hari hingga 1 tahun (default 1 tahun). Dikompresi setelah 7 hari. Dihapus saat drone dihapus. |
| Nama dan rentang waktu penerbangan yang disimpan | Sampai dihapus, atau drone dihapus |
| Perintah yang dikirim ke drone, beserta siapa yang mengirimnya | Sampai drone dihapus |
| Log aktivitas (siapa yang memasangkan, menghapus, mengundang, atau mengubah peran) | Tetap disimpan saat drone atau anggota dihapus |
| Misi | Sampai dihapus, atau organisasi dihapus |
| Tiket dukungan dan tangkapan layarnya | Disimpan untuk dukungan |

Fleet Manager tidak menyimpan video. Video dan MAVLink ke stasiun darat berjalan langsung di antara perangkat Anda, lewat tautan langsung drone atau VPN Anda sendiri, dan Fleet Manager tidak merekamnya.

Terminal dan proxy UAVcast-Pro jarak jauh melewati koneksi terenkripsi Fleet Manager ke drone. Isinya tidak disimpan.

## Pihak ketiga

- **Peta:** ubin peta berasal dari Esri, dan lapisan ruang udara dari OpenAIP melalui Fleet Manager.
- **FleetBot:** pesan obrolan dikirim ke Anthropic untuk menghasilkan jawaban. Tidak ada data lain dari organisasi Anda yang dikirim. Lihat [Dukungan dan FleetBot](https://docs.uavmatrix.com/id/fleet-manager/support/#ask-fleetbot).
- **Analitik produk dan laporan galat:** Fleet Manager memakai PostHog untuk analitik penggunaan, misalnya halaman mana yang dibuka dan tombol mana yang dipakai, serta untuk melaporkan galat aplikasi.

Source: https://docs.uavmatrix.com/id/fleet-manager/security/
