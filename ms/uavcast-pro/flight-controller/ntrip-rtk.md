# Pembetulan NTRIP / RTK

> Strim pembetulan RTCM3 daripada pelayan NTRIP melalui 4G/LTE ke pengawal penerbangan anda untuk kedudukan RTK Fixed. Tetapan pelayan, titik lekap, VRS dan GGA.

UAVcast-Pro mempunyai klien NTRIP terbina dalam. Ia menyambung kepada pelayan NTRIP v1 atau v2 melalui pautan internet drone, menerima pembetulan RTCM3 dan menghantarnya kepada pengawal penerbangan sebagai MAVLink `GPS_RTCM_DATA`, sama seperti cara "Inject GPS" pada Mission Planner, tetapi terus daripada drone itu sendiri. Stesen darat atau stesen asas di lokasi tidak diperlukan. Buka di bawah **Pengawal penerbangan → NTRIP / RTK**.

## Sebelum bermula

- GPS yang menyokong RTK pada pengawal penerbangan: penerima berbilang frekuensi berasaskan fasa pembawa, seperti u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ atau Septentrio Mosaic. GPS M8/M10 standard mengabaikan pembetulan.
- Akaun dengan pelayan NTRIP: rangkaian CORS kebangsaan, perkhidmatan komersial (Trimble, Hexagon, Topcon dan lain-lain) atau [RTK2go](http://rtk2go.com/). Hos, port dan titik lekap diperlukan, dan biasanya nama pengguna serta kata laluan juga.
- Internet pada drone dan pengawal penerbangan yang bersambung.

## Sediakan klien NTRIP

1. Pergi ke **Pengawal penerbangan → NTRIP / RTK**.
2. Di bawah **Pelayan**, masukkan **Hos pelayan** (contohnya `ntrip.example.com`) dan **Port** (`2101` untuk kebanyakan pelayan).
3. Masukkan **Nama pengguna** dan **Kata laluan** di bawah **Pengesahan**. Pilih **Uji sambungan** untuk menyemaknya: *Pelayan menerima bukti kelayakan.*
4. Pilih **Semak titik lekap**, pilih titik lekap terdekat dalam senarai dan pilih **Pilih**. Atau taip dalam **Titik lekap**.
5. Jika titik lekap itu ialah strim VRS atau "stesen asas terdekat" (lajur **NMEA** menunjukkan **Diperlukan**), kekalkan **Hantar GGA ke hulu** dihidupkan.
6. Hidupkan **Dayakan klien NTRIP**.

Kad **Status** bertukar kepada **Menstrim pembetulan** dan memaparkan **Jumlah diterima**, **Kadar data**, **Bingkai RTCM terakhir** dan **Jenis mesej terkini**. Dengan langit yang cerah, **Kunci RTK** pengawal penerbangan bertukar daripada **Kunci 3D** kepada **RTK float** dan kemudian **RTK tetap**, biasanya dalam masa satu hingga dua minit.

![Tab NTRIP / RTK dengan panel status menunjukkan Dilumpuhkan dan pembilang sifar, serta kad kualiti GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Pengawal penerbangan → NTRIP / RTK sebelum pelayan disediakan: status Dilumpuhkan, pembilang sifar dan tiada kunci GPS.*

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Dayakan klien NTRIP** | Mati | Hidup, mati |  |
| **Hos pelayan** | kosong | nama hos atau IP | Diperlukan. |
| **Port** | `2101` | 1–65535 | Sesetengah pelayan TLS menggunakan 2102 atau 443. |
| **Titik lekap** | kosong | nama titik lekap pelayan | Diperlukan. Gunakan **Semak titik lekap** untuk membaca sourcetable pelayan. |
| **Guna TLS (HTTPS)** | Mati | Hidup, mati | Untuk pelayan yang memerlukan TLS. Kebanyakan pelayan awam menggunakan TCP biasa. |
| **Nama pengguna** / **Kata laluan** | kosong |  | Biarkan kosong untuk pelayan tanpa pengesahan. RTK2go memerlukan alamat e-mel sebenar sebagai nama pengguna dan tiada kata laluan. |
| **Hantar GGA ke hulu** | Hidup | Hidup, mati | Menghantar kedudukan anda sebagai NMEA `$GPGGA` supaya pelayan VRS dan titik lekap terdekat boleh membuat pembetulan untuk lokasi anda. |
| **Selang hantar (saat)** | `10` | saat | Kekerapan GGA dihantar. |
| **Sumber kedudukan** | **Kedudukan langsung daripada pengawal penerbangan** | **Kedudukan langsung daripada pengawal penerbangan**, **Kedudukan manual tetap** |  |
| **Latitud** / **Longitud** / **Ketinggian (m)** | `0` |  | Kedudukan manual. Juga digunakan sebagai sandaran sehingga pengawal penerbangan mempunyai kunci GPS. |

## Baca kad kualiti GPS

**Kualiti GPS** memaparkan kunci langsung daripada pengawal penerbangan serta ukuran yang tidak bergantung pada anggaran penerima sendiri:

- **Jenis Kunci** dan **Satelit**.
- **Ketepatan mendatar** dan **Ketepatan menegak**: anggaran penerima itu sendiri.
- **Kestabilan kedudukan (1σ)**: sejauh mana kedudukan benar-benar bergerak semasa drone berdiri diam, diukur dalam tempoh pendek. Ia memaparkan **Bergerak** semasa terbang.
- **Pembetulan terakhir**: masa sejak bingkai RTCM terakhir dihantar. Jika nilai ini terus bertambah, pembetulan telah berhenti.

Jika anda melihat **Tiada status RTK daripada penerima**, pengawal penerbangan tidak pernah melaporkan status RTK. Biasanya GPS itu tidak menyokong RTK. Pembetulan tetap dihantar.

## Melalui pautan selular

Pembetulan adalah kecil (biasanya 1 hingga 5 kbit/s), jadi ia muat dengan mudah bersama telemetri dan video. Selepas putus internet seketika, klien menyambung semula dalam beberapa saat. Sambungan pelayan yang senyap dikesan dalam masa 15 saat dan dibuka semula.

[Papan pemuka](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/) memaparkan status klien dalam baris **Pembetulan RTK**.

## Penyelesaian masalah

| Gejala | Semak |
| --- | --- |
| Status **Ralat**, **Respons pelayan** memaparkan `401` | Nama pengguna atau kata laluan salah, atau akaun itu tidak dibenarkan pada titik lekap ini. |
| **Bersambung**, tetapi tiada bingkai RTCM | Titik lekap memerlukan GGA. Hidupkan **Hantar GGA ke hulu** dan pastikan pengawal penerbangan mempunyai **Kunci 3D**, atau tetapkan kedudukan manual. |
| RTCM tiba, kunci kekal pada **Kunci 3D** | GPS tidak menyokong RTK, atau sistem GNSS titik lekap tidak sepadan dengan penerima anda. Semak lajur **GNSS** dalam sourcetable. |
| **RTK float**, tidak pernah **tetap** | Stesen asas terlalu jauh (sasarkan di bawah 20 hingga 30 km), pandangan langit yang lemah, atau multipath. Cuba titik lekap yang lebih dekat. |

**Log perkhidmatan NTRIP** di bahagian bawah halaman memaparkan setiap sambungan, sambung semula dan balasan pelayan.

Semakan lanjut: [Pembetulan RTK tidak tiba](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/
