# Papan pemuka

> Baca papan pemuka UAVcast-Pro untuk memeriksa pengawal penerbangan, GPS, bateri, pautan stesen darat, selular, VPN, RTK, video dan kuasa Raspberry Pi, suhu serta throttling.

Papan pemuka ialah senarai semak pra-penerbangan bagi komputer pendamping. Satu kad status memberitahu anda sama ada pengawal penerbangan, GPS, bateri, pautan stesen darat, modem, VPN, RTK, video dan bekalan kuasa berada dalam keadaan baik, dengan ringkasan seperti *Semua sistem normal* atau *2 masalah*. Di bawahnya, anda akan dapati maklumat sistem, trafik rangkaian, memori dan storan. Buka **Papan pemuka** pada bar sisi.

![Papan pemuka UAVcast-Pro dengan kad status menunjukkan 2 masalah, maklumat sistem dengan suhu, dan carta trafik rangkaian](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Papan pemuka pada unit di bangku ujian: dua masalah (tiada kunci GPS, VPN tidak bersambung), maklumat sistem dan trafik rangkaian.*

## Kad status

Kad ini mempunyai tiga kumpulan. Setiap baris mempunyai titik berwarna: hijau bermaksud baik, kuning ialah amaran, dan merah ialah masalah.

| Baris | Contoh nilai | Apa yang perlu dilakukan jika tidak hijau |
| --- | --- | --- |
| **Pengawal penerbangan** | *Diarmkan*, *Dinyahdiarmkan*, *Pautan dihentikan*, *Menyambung…* | Lihat [Pengawal penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/). |
| **GPS** | *Kunci 3D · 14 satelit*, *RTK tetap*, *Tiada kunci*, *Tiada GPS* | Tunggu kunci di kawasan terbuka, atau semak pendawaian GPS. |
| **Bateri** | voltan dan peratusan | Cas bateri atau semak persediaan pemantau bateri pengawal penerbangan. |
| **Stesen darat** | *Menghantar ke 2 · 16 paket/s*, *Tidak menghantar*, *1 disediakan · menunggu pengawal penerbangan*, *Tiada disediakan* | Lihat [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/). |
| **Selular** | pengendali dan isyarat, *Tiada modem dikesan* | Lihat [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Bersambung*, *Tidak bersambung*, *Dimatikan* | Lihat [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/). |
| **Pembetulan RTK** | *Menyambung…*, *Ralat - semak tetapan*, *Dimatikan* | Lihat [NTRIP / RTK](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Sedang berjalan*, *Dihentikan*, *Dimatikan* | Lihat [Kamera](https://docs.uavmatrix.com/ms/uavcast-pro/camera/). |
| **DNS Dinamik** | *Sedang berjalan*, *Dimatikan* | Lihat [DNS Dinamik](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/dynamic-dns/). |
| **Bekalan kuasa** | *Stabil*, *Voltan terlalu rendah - gunakan bekalan kuasa yang lebih kuat*, *Diperlahankan (haba atau kuasa)*, *Voltan jatuh sejak permulaan* | Lihat [Kuasa](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/#power-and-temperature). |

*Perkhidmatan gagal - memulakan semula* pada mana-mana baris bermakna perkhidmatan itu terhenti dan sedang dimulakan semula secara automatik. Jika ia terus dipaparkan, muat turun log daripada **Aplikasi → Pengelogan**.

## Kuasa dan suhu

Pada Raspberry Pi, **Maklumat Sistem** memaparkan **Kuasa**, **throttling CPU** dan **Suhu**:

- **Voltan terlalu rendah - gunakan bekalan kuasa yang lebih kuat**: Pi sedang kekurangan voltan sekarang. Ini menyebabkan USB ditetapkan semula, jadi modem atau pengawal penerbangan boleh terputus. Betulkan bekalan kuasa sebelum terbang.
- **Voltan jatuh sejak permulaan**: ia berlaku pada satu ketika sejak but. Selalunya disebabkan oleh puncak penghantaran modem.
- **Diperlahankan (haba atau kuasa)**: CPU dihadkan prestasinya. Pengekodan video terjejas dahulu. Tambah pelelas haba atau aliran udara, atau betulkan bekalan kuasa.

Bar suhu bertukar merah apabila Pi menghampiri takat throttling-nya.

## Kad lain

| Kad | Memaparkan |
| --- | --- |
| **Maklumat Sistem** | **Sistem Pengendalian**, **Perkakasan** (CPU dan teras), **Masa hidup**, kuasa dan **Suhu**. |
| **Trafik rangkaian** | Jumlah dan kadar terima serta hantar bagi setiap antara muka. Pilih **50 terakhir** hingga **1000 terakhir** sampel. Berguna untuk menyemak berapa banyak video yang menggunakan modem. |
| **Penggunaan memori** | **Jumlah**, **Digunakan** dan **Bebas**. Data dikumpul setiap 10 saat. |
| **Storan** | **Jumlah**, **Digunakan** dan **Bebas** bagi setiap partition. |

Carta memerlukan beberapa minit data selepas but sebelum ia memaparkan apa-apa.

## Lawatan berpandu

Kali pertama anda membuka antara muka web, satu lawatan akan menawarkan untuk membimbing anda melalui halaman utama. Pilih **Langkau lawatan** atau **Jangan Tunjuk Lagi** untuk menutupnya. Mulakan semula lawatan daripada **Aplikasi → Tetapan → Ikuti Lawatan**.

Masalah kuasa secara terperinci: [Voltan rendah dan throttling](https://docs.uavmatrix.com/ms/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/
