# Misi

> Lukis misi titik laluan pada peta, pilih arahan MAVLink dan rangka ketinggian, simpan misi untuk seluruh organisasi dan muat naik ke mana-mana dron dalam talian.

**Misi** (bar sisi **Pengurusan armada → Misi**) ialah perancang titik laluan dalam pelayar. Misi disimpan untuk organisasi, jadi sesiapa dalam pasukan boleh memuatkannya, dan Pemilik atau Admin boleh memuat naiknya ke mana-mana dron dalam talian.

![Perancang misi dengan corak tinjauan titik laluan dilukis pada peta satelit](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Perancang misi pada gaya Satelit dengan grid tinjauan 18 titik laluan, Takeoff dan Return to Launch, serta pengepala yang memaparkan 18 titik laluan dan jumlah jarak.*

Pemerhati boleh membuka dan melihat misi yang disimpan. Menyimpan, memuat naik dan memadam memerlukan Pemilik atau Admin.

## Rancang misi

1. Pilih **Cipta baharu** (atau **Misi → Misi baharu**).
2. Klik pada peta untuk menambah titik laluan. Seret titik laluan untuk mengalihkannya. Semasa meletakkan titik, **WP seterusnya** memaparkan jarak dari titik sebelumnya (**Sebelum:**) dan dari kedudukan titik asal (**Home:**).
3. Buka laci titik laluan (**n titik laluan**) untuk mengedit setiap baris: **Arahan**, **Param**, **Ket**, **Rangka** dan **Jejari**. Seret baris untuk menyusun semula. Baris **H** ialah titik asal.
4. Tetapkan **Lalai:** untuk titik laluan baharu di bahagian atas laci: **Ket** (lalai 50 m) dan **Jejari WP** (lalai 30 m).

![Laci titik laluan dengan lajur untuk arahan, param, koordinat, ketinggian, rangka, jejari dan jarak](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Laci titik laluan dengan Takeoff, beberapa baris Waypoint, Change Speed dan Return to Launch, dengan Rangka ditetapkan kepada Relatif.*

### Rangka ketinggian

| Rangka | Ketinggian diukur daripada |
| --- | --- |
| **Relatif** (lalai) | Kedudukan titik asal |
| **Mutlak** | Purata aras laut |
| **Rupa bumi** | Tanah di bawah titik laluan (memerlukan data rupa bumi pada pengawal penerbangan) |

### Arahan

Pemilih **Arahan** boleh dicari dan menyenaraikan arahan misi MAVLink yang difahami ArduPilot, dikumpulkan sebagai:

- **Navigasi:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay dan lain-lain.
- **Syarat:** Delay, Change Alt, Distance, Yaw.
- **Arahan Do:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition dan lain-lain.

Arahan yang memerlukan parameter (contohnya masa lengah, pusingan loiter, kelajuan atau PWM servo) mendapat medan boleh edit dalam **Param**.

Had: ketinggian 0 hingga 10,000 m, jejari 1 hingga 1,000 m, dan sekurang-kurangnya satu titik laluan.

## Simpan

Pilih **Simpan**, masukkan **Nama** (sehingga 100 aksara) dan **Keterangan** secara pilihan, dan sahkan **Simpan misi**. Pengepala memaparkan **Belum disimpan** selagi ada perubahan; **Kemas kini misi** menyimpannya. Buka misi yang disimpan daripada **Misi → Misi disimpan**.

## Muat naik ke dron

1. Simpan misi. Misi yang belum disimpan tidak boleh dimuat naik (**Misi belum disimpan**).
2. Pilih **Muat naik ke dron**, pilih UAV di bawah **Pilih UAV** dan sahkan.
3. Tunggu pengesahan. Muat naik tamat masa selepas 30 saat jika dron tidak membalas.

![Dialog Muat naik misi ke dron dengan senarai UAV dalam talian](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialog Muat naik misi ke dron dengan UAV dalam talian untuk dipilih.*

Untuk menerbangkannya, pilih misi itu dalam [panel kawalan](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/#mission) dron dan pilih **Mula**. Jika misi pada dron berbeza daripada yang anda pilih, panel menawarkan **Muat naik & mula**.

## Baca misi daripada dron

Di bawah **Misi → Baca daripada dron**, pilih dron dalam talian. Misi semasanya dimuatkan ke dalam perancang sebagai **Misi daripada *nama***. Simpannya untuk menyimpan salinan, contohnya sebelum anda menulis ganti.

> **Semak misi dalam perisian stesen darat anda sebelum penerbangan**
>
> Fleet Manager memuat naik tepat apa yang anda rancang. Sebelum penerbangan automatik, semak misi dan failsafe kenderaan dalam QGroundControl atau Mission Planner, sama seperti yang anda lakukan dengan mana-mana alat perancangan lain.

Source: https://docs.uavmatrix.com/ms/fleet-manager/missions/
