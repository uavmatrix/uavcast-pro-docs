# Apa itu UAVcast-Pro?

> UAVcast-Pro menukar Raspberry Pi atau komputer Linux pada drone kepada pautan 4G/LTE untuk telemetri MAVLink dan video H.264. Lihat cara ia berfungsi bersama Fleet Manager.

UAVcast-Pro ialah perisian untuk komputer pendamping pada drone anda, biasanya Raspberry Pi. Ia membaca MAVLink daripada mana-mana pengawal penerbangan MAVLink (ArduPilot atau PX4), menghantar strim video H.264 daripada satu atau dua kamera, dan menghantar kedua-duanya ke stesen kawalan darat anda melalui Wi-Fi, Ethernet atau modem 4G/LTE. Penyediaan dan pemantauan dilakukan dari antara muka web yang berjalan pada drone.

UAVmatrix Fleet Manager ialah papan pemuka awan yang melengkapkannya. Pasangkan drone yang menjalankan UAVcast-Pro dengan Fleet Manager dan anda boleh melihat seluruh armada pada satu peta, membuka terminal jauh, merancang misi dan menghalakan video serta telemetri ke stesen darat tanpa port forwarding. Fleet Manager disertakan dengan setiap lesen UAVcast-Pro.

## Cara bahagian-bahagiannya bersambung

```text
 Pengawal penerbangan ──USB/UART──► Komputer pendamping yang menjalankan UAVcast-Pro
 (ArduPilot, PX4)                  │  Penghala MAVLink, pelayan kamera, modem,
 Kamera(s) ──CSI/USB────────────►  │  VPN, klien NTRIP, perakam, UI web
                                   │
                                   ├── UDP 14550 (telemetri) ─┐
                                   ├── UDP 5600  (video)    ──┼─► Mission Planner / QGroundControl
                                   │                          │   melalui LAN, VPN atau 4G
                                   └── MQTT/TLS 8883 ─────────┴─► Fleet Manager (pilihan)
```

- **Pada drone**: UAVcast-Pro menguruskan port bersiri pengawal penerbangan dan menghantar MAVLink ke setiap stesen darat yang anda tambahkan. Pelayan kamera mengekod H.264 dan menghantar RTP melalui UDP ke stesen darat yang sama. Tiada apa-apa yang mendengar sambungan telemetri masuk melainkan anda menambahkannya.
- **Antara drone dan stesen darat**: dalam rangkaian tempatan, IP stesen darat sudah memadai. Melalui 4G drone tidak mempunyai alamat awam, jadi kedua-dua hujung diletakkan pada VPN. [VPN Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/), yang disertakan dengan setiap lesen, melakukannya untuk anda; UAVcast-Pro juga boleh menyertai rangkaian Tailscale atau ZeroTier anda sendiri.
- **Di awan**: apabila dipasangkan, drone mengekalkan sambungan MQTT keluar yang disahkan dengan sijil kepada Fleet Manager. Lihat [Pasangkan drone dengan Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/).

## Apa yang boleh anda lakukan dengannya

| Bahagian | Fungsi | Halaman |
| --- | --- | --- |
| Telemetri | Mengesan port dan kadar baud pengawal penerbangan secara automatik, menghalakan MAVLink ke sebarang bilangan stesen darat, destinasi baca sahaja secara pilihan | [Pengawal penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/), [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) |
| Video | Kamera CSI dan USB Raspberry Pi, dua kamera dengan pertukaran RC atau strim dua, audio, pipeline GStreamer tersuai | [Kamera dan video](https://docs.uavmatrix.com/ms/uavcast-pro/camera/) |
| Rakaman | Merakam video dan telemetri setiap penerbangan pada drone, dengan pemain semakan penerbangan | [Rakaman](https://docs.uavmatrix.com/ms/uavcast-pro/camera/recordings/) |
| Peta penerbangan | Peta langsung, HUD kokpit, ARM/nyahdiarmkan, RTL dan loiter, perancang misi, pemeriksa MAVLink, analisis log | [Peta penerbangan](https://docs.uavmatrix.com/ms/uavcast-pro/flight-map/) |
| Sambungan | Modem 4G/LTE dengan APN automatik, VPN Fleet Manager atau rangkaian Tailscale atau ZeroTier anda sendiri, DNS dinamik, keutamaan antara Wi-Fi dan modem | [Sambungan](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/) |
| RTK | Klien NTRIP yang menghantar pembetulan RTCM3 ke pengawal penerbangan | [NTRIP / RTK](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/ntrip-rtk/) |
| Data tersuai | Hantar nilai sensor dan skrip ke dalam MAVLink dan papar dalam carta | [Penyuntik](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/), [Strim data](https://docs.uavmatrix.com/ms/uavcast-pro/data-streams/) |

## Apa yang anda perlukan

- Komputer pendamping Linux 64-bit (arm64 atau amd64). Raspberry Pi 3, 4, 5 dan Zero 2 W ialah pilihan yang biasa; PC mini x86 juga boleh digunakan, dan NVIDIA Jetson, Orange Pi serta papan arm64 lain daripada UAVcast-Pro 6.5.3. Lihat [Keperluan perkakasan](https://docs.uavmatrix.com/ms/get-started/hardware-requirements/).
- Pengawal penerbangan MAVLink: ArduPilot atau PX4. Butang mod penerbangan mengikut nama mod ArduPilot.
- Lesen UAVcast-Pro daripada [kedai UAVmatrix](https://uavmatrix.com/products/). Lihat [Lesen dan pengaktifan](https://docs.uavmatrix.com/ms/get-started/license-activation/).
- Untuk penerbangan di luar jarak Wi-Fi: modem 4G/LTE dan kad SIM data.

## Langkah seterusnya

[Permulaan pantasDari Raspberry Pi baharu hingga telemetri dan video dalam Mission Planner atau QGroundControl.](https://docs.uavmatrix.com/ms/get-started/quick-start/)[Pasang UAVcast-ProSatu arahan pada Raspberry Pi OS, Debian atau Ubuntu (arm64 dan amd64).](https://docs.uavmatrix.com/ms/get-started/installation/)[Aktifkan lesen andaAktifkan pada peranti, semak slot peranti dan pindahkan lesen ke perkakasan baharu.](https://docs.uavmatrix.com/ms/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ms/get-started/overview/
