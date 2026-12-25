# Tambah dron pertama anda

> Pasangkan dron UAVcast-Pro dengan organisasi Fleet Manager menggunakan kod pemasangan 8 digit, pilih akses VPN dan lihat dron secara langsung pada peta armada.

Pemasangan memautkan satu dron yang menjalankan UAVcast-Pro kepada organisasi anda. Selepas dipasangkan, dron mengekalkan sambungan yang disahkan dengan sijil ke Fleet Manager dan menyambung semula sendiri selepas but semula atau perubahan rangkaian. Anda hanya memasangkan setiap dron sekali, dan ia mengambil masa kira-kira dua minit.

Anda bekerja dalam dua tab pelayar: antara muka web UAVcast-Pro pada dron, dan Fleet Manager. Biarkan kedua-duanya dibuka.

## Sebelum anda mula

- **UAVcast-Pro dipasang dengan lesen yang diaktifkan.** UAVcast-Pro enggan memulakan pemasangan tanpa lesen dan memaparkan **Tiada lesen yang sah ditemui. Sila aktifkan lesen anda dahulu.** Lihat [Aktifkan lesen anda](https://docs.uavmatrix.com/ms/get-started/license-activation/).
- **Lesen dimiliki oleh ahli organisasi anda.** Fleet Manager membandingkan e-mel pemilik lesen dalam kedai UAVmatrix dengan e-mel ahli anda. Lihat [Lesen](https://docs.uavmatrix.com/ms/fleet-manager/licenses/).
- **Peranan Pemilik atau Admin** dalam organisasi. Pemerhati tidak nampak **Pasangkan peranti**. Lihat [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/).
- **Internet pada dron** melalui Ethernet, Wi-Fi atau modem selular, dengan HTTPS keluar (TCP 443) dan TCP **8883** dibuka. Port 8883 membawa sambungan MQTT yang disulitkan ke Fleet Manager.
- **Keluaran UAVcast-Pro 6 yang terkini.** Pemasangan bermula dari **Pengurusan → Pengurusan armada** dalam UAVcast-Pro. ARM, nyahdiarmkan dan penentukuran pra-penerbangan dari Fleet Manager memerlukan UAVcast-Pro 6.3.0_rc13 atau lebih baharu; Fleet Manager menanda dron yang lebih lama dengan lencana versi.

## Pasangkan dron

1. **Dapatkan kod pemasangan dalam UAVcast-Pro.** Buka antara muka web dron. Dalam bar sisi di bawah **Pengurusan**, pilih **Pengurusan armada**, kemudian **Sambung ke Fleet Manager**. UAVcast-Pro memaparkan **Kod pemasangan** 8 digit, kiraan **Tamat dalam** dan **Menunggu Manager mengesahkan pemasangan...**

   ![Kad Sambung ke Fleet Manager dalam UAVcast-Pro dengan butang Sambung ke Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Pengurusan armada sebelum pemasangan. Apabila anda pilih Sambung ke Fleet Manager, kod 8 digit, kiraan Tamat dalam dan Menunggu Manager mengesahkan pemasangan... dipaparkan.*

   > **Kod sah selama 5 minit**
   >
   > Jika kiraan habis sebelum anda memasukkannya, pilih **Sambung ke Fleet Manager** sekali lagi. Sentiasa taip kod yang ada pada skrin sekarang: UAVcast-Pro hanya menunggu kod terbarunya.

2. **Buka Pasangkan peranti dalam Fleet Manager.** Pergi ke **Armada** dan pilih **Pasangkan peranti**. Wizard **Pasangkan UAV** dibuka.

3. **Pilih organisasi.** Pada langkah **Organisasi**, pilih organisasi yang dron ini patut tergolong dan pilih **Teruskan**. Senarai hanya menunjukkan organisasi yang anda Pemilik atau Admin. Jika anda hanya ada satu, Fleet Manager memilihnya dan melangkau langkah ini.

4. **Masukkan kod.** Pada langkah **Kod pemasangan**, taip 8 digit dan pilih **Teruskan**. Fleet Manager mencari kod itu dan beralih ke **Sahkan peranti**.

   ![Wizard Pasangkan UAV pada langkah Kod pemasangan dengan kod 8 digit dimasukkan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Armada → Pasangkan peranti, langkah Kod pemasangan, dengan bar kemajuan menunjukkan Organisasi selesai.*

5. **Sahkan peranti.** Semak butiran yang UAVcast-Pro hantar: **Nama**, **Nama hos**, **OS**, **Seni bina** dan **Versi UAVcast**. Pastikan ia sepadan dengan dron di depan anda, kemudian pilih **Selesaikan pemasangan**. Jika organisasi anda mendayakan VPN, butang itu berbunyi **Teruskan** dan langkah seterusnya ialah VPN.

   ![Langkah Sahkan peranti menyenaraikan nama, nama hos, OS, seni bina dan versi UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Langkah Sahkan peranti: semak bahawa nama, nama hos, OS, seni bina dan Versi UAVcast sepadan dengan dron di depan anda.*

6. **Pilih akses VPN (hanya jika VPN didayakan).** Langkah **Sambungan VPN** muncul apabila organisasi mendayakan [VPN](https://docs.uavmatrix.com/ms/fleet-manager/network/). Dengan VPN dihidupkan, stesen darat dalam rangkaian organisasi anda menerima video dan telemetri dron ini secara terus, melalui 4G, Wi-Fi atau satelit, tanpa port forwarding.

   - **Dayakan VPN untuk UAV ini** ditandakan secara lalai. UAVcast-Pro menyertai VPN organisasi anda sejurus selepas pemasangan.
   - Jika dron sudah berada dalam rangkaian Tailscale, Fleet Manager memaparkan **Sambungan VPN sedia ada dikesan** dengan pelayan dan IP rangkaian itu. Kotak itu bertukar kepada **Gantikan VPN sedia ada dengan rangkaian Fleet Manager** dan tidak ditandakan. Tandakannya hanya jika anda mahu dron keluar daripada rangkaian semasanya.

   Pilih **Selesaikan pemasangan**.

   ![Langkah Sambungan VPN dengan kotak Dayakan VPN untuk UAV ini ditandakan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--vpn.webp)

   *Langkah Sambungan VPN, dengan tiga faedah disenaraikan dan Dayakan VPN untuk UAV ini ditandakan.*

   > **Menggantikan VPN boleh memutuskan sesi SSH anda**
   >
   > Jika anda menggantikan sambungan Tailscale sedia ada dan sesi SSH atau pelayar semasa anda ke dron berjalan melalui sambungan itu, sesi tersebut akan terputus. Sambung ke dron melalui rangkaian tempatan sebelum anda meneruskan, atau gunakan alamat VPN barunya selepas itu.

7. **Namakan dron.** **Pemasangan selesai!** muncul dengan medan **Nama UAV**. Taip nama yang pasukan anda kenali pada peta, seperti nombor ekor pesawat atau "Tinjauan-14", dan pilih **Simpan**. Nama itu disegerakkan ke UAVcast-Pro apabila dron dalam talian. Pilih **Lihat UAV** untuk membuka halamannya.

   ![Skrin Pemasangan selesai dengan medan Nama UAV dan butang Lihat UAV](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Pemasangan selesai! dengan medan Nama UAV diedit kepada nombor ekor.*

Sementara itu, UAVcast-Pro, yang menyemak semula setiap 5 saat, menerima sijil dron dan tetapan sambungannya (dan kunci VPN, jika anda memilih VPN). Halaman Pengurusan armada beralih kepada **Bersambung**.

## Semak sambungan

Dron muncul pada **Armada** dan **Peta armada** dalam beberapa saat. Lencananya memaparkan:

| Lencana | Maksudnya |
| --- | --- |
| **PEMASANGAN** | Fleet Manager telah mengeluarkan sijil dan sedang menunggu heartbeat pertama daripada dron. |
| **DALAM TALIAN** | Dron bersambung. UAVcast-Pro menghantar heartbeat setiap 5 saat. |
| **LUAR TALIAN** | Tiada apa-apa diterima selama 20 saat. Kad memaparkan bila kali terakhir dron dilihat. |

Jika lencana kekal pada **PEMASANGAN** atau bertukar kepada **LUAR TALIAN**, semak daripada dron bahawa ia boleh mencapai Fleet Manager pada port 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

Baris yang berakhir dengan `succeeded!` bermakna port itu terbuka. Apa-apa keputusan lain menunjukkan tembok api atau pengendali mudah alih yang menyekat port itu. Lihat [Dron luar talian dalam Fleet Manager](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/).

## Hantar video dan telemetri ke stesen darat

Pemasangan tidak memulakan sebarang strim. Untuk menerbangkan dari QGroundControl atau Mission Planner, [sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/) ke VPN dan tambah [pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/). Fleet Manager memberi setiap pengikatan blok port sendiri (video, ruang untuk kamera 2 dan audio, serta telemetri), jadi beberapa dron boleh strim ke satu stesen darat serentak. Dron pertama menggunakan lalai, iaitu 5600 dan 14550; baca port bagi dron lain daripada lajur **Port** pengikatan.

## Jika pemasangan gagal

| Mesej | Punca dan cara membetulkan |
| --- | --- |
| **Kod pemasangan tidak sah** | Kod itu tidak wujud. Semak digitnya, atau dapatkan kod baharu dalam UAVcast-Pro. |
| **Kod pemasangan ini telah tamat tempoh** | Lebih 5 minit telah berlalu. Pilih **Sambung ke Fleet Manager** sekali lagi dalam UAVcast-Pro. |
| **Kod pemasangan ini sudah digunakan** | Kod itu telah dituntut, sama ada oleh anda atau rakan sekerja. Semak **Armada** untuk dron itu sebelum anda memasangkan semula. |
| **Lesen tidak dimiliki oleh mana-mana ahli organisasi ini** | Lesen pada dron itu tergolong kepada e-mel yang bukan ahli. Jemput orang itu, atau minta sokongan menambah e-mel itu pada akaun anda. Lihat [Lesen](https://docs.uavmatrix.com/ms/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Lesen telah tamat tempoh** / **Bayaran lesen telah dikembalikan** | Lesen pada dron itu tidak lagi aktif. Perbaharui atau aktifkan lesen lain dalam UAVcast-Pro. |
| **UAV ini sudah dipasangkan ke sebuah organisasi** | Dron itu tergolong dalam organisasi lain. Ia mesti dibuang di sana dahulu. Lihat [Buang atau pindahkan dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/). |
| **Terlalu banyak percubaan. Sila tunggu seminit dan cuba lagi.** | Lebih 10 semakan kod atau 5 percubaan pemasangan dalam seminit. Tunggu seminit. |

Punca dan semakan lain: [Kod pemasangan tidak sah atau tamat tempoh](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/).

## Pasangkan semula dron yang sama

Memasangkan semula dron ke organisasi yang **sama** mengekalkan namanya, sejarah telemetrinya dan pengikatan strimnya, dan hanya memperbaharui sijilnya. Anda perlu ini selepas memilih **Putuskan dari Fleet** dalam UAVcast-Pro, atau apabila Fleet Manager memaparkan **Perlu dipasangkan semula**. Lihat [Pasangkan semula dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/
