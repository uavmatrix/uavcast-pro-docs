# Tegangan rendah dan throttling

> UAVcast-Pro memperingatkan Tegangan terlalu rendah atau Diperlambat? Ukur catu daya untuk Pi, modem, dan kamera, perbaiki kabel tipis dan pendinginan, serta hentikan reset.

Baris **Catu daya** di dasbor menampilkan peringatan, modem terputus, link flight controller reset, atau Pi mulai ulang saat terbang. Pada drone, catu daya yang kurang kapasitas menyebabkan lebih banyak gangguan aneh daripada pengaturan perangkat lunak apa pun.

![Kartu status dasbor dengan baris Catu daya di bawah Sistem, bertuliskan Stabil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Dashboard → kartu status. Baris Catu daya berada di bawah Sistem; di sini bertuliskan Stabil. Peringatan menggantikan teks ini, seperti tercantum di bawah.*

| Baris Catu daya | Artinya |
| --- | --- |
| **Stabil** | Tidak ada tegangan rendah atau throttling sejak boot |
| **Tegangan terlalu rendah - gunakan catu daya yang lebih kuat** | Tegangan catu daya berada di bawah kebutuhan Pi saat ini |
| **Tegangan turun sejak dinyalakan** | Terjadi sebelumnya, misalnya saat modem terhubung atau motor mulai berputar kencang |
| **Diperlambat (panas atau daya)** | CPU berjalan lebih lambat untuk melindungi diri dari panas atau tegangan rendah |

Pembacaannya berasal dari firmware Raspberry Pi, sehingga hanya tersedia di Raspberry Pi.

## Cek 1: Ukur catu daya untuk semua yang terhubung

Pi memberi daya modem dan kamera USB lewat port USB-nya. Modem menarik arus puncaknya saat terhubung dan saat sinyal lemah.

1. Gunakan BEC atau regulator 5 V yang peringkatnya jauh di atas total arus Pi, modem, kamera, dan apa pun lain pada rel yang sama. Spesifikasi resmi catu daya Raspberry Pi mencantumkan kebutuhan tiap model.
2. Jangan pernah memberi daya Pi dari port TELEM atau USB flight controller.
3. Jika modem menarik lebih banyak daripada yang bisa dilewatkan Pi, beri daya modem langsung dari regulator, lewat hub USB ber-daya, atau kabel USB dengan daya terpisah.

## Cek 2: Kabel dan konektor

Kabel tipis atau panjang kehilangan tegangan di bawah beban. Gunakan kabel daya yang pendek dan tebal, serta kabel USB yang baik untuk modem. Kabel yang cukup untuk pengisi daya ponsel tetap bisa menyebabkan tegangan rendah pada arus puncak.

## Cek 3: Panas

**Suhu** di bawah **Informasi sistem** menampilkan suhu CPU. Pi yang menjalankan encoding video di dalam airframe tertutup yang terkena matahari akan panas. Pasang heat sink atau kipas kecil, dan beri aliran udara di kotak Pi. Pi 5 memerlukan pendingin aktif untuk encoding berkelanjutan.

## Cek 4: Periksa setelah perbaikan

**Tegangan turun sejak dinyalakan** tetap tampil sampai boot berikutnya. Mulai ulang, jalankan misi khas di bangku uji (modem terhubung, kamera mengirim stream), dan pastikan baris tetap **Stabil**.

## Masih melihat peringatan?

Unduhan log berisi peristiwa daya dan USB dari kernel di `diagnostics.txt`. [Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dan kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** beserta foto kabel daya Anda.

Terkait: [Persyaratan perangkat keras](https://docs.uavmatrix.com/id/get-started/hardware-requirements/) · [Dasbor](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/id/troubleshooting/undervoltage-and-throttling/
