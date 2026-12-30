# VPN

> Satukan drone dan stasiun darat dalam satu jaringan pribadi dengan jaringan Tailscale atau ZeroTier milik Anda sendiri, agar telemetri dan video berjalan lewat 4G/LTE.

Lewat 4G/LTE, drone mendapat alamat dari operator seluler yang tidak bisa dijangkau stasiun darat Anda. VPN mengatasi hal itu: drone dan stasiun darat bergabung ke jaringan pribadi yang sama dan mendapat alamat tetap di dalamnya, di mana pun mereka berada dan apa pun jaringan yang mereka pakai. Buka **Jaringan Pribadi Virtual** di bilah samping.

UAVcast-Pro bergabung ke tailnet **Tailscale** atau jaringan **ZeroTier** milik Anda sendiri. Pilih yang sudah Anda pakai, atau yang paling mudah diatur untuk tim Anda.

![Halaman Virtual Private Network dengan VPN aktif, Tailscale dipilih, dan Informasi VPN menampilkan Tidak terhubung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Virtual Private Network dengan Tailscale dipilih pada drone yang belum login.*

> **Fleet Manager tidak lagi menjalankan VPN sendiri**
>
> Fleet Manager menampilkan drone Anda di peta langsung dan mengendalikannya lewat koneksi terenkripsi milik setiap drone, tanpa VPN yang perlu diatur. VPN di halaman ini hanya untuk mengirim telemetri dan video langsung ke stasiun darat seperti QGroundControl atau Mission Planner. Untuk menerbangkan drone yang sudah dipasangkan dari stasiun darat, lihat [Hubungkan stasiun darat ke Fleet Manager](https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/).

## Sebaiknya pakai yang mana?

|  | Tailscale | ZeroTier |
| --- | --- | --- |
| Akun | Akun Tailscale Anda sendiri | Jaringan ZeroTier Anda sendiri (dikelola sendiri) |
| Pengaturan di drone | Login dengan tautan browser atau kunci autentikasi | Tempel ID jaringan |
| Stasiun darat | Bergabung ke tailnet Anda | Bergabung ke jaringan Anda |
| Paling cocok untuk | Tim yang sudah memakai Tailscale | Tim yang sudah memakai ZeroTier |

Drone hanya bisa berada di satu VPN dalam satu waktu melalui halaman ini.

> **UAVnet sedang dihentikan**
>
> UAVnet, controller ZeroTier yang dihosting UAVmatrix di uavnet.uavmatrix.com, sedang dihentikan. Jika drone Anda memakai jaringan UAVnet, pindahkan ke jaringan Tailscale atau ZeroTier milik Anda sendiri. Tombol **Buka UAVNet Controller** di halaman ini membuka UAVnet.

## Tailscale

UAVcast-Pro memasang Tailscale. Pilih cara drone login di salah satu dari dua tab.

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

Pasang Tailscale di stasiun darat, masuk ke tailnet yang sama, dan gunakan IP Tailscale-nya (`100.x.y.z`) sebagai tujuan di **Ground Control Stations**.

Saat terhubung, **Nonaktifkan antarmuka** mematikan antarmuka Tailscale tanpa keluar, **Aktifkan antarmuka** menyalakannya lagi, dan **Keluar** menghapus perangkat dari tailnet.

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

Di [Ground Control Stations](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/), atur **IP atau host tujuan** ke IP **ZeroTier** stasiun darat. Telemetri dan video sekarang lewat VPN.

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
