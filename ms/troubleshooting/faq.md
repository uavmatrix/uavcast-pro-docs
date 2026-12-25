# Soalan lazim

> Jawapan ringkas tentang perkakasan, modem LTE, stesen darat, port, penggunaan luar talian, lesen, kemas kini, rakaman dan pemasangan Fleet Manager bagi UAVcast-Pro.

## Perkakasan dan persediaan

### Adakah saya perlukan modem LTE?

Tidak. UAVcast-Pro berfungsi melalui mana-mana sambungan IP: 4G/LTE, Wi-Fi atau Ethernet. Modem membolehkan anda terbang di luar jarak Wi-Fi. Ramai juruterbang menguji dengan Wi-Fi dan beralih kepada modem sebelum terbang dengan **Rangkaian → Keutamaan Rangkaian → Keutamaan Modem (Mod Luar)**.

### Komputer mana yang boleh menjalankan UAVcast-Pro?

Mana-mana papan Linux atau PC 64-bit pada arm64 atau amd64 yang menjalankan Raspberry Pi OS, Debian atau Ubuntu: Raspberry Pi Zero 2 W, 3, 4 dan 5, NVIDIA Jetson, Orange Pi dan PC mini x86. Raspberry Pi 4 atau 5 ialah pilihan yang selesa untuk video. Lihat [Perkakasan yang disokong](https://docs.uavmatrix.com/ms/reference/supported-hardware/).

### Pengawal penerbangan mana yang disokong?

Mana-mana pengawal penerbangan yang bercakap MAVLink melalui USB atau port TELEM: ArduPilot (Copter, Plane, Rover, VTOL dan jenis kenderaan lain) dan PX4, pada papan keluarga Pixhawk dan Cube, Matek dan yang serupa. Telemetri, video dan penghalaan ke stesen darat berfungsi dengan mana-mana daripadanya. Butang mod penerbangan dalam Peta Penerbangan dan dalam Fleet Manager menggunakan nama mod ArduPilot; dengan PX4, tukar mod dari stesen darat anda.

### Bolehkah saya bersambung melalui port USB pengawal penerbangan?

Boleh, dan ia pilihan yang paling mudah: palamkan sahaja dan biarkan **Port** pada **Automatik**. Gunakan kabel pendek yang membawa data. Lihat [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/) jika ia tidak dijumpai.

## Stesen darat dan rangkaian

### Stesen darat mana yang berfungsi?

Mana-mana perisian yang menerima MAVLink melalui UDP, termasuk QGroundControl, Mission Planner dan MAVProxy. Video ialah H.264 melalui RTP/UDP, yang QGroundControl dan Mission Planner mainkan secara terus. GStreamer dan VLC juga berfungsi: lihat [Stesen darat dan video](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/).

### Bolehkah beberapa stesen darat menonton serentak?

Boleh. Tambah satu destinasi bagi setiap komputer di bawah **Stesen Darat**, masing-masing dengan suis sendiri untuk video dan telemetri. Gunakan **Baca sahaja** untuk stesen yang hanya perlu menonton. Lihat [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/).

### Port mana yang digunakan oleh UAVcast-Pro?

Secara lalai telemetri dihantar ke UDP **14550** dan video ke UDP **5600** pada setiap stesen darat; kamera kedua menggunakan port video + 1, dan audio port video + 2. Antara muka web berada pada port **80**. Senarai lengkap ada dalam [Rujukan port dan protokol](https://docs.uavmatrix.com/ms/reference/ports-and-protocols/).

### Adakah saya perlukan port forwarding pada penghala saya?

Tidak. Melalui 4G, letakkan drone dan stesen darat pada VPN yang sama: VPN Fleet Manager (disertakan dengan lesen anda), atau rangkaian Tailscale atau ZeroTier anda sendiri. Drone menghantar telemetri dan video ke alamat VPN stesen darat. Lihat [Terbang melepasi jarak penglihatan melalui 4G](https://docs.uavmatrix.com/ms/guides/bvlos-4g/).

### Bolehkah saya masih bersambung melalui TCP 5760?

Tidak. Sejak v6.5.0, TCP 5760 ditutup supaya hanya stesen darat yang anda tambah menerima data. Tambah komputer anda sebagai destinasi dan gunakan UDP.

### Adakah ia berfungsi tanpa internet?

Ya. Sambungan pengawal penerbangan, telemetri dan video bermula sejak kuasa dihidupkan tanpa menunggu internet, jadi rangkaian Wi-Fi tempatan atau pautan radio juga berfungsi. Pengaktifan lesen memerlukan internet sekali sahaja. Selepas itu, kegagalan semakan lesen kerana sambungan terputus tidak melumpuhkan peranti.

## Lesen dan akaun

> Anda memerlukan lesen UAVcast-Pro untuk mengaktifkan dron. Beli satu dalam kedai UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/ms/checkout) · [Lihat pelan dan harga](https://uavmatrix.com/ms/products)

### Lesen saya tidak akan diaktifkan. Apa yang perlu saya buat?

Lihat [Lesen tidak akan diaktifkan](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/). Punca biasa ialah kunci yang salah taip, tiada slot peranti kosong, atau tiada internet pada peranti.

### Apa yang berlaku apabila lesen saya tamat tempoh?

UAVcast-Pro dikunci: antara muka web hanya membuka **Aplikasi**, dan telemetri, video serta perkhidmatan lain berhenti sehingga anda memperbaharuinya. Perbaharui di kedai sebelum tarikh tamat tempoh, kemudian sahkan kunci pada drone. Lihat [Apabila lesen tamat tempoh](https://docs.uavmatrix.com/ms/get-started/license-activation/#when-a-license-expires).

### Adakah Fleet Manager disertakan dengan lesen saya?

Ya. Fleet Manager, termasuk VPN-nya, disertakan dengan lesen UAVcast-Pro anda tanpa kos tambahan.

### Saya menggantikan kad SD. Adakah saya perlukan lesen baharu?

Tidak, tetapi peranti itu dikira sebagai peranti baharu dan mengambil satu slot. Nyahdaftarkan entri lama di bawah **Aplikasi → Pengurus Lesen → Peranti Diaktifkan**.

### Adakah Fleet Manager produk yang berasingan?

Fleet Manager ialah papan pemuka web UAVmatrix untuk menguruskan banyak drone di [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Ia disertakan dengan lesen UAVcast-Pro anda. Anda log masuk dengan akaun uavmatrix.com anda, dan setiap drone yang anda pasangkan memerlukan lesen UAVcast-Pro yang aktif dan dimiliki oleh ahli organisasi anda. Lihat [Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/).

### Bagaimana saya memasangkan drone dengan Fleet Manager?

Dalam UAVcast-Pro, buka **Pengurusan Fleet** dan tekan **Sambung ke Fleet Manager**. Masukkan kod 8 digit dalam Fleet Manager di bawah **Armada → Pasangkan peranti** dalam masa 5 minit. Lihat [Pasangkan UAV pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/) dan, jika ia gagal, [Kod pemasangan tidak sah atau tamat tempoh](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/).

## Kemas kini dan data

### Bagaimana saya mengemas kini UAVcast-Pro?

Pergi ke **Aplikasi → Kemas Kini Aplikasi**, pilih versi dalam **Pilih versi untuk dikemas kini** dan tekan **Kemas kini sekarang**. Jika kad memaparkan **Mulakan Semula Tertunda**, tekan **Mulakan semula sekarang**. Anda juga boleh menjalankan pemasang sekali lagi.

### Bolehkah saya mengimport tetapan dari v4 atau v5?

Tidak. v6 menggunakan pangkalan data baharu, jadi sediakan semula selepas pemasangan baharu. Dalam v6, gunakan **Aplikasi → Pangkalan data → Sandarkan Pangkalan Data** dan **Pulihkan Pangkalan Data** untuk memindahkan tetapan antara pemasangan.

### Bolehkah UAVcast-Pro merakam video?

Boleh, sejak v6.5.1. Ia merakam kamera 1 dan 2 dari peta penerbangan, atau secara automatik semasa drone diarmkan, bersama log telemetri. Lihat [Rakam penerbangan dan semak semulanya](https://docs.uavmatrix.com/ms/guides/recording-flight-review/).

### Di mana UAVcast-Pro menyimpan failnya?

Di bawah `/opt/uavcast-pro`: pangkalan data `uavcast.db`, `logs/`, `recordings/` dan `missions/`. Lihat [Perkhidmatan dan fail](https://docs.uavmatrix.com/ms/reference/services-and-files/).

### Saya terlupa kata laluan pentadbir.

Tiada tetapan semula kata laluan dalam antara muka web. Pentadbir lain boleh memadam pengguna anda di bawah **Pengguna** dan mencipta semula. Jika anda satu-satunya pentadbir, pemulihan bukan layan diri: hubungi **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dengan butiran yang disenaraikan dalam [Lupa kata laluan pentadbir](https://docs.uavmatrix.com/ms/uavcast-pro/users/#forgot-the-admin-password).

### Di mana saya mendapat bantuan?

Kumpulkan log seperti yang diterangkan dalam [Kumpul log untuk sokongan](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dan e-mel **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, atau tanya dalam [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/ms/troubleshooting/faq/
