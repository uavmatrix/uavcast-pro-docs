# Rangkaian dan VPN

> Dayakan VPN WireGuard peribadi organisasi anda di Fleet Manager, sambungkan dron dan komputer riba stesen darat, dan urus jadual peranti.

Setiap organisasi boleh mempunyai VPN peribadinya sendiri: rangkaian mesh WireGuard antara dron dan stesen darat anda, dikendalikan oleh Fleet Manager. Padanya, setiap peranti mendapat alamat `100.x.y.z` yang tetap dan boleh berhubung terus antara satu sama lain, sama ada ia berada pada 4G, Wi-Fi atau satelit, tanpa port forwarding atau alamat IP awam.

Fleet Manager menggunakan rangkaian ini untuk menghalakan [pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/): video dan MAVLink daripada dron ke komputer riba tempat juruterbang menjalankan QGroundControl atau Mission Planner.

Semua ini terdapat pada **Rangkaian** (bar sisi **Pengurusan armada → Rangkaian**).

## Bilakah saya perlukan VPN?

VPN ialah **pilihan**: Fleet Manager memaparkan, memetakan dan mengawal dron tanpanya, melalui sambungan disulitkan dron itu sendiri. Hidupkannya apabila anda mahu strim sampai ke stesen darat.

| VPN disyorkan | VPN tidak diperlukan |
| --- | --- |
| Dron dan stesen darat berada pada rangkaian berbeza (4G, tapak jauh) | Dron dan stesen darat berada pada Wi-Fi tempatan yang sama |
| Anda mahu strim video dan telemetri secara terus | Anda menggunakan pautan telemetri USB atau bersiri secara terus |
| Anda perlukan pautan disulitkan antara tapak | Anda sedang menguji dalam persekitaran terkawal |
| Anda beroperasi merentas beberapa lokasi |  |

## Dayakan VPN

Pemilik dan Admin sahaja.

1. Buka **Rangkaian**. Jika VPN tidak aktif, halaman memaparkan **Dayakan rangkaian VPN** dengan apa yang diberikannya: sambungan selamat berasaskan WireGuard, penstriman video dan telemetri berkependaman rendah, dan berfungsi pada mana-mana rangkaian.
2. Pilih **Dayakan rangkaian VPN**.

