# Tiada heartbeat MAVLink daripada pengawal penerbangan

> UAVcast-Pro memaparkan Tiada heartbeat atau Menunggu peranti? Semak kabel USB, pendawaian TELEM, protokol dan kadar baud SERIAL, kemudian gunakan Kesan automatik.

Halaman **Pengawal penerbangan → Sambungan** memaparkan **Tiada heartbeat**, **Menunggu peranti**, **Mengesan kadar baud** atau **Mencari**, dan baris **Pengawal penerbangan** pada papan pemuka tidak pernah bertukar hijau. UAVcast-Pro belum dapat mendengar pengawal penerbangan.

Halaman itu mempunyai **Semakan sambungan** langsung yang menguji setiap langkah sekali sesaat dan menerangkan masalah pertama yang ditemuinya. Baca dahulu: ia biasanya lebih pantas daripada halaman ini.

![Kad Semakan sambungan dengan empat baris: pengawal penerbangan dipasang, data pengawal penerbangan boleh dibaca, pengawal penerbangan bertindak balas dan menghantar ke stesen darat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Semakan sambungan pada pautan yang berfungsi: keempat-empat langkah lulus. Apabila pautan gagal, langkah yang gagal pertama ditanda dan diterangkan.*

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Menunggu peranti, atau Pengawal penerbangan dipasang: Tidak dikesan | Tiada kabel data, atau papan tidak dibekalkan kuasa | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Isyarat pada wayar, tetapi tiada data boleh dibaca | Kadar baud salah, TX dan RX bertukar, atau port tidak ditetapkan kepada MAVLink | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Data boleh dibaca menunjukkan % rosak yang tinggi | Wayar longgar atau panjang, tiada pembumian, atau gangguan elektrik | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Port ditunjukkan sedang digunakan oleh program lain | Program lain sedang memegang port bersiri itu | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Status Mati atau Pautan dihentikan | Pautan telah dimatikan | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/#check-5) |

## Semakan 1: Adakah pengawal penerbangan dilihat sama sekali?

**Melalui USB:**

1. Pastikan pengawal penerbangan dibekalkan kuasa dan kabel USBnya menuju ke komputer pendamping.
2. Cuba kabel lain. Banyak kabel USB hanya mengecas dan tidak membawa data. Jika papan menyala tetapi **Pengawal penerbangan dipasang** memaparkan **Tidak dikesan**, kabel biasanya puncanya.
3. Di bawah **Jenis pautan**, pilih **USB** dan biarkan **Port** pada **Automatik**. Automatik mencari pengawal penerbangan dan mengikutinya jika nombor peranti berubah.

**Melalui port TELEM (UART / Bersiri):**

1. Di bawah **Jenis pautan**, pilih **UART / Bersiri**.
2. Semak pendawaian: pengawal penerbangan **TX → RX** pada komputer pendamping, **RX → TX**, dan **GND → GND**. Wayar pembumian yang hilang ialah punca biasa.
3. Jangan sekali-kali kuasakan Raspberry Pi dari port TELEM. Kuasakannya secara berasingan.

> **Port bersiri Raspberry Pi**
>
> Pemasang mendayakan UART Pi dan membuang konsol bersiri daripada `cmdline.txt`. Pada Pi 3, 4 atau Zero 2 W ia juga menyahdayakan Bluetooth supaya UART penuh bebas. Jika anda memasang semula OS selepas UAVcast-Pro, jalankan pemasang sekali lagi.

## Semakan 2: Padankan tetapan port pada pengawal penerbangan

Pada port TELEM, pengawal penerbangan mesti bercakap MAVLink pada kelajuan yang didengari UAVcast-Pro. Sambungan USB tidak menggunakan kadar baud.

1. Sambungkan pengawal penerbangan ke Mission Planner atau QGroundControl melalui USB.
2. Buka senarai parameter penuh dan cari port bersiri yang anda wayarkan: `SERIAL1` untuk TELEM1, `SERIAL2` untuk TELEM2.
3. Tetapkan `SERIALx_PROTOCOL` kepada `2` (MAVLink2). Tulis parameter dan but semula pengawal penerbangan.
4. Catatkan `SERIALx_BAUD`. Dalam UAVcast-Pro, biarkan **Kadar baud** pada **Automatik**, atau pilih nilai yang sama.

Dengan **Automatik**, UAVcast-Pro mencuba 57600, 115200, 921600, 1500000, 460800, 230400 dan 500000 baud, dan mengingati kadar yang berjaya. Status memaparkan *Mencuba … baud (n daripada 7)* semasa ia mencari.

> **Biar UAVcast-Pro mencari untuk anda**
>
> Tekan **Kesan automatik**. Ia menjeda pautan, mendengar pada setiap port dan kadar baud, dan menyimpan apa yang dijumpainya. Ini boleh mengambil masa sehingga seminit. Jika ia melaporkan **Tiada pengawal penerbangan dijumpai**, buka **Tunjuk apa yang dicuba** untuk melihat setiap port dan kelajuan yang diujinya.

## Semakan 3: Data rosak

Jika **Data pengawal penerbangan yang boleh dibaca** menunjukkan peratusan *rosak*, bait sedang tiba tetapi rosak. Ini biasanya bermaksud wayar longgar atau panjang, wayar pembumian yang hilang, atau gangguan daripada motor dan kabel kuasa.

- Pasang semula penyambung dan pendekkan kabel.
- Alihkan wayar isyarat jauh daripada wayar ESC dan bateri.
- Cuba `SERIALx_BAUD` yang lebih rendah, contohnya 57600 atau 115200.

## Semakan 4: Port sedang digunakan

Senarai **Port** menanda port yang dipegang oleh program lain (*sedang digunakan oleh …*). Hentikan program itu, contohnya MAVProxy atau penghala kedua yang anda mulakan sendiri, atau pilih port lain.

## Semakan 5: Adakah pautan dihidupkan?

Di bahagian atas halaman, **Pautan didayakan** mesti dihidupkan. Jika status memaparkan **Pautan dihentikan**, tekan **Sambung**. Tetapan digunakan serta-merta, tanpa but semula.

## Masih tiada heartbeat?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pengurus Mavlink** dipilih. `diagnostics.txt` yang disertakan menyenaraikan peranti bersiri, siapa yang memegangnya, serta peristiwa USB dan kuasa daripada kernel, iaitu maklumat yang diperlukan sokongan untuk masalah pautan.

Apabila pengawal penerbangan memaparkan **Bersambung** tetapi stesen darat anda masih menunggu, pergi ke [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/).

Berkaitan: [Sambungan pengawal penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/) · [Keperluan perkakasan](https://docs.uavmatrix.com/ms/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/
