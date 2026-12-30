# Modem seluler (4G/LTE)

> Hubungkan modem USB 4G/LTE HiLink atau tradisional ke UAVcast-Pro, dengan deteksi APN otomatis, PIN SIM, sambung ulang otomatis, dan informasi sinyal modem untuk terbang lewat seluler.

Modem 4G/LTE memberi drone akses internet di mana pun ada cakupan seluler, sehingga telemetri dan video sampai ke stasiun darat jauh melampaui jangkauan Wi-Fi. UAVcast-Pro mendukung modem **HiLink**, yang tersambung sendiri, dan modem **Tradisional (PPP)**, yang disambungkan UAVcast-Pro lewat ModemManager. Untuk modem tradisional, UAVcast-Pro mencari APN secara otomatis, tersambung saat boot, dan menyambung ulang setelah terputus. Buka **Modem** di bilah samping.

![Halaman Modem dengan Tradisional (PPP) dipilih, APN dibiarkan di Otomatis, dan panel Tidak ada modem terhubung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Halaman Modem dengan Tradisional (PPP) dipilih dan APN dibiarkan di Otomatis, sebelum modem dicolokkan.*

## Modem saya termasuk jenis yang mana?

|  | HiLink | Tradisional (PPP) |
| --- | --- | --- |
| Cara muncul | Sebagai kartu jaringan (`usb0` atau `eth1`). Modem menjalankan router dan halaman web sendiri, sering di `192.168.8.1`. | Sebagai perangkat modem yang dikelola ModemManager. Sambungannya biasanya muncul sebagai `ppp0` atau `wwan0`. |
| Siapa yang menyambung | Modem itu sendiri. | UAVcast-Pro, lewat ModemManager dan NetworkManager. |
| Pengaturan di UAVcast-Pro | Tidak ada. Atur APN di halaman web modem jika perlu. | APN (opsional), nama pengguna, kata sandi, PIN. |
| Contoh | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Belum yakin? Colokkan modem, lalu jalankan `mmcli -L` di drone. Jika ModemManager mencantumkannya, pilih **Tradisional (PPP)**. Jika tidak, dan antarmuka jaringan baru muncul di **Jaringan**, berarti modem itu HiLink.

## Pasang modem tradisional

1. Masukkan kartu data SIM dan colokkan modem ke komputer pendamping.
2. Buka **Modem**. Atur **Aktifkan modem** ke **Ya** dan **Jenis modem** ke **Tradisional (PPP)**.
3. Biarkan **Access Point Name (opsional)** kosong. UAVcast-Pro akan mendeteksinya.
4. Isi **Kode PIN (opsional)** jika SIM Anda memintanya.
5. Tunggu 30 sampai 90 detik. **Informasi modem** menampilkan operator, teknologi, dan **Informasi IPv4** setelah tersambung.

Modem yang sudah dicolokkan tersambung otomatis. Jika Anda memilih **Putuskan**, modem tetap terputus sampai Anda menyambungkannya lagi, termasuk setelah memulai ulang.

### Cara kerja APN otomatis

Jika kolom APN kosong, UAVcast-Pro mencoba urutan berikut:

1. APN yang berhasil terakhir kali dengan operator SIM ini,
2. APN default jaringan (kosong),
3. APN yang dipakai modem saat terhubung ke LTE,
4. APN internet operator dari basis data penyedia mobile broadband.

APN pertama yang mendapat alamat internet akan disimpan untuk operator itu. Jika Anda memasang SIM baru dari operator lain, UAVcast-Pro mendeteksi ulang. Jika operator Anda memerlukan APN khusus (APN pribadi, SIM M2M, atau SIM perusahaan), ketik APN tersebut. Jika APN diisi sendiri, hanya APN itu yang dicoba.

## Pasang modem HiLink

1. Colokkan modem. Tunggu sampai LED-nya menyala stabil.
2. Di **Modem**, atur **Aktifkan modem** ke **Ya** dan **Jenis modem** ke **HiLink**.
3. Periksa **Informasi modem HiLink**: Anda akan melihat **Antarmuka** dan **Alamat IP**.

Modem HiLink tersambung, memilih jaringan, dan menyambung ulang sendiri, jadi tidak ada tombol Hubungkan. Ubah APN, PIN, atau mode jaringan di halaman web modem itu (buka dari jaringan drone, biasanya `http://192.168.8.1`).

## Referensi pengaturan

| Pengaturan | Default | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan modem** | **Ya** | **Ya**, **Tidak** |  |
| **Jenis modem** | **Tradisional (PPP)** | **HiLink**, **Tradisional (PPP)** |  |
| **Access Point Name (opsional)** | kosong (**Otomatis**) | APN dari operator Anda | Hanya tradisional. |
| **Nama pengguna (opsional)** / **Kata sandi (opsional)** | kosong |  | Hanya tradisional. Sebagian besar operator tidak memerlukan keduanya. |
| **Kode PIN (opsional)** | kosong | PIN SIM | Hanya tradisional. Kosongkan jika SIM tidak memakai PIN. |

## Informasi modem

Untuk modem tradisional, **Informasi modem** menampilkan **Kualitas sinyal**, **Teknologi** (LTE, UMTS …), **Perlu buka kunci**, **Status**, **Produsen**, **IMEI**, jaringan (**Operator**, **Kode**, **Registrasi**), **Informasi IPv4** (**Alamat IP**, **Gateway**, **DNS**, **MTU**), dan **Properti koneksi** (**APN**, **Jenis IP**, **Roaming**).

Baris **Seluler** di dasbor menampilkan ringkasan sinyal yang sama.

## Sebelum terbang lewat seluler

- Di [Jaringan](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/networks/), pilih **Prioritas modem (Mode luar ruangan)** agar lalu lintas tetap lewat modem saat Wi-Fi masih terjangkau ketika lepas landas.
- Gunakan [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/): operator seluler tidak memberi drone alamat yang bisa dijangkau stasiun darat Anda.
- Aktifkan failsafe GCS pada flight controller.
- Periksa sinyal di ketinggian: cakupan dirancang untuk permukaan tanah, dan sinyal berubah saat Anda naik.

## Pemecahan masalah

| Gejala | Periksa |
| --- | --- |
| *Tidak ada modem terhubung* | Modem tidak terdeteksi. Periksa sambungan USB dan LED daya modem. Gunakan hub yang punya catu daya sendiri jika Pi mengalami reset saat modem tersambung. |
| **Perlu buka kunci** menampilkan *terkunci* | Masukkan PIN SIM, atau nonaktifkan PIN di ponsel. |
| Terdaftar, tetapi tidak ada alamat IP | APN salah. Ketik APN operator alih-alih memakai otomatis. |
| Tersambung, lalu putus saat beban berat | Biasanya karena daya. Periksa baris **Catu daya** di dasbor. |

**Log Aksi** menampilkan setiap percobaan APN dan alasan kegagalannya. Untuk bantuan lebih lanjut, lihat [Modem tersambung tetapi tidak ada internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/
