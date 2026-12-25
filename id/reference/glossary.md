# Glosarium

> Penjelasan sederhana istilah di dokumentasi UAVcast-Pro dan Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Ketinggian di atas permukaan tanah (di sini: di atas titik lepas landas) dan di atas permukaan laut rata-rata. UAVcast-Pro memakai istilah ini sejak v6.5.0, menggantikan REL dan MSL.

### APN (Access Point Name)

Nama gateway operator yang dipakai modem seluler untuk terhubung. UAVcast-Pro mendeteksinya secara otomatis saat **Access Point Name (opsional)** kosong.

### ArduPilot

Firmware autopilot open-source untuk multikopter, pesawat, VTOL, rover, dan kapal. UAVcast-Pro bekerja dengan ArduPilot dan dengan flight controller MAVLink lainnya, seperti PX4. Tombol mode terbangnya memakai nama mode ArduPilot.

### Kunci autentikasi

Kunci Tailscale yang memasukkan perangkat ke tailnet tanpa browser. Fleet Manager memakai kunci autentikasi untuk menempatkan stasiun darat di VPN organisasi.

### Bitrate

Jumlah bit per detik yang dihasilkan encoder video. Angka ini harus muat dalam uplink koneksi Anda, dengan ruang cadangan.

### Kamera CSI

Kamera yang terhubung ke konektor kabel pita Raspberry Pi, misalnya Camera Module 3.

### Tujuan

Di UAVcast-Pro, entri stasiun darat di bawah **Stasiun Darat**: alamat IP dengan port telemetri dan port video.

### Dual stream

Men-stream dua kamera ke stasiun darat sekaligus, di dua port video.

### Fleet Manager

Dasbor web UAVmatrix untuk memantau dan mengendalikan banyak drone UAVcast-Pro dalam satu organisasi.

### GCS (stasiun kontrol darat)

Perangkat lunak, beserta komputer tempat ia berjalan, yang Anda gunakan untuk memantau dan mengendalikan drone: QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

Pengaturan flight controller yang membuat drone bertindak sendiri (kembali, mendarat, atau loiter) saat drone tidak lagi menerima data dari stasiun darat.

### GGA

Kalimat NMEA yang berisi posisi Anda. VRS dan caster NTRIP dengan mountpoint terdekat memerlukannya untuk menghitung koreksi bagi lokasi Anda.

### H.264

Format kompresi video yang dikirim UAVcast-Pro. Setiap stasiun darat yang umum bisa mendekodenya.

### Heartbeat

Pesan MAVLink yang dikirim flight controller sekitar sekali per detik untuk menyatakan “Saya di sini”. *Tanpa heartbeat* berarti link tidak membawa MAVLink yang bisa dibaca.

### Modem HiLink

Modem USB dengan router bawaan yang terhubung sendiri dan terlihat di Linux sebagai adaptor jaringan.

### Injektor

Listener UAVcast-Pro (HTTP, UDP, atau serial) yang mengubah nilai sensor Anda sendiri menjadi pesan MAVLink `NAMED_VALUE_FLOAT`.

### Keyframe

Frame video lengkap yang bisa dijadikan titik awal oleh dekoder. Keyframe yang lebih sering membantu pulih lebih cepat dari kehilangan paket. Diatur dengan **Kecepatan Pemulihan Stream**.

### MAVLink

Protokol pesan antara flight controller dan stasiun darat.

### Mountpoint

Aliran koreksi bernama pada caster NTRIP, biasanya terkait dengan satu stasiun base atau satu layanan VRS.

### MQTT

Protokol pesan yang dipakai drone untuk berkomunikasi dengan Fleet Manager, dienkripsi dengan TLS di port 8883.

### NTRIP / caster NTRIP

Protokol sekaligus servernya untuk men-stream koreksi GNSS lewat internet.

### Kode pemasangan

Kode 8 digit yang ditampilkan UAVcast-Pro saat Anda menghubungkan drone ke Fleet Manager. Berlaku 5 menit dan hanya bisa dipakai sekali.

### Hanya baca (tujuan)

Tujuan stasiun darat yang menerima telemetri tetapi tidak bisa mengubah apa pun di kendaraan: perintah, perubahan mode, serta penulisan parameter dan misi dari tujuan ini diblokir. Ini berlaku sejak UAVcast-Pro 6.5.3. Pada versi sebelumnya, Hanya baca tidak memblokir penulisan parameter.

### Hanya baca (pengguna)

Peran pengguna UAVcast-Pro yang bisa melihat halaman tetapi tidak bisa mengubah pengaturan atau mengendalikan drone.

### RTCM3

Format pesan standar untuk koreksi GNSS.

### RTK, RTK Float, RTK Fixed

Penentuan posisi kinematik real-time dengan koreksi. Float adalah solusi perkiraan; Fixed adalah solusi tingkat sentimeter.

### RTP / UDP

Protokol transport yang dipakai UAVcast-Pro untuk video dan telemetri: cepat, tanpa pengiriman ulang, sehingga latensi tetap rendah.

### SERIALx_PROTOCOL / SERIALx_BAUD

Parameter ArduPilot yang menentukan protokol apa yang dipakai port serial (2 = MAVLink2) dan seberapa cepat.

### Binding stream

Di Fleet Manager, link yang mengirim video dan telemetri satu drone ke satu stasiun darat lewat port tersendiri.

### sysid / compid

ID sistem MAVLink (kendaraan mana) dan ID komponen (bagian mana dari kendaraan itu). Flight controller biasanya memakai sysid 1, compid 1.

### Tailnet

Jaringan Tailscale pribadi.

### Tailscale

VPN berbasis WireGuard. UAVcast-Pro bisa bergabung ke tailnet Anda atau ke jaringan organisasi Fleet Manager.

### UAVnet

Pengontrol jaringan ZeroTier yang dihosting UAVmatrix di uavnet.uavmatrix.com. Layanan ini akan dihentikan dan digantikan oleh VPN Fleet Manager. Pengguna yang ada sebaiknya pindah ke Fleet Manager.

### VRS (stasiun referensi virtual)

Layanan koreksi yang menghitung koreksi untuk posisi Anda dari jaringan stasiun base. Memerlukan GGA upstream.

### ZeroTier

VPN peer-to-peer. UAVcast-Pro bisa bergabung ke jaringan ZeroTier Anda sendiri.

Source: https://docs.uavmatrix.com/id/reference/glossary/
