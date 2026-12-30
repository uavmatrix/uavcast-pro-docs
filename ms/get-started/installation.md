# Pasang UAVcast-Pro

> Pasang UAVcast-Pro dengan satu arahan pada sistem Raspberry Pi OS, Debian atau Ubuntu 64-bit (arm64 atau amd64), kemudian buka antara muka web dan cipta pengguna pentadbir.

Pasang dalam satu arahan

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Jalankannya pada komputer pendamping (Raspberry Pi OS 64-bit, Debian atau Ubuntu, dengan internet). Langkah di bawah menerangkan apa yang dilakukannya dan cara menyediakan peranti.

> Anda memerlukan lesen UAVcast-Pro untuk mengaktifkan dron. Beli satu dalam kedai UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/ms/checkout) · [Lihat pelan dan harga](https://uavmatrix.com/ms/products)

UAVcast-Pro dipasang dengan satu arahan pada mana-mana sistem Linux 64-bit berasaskan Debian: Raspberry Pi OS, Debian atau Ubuntu, pada arm64 atau amd64. Pemasang memuat turun keluaran terkini, memasang kebergantungan dan perkhidmatannya, dan memaparkan alamat antara muka web apabila selesai. Ia mengambil masa kira-kira 10 minit, atau kira-kira 30 minit pada Raspberry Pi Zero 2 W, 2 atau 3.

## Sebelum anda mula

- OS 64-bit pada komputer pendamping. Semak dengan `uname -m`: ia mesti memaparkan `aarch64` atau `x86_64`.
- Sekurang-kurangnya 500 MB ruang kosong pada cakera akar (`df -h /`).
- Akses internet pada peranti semasa pemasangan.
- SSH atau papan kekunci dan skrin pada peranti, serta pengguna dengan hak `sudo`.

## Langkah 1: Tulis imej sistem operasi

**Raspberry Pi**

1. Buka [Raspberry Pi Imager](https://www.raspberrypi.com/software/) dan pilih model Pi anda.
2. Pilih **Raspberry Pi OS (64-bit)**. Versi **Lite** sudah memadai dan membiarkan lebih banyak CPU untuk video.
3. Buka tetapan penyesuaian OS. Tetapkan nama hos, nama pengguna dan kata laluan, rangkaian Wi-Fi dan negara anda, dan dayakan SSH.
4. Tulis kad, masukkan ke dalam Pi dan hidupkannya.

Ubuntu Server 64-bit untuk Raspberry Pi juga boleh digunakan.

**Papan arm64 lain**

Tulis imej Ubuntu atau Debian 64-bit daripada pembekal (contohnya Ubuntu JetPack pada NVIDIA Jetson), selesaikan persediaan boot pertama dan dayakan SSH.

Papan arm64 selain Raspberry Pi memerlukan UAVcast-Pro 6.5.3 atau yang lebih baru; pemasang lama berhenti dengan *Device is not a Raspberry Pi*.

**PC x86-64**

Pasang Debian atau Ubuntu 64-bit (Server atau Desktop). Pemasang tidak menyemak versi keluaran, jadi gunakan keluaran semasa yang disokong, contohnya Ubuntu 22.04 LTS atau yang lebih baru.

Kemudian log masuk melalui SSH dan kemas kini sistem:

```bash
sudo apt update && sudo apt full-upgrade -y
```

## Langkah 2: Jalankan pemasang

Pada drone:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
```

Pemasang akan:

1. Mengesan seni bina dan memuat turun keluaran yang sepadan ke `/opt/uavcast-pro`.
2. Memasang pakej sistem yang diperlukannya: NetworkManager, ModemManager, GStreamer, v4l-utils, Redis, Python dan lain-lain.
3. Pada Raspberry Pi, membebaskan UART GPIO untuk pengawal penerbangan (membuang konsol bersiri daripada `cmdline.txt`, mengalihkan Bluetooth keluar daripada UART) dan menambah peruntukan memori kamera untuk susunan dua kamera. `config.txt` dan `cmdline.txt` asal anda disandarkan dahulu.
4. Memasang ZeroTier, Tailscale, mavlink-router dan MediaMTX.
5. Memasang dan memulakan perkhidmatan UAVcast-Pro.
6. Menyemak sama ada alat utama wujud dan memaparkan alamat web.

Apabila selesai, anda akan melihat:

```text
✅ Installation completed successfully!

Please reboot your device to complete the installation.

To access the UAVcast-Pro web interface, open your browser and navigate to:
http://192.168.1.50
```

But semula peranti supaya perubahan UART dan kamera berkuat kuasa:

```bash
sudo reboot
```

> **Beri masa kepada papan yang perlahan**
>
> Pada Pi Zero 2 W, bar kemajuan mungkin kekal tidak bergerak selama beberapa minit semasa apt bekerja. Jangan mulakan pemasangan kedua: pemasang enggan berjalan dua kali dan salinan kedua hanya akan melambatkan yang pertama. Log penuh terdapat dalam `/opt/uavcast-pro/installer.log`.

### Pasang versi tertentu

Senaraikan versi yang tersedia untuk seni bina anda:

```bash
curl -fsSL https://install.uavmatrix.com | bash -s -- -l
```

Pasang salah satu daripadanya dengan `-b`:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.2
```

Versi juga boleh ditukar kemudian dari antara muka web. Lihat [Kemas kini UAVcast-Pro](https://docs.uavmatrix.com/ms/get-started/updating/).

## Langkah 3: Buka antara muka web

Pada komputer dalam rangkaian yang sama, buka pelayar dan pergi ke alamat yang dipaparkan oleh pemasang, contohnya `http://192.168.1.50`. Antara muka web berjalan pada port **80**.

Jika anda tidak tahu alamatnya:

- Cuba nama hos yang anda tetapkan dalam Raspberry Pi Imager, contohnya `http://raspberrypi.local`. Ini memerlukan mDNS, yang berfungsi pada kebanyakan rangkaian rumah dan pada macOS, Linux dan Windows 10 atau yang lebih baru.
- Cari peranti dalam senarai klien bersambung pada penghala anda.
- Pada peranti, jalankan `hostname -I`.

Halaman pertama yang anda lihat ialah **Aplikasi**, kerana UAVcast-Pro belum mempunyai lesen. Bar sisi kekal malap (*Ciri memerlukan lesen*) sehingga peranti mendapat lesen.

## Langkah 4: Aktifkan lesen anda

Pada **Aplikasi → Pengurus Lesen**, tampal kunci anda ke dalam **Masukkan Kunci Lesen** dan pilih **Sahkan**. Peranti memerlukan akses internet untuk langkah ini. Aliran penuh, slot peranti dan cara memindahkan lesen dibincangkan dalam [Lesen dan pengaktifan](https://docs.uavmatrix.com/ms/get-started/license-activation/).

## Langkah 5: Cipta pengguna pentadbir

Pemasangan baharu tidak mempunyai **pengguna dan log masuk**: sesiapa sahaja yang boleh mencapai antara muka web mempunyai akses pentadbir penuh. Cipta akaun pentadbir sebelum drone disambungkan ke rangkaian kongsi atau internet.

1. Pergi ke **Pengguna** dalam bar sisi (di bawah **Pengurusan**).
2. Pilih **Tambah Pengguna**.
3. Masukkan **Nama pengguna** (sekurang-kurangnya 3 aksara) dan **Kata laluan** (sekurang-kurangnya 6 aksara). Pengguna pertama sentiasa **Pentadbir**.
4. Pilih **Cipta Pengguna**.

Mulai sekarang antara muka web meminta log masuk. Sesi bertahan selama 7 hari. Lihat [Pengguna dan akses](https://docs.uavmatrix.com/ms/uavcast-pro/users/) untuk akaun baca sahaja.

## Apa yang dipasang

| Perkara | Lokasi |
| --- | --- |
| Aplikasi, binari, pangkalan data (`uavcast.db`), log | `/opt/uavcast-pro` |
| Log pemasang | `/opt/uavcast-pro/installer.log` |
| Perkhidmatan systemd | `uavcast-web`, `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, `uavcast-ntrip`, `uavcast-dns`, `mediamtx`, `internet-check` |
| Konfigurasi MAVLink router | `/etc/mavlink-router/main.conf` (dijana oleh UAVcast-Pro, jangan sunting) |

Semak sama ada perkhidmatan web sedang berjalan:

```bash
sudo systemctl status uavcast-web
```

## Nyahpasang

Binari pemasang mempunyai mod nyahpasang. Ia menghentikan dan membuang semua perkhidmatan UAVcast-Pro, pangkalan data tetapan dan fail program dalam `/opt/uavcast-pro`, serta memadamkan ZeroTier, Tailscale dan Redis jika UAVcast-Pro yang memasangnya. Pakej umum seperti NetworkManager, ModemManager dan GStreamer dikekalkan.

```bash
sudo /opt/uavcast-pro/factory/ApplicationInstaller --uninstall
```

Mulai UAVcast-Pro 6.5.3, rakaman penerbangan dalam `/opt/uavcast-pro/recordings` dikekalkan. Tambahkan `--delete-recordings` untuk membuangnya juga, atau `--purge-deps` untuk turut membuang ZeroTier, Tailscale dan Redis yang dipasang sebelum UAVcast-Pro. Pada versi terdahulu, nyahpasang memadamkan keseluruhan folder `/opt/uavcast-pro`, termasuk rakaman, jadi salin rakaman yang ingin anda simpan dahulu.

> **Nyahdaftar lesen dahulu**
>
> Nyahpasang tidak membebaskan slot lesen. Nyahdaftar peranti pada **Aplikasi → Pengurus Lesen** sebelum anda mengosongkannya, jika tidak, slot itu tidak boleh dibebaskan tanpa peranti lain. Lihat [Lesen dan pengaktifan](https://docs.uavmatrix.com/ms/get-started/license-activation/#unregister-a-device).

## Naik taraf daripada UAVcast-Pro 4.x atau 5.x

Versi 6 ialah tulis semula sepenuhnya dan tidak dapat mengimport tetapan daripada 4.x atau 5.x. Catat tetapan stesen darat, kamera dan modem anda, tulis imej OS 64-bit yang baharu dan pasang versi 6.

Jika pemasang melaporkan *An older version of UAVcast-Pro has been detected at /opt/UAVcast-Pro*, buang versi itu dahulu. Tindakan ini memadamkan tetapan lama:

```bash
sudo rm -rf /opt/UAVcast-Pro
```

## Jika pemasangan gagal

| Mesej atau gejala | Penyelesaian |
| --- | --- |
| *No installation candidate for … found!* | OS ialah 32-bit atau seni bina tidak disokong. Semak `uname -m` dan tulis semula dengan imej 64-bit. |
| *Not enough free space. … need 500MB* | Kosongkan ruang atau gunakan kad yang lebih besar. |
| *Another process is currently using the system package manager* | Kemas kini automatik sedang berjalan. Tunggu beberapa minit dan jalankan pemasang semula. |
| *Another installer is already running* | Biarkan yang pertama selesai. |
| *Installation completed with errors* dengan ✗ merah | Jalankan pemasang semula. Jika masih berulang, hantar `/opt/uavcast-pro/installer.log` ke [support@uavmatrix.com](mailto:support@uavmatrix.com). |
| Halaman web tidak dimuat | Semak `sudo systemctl status uavcast-web`, cuba IP dan bukannya nama hos, dan pastikan tiada perkhidmatan lain menggunakan port 80. |

Penyelesaian lanjut: [Pemasangan gagal](https://docs.uavmatrix.com/ms/troubleshooting/installation-fails/) dan [Antara muka web tidak dibuka](https://docs.uavmatrix.com/ms/troubleshooting/web-interface-wont-open/).

Source: https://docs.uavmatrix.com/ms/get-started/installation/
