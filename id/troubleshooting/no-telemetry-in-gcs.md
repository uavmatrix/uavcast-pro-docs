# Tidak ada telemetri di QGroundControl atau Mission Planner

> Flight controller terhubung di UAVcast-Pro, tetapi QGroundControl atau Mission Planner terus menunggu? Periksa Aktifkan Telemetri, IP, UDP 14550, dan VPN.

UAVcast-Pro menampilkan flight controller sebagai **Terhubung**, tetapi QGroundControl berkata *Waiting for vehicle connection* atau Mission Planner kehabisan waktu dengan *No heartbeat packets received*. Drone mendengar flight controller; telemetrinya saja yang tidak sampai ke stasiun darat Anda.

Jika UAVcast-Pro sendiri menampilkan **Tanpa heartbeat**, perbaiki itu dulu: [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/).

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Dasbor: Stasiun darat Belum diatur, atau Tidak mengirim | Tidak ada tujuan, atau Aktifkan Telemetri mati | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Dasbor menampilkan Mengirim, tetapi GCS tidak melihat apa pun | IP salah, firewall, atau GCS mendengarkan di port lain | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Berhasil di Wi-Fi, tidak ada lewat 4G | Tujuan memakai IP lokal, bukan IP VPN | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Dulu terhubung lewat TCP 5760, berhenti setelah pembaruan | TCP 5760 ditutup di v6.5.0 | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetri tampil, tetapi perintah dan perubahan mode tidak berfungsi | Hanya baca aktif untuk tujuan ini | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Cek 1: Apakah telemetri dikirim?

1. Buka **Dashboard** dan baca baris **Stasiun darat** di kartu status.

   - **Belum diatur**: tidak ada tujuan. Tambahkan satu di langkah 2.
   - **Tidak mengirim**: tujuan ada, tetapi tidak ada yang keluar.
   - **Mengirim ke … · n paket/s**: telemetri keluar dari drone. Lanjut ke cek 2.

2. Buka **Stasiun Darat**. Tekan **Tambah tujuan** jika daftarnya kosong.

3. Pada kartu komputer Anda, nyalakan **Aktifkan Endpoint** dan **Aktifkan Telemetri**. Video dan telemetri keduanya mati pada tujuan baru.

4. Masukkan alamat IPv4 komputer di **IP atau host tujuan** dan biarkan **Port telemetri** pada `14550`.

![Bagian telemetri pada sebuah tujuan dengan Aktifkan Telemetri menyala dan Hanya baca mati](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Ground Control Stations: tujuan dengan Aktifkan Telemetri menyala.*

> **Alamat tidak valid dilewati**
>
> UAVcast-Pro hanya menerima alamat IPv4 seperti `192.168.1.10`. Jika Anda mencoba menyimpan nama host, Anda mendapat pesan *Enter a valid IPv4 address, for example 192.168.1.10.* Alamat yang kosong atau tidak valid dilewati dari router telemetri, dan **Pemeriksaan koneksi** di halaman Flight controller akan mencantumkannya.

## Cek 2: Pastikan stasiun darat mendengarkan

UAVcast-Pro mengirim MAVLink lewat UDP ke alamat dan port yang Anda atur. Stasiun darat harus mendengarkan di port tersebut.

- **QGroundControl** mendengarkan di UDP 14550 secara default. Jika Anda mengubah **Port telemetri**, tambahkan comm link UDP di port yang sama di **Application Settings → Comm Links**.
- **Mission Planner**: pilih **UDP** di daftar di pojok kanan atas, tekan **Connect**, lalu terima port `14550`.
- Hanya satu program yang bisa mendengarkan satu port. Tutup MAVProxy, QGroundControl kedua, atau alat lain yang mungkin memakai 14550.
- Izinkan UDP 14550 masuk di firewall. Perintahnya ada di [Tidak ada video, cek 3](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-3).

## Cek 3: Gunakan alamat VPN lewat seluler

Melalui 4G, drone tidak bisa menjangkau alamat lokal seperti `192.168.1.20`. Masukkan alamat VPN komputer Anda (jaringan Tailscale atau ZeroTier Anda sendiri) di **IP atau host tujuan**.

Dari komputer, ping alamat VPN drone. Jika ping gagal, VPN-lah masalahnya: lihat [VPN terhubung, tetapi tidak bisa menjangkau drone](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/).

## Cek 4: TCP 5760 tidak lagi berfungsi

Sejak v6.5.0, router telemetri tidak menerima koneksi TCP di port 5760, sehingga hanya stasiun darat yang Anda tambahkan dan aktifkan yang menerima data. Jika Anda dulu menghubungkan Mission Planner lewat TCP 5760, tambahkan komputer Anda sebagai tujuan dan hubungkan lewat UDP.

## Cek 5: Perintah diabaikan

Jika telemetri tampil tetapi arming, perubahan mode, atau unggah misi tidak berbuat apa-apa, periksa **Hanya baca** pada tujuan itu. Hanya baca memblokir semua yang akan mengubah kendaraan (perintah, perubahan mode, serta penulisan parameter dan misi), sehingga stasiun darat hanya bisa memantau. Ini berlaku sejak UAVcast-Pro 6.5.3; pada versi sebelumnya, Hanya baca tidak memblokir penulisan parameter. Beberapa stasiun darat menampilkan peringatan dalam mode ini karena sebagian permintaannya tidak dijawab.

## Masih belum ada?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Manajer Mavlink** dipilih, lalu kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Sebutkan stasiun darat yang Anda pakai dan alamat IP-nya.

Terkait: [Stasiun darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) · [Port dan protokol](https://docs.uavmatrix.com/id/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/
