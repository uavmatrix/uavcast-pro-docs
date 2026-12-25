# Pemecahan masalah Fleet Manager

> Atasi masalah umum Fleet Manager: galat pemasangan, drone macet di MEMASANGKAN atau luring, perlu pasang ulang, stream yang tidak sampai, dan perintah yang gagal.

Mulailah dari apa yang Anda lihat. Setiap baris menautkan ke solusinya, baik di bawah maupun di halaman [pemecahan masalah](https://docs.uavmatrix.com/id/troubleshooting/) bersama.

| Yang Anda lihat | Kemungkinan penyebab | Lihat |
| --- | --- | --- |
| **Kode pemasangan tidak valid**, **Kode pemasangan ini sudah kedaluwarsa**, **Kode pemasangan ini sudah digunakan** | Salah ketik, kode lebih dari 5 menit, atau kode sudah diklaim | [Kode pemasangan tidak valid atau kedaluwarsa](https://docs.uavmatrix.com/id/troubleshooting/pairing-code-invalid/) |
| **Lisensi tidak dimiliki oleh anggota organisasi ini** | Lisensi dibeli dengan email yang bukan anggota | [Lisensi yang dibeli dengan email lain](https://docs.uavmatrix.com/id/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **UAV ini sudah dipasangkan ke suatu organisasi** | Drone masih milik organisasi lain | [Pindahkan drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro menampilkan **Tidak ada lisensi valid ditemukan** atau **Lisensi tidak valid atau tidak aktif** | Lisensi belum diaktifkan di drone, kedaluwarsa, atau dikembalikan | [Lisensi tidak bisa diaktifkan](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/) |
| Tidak ada tombol **Pasangkan perangkat** | Anda adalah Pengamat | [Peran dan izin](https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/) |
| Drone macet di **MEMASANGKAN** | Drone belum terhubung ke broker | [Macet di MEMASANGKAN](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drone **LURING** | Tidak ada internet, port 8883 diblokir, atau UAVcast-Pro tidak berjalan | [Drone luring di Fleet Manager](https://docs.uavmatrix.com/id/troubleshooting/drone-offline-fleet-manager/) |
| **Perlu pasang ulang** | Sertifikat koneksi lama | [Pasang ulang drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **TANPA MAVLINK** di peta | UAVcast-Pro tidak menerima data dari flight controller | [Tidak ada heartbeat MAVLink](https://docs.uavmatrix.com/id/troubleshooting/no-mavlink-heartbeat/) |
| Binding gagal: **Gagal mengirim konfigurasi ke drone - drone mungkin luring** | Drone luring, atau tidak mengonfirmasi dalam 15 detik | [Binding tidak tersimpan](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/#binding-wont-save) |
| Binding ada, tetapi tidak ada telemetri atau video di stasiun darat | Firewall, port salah, atau stream dimatikan | [Tidak ada stream di stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Stasiun darat sudah bergabung ke VPN tetapi tidak bisa menjangkau drone | Jenis perangkat, drone tidak ada di VPN, atau UDP diblokir | [VPN terhubung tetapi tidak bisa menjangkau drone](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/) |
| Perintah tidak berfungsi, **Perlu upgrade UAVcast** | Drone luring, peran Pengamat, atau UAVcast-Pro lama | [Perintah gagal](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/#commands-fail) |
| **Waktu permintaan habis. UAVcast mungkin tidak dapat dijangkau** saat membuka UAVcast-Pro dari jarak jauh | Link lambat lewat proxy | [Proxy lambat atau tidak lengkap](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| Email undangan tidak pernah sampai | Filter spam, atau alamat salah | [Undangan tidak diterima](https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/#invitation-not-received) |

## Macet di MEMASANGKAN

**MEMASANGKAN** berarti Fleet Manager sudah menerima kode dan sedang menunggu heartbeat pertama drone lewat MQTT.

1. Lihat halaman **Manajemen armada** di UAVcast-Pro. Jika masih menampilkan **Menunggu Manager mengonfirmasi pairing...**, drone belum mengambil sertifikatnya. Periksa apakah drone punya internet.

2. Periksa TCP 8883 keluar dari drone:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Jika Anda memasukkan kode **lama** dari drone yang sama (misalnya setelah memilih **Hubungkan ke Fleet Manager** dua kali), UAVcast-Pro tidak sedang menunggu kode itu. Pilih **Putuskan dari Fleet** jika ditampilkan, dapatkan kode baru, lalu pasangkan lagi ke organisasi yang sama. Drone tetap menyimpan catatannya.

Drone punya waktu 15 menit setelah kode kedaluwarsa untuk mengambil sertifikatnya. Setelah itu, pasangkan lagi.

## Binding tidak tersimpan

Fleet Manager hanya menyimpan binding setelah drone mengonfirmasinya. Pastikan drone menampilkan **DARING**, lalu coba lagi. Jika drone daring tetapi binding masih gagal, drone mungkin tidak berada di VPN. Periksa **Jaringan → Perangkat terhubung** untuk drone itu dengan jenis **UAV**, atau gunakan **Kirim ke drone**.

## Tidak ada stream di stasiun darat

1. Di **Jaringan → Binding stream**, pastikan **Video** dan **Telemetri** dalam keadaan aktif, lalu catat **Port**-nya.
2. Pastikan perangkat lunak stasiun darat mendengarkan tepat di port tersebut. Hanya drone pertama di laptop yang memakai 5600 / 14550. Setiap drone berikutnya punya port sendiri.
3. Izinkan UDP masuk di port tersebut pada firewall laptop. Di Windows, izinkan QGroundControl atau Mission Planner di jaringan **Private** dan **Public**.
4. Jalankan `tailscale status` di laptop dan pastikan drone tercantum.

Selengkapnya: [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/) dan [Tidak ada video di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/).

## Perintah gagal

- Drone harus **DARING**.
- Hanya Pemilik dan Admin yang bisa mengirim perintah. Pengamat tidak mendapat tombol perintah, dan server menolak perintah dari mereka.
- Arm, disarm, dan kalibrasi pra-terbang memerlukan UAVcast-Pro 6.3.0_rc13 atau lebih baru. [Perbarui UAVcast-Pro](https://docs.uavmatrix.com/id/get-started/updating/).
- Flight controller bisa menolak perintah, misalnya arming saat pemeriksaan pra-arm gagal. Baca pesannya di popup peta atau di tab **Log**.

## Proxy lambat atau tidak lengkap

**Buka via proxy** meneruskan setiap permintaan halaman lewat link drone, dengan batas 30 detik per permintaan, dan tidak membawa fitur langsung (WebSocket). Pada link seluler yang lemah, tunggu halaman selesai dimuat, atau bergabunglah ke VPN dan gunakan **Buka via VPN**. Lihat [Buka UAVcast-Pro dari jarak jauh](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-uavcast/).

## Undangan tidak diterima

Minta orang tersebut memeriksa folder spam. Di **Tim**, periksa email di bawah **Undangan tertunda**. Jika alamatnya salah, pilih **Cabut** lalu undang lagi. Undangan kedaluwarsa setelah 7 hari.

## Masih bermasalah

Buka tiket dari tombol dukungan dengan tangkapan layar, atau kirim email ke [support@uavmatrix.com](mailto:support@uavmatrix.com). Sertakan nama drone dan ID perangkatnya (di halaman UAV-nya). Kirim bundel log UAVcast-Pro (ZIP) lewat email ke [support@uavmatrix.com](mailto:support@uavmatrix.com) dengan nomor tiket Anda, karena tiket hanya menerima gambar. Lihat [Dukungan](https://docs.uavmatrix.com/id/fleet-manager/support/) dan [Kumpulkan log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/id/fleet-manager/troubleshooting/
