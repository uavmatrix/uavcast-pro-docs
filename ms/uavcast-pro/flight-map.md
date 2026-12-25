# Peta Penerbangan

> Jejaki dron anda secara langsung pada Peta Penerbangan UAVcast-Pro dengan HUD kokpit, tetingkap video, ARM/nyahdiarmkan, mod penerbangan, RTL, berlegar, failsafe GCS dan mesej pengawal penerbangan.

Peta Penerbangan ialah stesen darat berasaskan pelayar yang terbina dalam UAVcast-Pro. Ia memaparkan dron di atas peta dengan jejaknya, misi aktif dan kedudukan titik asal, HUD kokpit, video langsung dan mesej pengawal penerbangan. Anda boleh ARM dan nyahdiarmkan, menukar mod penerbangan, memulakan misi dan mencetuskan RTL atau berlegar, semuanya di sebalik dialog pengesahan. Buka **Peta Penerbangan → Paparan peta**.

Ia dibuat untuk pemantauan dan arahan ringkas dari mana-mana telefon, tablet atau komputer riba. Untuk perancangan misi penuh dan kerja parameter, teruskan menggunakan Mission Planner atau QGroundControl bersamanya.

![Peta Penerbangan dengan peta, HUD kokpit di sebelah kanan dan tab Status dengan kad pautan, bateri, pengawal penerbangan, telemetri, GPS dan sikap](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map.webp)

*Peta Penerbangan → Paparan peta pada unit meja ujian tanpa kunci GPS, jadi peta tidak menunjukkan kedudukan dron.*

## Susun atur

- **Peta** (kiri): dron dengan haluan, jejak, penanda titik asal dan misi. **Satelit** menunjukkan kiraan satelit; **Auto-Pan** memastikan dron kekal di tengah. Tukar lapisan dengan butang lapisan (**Peta Jalan**, **Satelit** dan lain-lain). Jika dron tiada kunci, anda melihat **Tiada Kunci GPS**: *Sekurang-kurangnya 4 satelit diperlukan*.
- **Bar atas**: butang **Rakaman** (**Telemetri**, **KAM 1**, **KAM 2**), ruang rakaman yang tinggal, kadar kemas kini telemetri (**1 Hz** hingga **10 Hz**), kadar data semasa dan butang yang membuka peta dalam tetingkapnya sendiri.
- **Kokpit** (kanan): HUD sikap dengan pita kelajuan dan ketinggian, mod penerbangan semasa, keadaan ARM, voltan bateri dan mesej pra-ARM terkini.
- **Tab sisi**: **Status**, **Tolok**, **Tindakan**, **Mesej** dan **Rakaman**. Seret tepi panel untuk mengubah saiz; klik dua kali pada pemegang untuk menetapkan semula.
- **Tetingkap video**: satu untuk setiap strim kamera yang aktif. Seret, maksimumkan, minimumkan atau sembunyikannya; tetingkap tersembunyi dilabuhkan sebagai tab di bahagian bawah peta.

