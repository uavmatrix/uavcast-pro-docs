# Modem selular (4G/LTE)

> Sambungkan modem USB 4G/LTE HiLink atau tradisional ke UAVcast-Pro, dengan pengesanan APN automatik, PIN SIM, sambung semula automatik dan maklumat isyarat modem untuk terbang melalui selular.

Modem 4G/LTE memberi dron akses internet di mana sahaja ada liputan selular, jadi telemetri dan video sampai ke stesen darat anda jauh melepasi jarak Wi-Fi. UAVcast-Pro menyokong modem **HiLink**, yang bersambung dengan sendirinya, dan modem **Tradisional (PPP)**, yang UAVcast-Pro sambungkan melalui ModemManager. Untuk modem tradisional, ia mencari APN secara automatik, bersambung semasa boot dan menyambung semula selepas terputus. Buka **Modem** di bar sisi.

![Halaman Modem dengan Tradisional (PPP) dipilih, APN dibiarkan pada Automatik, dan panel Tiada Modem Bersambung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Halaman Modem dengan Tradisional (PPP) dipilih dan APN dibiarkan pada Automatik, sebelum modem dipasang.*

## Modem saya jenis apa?

|  | HiLink | Tradisional (PPP) |
| --- | --- | --- |
| Cara ia muncul | Kad rangkaian (`usb0` atau `eth1`). Modem menjalankan penghalanya sendiri dan halaman web, selalunya di `192.168.8.1`. | Peranti modem yang diurus oleh ModemManager. Sambungan biasanya muncul sebagai `ppp0` atau `wwan0`. |
| Siapa yang menyambung | Modem itu sendiri. | UAVcast-Pro, melalui ModemManager dan NetworkManager. |
| Tetapan dalam UAVcast-Pro | Tiada. Tetapkan APN dalam halaman web modem jika perlu. | APN (pilihan), nama pengguna, kata laluan, PIN. |
| Contoh | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Tidak pasti? Pasang modem dan jalankan `mmcli -L` pada drone. Jika ModemManager menyenaraikannya, gunakan **Tradisional (PPP)**. Jika tidak, dan antara muka rangkaian baharu muncul dalam **Rangkaian**, ia ialah HiLink.

## Sediakan modem tradisional

1. Masukkan kad SIM data dan pasang modem ke komputer pendamping.
2. Pergi ke **Modem**. Tetapkan **Dayakan modem** kepada **Ya** dan **Jenis modem** kepada **Tradisional (PPP)**.
3. Biarkan **Nama Titik Akses (Pilihan)** kosong. UAVcast-Pro mengesannya.
4. Masukkan **Kod PIN (Pilihan)** jika SIM anda memintanya.
5. Tunggu 30 hingga 90 saat. **Maklumat Modem** memaparkan pengendali, teknologi dan **Maklumat IPv4** setelah bersambung.

Modem yang dipasang akan bersambung secara automatik. Jika anda pilih **Putuskan**, ia kekal terputus sehingga anda menyambungkannya semula, juga selepas but semula.

### Cara APN automatik berfungsi

Dengan medan APN kosong, UAVcast-Pro mencuba, mengikut susunan ini:

1. APN yang berjaya kali terakhir dengan pengendali SIM ini,
2. lalai rangkaian (APN kosong),
3. APN yang modem gunakan ketika melekat pada LTE,
4. APN internet pengendali daripada pangkalan data pembekal jalur lebar mudah alih.

APN pertama yang mendapat alamat internet akan disimpan untuk pengendali itu. Masukkan SIM baharu dari pengendali lain dan ia akan mengesan semula. Jika pengendali anda memerlukan APN khas (APN persendirian, SIM M2M atau korporat), taipkannya. Hanya APN yang ditetapkan oleh pengguna akan dicuba.

## Sediakan modem HiLink

1. Pasang modem. Tunggu sehingga LEDnya menunjukkan sambungan yang stabil.
2. Pada **Modem**, tetapkan **Dayakan modem** kepada **Ya** dan **Jenis modem** kepada **HiLink**.
3. Semak **Maklumat Modem Hilink**: anda sepatutnya melihat **Antara muka** dan **Alamat IP**.

Modem HiLink bersambung, memilih rangkaian dan menyambung semula dengan sendirinya, jadi tiada butang sambung. Tukar APN, PIN atau mod rangkaian dalam halaman web modem itu (layari dari rangkaian drone, selalunya `http://192.168.8.1`).

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Nota |
| --- | --- | --- | --- |
| **Dayakan modem** | **Ya** | **Ya**, **Tidak** |  |
| **Jenis modem** | **Tradisional (PPP)** | **HiLink**, **Tradisional (PPP)** |  |
| **Nama Titik Akses (Pilihan)** | kosong (**Automatik**) | APN daripada pengendali anda | Tradisional sahaja. |
| **Nama pengguna (Pilihan)** / **Kata laluan (Pilihan)** | kosong |  | Tradisional sahaja. Kebanyakan pengendali tidak memerlukan kedua-duanya. |
| **Kod PIN (Pilihan)** | kosong | PIN SIM | Tradisional sahaja. Biarkan kosong jika SIM tiada PIN. |

## Maklumat modem

Untuk modem tradisional, **Maklumat Modem** memaparkan **Kualiti Isyarat**, **Teknologi** (LTE, UMTS …), **Perlu Buka Kunci**, **Keadaan**, **Pengilang**, **IMEI**, rangkaian (**Pengendali**, **Kod**, **Pendaftaran**), **Maklumat IPv4** (**Alamat IP**, **Get laluan**, **DNS**, **MTU**) dan **Ciri Sambungan** (**APN**, **Jenis IP**, **Perayauan**).

Baris **Selular** pada papan pemuka memaparkan ringkasan isyarat yang sama.

## Sebelum terbang melalui selular

- Pada [Rangkaian](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/networks/), pilih **Keutamaan Modem (Mod Luar)** supaya trafik kekal pada modem walaupun Wi-Fi masih dalam jarak ketika berlepas.
- Gunakan [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/): pengendali selular tidak memberi drone alamat yang boleh dicapai oleh stesen darat anda.
- Hidupkan failsafe GCS pada pengawal penerbangan.
- Semak isyarat pada ketinggian: liputan dirancang untuk darat, dan isyarat berubah semasa anda naik.

## Penyelesaian masalah

| Gejala | Semak |
| --- | --- |
| *Tiada Modem Bersambung* | Modem tidak dikesan. Semak sambungan USB dan LED kuasa modem. Gunakan hab berkuasa jika Pi ditetapkan semula apabila modem bersambung. |
| **Perlu Buka Kunci** memaparkan *dikunci* | Masukkan PIN SIM, atau nyahdayakan PIN dalam telefon. |
| Didaftarkan, tetapi tiada alamat IP | APN salah. Taip APN pengendali dan bukannya menggunakan automatik. |
| Bersambung, kemudian terputus di bawah beban | Biasanya bekalan kuasa. Semak baris **Bekalan kuasa** pada papan pemuka. |

**Log Tindakan** menunjukkan setiap cubaan APN dan sebab ia gagal. Untuk bantuan lanjut, lihat [Modem bersambung tetapi tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/
