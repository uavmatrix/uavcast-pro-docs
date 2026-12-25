# Strim ke beberapa stesen darat

> Hantar telemetri dan video langsung dari satu dron ke beberapa stesen QGroundControl atau Mission Planner dengan UAVcast-Pro, dengan pemerhati baca sahaja.

Satu dron, beberapa skrin: juruterbang pada Mission Planner, pengendali muatan pada QGroundControl, penyelia memerhati dari pejabat. UAVcast-Pro menghantar telemetri dan video ke setiap destinasi yang anda tambah, setiap satu dengan suisnya sendiri.

## Cara ia berfungsi

Setiap entri di bawah **Stesen Darat** ialah satu destinasi: alamat IPv4 serta port telemetri dan port video. UAVcast-Pro menghantar:

- telemetri MAVLink melalui UDP ke **Port telemetri** (lalai 14550) apabila **Dayakan Telemetri** dihidupkan,
- video H.264 melalui RTP/UDP ke **Port Video** (lalai 5600) apabila **Dayakan Video** dihidupkan,
- tiada apa-apa sama sekali apabila **Dayakan Titik Akhir** dimatikan.

Arahan dari setiap destinasi sampai ke pengawal penerbangan, melainkan destinasi itu ialah **Baca sahaja**.

## 1. Tambah satu destinasi bagi setiap stesen

1. Buka **Stesen Darat** dan tekan **Tambah Destinasi** sekali untuk setiap stesen.
2. Beri setiap satu **Nama** yang mudah anda kenali dalam medan, contohnya *Juruterbang – Mission Planner* dan *Muatan – QGC*.
3. Masukkan alamat IPv4 setiap komputer dalam **IP atau Hos Destinasi**. Melalui 4G, gunakan alamat VPN.
4. Hidupkan **Dayakan Telemetri** dan **Dayakan Video** di mana ia diperlukan. Stesen yang hanya memerlukan telemetri menjimatkan lebar jalur apabila video dimatikan.

![Halaman Stesen kawalan darat dengan dua kad destinasi dan butang Tambah Destinasi](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Stesen kawalan darat dengan dua kad destinasi. Tambah Destinasi menambah satu kad bagi setiap stesen.*

## 2. Jadikan pemerhati sebagai baca sahaja

Untuk sesiapa yang patut memerhati tetapi tidak sekali-kali menerbangkan, hidupkan **Baca sahaja** pada destinasinya. Stesen itu masih menerima telemetri langsung, tetapi ia tidak boleh mengubah apa-apa pada kenderaan: arahan, perubahan mod, ARM, penulisan parameter, penulisan misi dan RC override daripadanya disekat. Ini terpakai dari UAVcast-Pro 6.5.3; pada versi lebih awal, Baca sahaja tidak menyekat penulisan parameter. Perisian stesen darat mungkin memaparkan amaran dalam mod ini, kerana sebahagian permintaannya (seperti memuat turun parameter atau misi) tidak mendapat jawapan.

> **Dua juruterbang, satu dron**
>
> Tanpa Baca sahaja, setiap stesen boleh mengarahkan dron. Bersetuju siapa yang menerbang, dan jadikan setiap stesen lain sebagai baca sahaja.

## 3. Dua stesen pada satu komputer

Dua program pada satu komputer tidak boleh mendengar pada port yang sama. Tambah dua destinasi dengan IP yang sama dan port yang berbeza, contohnya:

| Destinasi | Port telemetri | Port Video |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Kemudian tetapkan program kedua untuk mendengar pada port tersebut (dalam QGroundControl, tambah pautan komunikasi UDP pada 14551 dan tetapkan port UDP video kepada 5603).

Beri jarak **3** antara port video (5600, 5603, 5606 …). Setiap destinasi menggunakan port videonya, ditambah port video + 1 untuk kamera kedua dalam [strim dua](https://docs.uavmatrix.com/ms/guides/dual-camera-rc-switching/) dan port video + 2 untuk [audio](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/). Port yang lebih rapat akan bertembung sebaik sahaja anda menghidupkan strim dua atau audio.

## 4. Ambil kira uplink

Setiap destinasi video ialah salinan strim yang berasingan. Tiga destinasi video pada 1500 kbps memerlukan kira-kira 4.5 Mbit/s uplink dari dron. Melalui 4G, hantar video hanya kepada stesen yang memerlukannya, atau turunkan kadar bit pada **Kamera → Tetapan Kamera**. **Papan pemuka → Trafik rangkaian** menunjukkan apa yang sebenarnya dihantar oleh modem.

## 5. Semak setiap stesen menerima data

Pada **Papan pemuka**, baris **Stesen darat** memaparkan *Menghantar ke n · x paket/s*. **Semakan sambungan** pada **Pengawal penerbangan → Sambungan** menyenaraikan setiap output stesen darat, dan sebarang destinasi yang tertinggal kerana alamatnya tidak sah.

## Dengan Fleet Manager

Dalam Fleet Manager, stesen darat menyertai VPN organisasi dan anda menyambungkannya kepada dron dengan **Pengikatan strim** pada halaman **Rangkaian**. Setiap dron tambahan yang diikat kepada stesen darat yang sama mendapat blok portnya sendiri. Lihat [Pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/
