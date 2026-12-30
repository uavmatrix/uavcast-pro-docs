# Kemas kini UAVcast-Pro

> Kemas kini UAVcast-Pro daripada antara muka web atau baris arahan, pasang versi lama, dan apa yang berlaku kepada tetapan, port pelayan dan rakaman anda.

Kemas kini UAVcast-Pro dari **Aplikasi → Kemas Kini Aplikasi** dalam antara muka web, atau dengan menjalankan pemasang semula melalui SSH. Kedua-duanya mengekalkan tetapan, pengguna, lesen dan rakaman anda. Drone memerlukan akses internet, dan anda mesti but semula apabila kemas kini selesai.

> **Jangan kemas kini sebelum penerbangan**
>
> Kemas kini menghentikan semua perkhidmatan UAVcast-Pro, termasuk telemetri dan video, dan memerlukan but semula. Kemas kini di darat dengan drone dinyahdiarmkan.

## Kemas kini dari antara muka web

1. Pergi ke **Aplikasi**. Kad **Kemas Kini Aplikasi** memaparkan **Versi Semasa** dan **Versi Terkini**. Sepanduk hijau *Versi baharu … tersedia* muncul apabila ada keluaran yang lebih baharu.
2. Biarkan **Pilih versi untuk dikemas kini** pada versi terkini, atau pilih versi lain.
3. Pilih **Kemas kini kepada …** (atau **Kemas kini sekarang**). **Kemajuan** memaparkan langkah muat turun dan pemasangan. Ini mengambil masa beberapa minit, lebih lama pada Pi Zero 2 W atau Pi 3.
4. Apabila sepanduk **Mulakan Semula Tertunda** muncul, pilih **Mulakan semula sekarang**. Peranti akan but semula.
5. Buka antara muka web semula dan semak **Versi Semasa**.

![Kad Kemas Kini Aplikasi dengan versi semasa dan terkini, sepanduk Versi baharu tersedia dan butang Kemas kini](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Aplikasi → Kemas Kini Aplikasi dengan versi yang lebih baharu tersedia.*

## Kemas kini dari baris arahan

Jalankan pemasang semula. Ia menggantikan fail program dan mengekalkan pangkalan data:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Untuk memasang versi tertentu, senaraikan versi (tidak perlu root), kemudian pasang salah satunya dengan `-b`:

```bash
# Senaraikan versi yang tersedia untuk peranti ini
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Pasang versi tertentu
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Kembali ke versi lama

Pilih versi lama dalam **Pilih versi untuk dikemas kini** dan kemas kini seperti biasa, atau gunakan `-b` pada baris arahan. Tetapan yang dibuat dalam versi yang lebih baharu mungkin tidak wujud dalam versi lama.

## Apa yang dikekalkan dan diganti oleh kemas kini

| Dikekalkan | Diganti |
| --- | --- |
| Pangkalan data tetapan (`/opt/uavcast-pro/uavcast.db`): stesen darat, kamera, modem, VPN, pengguna, lesen | Fail program dalam `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Rakaman dan log telemetri | Fail perkhidmatan systemd |
| Keahlian ZeroTier dan Tailscale | Pakej sistem yang bergantung kepada UAVcast-Pro (dikemas kini oleh apt) |

Mulai UAVcast-Pro 6.5.3, **Port pelayan** tersuai yang ditetapkan pada halaman Aplikasi dikekalkan apabila anda mengemas kini. Versi terdahulu menetapkannya semula kepada 80: selepas mengemas kini daripada salah satu daripadanya, buka antara muka web pada port 80 dan simpan port anda semula.

## Lihat apa yang berubah

Setiap keluaran disenaraikan dengan perubahannya dalam [log perubahan](https://docs.uavmatrix.com/ms/reference/changelog/). Baca dahulu sebelum mengemas kini drone yang terbang secara operasi.

Source: https://docs.uavmatrix.com/ms/get-started/updating/
