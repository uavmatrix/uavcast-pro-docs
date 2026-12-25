# Pasangkan dengan Fleet Manager

> Sambungkan drone yang menjalankan UAVcast-Pro ke UAVmatrix Fleet Manager: dapatkan kod pemasangan pada drone, masukkannya dalam Fleet Manager, semak sambungan, kemudian namakan semula atau nyahpasangkan.

Pemasangan menyambungkan drone yang menjalankan UAVcast-Pro kepada organisasi anda dalam [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/), papan pemuka awan untuk armada anda. Selepas dipasangkan, drone mengekalkan sambungan yang disulitkan dan disahkan dengan sijil kepada Fleet Manager, dan menyambung semula dengan sendirinya selepas but semula atau perubahan rangkaian. Pemasangan bermula pada drone dan diselesaikan dalam Fleet Manager. Ia mengambil masa kira-kira dua minit.

## Sebelum bermula

- UAVcast-Pro dengan **lesen yang diaktifkan** pada drone. Pemasangan ditolak tanpa lesen (*Tiada lesen sah dijumpai. Sila aktifkan lesen anda dahulu.*).
- Pengguna **pentadbir** dalam UAVcast-Pro. **Pengurusan Fleet** tersembunyi bagi pengguna baca sahaja.
- Akaun Fleet Manager dengan peranan **Pemilik** atau **Admin** dalam organisasi. Lesen drone mesti dimiliki oleh ahli organisasi itu.
- Internet pada drone, dengan TCP **8883** keluar (MQTT melalui TLS) dan HTTPS (443) dibenarkan.

## Pasangkan drone

1. Pada antara muka web drone, pergi ke **Pengurusan → Pengurusan Fleet**.
2. Pilih **Sambung ke Fleet Manager**. Drone meminta kod daripada Fleet Manager dan memaparkan **Kod Pemasangan** dengan kiraan detik **Tamat dalam**, kemudian *Menunggu Manager mengesahkan pemasangan...*.
3. Dalam tab lain, log masuk di [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) dan pergi ke **Armada → Pasangkan peranti**.
4. Masukkan kod daripada drone dan sahkan butiran peranti (nama hos, seni bina, versi UAVcast-Pro) sepadan dengan drone di depan anda.
5. Selesaikan langkah dalam Fleet Manager (pilihan VPN dan nama).
6. Kembali ke drone. Halaman akan bertukar kepada **Sambungan Fleet** dengan status **Bersambung**.

![Kad Sambung ke Fleet Manager dengan butang Sambung ke Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Pengurusan → Pengurusan Fleet pada drone yang belum dipasangkan. Memilih Sambung ke Fleet Manager menggantikan kad ini dengan Kod Pemasangan 8 digit dan kiraan detik Tamat dalam.*

> **Kod sah selama 5 minit**
>
> Jika kod tamat tempoh sebelum anda memasukkannya, pilih **Sambung ke Fleet Manager** sekali lagi untuk mendapatkan kod baharu.

Bahagian Fleet Manager, termasuk organisasi, VPN dan perkara yang perlu dibuat dengan drone selepas ia berada dalam armada, dibincangkan dalam [Tambah drone pertama anda ke Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).

## Selepas pemasangan

Kad **Sambungan Fleet** memaparkan:

| Medan | Maksud |
| --- | --- |
| **Bersambung** / **Terputus** | Sama ada drone sedang berhubung dengan Fleet Manager sekarang. |
| **Nama Peranti** | Nama yang dipaparkan dalam Fleet Manager. Sunting di sini atau dalam Fleet Manager. *Diurus oleh Fleet Manager* bermakna nama itu ditetapkan di sana. |
| **Nama hos**, **ID peranti** | Cara Fleet Manager mengenal pasti drone ini. |
| **URL Manager** | Contoh Fleet Manager tempat drone ini dipasangkan. |
| **Terakhir Bersambung** | Bila kali terakhir drone sampai ke Fleet Manager. |

Fleet Manager menerima daripada drone: telemetri langsung (kedudukan, bateri, GPS, keadaan penerbangan), status sistem UAVcast-Pro, dan kawalan perkhidmatan dari jauh. Destinasi stesen darat yang dicipta oleh Fleet Manager melalui ikatan strim akan muncul pada [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dengan ikon awan.

Untuk menyertakan drone ke VPN organisasi anda kemudian, gunakan tab **Fleet Manager** pada [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/).

## Nyahpasang

1. Pergi ke **Pengurusan → Pengurusan Fleet**.
2. Pilih **Putuskan dari Fleet** dan sahkan.

Ini membuang pemasangan dan sijil drone. Untuk menggunakan drone dalam Fleet Manager semula, pasangkannya semula dengan kod baharu. Buang drone daripada armada anda dalam Fleet Manager juga, supaya ia tidak kekal disenaraikan sebagai luar talian.

## Penyelesaian masalah

| Gejala | Semak |
| --- | --- |
| *Tiada lesen sah dijumpai. Sila aktifkan lesen anda dahulu.* | Aktifkan lesen pada **Aplikasi**. Lihat [Lesen dan pengaktifan](https://docs.uavmatrix.com/ms/get-started/license-activation/). |
| Fleet Manager memberitahu lesen itu tidak dimiliki oleh ahli organisasi | Lesen dibeli dengan e-mel yang bukan ahli. Tambahkan e-mel itu dalam Fleet Manager (lihat [Lesen](https://docs.uavmatrix.com/ms/fleet-manager/licenses/)), atau jemput akaun itu ke organisasi. |
| Kod tamat tempoh | Pilih **Sambung ke Fleet Manager** sekali lagi. |
| Telah dipasangkan, tetapi status kekal **Terputus** | Drone tidak dapat mencapai Fleet Manager pada TCP 8883. Sesetengah rangkaian menyekatnya. Semak sambungan internet dan tembok api drone. |

Bantuan lanjut: [Kod pemasangan tidak sah](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/) dan [Drone luar talian dalam Fleet Manager](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/
