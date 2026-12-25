# Rekam penerbangan dan tinjau ulang

> Rekam video kamera dan telemetri di drone secara otomatis saat armed, simpan di USB atau SSD, dan putar ulang video, peta, dan data penerbangan dalam satu lini waktu.

Sejak v6.5.1, UAVcast-Pro merekam langsung di drone: video kamera plus log telemetri, dengan satu klik di peta penerbangan atau otomatis setiap kali Anda meng-arm. Perekaman memakai ulang stream yang sudah di-encode, jadi tidak menambah beban CPU dan tidak pernah mengganggu video langsung ke stasiun darat. Setelah itu, pemutar tinjauan penerbangan menampilkan video, jejak peta, tampilan kokpit, dan data penerbangan dalam satu lini waktu.

## 1. Pilih tempat penyimpanan rekaman

1. Colokkan drive USB atau SSD jika Anda ingin merekam ke sana. Rekaman cepat memenuhi penyimpanan, dan SSD USB lebih tahan daripada kartu SD.
2. Buka **Kamera → Rekaman** dan tab **Pengaturan**.
3. Di bawah **Lokasi penyimpanan**, pilih disk, atau **Penyimpanan internal**. Tekan **Cari disk lagi** jika drive dicolokkan setelah halaman terbuka. **Atau folder lain** memungkinkan Anda memasukkan jalur dan mengonfirmasi dengan **Gunakan folder ini**.
4. Atur **Sisakan kosong** (bawaan 2 GB). Perekaman tidak pernah memenuhi disk melebihi batas ini.

![Tab Pengaturan rekaman dengan lokasi penyimpanan, sisakan kosong, hapus rekaman tertua, hapus rekaman yang lebih lama dari, dan rekam otomatis saat armed](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Rekaman → Pengaturan dengan Penyimpanan internal dipilih dan Rekam otomatis saat armed aktif.*

## 2. Tentukan kapan merekam

| Pengaturan | Bawaan | Fungsinya |
| --- | --- | --- |
| **Rekam otomatis saat armed** | Aktif | Mulai ketika motor menjadi armed dan berhenti ketika motor di-disarm. Jika link putus di udara, perekaman tetap berjalan. |
| **Rekam kamera 1** / **Rekam kamera 2** | Aktif | Kamera 2 hanya merekam saat dual stream aktif. |
| **Hapus rekaman tertua saat ruang hampir habis** | Aktif | Bekerja seperti dashcam: perekaman tidak pernah berhenti karena kekurangan ruang. Jika mati, perekaman justru berhenti. |
| **Hapus rekaman yang lebih lama dari** | 0 hari | 0 menyimpan rekaman sampai ruangnya dibutuhkan. |
| **Panjang file** | 1 menit | Rekaman disimpan dalam potongan 1–30 menit. Potongan yang lebih pendek kehilangan lebih sedikit setelah listrik padam. |
| **Rekam telemetri** | **Saat armed** | **Selalu saat terhubung** juga mencatat di darat, dengan memulai file baru pada setiap arm, disarm, dan setiap jam. **Mati** hanya merekam video. |

## 3. Rekam secara manual

Di **Peta Penerbangan**, tombol **Merekam** memulai dan menghentikan setiap kamera (**Rekam kamera 1**, **Hentikan perekaman kamera 1**) dan log telemetri. Pengguna hanya-baca bisa menonton tetapi tidak bisa memulai perekaman.

## 4. Cari penerbangan

Buka **Kamera → Rekaman → Pustaka**. Setiap penerbangan tercantum dengan video, thumbnail, dan telemetrinya. Rekaman yang sedang berjalan menampilkan lencana **Rec**.

![Pustaka rekaman dengan bilah penyimpanan dan dua penerbangan terekam, masing-masing dengan lencana KAM 1 dan Telemetri serta tombol Putar](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Rekaman → Pustaka dengan dua penerbangan terekam, masing-masing dengan video kamera dan telemetri.*

Dari pustaka, Anda bisa:

- **Putar** penerbangan di pemutar tinjauan penerbangan,
- **Unduh** klip video sebagai MP4,
- **Hapus** rekaman: **Hapus video saja**, atau **Hapus video dan telemetri**.

## 5. Tinjau penerbangan

Pemutar tinjauan penerbangan memutar video berdampingan dengan jejak peta, tampilan kokpit, dan data penerbangan (**Ketinggian**, **Kecepatan**, **Baterai**, **Satelit**, **Mode**) dalam satu lini waktu.

![Pemutar tinjauan penerbangan dengan area video, peta, tampilan kokpit, dan lini waktu dengan kontrol pemutaran](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Pemutar tinjauan penerbangan: video, peta, dan tampilan kokpit di atas satu lini waktu.*

- Lini waktu menandai perubahan arm, disarm, dan mode terbang, sehingga Anda bisa melompat ke momen yang penting.
- Gunakan **Mundur 10 detik** dan **Maju 10 detik**, serta **Kecepatan putar** dari 0,5× sampai 4×.
- Dengan dua kamera, **Ubah tata letak video** beralih antara **Gambar dalam gambar** dan **Berdampingan**; **Tampilkan kamera ini besar** menukar keduanya.
- Jika rekaman tidak punya telemetri, pemutar menampilkan *Tidak ada log telemetri untuk rekaman ini. Telemetri dicatat saat drone dalam kondisi armed.*

## Yang perlu diketahui

- Rekaman disimpan di drone. Unduh yang ingin Anda simpan sebelum **Hapus rekaman tertua saat ruang hampir habis** menghapusnya.
- Kartu **Penyimpanan** di Dashboard dan ringkasan **Penyimpanan rekaman** menampilkan ruang kosong.
- Perekaman tetap berjalan dengan **Aktifkan pratinjau langsung?** dimatikan.
- Jika layanan rekaman berhenti merespons, halaman menampilkan *Layanan rekaman tidak merespons.* Mulai ulang layanan kamera dari **Kamera → Pengaturan kamera** dan [kumpulkan log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) jika hal ini terjadi lagi.

Source: https://docs.uavmatrix.com/id/guides/recording-flight-review/
