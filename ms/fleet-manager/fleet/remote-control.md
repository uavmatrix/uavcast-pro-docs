# Kawalan jauh

> Tukar mod penerbangan, ARM atau nyahdiarmkan, jalankan misi dan mulakan penentukuran pra-penerbangan dari panel kawalan UAV Fleet Manager, dengan semakan keselamatan.

**Panel kawalan UAV** menghantar arahan kepada pengawal penerbangan melalui UAVcast-Pro, menerusi sambungan disulitkan Fleet Manager. Ia berfungsi melalui mana-mana pautan internet yang dimiliki dron, termasuk 4G, dan tidak memerlukan VPN.

Buka dengan **Operasi** pada kad [Armada](https://docs.uavmatrix.com/ms/fleet-manager/fleet/), atau **Kawalan** dalam tetingkap timbul dron pada [Peta armada](https://docs.uavmatrix.com/ms/fleet-manager/map/). Pada peta, panel itu juga mempunyai tab **Terminal** dan **Log**.

![Panel Kawalan UAV dengan lajur Mod penerbangan, Misi dan Tindakan untuk quadcopter yang diarmkan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Panel Kawalan UAV untuk quadcopter yang diarmkan dalam LOITER: Mod penerbangan dengan butang RTL, Bulatan dan Berlegar, Misi dengan misi tinjauan 18 titik laluan dipilih, dan Tindakan dengan ARM dan Nyahdiarmkan.*

Hanya **Pemilik** dan **Admin** boleh menghantar arahan. Lihat [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/).

> **Arahan jauh menggerakkan pesawat sebenar**
>
> Arahan daripada Fleet Manager bertindak ke atas pesawat seolah-olah stesen darat menghantarnya. Pastikan seorang juruterbang dengan stesen darat atau pemancar RC sentiasa mengawal setiap penerbangan, ikut peraturan tempatan anda untuk operasi jauh dan BVLOS, dan anggap Fleet Manager sebagai alat pengawasan dan penghantaran, bukan satu-satunya pautan anda.

## Pengepala

Pengepala memaparkan status dron, bendera **DIARMKAN** dan **FAILSAFE**, lencana **Failsafe GCS**, pemilih warna peta (**Tukar warna peta**, dengan **Tetapkan semula ke auto**) dan pautan **Butiran** ke [halaman UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/).

Jika failsafe GCS pada pengawal penerbangan dimatikan, panel memberi amaran: **Failsafe GCS tidak didayakan. Tanpa failsafe GCS, kenderaan tidak akan Pulang ke pelancaran jika ia kehilangan sambungan dengan stesen darat.** Sediakan failsafe dalam perisian stesen darat anda (parameter ArduPilot `FS_GCS_ENABLE`) sebelum terbang di luar garis penglihatan langsung.

## Mod penerbangan

Pilih mod daripada senarai lungsur, atau gunakan butang pantas **RTL**, **Bulatan** dan **Berlegar** (**Tahan** untuk rover). Setiap perubahan mod meminta pengesahan, dan semakin berbahaya mod itu, semakin ketat semakannya:

| Pengesahan | Mod |
| --- | --- |
| Mudah **Tukar kepada *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Pengesahan dengan penerangan tentang fungsi mod | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Taip nama mod untuk mengesahkan | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog pengesahan perubahan mod yang meminta anda menaip LAND untuk mengesahkan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Pengesahan untuk LAND, mod yang mesti ditaip untuk disahkan.*

Senarai mod ialah senarai ArduPilot (Copter, Plane, Rover dan Sub). Pada pengawal penerbangan PX4, gunakan stesen darat anda untuk menukar mod.

## Misi

Menjalankan [misi](https://docs.uavmatrix.com/ms/fleet-manager/missions/) yang disimpan dalam organisasi anda:

- **Pilih misi** memilih misi yang disimpan. Pembilang menunjukkan titik laluan semasa dan jumlahnya, contohnya `3/18`, atau **Tiada**.
- **Mula** dahulu membaca misi pada dron dan membandingkannya dengan misi yang anda pilih. Jika berbeza, **Misi tidak dimuatkan pada dron** menawarkan **Muat naik & mula**.
- **Henti**, **Baca** (ambil misi daripada dron) dan **Kosongkan**.

Setiap tindakan meminta anda mengesahkannya.

## Tindakan

- **ARM** dan **Nyahdiarmkan**. Dialog ARM memaparkan **Tindakan ini akan ARM UAV. Pastikan semua orang berada jauh daripada bilah sebelum ARM.** Tandakan **Paksa ARM (pintas semakan pra-ARM)** hanya di bangku ujian: ia melangkau semakan yang menghalang berlepas yang tidak selamat.
- **Pilih tindakan... → Penentukuran pra-penerbangan** menentukur giroskop dan meratakan accelerometer. Pastikan kenderaan benar-benar pegun di permukaan rata, kemudian pilih **Mula penentukuran**.

![Dialog ARM dengan amaran bilah dan kotak Paksa ARM](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialog ARM dengan amaran bilah dan kotak Paksa ARM (pintas semakan pra-ARM) tidak ditandakan.*

ARM, nyahdiarmkan dan penentukuran pra-penerbangan memerlukan **UAVcast-Pro 6.3.0_rc13** atau lebih baharu pada dron. Pada versi lama, panel memaparkan **Naik taraf UAVcast diperlukan**. Lihat [Kemas kini](https://docs.uavmatrix.com/ms/get-started/updating/).

## Apabila arahan tidak berjaya

- Dron mesti dalam talian. Arahan kepada dron luar talian akan gagal.
- Fleet Manager menunggu dron mengesahkan setiap arahan. Jika pengawal penerbangan menolaknya, contohnya ARM dengan semakan pra-ARM yang gagal, ralat itu muncul dalam panel dan pada mesej status dron.
- Mesej daripada pengawal penerbangan (kegagalan pra-ARM, perubahan mod) dipaparkan dalam tetingkap timbul dron pada peta dan dalam tab [Log](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/#logs).

Untuk skrin bersaiz telefon, lihat [Lite view](https://docs.uavmatrix.com/ms/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/
