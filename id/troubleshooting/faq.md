# Pertanyaan yang sering diajukan

> Jawaban singkat tentang perangkat keras UAVcast-Pro, modem LTE, stasiun darat, port, penggunaan tanpa internet, lisensi, pembaruan, perekaman, dan pemasangan Fleet Manager.

## Perangkat keras dan pengaturan

### Apakah saya memerlukan modem LTE?

Tidak. UAVcast-Pro bekerja melalui koneksi IP apa pun: 4G/LTE, Wi-Fi, atau Ethernet. Modem memungkinkan Anda terbang di luar jangkauan Wi-Fi. Banyak pilot menguji di Wi-Fi, lalu beralih ke modem sebelum terbang dengan memilih **Jaringan → Prioritas jaringan → Prioritas modem (Mode luar ruangan)**.

### Komputer apa yang bisa menjalankan UAVcast-Pro?

Papan Linux 64-bit atau PC apa pun dengan arm64 atau amd64 yang menjalankan Raspberry Pi OS, Debian, atau Ubuntu: Raspberry Pi Zero 2 W, 3, 4, dan 5, NVIDIA Jetson, Orange Pi, dan mini PC x86. Raspberry Pi 4 atau 5 adalah pilihan yang nyaman untuk video. Lihat [Perangkat keras yang didukung](https://docs.uavmatrix.com/id/reference/supported-hardware/).

### Flight controller apa yang didukung?

Flight controller apa pun yang memakai MAVLink lewat USB atau port TELEM: ArduPilot (Copter, Plane, Rover, VTOL, dan jenis kendaraan lainnya) dan PX4, pada papan keluarga Pixhawk dan Cube, Matek, dan sejenisnya. Telemetri, video, dan penerusan ke stasiun darat bekerja dengan semuanya. Tombol mode terbang di Peta Penerbangan dan di Fleet Manager memakai nama mode ArduPilot. Dengan PX4, ubah mode dari stasiun darat Anda.

### Bisakah saya terhubung lewat port USB flight controller?

Bisa, dan ini pilihan paling sederhana: colokkan, lalu biarkan **Port** pada **Otomatis**. Gunakan kabel pendek yang mendukung transfer data. Lihat [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/) jika tidak terdeteksi.

## Stasiun darat dan jaringan

### Stasiun darat apa saja yang bisa dipakai?

Perangkat lunak apa pun yang menerima MAVLink lewat UDP, termasuk QGroundControl, Mission Planner, dan MAVProxy. Video berupa H.264 melalui RTP/UDP, yang langsung diputar oleh QGroundControl dan Mission Planner. GStreamer dan VLC juga bisa: lihat [Stasiun darat & video](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/).

### Bisakah beberapa stasiun darat memantau bersamaan?

Bisa. Tambahkan satu tujuan untuk setiap komputer di bawah **Stasiun Darat**, masing-masing dengan sakelarnya sendiri untuk video dan telemetri. Gunakan **Hanya baca** untuk stasiun yang hanya boleh memantau. Lihat [Stream video ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/).

### Port apa yang dipakai UAVcast-Pro?

Secara default, telemetri dikirim ke UDP **14550** dan video ke UDP **5600** di setiap stasiun darat. Kamera kedua memakai port video + 1, dan audio memakai port video + 2. Antarmuka web ada di port **80**. Daftar lengkapnya ada di [Port dan protokol](https://docs.uavmatrix.com/id/reference/ports-and-protocols/).

### Apakah saya perlu port forwarding di router?

Tidak. Melalui 4G, letakkan drone dan stasiun darat dalam VPN yang sama: VPN Fleet Manager (termasuk dalam lisensi Anda), atau jaringan Tailscale atau ZeroTier Anda sendiri. Drone mengirim telemetri dan video ke alamat VPN stasiun darat. Lihat [Terbang di luar jarak pandang lewat 4G](https://docs.uavmatrix.com/id/guides/bvlos-4g/).

### Masih bisakah terhubung lewat TCP 5760?

Tidak. Sejak v6.5.0, TCP 5760 ditutup sehingga hanya stasiun darat yang Anda tambahkan yang menerima data. Tambahkan komputer Anda sebagai tujuan dan gunakan UDP.

### Apakah bisa dipakai tanpa internet?

Bisa. Link flight controller, telemetri, dan video langsung aktif saat perangkat dinyalakan tanpa menunggu internet, sehingga jaringan Wi-Fi lokal atau link radio tetap berfungsi. Mengaktifkan lisensi memerlukan internet sekali saja. Setelah itu, pemeriksaan lisensi yang gagal karena koneksi terputus tidak akan menonaktifkan perangkat.

## Lisensi dan akun

> Anda memerlukan lisensi UAVcast-Pro untuk mengaktifkan drone. Belilah satu di toko UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

### Lisensi saya tidak bisa diaktifkan. Apa yang harus dilakukan?

Lihat [Lisensi tidak bisa diaktifkan](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/). Penyebab yang paling umum adalah kunci yang salah ketik, tidak ada slot perangkat yang kosong, atau tidak ada internet di perangkat.

### Apa yang terjadi saat lisensi saya kedaluwarsa?

UAVcast-Pro terkunci: antarmuka web hanya membuka **Aplikasi**, dan telemetri, video, serta layanan lainnya berhenti sampai Anda memperpanjang. Perpanjang di toko sebelum tanggal kedaluwarsa, lalu validasi kunci di drone. Lihat [Saat lisensi kedaluwarsa](https://docs.uavmatrix.com/id/get-started/license-activation/#when-a-license-expires).

### Apakah Fleet Manager termasuk dalam lisensi saya?

Ya. Fleet Manager, termasuk VPN-nya, sudah termasuk dalam lisensi UAVcast-Pro Anda tanpa biaya tambahan.

### Saya mengganti kartu SD. Apakah saya perlu lisensi baru?

Tidak, tetapi perangkat dihitung sebagai perangkat baru dan memakai satu slot. Batalkan pendaftaran entri lama di bawah **Aplikasi → Manajer lisensi → Perangkat yang diaktifkan**.

### Apakah Fleet Manager adalah produk terpisah?

Fleet Manager adalah dasbor web UAVmatrix untuk mengelola banyak drone di [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Fleet Manager termasuk dalam lisensi UAVcast-Pro Anda. Anda masuk dengan akun uavmatrix.com, dan setiap drone yang Anda pasangkan memerlukan lisensi UAVcast-Pro aktif yang dimiliki oleh anggota organisasi Anda. Lihat [Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/).

### Bagaimana cara memasangkan drone dengan Fleet Manager?

Di UAVcast-Pro, buka **Manajemen Fleet** lalu tekan **Hubungkan ke Fleet Manager**. Masukkan kode 8 digit di Fleet Manager pada **Armada → Pasangkan perangkat** dalam waktu 5 menit. Lihat [Pasangkan UAV pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/) dan, jika gagal, [Kode pemasangan tidak valid atau kedaluwarsa](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/).

## Pembaruan dan data

### Bagaimana cara memperbarui UAVcast-Pro?

Buka **Aplikasi → Perbarui aplikasi**, pilih versi di **Pilih versi untuk diperbarui**, lalu tekan **Perbarui sekarang**. Jika kartu menampilkan **Menunggu Mulai Ulang**, tekan **Mulai ulang sekarang**. Anda juga bisa menjalankan installer lagi.

### Bisakah saya mengimpor pengaturan dari v4 atau v5?

Tidak. v6 memakai basis data baru, jadi atur ulang setelah instalasi baru. Di dalam v6, gunakan **Aplikasi → Basis data → Cadangkan basis data** dan **Pulihkan basis data** untuk memindahkan pengaturan antarinstalasi.

### Bisakah UAVcast-Pro merekam video?

Bisa, sejak v6.5.1. Aplikasi merekam kamera 1 dan 2 dari Peta Penerbangan, atau secara otomatis selama drone dalam kondisi armed, beserta log telemetri. Lihat [Rekam penerbangan dan tinjau kembali](https://docs.uavmatrix.com/id/guides/recording-flight-review/).

### Di mana UAVcast-Pro menyimpan file?

Di dalam `/opt/uavcast-pro`: basis data `uavcast.db`, `logs/`, `recordings/`, dan `missions/`. Lihat [Layanan dan file](https://docs.uavmatrix.com/id/reference/services-and-files/).

### Saya lupa kata sandi admin.

Tidak ada atur ulang kata sandi di antarmuka web. Admin lain dapat menghapus pengguna Anda di bawah **Pengguna** lalu membuatnya lagi. Jika Anda satu-satunya admin, pemulihan tidak bisa dilakukan sendiri: hubungi **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dengan rincian yang tercantum di [Lupa kata sandi admin](https://docs.uavmatrix.com/id/uavcast-pro/users/#forgot-the-admin-password).

### Di mana saya bisa mendapat bantuan?

Kumpulkan log seperti dijelaskan di [Kumpulkan log untuk dukungan](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) lalu kirim email ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, atau tanyakan di [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/id/troubleshooting/faq/