![Halaman Rangkaian sebelum VPN didayakan bagi organisasi tanpa VPN, dengan kad Dayakan rangkaian VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Halaman Rangkaian sebelum VPN didayakan, dengan tiga manfaat dan butang Dayakan rangkaian VPN.*

Apabila VPN aktif, halaman memaparkan empat pembilang (**Jumlah peranti**, **Dalam talian**, **UAV**, **Stesen darat**) dan tiga tab: **Peranti**, **Pengikatan strim** dan **Tetapan**.

![Halaman Rangkaian tab Peranti dengan kaunter status dan jadual peranti bersambung](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Rangkaian → Peranti bagi pengendali besar: Jumlah peranti 51, Dalam talian 39, UAV 44, Stesen darat 7, dan jadual Peranti bersambung.*

## Letakkan dron pada VPN

Dron tidak pernah memerlukan arahan manual. Ada dua cara:

- **Semasa memasangkan.** Jika VPN didayakan sebelum anda memasangkan, langkah **Sambungan VPN** dalam wizard menyambungkan dron. Lihat [Tambah dron pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).
- **Hantar ke dron.** Bagi dron yang dipasangkan sebelum VPN didayakan, kad **Hantar ke dron** pada tab **Peranti** menyenaraikan setiap dron yang tidak berada pada rangkaian anda. Pilih **Sambung** di sebelah dron untuk menghantar tetapan VPN kepadanya. Dron mesti dalam talian.

Jika dron sudah berada pada rangkaian Tailscale lain, ia mempunyai lencana **VPN sedia ada**. **Sambung** kemudian meminta pengesahan (**Sambungan VPN sedia ada dikesan**) dan **Ganti & sambung** memindahkannya ke rangkaian organisasi anda.

Dron muncul dalam **Peranti bersambung** dengan jenis **UAV** dan alamat VPN-nya, dan halaman UAV mendapat butang **Buka melalui VPN**.

## Letakkan stesen darat pada VPN

Stesen darat menyertai dengan satu arahan Tailscale daripada **Sambungkan peranti**. Ikut [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).

## Peranti bersambung

Jadual menyenaraikan setiap peranti pada rangkaian:

| Lajur | Memaparkan |
| --- | --- |
| **Status** | Dalam talian atau luar talian pada VPN |
| **Peranti** | Nama dan nama hos |
| **Jenis** | **UAV**, **GCS** atau **Tidak diketahui**. Peranti yang tidak diketahui mempunyai butang **Konfigurasikan**. |
| **Alamat IP** | Alamat VPN peranti (`100.x.y.z`) |
| **Lapor diri terakhir** | Bila kali terakhir peranti dilihat pada rangkaian |

Pilih **Segerakkan** untuk menyegarkan senarai daripada pelayan VPN. Menu tindakan setiap baris mempunyai:

- **Namakan semula**: nama yang mudah dibaca, contohnya "Komputer riba lapangan – Pasukan Utara".
- **Tukar jenis**: tukar antara **UAV**, **GCS** dan **Tidak diketahui**. Untuk UAV, pilih dron yang dipasangkan yang berkaitan.
- **Buang peranti**: keluarkan peranti daripada rangkaian. Untuk dron, Fleet Manager memberitahunya supaya keluar daripada VPN, dan pengikatan strimnya dibuang.

### Konfigurasikan peranti yang tidak diketahui

Stesen darat baharu muncul sebagai **Tidak diketahui**, dan banner mengira peranti yang perlu dikonfigurasikan. Pilih **Konfigurasikan** dan jawab **Apakah jenis peranti ini?**

- **Stesen kawalan darat (GCS):** komputer yang menjalankan QGroundControl, Mission Planner atau yang seumpamanya. Ia akan **terima** video dan telemetri dan tersedia untuk pengikatan strim.
- **Dron / UAV:** dron dengan UAVcast-Pro. Pilih dron yang dipasangkan yang berkaitan, supaya anda dapat mengurus penstrimannya.

Pilih **Teruskan**, kemudian **Selesaikan persediaan**.

## Tab Tetapan

**Zon bahaya → Padam rangkaian** memadam VPN secara kekal, semua peranti bersambung, semua kunci pengesahan dan semua pengikatan strim. Peranti akan keluar daripada rangkaian, dan anda perlu menyambungkan semula setiap stesen darat dan dron.

Memadam rangkaian juga mematikan VPN bagi organisasi, dan UAV dalam talian diberitahu supaya keluar daripada VPN. Halaman Rangkaian kemudian memaparkan semula **Dayakan rangkaian VPN**, yang mencipta rangkaian baharu yang kosong. Tiada suis berasingan untuk mematikan VPN: **Padam rangkaian** ialah cara untuk melakukannya.

## Keperluan rangkaian

| Peranti | Perlu trafik keluar |
| --- | --- |
| Dron (sambungan Fleet Manager) | HTTPS (TCP 443) ke `fleet-manager.uavmatrix.com`, TCP 8883 untuk MQTT melalui TLS |
| Dron dan stesen darat (VPN) | HTTPS (TCP 443) ke `vpn-connect.uavmatrix.com`, serta UDP untuk WireGuard. Tailscale menggunakan UDP 41641 secara lalai. |

Kebanyakan rangkaian mudah alih dan pejabat membenarkan ini. Jika peranti menyertai VPN tetapi tidak dapat berhubung antara satu sama lain, lihat [VPN bersambung tetapi tidak dapat mencapai dron](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/).

Apabila dua peranti tidak dapat berhubung secara terus melalui UDP, trafik mereka diteruskan melalui pelayan geganti DERP awam Tailscale melalui HTTPS (TCP 443). Ia kekal disulitkan dari hujung ke hujung, tetapi geganti menambah lengah, jadi benarkan UDP keluar jika boleh.

Source: https://docs.uavmatrix.com/ms/fleet-manager/network/
