# Pemecahan masalah

> Atasi video yang tidak muncul, heartbeat MAVLink yang tidak terdeteksi, masalah modem dan VPN, galat lisensi, dan pemasangan Fleet Manager. Mulai dari gejala yang Anda lihat, lalu ikuti pengecekannya.

Mulai dari gejalanya. Setiap halaman di bawah ini mencantumkan penyebab yang paling mungkin, urut dari yang paling sering terjadi di lapangan, dengan pengecekan bernomor yang memakai nama persis dari antarmuka UAVcast-Pro dan Fleet Manager.

> **Periksa dasbor dulu**
>
> Buka **Dashboard** di UAVcast-Pro. Kartu status merangkum drone dalam satu baris (**Semua sistem normal**, atau jumlah masalah dan peringatan), dan memiliki satu baris untuk **Flight controller**, **Stasiun darat**, **Seluler**, **VPN**, **Koreksi RTK**, **Video**, dan **Catu daya**. Baris merah pertama biasanya menjadi tempat untuk mulai.

![Dasbor UAVcast-Pro dengan kartu status yang menampilkan 2 masalah: GPS belum fix dan VPN tidak terhubung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard → kartu status. Baris yang bermasalah menjadi merah dan dihitung di lencana masalah, di sini GPS (belum fix) dan VPN (tidak terhubung).*

## Cocokkan dengan gejala

| Yang Anda lihat | Kemungkinan penyebab | Buka |
| --- | --- | --- |
| Telemetri berfungsi, tetapi area video di QGroundControl atau Mission Planner hitam | **Aktifkan Video** mati untuk stasiun darat itu, IP salah, atau firewall | [Tidak ada video di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/) |
| Video membeku, bergaris abu-abu, atau tertinggal beberapa detik | Bitrate terlalu tinggi untuk link, atau keyframe terlalu jarang | [Video patah-patah atau tertunda](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/) |
| Halaman Flight controller menampilkan **Tanpa heartbeat**, **Menunggu perangkat** atau **Mendeteksi baud rate** | Kabel, pengkabelan, port, atau baud rate | [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro menampilkan flight controller sebagai **Terhubung**, tetapi GCS menunggu koneksi | Telemetri tidak dikirim ke GCS, atau GCS tidak sedang mendengarkan | [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/) |
| **Tidak ada kamera yang tersedia** di **Pilih Kamera** | Tumpukan kamera CSI tidak ada, kabel pita, atau kamera USB tidak terbaca | [Kamera tidak terdeteksi](https://docs.uavmatrix.com/id/troubleshooting/camera-not-detected/) |
| **Kunci lisensi tidak valid**, **Jumlah aktivasi maksimum sudah tercapai** atau **Aktivasi lisensi gagal** | Kunci salah, tidak ada slot perangkat yang kosong, atau tidak ada internet | [Lisensi tidak bisa diaktifkan](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/) |
| Modem menampilkan sinyal dan operator, tetapi tidak ada yang bisa dimuat | APN, prioritas jaringan, atau data pada kartu SIM | [Modem terhubung, tidak ada internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/) |
| Browser tidak bisa membuka `http://<device-ip>/` setelah instalasi | Alamat salah, layanan tidak berjalan, atau port berubah | [Antarmuka web tidak bisa dibuka](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/) |
| Installer berhenti dengan galat | OS 32-bit, tidak ada internet, atau ruang disk menipis | [Instalasi gagal](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/) |
| ZeroTier atau Tailscale menampilkan terhubung, tetapi Anda tidak bisa ping atau membuka drone | Anggota belum diotorisasi, jaringan salah, atau GCS tidak berada di VPN | [VPN terhubung, tetapi tidak bisa menjangkau drone](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/) |
| Status NTRIP bukan **Mengalirkan koreksi**, atau fix tidak pernah mencapai **RTK Fixed** | Pengaturan caster, GGA, atau receiver yang tidak mendukung RTK | [Koreksi RTK tidak sampai](https://docs.uavmatrix.com/id/troubleshooting/rtk-corrections-not-arriving/) |
| **Tegangan terlalu rendah - gunakan catu daya yang lebih kuat** atau **Diperlambat (panas atau daya)** | Catu daya atau kabel lemah, terlalu panas | [Tegangan rendah dan throttling](https://docs.uavmatrix.com/id/troubleshooting/undervoltage-and-throttling/) |
| Drone **Luring** di Fleet Manager | Drone tidak punya internet, port MQTT diblokir, atau **Perlu pasang ulang** | [Drone luring di Fleet Manager](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/) |
| **Kode pemasangan tidak valid**, **Kode pemasangan ini sudah kedaluwarsa** atau **Lisensi tidak dimiliki oleh anggota organisasi ini** | Kode salah ketik atau sudah terlalu lama, atau lisensi dimiliki orang di luar organisasi | [Kode pemasangan tidak valid atau kedaluwarsa](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/) |

## Masih buntu?

1. [Kumpulkan file log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/). Unduhan berisi snapshot `diagnostics.txt` dari pengaturan dan perangkat keras Anda, sehingga tim dukungan tidak perlu menanyakannya.
2. Kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** beserta versi UAVcast-Pro Anda, perangkat keras yang Anda pakai, dan apa yang sudah Anda coba. Anda juga bisa bertanya di [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Jawaban singkat untuk pertanyaan umum ada di [FAQ](https://docs.uavmatrix.com/id/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/id/troubleshooting/