Bar atas merentasi setiap halaman juga memaparkan **FC bersambung**, **Diarmkan**/**Dinyahdiarmkan**, jenis kenderaan, mod penerbangan, dan **Failsafe GCS didayakan** atau **Failsafe GCS dilumpuhkan**.

## ARM dan nyahdiarmkan

1. Buka tab **Tindakan**, atau gunakan kawalan ARM di bawah kokpit.
2. Pilih **ARM**. Dialog itu memberi amaran *Bilah boleh mula berputar. Pastikan tiada siapa berdekatan dron dan kawasan sekelilingnya kosong.*
3. Sahkan dengan **ARM**.

Semakan pra-ARM pengawal penerbangan tetap membuat keputusan. Jika ia menolak, anda melihat *Drone menolak untuk diarmkan. Semak mesej PreArm pada skrin.* Sebabnya dipaparkan di bawah kokpit dan dalam **Mesej**.

**Nyahdiarmkan** menghentikan motor serta-merta. Pengawal penerbangan menolaknya semasa dron sedang terbang.

## Tukar mod penerbangan

Pilih mod daripada kawalan mod penerbangan. Senarai itu sepadan dengan jenis kenderaan (Copter, Plane, Rover, Sub) dan dikumpulkan kepada **Mod Selamat** (pegangan kedudukan dan penstabilan), **Navigasi** (mod autonomi) dan **Lanjutan** (mod manual dan kecemasan). Mod yang berisiko lebih tinggi ditandai dengan ikon amaran dan meminta pengesahan sebelum arahan dihantar.

## Tab Tindakan

| Kumpulan | Butang | Apa yang berlaku |
| --- | --- | --- |
| **Misi** | **Baca**, **Sembunyi**, **Mula**, **Kosongkan** | **Baca** memuatkan misi daripada pengawal penerbangan ke peta. **Mula** memulakannya (dengan pengesahan). **Kosongkan** memadam misi daripada pengawal penerbangan dan menunggu pengesahannya. |
| **Mod** | **Berlegar Tanpa Had**, **RTL** | Pertukaran mod pantas. |
| **Pra Penerbangan** | **Kalibrasi Pra Penerbangan**, **Muat Misi**, **Kosongkan Misi** | Kalibrasi menjalankan penentukuran darat pengawal penerbangan (gyro, barometer). Hanya di darat. |
| **Arahan Kecemasan** | **Pulang ke pelancaran**, **Berlegar Tanpa Had** | Di sebalik pengesahan. RTL akan pulang dan mendarat atau berlegar mengikut tetapan pengawal penerbangan. Berlegar Tanpa Had berlegar di kedudukan semasa. |
| **Failsafe** | suis **Failsafe GCS** | Menulis `FS_GCS_ENABLE` (Copter) dan `FS_GCS_ENABL` (Plane) pada pengawal penerbangan. |

> **Hidupkan failsafe GCS untuk penerbangan selular**
>
> Failsafe GCS tercetus apabila pengawal penerbangan berhenti menerima heartbeat MAVLink daripada stesen darat. Melalui 4G/LTE pautan boleh terputus bila-bila masa. Konfigurasikan apa yang dilakukan failsafe (tindakan `FS_GCS_ENABLE`, `FS_GCS_TIMEOUT`) dalam stesen darat anda sebelum anda bergantung padanya.

Pengguna baca sahaja melihat tab Tindakan tetapi tidak boleh menggunakannya (*Pengguna baca sahaja tidak boleh mengawal drone*).

## Mesej

**Mesej** menyenaraikan setiap mesej teks daripada pengawal penerbangan. **Amaran aktif** menunjukkan masalah semasa (contohnya kegagalan pra-ARM) secara berasingan daripada **Log mesej**. Hidupkan **Masalah sahaja** untuk menyembunyikan mesej rutin, dan **Kosongkan log** untuk bermula semula. Tab itu memaparkan lencana dengan bilangan amaran aktif.

## Tab Status dan Tolok

- **Status**: kad untuk **PAUTAN** (kehilangan paket, bersambung), **PENGAWAL PENERBANGAN** (diarmkan, mod, kenderaan), kadar data telemetri, kedudukan, **GPS** (kunci, satelit, **KETINGGIAN (AGL)**, **KETINGGIAN (AMSL)**) dan **BATERI**.
- **Tolok**: instrumen bulat untuk data yang sama.

AGL ialah ketinggian di atas titik berlepas; AMSL ialah ketinggian di atas paras laut purata.

## Tetapan peta

| Tetapan | Fungsinya |
| --- | --- |
| **Auto-Pan** | Memastikan dron kekal di tengah peta. |
| **Tunjuk Haluan Pesawat** | Melukis garis haluan dari dron. |
| **Panjang Jejak** | Bilangan titik yang disimpan dalam jejak laluan penerbangan. |
| **Warna Jejak** | Warna jejak. **Kosongkan Laluan Jejak** memadamkannya. |
| **Tunjuk Jarak dari Home** | Memaparkan jarak ke penanda titik asal. |
| **Tetapkan semula ke lalai** | Memulihkan semua tetapan peta. |

## Tetingkap terpisah

- **Tetingkap peta penerbangan**: butang di sebelah kanan bar atas membuka peta sahaja dalam tetingkap baharu (`/flightmapwindow`), bersaiz untuk monitor kedua.
- **Tetingkap HUD**: dari kokpit, buka HUD dalam tetingkapnya sendiri (`/hud`).

![HUD kokpit dengan penunjuk sikap, pita kelajuan dan ketinggian, haluan dan mod penerbangan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/hud.webp)

*HUD kokpit pada /hud. Ufuk kelihatan terbalik di sini kerana pengawal penerbangan unit meja ujian ini dipasang terbalik.*

## Kadar kemas kini telemetri

Pemilih kadar pada bar atas (**1 Hz**, **2 Hz**, **5 Hz**, **10 Hz**) menetapkan kekerapan UAVcast-Pro menolak telemetri ke pelayar. Ia tidak mengubah apa yang diterima oleh stesen darat anda. Gunakan kadar rendah pada sambungan perlahan ke antara muka web.

## Berkaitan

- [Tab Perancangan misi](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/mission-planner/)
- [Radio (saluran RC)](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/radio/)
- [Pemeriksa MAVLink](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/inspector/)
- [Analitik Penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/flight-analytics/)
- [Rakaman dan semakan penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/)

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/
