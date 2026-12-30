# Modem 4G bersambung tetapi tiada internet

> Modem LTE menunjukkan isyarat dan pengendali tetapi drone tiada internet? Semak jenis modem, APN, PIN SIM dan data, keutamaan rangkaian dan laluan lalai.

Halaman **Modem** menunjukkan isyarat, pengendali dan mungkin alamat IP, namun drone tidak dapat mencapai internet: VPN tidak dapat bersambung, lesen tidak dapat disemak, dan video serta telemetri tidak pernah sampai ke stesen darat melalui LTE.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Tiada Modem Bersambung | Linux tidak nampak modem, atau ia tiada kuasa | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/#check-1) |
| Ralat yang menyebut modem HiLink, atau tiada butang Sambung untuk kad USB | Jenis modem yang salah | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/#check-2) |
| Didaftarkan pada rangkaian, tetapi tiada alamat IPv4 | APN atau PIN yang salah, atau tiada data pada SIM | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/#check-3) |
| Modem mempunyai alamat IP, tetapi internet masih melalui Wi-Fi | Keutamaan rangkaian memihak kepada Wi-Fi | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/#check-4) |
| Berfungsi di rumah, tidak di lapangan (atau sebaliknya) | Perayauan, liputan, atau rangkaian rumah pada subnet modem | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/#check-5) |

![Halaman Modem UAVcast-Pro dengan Tradisional (PPP) dipilih dan panel Tiada Modem Bersambung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Halaman Modem dengan Tradisional (PPP) dipilih dan tiada modem dipalamkan. Apabila modem bersambung, kad di sebelah kanan memaparkan kualiti isyarat, status, pengendali dan maklumat IPv4.*

## Semakan 1: Adakah modem dikesan?

Jika halaman memaparkan **Tiada Modem Bersambung**:

1. Semak bahawa lampu kuasa modem menyala dan ia terletak kukuh dalam port USB.
2. Modem boleh menarik arus lebih besar daripada yang dibekalkan oleh port USB Raspberry Pi. Perhatikan baris **Bekalan kuasa** pada papan pemuka. Jika ia berbunyi **Voltan terlalu rendah - gunakan bekalan kuasa yang lebih kuat**, betulkan kuasa dahulu: [Voltan rendah dan CPU diperlahankan](https://docs.uavmatrix.com/ms/troubleshooting/undervoltage-and-throttling/).
3. Pada Pi, jalankan `lsusb` untuk melihat modem, dan `mmcli -L` untuk melihat sama ada ModemManager menjumpainya. Modem HiLink tidak muncul dalam `mmcli`; ia muncul sebagai antara muka rangkaian dalam `ip addr`.

Modem akan muncul pada halaman dengan sendirinya apabila ia dikesan.

## Semakan 2: Pilih jenis modem yang betul

Terdapat dua jenis modem USB, dan **Jenis modem** mesti sepadan dengan modem anda.

|  | **HiLink** | **Tradisional (PPP)** |
| --- | --- | --- |
| Cara Linux melihatnya | Penyesuai rangkaian (modem itu ialah penghala kecil) | Modem yang diurus oleh ModemManager |
| Siapa yang bersambung | Modem itu sendiri, secara automatik | UAVcast-Pro, dengan butang **Sambung** dan **Putuskan** |
| Contoh Huawei | E3372**h** | E3372**s** |

Jika anda memilih **Tradisional (PPP)** untuk modem HiLink, log menyebut *HiLink modem detected … Please change your modem type to 'HiLink' in settings.* Tukar **Jenis modem** dan ralat itu hilang.

## Semakan 3: APN, PIN dan SIM

Untuk modem **Tradisional (PPP)**:

1. Biarkan **Nama Titik Akses (Pilihan)** kosong dahulu. UAVcast-Pro kemudian mencuba APN lalai rangkaian anda dan APN yang diketahui untuk SIM itu, dan mengingati yang berfungsi (*Found a working … it will be used from now on* dalam log).
2. Jika itu gagal, masukkan APN yang diberikan pembekal anda untuk data mudah alih. Sesetengah pembekal juga memerlukan **Nama pengguna (Pilihan)** dan **Kata laluan (Pilihan)**.
3. Jika SIM mempunyai PIN, masukkannya dalam **Kod PIN (Pilihan)**, atau nyahdayakan PIN dengan meletakkan SIM dalam telefon. **Perlu Buka Kunci** di bawah **Maklumat Modem** menunjukkan sama ada SIM dikunci.
4. Letakkan SIM dalam telefon dan semak bahawa data mudah alih berfungsi dan pelan anda masih mempunyai data.

Untuk modem **HiLink**, APN ditetapkan dalam halaman web modem itu sendiri, biasanya di `http://192.168.8.1`. Bukanya dari Pi, atau palamkan modem ke komputer riba.

> **UAVcast-Pro terus mencuba**
>
> Modem Tradisional bersambung semasa but dan menyambung semula selepas kehilangan isyarat dengan sendirinya. Jika modem bersambung tanpa mendapat alamat, UAVcast-Pro menukarnya kepada mod IP mentah dan mencuba semula. Beri masa seminit selepas but sebelum anda menukar tetapan.

## Semakan 4: Jadikan modem laluan lalai

Jika Pi juga bersambung ke Wi-Fi atau Ethernet, trafik keluar melalui antara muka yang mempunyai keutamaan, bukan semestinya modem.

1. Pergi ke **Rangkaian**.
2. Di bawah **Keutamaan Rangkaian**, pilih **Keutamaan Modem (Mod Luar)** sebelum terbang. **Keutamaan WiFi (Mod Dalam)** menjimatkan data selular di rumah tetapi menghantar semuanya melalui Wi-Fi.
3. Dalam **Antara Muka Rangkaian**, semak bahawa antara muka modem ditanda **Lalai** dan bahawa **Get Laluan Lalai** menunjukkan *via* antara muka modem.

![Halaman Rangkaian dengan Keutamaan Rangkaian ditetapkan kepada Auto dan jadual antara muka menunjukkan wlan0 sebagai lalai](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/networks.webp)

*Halaman Rangkaian dengan Auto (Lalai Sistem) aktif dan Wi-Fi (wlan0) sebagai laluan lalai. Pilih Keutamaan Modem (Mod Luar) di sini untuk menghala melalui modem.*

Uji dari Pi melalui modem sahaja:

```bash
ping -c 3 -I wwan0 1.1.1.1   # Modem Tradisional (nama antara muka mungkin berbeza)
ip route                     # baris "default via" pertama ialah laluan yang digunakan
```

## Semakan 5: Masalah khusus di lapangan

- **Perayauan**: SIM yang digunakan di luar negara mungkin memerlukan perayauan diaktifkan oleh pembekal. Semak dalam telefon dengan SIM yang sama.
- **Liputan**: lihat **Kualiti Isyarat** dan **Teknologi**. Sesetengah SIM IoT hanya berfungsi pada jalur atau teknologi tertentu.
- **Konflik subnet**: modem HiLink memberikan alamat `192.168.8.x`. Jika rangkaian rumah atau pejabat anda juga menggunakan `192.168.8.0/24`, penghalaan akan rosak. Tukar LAN atau subnet modem.

## Masih tiada internet?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pengurus Modem** dipilih, tambah output `mmcli -m 0` dan `ip route`, dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)** bersama model modem dan pembekal anda.

Berkaitan: [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/) · [Rangkaian](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/networks/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/
