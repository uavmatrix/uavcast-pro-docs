# Referensi pengaturan

> Setiap pengaturan UAVcast-Pro dalam satu halaman dengan label persisnya, nilai bawaan, dan rentangnya: flight controller, NTRIP, stasiun darat, kamera, perekaman, modem, VPN.

Setiap pengaturan di antarmuka web UAVcast-Pro, dikelompokkan per halaman, dengan label persis seperti yang ditampilkan aplikasi dan nilai bawaan pada instalasi baru. Halaman yang mengubah pengaturan langsung menerapkannya kecuali disebutkan lain. Halaman fitur menjelaskan setiap area secara mendalam; halaman ini untuk mencari informasi dengan cepat.

## Flight controller → Koneksi

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Tautan aktif** | Aktif | Mengaktifkan atau menonaktifkan link flight controller. |
| **Jenis tautan** | **USB** | **USB** (port USB flight controller itu sendiri) atau **UART / Serial** (port TELEM lewat pin GPIO atau kabel USB-serial). |
| **Port** | **Otomatis** | Otomatis mencari flight controller dan mengikutinya jika nomor perangkatnya berubah. **Jalur kustom…** menerima perangkat seperti `/dev/ttyAMA0`. |
| **Baud rate** | **Otomatis** | Harus sama dengan `SERIALx_BAUD` di flight controller. Otomatis mencoba 57600, 115200, 921600, 1500000, 460800, 230400, dan 500000. Tidak dipakai untuk USB. |

Tombol: **Deteksi otomatis** (pindai semua port dan kecepatan lalu simpan hasilnya), **Hubungkan**, **Mulai ulang tautan**, **Berhenti**. Perubahan langsung berlaku tanpa perlu memulai ulang.

## Flight controller → NTRIP / RTK

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Aktifkan klien NTRIP** | Mati |  |
| **Host caster** | kosong | Nama host dari caster NTRIP. |
| **Port** | `2101` | Beberapa caster TLS memakai 2102 atau 443. |
| **Mountpoint** | kosong | Pilih dengan **Telusuri mountpoint**. |
| **Gunakan TLS (HTTPS)** | Mati | Untuk caster yang memerlukan TLS. |
| **Nama pengguna** / **Kata sandi** | kosong | rtk2go.com: alamat email sebagai nama pengguna, tanpa kata sandi. |
| **Kirim GGA ke upstream** | Aktif | Diperlukan oleh caster VRS dan caster mountpoint terdekat. |
| **Interval kirim (detik)** | `10` |  |
| **Sumber posisi** | **Posisi langsung dari flight controller** | Atau **Posisi manual tetap** (**Lintang**, **Bujur**, **Ketinggian (m)**), yang juga dipakai sebagai cadangan sebelum fix GPS pertama. |

## Flight controller → Injektor

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Jenis input** |  | **HTTP**, **UDP**, atau **Serial**. Tidak bisa diubah setelah dibuat. |
| **sysid MAVLink** | `1` | Sama dengan flight controller. |
| **compid MAVLink** | `194` | Payload pengguna. |
| **Awalan nama** | kosong | Hingga 8 karakter ASCII, ditambahkan di depan setiap nama sinyal. |
| **Batas laju (Hz per sinyal)** |  | Jumlah sampel maksimum per detik untuk setiap nama sinyal. |
| **Protokol** (UDP, Serial) |  | **Key=Value (per baris)** atau **JSON** (`{name, value}`). |
| **Port** / **Alamat bind** (UDP) |  | Pilih port yang belum dipakai, misalnya 14600. `0.0.0.0` = semua antarmuka, `127.0.0.1` = hanya lokal. |
| **Path perangkat** / **Baud rate** (Serial) |  | Misalnya `/dev/ttyUSB0`; baud rate harus sama dengan pengirim. |

## Stasiun Darat

Satu kartu untuk setiap tujuan.

| Pengaturan | Bawaan pada tujuan baru | Nilai dan keterangan |
| --- | --- | --- |
| **Nama** | kosong | Hingga 50 karakter. |
| **IP atau host tujuan** | kosong | Alamat IPv4. Wajib diisi sebelum video atau telemetri bisa dinyalakan. |
| **Port telemetri** | `14550` | 1–65535. |
| **Port video** | `5600` | 1–65535. |
| **Port video (Kamera 2)** | kosong (= Port video + 1) | Hanya tampil saat **Dual stream** aktif. |
| **Aktifkan Endpoint** | Aktif | Mati menghentikan semua ke tujuan ini: telemetri, video, dan audio. |
| **Aktifkan Video** | **Mati** |  |
| **Aktifkan Telemetri** | **Mati** |  |
| **Hanya baca** | Mati | Stasiun darat menerima telemetri tetapi tidak bisa mengubah apa pun di kendaraan. Ini berlaku sejak UAVcast-Pro 6.5.3; pada versi sebelumnya, Hanya baca tidak memblokir penulisan parameter. |

