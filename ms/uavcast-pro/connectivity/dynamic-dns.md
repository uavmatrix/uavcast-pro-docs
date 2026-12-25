# DNS dinamik

> Pastikan nama hos sentiasa menunjuk ke IP awam dron yang berubah dengan DNS Dinamik UAVcast-Pro (No-IP, DynDNS, DuckDNS atau URL umum), dan bila VPN ialah pilihan yang lebih baik.

DNS dinamik memastikan nama hos, seperti `mydrone.ddns.net`, sentiasa menunjuk ke alamat IP awam semasa dron. UAVcast-Pro menyemak IP awam setiap 5 minit dan mengemas kini pembekal DNS anda apabila ia berubah. Buka **DNS Dinamik** di bar sisi.

> **Kebanyakan pautan selular memerlukan VPN sebaliknya**
>
> DNS dinamik hanya membantu jika IP awam dron boleh menerima sambungan masuk. Kebanyakan pengendali mudah alih meletakkan kad SIM di sebalik NAT peringkat pembawa, jadi IP awam dimiliki oleh pengendali, bukan dron anda. Gunakan [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/) melainkan SIM anda mempunyai alamat IP awam (selalunya “statik” atau “M2M”).

DNS dinamik tidak menukar tempat UAVcast-Pro menghantar telemetri dan video: ia sentiasa pergi ke alamat IP pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/). Ia untuk mencapai antara muka web atau SSH dron dari luar.

## Cara menyediakannya

1. Cipta nama hos dengan pembekal DNS anda (No-IP, DynDNS atau DuckDNS).
2. Dalam UAVcast-Pro, pergi ke **DNS Dinamik**. Tetapkan **Dayakan DNS Dinamik?** kepada **Ya**.
3. Pilih **Sistem DNS** anda.
4. Masukkan nama pengguna akaun anda (medan itu dilabel **Konfigurasi DNS dinamik**), **Kata laluan** anda dan nama hos dalam **Alias**. Untuk DuckDNS, letakkan token anda dalam medan nama pengguna dan apa-apa sahaja dalam **Kata laluan** (borang memerlukannya, DuckDNS mengabaikannya). Medan disimpan secara automatik apabila anda beralih daripadanya.
5. Pilih **Sambung** untuk memulakan pengemas kini. Ia menghantar IP semasa serta-merta dan kemudian menyemak setiap 5 minit. **Putuskan** menghentikannya.

![Pengurus DNS Dinamik dengan Dayakan DNS Dinamik? ditetapkan kepada Tidak, medan nama pengguna, kata laluan dan alias kosong, dan Sistem DNS noip](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dynamic-dns.webp)

*Pengurus DNS Dinamik sebelum ia didayakan.*

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Nota |
| --- | --- | --- | --- |
| **Dayakan DNS Dinamik?** | **Tidak** | **Ya**, **Tidak** |  |
| **Sistem DNS** | **No-IP** | **No-IP**, **DynDNS**, **DuckDNS**, **Umum** |  |
| **URL DNS** | kosong | URL kemas kini | Hanya untuk **Umum**. URL kemas kini serasi DynDNS daripada pembekal anda. |
| **Konfigurasi DNS dinamik** (nama pengguna) | kosong |  | Nama pengguna akaun DNS anda, atau token anda untuk DuckDNS. Antara muka melabel medan ini secara ganjil; ia ialah nama pengguna. |
| **Kata laluan** | kosong |  | Kata laluan akaun DNS anda. Diperlukan oleh borang; diabaikan untuk DuckDNS. |
| **Alias** | kosong | nama hos | Nama hos yang hendak dikemas kini, contohnya `mydrone.ddns.net`. |
| Sela kemas kini | 5 minit | tetap |  |

Baris **DNS Dinamik** pada [Papan pemuka](https://docs.uavmatrix.com/ms/uavcast-pro/dashboard/) menunjukkan sama ada pengemas kini sedang berjalan. **Log Tindakan** menunjukkan setiap kemas kini dan balasan pembekal.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/dynamic-dns/
