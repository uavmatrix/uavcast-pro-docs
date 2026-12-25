# Peringatan

> Pilih pesan mana yang muncul sebagai pop-up di MavCraft GCS, berapa lama tampilnya, dan apa yang diucapkan. Atur tingkat peringatan baterai dan link, serta buat aturan peringatan sendiri.

Tab **Peringatan** di tepi kanan mengatur cara Anda mendengar tentang masalah. Pengaturan ini berlaku untuk komputer ini. Pengaturan ini tidak mengubah apa yang dilakukan kendaraan. Untuk itu, lihat [Keselamatan](https://docs.uavmatrix.com/id/mavcraft/settings/safety/).

## Pesan pop-up

![Bagian Pesan pop-up: pemilih posisi, ukuran teks, tingkat terendah yang muncul untuk pesan aplikasi dan untuk teks autopilot, berapa lama setiap tingkat tampil, dan tombol Tampilkan pesan uji](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-popups.webp)

- **Posisi** dan **Ukuran teks:** di mana pop-up muncul dan seberapa besar ukurannya.
- **Pesan aplikasi muncul dari:** tingkat terendah yang memunculkan pop-up untuk pesan MavCraft sendiri.
- **Teks autopilot muncul dari:** sama, untuk teks yang dikirim kendaraan.
- **Tampil selama:** berapa lama setiap tingkat tetap di layar. **Sampai ditutup** membiarkannya tetap di sana.
- **Tampilkan pesan uji** menampilkan hasilnya kepada Anda.

Semua pesan selalu tercantum di panel Pesan, juga saat tidak muncul sebagai pop-up. Alarm keselamatan dari kendaraan yang armed selalu muncul sebagai pop-up.

## Panel pesan

![Bagian panel Pesan: Gabungkan pengulangan aktif, gabungkan pengulangan yang datang dalam 2 menit, dan kolom Aktif sekarang aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-panel.webp)

- **Gabungkan pengulangan:** teks yang sama lagi menambah penghitung, bukan baris baru.
- **Gabungkan pengulangan yang datang dalam:** berapa lama menunggu sebelum pengulangan mendapat baris baru.
- **Kolom aktif sekarang:** menampilkan peringatan dan galat yang masih berlangsung.

## Dibisukan untuk sementara

![Bagian Dibisukan untuk sementara dengan satu pesan, GPS 1: jamming terdeteksi, sisa 15 menit, dan tombol Batalkan bisu](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-silenced.webp)

Klik kanan pop-up atau baris di Pesan untuk membisukannya selama 1 menit hingga 1 jam, atau untuk **penerbangan ini**. Pesan itu tetap tercantum di Pesan, tetapi tidak muncul sebagai pop-up atau diucapkan. Pesan yang dibisukan tercantum di sini, dengan tombol untuk mengembalikannya.

Saat kendaraan armed, alarm keselamatan hanya bisa dibisukan paling lama 5 menit.

## Teks yang dibisukan

![Bagian Teks yang dibisukan dengan satu teks, EKF3 IMU0 is using GPS, tombol Bunyikan lagi, dan Atur ulang pengaturan pesan](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-muted.webp)

Teks yang dibisukan tetap senyap sampai Anda membunyikannya lagi. Bisukan teks dari barisnya di panel Pesan. **Atur ulang pengaturan pesan** mengembalikan pengaturan bawaan.

## Suara

![Bagian Suara: Ucapkan peringatan aktif, Suara Ava Inggris, volume, kecepatan bicara, nada peringatan, dan tombol Uji](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-voice.webp)

- **Ucapkan peringatan:** menyalakan atau mematikan suara.
- **Suara:** **Ava** adalah suara Inggris yang direkam. Ia tersedia sebagai plugin gratis. **Default sistem** memakai suara komputer Anda.
- **Rekam nama dan teks baru:** saat pertama kali Ava memerlukan nama atau teks baru, kata-kata itu dikirim sekali ke UAVmatrix untuk direkam, dan hasil rekamannya disimpan di komputer ini. Teksnya tidak disimpan. Matikan untuk tidak mengirim apa pun.
- **Nada peringatan:** satu nada untuk peringatan, dua untuk peringatan kritis.
- **Uji** memutar contoh.

## Umumkan

![Bagian Umumkan: sakelar aktif atau mati untuk perubahan mode, arming, waypoint, baterai, link, GPS, pesan autopilot, dan lalu lintas, serta pengumuman ketinggian](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-announce.webp)

Pilih apa yang diucapkan.

- **Ucapkan pesan dari:** seberapa serius pesan autopilot harus agar dibacakan.
- **Pengumuman ketinggian:** menyebutkan ketinggian setiap sekian meter. 0 mematikannya.
- **Pembacaan status:** menyebutkan ketinggian, kecepatan, dan baterai setiap sekian detik. 0 mematikannya.

Baterai kritis selalu diumumkan.

## Ambang peringatan

![Bagian Ambang peringatan: baterai rendah 30 %, baterai kritis 15 %, tegangan, selisih sel, sinyal radio, kehilangan paket, ketinggian, dan jarak dari home](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-thresholds.webp)

Tingkat saat MavCraft memperingatkan Anda di HUD, di bilah atas, dan lewat suara. 0 mematikan pemeriksaan.

- Gunakan dua tingkat **tegangan** saat persentase baterai belum dikalibrasi. Keduanya berlaku untuk seluruh paket baterai.
- **Peringatan selisih sel** memerlukan baterai yang melaporkan setiap sel.
- **Ketinggian di atas home** dan **Jarak dari home** hanya memperingatkan Anda. Keduanya tidak menghentikan kendaraan. Untuk itu, gunakan [geofence](https://docs.uavmatrix.com/id/mavcraft/settings/safety/#geofence).

## Aturan peringatan

Buat peringatan Anda sendiri untuk nilai apa pun yang dikirim kendaraan.

![Aturan peringatan yang terbuka: nilai Arus, saat di atas 45 A, selama minimal 3 detik, ucapkan Arus tinggi, tingkat Peringatan, lalu ucapkan, nada, dan pesan, untuk kendaraan aktif, ulangi setiap 30 detik](https://docs.uavmatrix.com/id/img/mavcraft/settings/alerts-rule-open.webp)

1. Klik **Tambah aturan**.
2. Pilih **Nilai**, misalnya **Arus**.
3. Di **Saat**, pilih di atas atau di bawah lalu ketik batasnya. **Sekarang** menampilkan nilai pada saat ini.
4. **Selama minimal** adalah berapa lama kondisi itu harus berlangsung. Beberapa detik mencegah alarm palsu.
5. Di **Ucapkan**, ketik apa yang ingin Anda dengar dan lihat.
6. Pilih **Tingkat** dan apa yang harus terjadi: **Ucapkan**, **Nada**, atau **Pesan**.
7. Klik **Uji** untuk mencobanya.

Beberapa aturan yang berguna:

| Aturan | Nilai | Saat | Selama minimal |
| --- | --- | --- | --- |
| Arus tinggi | Arus | di atas 45 A | 3 detik |
| Dekat batas ketinggian | Ketinggian | di atas 110 m | 1 detik |
| Satelit sedikit | Satelit | di bawah 8 | 5 detik |

Source: https://docs.uavmatrix.com/id/mavcraft/settings/messages-and-alerts/
