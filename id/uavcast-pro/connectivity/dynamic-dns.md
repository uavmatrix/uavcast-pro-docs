# DNS dinamis

> Jaga nama host tetap mengarah ke IP publik drone yang berubah dengan DNS Dinamis UAVcast-Pro (No-IP, DynDNS, DuckDNS, atau URL generik), dan kapan VPN adalah pilihan yang lebih baik.

DNS dinamis menjaga nama host, misalnya `mydrone.ddns.net`, tetap mengarah ke alamat IP publik drone yang sedang berlaku. UAVcast-Pro memeriksa IP publik setiap 5 menit dan memperbarui penyedia DNS Anda saat IP berubah. Buka **DNS Dinamis** di bilah samping.

> **Kebanyakan link seluler justru memerlukan VPN**
>
> DNS dinamis hanya membantu jika IP publik drone bisa menerima koneksi masuk. Sebagian besar operator seluler menempatkan kartu SIM di balik carrier-grade NAT, sehingga IP publik itu milik operator, bukan milik drone Anda. Gunakan [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/) kecuali SIM Anda punya alamat IP publik (sering disebut “statis” atau “M2M”).

DNS dinamis tidak mengubah tujuan telemetri dan video UAVcast-Pro: keduanya selalu dikirim ke alamat IP di [Stasiun Darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/). Fungsinya untuk menjangkau antarmuka web drone atau SSH dari luar.

## Atur DNS dinamis

1. Buat nama host di penyedia DNS Anda (No-IP, DynDNS, atau DuckDNS).
2. Di UAVcast-Pro, buka **DNS Dinamis**. Atur **Aktifkan DNS Dinamis?** ke **Ya**.
3. Pilih **Sistem DNS** Anda.
4. Masukkan nama pengguna akun Anda (kolomnya berlabel **Konfigurasi DNS Dinamis**), **Kata sandi** Anda, dan nama host di **Alias**. Untuk DuckDNS, masukkan token Anda di kolom nama pengguna dan isi apa saja di **Kata sandi** (formulir mewajibkannya, DuckDNS mengabaikannya). Kolom tersimpan saat Anda meninggalkannya.
5. Pilih **Hubungkan** untuk memulai pembaru. Pembaru langsung mengirim IP saat ini lalu memeriksa setiap 5 menit. **Putuskan** menghentikannya.

![Manajer DNS Dinamis dengan Aktifkan DNS Dinamis? diatur ke Tidak, kolom nama pengguna, kata sandi, dan alias kosong, serta Sistem DNS noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Manajer DNS Dinamis sebelum diaktifkan.*

## Referensi pengaturan

| Pengaturan | Default | Nilai | Catatan |
| --- | --- | --- | --- |
| **Aktifkan DNS Dinamis?** | **Tidak** | **Ya**, **Tidak** |  |
| **Sistem DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Umum** |  |
| **URL DNS** | kosong | URL pembaruan | Hanya untuk **Umum**. URL pembaruan kompatibel DynDNS dari penyedia Anda. |
| **Konfigurasi DNS Dinamis** (nama pengguna) | kosong |  | Nama pengguna akun DNS Anda, atau token untuk DuckDNS. Antarmuka memberi label ini dengan janggal; ini adalah nama pengguna. |
| **Kata sandi** | kosong |  | Kata sandi akun DNS Anda. Wajib diisi formulir; diabaikan untuk DuckDNS. |
| **Alias** | kosong | nama host | Nama host yang diperbarui, misalnya `mydrone.ddns.net`. |
| Interval pembaruan | 5 menit | tetap |  |

Baris **DNS Dinamis** di [Dasbor](https://docs.uavmatrix.com/id/uavcast-pro/dashboard/) menampilkan apakah pembaru sedang berjalan. **Log Aksi** menampilkan setiap pembaruan dan balasan penyedia.

Source: https://docs.uavmatrix.com/id/uavcast-pro/connectivity/dynamic-dns/
