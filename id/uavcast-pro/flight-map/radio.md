# Tab Radio

> Lihat nilai PWM kanal RC langsung dan RSSI dari flight controller di tab Radio UAVcast-Pro, untuk memeriksa sakelar transmitter dan pergantian kamera RC.

Tab **Radio** menampilkan input RC yang diterima flight controller dari transmitter Anda: nilai PWM setiap kanal dan RSSI (kekuatan sinyal). Gunakan untuk memeriksa penugasan sakelar, misalnya kanal yang Anda pakai untuk [pergantian kamera RC](https://docs.uavmatrix.com/id/uavcast-pro/camera/multi-camera/), tanpa menyambungkan stasiun darat. Buka **Peta Penerbangan → Radio**.

![Tab Radio dengan lencana RSSI, empat kanal utama, dan kanal tambahan, semuanya bernilai 0](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-map--radio.webp)

*Peta Penerbangan → Radio pada unit uji tanpa penerima RC, sehingga setiap kanal bernilai 0.*

## Yang Anda lihat

- **RSSI**: kekuatan sinyal penerima dari flight controller, dengan penilaian **Tidak ada sinyal**, **lemah**, **cukup**, **baik**, atau **sangat baik**. RSSI perlu diatur di flight controller (`RSSI_TYPE` pada ArduPilot).
- **Kontrol Utama**: **Channel 1 - Roll**, **Channel 2 - Pitch**, **Channel 3 - Throttle**, dan **Channel 4 - Yaw**, sesuai tata letak Mission Planner.
- **Channel Tambahan**: kanal lainnya.

Nilai PWM biasanya berkisar dari 1000 (min) sampai 2000 (maks). Kanal yang tidak pernah bergerak berarti kanal itu belum dipetakan di transmitter, atau penerima tidak mengirimkannya.

Nilai diambil dari pesan `RC_CHANNELS` flight controller, sehingga hanya diperbarui saat link flight controller **Terhubung**.

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-map/radio/
