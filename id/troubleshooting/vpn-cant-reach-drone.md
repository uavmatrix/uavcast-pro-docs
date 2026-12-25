# VPN terhubung, tetapi tidak bisa menjangkau drone

> VPN Fleet Manager, Tailscale, atau ZeroTier menampilkan terhubung, tetapi Anda tidak bisa ping drone? Periksa otorisasi, jaringan atau tailnet, internet, dan IP GCS.

Drone dan laptop Anda sama-sama menyatakan berada di VPN, tetapi `ping` ke alamat VPN drone timeout, antarmuka web tidak bisa dibuka lewat VPN, atau telemetri dan video tidak sampai.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Jaringan ZeroTier menampilkan ACCESS_DENIED, atau tidak ada alamat IP | Drone belum diotorisasi di jaringan | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drone baik-baik saja, tetapi laptop tidak mendapat alamat atau alamat yang salah | Laptop bergabung ke jaringan atau tailnet lain | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale berfungsi berminggu-minggu, lalu berhenti | Kunci perangkat sudah kedaluwarsa | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN di drone tidak pernah terhubung di lapangan | Drone tidak punya internet lewat modem | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping berhasil, tetapi tidak ada telemetri atau video | Tujuan stasiun darat memakai IP yang salah | [Pemeriksaan 5](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Cek 1: Otorisasi drone di jaringan

**ZeroTier:**

1. Di UAVcast-Pro, buka **Jaringan Pribadi Virtual**. Pastikan **Aktifkan VPN** bernilai **Ya**, **Layanan** adalah **ZeroTier**, dan **ID jaringan** sesuai dengan yang ada di controller ZeroTier Anda.
2. Lihat jaringan Anda di bawah **Jaringan terhubung**. Jika lencana statusnya **ACCESS_DENIED**, drone sudah bergabung tetapi belum diotorisasi.
3. Di controller ZeroTier Anda, buka jaringan dan otorisasi anggota dengan node ID drone.
4. Kembali ke UAVcast-Pro, tunggu sampai jaringan menampilkan status `OK` dan alamat IP. Itulah alamat yang Anda gunakan dari laptop.

Pada jaringan ZeroTier privat, setiap perangkat yang bergabung (drone, laptop, tablet) harus diotorisasi sekali di controller sebelum mendapat alamat. (Jaringan UAVnet juga bersifat privat; UAVnet sedang dihentikan, jadi pindahlah ke VPN Fleet Manager.)

**Tailscale:** drone menampilkan **Terhubung** dengan **Alamat IPv4** (100.x.y.z) saat sudah bergabung. Jika tertulis **Tidak terhubung**, gunakan **Login web → Buat URL login**, atau tab **Kunci autentikasi** dengan kunci dari konsol admin Tailscale Anda.

## Cek 2: Hubungkan laptop ke jaringan yang sama

Kedua ujung harus berada di jaringan ZeroTier yang sama atau di tailnet yang sama.

- **ZeroTier**: di laptop, bergabung ke ID jaringan yang sama dan otorisasi laptop di controller Anda juga. Di Windows, periksa ikon ZeroTier di tray; di Linux jalankan `sudo zerotier-cli listnetworks`. Statusnya harus `OK`.
- **Tailscale**: klien Tailscale hanya berada di satu tailnet dalam satu waktu. Di laptop, jalankan `tailscale status`. Drone harus ada di daftar. Jika tidak, laptop login ke akun atau tailnet lain.
- **VPN Fleet Manager**: jika drone dipasangkan dengan Fleet Manager dan VPN, drone berada di jaringan organisasi Anda, bukan Tailscale pribadi Anda. Hubungkan laptop dengan perintah yang diberikan Fleet Manager di bawah **Jaringan** (`tailscale up --login-server=… --authkey=…`), dan jalankan **di laptop, jangan pernah di drone**. Lihat [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

> **Pemasangan bisa menggantikan VPN drone**
>
> Saat Anda memasangkan drone di Fleet Manager dengan **Ganti VPN yang ada dengan jaringan Fleet Manager**, drone meninggalkan jaringan Tailscale-nya dan bergabung ke jaringan organisasi. Laptop di tailnet lama tidak lagi bisa menjangkau drone.

## Cek 3: Kunci Tailscale yang kedaluwarsa

Kunci perangkat Tailscale bisa kedaluwarsa. Saat kunci drone kedaluwarsa, drone keluar dari tailnet sampai ia login lagi. Kolom **Berakhir** di halaman **Jaringan Pribadi Virtual** menampilkan tanggalnya. Di konsol admin Tailscale, Anda bisa mematikan kedaluwarsanya kunci untuk drone, sehingga drone tidak terputus di tengah proyek.

## Cek 4: Drone memerlukan internet dulu

VPN berjalan lewat koneksi internet drone sendiri. Jika modem tidak punya internet, VPN tampil terputus atau tidak pernah mendapat alamat. Perbaiki koneksinya dulu: [Modem terhubung, tidak ada internet](https://docs.uavmatrix.com/id/troubleshooting/modem-no-internet/).

## Cek 5: Terjangkau, tetapi tidak ada data

Jika `ping <drone-vpn-ip>` berhasil:

- **Antarmuka web**: buka `http://<drone-vpn-ip>/`. Pratinjau langsung juga memerlukan port 8889 yang bisa dijangkau lewat VPN.
- **Telemetri dan video**: keduanya dikirim *dari* drone *ke* alamat di **Stasiun Darat → IP atau host tujuan**. Alamat itu harus alamat VPN laptop Anda, bukan alamat drone, dan bukan alamat Wi-Fi laptop. Lalu lihat [Tidak ada telemetri](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/) atau [Tidak ada video](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/).
- **Lambat, tetapi berfungsi**: Tailscale menampilkan **relay** yang sedang dipakai. Koneksi lewat relay tetap berfungsi, tetapi menambah delay. Sebagian jaringan seluler tidak mengizinkan koneksi langsung, jadi relay mungkin yang terbaik yang bisa didapat di operator itu.

## Masih tidak terjangkau?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) dengan **Manajer VPN** dipilih, lalu kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, beserta output dari `zerotier-cli listnetworks` atau `tailscale status` dari drone dan laptop.

Terkait: [Pengaturan VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/) · [Jaringan Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/network/)

Source: https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/
