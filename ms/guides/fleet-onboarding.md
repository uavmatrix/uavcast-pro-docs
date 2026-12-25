# Sediakan armada dron dengan Fleet Manager

> Rancang lesen, kemudian namakan, pasangkan dan sambungkan 20+ dron UAVcast-Pro ke UAVmatrix Fleet Manager, dengan peranan pasukan, VPN organisasi dan pengikatan strim.

Panduan ini menunjukkan cara membawa armada, katakan 20 dron, masuk ke [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/) sekali gus: lesen, penamaan, pemasangan, VPN organisasi, dan penyambungan stesen darat kepada dron. Ia mengandaikan setiap dron sudah menjalankan UAVcast-Pro dengan pengawal penerbangannya bersambung dan akses internet.

## 1. Rancang lesen

Dua peraturan menentukan sama ada dron boleh dipasangkan:

- **Setiap dron memerlukan lesen UAVcast-Pro yang aktif** pada peranti. Satu lesen boleh meliputi beberapa dron: kiraan **Peranti Dibenarkan** ialah bilangan slot. Untuk 20 dron, anda memerlukan 20 slot sebanyak keseluruhan, merentasi satu atau lebih lesen.
- **Lesen mesti dimiliki oleh ahli organisasi** yang anda pasangkan. Fleet Manager memadankan alamat e-mel akaun kedai yang membeli lesen dengan alamat e-mel ahli. Jika pembelian dibuat di bawah akaun lain, jemput akaun itu ke organisasi, atau minta sokongan menambah e-mel pembelian pada pengguna anda.

Semak perkara ini sebelum hari pemasangan: dron yang lesennya dimiliki oleh orang luar akan ditolak dengan **Lesen tidak dimiliki oleh mana-mana ahli organisasi ini**.

## 2. Sediakan organisasi dan pasukan