## Kamera → Pengaturan kamera

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Aktifkan kamera?** | Ya |  |
| **Pilih Kamera** | Kamera Raspberry Pi | Kamera CSI dan USB yang terdeteksi. |
| **Resolusi** | 640×480 | Hanya ukuran yang didukung kamera yang ditawarkan. |
| **Pilih FPS** | **Auto** | Kamera yang menentukan. |
| **Bitrate:** | `0` (auto) | 0–10000 kbps. |
| **Kecepatan Pemulihan Stream** | **Auto** | Interval keyframe. Auto = satu keyframe per detik. Tingkat yang lebih cepat pulih lebih dulu dari kehilangan paket, tetapi memakai lebih banyak bandwidth. |
| **Rotasi:** / **Pengaturan Balik** | 0°, tanpa balik | **Balik Horizontal**, **Balik Vertikal**. |
| **Aktifkan pratinjau langsung?** | Ya | Pratinjau di halaman ini dan di Peta penerbangan. |
| **Pipeline kustom** | pipeline uji | Menggantikan tujuan Stasiun Darat. Jangan sertakan awalan `gst-launch-1.0`. |
| **Aktifkan pergantian kamera lewat channel RC** | Mati |  |
| **Channel RC** | 7 | PWM < 1500 = Kamera 1, PWM > 1500 = Kamera 2. |
| **Samakan dengan resolusi Kamera 1** | Mati | Kamera 2 menangkap gambar dengan resolusi kamera 1. |
| **Dual stream** | Mati | Men-stream kedua kamera sekaligus. |
| **Audio** | Mati | Suara dari mikrofon di pratinjau. |
| **Perangkat audio** | **Auto (mikrofon kamera jika ada)** | Atau perangkat perekam, atau **Nada uji (tanpa perlu mikrofon)**. |
| **Format** (audio) | **Opus** | Atau [AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac), untuk server streaming dan pemutar yang belum mendukung Opus. Memerlukan v6.6.5 atau yang lebih baru. |
| **Bitrate** (audio) | 64 kbps |  |
| **Kirim audio ke stasiun darat** | Mati | RTP (Opus atau AAC) ke setiap tujuan video di Port video + 2. |

## Kamera → Rekaman → Pengaturan

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Lokasi penyimpanan** | **Penyimpanan internal** | Flash drive USB atau SSD, atau **Atau folder lain**. |
| **Sisakan kosong** | 2 GB | 0,5–1000 GB. |
| **Hapus rekaman tertua saat ruang hampir habis** | Aktif | Mati = perekaman berhenti saat disk penuh. |
| **Hapus rekaman yang lebih lama dari** | 0 hari | 0 menyimpannya sampai ruangnya dibutuhkan. |
| **Rekam otomatis saat armed** | Aktif |  |
| **Rekam kamera 1** / **Rekam kamera 2** | Aktif / Aktif | Kamera 2 hanya dengan dual stream. |
| **Panjang file** | 1 menit | 1–30 menit per file. |
| **Rekam telemetri** | **Saat armed** | **Selalu saat terhubung** atau **Mati**. |

## Modem

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Aktifkan modem seluler?** | Ya |  |
| **Jenis modem** | **Tradisional (PPP)** | Atau **HiLink**. |
| **Access Point Name (opsional)** | kosong (**Otomatis**) | Biarkan kosong untuk mendeteksinya secara otomatis. |
| **Nama pengguna (opsional)** / **Kata sandi (opsional)** | kosong | Sebagian besar operator tidak memerlukan keduanya. |
| **Kode PIN (opsional)** | kosong | PIN kartu SIM, kecuali PIN dinonaktifkan. |

## Jaringan pribadi virtual

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Aktifkan VPN** | Tidak |  |
| **Layanan** | **ZeroTier** | **ZeroTier** atau **Tailscale**. |
| **ID jaringan** (ZeroTier) | kosong | Dari pengontrol ZeroTier Anda sendiri. |
| **Kunci autentikasi** / **Nama host (opsional)** (Tailscale) | kosong | Atau masuk dengan **Login web**, atau tab **Fleet Manager** setelah pemasangan. |

## DNS Dinamis

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Aktifkan DNS Dinamis?** | Tidak |  |
| **Sistem DNS** | `noip` | `generic` (dengan **URL DNS**), `noip`, `dyndns`, `duck`. |
| Nama pengguna, **Kata sandi**, **Alias** | kosong | Dari penyedia DNS Anda. |

## Jaringan

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Prioritas jaringan** | routing sistem | **Prioritas WiFi (Mode dalam ruangan)**, **Prioritas modem (Mode luar ruangan)**, atau **Auto (bawaan sistem)**. |

## Manajemen Fleet

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Nama Perangkat** | kosong | Ditampilkan di Fleet Manager. Tanpa nama ini, nama host yang dipakai. |

## Pengguna

| Pengaturan | Nilai dan keterangan |
| --- | --- |
| **Peran** | **Admin - Akses penuh** atau **Hanya baca - Hanya lihat**. Pengguna pertama harus berupa admin. |

## Aplikasi

| Pengaturan | Bawaan | Nilai dan keterangan |
| --- | --- | --- |
| **Port server** | `80` | 80 atau lebih tinggi. **Kirim dan mulai ulang server** menerapkannya; alamatnya menjadi `http://<device>:<port>/`. |
| **Bahasa** | Bahasa browser | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tema gelap** |  |  |
| **Pencatatan**: daftar log / rentang waktu | **Semua log** / **2 jam terakhir** | Lihat [Mengumpulkan log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/). |

**Basis data** menyediakan **Cadangkan basis data**, **Pulihkan basis data** (file `.db`), dan **Atur ulang basis data**, yang menghapus semua pengaturan.

Source: https://docs.uavmatrix.com/id/reference/settings/
