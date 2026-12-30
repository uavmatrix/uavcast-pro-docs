# Kirim ke beberapa stasiun darat

> Kirim telemetri dan video langsung dari satu drone ke beberapa stasiun QGroundControl atau Mission Planner dengan UAVcast-Pro, dengan pengamat hanya-baca.

Satu drone, beberapa layar: pilot di Mission Planner, operator muatan di QGroundControl, supervisor yang memantau dari kantor. UAVcast-Pro mengirim telemetri dan video ke setiap tujuan yang Anda tambahkan, masing-masing dengan sakelarnya sendiri.

## Cara kerjanya

Setiap entri di bawah **Stasiun Darat** adalah satu tujuan: alamat IPv4 plus port telemetri dan port video. UAVcast-Pro mengirim:

- telemetri MAVLink lewat UDP ke **Port telemetri** (bawaan 14550) saat **Aktifkan Telemetri** aktif,
- video H.264 lewat RTP/UDP ke **Port video** (bawaan 5600) saat **Aktifkan Video** aktif,
- tidak ada apa pun saat **Aktifkan Endpoint** mati.

Perintah dari setiap tujuan sampai ke flight controller, kecuali tujuan itu **Hanya baca**.

## 1. Tambahkan satu tujuan per stasiun

1. Buka **Stasiun Darat** dan tekan **Tambah tujuan** satu kali untuk setiap stasiun.
2. Beri setiap tujuan **Nama** yang mudah Anda kenali di kolom, misalnya *Pilot – Mission Planner* dan *Muatan – QGC*.
3. Masukkan alamat IPv4 setiap komputer di **IP atau host tujuan**. Lewat 4G, gunakan alamat VPN.
4. Nyalakan sakelar **Aktifkan Telemetri** dan **Aktifkan Video** di tempat yang membutuhkannya. Stasiun yang hanya memerlukan telemetri menghemat bandwidth dengan video dimatikan.

![Halaman Stasiun Darat dengan dua kartu tujuan dan tombol Tambah tujuan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Stasiun Darat dengan dua kartu tujuan. Tambah tujuan menambah satu kartu untuk setiap stasiun.*

## 2. Jadikan pengamat hanya-baca

Untuk siapa pun yang hanya boleh memantau tetapi tidak pernah menerbangkan, aktifkan **Hanya baca** pada tujuannya. Stasiun itu tetap menerima telemetri langsung, tetapi tidak bisa mengubah apa pun pada kendaraan: perintah, perubahan mode, arming, penulisan parameter, penulisan misi, dan RC override darinya diblokir. Ini berlaku mulai UAVcast-Pro 6.5.3; pada versi sebelumnya, Hanya baca tidak memblokir penulisan parameter. Perangkat lunak stasiun darat mungkin menampilkan peringatan dalam mode ini, karena sebagian permintaannya (seperti mengunduh parameter atau misi) tidak mendapat jawaban.

> **Dua pilot, satu drone**
>
> Tanpa Hanya baca, setiap stasiun bisa memberi perintah ke drone. Sepakati siapa yang menerbangkan, dan jadikan setiap stasiun lain hanya-baca.

## 3. Dua stasiun di satu komputer

Dua program di satu komputer tidak bisa mendengarkan port yang sama. Tambahkan dua tujuan dengan IP yang sama dan port yang berbeda, misalnya:

| Tujuan | Port telemetri | Port video |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Lalu atur program kedua agar mendengarkan port tersebut (di QGroundControl, tambahkan link komunikasi UDP di 14551 dan atur port UDP video ke 5603).

Beri jarak port video **3** (5600, 5603, 5606 …). Setiap tujuan memakai port videonya, ditambah port video + 1 untuk kamera kedua di [dual stream](https://docs.uavmatrix.com/id/guides/dual-camera-rc-switching/) dan port video + 2 untuk [audio](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/). Port yang lebih berdekatan akan bentrok begitu Anda mengaktifkan dual stream atau audio.

## 4. Perhatikan uplink

Setiap tujuan video adalah salinan terpisah dari stream. Tiga tujuan video pada 1500 kbps memerlukan sekitar 4,5 Mbit/s uplink dari drone. Lewat 4G, kirim video hanya ke stasiun yang membutuhkannya, atau turunkan bitrate di **Pengaturan kamera**. **Dashboard → Lalu lintas jaringan** menampilkan apa yang benar-benar dikirim modem.

## 5. Pastikan setiap stasiun menerima data

Di **Dashboard**, baris **Stasiun darat** menampilkan *Mengirim ke n · x paket/s*. **Pemeriksaan koneksi** di **Flight controller → Koneksi** mencantumkan setiap output stasiun darat, dan tujuan mana pun yang terlewat karena alamatnya tidak valid.

## Dengan Fleet Manager

Dengan Fleet Manager, hubungkan setiap drone ke MavCraft dengan Connect ID-nya, tanpa VPN. Untuk QGroundControl atau Mission Planner, atur VPN milik drone di UAVcast-Pro dan tambahkan setiap stasiun darat sebagai tujuan dengan port sendiri. Lihat [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/id/guides/multiple-ground-stations/
