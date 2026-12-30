# Sambungan

> Sambung MavCraft GCS melalui USB, UDP atau TCP, atau ke dron UAVcast melalui 4G atau 5G dengan ID Sambungannya. Tambah kenderaan, simpan armada dan cuba demo.

Buka laci **Sambungan** dengan mengklik cip pautan pada bar atas. Ia menunjukkan apa yang anda sambung, dan di situlah anda menyambung, menambah kenderaan dan mencuba demo.

![Laci Sambungan, bersambung ke pautan UDP](https://docs.uavmatrix.com/ms/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Dua cara untuk menyambung

Bahagian **Sambung** mempunyai dua tab:

- **Tempatan:** kenderaan berdekatan, melalui USB, radio telemetri, Wi-Fi atau port rangkaian pada komputer ini.
- **UAVcast 4G/5G:** dron yang menjalankan UAVcast-Pro di mana-mana sahaja di internet, melalui 4G atau 5G, tanpa pemajuan port dan tanpa VPN.

## Sambung pautan tempatan

![Panel Sambung pada tab Tempatan: butang Cari kenderaan, kotak semak Sambung semasa mula, dan pilihan Sambungan manual Bersiri, UDP dan TCP dengan port dengar serta butang Sambung](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Buka **Sambungan** dan kekal pada tab **Tempatan**.

2. Klik **Cari kenderaan**. MavCraft mencari kenderaan pada UDP 14550, pada TCP 5760 dan pada autopilot USB atau radio telemetri. Hidupkan **Sambung semasa mula** jika anda mahu ini berlaku setiap kali aplikasi dibuka.

3. Atau pilih pautan di bawah **Terkini**, atau buka **Sambungan manual** dan pilih jenisnya:

   - **Bersiri:** pilih port dan kadar baud (dari 9600 hingga 921600).
   - **UDP:** port dengar (14550 ialah yang biasa digunakan).
   - **TCP:** hos dan port. Simulator mendengar pada TCP 5760.

## Sambung ke dron UAVcast (4G/5G)

Mula-mula, pada dron:

![Halaman Stesen Darat UAVcast-Pro: suis Pautan terus dihidupkan, dan kotak ID Sambungan mempunyai butang Salin](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Dalam UAVcast-Pro, buka **Stesen Darat**.
2. Hidupkan **Pautan terus**, dan salin **ID Sambungan** dron itu. Panjangnya 64 aksara, menggunakan digit 0 hingga 9 dan huruf a hingga f.

Kemudian, dalam MavCraft:

![Panel Tukar pautan dengan tab UAVcast 4G/5G dipilih: kotak ID Sambungan, medan Nama, butang Tambah kenderaan yang tidak aktif, dan pautan Tunjuk ID Sambungan komputer ini](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Buka **Sambungan** dan pilih tab **UAVcast 4G/5G**.
2. Tampal ID Sambungan. Beri dron nama jika anda mahu, dan pilih **Sambung**.
3. MavCraft menunjukkan **Menunggu kelulusan** dan kod kelulusan. Dalam UAVcast-Pro, di bawah **Stesen Darat › Pautan terus**, taip kod ini pada permintaan dan benarkannya.

![Gesaan kelulusan UAVcast-Pro: permintaan MavCraft untuk menyambung, dengan enam kotak kod untuk kod 6 digit, dan butang Tolak, Benarkan lihat sahaja dan Benarkan](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Selepas anda membenarkannya, telemetri dan video bermula dengan sendirinya. Cip menunjukkan sama ada laluan itu **Terus** atau **Geganti**. Geganti hanya digunakan apabila laluan terus disekat, dan pautan kekal disulitkan dalam kedua-dua keadaan.

Jika anda perlukan kod, anda juga boleh salin ID Sambungan komputer ini sendiri dengan **Tunjuk ID Sambungan komputer ini**. Hanya benarkan permintaan yang menunjukkan kod yang anda jangka, kerana nama boleh dipalsukan.

> **nota**
>
> Menghidupkan Pautan terus pada dron memerlukan akaun admin dalam UAVcast-Pro. Pautan kekal mati pada dron yang tiada akaun admin.

## Tambah kenderaan

Klik **Tambah kenderaan** untuk terbang lebih daripada satu kenderaan serentak. Kenderaan yang sudah bersambung kekal bersambung. Kenderaan baharu menyertai armada dengan sendirinya melalui pautannya sendiri: ID Sambungan pada tab UAVcast, atau port UDP, alamat TCP atau port USB pada tab Tempatan.

Setiap kenderaan memerlukan pautannya sendiri. Jika dua kenderaan berkongsi ID sistem yang sama, MavCraft menawarkan untuk memberi salah satu daripadanya ID baharu, yang akan memulakan semula autopilot dron itu. Dron mesti dinyahdiarmkan dahulu.

## Kad status

![Kad status semasa bersambung: label Bersambung dengan butang Putuskan, butang simpan dan Tambah kenderaan, serta satu baris pautan UDP dengan menu ⋯nya](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Kad status di bahagian atas menunjukkan berapa pautan dibuka dan berapa kenderaan OK, menunggu atau hilang. Setiap pautan ialah satu baris:

- **Tapis kenderaan** mencari kenderaan mengikut nama atau pautan.
- Menu **⋯** pada baris memuat tindakan pautan itu, seperti menyalin ID Sambungan atau menutup pautan.
- **Klik dua kali** nama untuk menamakannya semula.
- **Putuskan semua** menutup setiap pautan.

## Armada disimpan

![Bahagian Armada disimpan dengan armada bernama Survey team, tiga pautan, dan butang untuk simpan ke fail, padam dan buka, serta Buka fail armada](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-fleets.webp)

**Armada disimpan** menyimpan satu set pautan di bawah satu nama, supaya anda boleh membuka beberapa kenderaan bersama. Sambungkan dron anda, kemudian tekan butang simpan di sebelah **Tambah kenderaan**. Klik **Buka** untuk menyambung semula kepada semuanya, atau simpan armada ke fail dan buka pada komputer lain.

## Kedudukan anda

![Bahagian Kedudukan anda: sumber GPS melalui bersiri/USB, port bersiri, baud 9600, Belum ada fix, dan Kedudukan hilang selepas 3 saat](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-position.webp)

Memberitahu MavCraft di mana **anda** berada. Ikut saya dan penjejak antena memerlukannya. Pilih **Sumber**:

- **GPS melalui bersiri/USB:** penerima GPS yang dipasang pada komputer ini.
- **NMEA melalui TCP** atau **UDP:** aplikasi telefon yang berkongsi GPSnya melalui Wi-Fi.
- **Lokasi komputer ini:** mudah, tetapi selalunya hanya tepat dalam lingkungan puluhan meter.

**Kedudukan hilang selepas** ialah tempoh Ikut saya menunggu kedudukan baharu sebelum kenderaan berhenti dan tahan.

## Demo

![Bahagian Demo laci Sambungan: butang Mula mod demo dan butang yang membuka lebih banyak simulator, dengan penerangan ringkas](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** memulakan empat dron simulasi yang terbang mengikut misi sendiri, dengan video, amaran dan trafik udara simulasi. Tiada apa di sini menyentuh perkakasan sebenar. Ambil alih bila-bila masa: tukar mod, ARM atau muat naik misi. Menyambung kenderaan sebenar menamatkan demo.

- **Mula mod demo** memulakan demo empat dron.
- Di bawah **Lebih simulator** anda boleh memulakan satu simulator ArduCopter atau PX4, sekumpulan 2 hingga 20 kopter, atau penerbangan belon atau roket.
- Bagi kawanan, pilih bilangan kopter, susun atur darat (garisan, grid atau bulatan) dan jarak antara mereka, dari 3 hingga 50 m.

Demo melabelkan dirinya di mana-mana ia berjalan. Hentikannya dari tempat yang sama.

## Lanjutan

**Lanjutan** menyimpan tetapan yang kebanyakan orang tidak pernah ubah.

### Stesen darat

![Tetapan Stesen darat: ID Sistem MAVLink 255, Pancarkan heartbeat dihidupkan, Lihat sahaja pada peranti ini dimatikan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-ground-station.webp)

- **ID Sistem MAVLink:** ID yang digunakan aplikasi ini untuk menghantar, dari 1 hingga 255. 255 ialah ID stesen darat yang biasa. Gunakan yang lain apabila dua stesen darat mengawal kenderaan yang sama.
- **Pancarkan heartbeat:** memberitahu kenderaan bahawa stesen darat ada. [failsafe GCS](https://docs.uavmatrix.com/ms/mavcraft/settings/safety/#gcs-link) memerlukannya.
- **Lihat sahaja pada peranti ini:** menghentikan aplikasi ini daripada menghantar apa-apa yang mengubah kenderaan. Melalui pautan UDP atau TCP biasa, hanya MavCraft yang menguatkuasakan ini, bukan kenderaan.

### Pemajuan MAVLink

![Tetapan pemajuan MAVLink: Dayakan dimatikan dan nama hos localhost:14445](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-forwarding.webp)

Hantar apa sahaja yang dihantar kenderaan kepada program lain, contohnya QGroundControl atau skrip anda sendiri. Taip alamat dan port program itu dalam **Nama hos**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Tetapan Cursor-on-Target: Hantar kenderaan dimatikan, alamat 239.2.3.1:6969, callsign UAV dan Tunjuk sebagai Mesra](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-cot.webp)

Tunjuk kenderaan anda pada peta dalam ATAK, WinTAK dan iTAK.

1. Hidupkan **Hantar kenderaan**.
2. Kekalkan alamat `239.2.3.1:6969` jika peranti TAK berada pada rangkaian yang sama. Jika tidak, taip alamat satu peranti TAK, atau alamat input UDP pelayan TAK.
3. Pilih **Callsign**. ID kenderaan ditambah padanya, contohnya UAV-1.

### Kadar telemetri

![Tetapan kadar telemetri: Kadar Auto, kira-kira 3.7 kB/s daripada kenderaan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-rates.webp)

Seberapa kerap kenderaan menghantar datanya. **Auto** sesuai untuk kebanyakan pautan. Pilih **Tersuai** untuk radio yang perlahan, dan turunkan kadar sehingga anggaran muat. Radio pada 57600 baud membawa kira-kira 5 kB/s. **Kenderaan** membiarkan kadar seperti yang sudah ada pada kenderaan.

### Penandatanganan mesej

![Tetapan penandatanganan mesej: medan frasa laluan dengan Hasilkan kunci dan Kunci rawak, kunci itu, Hantar kunci ke kenderaan, Buang kunci daripada kenderaan, Tandatangani pautan saya dan Terima mesej tanpa tandatangan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/link-signing.webp)

Dengan penandatanganan dihidupkan, hanya stesen darat dengan kunci yang sama boleh mengarahkan kenderaan.

1. Sambung melalui pautan yang anda percaya, seperti USB.
2. Taip frasa laluan dan klik **Hasilkan kunci**, atau klik **Kunci rawak**.
3. Klik **Hantar kunci ke kenderaan**.
4. Hidupkan **Tandatangani pautan saya** dan sambung semula.

Frasa laluan yang sama memberi kunci yang sama dalam Mission Planner. Simpan salinannya. Jika anda hilang kunci, sambung ke kenderaan ArduPilot melalui USB, yang berfungsi tanpanya, dan buang kunci di situ.

Source: https://docs.uavmatrix.com/ms/mavcraft/connections/
