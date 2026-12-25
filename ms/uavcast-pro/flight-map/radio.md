# Tab Radio

> Lihat nilai PWM saluran RC langsung dan RSSI daripada pengawal penerbangan anda dalam tab Radio UAVcast-Pro, untuk menyemak suis pemancar dan pertukaran kamera RC.

Tab Radio memaparkan input RC yang diterima pengawal penerbangan daripada pemancar anda: nilai PWM setiap saluran dan RSSI (kekuatan isyarat). Gunakannya untuk menyemak tugasan suis, contohnya saluran yang anda guna untuk [pertukaran kamera RC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/), tanpa menyambung stesen darat. Buka **Peta Penerbangan → Radio**.

![Tab Radio dengan lencana RSSI, empat saluran utama dan saluran tambahan, semuanya pada 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Peta Penerbangan → Radio pada unit meja ujian tanpa penerima RC, jadi setiap saluran menunjukkan 0.*

## Apa yang anda lihat

- **RSSI**: kekuatan isyarat penerima daripada pengawal penerbangan, dinilai **Tiada isyarat**, **Lemah**, **Sederhana**, **Baik** atau **Cemerlang**. Ia memerlukan RSSI disediakan pada pengawal penerbangan (`RSSI_TYPE` pada ArduPilot).
- **Kawalan Utama**: **Saluran 1 - Roll**, **Saluran 2 - Pitch**, **Saluran 3 - Throttle** dan **Saluran 4 - Yaw**, mengikut susun atur Mission Planner.
- **Saluran Tambahan**: saluran yang selebihnya.

Nilai PWM biasanya berjulat dari 1000 (min) hingga 2000 (maks). Saluran yang tidak pernah bergerak bermakna ia tidak dipetakan pada pemancar, atau penerima tidak menghantarnya.

Nilai datang daripada mesej `RC_CHANNELS` pengawal penerbangan, jadi ia hanya dikemas kini semasa sambungan pengawal penerbangan ialah **Bersambung**.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/radio/
