# Lesen dan pengaktifan

> Cara membeli lesen UAVcast-Pro, mengaktifkannya pada drone, menyemak slot peranti, memperbaharuinya dan memindahkannya ke Raspberry Pi atau kad SD baharu dengan menyahdaftar peranti lama.

UAVcast-Pro memerlukan kunci lesen yang diaktifkan pada setiap drone. Lesen dibeli di kedai UAVmatrix. Tampalkan kunci ke dalam **Aplikasi → Pengurus Lesen** pada drone dan pilih **Sahkan**. Setiap lesen mempunyai beberapa slot peranti. Mengaktifkan satu drone menggunakan satu slot; menyahdaftarnya membebaskan slot itu untuk drone lain.

> Anda memerlukan lesen UAVcast-Pro untuk mengaktifkan dron. Beli satu dalam kedai UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/ms/checkout) · [Lihat pelan dan harga](https://uavmatrix.com/ms/products)

## Beli lesen

Lesen dijual di [uavmatrix.com/products](https://uavmatrix.com/products/). Setiap lesen termasuk kemas kini untuk keseluruhan tempohnya dan [Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/), termasuk VPN untuk mencapai drone melalui 4G.

| Pelan | Slot peranti | Sah untuk |
| --- | --- | --- |
| Basic | 1 | 1 tahun |
| Silver | 2 | 1 tahun |
| Gold | 4 | 2 tahun |

Halaman kedai sentiasa memaparkan pelan dan harga semasa. Tiada lesen percubaan percuma.

Selepas pembayaran, e-mel pengesahan pesanan yang mengandungi **kunci lesen** akan diterima, iaitu lima kumpulan empat aksara.

Kunci itu juga terdapat dalam akaun kedai anda di bawah **Lesen**, bersama slot peranti dan tarikh tamat tempohnya.

> **Tempoh lesen bermula pada pengaktifan pertama**
>
> Lesen yang dibeli hari ini dan diaktifkan bulan depan akan tamat tempoh selepas satu tempoh daripada tarikh pengaktifan, bukan tarikh pembelian.

## Aktifkan lesen pada drone

Drone memerlukan akses internet semasa lesen diaktifkan (Wi-Fi, Ethernet atau modem).

1. Buka antara muka web UAVcast-Pro. Peranti yang tidak berlesen sentiasa dibuka pada **Aplikasi**.
2. Dalam **Pengurus Lesen**, tampal kunci ke dalam **Masukkan Kunci Lesen**.
3. Pilih **Sahkan**. Mesej *Lesen berjaya diaktifkan* muncul dan bahagian bar sisi yang lain dibuka.

![Pengurus Lesen UAVcast-Pro menunjukkan lesen aktif dengan nama berdaftar, peranti dibenarkan dan baki peranti, tarikh tamat tempoh dan jadual peranti diaktifkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikasi → Pengurus Lesen selepas pengaktifan. Peranti semasa ditanda Semasa dalam Peranti Diaktifkan.*

**Butiran Lesen** memaparkan:

| Medan | Maksud |
| --- | --- |
| **Nama Berdaftar** | Akaun kedai yang memiliki lesen ini. |
| **Status Lesen** | **Aktif**, **Tidak aktif** atau **Tamat tempoh**. |
| **Peranti Dibenarkan** | Jumlah slot peranti. |
| **Baki Peranti** | Slot yang kosong. |
| **Tarikh Pengaktifan** / **Tarikh Tamat Tempoh** | Bila tempoh lesen bermula dan berakhir. |

**Peranti Diaktifkan** menyenaraikan setiap drone pada lesen ini beserta **Nama Peranti**, **Nama hos** dan **Tarikh Pengaktifan**. Drone yang sedang digunakan ditandakan **Semasa**. Pilih **Sunting** untuk memberikan peranti nama yang mudah dikenali.

### Ralat pengaktifan

| Mesej | Apa yang perlu dilakukan |
| --- | --- |
| *Had pengaktifan maksimum dicapai. Sila nyahaktifkan peranti lain dahulu atau naik taraf lesen anda.* | Semua slot sedang digunakan. [Nyahdaftar peranti](https://docs.uavmatrix.com/ms/get-started/license-activation/#unregister-a-device) atau tambah slot. |
| *Kunci lesen tidak sah* | Semak kesilapan ejaan atau ruang tambahan. Salin kunci daripada akaun kedai anda. |
| *Lesen sudah diaktifkan pada peranti ini* | Tiada tindakan diperlukan. Peranti ini sudah mempunyai slot (contohnya selepas memasang semula pada kad SD yang sama). |
| *Ralat rangkaian! Butiran lesen tidak dapat diambil…* | Peranti tiada sambungan internet. Semak **Rangkaian** dan cuba lagi. |

## Cara lesen disemak

- Drone menyemak lesen dengan pelayan lesen UAVmatrix setiap **4 jam**.
- Jika pelayan tidak dapat dihubungi, drone mengekalkan status terakhir yang diketahui. Anda boleh terbang tanpa sambungan internet langsung; tiada apa-apa yang dikunci semasa luar talian.
- Peranti dikenal pasti melalui nombor siri CPU dan nombor siri cakera but (kad SD atau SSD). Memasang semula pada Pi dan kad yang sama mengekalkan identiti dan slot yang sama. Kad SD atau SSD baharu dikira sebagai **peranti baharu**.
- Data lesen pada drone disulitkan dengan identiti itu, jadi [sandaran pangkalan data](https://docs.uavmatrix.com/ms/uavcast-pro/application-settings/#database) yang dipulihkan ke perkakasan lain memerlukan lesen diaktifkan semula.

## Nyahdaftar peranti

Menyahdaftar membebaskan slot dengan serta-merta. **Mana-mana** peranti pada lesen boleh dinyahdaftarkan daripada **mana-mana** drone yang lesennya aktif, bukan hanya drone yang sedang digunakan.

1. Pergi ke **Aplikasi → Pengurus Lesen → Peranti Diaktifkan**.
2. Cari peranti dan pilih **Nyahdaftar**. Mesej *Peranti berjaya dinyahdaftarkan* akan muncul.

Jika drone yang sedang digunakan dinyahdaftarkan, ia menjadi tidak berlesen dan antara muka web terkunci pada halaman **Aplikasi** sehingga kunci diaktifkan semula.

> **Tidak boleh menyahdaftar melalui kedai**
>
> Kedai memaparkan peranti yang didaftarkan tetapi tidak dapat membuangnya. Nyahdaftar dari UAVcast-Pro pada salah satu peranti lesen. Jika setiap peranti pada lesen hilang atau dikosongkan, hantar e-mel ke [support@uavmatrix.com](mailto:support@uavmatrix.com) dengan kunci lesen anda.

## Pindahkan ke perkakasan baharu

Gunakan langkah ini apabila Pi digantikan, kad SD ditukar, atau lesen dipindahkan dari bangku ujian ke pesawat.

1. Pada peranti **lama**, pergi ke **Aplikasi → Pengurus Lesen** dan pilih **Nyahdaftar** di sebelahnya. Lakukan ini sebelum kad dikosongkan.
2. Pasang UAVcast-Pro pada perkakasan baharu. Lihat [Pemasangan](https://docs.uavmatrix.com/ms/get-started/installation/).
3. Aktifkan kunci yang sama pada peranti baharu.

Jika peranti lama rosak, nyahdaftarkannya daripada drone lain pada lesen yang sama, atau hubungi sokongan.

## Perbaharui atau naik taraf

Daripada akaun kedai anda, buka lesen dan pilih **Pilihan Naik Taraf**:

- **Lanjutkan langganan** menambah satu tempoh lagi. Jika lesen masih sah, tempoh baharu ditambah pada tarikh tamat tempoh semasa; jika ia sudah tamat tempoh, ia bermula pada tarikh pembaharuan. Kunci kekal sama.
- **Tambah peranti** menambah slot pada lesen. Lesen yang sudah tamat tempoh mesti diperbaharui dahulu.
- **Naik taraf tahap** memindahkan lesen ke pelan yang mempunyai lebih banyak slot.

Drone akan mengambil tarikh tamat tempoh dan slot baharu pada semakan seterusnya, dalam tempoh 4 jam. Untuk memuat semula serta-merta, pilih **Tukar** dalam **Pengurus Lesen**, masukkan kunci yang sama dan pilih **Sahkan**.

## Apabila lesen tamat tempoh

> **Lesen yang tamat tempoh mengunci UAVcast-Pro**
>
> Apabila lesen tamat tempoh, UAVcast-Pro tidak lagi boleh digunakan pada mana-mana drone bagi lesen itu. Ia tidak terus berjalan pada versi yang dipasang.

Apabila pelayan lesen melaporkan lesen sebagai tamat tempoh, drone menandakan dirinya sebagai tidak berlesen: antara muka web hanya dibuka pada **Aplikasi**, dan telemetri, video, NTRIP serta DNS Dinamik berhenti pada permulaan semula perkhidmatan yang seterusnya. Perbaharui lesen sebelum tarikh tamat tempoh untuk mengelak gangguan, dan sahkan kunci semula pada drone (atau tunggu semakan seterusnya, dalam tempoh 4 jam) untuk membukanya semula.

## Lesen dan Fleet Manager

Fleet Manager disertakan dengan lesen UAVcast-Pro anda dan menggunakan lesen yang sama. Drone hanya boleh dipasangkan dengan organisasi jika lesennya dimiliki oleh ahli organisasi tersebut. Jika lesen dibeli menggunakan e-mel yang berbeza daripada e-mel yang digunakan untuk log masuk ke Fleet Manager, tambahkan e-mel itu dalam Fleet Manager (lihat [Lesen dalam Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/licenses/)). Lihat [Pasangkan drone dengan Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/).

Masalah pengaktifan: lihat [Pengaktifan lesen gagal](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/ms/get-started/license-activation/
