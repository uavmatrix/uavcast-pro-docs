# Rakaman dan semakan penerbangan

> Rakam video kamera dan log telemetri MAVLink pada drone dengan UAVcast-Pro, secara automatik apabila diarmkan, ke kad SD atau SSD USB, dan semak penerbangan dengan video, peta serta data.

UAVcast-Pro merakam setiap penerbangan pada drone itu sendiri: video kamera dan log telemetri MAVLink (`.tlog`). Rakaman menggunakan strim yang sudah dikodkan, jadi ia tidak menambah beban CPU dan tidak sekali-kali mengganggu video langsung ke stesen darat anda. Oleh kerana fail ditulis pada drone, anda mendapat video berkualiti penuh walaupun pautan selular terputus. Rakaman bermula secara automatik apabila anda melakukan ARM, atau secara manual daripada Peta Penerbangan. Memerlukan v6.5.1 atau yang lebih baru.

Buka **Kamera → Rakaman**. Ia mempunyai dua tab: **Pustaka** dan **Tetapan**.

![Pustaka rakaman dengan bar storan dan dua penerbangan yang dirakam beserta tempoh, lencana CAM 1 dan Telemetri](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Rakaman → Pustaka dengan dua penerbangan yang dirakam.*

## Rakam secara automatik apabila diarmkan

Ciri ini dihidupkan secara lalai. Rakaman bermula apabila motor diarmkan dan berhenti apabila dinyahdiarmkan. Jika pautan terputus semasa terbang, rakaman diteruskan.

Sebelum anda bergantung padanya:

- Semak ruang kosong dalam **Storan rakaman** pada Peta Penerbangan atau dalam **Tetapan**.
- Rakaman tidak memerlukan **Dayakan Pratonton Langsung?**. Dengan rakaman dihidupkan, kamera menyimpan salinan strim dalam pelayan media terbina dalam walaupun pratonton dimatikan.

## Rakam secara manual

Bar atas Peta Penerbangan mempunyai kumpulan **Rakaman**: **CAM 1** (dan **CAM 2** dengan strim dua) untuk memulakan dan menghentikan video, dan **Telemetri** untuk memulakan dan menghentikan log telemetri. Titik merah menunjukkan apa yang sedang dirakam. Pengguna baca sahaja tidak boleh memulakan rakaman.

## Tetapan storan

Buka **Kamera → Rakaman → Tetapan**.

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Lokasi storan** | **Storan dalaman** | Storan dalaman, pemacu USB atau SSD yang dikesan, **Atau folder lain** | Pasang cakera dan pilih **Cari cakera semula** untuk melihatnya. Storan dalaman ialah `/opt/uavcast-pro/recordings/video`. |
| **Kekalkan ruang kosong** | `2` GB | 0.5–1000 GB | Rakaman tidak sekali-kali memenuhi cakera melebihi had ini. Sistem juga memerlukan ruang. |
| **Padam rakaman tertua apabila ruang semakin berkurang** | Hidup | Hidup, mati | Seperti kamera pemandu: rakaman tidak sekali-kali berhenti kerana kekurangan ruang. Jika mati, rakaman akan berhenti sebaliknya. |
| **Padam rakaman yang lebih lama daripada** | `0` hari | 0–3650 hari | `0` menyimpan rakaman sehingga ruang diperlukan. |
| **Rakam secara automatik apabila diarmkan** | Hidup | Hidup, mati |  |
| **Rakam kamera 1** | Hidup | Hidup, mati | Terpakai untuk rakaman automatik. |
| **Rakam kamera 2** | Hidup | Hidup, mati | Hanya apabila strim dua dihidupkan. |
| **Panjang fail** | `1` min | 1–30 min | Video disimpan dalam kepingan sepanjang ini. Kepingan yang lebih pendek kehilangan kurang data selepas bekalan kuasa terputus. |
| **Rakam telemetri** | **Semasa diarmkan** | **Semasa diarmkan**, **Sentiasa semasa bersambung**, **Mati** | `.tlog` yang dipaparkan di sebelah video. **Sentiasa** juga merakam log semasa di darat dan memulakan fail baharu setiap kali diarmkan, dinyahdiarmkan dan setiap jam. |

![Tetapan rakaman dengan Storan dalaman dipilih, 2 GB kekalkan ruang kosong, padam rakaman tertua dihidupkan dan rakam automatik apabila diarmkan dihidupkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Storan dalaman dipilih, dengan rakaman automatik apabila diarmkan.*

> **Rakam ke SSD USB**
>
> SSD USB 3 lebih pantas dan jauh lebih tahan lama daripada kad microSD untuk video berterusan. Pasangkannya, pilih **Cari cakera semula**, kemudian pilihnya di bawah **Lokasi storan**.

## Fail dan format

- Video ditulis sebagai segmen MP4 bersepihan yang kekal boleh dimainkan jika bekalan kuasa terputus semasa terbang. Muat turun ialah MP4.
- Telemetri ialah `.tlog` MAVLink standard, yang boleh dibaca dalam Mission Planner, MAVExplorer, UAV Log Viewer dan [Analisis Penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/flight-analytics/).
- Satu rakaman dalam pustaka ialah satu klip selagi fail-failnya bersambung tanpa jurang melebihi 15 saat.

## Semak penerbangan

Pilih **Main** pada rakaman untuk membuka **Semakan penerbangan**: video, trek peta, pandangan kokpit dan data penerbangan pada satu garis masa.

- Garis masa menandakan **Diarmkan**, **Dinyahdiarmkan** dan perubahan mod penerbangan.
- **Undur 10 saat**, **Main**/**Jeda**, **Maju 10 saat** dan **Kelajuan main balik** (0.5× hingga 4×).
- Dengan dua kamera, **Tukar susun atur video** bertukar antara **Gambar dalam gambar** dan **Sebelah-menyebelah**; **Papar kamera ini besar** menukar kedudukannya.
- Panel data memaparkan **Ketinggian**, **Kelajuan**, **Bateri**, **Satelit** dan **Mod** pada masa semasa.
- **Muat turun** menyimpan klip sebagai MP4.

![Pemain semakan penerbangan dengan kawasan video, trek peta, pandangan kokpit dan garis masa dengan kawalan main balik](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Semakan penerbangan: video, peta, kokpit dan telemetri pada satu garis masa.*

Jika pemain memaparkan *Tiada log telemetri untuk rakaman ini*, telemetri tidak dirakam pada masa itu (secara lalai, ia hanya merakam semasa diarmkan).

## Padam rakaman

Pilih **Padam** pada rakaman. Jika ia mempunyai log telemetri, pilih **Padam video sahaja** atau **Padam video dan telemetri**. Pemadaman adalah kekal. Rakaman yang masih berjalan mesti dihentikan dahulu.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/
