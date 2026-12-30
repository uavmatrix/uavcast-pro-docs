# Tetapan aplikasi, log dan sandaran

> Tukar port dan bahasa antara muka web UAVcast-Pro, muat turun log untuk sokongan dengan mod debug, serta buat sandaran, pulihkan atau tetapkan semula pangkalan data tetapan dari halaman Aplikasi.

Halaman **Aplikasi** memuatkan semua perkara tentang UAVcast-Pro itu sendiri: lesen, kemas kini, tetapan antara muka, muat turun log dan pangkalan data tetapan. Hanya pentadbir yang boleh melihatnya, dan ini satu-satunya halaman yang boleh dibuka sebelum peranti diberi lesen. Buka **Pengurusan → Aplikasi**.

![Halaman Aplikasi dengan Pengurus Lesen dan Kemas Kini Aplikasi di sebelah kiri, dan kad Tetapan, Pengelogan serta Pangkalan data di sebelah kanan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Pengurusan → Aplikasi.*

| Kad | Dibincangkan dalam |
| --- | --- |
| **Pengurus Lesen** | [Lesen dan pengaktifan](https://docs.uavmatrix.com/ms/get-started/license-activation/) |
| **Kemas Kini Aplikasi** | [Kemas kini UAVcast-Pro](https://docs.uavmatrix.com/ms/get-started/updating/) |
| **Tetapan**, **Pengelogan**, **Pangkalan data** | Halaman ini |

## Tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Ikuti Lawatan** |  |  | Memulakan semula lawatan berpandu antara muka. |
| **Tema Gelap** | Hidup | Hidup, mati | Disimpan bagi setiap pelayar. Juga ada dalam suis tema di bar atas. |
| **Port pelayan** | `80` | 1–65535 | Port antara muka web. Lihat di bawah. |
| **Bahasa** | Bahasa pelayar, atau English jika tidak ada | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Juga ada dalam menu pengguna di bahagian bawah bar sisi. |

### Tukar port antara muka web

1. Masukkan port baharu dalam **Port pelayan**.
2. Pilih **Hantar dan mulakan semula pelayan**. Dialog akan memaparkan **URL baharu**, contohnya `http://192.168.1.50:8080`.
3. Tunggu beberapa saat dan buka URL baharu itu.

Penanda halaman dan pautan ke alamat lama tidak lagi berfungsi. Port yang ditukar memaparkan amaran *Port pelayan telah ditukar daripada port lalai 80.* Bermula UAVcast-Pro 6.5.3, port itu kekal apabila anda mengemas kini; versi yang lebih lama menetapkannya semula kepada 80.

## Pengelogan

UAVcast-Pro mencatat log bagi setiap perkhidmatan secara berasingan. Muat turun log apabila ada masalah dan hantarkannya kepada sokongan.

1. Hidupkan **Mod Debug** untuk maklumat yang lebih terperinci. Ulang semula masalah itu.
2. Dalam **Pilih log untuk dimuat turun**, kekalkan **Semua Log** atau pilih satu perkhidmatan.
3. Dalam **Pilih julat masa**, pilih tempoh yang meliputi masalah itu (**10 minit terakhir** hingga **Sepanjang masa**).
4. Pilih **Muat turun**. Hasilnya ialah fail zip.
5. E-mel fail itu kepada [support@uavmatrix.com](mailto:support@uavmatrix.com) dengan penerangan ringkas tentang apa yang berlaku. Selepas itu, matikan **Mod Debug** semula.

Muat turun itu mengandungi salinan `diagnostics.txt` (tetapan, port bersiri, peristiwa kuasa dan USB) yang mempercepatkan sokongan.

| Log | Meliputi |
| --- | --- |
| **Pengurus Mavlink**, **Penerbit Mavlink** | Pautan pengawal penerbangan, penghalaan ke stesen darat |
| **Pelayan Kamera**, **Pengesan Kamera** | Pipeline video, pengesanan kamera |
| **Pengurus Modem**, **Pengesan Modem** | Sambungan modem, percubaan APN |
| **Pengurus VPN** | ZeroTier dan Tailscale |
| **Klien NTRIP** | Pembetulan RTK |
| **Pengurus DNS** | Kemas kini DNS Dinamik |
| **Pengurus Lesen** | Pengaktifan dan semakan lesen setiap 4 jam |
| **Pengemas Kini Aplikasi**, **Pemasang Aplikasi** | Kemas kini dan pemasangan |
| **Pelayan API Backend** | API dalaman |

**Buang Semua Log** memadam semua fail log. Tindakan ini tidak boleh dibatalkan, jadi lakukannya sebelum mengulang semula masalah jika anda mahukan log yang bersih. Pada drone, log disimpan dalam `/opt/uavcast-pro/logs`.

Setiap halaman juga mempunyai konsol **Log Tindakan** yang memaparkan log langsung bagi perkhidmatan halaman itu.

## Pangkalan data

Semua tetapan (stesen darat, pengawal penerbangan, kamera, modem, VPN, NTRIP, pengguna, papan pemuka, penyuntik, data lesen) disimpan dalam satu pangkalan data SQLite, `/opt/uavcast-pro/uavcast.db`.

| Tindakan | Fungsi |
| --- | --- |
| **Sandarkan Pangkalan Data** | Memuat turun pangkalan data sebagai `uavcast_backup.db`. |
| **Pulihkan Pangkalan Data** | Memuat naik sandaran `.db` dan menggantikan tetapan semasa, termasuk pengguna. |
| **Tetapkan Semula Pangkalan Data** | Menetapkan semula tetapan stesen darat, pengawal penerbangan, kamera, VPN dan DNS Dinamik kepada nilai lalai. Pengguna, lesen, modem, NTRIP, tetapan rakaman, papan pemuka, penyuntik dan pemasangan Fleet Manager dikekalkan. Tidak boleh dibatalkan. |

Gunakan sandaran untuk menyimpan konfigurasi yang sudah terbukti baik sebelum membuat perubahan, atau untuk menyediakan drone kedua dengan cara yang sama. But semula selepas memulihkan supaya setiap perkhidmatan bermula dengan tetapan yang dipulihkan.

> **Memulihkan pada perkakasan yang berbeza**
>
> Data lesen dalam pangkalan data terikat kepada peranti asalnya. Selepas memulihkan sandaran pada Pi atau kad SD yang lain, aktifkan lesen pada peranti baharu. Pemulihan juga memindahkan pengguna dan kata laluan daripada sandaran itu.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/application-settings/
