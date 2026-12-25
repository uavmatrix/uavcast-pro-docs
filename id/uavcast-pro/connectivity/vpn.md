# VPN

> Satukan drone dan stasiun darat dalam satu jaringan pribadi dengan VPN Fleet Manager, atau jaringan Tailscale atau ZeroTier Anda sendiri, agar telemetri dan video berjalan lewat 4G/LTE.

Lewat 4G/LTE, drone mendapat alamat dari operator seluler yang tidak bisa dijangkau stasiun darat. VPN mengatasi hal itu: drone dan stasiun darat bergabung ke jaringan pribadi yang sama dan mendapat alamat tetap di dalamnya, di mana pun mereka berada dan memakai jaringan apa pun. Buka **Jaringan Pribadi Virtual** di bilah samping.

Cara tercepat adalah **VPN Fleet Manager**, yang sudah termasuk dengan lisensi UAVcast-Pro Anda. Jika Anda sudah punya tailnet Tailscale atau jaringan ZeroTier sendiri, UAVcast-Pro bisa bergabung ke jaringan itu.

![Halaman Virtual Private Network dengan VPN aktif, Tailscale dipilih, tab Fleet Manager, dan Informasi VPN menampilkan Belum terhubung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtual Private Network dengan Tailscale dipilih pada drone yang belum dipasangkan atau belum login.*

## Sebaiknya pakai yang mana?

|  | VPN Fleet Manager | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Akun | Organisasi Fleet Manager Anda (sudah termasuk dengan lisensi) | Akun Tailscale Anda sendiri | Jaringan ZeroTier Anda sendiri (dikelola sendiri) |
| Pengaturan di drone | Satu klik saat atau setelah pemasangan | Login dengan tautan browser atau kunci autentikasi | Tempel ID jaringan |
| Stasiun darat | Bergabung dari halaman **Jaringan** Fleet Manager, stream diatur dengan stream binding | Bergabung ke tailnet Anda | Bergabung ke jaringan Anda |
| Paling cocok untuk | Sebagian besar operator, dan setiap armada | Tim yang sudah memakai Tailscale | Tim yang sudah memakai ZeroTier |

Drone hanya bisa terhubung ke satu VPN dalam satu waktu melalui halaman ini.

> **UAVnet sedang dihentikan**
>
> UAVnet, controller ZeroTier yang dihosting UAVmatrix di uavnet.uavmatrix.com, sedang dihentikan dan digantikan oleh Fleet Manager. Jika drone Anda memakai jaringan UAVnet, pindahkan ke VPN Fleet Manager. Tombol **Buka UAVNet Controller** di halaman ini membuka UAVnet.

## VPN Fleet Manager

VPN Fleet Manager adalah jaringan pribadi organisasi Anda, dijalankan oleh Fleet Manager di atas klien Tailscale. Anda tidak perlu akun Tailscale.

1. Di Fleet Manager, buka **Jaringan** lalu pilih **Aktifkan jaringan VPN** jika belum aktif. Lihat [Jaringan dan VPN](https://docs.uavmatrix.com/id/fleet-manager/network/).
2. [Pasangkan drone](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/) dan biarkan **Aktifkan VPN untuk UAV ini** tercentang di wizard pemasangan. Drone yang sudah dipasangkan bergabung dari tab **Fleet Manager** di halaman ini (lihat di bawah), atau dengan **Kirim ke drone** di halaman **Jaringan** Fleet Manager.
3. Pasang setiap stasiun darat ke jaringan dari halaman **Jaringan** Fleet Manager: [Hubungkan stasiun darat](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).
4. Kirim stream ke stasiun darat itu dengan [stream binding](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/). Fleet Manager menambahkan tujuannya di halaman [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/) drone secara otomatis.

Panduan pengaturan penerbangan melampaui jarak pandang lewat 4G ada di [Terbang melampaui jarak pandang lewat 4G](https://docs.uavmatrix.com/id/guides/bvlos-4g/).

## Tailscale

Gunakan bagian ini untuk tailnet Anda sendiri, atau untuk VPN Fleet Manager pada drone yang sudah dipasangkan. UAVcast-Pro memasang Tailscale. Pilih cara drone login di salah satu dari tiga tab.

**Login web**

1. Atur **Aktifkan VPN** ke **Ya** dan pilih **Tailscale** di **Layanan**.
2. Di **Login web**, pilih **Buat URL login**, lalu **Autentikasi perangkat ini**.
3. Masuk ke Tailscale di tab baru dan setujui perangkat.
4. Kembali di UAVcast-Pro, status berubah menjadi **Terhubung** dan menampilkan **Alamat IPv4**, **Nama host**, dan **Tailnet**.

**Kunci autentikasi**

1. Di [konsol admin Tailscale](https://login.tailscale.com/admin/settings/keys), buat kunci autentikasi. Buat agar pra-disetujui; buat agar bisa dipakai ulang jika Anda memasang beberapa drone.
2. Di UAVcast-Pro, pilih **Tailscale**, buka **Kunci autentikasi**, tempel kunci (`tskey-auth-…`) dan opsional atur **Nama host (opsional)**.
3. Pilih **Hubungkan dengan kunci autentikasi**.

Gunakan cara ini untuk drone yang tidak ada browser di dekatnya, atau untuk memasang banyak drone dengan cara yang sama.

**Fleet Manager**

Jika drone sudah [dipasangkan dengan Fleet Manager](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/) dan organisasi Anda sudah mengaktifkan VPN, pilih **Hubungkan ke VPN Fleet Manager**. Penyambungan bisa memakan waktu hingga 30 detik. Status kemudian menampilkan **Terhubung ke Fleet Manager**.

Belum dipasangkan? Tab menampilkan **Belum dipasangkan dengan Fleet Manager** dan ada tautan ke **Buka pemasangan Fleet Manager**.

Pasang Tailscale di stasiun darat, masuk ke tailnet yang sama, dan pakai IP Tailscale-nya (`100.x.y.z`) sebagai tujuan di **Stasiun Darat**.

Saat terhubung, **Nonaktifkan antarmuka** mematikan antarmuka Tailscale tanpa keluar, **Aktifkan antarmuka** menyalakannya lagi, dan **Keluar** menghapus perangkat dari tailnet.

> **VPN Fleet Manager menggantikan login Tailscale Anda sendiri**
>
> VPN Fleet Manager berjalan di Tailscale dengan server login milik Fleet Manager sendiri. Menyambung ke sana akan membuat drone keluar dari tailnet Anda sendiri. Jika sesi SSH Anda berjalan lewat tailnet itu, sesi akan putus. Lakukan ini dari jaringan lokal.

## ZeroTier

Gunakan bagian ini jika Anda menjalankan jaringan ZeroTier sendiri, misalnya di ZeroTier Central atau pada controller sendiri.

### Gabungkan drone

1. Di UAVcast-Pro, buka **Jaringan Pribadi Virtual**.
2. Atur **Aktifkan VPN** ke **Ya**.
3. Di **Layanan**, pilih **ZeroTier**.
4. Tempel ID jaringan 16 karakter Anda ke **ID jaringan** lalu pilih **Gabung jaringan**.
5. Otorisasi drone di controller ZeroTier Anda jika jaringan bersifat privat. Panel **Jaringan ZeroTier** lalu menampilkan **Terhubung** dan **IP perangkat**.

**ACCESS_DENIED** berarti anggota belum diotorisasi.

### Gabungkan stasiun darat

1. Pasang [ZeroTier One](https://www.zerotier.com/download/) di komputer stasiun darat.
2. Gabung ke ID jaringan yang sama: di Windows dan macOS dari ikon ZeroTier di baki atau bilah menu (**Join New Network**); di Linux dengan `sudo zerotier-cli join <network-id>`.
3. Otorisasi di controller Anda dan catat alamat IP yang didapatnya.

Di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/), atur **IP atau host tujuan** ke IP **ZeroTier** stasiun darat. Telemetri dan video sekarang lewat VPN.

> **Berpindah antara Wi-Fi dan 4G**
>
> ZeroTier dan Tailscale mengikuti jaringan terbaik yang tersedia. Anda bisa mulai di Wi-Fi di lapangan, dan link berpindah ke modem saat Wi-Fi tidak terjangkau lagi, tanpa mengganti alamat apa pun.

## Referensi pengaturan

| Pengaturan | Default | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan VPN** | **Tidak** | **Ya**, **Tidak** |  |
| **Layanan** | **ZeroTier** | **ZeroTier**, **Tailscale** | Nonaktif sampai VPN diaktifkan. |
| **ID jaringan** (ZeroTier) | kosong | ID jaringan ZeroTier 16 karakter | Dari controller ZeroTier Anda sendiri. |
| **Kunci autentikasi** (Tailscale) | kosong | `tskey-auth-…` |  |
| **Nama host (opsional)** (Tailscale) | nama host sistem | teks | Nama yang tampil di konsol admin Tailscale. |

## Pemecahan masalah

| Gejala | Periksa |
| --- | --- |
| ZeroTier menampilkan **ACCESS_DENIED** | Otorisasi anggota di controller ZeroTier Anda. |
| Terhubung, tetapi tidak ada telemetri di stasiun darat | Tujuannya masih memakai IP LAN. Gunakan IP VPN stasiun darat, dan izinkan UDP 14550 dan 5600 di firewall-nya. |
| *No VPN Information Available* | *Tidak ada informasi VPN*. VPN nonaktif atau layanannya tidak berjalan. Periksa **Aktifkan VPN** dan **Log Aksi**. |
| Login web Tailscale menampilkan *No Authentication URL* | Gunakan tab **Kunci autentikasi** sebagai gantinya. |

Antarmuka muncul di halaman [Jaringan](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/networks/) sebagai `zt…` (ZeroTier) atau `tailscale0`, ditandai **VPN**.

Masih buntu? Lihat [VPN tersambung tetapi drone tidak bisa dijangkau](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/
