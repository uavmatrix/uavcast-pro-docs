# Analitik Penerbangan

> Plotkan graf MAVLink telemetri langsung atau fail .tlog yang dirakam dalam Analitik Penerbangan UAVcast-Pro. Pilih sehingga 10 parameter, bandingkan dari masa ke masa dan semak penerbangan pada dron.

Analitik Penerbangan memplot nilai MAVLink dari masa ke masa, sama ada secara langsung daripada pengawal penerbangan atau daripada fail `.tlog` yang dirakam. Gunakannya untuk menyemak getaran, susutan bateri, pegangan ketinggian atau nilai isyarat tanpa menyalin log ke PC. Buka **Peta Penerbangan → Analitik Penerbangan**.

![Tab Analitik Penerbangan dengan Tiada Fail Log Dimuatkan, butang Buka Fail Log, suis Langsung dan panel Parameter](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--flight-analytics.webp)

*Analitik Penerbangan sebelum log dimuatkan. Buka Fail Log memuatkan fail .tlog.*

## Plotkan telemetri langsung

1. Pilih **Langsung**. Senarai parameter terisi apabila mesej tiba. Jika ia kekal pada *Menunggu Data MAVLink*, sambungkan pengawal penerbangan dahulu.
2. Cari **Parameter** dan tandakan nilai untuk diplot. Anda boleh plot sehingga **10** sekali gus.
3. Hidupkan **Kumpul Data** untuk menyimpan setiap titik (*Menyimpan semua titik data*). Jika mati, carta menyimpan tetingkap bergolek (*… titik terakhir*).

## Analisis log yang dirakam

1. Pilih **Buka Fail Log**.
2. Dalam **Pilih Fail Log**, pilih `.tlog` yang telah dirakam. Log telemetri datang daripada [Rakaman](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/) (secara lalai, satu untuk setiap penerbangan yang diarmkan).
3. Tandakan parameter untuk diplot. **Tempoh** dan bilangan **Parameter** dalam fail dipaparkan di bahagian atas.

**Kosongkan Semua** mengeluarkan setiap parameter yang diplot.

## Dari mana log datang

Telemetri dilog pada dron mengikut **Rakam telemetri** dalam **Kamera → Rakaman → Tetapan**: **Semasa diarmkan** (lalai), **Sentiasa semasa bersambung** atau **Mati**. Fail `.tlog` yang sama boleh dibuka dalam Mission Planner, MAVExplorer dan UAV Log Viewer.

Tab sisi **Rakaman** pada Peta Penerbangan menyenaraikan log telemetri yang sama dengan **Mesej**, **Ketinggian Maks** dan **Jarak**, dan membolehkan anda **Muat turun .tlog**, **Padam** atau **Main** log. Main balik menstrim telemetri yang dirakam ke peta seolah-olah dron sedang terbang.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/flight-analytics/
