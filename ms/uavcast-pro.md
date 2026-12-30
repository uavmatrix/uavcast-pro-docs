# UAVcast-Pro

> Rujukan untuk antara muka web UAVcast-Pro: papan pemuka, pengawal penerbangan, peta penerbangan, stesen darat, kamera, modem, VPN, pemasangan Fleet Manager, pengguna dan tetapan.

Bahagian ini menerangkan setiap halaman antara muka web UAVcast-Pro, mengikut susunan bar sisi aplikasi. Setiap halaman memberitahu anda apa fungsi skrin itu, cara menyediakannya, dan menyenaraikan setiap tetapan dengan nilai lalainya. Baharu dalam UAVcast-Pro? Mulakan dengan [Permulaan pantas](https://docs.uavmatrix.com/ms/get-started/quick-start/).

## Operasi

[Papan pemukaKesihatan pengawal penerbangan, GPS, pautan, video dan kuasa dalam sekali pandang.](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/)[Strim DataPapan pemuka langsung tersuai untuk sebarang nilai MAVLink atau sensor.](https://docs.uavmatrix.com/ms/uavcast-pro/data-streams/)[Pengawal penerbanganPautan USB atau UART dengan pengesanan port dan kadar baud automatik, NTRIP/RTK dan penyuntik.](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/)[Peta PenerbanganPeta langsung, HUD kokpit, ARM/nyahARM, mod, misi, radio, pemeriksa dan analisis log.](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/)[Stesen darat dan videoDestinasi, serta langkah demi langkah untuk Mission Planner, QGroundControl, GStreamer, Android dan VLC.](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/)

## Sambungan

[ModemModem 4G/LTE HiLink dan tradisional dengan APN automatik.](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/)[Rangkaian Peribadi Maya (VPN)Rangkaian Tailscale atau ZeroTier anda sendiri, supaya telemetri dan video berfungsi melalui 4G.](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/)[DNS DinamikPastikan nama hos sentiasa menunjuk kepada IP awam drone.](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/dynamic-dns/)[RangkaianAntara muka dan keutamaan Wi-Fi berbanding modem.](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/networks/)

## Media

[Tetapan kameraKamera CSI dan USB, resolusi, kadar bit, H.264 kependaman rendah melalui UDP.](https://docs.uavmatrix.com/ms/uavcast-pro/camera/)[Dua kameraPertukaran saluran RC atau strim dua.](https://docs.uavmatrix.com/ms/uavcast-pro/camera/multi-camera/)[AudioAudio mikrofon dalam pratonton dan ke stesen darat.](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/)[RakamanRakaman video dan telemetri pada drone dengan semakan penerbangan.](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/)

## Pengurusan

[Pengurusan FleetPasangkan drone dengan UAVmatrix Fleet Manager.](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/)[PenggunaLog masuk pentadbir dan pengguna baca sahaja.](https://docs.uavmatrix.com/ms/uavcast-pro/users/)[AplikasiPort, bahasa, log untuk sokongan, sandaran dan pemulihan pangkalan data.](https://docs.uavmatrix.com/ms/uavcast-pro/application-settings/)

## Port sekali pandang

| Port | Arah | Digunakan untuk |
| --- | --- | --- |
| TCP 80 | Pelayar → drone | Antara muka web (boleh diubah) dan penyuntik HTTP |
| UDP 14550 | Drone → stesen darat | Telemetri MAVLink (bagi setiap destinasi, boleh diubah) |
| UDP 5600 | Drone → stesen darat | Video, kamera 1 (bagi setiap destinasi, boleh diubah) |
| UDP 5601 | Drone → stesen darat | Video, kamera 2 dengan strim dua (Port Video + 1 secara lalai) |
| UDP 5602 | Drone → stesen darat | Audio (Port Video + 2) |
| TCP 8889, UDP 8189 | Pelayar → drone | Pratonton langsung (isyarat dan media WebRTC) |
| TCP 8883 | Drone → Fleet Manager | Sambungan Fleet Manager (MQTT melalui TLS) |
| TCP 2101 | Drone → pelayan NTRIP | Pembetulan RTK (port pelayan) |
| UDP 14600 | Sensor → drone | Penyuntik UDP (lalai, boleh diubah) |

Source: https://docs.uavmatrix.com/ms/uavcast-pro/
