# Modem 4G terhubung, tetapi tidak ada internet

> Modem LTE menampilkan sinyal dan operator seluler, tetapi drone tidak punya internet? Periksa jenis modem, APN, PIN dan data SIM, prioritas jaringan, serta rute default.

Halaman **Modem** menampilkan sinyal, operator, dan mungkin alamat IP, tetapi drone tetap tidak bisa menjangkau internet: VPN tidak bisa terhubung, lisensi tidak bisa diperiksa, dan video serta telemetri tidak pernah sampai ke stasiun darat lewat LTE.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Tidak ada modem terhubung | Linux tidak melihat modem, atau modem tidak mendapat daya | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/#check-1) |
| Galat yang menyebut modem HiLink, atau tidak ada tombol Hubungkan untuk stik USB | Jenis modem salah | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/#check-2) |
| Terdaftar di jaringan, tetapi tidak ada alamat IPv4 | APN atau PIN salah, atau SIM tidak memiliki data | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/#check-3) |
| Modem punya alamat IP, tetapi internet tetap lewat Wi-Fi | Prioritas jaringan mendahulukan Wi-Fi | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/#check-4) |
| Berfungsi di rumah, tidak di lapangan (atau sebaliknya) | Roaming, cakupan, atau jaringan rumah yang memakai subnet modem | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/#check-5) |

![Halaman Modem UAVcast-Pro dengan Tradisional (PPP) terpilih dan panel Tidak ada modem terhubung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Halaman Modem dengan Tradisional (PPP) terpilih dan tanpa modem yang dicolokkan. Saat modem terhubung, kartu di sebelah kanan menampilkan kualitas sinyal, status, operator, dan informasi IPv4.*

## Cek 1: Apakah modem terdeteksi?

Jika halaman menampilkan **Tidak ada modem terhubung**:

1. Pastikan lampu daya modem menyala dan modem terpasang kuat di port USB.
2. Modem bisa menarik arus lebih besar daripada yang disuplai port USB Raspberry Pi. Pantau baris **Catu daya** di dasbor. Jika tertulis **Tegangan terlalu rendah - gunakan catu daya yang lebih kuat**, perbaiki dayanya dulu: [Tegangan rendah dan throttling](https://docs.uavmatrix.com/id/troubleshooting/undervoltage-and-throttling/).
3. Di Pi, jalankan `lsusb` untuk melihat modem, dan `mmcli -L` untuk melihat apakah ModemManager menemukannya. Modem HiLink tidak muncul di `mmcli`; modem itu tampil sebagai antarmuka jaringan di `ip addr`.

Modem akan muncul di halaman dengan sendirinya begitu terdeteksi.

## Cek 2: Pilih jenis modem yang benar

Ada dua jenis modem USB, dan **Jenis modem** harus sesuai dengan modem Anda.

|  | **HiLink** | **Tradisional (PPP)** |
| --- | --- | --- |
| Cara Linux melihatnya | Adaptor jaringan (modem berfungsi sebagai router kecil) | Modem yang dikelola oleh ModemManager |
| Siapa yang menghubungkan | Modemnya sendiri, otomatis | UAVcast-Pro, dengan tombol **Hubungkan** dan **Putuskan** |
| Contoh Huawei | E3372**h** | E3372**s** |

Jika Anda memilih **Tradisional (PPP)** untuk modem HiLink, log menulis *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Ubah **Jenis modem** dan galatnya hilang.

## Cek 3: APN, PIN, dan SIM

Untuk modem **Tradisional (PPP)**:

1. Kosongkan dulu **Access Point Name (opsional)**. UAVcast-Pro lalu mencoba APN bawaan jaringan Anda dan APN yang dikenal untuk SIM tersebut, dan mengingat yang berhasil (*Found a working … it will be used from now on* di log).
2. Jika gagal, masukkan APN yang diberikan operator untuk data seluler. Sebagian operator juga memerlukan **Nama pengguna (opsional)** dan **Kata sandi (opsional)**.
3. Jika SIM memiliki PIN, masukkan di **Kode PIN (opsional)**, atau nonaktifkan PIN dengan memasukkan SIM ke ponsel. **Perlu buka kunci** di bawah **Informasi modem** menunjukkan apakah SIM terkunci.
4. Masukkan SIM ke ponsel dan pastikan data seluler berfungsi serta paket Anda masih punya sisa data.

Untuk modem **HiLink**, APN diatur di halaman web modem itu sendiri, biasanya di `http://192.168.8.1`. Buka dari Pi, atau colokkan modem ke laptop.

> **UAVcast-Pro terus mencoba**
>
> Modem Tradisional terhubung saat boot dan menyambung ulang sendiri setelah sinyal hilang. Jika modem terhubung tanpa mendapat alamat, UAVcast-Pro mengubahnya ke mode raw-IP dan mencoba lagi. Beri waktu satu menit setelah boot sebelum Anda mengubah pengaturan.

## Cek 4: Jadikan modem sebagai rute default

Jika Pi juga terhubung ke Wi-Fi atau Ethernet, lalu lintas keluar lewat antarmuka yang punya prioritas, belum tentu lewat modem.

1. Buka **Jaringan**.
2. Di bawah **Prioritas jaringan**, pilih **Prioritas modem (Mode luar ruangan)** sebelum terbang. **Prioritas WiFi (Mode dalam ruangan)** menghemat data seluler di rumah, tetapi mengirim semuanya lewat Wi-Fi.
3. Di **Antarmuka jaringan**, pastikan antarmuka modem ditandai **Default** dan **Gateway default** menampilkan *via* antarmuka modem.

![Halaman Jaringan dengan Prioritas jaringan diatur ke Auto dan tabel antarmuka menampilkan wlan0 sebagai default](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Halaman Jaringan dengan Auto (bawaan sistem) aktif dan Wi-Fi (wlan0) sebagai rute default. Pilih Prioritas modem (Mode luar ruangan) di sini untuk mengarahkan lalu lintas lewat modem.*

Uji dari Pi lewat modem saja:

```bash
ping -c 3 -I wwan0 1.1.1.1   # modem Tradisional (nama antarmuka bisa berbeda)
ip route                     # baris "default via" pertama adalah rute yang dipakai
```

## Cek 5: Masalah khusus lapangan

- **Roaming**: SIM yang dipakai di luar negeri mungkin perlu diaktifkan roaming oleh operator. Periksa di ponsel dengan SIM yang sama.
- **Cakupan**: lihat **Kualitas sinyal** dan **Teknologi**. Sebagian SIM IoT hanya bekerja di pita atau teknologi tertentu.
- **Subnet bentrok**: modem HiLink memberikan alamat `192.168.8.x`. Jika jaringan rumah atau kantor Anda juga memakai `192.168.8.0/24`, rute akan rusak. Ubah LAN atau subnet modem.

## Masih tidak ada internet?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Manajer modem** dipilih, tambahkan output dari `mmcli -m 0` dan `ip route`, lalu kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** beserta model modem dan operatornya.

Terkait: [Modem seluler](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/) · [Jaringan](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/
