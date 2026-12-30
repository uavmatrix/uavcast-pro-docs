# Drone menampilkan Luring di Fleet Manager

> UAV yang sudah dipasangkan menampilkan Luring atau Perlu pasang ulang di Fleet Manager? Periksa internet drone, port keluar 8883, Manajemen Fleet di UAVcast-Pro, dan lisensi.

UAV sudah dipasangkan, tetapi Fleet Manager menampilkannya sebagai **Luring** (abu-abu di peta armada), telemetrinya membeku, atau ada lencana **Perlu pasang ulang**.

Fleet Manager menandai UAV sebagai luring jika tidak menerima apa pun darinya selama 20 detik. Drone berkomunikasi dengan Fleet Manager melalui koneksi MQTT terenkripsi, lewat koneksi internetnya sendiri.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Luring, dan UAVcast-Pro Manajemen Fleet menampilkan Terputus | Drone tidak punya internet, atau port 8883 diblokir | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Lencana Perlu pasang ulang, atau UAV ini harus dipasangkan ulang | Drone memiliki sertifikat lama | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Luring tepat setelah Anda menginstal ulang atau mengatur ulang UAVcast-Pro | Pemasangan dihapus di drone | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Daring, tetapi tidak ada posisi atau baterai | Flight controller tidak terhubung ke UAVcast-Pro | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Cek 1: Koneksi drone ke Fleet Manager

1. Buka UAVcast-Pro di drone dan buka **Manajemen Fleet**. **Koneksi Fleet** menampilkan **Terhubung** atau **Terputus**, dan **Terakhir Terhubung**.
2. Jika **Terputus**, pastikan drone punya internet: baris **Seluler** di dasbor, atau `curl -I https://fleet-manager.uavmatrix.com` di perangkat. Perbaiki koneksinya dulu dengan [Modem terhubung, tidak ada internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/).
3. Drone harus bisa membuka **koneksi TCP keluar di port 8883** (MQTT melalui TLS). Beberapa jaringan kantor, Wi-Fi publik, dan sebagian paket SIM IoT hanya mengizinkan port web. Coba jaringan lain, atau minta penyedia membuka port 8883.
4. Periksa tanggal dan waktu di perangkat dengan `date`. Koneksi memakai sertifikat, yang gagal pada perangkat dengan jam yang salah.
5. Pastikan lisensi di drone masih aktif (**Aplikasi → Manajer lisensi**).

## Cek 2: Perlu pasang ulang

Fleet Manager mengubah cara drone terhubung, dan UAV yang dipasangkan sebelum perubahan itu harus dipasangkan sekali lagi. Tidak ada yang hilang: UAV tetap menyimpan nama dan riwayatnya, dan Anda tidak perlu menghapusnya di Fleet Manager.

1. Di UAVcast-Pro pada drone, buka **Manajemen Fleet** dan tekan **Putuskan dari Fleet**, lalu konfirmasi.
2. Tekan **Hubungkan ke Fleet Manager**. **Kode Pairing** 8 digit muncul dengan hitung mundur.
3. Di Fleet Manager, buka **Armada → Pasangkan perangkat**, pilih organisasi, lalu masukkan kodenya.

## Cek 3: Drone kehilangan pemasangannya

Instal ulang yang disertai **Atur ulang basis data**, atau **Putuskan dari Fleet**, menghapus pemasangan di drone sehingga drone berhenti melapor. Pasangkan lagi seperti pada cek 2. Pemasangan ke organisasi yang sama menggunakan kembali entri UAV yang sudah ada.

## Cek 4: Daring, tetapi tanpa telemetri

Posisi, baterai, dan mode terbang berasal dari flight controller. Jika UAV daring tetapi kolom itu kosong, UAVcast-Pro tidak bisa mendengar flight controller: lihat [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/).

## Masih luring?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dari drone dengan **Semua log** dipilih, lalu kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** beserta nama UAV dan organisasi. Masalah Fleet Manager lainnya dibahas di [Pemecahan masalah Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/).

Terkait: [Pemasangan Fleet Manager di UAVcast-Pro](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/
