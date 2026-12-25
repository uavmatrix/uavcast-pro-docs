# Rujukan tetapan

> Setiap tetapan UAVcast-Pro dalam satu halaman dengan label tepat, nilai lalai dan julat: pengawal penerbangan, NTRIP, stesen darat, kamera, rakaman, modem, VPN.

Setiap tetapan dalam antara muka web UAVcast-Pro, dikumpulkan mengikut halaman, dengan label tepat seperti yang dipaparkan oleh aplikasi dan nilai lalai pada pemasangan baharu. Halaman yang menukar tetapan secara langsung akan menggunakannya dengan serta-merta melainkan dinyatakan. Halaman ciri menerangkan setiap bahagian dengan lebih mendalam; halaman ini untuk dirujuk dengan cepat.

## Pengawal penerbangan → Sambungan

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Pautan didayakan** | Hidup | Menghidupkan atau mematikan pautan pengawal penerbangan. |
| **Jenis pautan** | **USB** | **USB** (port USB pengawal penerbangan itu sendiri) atau **UART / Bersiri** (port TELEM pada pin GPIO atau kabel USB-bersiri). |
| **Port** | **Automatik** | Automatik mencari pengawal penerbangan dan mengikutinya jika nombor peranti berubah. **Laluan tersuai…** mengambil peranti seperti `/dev/ttyAMA0`. |
| **Kadar baud** | **Automatik** | Mesti sepadan dengan `SERIALx_BAUD` pada pengawal penerbangan. Automatik mencuba 57600, 115200, 921600, 1500000, 460800, 230400 dan 500000. Tidak digunakan untuk USB. |

Butang: **Kesan automatik** (imbas semua port dan kelajuan dan simpan hasilnya), **Sambung**, **Mulakan semula pautan**, **Henti**. Perubahan digunakan serta-merta, tanpa dimulakan semula.

## Pengawal penerbangan → NTRIP / RTK

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Dayakan klien NTRIP** | Mati |  |
| **Hos pelayan** | kosong | Nama hos pengagih NTRIP. |
| **Port** | `2101` | Sesetengah pengagih TLS menggunakan 2102 atau 443. |
| **Titik lekap** | kosong | Pilih dengan **Semak titik lekap**. |
| **Guna TLS (HTTPS)** | Mati | Untuk pengagih yang memerlukan TLS. |
| **Nama pengguna** / **Kata laluan** | kosong | rtk2go.com: alamat e-mel sebagai nama pengguna, tanpa kata laluan. |
| **Hantar GGA ke hulu** | Hidup | Diperlukan oleh VRS dan pengagih titik lekap terdekat. |
| **Selang hantar (saat)** | `10` |  |
| **Sumber kedudukan** | **Kedudukan langsung daripada pengawal penerbangan** | Atau **Kedudukan manual tetap** (**Latitud**, **Longitud**, **Ketinggian (m)**), juga digunakan sebagai gantian sebelum penetapan GPS pertama. |

## Pengawal penerbangan → Penyuntik

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Jenis input** |  | **HTTP**, **UDP** atau **Bersiri**. Tidak boleh ditukar selepas dicipta. |
| **sysid MAVLink** | `1` | Sama seperti pengawal penerbangan. |
| **compid MAVLink** | `194` | Muatan pengguna. |
| **Awalan nama** | kosong | Sehingga 8 aksara ASCII, ditambahkan di hadapan setiap nama isyarat. |
| **Had kadar (Hz setiap isyarat)** |  | Bilangan sampel maksimum sesaat bagi setiap nama isyarat. |
| **Protokol** (UDP, Bersiri) |  | **Key=Value (berbaris)** atau **JSON** (`{name, value}`). |
| **Port** / **Alamat ikatan** (UDP) |  | Pilih port yang tidak digunakan, contohnya 14600. `0.0.0.0` = semua antara muka, `127.0.0.1` = tempatan sahaja. |
| **Laluan peranti** / **Kadar baud** (Bersiri) |  | Contohnya `/dev/ttyUSB0`; kadar baud mesti sepadan dengan penghantar. |

## Stesen Darat

Satu kad bagi setiap destinasi.

| Tetapan | Lalai bagi destinasi baharu | Nilai dan nota |
| --- | --- | --- |
| **Nama** | kosong | Sehingga 50 aksara. |
| **IP atau Hos Destinasi** | kosong | Alamat IPv4. Diperlukan sebelum video atau telemetri boleh dihidupkan. |
| **Port telemetri** | `14550` | 1–65535. |
| **Port Video** | `5600` | 1–65535. |
| **Port Video (Kamera 2)** | kosong (= Port Video + 1) | Hanya dipaparkan apabila **Strim dua** dihidupkan. |
| **Dayakan Titik Akhir** | Hidup | Mati menghentikan semua penghantaran ke destinasi ini: telemetri, video dan audio. |
| **Dayakan Video** | **Mati** |  |
| **Dayakan Telemetri** | **Mati** |  |
| **Baca Sahaja** | Mati | Stesen darat menerima telemetri tetapi tidak boleh menukar apa-apa pada kenderaan. Ini terpakai mulai UAVcast-Pro 6.5.3; pada versi terdahulu, Baca Sahaja tidak menyekat tulisan parameter. |

