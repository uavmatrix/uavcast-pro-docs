# Penunjuk status dan pemberitahuan

> Maksud penunjuk luar talian, tiada MAVLink, GPS, failsafe dan bateri Fleet Manager, serta pengumuman sistem, halaman status dan amaran.

Fleet Manager memaparkan masalah di tempat anda sedang melihat: pada peta, pada senarai armada dan pada halaman setiap dron. Halaman ini menyenaraikan setiap penunjuk dan perkara yang perlu dilakukan.

## Penunjuk dron

| Penunjuk | Di mana | Maksud | Perkara pertama untuk disemak |
| --- | --- | --- | --- |
| **LUAR TALIAN**, penanda kelabu dengan lencana jam | Armada, peta, halaman UAV | Tiada apa-apa diterima daripada UAVcast-Pro selama 20 saat | Pautan internet dron dan port 8883. Lihat [Dron luar talian dalam Fleet Manager](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/). |
| **TIADA MAVLINK**, cincin oren dengan **!** | Peta | UAVcast-Pro dalam talian tetapi tiada data pengawal penerbangan selama 10 saat | Kuasa dan kabel pengawal penerbangan. Lihat [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/). |
| Cincin merah putus-putus, **TIADA GPS** | Peta | Tiada satelit atau tiada kedudukan tetap | Pandangan antena ke langit, kabel GPS. |
| Cincin kuning putus-putus, **GPS LEMAH** | Peta | Kurang daripada 6 satelit atau hanya kedudukan 2D | Tunggu sehingga lebih banyak satelit sebelum terbang. |
| Bateri kuning / merah | Kad armada | Di bawah 50 % / di bawah 20 % | Rancang pendaratan. |
| **DIARMKAN** | Halaman UAV, panel kawalan, tingkap timbul peta | Motor diarmkan | Anggap kenderaan ini sedang hidup. |
| **FAILSAFE** | Halaman UAV, panel kawalan | Pengawal penerbangan berada dalam failsafe | Mesej pengawal penerbangan, dipaparkan dalam tingkap timbul peta dan **Log**. |
| **Failsafe GCS** / **Failsafe GCS tidak didayakan** | Halaman UAV, panel kawalan | Failsafe stesen kawalan darat dicetuskan, atau tidak disediakan | Tetapkan `FS_GCS_ENABLE` sebelum penerbangan BVLOS. |
| **Perlu dipasangkan semula** | Armada, halaman UAV | Dron menggunakan sijil sambungan yang lama | [Pasangkan semula dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Isyarat** lemah | Tingkap timbul peta | Masa pergi dan balik ke dron melebihi 600 ms, atau tiga ping terlepas | Liputan selular, atau pautan yang sesak. |

Penunjuk dikemas kini secara langsung semasa halaman dibuka. Fleet Manager menyemak dron luar talian setiap 5 saat.

![Pandangan dekat peta dengan penanda luar talian, tiada MAVLink dan cincin GPS lemah](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Pandangan dekat empat penanda: satu dron yang sihat, satu LUAR TALIAN dengan lencana jam, satu TIADA MAVLINK dengan cincin oren, dan satu GPS LEMAH dengan cincin kuning putus-putus.*

## Log aktiviti

Perubahan yang dibuat oleh pasukan anda (pemasangan, pembuangan dron, pengikatan strim, jemputan, perubahan peranan, VPN) direkodkan di bawah **Aktiviti terkini** pada [Papan pemuka](https://docs.uavmatrix.com/ms/fleet-manager/dashboard/), bersama nama orang yang membuatnya.

## Pengumuman sistem

Apabila UAVmatrix mempunyai penyelenggaraan yang dirancang atau insiden, sepanduk muncul di bahagian atas setiap halaman: biru untuk maklumat, kuning untuk amaran, merah untuk kritikal. Jika ditutup, sepanduk itu disembunyikan sehingga anda membuka Fleet Manager dalam sesi pelayar yang baharu.

## Halaman status

**Sistem → Status** (halaman **Status sistem**) menunjukkan sama ada Fleet Manager berfungsi seperti biasa: **Semua sistem beroperasi**, atau **Kami sedang menghadapi beberapa masalah** dengan **Insiden aktif**. **Insiden lalu** menyenaraikan insiden terakhir yang telah diselesaikan beserta **Resolusi**nya. Semak halaman ini dahulu apabila ramai dron luar talian serentak.

![Halaman Status sistem dengan Semua sistem beroperasi dan senarai insiden lalu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Status sistem menunjukkan Semua sistem beroperasi dan dua Insiden lalu bertanda Diselesaikan.*

## E-mel dan amaran webhook

Fleet Manager belum menghantar amaran e-mel, SMS atau webhook untuk peristiwa dron (contohnya bateri rendah atau dron luar talian). Biarkan peta atau senarai armada terbuka di bilik kawalan, dan bergantung pada failsafe pengawal penerbangan untuk bateri dan kehilangan pautan.

Source: https://docs.uavmatrix.com/ms/fleet-manager/alerts-and-status/
