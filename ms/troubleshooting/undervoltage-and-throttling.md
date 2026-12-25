# Voltan rendah dan CPU diperlahankan

> UAVcast-Pro memberi amaran Voltan terlalu rendah atau Diperlahankan? Ukur bekalan kuasa untuk Pi, modem dan kamera, betulkan kabel nipis dan penyejukan, dan hentikan tetapan semula.

Baris **Bekalan kuasa** pada papan pemuka memaparkan amaran, modem terputus, sambungan pengawal penerbangan ditetapkan semula, atau Pi but semula semasa terbang. Pada drone, bekalan kuasa yang kecil menyebabkan lebih banyak kerosakan pelik berbanding mana-mana tetapan perisian.

![Kad status papan pemuka dengan baris Bekalan kuasa di bawah Sistem, memaparkan Stabil](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard--status-card.webp)

*Papan pemuka → kad status. Baris Bekalan kuasa berada di bawah Sistem; di sini ia memaparkan Stabil. Amaran menggantikan teks itu, seperti disenaraikan di bawah.*

| Baris Bekalan kuasa | Maksud |
| --- | --- |
| **Stabil** | Tiada voltan rendah atau throttling sejak but |
| **Voltan terlalu rendah - gunakan bekalan kuasa yang lebih kuat** | Voltan bekalan berada di bawah apa yang diperlukan Pi pada masa ini |
| **Voltan jatuh sejak permulaan** | Ia berlaku lebih awal, contohnya apabila modem bersambung atau motor dihidupkan |
| **Diperlahankan (haba atau kuasa)** | CPU berjalan lebih perlahan untuk melindungi dirinya daripada haba atau voltan rendah |

Bacaan ini datang daripada perisian tegar Raspberry Pi, jadi ia hanya tersedia pada Raspberry Pi.

## Semakan 1: Ukur bekalan kuasa untuk semua yang dibekalkannya

Pi membekalkan kuasa kepada modem dan kamera USB melalui port USBnya. Modem 4G menarik arus puncaknya apabila ia bersambung dan apabila isyarat lemah.

1. Gunakan BEC atau pengatur 5 V yang berkadar jauh melebihi jumlah arus Pi, modem, kamera dan apa-apa lagi pada rel yang sama. Spesifikasi bekalan kuasa rasmi Raspberry Pi menyenaraikan keperluan setiap model.
2. Jangan sekali-kali kuasakan Pi dari port TELEM atau USB pengawal penerbangan.
3. Jika modem menarik lebih daripada yang dapat dilalukan Pi, kuasakan modem terus dari pengatur itu, melalui hab USB berkuasa atau kabel USB dengan kuasa berasingan.

## Semakan 2: Kabel dan penyambung

Kabel yang nipis atau panjang kehilangan voltan di bawah beban. Gunakan wayar kuasa yang pendek dan tebal serta kabel USB yang baik untuk modem. Kabel yang sesuai untuk pengecas telefon masih boleh menyebabkan voltan rendah pada arus puncak.

## Semakan 3: Haba

**Suhu** di bawah **Maklumat Sistem** menunjukkan suhu CPU. Pi yang menjalankan pengekodan video di dalam bingkai drone tertutup di bawah matahari akan menjadi panas. Tambah pendingin haba atau kipas kecil, dan beri aliran udara pada perumah. Pi 5 memerlukan penyejukan aktif untuk pengekodan berterusan.

## Semakan 4: Semak selepas pembetulan

**Voltan jatuh sejak permulaan** kekal sehingga but seterusnya. But semula, jalankan misi biasa di bangku ujian (modem bersambung, kamera distrim), dan sahkan baris kekal **Stabil**.

## Masih ada amaran?

Muat turun log menyertakan peristiwa kuasa dan USB daripada kernel dalam `diagnostics.txt`. [Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)** bersama gambar pendawaian kuasa anda.

Berkaitan: [Keperluan perkakasan](https://docs.uavmatrix.com/ms/get-started/hardware-requirements/) · [Papan pemuka](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/undervoltage-and-throttling/