## Kamera → Tetapan kamera

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Dayakan Kamera?** | Ya |  |
| **Pilih Kamera** | Raspberry Pi camera | Kamera CSI dan USB yang dikesan. |
| **Resolusi** | 640×480 | Hanya saiz yang disokong kamera ditawarkan. |
| **Pilih FPS** | **Auto** | Kamera menentukannya sendiri. |
| **Kadar bit:** | `0` (auto) | 0–10000 kbps. |
| **Kadar Pemulihan Strim** | **Auto** | Sela bingkai kunci. Auto = satu bingkai kunci sesaat. Tahap yang lebih pantas pulih lebih cepat daripada kehilangan paket dan menggunakan lebar jalur yang lebih banyak. |
| **Putaran:** / **Tetapan Balik** | 0°, tiada balik | **Balik Mendatar**, **Balik Menegak**. |
| **Dayakan Pratonton Langsung?** | Ya | Pratonton pada halaman ini dan dalam peta penerbangan. |
| **Pipeline tersuai** | pipeline ujian | Menggantikan destinasi Stesen Darat. Tinggalkan awalan `gst-launch-1.0`. |
| **Dayakan pertukaran kamera melalui saluran RC** | Mati |  |
| **Saluran RC** | 7 | PWM kurang daripada 1500 = Kamera 1, PWM lebih daripada 1500 = Kamera 2. |
| **Padankan Resolusi Kamera 1** | Mati | Kamera 2 menangkap pada resolusi kamera 1. |
| **Strim dua** | Mati | Menghantar strim kedua-dua kamera serentak. |
| **Audio** | Mati | Bunyi daripada mikrofon dalam pratonton. |
| **Peranti audio** | **Automatik (mikrofon kamera jika ada)** | Atau peranti tangkapan, atau **Nada ujian (tiada mikrofon diperlukan)**. |
| **Format** (audio) | **Opus** | Atau [AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac), untuk pelayan strim dan pemain yang tidak menyokong Opus. Memerlukan v6.6.5 atau yang lebih baru. |
| **Kadar bit** (audio) | 64 kbps |  |
| **Hantar audio ke stesen darat** | Mati | RTP (Opus atau AAC) ke setiap destinasi video pada Port Video + 2. |

## Kamera → Rakaman → Tetapan

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Lokasi storan** | **Storan dalaman** | Pemacu USB atau SSD, atau **Atau folder lain**. |
| **Kekalkan ruang kosong** | 2 GB | 0.5–1000 GB. |
| **Padam rakaman tertua apabila ruang semakin berkurang** | Hidup | Mati = rakaman berhenti apabila cakera penuh. |
| **Padam rakaman yang lebih lama daripada** | 0 hari | 0 mengekalkannya sehingga ruang diperlukan. |
| **Rakam secara automatik apabila diarmkan** | Hidup |  |
| **Rakam kamera 1** / **Rakam kamera 2** | Hidup / Hidup | Kamera 2 hanya dengan strim dua. |
| **Panjang fail** | 1 min | 1–30 minit bagi setiap fail. |
| **Rakam telemetri** | **Semasa diarmkan** | **Sentiasa semasa bersambung** atau **Mati**. |

## Modem

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Dayakan modem selular?** | Ya |  |
| **Jenis modem** | **Tradisional (PPP)** | Atau **HiLink**. |
| **Nama Titik Akses (Pilihan)** | kosong (**Automatik**) | Biarkan kosong untuk mengesannya secara automatik. |
| **Nama pengguna (Pilihan)** / **Kata laluan (Pilihan)** | kosong | Kebanyakan pengendali tidak memerlukan kedua-duanya. |
| **Kod PIN (Pilihan)** | kosong | PIN SIM, melainkan PIN dinyahdayakan. |

## Rangkaian peribadi maya (VPN)

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Dayakan VPN** | Tidak |  |
| **Perkhidmatan** | **ZeroTier** | **ZeroTier** atau **Tailscale**. |
| **ID Rangkaian** (ZeroTier) | kosong | Daripada pengawal ZeroTier anda sendiri. |
| **Kunci Pengesahan** / **Nama hos (Pilihan)** (Tailscale) | kosong | Atau log masuk menggunakan **Log Masuk Web**, atau tab **Fleet Manager** selepas pemasangan. |

## DNS Dinamik

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Dayakan DNS Dinamik?** | Tidak |  |
| **Sistem DNS** | `noip` | `generic` (dengan **URL DNS**), `noip`, `dyndns`, `duck`. |
| Nama pengguna, **Kata laluan**, **Alias** | kosong | Daripada pembekal DNS anda. |

## Rangkaian

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Keutamaan Rangkaian** | penghalaan sistem | **Keutamaan WiFi (Mod Dalam)**, **Keutamaan Modem (Mod Luar)** atau **Auto (Lalai Sistem)**. |

## Pengurusan Fleet

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Nama Peranti** | kosong | Dipaparkan dalam Fleet Manager. Tanpanya, nama hos digunakan. |

## Pengguna

| Tetapan | Nilai dan nota |
| --- | --- |
| **Peranan** | **Pentadbir - Akses penuh** atau **Baca Sahaja - Lihat sahaja**. Pengguna pertama mesti menjadi pentadbir. |

## Aplikasi

| Tetapan | Lalai | Nilai dan nota |
| --- | --- | --- |
| **Port pelayan** | `80` | 80 atau lebih tinggi. **Hantar dan mulakan semula pelayan** menggunakannya; alamat menjadi `http://<device>:<port>/`. |
| **Bahasa** | Bahasa pelayar | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 |
| **Tema Gelap** |  |  |
| **Pengelogan**: senarai log / julat masa | **Semua Log** / **2 jam terakhir** | Lihat [Kumpul log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/). |

**Pangkalan data** menawarkan **Sandarkan Pangkalan Data**, **Pulihkan Pangkalan Data** (fail `.db`) dan **Tetapkan Semula Pangkalan Data**, yang memadamkan semua tetapan.

Source: https://docs.uavmatrix.com/ms/reference/settings/
