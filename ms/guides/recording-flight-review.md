# Rakam dan semak penerbangan

> Rakam video kamera dan telemetri pada dron secara automatik apabila diarmkan, simpan pada USB atau SSD, dan mainkan semula video, peta dan data penerbangan pada satu garis masa.

Sejak v6.5.1, UAVcast-Pro merakam pada dron itu sendiri: video kamera serta log telemetri, dengan satu klik pada peta penerbangan atau secara automatik setiap kali anda ARM. Rakaman menggunakan semula strim yang sudah dikodkan, jadi ia tidak menambah CPU dan tidak sekali-kali mengganggu video langsung ke stesen darat. Selepas itu, pemain semakan penerbangan memaparkan video, trek peta, pandangan kokpit dan data penerbangan pada satu garis masa.

## 1. Pilih tempat rakaman disimpan

1. Pasang pemacu USB atau SSD jika anda mahu merakam padanya. Rakaman cepat memenuhi storan, dan SSD USB lebih teguh daripada kad SD.
2. Buka **Kamera → Rakaman** dan tab **Tetapan**.
3. Di bawah **Lokasi storan**, pilih cakera, atau **Storan dalaman**. Tekan **Cari cakera semula** jika pemacu dipasang selepas halaman dibuka. **Atau folder lain** membolehkan anda memasukkan laluan dan sahkan dengan **Guna folder ini**.
4. Tetapkan **Kekalkan ruang kosong** (lalai 2 GB). Rakaman tidak sekali-kali memenuhi cakera melebihi had ini.

![Tab Tetapan Rakaman dengan lokasi storan, kekalkan ruang kosong, padam rakaman tertua, padam rakaman yang lebih lama daripada dan rakam secara automatik apabila diarmkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Rakaman → Tetapan dengan Storan dalaman dipilih dan Rakam secara automatik apabila diarmkan dihidupkan.*

## 2. Tentukan bila hendak merakam

| Tetapan | Lalai | Fungsinya |
| --- | --- | --- |
| **Rakam secara automatik apabila diarmkan** | Hidup | Bermula apabila motor diarmkan dan berhenti apabila dinyahdiarmkan. Jika pautan terputus semasa penerbangan, rakaman diteruskan. |
| **Rakam kamera 1** / **Rakam kamera 2** | Hidup | Kamera 2 hanya merakam apabila strim dua dihidupkan. |
| **Padam rakaman tertua apabila ruang semakin berkurang** | Hidup | Berfungsi seperti kamera pemandu (dashcam): rakaman tidak sekali-kali berhenti kerana kekurangan ruang. Apabila dimatikan, rakaman berhenti sebaliknya. |
| **Padam rakaman yang lebih lama daripada** | 0 hari | 0 menyimpan rakaman sehingga ruang diperlukan. |
| **Panjang fail** | 1 min | Rakaman disimpan dalam kepingan 1–30 minit. Kepingan yang lebih pendek kehilangan kurang selepas bekalan kuasa terputus. |
| **Rakam telemetri** | **Semasa diarmkan** | **Sentiasa semasa bersambung** juga mencatat di darat, dengan memulakan fail baharu setiap kali ARM, nyahdiarmkan dan setiap jam. **Mati** hanya merakam video. |

## 3. Rakam secara manual

Pada **Peta Penerbangan**, butang **Rakaman** memulakan dan menghentikan setiap kamera (**Rakam kamera 1**, **Henti rakaman kamera 1**) dan log telemetri. Pengguna baca sahaja boleh menonton tetapi tidak boleh memulakan rakaman.

## 4. Cari penerbangan

Buka **Kamera → Rakaman → Pustaka**. Setiap penerbangan disenaraikan dengan videonya, imej kecil dan telemetrinya. Rakaman yang sedang berjalan memaparkan lencana **REC**.

![Pustaka rakaman dengan bar storan dan dua penerbangan yang dirakam, setiap satu dengan lencana KAM 1 dan Telemetri serta butang Main](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Rakaman → Pustaka dengan dua penerbangan yang dirakam, setiap satu dengan video kamera dan telemetri.*

Dari pustaka anda boleh:

- **Main** penerbangan dalam pemain semakan penerbangan,
- **Muat turun** klip video sebagai MP4,
- **Padam** rakaman: **Padam video sahaja**, atau **Padam video dan telemetri**.

## 5. Semak penerbangan

Pemain semakan penerbangan memainkan video di sebelah trek peta, pandangan kokpit dan data penerbangan (**Ketinggian**, **Kelajuan**, **Bateri**, **Satelit**, **Mod**) pada satu garis masa.

![Pemain semakan penerbangan dengan kawasan video, peta, pandangan kokpit dan garis masa dengan kawalan main balik](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Pemain semakan penerbangan: video, peta dan pandangan kokpit di atas satu garis masa.*

- Garis masa menandakan perubahan ARM, nyahdiarmkan dan mod penerbangan, supaya anda boleh melompat ke saat yang penting.
- Gunakan **Undur 10 saat** dan **Maju 10 saat**, serta **Kelajuan main balik** dari 0.5× hingga 4×.
- Dengan dua kamera, **Tukar susun atur video** bertukar antara **Gambar dalam gambar** dan **Sebelah-menyebelah**; **Papar kamera ini besar** menukarkannya.
- Jika rakaman tiada telemetri, pemain memaparkan *Tiada log telemetri untuk rakaman ini. Telemetri dilog semasa dron diarmkan.*

## Perkara yang perlu diketahui

- Rakaman disimpan pada dron. Muat turun apa yang anda mahu simpan sebelum **Padam rakaman tertua apabila ruang semakin berkurang** memadamnya.
- Kad **Storan** pada papan pemuka dan ringkasan **Storan rakaman** memaparkan ruang kosong.
- Rakaman diteruskan walaupun **Dayakan Pratonton Langsung?** dimatikan.
- Jika perkhidmatan rakaman berhenti bertindak balas, halaman memaparkan *Perkhidmatan rakaman tidak bertindak balas.* Mulakan semula perkhidmatan kamera dari **Kamera → Tetapan Kamera** dan [kumpulkan log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) jika ia berlaku lagi.

Source: https://docs.uavmatrix.com/ms/guides/recording-flight-review/
