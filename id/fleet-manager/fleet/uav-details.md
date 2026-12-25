# Detail UAV

> Halaman drone di Fleet Manager menampilkan telemetri langsung dan kondisi komputer pendamping, terminal SSH dan log MAVLink, serta restart atau hapus.

Setiap drone punya halamannya sendiri. Buka halaman ini dengan **Detail** pada kartu [Armada](https://docs.uavmatrix.com/id/fleet-manager/fleet/), dari dasbor, atau dengan **Lihat UAV** di akhir pemasangan.

Bagian atas menampilkan nama, lencana status langsung, **Perlu pasang ulang** jika diperlukan, organisasi, **ID** perangkat, dan **Terakhir terlihat**. Pemilik dan Admin juga mendapat **Ganti nama** dan **Hapus**.

Halaman ini punya empat tab: **Ringkasan**, **Terminal**, **Log** dan **Tindakan**.

## Ringkasan

Data langsung, dikirim ke browser saat tiba.

![Tab Ringkasan Detail UAV dengan kartu Aplikasi UAVcast dan kartu MAVLink / Flight Controller](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Tab Ringkasan untuk VTOL yang sudah di-arm dalam AUTO: kartu Aplikasi UAVcast dengan Suhu CPU, CPU, Memori dan Disk, serta kartu MAVLink / Flight Controller dengan Baterai, GPS, Ketinggian dan Heading.*

**Aplikasi UAVcast** menjelaskan komputer pendamping: status koneksi (**Terhubung**, **Menunggu data...** atau **Menghubungkan...**), **Nama host**, **Waktu aktif**, **Suhu CPU**, **CPU**, pemakaian **Memori** dan **Disk**, layanan UAVcast-Pro beserta statusnya, dan alamat jaringan drone (LAN dan VPN). Kartu ini juga memiliki tombol untuk [membuka UAVcast-Pro dari jarak jauh](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-uavcast/): **Buka via proxy** dan, saat drone ada di VPN, **Buka via VPN**.

**MAVLink / Flight Controller** menampilkan apa yang dilaporkan flight controller: **ARMED** atau **DISARMED**, penanda **FAILSAFE** dan **Failsafe GCS**, **Baterai**, **GPS** (satelit dan fix), **Ketinggian** dan **Heading**.

> **Pantau Suhu CPU saat cuaca panas**
>
> Raspberry Pi yang panas akan melambat, dan video adalah yang pertama terdampak. Jika **Suhu CPU** naik selama penerbangan, lihat [Tegangan rendah dan throttling](https://docs.uavmatrix.com/id/troubleshooting/undervoltage-and-throttling/).

### Stasiun darat terhubung

Di bawah kartu, **Stasiun darat terhubung** mencantumkan stasiun darat yang menerima stream drone ini, dengan sakelar **Video** dan **Telemetri** serta **Jeda** / **Lanjutkan**. **Tambah GCS** (Pemilik dan Admin) mengikat stasiun darat lain ke drone ini. Tombol ini membuat binding stream yang sama dengan **Jaringan → Binding stream**, dengan port kosong berikutnya di stasiun darat tersebut, lalu mengirim tujuan baru ke drone. Lihat [Binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/).

## Terminal

Sesi SSH di browser ke komputer pendamping, lewat koneksi terenkripsi Fleet Manager. Tidak perlu port forwarding dan tidak perlu VPN. Hanya untuk Pemilik dan Admin. Drone harus daring.

Pilih **Hubungkan** untuk membuka shell. Tombol perintah cepat menjalankan pemeriksaan umum untuk Anda: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` dan `ps aux`. **Putuskan** menutup sesi.

![Tab Terminal dengan sesi SSH yang menampilkan output df -h dan tombol perintah cepat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Tab Terminal terhubung ke drone lapangan, setelah menjalankan perintah cepat df -h.*

> **Ini adalah shell langsung di pesawat**
>
> Terminal ini adalah shell sungguhan di komputer pendamping. Memulai ulang layanan atau jaringan saat drone sedang di udara dapat memutus telemetri dan video. Gunakan di darat, kecuali Anda tahu apa yang dilakukan sebuah perintah.

## Log

Tampilan langsung dari pesan telemetri dan heartbeat yang dikirim drone ke Fleet Manager, dengan filter **Telemetri** dan **Heartbeat**, **Gulir otomatis**, **Jeda** dan bersihkan. **Unduh log** menyimpan apa yang ada di layar ke file teks (`mavlink-log-<id>-<time>.txt`), yang berguna untuk dikirim ke dukungan lewat email dengan nomor tiket Anda (tiket hanya menerima gambar).

Ini adalah log langsung, bukan arsip log penerbangan. Fleet Manager menyimpan telemetri untuk [riwayat penerbangan](https://docs.uavmatrix.com/id/fleet-manager/map/flight-history/), tetapi tidak menyimpan atau mengekspor file DataFlash maupun `.tlog`. File-file itu tetap berada di flight controller dan di perangkat lunak stasiun darat Anda.

![Tab Log yang menampilkan daftar entri telemetri dan heartbeat yang terus bergulir, dengan sakelar Telemetri, Heartbeat, dan Gulir otomatis](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Tab Log yang menampilkan entri TELEMETRY dan HEARTBEAT secara langsung, dengan Telemetri, Heartbeat dan Gulir otomatis aktif.*

## Tindakan

**Tindakan sistem** memiliki **Restart** (memulai ulang komputer pendamping) dan **Matikan** (mematikan komputer pendamping). Keduanya memerlukan drone daring. Untuk mengonfirmasi, Anda mengetik nama tindakannya.

Tindakan ini hanya berlaku untuk komputer pendamping, bukan flight controller. Mematikan tidak dapat dibatalkan dari jarak jauh: seseorang harus mematikan lalu menyalakan kembali daya drone.

![Tab Tindakan dengan kartu Tindakan sistem dan tombol Restart serta Matikan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Tab Tindakan dengan dialog Konfirmasi Restart terbuka, yang meminta Anda mengetik restart untuk konfirmasi.*

## Ganti nama

Pilih **Ganti nama**, masukkan nama baru di **Edit UAV**, lalu simpan. Nama disinkronkan ke UAVcast-Pro saat drone daring.

## Hapus

**Hapus** menghapus drone dari organisasi dan melepas pasangannya. Lihat [Pasangkan ulang, hapus, atau pindahkan drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/id/fleet-manager/fleet/uav-details/
