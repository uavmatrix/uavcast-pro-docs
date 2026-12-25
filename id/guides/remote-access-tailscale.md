# Akses jarak jauh dengan Tailscale

> Jangkau drone lewat LTE dengan Tailscale dan UAVcast-Pro, tanpa port forwarding: login lewat URL atau kunci autentikasi, tambahkan laptop sebagai GCS, dan hentikan kedaluwarsa kunci.

Tailscale adalah VPN berbasis WireGuard. Jika tim Anda sudah memakainya, ini cara tercepat untuk menjangkau drone lewat 4G: drone dan laptop Anda bergabung ke tailnet yang sama dan saling berkomunikasi lewat alamat `100.x.y.z`.

Belum punya tailnet? VPN Fleet Manager, yang termasuk dalam lisensi Anda, melakukan hal yang sama tanpa akun Tailscale: lihat [Terbang di luar jarak pandang lewat 4G](https://docs.uavmatrix.com/id/guides/bvlos-4g/) dan [Siapkan armada](https://docs.uavmatrix.com/id/guides/fleet-onboarding/).

**Yang Anda perlukan:** UAVcast-Pro dengan internet di drone (Wi-Fi atau modem), akun Tailscale, dan klien Tailscale di laptop Anda.

## 1. Masukkan drone ke Tailscale

1. Di UAVcast-Pro, buka **Jaringan Pribadi Virtual**.

2. Atur **Aktifkan VPN** ke **Ya** dan **Layanan** ke **Tailscale**.

3. Pilih cara masuk:

   - **Login web**: tekan **Buat URL login**, lalu **Autentikasi perangkat ini** dan masuk dengan akun Tailscale Anda di halaman yang terbuka.
   - **Kunci autentikasi**: buat kunci autentikasi di konsol admin Tailscale, tempel ke **Kunci autentikasi**, opsional atur **Nama host (opsional)**, lalu tekan **Hubungkan dengan kunci autentikasi**. Gunakan cara ini saat Anda menyiapkan drone untuk orang lain, atau banyak drone sekaligus.

4. Tunggu **Terhubung**. Catat **Alamat IPv4** (100.x.y.z).

![Halaman Jaringan Pribadi Virtual dengan Aktifkan VPN Ya, Layanan Tailscale, tab Fleet Manager, Login web, dan Kunci autentikasi, serta Informasi VPN yang menampilkan Tidak terhubung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Jaringan Pribadi Virtual dengan Layanan diatur ke Tailscale, sebelum drone masuk (Tidak terhubung). Setelah masuk, Informasi VPN menampilkan detail koneksi.*

> **Matikan kedaluwarsa kunci untuk drone**
>
> Kunci perangkat Tailscale kedaluwarsa, dan drone dengan kunci yang kedaluwarsa akan keluar dari tailnet sampai ada yang memasukkannya lagi. Kolom **Berakhir** menunjukkan kapan. Di konsol admin Tailscale, nonaktifkan kedaluwarsa kunci untuk drone yang Anda pasang.

## 2. Masukkan laptop ke tailnet yang sama

Pasang Tailscale di laptop dan masuk dengan akun atau tailnet yang sama. Jalankan `tailscale status`: drone harus ada di daftar. Kemudian:

```bash
ping <drone tailscale ip>
```

Buka antarmuka web drone di `http://<drone tailscale ip>/`.

## 3. Kirim telemetri dan video ke laptop

1. Di UAVcast-Pro, buka **Stasiun Darat** dan tekan **Tambah tujuan**.
2. Di **IP atau host tujuan**, masukkan alamat IPv4 Tailscale **laptop** (jalankan `tailscale ip -4` di laptop).
3. Nyalakan sakelar **Aktifkan Telemetri** dan **Aktifkan Video**.
4. Izinkan UDP masuk 14550 dan 5600 di firewall laptop. Windows sering menganggap adaptor Tailscale sebagai jaringan publik.

Buka QGroundControl atau Mission Planner. Telemetri masuk lewat UDP 14550 dan video lewat UDP 5600.

## 4. Periksa kualitas koneksi

Kolom **Relay** di halaman **Jaringan Pribadi Virtual** menunjukkan apakah lalu lintas lewat relay Tailscale. Jalur lewat relay tetap berfungsi tetapi menambah penundaan. Beberapa operator seluler tidak mengizinkan koneksi langsung, jadi uji dengan operator yang Anda pakai terbang.

## Pemecahan masalah

- Tidak bisa ping drone: [VPN terhubung tetapi drone tidak bisa dijangkau](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/)
- Ping berhasil, tidak ada telemetri: [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/)
- Jika drone kemudian dipasangkan dengan Fleet Manager dan Anda memilih **Ganti VPN yang ada dengan jaringan Fleet Manager**, drone keluar dari tailnet Anda dan bergabung ke jaringan organisasi.

Source: https://docs.uavmatrix.com/id/guides/remote-access-tailscale/
