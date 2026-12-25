# Tampilan ringkas

> Tampilan ringkas adalah layar kontrol Fleet Manager untuk ponsel: daftar armada, baterai, GPS dan ketinggian langsung, mode terbang, serta mulai, jeda, dan RTL misi.

**Kontrol Ringkas** adalah versi Fleet Manager untuk ponsel saat di lapangan: tombol besar, hanya yang penting, dan pembaruan langsung lewat data seluler ponsel Anda.

## Buka tampilan ringkas

Di ponsel, masuk ke Fleet Manager, buka menu, lalu pilih **Armada → Tampilan ringkas**. Anda juga bisa langsung membuka `https://fleet-manager.uavmatrix.com/lite`. Tambahkan ke layar utama agar bisa dibuka dengan satu ketukan.

## Daftar armada

Daftar menampilkan setiap drone dengan status dan baterainya (oranye di bawah 40 %, merah di bawah 20 %), indikator **Pembaruan langsung aktif**, dan jumlah **n daring / n total**. Ketuk drone untuk membuka layar kontrolnya.

![Daftar armada Tampilan ringkas di ponsel dengan beberapa drone, status, dan baterai](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Tampilan ringkas di ponsel 390 × 844: daftar Armada dengan 33 daring / 46 total, mode terbang dan baterai tiap drone.*

## Layar drone

- Banner untuk **Kendaraan armed** dan **Failsafe aktif**.
- Kartu untuk **Baterai**, **GPS**, **Ketinggian**, dan **Kecepatan**.
- **ID perangkat**, **Organisasi**, **Posisi**, dan **Lihat detail lengkap** (membuka halaman UAV lengkap).

![Layar drone Tampilan ringkas dengan banner armed, kartu status, dan tombol kontrol](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Tampilan ringkas untuk drone yang armed dalam mode AUTO: banner Kendaraan armed, kartu Baterai, GPS, Ketinggian, dan Kecepatan, serta kontrol mode dan misi.*

### Status keselamatan

Tampilan ringkas menampilkan **ARMED** (*Motor aktif - berhati-hatilah*) atau **DISARMED** (*Aman didekati*), tetapi tidak memiliki tombol arm atau disarm: **Demi keselamatan, arm/disarm sebaiknya dilakukan melalui stasiun kendali darat Anda (QGC, Mission Planner).**

### Mode terbang (Pemilik dan Admin)

**Akses cepat** menampilkan mode yang paling sering Anda pakai untuk jenis kendaraan, dan **Semua mode** menampilkan daftar lengkapnya. Mode yang aman langsung berganti setelah konfirmasi sederhana. Mode navigasi dan mode berbahaya meminta **Ubah ke *MODE*?** dengan pengecekan yang lebih ketat, seperti di [panel kontrol](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/#flight-mode).

### Kontrol misi (Pemilik dan Admin)

Untuk misi yang sudah ada di drone:

- **Mulai** / **Lanjutkan**, **Jeda**, **RTL**, dan **Hentikan**, masing-masing dengan konfirmasi. Rover memakai HOLD, bukan LOITER, untuk menjeda dan menghentikan.
- **Lompat ke waypoint**: pilih nomor dengan − dan +, lalu pilih **Lompat ke WP n**. **Saat ini di waypoint n** menampilkan kemajuannya.
- **Muat ulang data misi** memuat ulang misi dari drone.

Jika drone tidak memiliki misi, Anda melihat **Tidak ada misi dimuat**. Unggah misi dari [Misi](https://docs.uavmatrix.com/id/fleet-manager/missions/) di komputer dulu.

Source: https://docs.uavmatrix.com/id/fleet-manager/lite-view/
