# Penyelesaian masalah

> Betulkan tiada video, tiada heartbeat MAVLink, masalah modem dan VPN, ralat lesen dan pemasangan Fleet Manager. Mulakan daripada apa yang anda lihat dan ikut semakan.

Mulakan daripada simptom. Setiap halaman di bawah menyenaraikan punca yang mungkin mengikut urutan ia biasanya berlaku di lapangan, dengan semakan bernombor yang menggunakan label tepat daripada antara muka UAVcast-Pro dan Fleet Manager.

> **Semak papan pemuka dahulu**
>
> Buka **Papan pemuka** dalam UAVcast-Pro. Kad status meringkaskan drone dalam satu baris (**Semua sistem normal**, atau bilangan masalah dan amaran) dan mempunyai baris bagi **Pengawal penerbangan**, **Stesen darat**, **Selular**, **VPN**, **Pembetulan RTK**, **Video** dan **Bekalan kuasa**. Baris merah pertama biasanya tempat untuk mula.

![Papan pemuka UAVcast-Pro dengan kad status menunjukkan 2 masalah: GPS tiada kunci dan VPN tidak bersambung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Papan pemuka → kad status. Baris yang bermasalah bertukar merah dan dikira dalam lencana masalah; di sini GPS (tiada kunci) dan VPN (Tidak bersambung).*

## Padankan simptom anda

| Apa yang anda lihat | Punca yang mungkin | Pergi ke |
| --- | --- | --- |
| Telemetri berfungsi, tetapi kawasan video dalam QGroundControl atau Mission Planner hitam | **Dayakan Video** dimatikan untuk stesen darat itu, IP salah, atau tembok api | [Tiada video dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/) |
| Video beku, kesan kelabu atau lewat beberapa saat di belakang | Kadar bit terlalu tinggi untuk pautan, atau bingkai kunci terlalu jauh | [Video tersekat atau lewat](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/) |
| Halaman Pengawal penerbangan memaparkan **Tiada heartbeat**, **Menunggu peranti** atau **Mengesan kadar baud** | Kabel, pendawaian, port atau kadar baud | [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/) |
| UAVcast-Pro memaparkan pengawal penerbangan sebagai **Bersambung**, tetapi GCS masih menunggu | Telemetri tidak dihantar ke GCS, atau GCS tidak mendengar | [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/) |
| **Tiada kamera tersedia** dalam **Pilih Kamera** | Tindanan kamera CSI hilang, kabel pita, atau kamera USB tidak dikesan | [Kamera tidak dikesan](https://docs.uavmatrix.com/ms/troubleshooting/camera-not-detected/) |
| **Kunci lesen tidak sah**, **Had pengaktifan telah dicapai** atau **Pengaktifan lesen gagal** | Kunci salah, tiada slot peranti kosong, atau tiada internet | [Lesen tidak akan diaktifkan](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/) |
| Modem menunjukkan isyarat dan pengendali, tetapi tiada apa yang dimuatkan | APN, keutamaan rangkaian atau data SIM | [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/) |
| Pelayar tidak dapat mencapai `http://<device-ip>/` selepas pemasangan | Alamat salah, perkhidmatan tidak berjalan, atau port ditukar | [Antara muka web tidak dibuka](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/) |
| Pemasang berhenti dengan ralat | OS 32-bit, tiada internet, atau ruang cakera rendah | [Pemasangan gagal](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/) |
| ZeroTier atau Tailscale berkata bersambung, tetapi anda tidak dapat ping atau membuka drone | Ahli tidak dibenarkan, rangkaian salah, atau GCS tidak pada VPN | [VPN bersambung tetapi tidak dapat mencapai drone](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/) |
| Status NTRIP bukan **Menstrim pembetulan**, atau kunci tidak pernah sampai ke **RTK tetap** | Tetapan pengagih, GGA, atau penerima yang tidak boleh RTK | [Pembetulan RTK tidak sampai](https://docs.uavmatrix.com/ms/troubleshooting/rtk-corrections-not-arriving/) |
| **Voltan terlalu rendah - gunakan bekalan kuasa yang lebih kuat** atau **Diperlahankan (haba atau kuasa)** | Bekalan kuasa atau kabel yang lemah, terlalu panas | [Voltan rendah dan CPU diperlahankan](https://docs.uavmatrix.com/ms/troubleshooting/undervoltage-and-throttling/) |
| Drone **Luar talian** dalam Fleet Manager | Drone tiada internet, port MQTT disekat, atau perlu dipasangkan semula | [Drone luar talian dalam Fleet Manager](https://docs.uavmatrix.com/ms/troubleshooting/drone-offline-fleet-manager/) |
| **Kod pemasangan tidak sah**, **Kod pemasangan ini telah tamat tempoh** atau **Lesen tidak dimiliki oleh mana-mana ahli organisasi ini** | Kod salah taip atau terlalu lama, atau lesen dimiliki oleh seseorang di luar organisasi | [Kod pemasangan tidak sah atau tamat tempoh](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/) |

## Masih buntu?

1. [Kumpul fail log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/). Muat turun itu menyertakan gambar keadaan `diagnostics.txt` tetapan dan perkakasan anda, jadi sokongan tidak perlu bertanya.
2. Hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dengan versi UAVcast-Pro anda, perkakasan yang anda guna dan apa yang sudah anda cuba. Anda juga boleh bertanya dalam [Discord UAVmatrix](https://discord.gg/xwqMTXh).

Jawapan ringkas untuk soalan lazim ada dalam [Soalan lazim](https://docs.uavmatrix.com/ms/troubleshooting/faq/).

Source: https://docs.uavmatrix.com/ms/troubleshooting/
