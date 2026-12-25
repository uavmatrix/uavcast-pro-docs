# Pasangkan semula, buang atau pindahkan dron

> Pasangkan semula dron apabila Fleet Manager memintanya, buangkannya daripada organisasi anda, pindahkannya ke organisasi lain atau gantikan komputer pendampingnya.

Dron hanya tergolong dalam satu organisasi pada satu masa. Halaman ini merangkumi tiga perkara yang anda lakukan terhadap dron sedia ada: memasangkannya semula, membuangnya dan memindahkannya ke tempat lain.

## Pasangkan semula dron

Memasangkan semula memperbaharui sijil sambungan dron. Dron mengekalkan rekodnya dalam Fleet Manager: nama, sejarah telemetri, penerbangan yang disimpan dan pengikatan strim kekal seperti sedia ada.

Anda perlu melakukannya apabila:

- Fleet Manager memaparkan **Perlu dipasangkan semula** pada dron, atau banner **UAV ini mesti dipasangkan semula** pada halamannya. Fleet Manager telah beralih kepada sijil yang lebih baharu dan lebih ketat, dan dron ini masih menggunakan sijil lama.
- Seseorang memilih **Putuskan dari Fleet** dalam UAVcast-Pro.

![Halaman UAV dengan banner UAV ini mesti dipasangkan semula](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Halaman UAV dengan banner UAV ini mesti dipasangkan semula yang menerangkan langkah Putuskan dari Fleet dan Sambung ke Fleet Manager.*

1. Dalam antara muka UAVcast-Pro dron, buka **Fleet Management** dan pilih **Putuskan dari Fleet**. Sahkan **Putuskan dari Fleet?** Jika halaman sudah memaparkan **Sambung ke Fleet Manager**, langkau langkah ini.
2. Pilih **Sambung ke Fleet Manager** untuk mendapatkan kod 8 digit yang baharu.
3. Dalam Fleet Manager, pergi ke **Armada → Pasangkan peranti**, pilih **organisasi yang sama** dan masukkan kod. Ikut wizard seperti dalam [Tambah dron pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).

Jangan buang dron di Fleet Manager dahulu. Membuangnya memadam sejarahnya; memasangkan semula mengekalkannya.

## Buang dron

Gunakan ini apabila dron tidak digunakan lagi, dijual atau berpindah ke organisasi lain. Pemilik dan Admin sahaja.

1. Buka [halaman UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/) dron dan pilih **Buang**.
2. Sahkan **Padam UAV**.

Jika dron dalam talian, Fleet Manager mula-mula memberitahu UAVcast-Pro untuk menyahpasang dan menunggu sehingga 5 saat untuk jawapan. UAVcast-Pro kemudian memaparkan **Sambung ke Fleet Manager** semula dan keluar daripada VPN organisasi.

Jika dron luar talian atau tidak menjawab, **UAVcast tidak bertindak balas** bertanya sama ada mahu teruskan. **Tetap padam** hanya membuangnya daripada Fleet Manager. Kemudian, apabila anda dapat menghubungi dron itu kali seterusnya, pilih sendiri **Putuskan dari Fleet** dalam UAVcast-Pro. Sehingga itu, dron masih menganggap ia dipasangkan.

![Dialog Padam UAV yang memberi amaran bahawa data telemetri dan sejarah arahan akan dibuang](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialog Padam UAV untuk rangka pesawat yang tidak digunakan lagi, memberi amaran bahawa semua data telemetri dan sejarah arahan akan dibuang secara kekal.*

### Apa yang dipadam semasa membuang

| Dipadam | Dikekalkan |
| --- | --- |
| Rekod dron dan namanya | Entri dalam **Aktiviti terkini** |
| Semua telemetri dan sejarah penerbangan yang disimpan, termasuk penerbangan yang disimpan | Misi yang disimpan (ia milik organisasi) |
| Sejarah arahan dan pengikatan strim | Lesen UAVcast-Pro, yang kekal diaktifkan pada dron |
| Peranti VPN dron |  |

> **Tindakan ini tidak boleh dibatalkan**
>
> Tiada eksport sejarah penerbangan sebelum anda membuang dron. Jika anda memerlukan data itu, main semula atau rakam apa yang anda perlukan daripada [Sejarah penerbangan](https://docs.uavmatrix.com/ms/fleet-manager/map/flight-history/) terlebih dahulu.

## Pindahkan dron ke organisasi lain

Fleet Manager tidak mempunyai butang "pindah" untuk satu dron, kerana sejarah kekal dengan organisasi yang merekodnya. Untuk memindahkan dron:

1. Dalam organisasi semasa, [buang dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Sejarahnya di situ akan dipadam.
2. Pastikan lesen UAVcast-Pro dron dimiliki oleh ahli organisasi baharu. Lihat [Lesen](https://docs.uavmatrix.com/ms/fleet-manager/licenses/).
3. Dalam organisasi baharu, [pasangkan dron](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).

Jika anda cuba memasangkan dron yang masih tergolong dalam organisasi lain, Fleet Manager berhenti dengan mesej **UAV ini sudah dipasangkan ke sebuah organisasi**. Hanya Pemilik atau Admin organisasi itu boleh melepaskannya.

Untuk menyerahkan **seluruh armada** beserta sejarahnya (contohnya apabila syarikat dijual), kekalkan organisasi dan [pindahkan pemilikan](https://docs.uavmatrix.com/ms/fleet-manager/team/#transfer-ownership) kepada pemilik baharu.

## Gantikan komputer pendamping

Fleet Manager mengenal pasti dron melalui ID peranti yang dikira oleh UAVcast-Pro daripada nombor siri CPU komputer pendamping dan cakera but (kad SD atau SSD). Komputer pendamping baharu, atau kad SD atau SSD baharu pada komputer yang sama, muncul sebagai dron **baharu**. Memasang semula UAVcast-Pro pada papan dan cakera yang sama mengekalkan ID peranti yang sama.

1. Buang dron lama dalam Fleet Manager (atau simpannya sehingga anda tidak lagi memerlukan sejarahnya).
2. Pasang UAVcast-Pro pada komputer baharu dan aktifkan lesen. Lihat [Aktifkan lesen anda](https://docs.uavmatrix.com/ms/get-started/license-activation/).
3. Pasangkannya sebagai dron baharu dan cipta semula pengikatan strimnya.

Source: https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/
