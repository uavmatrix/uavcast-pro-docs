# Antarmuka web tidak bisa dibuka

> Tidak bisa membuka UAVcast-Pro di http://device-ip setelah instalasi? Temukan alamat yang benar, periksa layanan uavcast-web, port server, dan port 80.

Instalasi selesai, tetapi `http://<device-ip>/` timeout, koneksinya ditolak, atau menampilkan halaman program lain.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Timeout, atau halaman tidak pernah dimuat | Alamat salah, atau komputer Anda berada di jaringan lain | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/#check-1) |
| Connection refused | Layanan web tidak berjalan | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/#check-2) |
| Halaman web lain, misalnya nginx atau Apache | Program lain memakai port 80 | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/#check-3) |
| Dulu berfungsi, berhenti setelah perubahan pengaturan | Port server diubah | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/#check-4) |
| Halaman terbuka, tetapi setiap halaman melompat ke Aplikasi | Belum ada lisensi aktif | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/#check-5) |

## Cek 1: Gunakan alamat yang benar

Antarmuka web berjalan di **port 80** secara default, sehingga alamatnya cukup `http://<device-ip>/`.

1. Temukan IP perangkat. Installer mencetaknya di akhir. Di perangkat, Anda juga bisa menjalankan `hostname -I`.
2. Di Raspberry Pi dengan hostname bawaan, coba `http://raspberrypi.local/`.
3. Gunakan `http://`, bukan `https://`. Antarmuka web tidak melayani HTTPS.
4. Pastikan komputer Anda berada di jaringan yang sama dengan perangkat, atau di VPN yang sama. Melalui 4G, Anda harus memakai alamat VPN drone.

## Cek 2: Apakah layanan web berjalan?

Di perangkat, jalankan:

```bash
sudo systemctl status uavcast-web
```

Seharusnya tertulis **active (running)**. Jika tidak, mulai layanannya dan baca penyebab berhentinya:

```bash
sudo systemctl restart uavcast-web
journalctl -u uavcast-web --since "1 hour ago"
```

Antarmuka web juga memerlukan layanan latar belakang. Periksa dengan cara yang sama: `uavcast-factory`, `mavlink-manager`, `uavcast-camera`, dan `redis-server`. Daftar lengkapnya ada di [Layanan dan file](https://docs.uavmatrix.com/id/reference/services-and-files/).

## Cek 3: Port 80 sudah dipakai

Jika server web lain terpasang di perangkat, server itu mungkin memakai port 80. Cari tahu siapa yang mendengarkan:

```bash
sudo ss -ltnp | grep ':80 '
```

Hentikan dan nonaktifkan server lain itu (misalnya `sudo systemctl disable --now nginx`), lalu mulai ulang `uavcast-web`.

## Cek 4: Port server diubah

**Aplikasi → Pengaturan → Port server** memindahkan antarmuka web ke port lain, dan alamatnya menjadi `http://<device-ip>:<port>/`. Jika Anda lupa portnya, baca di perangkat:

```bash
grep SERVER_PORT /etc/systemd/system/uavcast-web.service
```

## Cek 5: Setiap halaman menuju Aplikasi

Itu wajar sampai ada lisensi aktif di perangkat. Aktifkan di **Aplikasi → Manajer lisensi**. Jika gagal, lihat [Lisensi tidak bisa diaktifkan](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/).

## Cek 6: Instalasi belum selesai

Jika `uavcast-web` tidak ada (`Unit uavcast-web.service could not be found`), instalasi berhenti lebih awal. Lihat [Instalasi gagal](https://docs.uavmatrix.com/id/troubleshooting/installation-fails/).

## Masih belum berhasil?

Kirim output dari `systemctl status uavcast-web` dan `journalctl -u uavcast-web --since yesterday`, serta `/opt/uavcast-pro/installer.log`, ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Terkait: [Instal UAVcast-Pro](https://docs.uavmatrix.com/id/get-started/installation/) · [Pengaturan aplikasi](https://docs.uavmatrix.com/id/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/id/troubleshooting/web-interface-wont-open/
