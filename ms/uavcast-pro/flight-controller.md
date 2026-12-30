# Sambungkan pengawal penerbangan

> Sambungkan Pixhawk atau mana-mana pengawal penerbangan ArduPilot atau PX4 lain ke UAVcast-Pro melalui USB atau UART, dengan pengesanan port dan kadar baud automatik serta semakan sambungan secara langsung.

UAVcast-Pro membaca MAVLink daripada pengawal penerbangan anda (ArduPilot, PX4 atau mana-mana autopilot MAVLink lain) melalui USB atau UART (port TELEM), dan menghantarnya kepada setiap stesen darat yang anda tambah. Dengan **Port** dan **Kadar baud** pada **Automatik**, iaitu lalai, UAVcast-Pro mencari pengawal penerbangan dengan sendirinya, mengingati apa yang berjaya, dan menyambung semula selepas but semula, gangguan USB atau bekalan kuasa yang lewat dihidupkan. Ia terdapat di bawah **Pengawal penerbangan → Sambungan**.

![Halaman Sambungan Pengawal Penerbangan menunjukkan Bersambung, semakan sambungan dengan empat langkah lulus, dan Pemeriksa MAVLink](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Pengawal penerbangan → Sambungan dengan pautan USB ke Pixhawk.*

## Sambung melalui USB

1. Pasang port USB pengawal penerbangan ke komputer pendamping dengan kabel yang menyokong data.
2. Pergi ke **Pengawal penerbangan → Sambungan** dan pilih **USB** di bawah **Jenis pautan**.
3. Biarkan **Port** pada **Automatik**. Sambungan USB tidak menggunakan kadar baud.
4. Jika panel status memaparkan **Pautan dihentikan**, pilih **Sambung**.

Dalam beberapa saat, status akan memaparkan **BERSAMBUNG** bersama jenis kenderaan dan ID sistem, contohnya *Bersambung kepada Quadrotor (sistem 1) pada ArduPilot fmuv2 (ttyACM0)*.

## Sambung melalui port TELEM (UART)

1. Pasang port TELEM: pengawal penerbangan **TX → RX** pada komputer pendamping, **RX → TX**, dan **GND → GND**. Jangan sambungkan 5 V jika kedua-dua papan mempunyai bekalan kuasa sendiri.
2. Pada pengawal penerbangan, tetapkan port kepada MAVLink 2: bagi TELEM2 ialah `SERIAL2_PROTOCOL = 2`. Catat `SERIAL2_BAUD`.
3. Dalam UAVcast-Pro, pilih **UART / Bersiri** di bawah **Jenis pautan**.
4. Biarkan **Port** dan **Kadar baud** pada **Automatik**, atau pilih port (pada Raspberry Pi, UART GPIO ditandakan **disyorkan**) dan kadar baud yang sepadan dengan `SERIALx_BAUD`.
5. Pilih **Sambung** jika pautan dihentikan.

Perubahan berkuat kuasa serta-merta. Tiada apa yang perlu dimulakan semula.

> **Kadar baud automatik**
>
> Dalam mod automatik, UAVcast-Pro mencuba 57600, 115200, 921600, 1500000, 460800, 230400 dan 500000 baud, bermula dengan kadar terakhir yang berjaya. Jika heartbeat berhenti selama 20 saat sedangkan data masih tiba (contohnya selepas anda menukar `SERIALx_BAUD`), ia akan mencari semula.

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Pautan didayakan** | Hidup | Hidup, mati | Mati membebaskan port bersiri dan menghentikan telemetri kepada semua stesen darat. |
| **Jenis pautan** | **USB** | **USB**, **UART / Bersiri** | Menentukan port mana yang dicari oleh **Automatik**. |
| **Port** | **Automatik** | **Automatik**, port yang dikesan, **Laluan tersuai…** | Automatik mengutamakan laluan `/dev/serial/by-id/…` yang stabil dan mengikut peranti jika nombor portnya berubah. Laluan tersuai menerima mana-mana peranti, seperti `/dev/ttyAMA0`. Port yang digunakan oleh program lain dipaparkan sebagai *digunakan oleh …*. |
| **Kadar baud** | **Automatik** | **Automatik** atau kadar tetap | Diabaikan untuk USB. Mesti sepadan dengan `SERIALx_BAUD` apabila ditetapkan. |

## Baca panel status

| Keadaan | Maksud |
| --- | --- |
| **Bersambung** | Heartbeat sedang tiba. **Bersambung selama**, **Heartbeat terakhir** dan **Sambung semula automatik** menunjukkan kesihatan pautan. |
| **Menunggu peranti** | Port itu tidak wujud. Pengawal penerbangan dicabut, tiada kuasa atau masih dalam proses but. |
| **Mengesan kadar baud** | Mencuba kadar baud (*Mencuba 115200 baud (2 daripada 7)*). |
| **Tiada heartbeat** | Port terbuka tetapi tiada MAVLink yang sah tiba: kadar baud salah, TX/RX tertukar, atau port tidak ditetapkan kepada MAVLink. |
| **Menyambung semula** | Pautan terputus dan sedang kembali dengan sendirinya. |
| **Mencari** | **Kesan automatik** sedang mengimbas setiap port dan kelajuan. Ini boleh mengambil masa sehingga satu minit. |
| **Mati** / **Dihentikan** | Pautan dimatikan atau dihentikan. Pilih **Sambung**. |

### Semakan sambungan

Kad **Semakan sambungan**, yang dikemas kini setiap saat, mengikuti data dari wayar sehingga ke stesen darat. Baris pertama yang tidak hijau ialah masalahnya:

1. **Pengawal penerbangan dipasang** (USB) atau **Port bersiri tersedia** (UART). *Tidak dikesan* biasanya bermakna kabel USB hanya untuk mengecas atau tiada kuasa.
2. **Isyarat pada wayar**: bait tiba pada port.
3. **Data pengawal penerbangan yang boleh dibaca**: bait dinyahkod sebagai MAVLink. *% rosak* menunjukkan wayar yang longgar atau terlalu panjang, ketiadaan ground, atau bunyi bising daripada kabel kuasa.
4. **Pengawal penerbangan bertindak balas**: heartbeat daripada kenderaan.
5. **Menghantar ke stesen darat**: paket sesaat kepada setiap destinasi yang didayakan, atau *Tiada stesen darat disediakan*.

### Kesan automatik

**Kesan automatik** menghentikan sementara pautan, mendengar pada setiap port bersiri dan pada setiap kadar baud, menyimpan port dan kelajuan yang ditemuinya, dan memulakan pautan dengannya. Gunakannya apabila anda tidak tahu port atau kadar baud yang digunakan oleh pengawal penerbangan. **Tunjuk apa yang dicuba** menyenaraikan setiap percubaan.

## Panel Pemeriksa MAVLink

Lajur kanan memaparkan keadaan kenderaan secara langsung: sambungan, **Maklumat Failsafe GCS**, **Maklumat Kenderaan** (jenis, pengawal, mod penerbangan, diarmkan), **Status Bateri**, **Maklumat GPS** dan data penerbangan. Jika panel memaparkan **Amaran - Failsafe Dilumpuhkan**, pengawal penerbangan tidak mempunyai failsafe GCS. Dayakannya (`FS_GCS_ENABLE` pada ArduPilot) sebelum terbang melalui pautan selular.

## Keselamatan: tiada port telemetri terbuka

UAVcast-Pro tidak menerima sambungan telemetri masuk. Pelayan TCP pada port 5760 yang biasanya dibuka oleh mavlink-router telah dimatikan, jadi hanya stesen darat yang anda tambah pada [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) menerima telemetri, dan hanya selagi **Dayakan Telemetri** dihidupkan.

> **Datang daripada versi lama**
>
> Versi terdahulu menetapkan lalai kepada `/dev/ttyACM0` pada 57600 baud dan menerima sambungan TCP pada port 5760. Sejak v6.4.3, setiap peranti berpindah kepada **Automatik** sekali, dengan port dan baud lama dicuba dahulu. Sejak v6.5.0, TCP 5760 ditutup: tambahkan PC anda sebagai stesen darat dan sambung melalui UDP.

## Berkaitan

- [Pembetulan NTRIP / RTK](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/)
- [Penyuntik: hantar data sensor anda ke dalam MAVLink](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/)
- [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/)
- [Penyelesaian masalah: tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/
