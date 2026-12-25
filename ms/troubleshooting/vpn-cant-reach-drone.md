# VPN bersambung tetapi tidak dapat mencapai drone

> VPN Fleet Manager, Tailscale atau ZeroTier berkata bersambung tetapi anda tidak dapat ping drone? Semak kebenaran, rangkaian atau tailnet, internet dan IP GCS.

Kedua-dua drone dan komputer riba anda berkata mereka berada pada VPN, tetapi `ping` ke alamat VPN drone tamat masa, antara muka web tidak dibuka melalui VPN, atau telemetri dan video tidak sampai.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Rangkaian ZeroTier memaparkan ACCESS_DENIED, atau tiada alamat IP | Drone tidak dibenarkan pada rangkaian itu | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/#check-1) |
| Drone baik-baik sahaja, tetapi komputer riba tidak mendapat alamat atau alamat yang salah | Komputer riba menyertai rangkaian atau tailnet lain | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/#check-2) |
| Tailscale berfungsi selama berminggu-minggu, kemudian berhenti | Kunci peranti telah tamat tempoh | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/#check-3) |
| VPN pada drone tidak pernah bersambung di lapangan | Drone tiada internet melalui modem | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/#check-4) |
| Ping berjaya, tetapi tiada telemetri atau video | Destinasi stesen darat menggunakan IP yang salah | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/#check-5) |

## Semakan 1: Benarkan drone pada rangkaian

**ZeroTier:**

1. Dalam UAVcast-Pro, buka **Rangkaian Persendirian Maya**. Semak bahawa **Dayakan VPN** ialah **Ya**, **Perkhidmatan** ialah **ZeroTier**, dan **ID Rangkaian** ialah yang daripada pengawal ZeroTier anda.
2. Lihat rangkaian anda di bawah **Rangkaian Disambungkan**. Jika lencana statusnya berbunyi **ACCESS_DENIED**, drone telah menyertai tetapi tidak dibenarkan.
3. Dalam pengawal ZeroTier anda, buka rangkaian dan benarkan ahli dengan ID nod drone.
4. Kembali ke UAVcast-Pro dan tunggu sehingga rangkaian menunjukkan status `OK` dan alamat IP. Itulah alamat yang anda gunakan dari komputer riba.

Pada rangkaian ZeroTier persendirian, setiap peranti yang menyertai (drone, komputer riba, tablet) mesti dibenarkan sekali dalam pengawal sebelum ia mendapat alamat. (Rangkaian UAVnet juga persendirian; UAVnet sedang dihentikan, jadi beralihlah ke VPN Fleet Manager.)

**Tailscale:** drone memaparkan **Bersambung** dengan **Alamat IPv4** (100.x.y.z) apabila ia berada dalam rangkaian. Jika ia berbunyi **Tidak bersambung**, gunakan **Log Masuk Web → Jana URL Log Masuk**, atau tab **Kunci Pengesahan** dengan kunci daripada konsol pentadbir Tailscale anda.

## Semakan 2: Letakkan komputer riba pada rangkaian yang sama

Kedua-dua hujung mesti berada pada rangkaian ZeroTier yang sama atau tailnet yang sama.

- **ZeroTier**: pada komputer riba, sertai ID Rangkaian yang sama dan benarkan komputer riba dalam pengawal anda juga. Pada Windows, semak ikon dulang ZeroTier; pada Linux jalankan `sudo zerotier-cli listnetworks`. Status mesti `OK`.
- **Tailscale**: klien Tailscale berada pada satu tailnet pada satu-satu masa. Pada komputer riba, jalankan `tailscale status`. Drone mesti ada dalam senarai. Jika tidak, komputer riba log masuk ke akaun atau tailnet lain.
- **VPN Fleet Manager**: jika drone dipasangkan dengan Fleet Manager dan VPN, ia berada pada rangkaian organisasi anda, bukan Tailscale peribadi anda. Sambungkan komputer riba dengan arahan yang diberikan Fleet Manager di bawah **Rangkaian** (`tailscale up --login-server=… --authkey=…`) dan jalankannya **pada komputer riba, jangan sekali-kali pada drone**. Lihat [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).

> **Pemasangan boleh menggantikan VPN drone**
>
> Apabila anda memasangkan drone dalam Fleet Manager dengan **Gantikan VPN sedia ada dengan rangkaian Fleet Manager**, drone meninggalkan rangkaian Tailscale semasanya dan menyertai rangkaian organisasi. Komputer riba pada tailnet lama tidak lagi dapat mencapainya.

## Semakan 3: Kunci Tailscale tamat tempoh

Kunci peranti Tailscale tamat tempoh. Apabila kunci drone tamat, ia gugur daripada tailnet sehingga ia log masuk semula. Medan **Tamat tempoh** pada halaman **Rangkaian Persendirian Maya** menunjukkan tarikhnya. Dalam konsol pentadbir Tailscale, anda boleh mematikan tamat tempoh kunci untuk drone, supaya ia tidak gugur di tengah-tengah projek.

## Semakan 4: Drone memerlukan internet dahulu

VPN berjalan melalui sambungan internet drone sendiri. Jika modem tiada internet, VPN memaparkan terputus atau tidak pernah mendapat alamat. Betulkan sambungan dahulu: [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).

## Semakan 5: Boleh dicapai, tetapi tiada data

Jika `ping <drone-vpn-ip>` berjaya:

- **Antara muka web**: buka `http://<drone-vpn-ip>/`. Pratonton langsung juga memerlukan port 8889 boleh dicapai melalui VPN.
- **Telemetri dan video**: ini dihantar *dari* drone *ke* alamat dalam **Stesen Darat → IP atau Hos Destinasi**. Ia mesti alamat VPN komputer riba, bukan alamat drone, dan bukan alamat Wi-Fi komputer riba. Kemudian lihat [Tiada telemetri](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/) atau [Tiada video](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/).
- **Perlahan, tetapi berfungsi**: Tailscale menunjukkan **Geganti** yang digunakan. Sambungan melalui geganti berfungsi tetapi menambah kelewatan. Sesetengah rangkaian selular tidak membenarkan sambungan terus, jadi geganti mungkin pilihan terbaik yang anda dapat pada pembekal itu.

## Masih tidak dapat dicapai?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pengurus VPN** dipilih dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, bersama output `zerotier-cli listnetworks` atau `tailscale status` dari kedua-dua drone dan komputer riba.

Berkaitan: [Tetapan VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/) · [Rangkaian Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/network/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/