1. Log masuk ke [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) dengan akaun uavmatrix.com anda dan cipta organisasi. Lihat [Sediakan organisasi](https://docs.uavmatrix.com/ms/fleet-manager/set-up-organization/).
2. Di bawah **Pasukan**, jemput ahli pasukan anda. Pemilik dan Admin boleh memasangkan, mengawal dan mengeluarkan dron; Pemerhati hanya boleh menonton. Lihat [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/).
3. Bahagikan kerja pemasangan antara dua atau tiga Admin jika anda mempunyai banyak dron. Setiap pengguna boleh melengkapkan 5 pemasangan seminit; had ini menghalang tekaan berulang, dan turut melambatkan seorang yang memasangkan 20 dron berturut-turut.

## 3. Namakan setiap dron sebelum pemasangan

Nama dron dalam UAVcast-Pro menjadi namanya dalam Fleet Manager. Bersetuju tentang corak, contohnya `SURVEY-01` … `SURVEY-20`, dan labelkan badan dron mengikut corak itu.

Pada setiap dron, buka UAVcast-Pro → **Pengurusan Fleet** dan isi **Nama Peranti**. Tanpa nama, dron muncul dengan nama hosnya. Anda boleh menamakannya semula dalam Fleet Manager kemudian.

## 4. Pasangkan setiap dron

Ulang untuk setiap dron. Dengan dua tetingkap pelayar bersebelahan (UAVcast-Pro dron dan Fleet Manager), setiap satu mengambil masa kira-kira seminit.

1. Dalam UAVcast-Pro, buka **Pengurusan Fleet** dan tekan **Sambung ke Fleet Manager**. **Kod Pemasangan** 8 digit akan muncul. Ia tamat tempoh selepas 5 minit.
2. Dalam Fleet Manager, pergi ke **Armada → Pasangkan peranti**.
3. Pilih **Pilih organisasi**, kemudian **Masukkan kod pemasangan**.
4. **Sahkan peranti**: semak nama, nama hos, seni bina dan versi UAVcast, supaya anda memasangkan dron yang anda fikirkan.
5. **Sambungan VPN**: tandakan **Dayakan VPN untuk UAV ini** jika stesen darat patut mencapai dron melalui VPN organisasi. Jika dron sudah menggunakan Tailscale, **Gantikan VPN sedia ada dengan rangkaian Fleet Manager** memindahkannya ke rangkaian organisasi.
6. **Selesaikan pemasangan**. Dalam UAVcast-Pro, **Sambungan Fleet** bertukar kepada **Bersambung**.

![Wizard pemasangan Fleet Manager pada langkah Sahkan peranti yang memaparkan nama UAV, nama hos, seni bina dan versi UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Armada → Pasangkan peranti, langkah Sahkan peranti.*

Ralat dan maksudnya: [Kod pemasangan tidak sah atau tamat tempoh](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/). Wizard penuh diterangkan dalam [Pasangkan UAV pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).

## 5. Semak armada

Buka **Armada**. Setiap dron sepatutnya disenaraikan sebagai dalam talian. Pada **Peta armada**, setiap dron muncul pada kedudukan GPSnya sebaik sahaja pengawal penerbangannya mendapat kedudukan GPS. Dron yang memaparkan **Luar talian** belum melaporkan selama 20 saat: lihat [Dron luar talian dalam Fleet Manager](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/).

## 6. Sambungkan stesen darat

1. Pergi ke **Rangkaian** dan tekan **Dayakan rangkaian VPN** jika VPN organisasi belum dihidupkan.
2. Tekan **Sambungkan peranti**, pilih **Stesen kawalan darat (GCS)** dan salin **Arahan sambungan GCS**. Jalankannya dalam terminal **pada komputer riba stesen darat**, dengan Tailscale dipasang. Jangan tampalkannya ke dalam UAVcast-Pro.
3. Komputer riba muncul di bawah **Stesen Darat** sebaik sahaja ia bersambung.
4. Di bawah **Pengikatan strim**, tekan **Tambah pengikatan strim** dan pautkan setiap dron kepada stesen darat yang patut menerimanya. Dron mesti dalam talian, kerana Fleet Manager menolak destinasi kepadanya.
5. Setiap pengikatan mendapat blok port sendiri pada stesen darat itu: dron pertama menggunakan nilai lalai, 5600 (video) dan 14550 (telemetri), dan setiap dron tambahan mendapat blok kosong seterusnya. Sediakan perisian stesen darat dengan port yang dipaparkan pada setiap pengikatan.

![Halaman Rangkaian Fleet Manager dengan pengikatan strim yang menghubungkan beberapa dron kepada satu stesen darat dengan port yang ditetapkan secara automatik](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Rangkaian → Pengikatan strim: setiap pengikatan memaparkan stesen darat dan port video serta telemetrinya.*

Butiran: [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/) dan [Pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/).

> **Strim dua dan audio**
>
> Setiap pengikatan mendapat blok port sendiri pada stesen darat, dengan ruang untuk kamera kedua dron dan audio selepas port videonya, jadi beberapa dron boleh berkongsi satu stesen darat.

## 7. Penggunaan harian

- **Perlu dipasangkan semula**: apabila Fleet Manager memaparkan lencana ini, pasangkan semula dron sekali dari UAVcast-Pro. Ia mengekalkan namanya dan sejarahnya. Lihat [Buang atau pindahkan UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/).
- **Menggantikan kad SD atau papan dron** tidak membebaskan apa-apa dengan sendirinya: nyahdaftar peranti lama di bawah **Aplikasi → Pengurus Lesen → Peranti Diaktifkan** pada mana-mana dron yang menggunakan lesen yang sama, kemudian pasangkan yang baharu.
- **Kerja jauh pada dron**: halaman butiran UAV dalam Fleet Manager mempunyai terminal, log dan tindakan seperti but semula. Lihat [Butiran UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/ms/guides/fleet-onboarding/
