# Drone dipaparkan Luar talian dalam Fleet Manager

> UAV yang dipasangkan dipaparkan sebagai Luar talian atau Perlu dipasangkan semula dalam Fleet Manager? Semak internet drone, port 8883 keluar, Pengurusan Fleet dan lesen.

UAV sudah dipasangkan, tetapi Fleet Manager menunjukkannya sebagai **Luar talian** (kelabu pada peta armada), telemetrinya beku, atau ia membawa lencana **Perlu dipasangkan semula**.

Fleet Manager menandakan UAV sebagai luar talian apabila ia tidak mendengar apa-apa daripadanya selama 20 saat. Drone berhubung dengan Fleet Manager melalui sambungan MQTT yang disulitkan, menggunakan sambungan internetnya sendiri.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Luar talian, dan Pengurusan Fleet UAVcast-Pro memaparkan Terputus | Drone tiada internet, atau port 8883 disekat | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/#check-1) |
| Lencana Perlu dipasangkan semula, atau UAV ini mesti dipasangkan semula | Drone mempunyai sijil lama | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/#check-2) |
| Luar talian sejurus selepas anda memasang semula atau menetapkan semula UAVcast-Pro | Pemasangan telah dialih keluar pada drone | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/#check-3) |
| Dalam talian, tetapi tiada kedudukan atau bateri | Pengawal penerbangan tidak bersambung ke UAVcast-Pro | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/#check-4) |

## Semakan 1: Sambungan drone ke Fleet Manager

1. Buka UAVcast-Pro pada drone dan pergi ke **Pengurusan Fleet**. **Sambungan Fleet** memaparkan **Bersambung** atau **Terputus**, dan **Terakhir Bersambung**.
2. Jika ia **Terputus**, semak bahawa drone mempunyai internet: baris **Selular** pada papan pemuka, atau `curl -I https://fleet-manager.uavmatrix.com` pada peranti. Betulkan sambungan dahulu dengan [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).
3. Drone mesti dapat membuka **sambungan TCP keluar pada port 8883** (MQTT melalui TLS). Sesetengah rangkaian syarikat, Wi-Fi awam dan beberapa pelan SIM IoT hanya membenarkan port web. Cuba rangkaian lain atau minta pembekal membuka port 8883.
4. Semak tarikh dan masa pada peranti dengan `date`. Sambungan menggunakan sijil, yang gagal pada peranti dengan jam yang salah.
5. Pastikan lesen pada drone masih aktif (**Aplikasi → Pengurus Lesen**).

## Semakan 2: Perlu dipasangkan semula

Fleet Manager menukar cara drone bersambung, dan UAV yang dipasangkan sebelum perubahan itu mesti dipasangkan sekali lagi. Tiada yang hilang: UAV mengekalkan namanya dan sejarahnya, dan anda tidak perlu mengalih keluarnya dalam Fleet Manager.

1. Dalam UAVcast-Pro pada drone, buka **Pengurusan Fleet** dan tekan **Putuskan dari Fleet**, kemudian sahkan.
2. Tekan **Sambung ke Fleet Manager**. Kod 8 digit di bawah **Kod Pemasangan** muncul dengan kiraan detik mundur.
3. Dalam Fleet Manager, pergi ke **Armada → Pasangkan peranti**, pilih organisasi dan masukkan kod.

## Semakan 3: Drone kehilangan pemasangannya

Pemasangan semula dengan tetapan semula pangkalan data, **Tetapkan Semula Pangkalan Data** atau **Putuskan dari Fleet** mengalih keluar pemasangan pada drone, jadi ia berhenti melapor. Pasangkan semula seperti dalam semakan 2. Pemasangan ke organisasi yang sama menggunakan semula entri UAV yang sedia ada.

## Semakan 4: Dalam talian, tetapi tiada telemetri

Kedudukan, bateri dan mod penerbangan datang daripada pengawal penerbangan. Jika UAV dalam talian tetapi medan-medan itu kosong, UAVcast-Pro tidak dapat mendengar pengawal penerbangan: lihat [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/).

## Masih luar talian?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dari drone dengan **Semua Log** dipilih dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)** bersama nama UAV dan organisasi. Masalah Fleet Manager yang lain diliputi dalam [Penyelesaian masalah Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/troubleshooting/).

Berkaitan: [Memasangkan drone UAVcast-Pro dengan Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/
