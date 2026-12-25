# VPN

> Letakkan dron dan stesen darat anda pada satu rangkaian persendirian dengan VPN Fleet Manager, atau rangkaian Tailscale atau ZeroTier anda sendiri, supaya telemetri dan video berfungsi melalui 4G/LTE.

Melalui 4G/LTE dron anda mendapat alamat daripada pengendali mudah alih yang tidak boleh dicapai oleh stesen darat anda. VPN menyelesaikannya: dron dan stesen darat menyertai rangkaian persendirian yang sama dan mendapat alamat tetap di dalamnya, di mana sahaja mereka berada dan apa jua rangkaian yang mereka guna. Buka **Rangkaian Persendirian Maya** di bar sisi.

Cara paling pantas ialah **VPN Fleet Manager**, yang disertakan dengan lesen UAVcast-Pro anda. Jika anda sudah menjalankan tailnet Tailscale atau rangkaian ZeroTier sendiri, UAVcast-Pro boleh menyertainya.

![Halaman Rangkaian Persendirian Maya dengan VPN didayakan, Tailscale dipilih, tab Fleet Manager, dan Maklumat VPN menunjukkan Tidak Bersambung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Rangkaian Persendirian Maya dengan Tailscale dipilih pada dron yang belum dipasangkan atau log masuk.*

## Yang mana patut saya guna?

|  | VPN Fleet Manager | Tailscale | ZeroTier |
| --- | --- | --- | --- |
| Akaun | Organisasi Fleet Manager anda (disertakan dengan lesen anda) | Akaun Tailscale anda sendiri | Rangkaian ZeroTier anda sendiri (diurus sendiri) |
| Sediakan pada dron | Satu klik semasa atau selepas pemasangan | Log masuk dengan pautan pelayar atau kunci pengesahan | Tampal ID rangkaian |
| Stesen darat | Disertai dari halaman **Rangkaian** Fleet Manager, dengan strim ditetapkan melalui pengikatan strim | Sertai tailnet anda | Sertai rangkaian anda |
| Paling sesuai untuk | Kebanyakan pengendali, dan setiap armada | Pasukan yang sudah menggunakan Tailscale | Pasukan yang sudah menggunakan ZeroTier |

Dron boleh berada pada satu VPN dalam satu masa melalui halaman ini.

> **UAVnet sedang dihentikan**
>
> UAVnet, pengawal ZeroTier yang dihoskan oleh UAVmatrix di uavnet.uavmatrix.com, sedang dihentikan dan digantikan dengan Fleet Manager. Jika dron anda menggunakan rangkaian UAVnet, pindahkannya ke VPN Fleet Manager. Butang **Buka Pengawal UAVNet** pada halaman ini membuka UAVnet.

## VPN Fleet Manager

VPN Fleet Manager ialah rangkaian persendirian organisasi anda, dijalankan oleh Fleet Manager pada klien Tailscale. Anda tidak perlukan akaun Tailscale.

1. Dalam Fleet Manager, buka **Rangkaian** dan pilih **Dayakan rangkaian VPN** jika ia belum dihidupkan. Lihat [Rangkaian dan VPN](https://docs.uavmatrix.com/ms/fleet-manager/network/).
2. [Pasangkan dron](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/) dan kekalkan **Dayakan VPN untuk UAV ini** ditandakan dalam wizard pemasangan. Dron yang sudah dipasangkan menyertai dari tab **Fleet Manager** pada halaman ini (lihat di bawah), atau dengan **Hantar ke dron** pada halaman **Rangkaian** Fleet Manager.
3. Letakkan setiap stesen darat pada rangkaian dari halaman **Rangkaian** Fleet Manager: [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).
4. Hantar strim kepadanya dengan [pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/). Fleet Manager menambah destinasi pada halaman [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) dron untuk anda.

Contoh persediaan penerbangan langkah demi langkah melalui 4G ada dalam [Terbang melampaui jarak visual melalui 4G](https://docs.uavmatrix.com/ms/guides/bvlos-4g/).

## Tailscale

Gunakan ini untuk tailnet anda sendiri, atau untuk VPN Fleet Manager pada dron yang sudah dipasangkan. UAVcast-Pro memasang Tailscale. Pilih cara dron log masuk pada salah satu daripada tiga tab.

**Log Masuk Web**

1. Tetapkan **Dayakan VPN** kepada **Ya** dan pilih **Tailscale** dalam **Perkhidmatan**.
2. Pada **Log Masuk Web**, pilih **Jana URL Log Masuk**, kemudian **Sahkan peranti ini**.
3. Log masuk ke Tailscale dalam tab baharu dan luluskan peranti.
4. Kembali ke UAVcast-Pro, statusnya bertukar kepada **Bersambung** dan memaparkan **Alamat IPv4**, **Nama hos** dan **Tailnet**.

**Kunci Pengesahan**

1. Dalam [konsol pentadbir Tailscale](https://login.tailscale.com/admin/settings/keys), jana kunci pengesahan. Jadikannya pra-diluluskan; jadikannya boleh digunakan semula jika anda menyediakan beberapa dron.
2. Dalam UAVcast-Pro, pilih **Tailscale**, buka **Kunci Pengesahan**, tampal kunci itu (`tskey-auth-…`) dan jika mahu, tetapkan **Nama hos (Pilihan)**.
3. Pilih **Sambung dengan Kunci Pengesahan**.

Gunakan ini untuk dron yang tiada pelayar di tangan, atau untuk menyediakan banyak dron dengan cara yang sama.

**Fleet Manager**

Jika dron sudah [dipasangkan dengan Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/) dan organisasi anda mempunyai VPN didayakan, pilih **Sambung ke VPN Fleet Manager**. Penyambungan boleh mengambil masa sehingga 30 saat. Status kemudian memaparkan **Disambungkan ke Fleet Manager**.

Belum dipasangkan lagi? Tab memaparkan **Tidak Dipasangkan dengan Fleet Manager** dan memautkan ke **Pergi ke Pemasangan Fleet Manager**.

Pasang Tailscale pada stesen darat, log masuk ke tailnet yang sama, dan gunakan alamat IP Tailscale-nya (`100.x.y.z`) sebagai destinasi pada Stesen Darat.

Apabila disambungkan, **Matikan Antara Muka** mematikan antara muka Tailscale tanpa log keluar, **Hidupkan Antara Muka** menghidupkannya semula, dan **Log keluar** mengeluarkan peranti daripada tailnet.

> **VPN Fleet Manager menggantikan log masuk Tailscale anda sendiri**
>
> VPN Fleet Manager berjalan di atas Tailscale dengan pelayan log masuk Fleet Manager sendiri. Menyambung kepadanya akan melog keluarkan dron dari tailnet anda sendiri. Jika sesi SSH anda berjalan melalui tailnet itu, ia akan terputus. Lakukan ini dari rangkaian tempatan.

## ZeroTier

Gunakan ini jika anda menjalankan rangkaian ZeroTier sendiri, contohnya dalam ZeroTier Central atau pada pengawal anda sendiri.

### Sertai dron

1. Dalam UAVcast-Pro, pergi ke **Rangkaian Persendirian Maya**.
2. Tetapkan **Dayakan VPN** kepada **Ya**.
3. Dalam **Perkhidmatan**, pilih **ZeroTier**.
4. Tampal ID rangkaian 16 aksara anda ke dalam **ID Rangkaian** dan pilih **Sertai Rangkaian**.
5. Benarkan dron dalam pengawal ZeroTier anda jika rangkaian itu persendirian. Panel **Rangkaian ZeroTier** kemudian memaparkan **Bersambung** dan **IP peranti**.

**ACCESS_DENIED** bermakna ahli itu belum dibenarkan.

### Sertai stesen darat

1. Pasang [ZeroTier One](https://www.zerotier.com/download/) pada komputer stesen darat.
2. Sertai ID rangkaian yang sama: pada Windows dan macOS dari ikon dulang atau bar menu ZeroTier (**Join New Network**); pada Linux dengan `sudo zerotier-cli join <network-id>`.
3. Benarkan dalam pengawal anda dan catat alamat IP yang diperolehinya.

Pada [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/), tetapkan **IP atau Hos Destinasi** kepada IP **ZeroTier** stesen darat. Telemetri dan video kini melalui VPN.

> **Beralih antara Wi-Fi dan 4G**
>
> ZeroTier dan Tailscale mengikut rangkaian terbaik yang ada. Anda boleh mula pada Wi-Fi di lapangan dan pautan itu beralih ke modem apabila Wi-Fi hilang jarak, tanpa menukar sebarang alamat.

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Nota |
| --- | --- | --- | --- |
| **Dayakan VPN** | **Tidak** | **Ya**, **Tidak** |  |
| **Perkhidmatan** | **ZeroTier** | **ZeroTier**, **Tailscale** | Dilumpuhkan sehingga VPN didayakan. |
| **ID Rangkaian** (ZeroTier) | kosong | ID rangkaian ZeroTier 16 aksara | Daripada pengawal ZeroTier anda sendiri. |
| **Kunci Pengesahan** (Tailscale) | kosong | `tskey-auth-…` |  |
| **Nama hos (Pilihan)** (Tailscale) | nama hos sistem | teks | Nama yang dipaparkan dalam konsol pentadbir Tailscale. |

## Penyelesaian masalah

| Gejala | Semak |
| --- | --- |
| ZeroTier memaparkan **ACCESS_DENIED** | Benarkan ahli itu dalam pengawal ZeroTier anda. |
| Bersambung, tetapi tiada telemetri di stesen darat | Destinasi masih menggunakan IP LAN. Gunakan IP VPN stesen darat, dan benarkan UDP 14550 dan 5600 dalam tembok apinya. |
| *Tiada Maklumat VPN Tersedia* | VPN dilumpuhkan atau perkhidmatan tidak berjalan. Semak **Dayakan VPN** dan **Log Tindakan**. |
| Log masuk web Tailscale memaparkan *Tiada URL pengesahan* | Gunakan tab **Kunci Pengesahan** sebagai ganti. |

Antara muka muncul pada halaman [Rangkaian](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/networks/) sebagai `zt…` (ZeroTier) atau `tailscale0`, dengan tanda **VPN**.

Masih buntu? Lihat [VPN bersambung tetapi dron tidak boleh dicapai](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/
