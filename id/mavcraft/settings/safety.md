# Keselamatan

> Atur apa yang dilakukan kendaraan ArduPilot atau PX4 saat baterai rendah, radio atau stasiun darat hilang, serta ketinggian kembali, kecepatan mendarat, dan geofence, di MavCraft GCS.

Tab **Keselamatan** di tepi kanan mengatur apa yang dilakukan kendaraan sendiri saat ada yang salah. Pengaturan ini adalah parameter di kendaraan, jadi tetap bekerja saat MavCraft ditutup.

Nilai dikirim ke kendaraan saat Anda mengubahnya. Anda hanya melihat bagian dan pengaturan yang dimiliki kendaraan Anda. Gambar di sini menunjukkan copter ArduPilot. **Tampilkan semua parameter** membuka daftar lengkap di Parameter.

> **Uji dulu sebelum Anda percaya**
>
> Setelah mengubah, periksa di darat dengan baling-baling dilepas, atau terbangkan dulu di [simulator](https://docs.uavmatrix.com/id/mavcraft/simulator/).

## Baterai

![Bagian Baterai: Tegangan rendah 14 V dengan Aksi rendah RTL, Tegangan kritis 13.2 V dengan Aksi kritis Land, Kapasitas rendah mati, dan Kapasitas 5200 mAh](https://docs.uavmatrix.com/id/img/mavcraft/settings/safety-battery.webp)

Ada dua tingkat. **Rendah** harus menyisakan daya yang cukup untuk terbang pulang. **Kritis** adalah kesempatan terakhir untuk mendarat.

- **Tegangan rendah** dan **Aksi rendah**: biasanya **RTL**.
- **Tegangan kritis** dan **Aksi kritis**: biasanya **Land**.
- **Kapasitas rendah:** juga dihitung rendah saat sisa kapasitas kurang dari sekian mAh. 0 mematikannya.
- **Kapasitas:** ukuran baterai dalam mAh.

Titik awal yang umum untuk LiPo adalah 3,5 V per sel untuk rendah dan 3,3 V untuk kritis. Untuk 4 sel, itu adalah 14,0 V dan 13,2 V. Periksa lembar data baterai Anda.

Di PX4, tingkatnya dalam persen: **Rendah**, **Kritis**, dan **Ambang darurat**.

## Radio

![Bagian Radio: Aksi radio RTL dan PWM radio 975 µs](https://docs.uavmatrix.com/id/img/mavcraft/settings/safety-radio.webp)

Apa yang dilakukan kendaraan saat sinyal pemancar hilang.

- **Aksi radio:** biasanya **RTL**.
- **PWM radio:** sinyal dihitung hilang saat throttle di bawah nilai ini. Atur setidaknya 10 µs di bawah throttle terendah Anda, dan di atas nilai yang dikirim penerima saat ia kehilangan pemancar.

Di PX4, **Batas waktu hilang radio** adalah berapa lama sinyal harus hilang.

## Link GCS

![Bagian link GCS: Aksi GCS RTL dan Batas waktu GCS 5 detik](https://docs.uavmatrix.com/id/img/mavcraft/settings/safety-gcs.webp)

Apa yang dilakukan kendaraan saat tidak lagi mendengar MavCraft.

- **Aksi GCS:** apa yang harus dilakukan. Nyalakan ini saat Anda terbang tanpa pemancar, misalnya lewat 4G.
- **Batas waktu GCS:** berapa detik harus menunggu. Jaringan seluler bisa punya celah singkat, jadi 5 detik atau lebih mencegah alarm palsu.

> **catatan**
>
> Saat ini menyala, menutup MavCraft atau link data-nya saat terbang juga memicu aksi ini.

## EKF

![Bagian EKF: Aksi EKF Land dan ambang EKF 0.8](https://docs.uavmatrix.com/id/img/mavcraft/settings/safety-ekf.webp)

EKF menghitung posisi kendaraan. Saat EKF tidak lagi yakin, misalnya karena GPS buruk atau kompas terganggu, aksi ini mulai. Biarkan ambangnya di 0.8 kecuali Anda tahu alasan mengubahnya.

## Kembali ke home

![Bagian Kembali: ketinggian kembali 30 m, kecepatan kembali 0, loiter di titik home 5 detik, dan kecepatan land 0.5 m/s](https://docs.uavmatrix.com/id/img/mavcraft/settings/safety-return.webp)

- **Ketinggian kembali:** kendaraan naik ke ketinggian ini sebelum terbang pulang. Atur lebih tinggi dari setiap pohon, tiang, dan bangunan di sekitar Anda.
- **Kecepatan kembali:** 0 memakai kecepatan normal kendaraan.
- **Loiter di titik home:** berapa lama menunggu di atas home sebelum mendarat.
- **Kecepatan land:** kecepatan untuk bagian akhir pendaratan.

## Geofence

![Bagian Geofence: Fence aktif, ketinggian maks 100 m, radius 300 m, dan aksi geofence RTL atau Land](https://docs.uavmatrix.com/id/img/mavcraft/settings/safety-fence.webp)

Batas tempat kendaraan berbalik arah.

- **Fence:** nyala atau mati.
- **Ketinggian maks** dan **Radius:** diukur dari home.
- **Aksi geofence:** apa yang terjadi saat kendaraan mencapainya.

Untuk menggambar area untuk tetap di dalam dan area untuk dihindari di peta, gunakan tab **Fence** di [Rencana](https://docs.uavmatrix.com/id/mavcraft/plan/).

## Offboard (PX4)

![Bagian Offboard di kendaraan PX4: aksi saat Offboard hilang, mode Position](https://docs.uavmatrix.com/id/img/mavcraft/settings/px4-offboard.webp)

Apa yang dilakukan kendaraan PX4 saat komputer pendamping yang menerbangkannya dalam mode Offboard berhenti memberi sinyal.

## Autopilot lain

Beberapa flight controller melaporkan dirinya sebagai ArduPilot atau PX4, tetapi memakai nama parameternya sendiri. MavCraft lalu menampilkan parameter yang tampak terkait keselamatan. Baca manual flight controller sebelum Anda mengubahnya.

Source: https://docs.uavmatrix.com/id/mavcraft/settings/safety/
