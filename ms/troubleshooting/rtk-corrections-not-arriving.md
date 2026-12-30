# Pembetulan RTK tidak sampai

> NTRIP tersekat pada Menyambung, tiada Mesej RTCM dimajukan atau tiada RTK tetap? Semak hos pelayan, port, titik lekap, bukti kelayakan, GGA hulu dan penerima GPS.

Di bawah **Pengawal penerbangan → NTRIP / RTK**, status tidak sampai ke **Menstrim pembetulan**, **Mesej RTCM dimajukan** kekal pada sifar, atau pembetulan mengalir tetapi pengawal penerbangan tidak pernah melepasi **Kunci 3D** atau **RTK float**.

Rantaian ini mempunyai empat pautan: internet → pengagih → UAVcast-Pro → pengawal penerbangan → penerima GPS. Cari yang pertama rosak.

![Tab NTRIP / RTK dengan panel status, pembilang dan baris respons pelayan, serta kad Kualiti GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Pengawal penerbangan → NTRIP / RTK pada unit tanpa pengagih yang dikonfigurasi: status Dilumpuhkan, pembilang pada sifar dan Respons pelayan kosong. Yang sihat ialah Menstrim pembetulan, respons pelayan 200 dan pembilang yang meningkat.*

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Status Menyambung atau Ralat, tiada respons pelayan | Hos atau port salah, ketidakpadanan TLS, atau tiada internet | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Respons pelayan 401 Unauthorized | Nama pengguna, kata laluan atau titik lekap salah | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Log menyebut caster returned sourcetable | Nama titik lekap salah | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Bersambung, tetapi tiada data RTCM, sambung semula setiap beberapa saat | Pengagih memerlukan kedudukan GGA dahulu | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM dimajukan, kunci kekal pada Kunci 3D | Pautan pengawal penerbangan terputus, atau penerima tidak menyokong RTK | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, tidak pernah RTK tetap | Pandangan langit, jarak ke stesen asas, atau masa | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Semakan 1: Capai pengagih

1. Semak **Hos pelayan** dan **Port**. Kebanyakan pengagih awam menggunakan TCP biasa pada port `2101`.
2. **Guna TLS (HTTPS)** mesti sepadan dengan pengagih. Pengagih komersial (Trimble, Hexagon, Topcon dan lain-lain) selalunya memerlukan TLS, biasanya masih pada port 2101, kadang-kadang 2102 atau 443. Pengagih awam biasanya tidak menggunakan TLS.
3. Pastikan drone mempunyai internet. **Papan pemuka → Selular** sepatutnya bersambung. Jika tidak, lihat [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).
4. Sesetengah pelan selular menyekat port keluar yang luar biasa. Jika pengagih menawarkan port 443, cubalah.

## Semakan 2: Bukti kelayakan dan titik lekap

1. Tekan **Uji sambungan**. **Pelayan menerima bukti kelayakan.** bermaksud nama pengguna dan kata laluan betul.
2. Untuk rtk2go.com, gunakan alamat e-mel sebenar sebagai **Nama pengguna** dan biarkan **Kata laluan** kosong.
3. Tekan **Semak titik lekap** dan pilih titik lekap daripada senarai dan bukannya menaip namanya. Utamakan yang berhampiran tempat anda terbang.

Jika pengagih menjawab dengan senarai sumbernya dan bukan data, log NTRIP menyebut *caster returned sourcetable — check mountpoint*. Nama titik lekap itu salah atau sudah tidak wujud.

## Semakan 3: Hantar GGA hulu

Pengagih VRS dan pengagih titik lekap terdekat hanya menghantar pembetulan selepas mereka tahu di mana anda berada. Lajur **NMEA** dalam penyemak titik lekap menyatakan **Diperlukan** untuk titik lekap tersebut.

1. Hidupkan **Hantar GGA hulu** (dihidupkan secara lalai). **Selang hantar (saat)** lalai kepada 10.
2. **Sumber kedudukan**: **Kedudukan langsung daripada pengawal penerbangan** sesuai semasa terbang. Sehingga pengawal penerbangan melaporkan kunci GPS, UAVcast-Pro menggunakan **Kedudukan manual tetap**, jadi masukkan latitud dan longitud berhampiran anda untuk ujian di bangku.
3. Perhatikan **GGA terakhir dihantar** dikemas kini.

UAVcast-Pro menyambung semula dengan sendirinya apabila pengagih senyap, dan log menunjukkan *no data from caster for …s — reconnecting*. Selepas gangguan internet yang singkat, pembetulan disambung semula dalam beberapa saat.

## Semakan 4: Dari UAVcast-Pro ke penerima

Pembetulan sampai ke GPS melalui pautan pengawal penerbangan, sebagai MAVLink `GPS_RTCM_DATA`.

1. Pengawal penerbangan mesti **Bersambung** pada **Pengawal penerbangan → Sambungan**. Jika tidak, lihat [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/).
2. Lihat kad **Kualiti GPS**. **Tiada status RTK daripada penerima** bermaksud pengawal penerbangan tidak pernah melaporkan status RTK. GPS yang bersambung biasanya tidak menyokong RTK: RTK memerlukan penerima RTK fasa pembawa seperti u-blox F9P, Here3+ atau Septentrio Mosaic. Modul navigasi M8N atau M10 standard tidak boleh digunakan untuk RTK.
3. **Jenis mesej terkini** sepatutnya menyertakan konstelasi yang digunakan penerima anda (contohnya 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) dan satu mesej kedudukan asas (1005 atau 1006).

## Semakan 5: Float, tetapi tidak pernah Fixed

- Beri antena pandangan langit yang terbuka. Pokok, bangunan dan elektronik drone sendiri menyebabkan multipath dan hingar.
- Tunggu. Permulaan sejuk boleh mengambil masa satu hingga dua minit walaupun dalam keadaan baik.
- Pilih stesen asas yang lebih dekat. Ketepatan dan peluang untuk mendapat kunci berkurang dengan jarak dari stesen asas.
- **Pembetulan terakhir** dalam **Kualiti GPS** sepatutnya kekal pada beberapa saat. Jika ia meningkat, pembetulan hilang di sepanjang pautan.

## Masih tidak berfungsi?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Klien NTRIP** dipilih dan hantar, bersama pembekal pengagih anda dan model GPS, kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Persediaan lengkap ada dalam [Sediakan RTK dengan pengagih NTRIP](https://docs.uavmatrix.com/ms/guides/rtk-ntrip-caster/).

Berkaitan: [Tetapan NTRIP / RTK](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/
