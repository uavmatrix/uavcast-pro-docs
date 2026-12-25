# Keselamatan

> Tetapkan apa yang dilakukan kenderaan ArduPilot atau PX4 anda apabila bateri rendah, radio atau stesen darat hilang, serta ketinggian pulang, kelajuan mendarat dan pagar geo, dalam MavCraft GCS.

Tab **Keselamatan** di tepi kanan menetapkan apa yang dilakukan kenderaan dengan sendirinya apabila ada sesuatu yang tidak kena. Tetapan ini ialah parameter pada kenderaan, jadi ia terus berfungsi apabila MavCraft ditutup.

Nilai dihantar kepada kenderaan apabila anda menukarnya. Anda hanya melihat bahagian dan tetapan yang ada pada kenderaan anda. Gambar di sini menunjukkan copter ArduPilot. **Tunjuk semua parameter** membuka senarai penuh dalam Param.

> **Uji sebelum anda percayakannya**
>
> Selepas perubahan, semak di atas tanah dengan bilah ditanggalkan, atau terbangkan dahulu dalam [simulator](https://docs.uavmatrix.com/ms/mavcraft/simulator/).

## Bateri

![Bahagian Bateri: voltan rendah 14 V dengan tindakan RTL, voltan kritikal 13.2 V dengan tindakan Mendarat, kapasiti rendah dimatikan dan kapasiti 5200 mAh](https://docs.uavmatrix.com/ms/img/mavcraft/settings/safety-battery.webp)

Ada dua tahap. **Rendah** patut meninggalkan kuasa yang cukup untuk terbang pulang. **Kritikal** ialah peluang terakhir untuk mendarat.

- **Voltan rendah** dan **Tindakan rendah:** biasanya **RTL**.
- **Voltan kritikal** dan **Tindakan kritikal:** biasanya **Mendarat**.
- **Kapasiti rendah:** turut dikira sebagai rendah apabila baki kurang daripada sekian mAh. 0 mematikannya.
- **Kapasiti:** saiz bateri dalam mAh.

Titik permulaan biasa untuk LiPo ialah 3.5 V setiap sel bagi rendah dan 3.3 V bagi kritikal. Untuk 4 sel, itu ialah 14.0 V dan 13.2 V. Semak lembaran data bateri anda.

Pada PX4 tahap dalam peratus: **Rendah**, **Kritikal** dan **Ambang kecemasan**.

## Radio

![Bahagian Radio: Tindakan radio RTL dan PWM radio 975 µs](https://docs.uavmatrix.com/ms/img/mavcraft/settings/safety-radio.webp)

Apa yang dilakukan kenderaan apabila isyarat pemancar hilang.

- **Tindakan radio:** biasanya **RTL**.
- **PWM radio:** isyarat dikira hilang apabila throttle berada di bawah nilai ini. Tetapkannya sekurang-kurangnya 10 µs di bawah throttle terendah anda, dan lebih tinggi daripada apa yang dihantar penerima apabila ia kehilangan pemancar.

Pada PX4, **Tamat masa kehilangan radio** ialah berapa lama isyarat mesti hilang.

## Pautan GCS

![Bahagian Pautan GCS: Tindakan GCS RTL dan Tamat masa GCS 5 saat](https://docs.uavmatrix.com/ms/img/mavcraft/settings/safety-gcs.webp)

Apa yang dilakukan kenderaan apabila ia tidak lagi mendengar MavCraft.

- **Tindakan GCS:** apa yang perlu dilakukan. Hidupkan ini apabila anda terbang tanpa pemancar, contohnya melalui 4G.
- **Tamat masa GCS:** berapa saat untuk menunggu. Rangkaian mudah alih boleh mempunyai jurang pendek, jadi 5 saat atau lebih mengelakkan amaran palsu.

> **nota**
>
> Dengan ini dihidupkan, menutup MavCraft atau pautannya semasa terbang juga mencetuskan tindakan itu.

## EKF

![Bahagian EKF: Tindakan EKF Mendarat dan Ambang EKF 0.8](https://docs.uavmatrix.com/ms/img/mavcraft/settings/safety-ekf.webp)

EKF menentukan di mana kenderaan berada. Apabila ia tidak lagi pasti, contohnya dengan GPS yang teruk atau kompas yang terganggu, tindakan ini bermula. Kekalkan ambang pada 0.8 melainkan anda tahu sebab anda menukarnya.

## Pulang

![Bahagian Pulang: ketinggian pulang 30 m, kelajuan pulang 0, berlegar di home 5 saat dan kelajuan mendarat 0.5 m/s](https://docs.uavmatrix.com/ms/img/mavcraft/settings/safety-return.webp)

- **Ketinggian pulang:** kenderaan naik ke ketinggian ini sebelum terbang pulang. Tetapkannya lebih tinggi daripada setiap pokok, tiang dan bangunan di sekeliling anda.
- **Kelajuan pulang:** 0 menggunakan kelajuan biasa kenderaan.
- **Berlegar di home:** berapa lama ia menunggu di atas titik asal sebelum mendarat.
- **Kelajuan mendarat:** kelajuan untuk bahagian akhir pendaratan.

## Pagar geo

![Bahagian Pagar geo: Pagar dihidupkan, ketinggian maksimum 100 m, jejari 300 m dan tindakan pagar RTL atau Mendarat](https://docs.uavmatrix.com/ms/img/mavcraft/settings/safety-fence.webp)

Had yang menyebabkan kenderaan berpatah balik.

- **Pagar:** dihidupkan atau dimatikan.
- **Ketinggian maksimum** dan **Jejari:** diukur dari titik asal.
- **Tindakan pagar:** apa yang berlaku apabila ia sampai ke situ.

Untuk melukis kawasan kekal-dalam dan larangan-masuk pada peta, gunakan tab **Pagar** dalam [Rancang](https://docs.uavmatrix.com/ms/mavcraft/plan/).

## Offboard (PX4)

![Bahagian Offboard pada kenderaan PX4: Tindakan kehilangan Offboard mod Position](https://docs.uavmatrix.com/ms/img/mavcraft/settings/px4-offboard.webp)

Apa yang dilakukan kenderaan PX4 apabila komputer pendamping yang menerbangkannya dalam mod Offboard menjadi senyap.

## Autopilot lain

Sesetengah pengawal penerbangan melaporkan diri mereka sebagai ArduPilot atau PX4 tetapi menggunakan nama parameter sendiri. MavCraft kemudian menyenaraikan parameter yang kelihatan berkaitan keselamatan. Baca manual pengawal penerbangan sebelum anda menukarnya.

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/safety/
