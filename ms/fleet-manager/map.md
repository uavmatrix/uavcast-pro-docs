# Peta langsung

> Jejak setiap dron dalam armada anda pada satu peta langsung dengan cincin status, garisan haluan, jejak 5 minit, mod ikut dan lapisan ruang udara OpenAIP.

**Peta armada** (bar sisi **Gambaran keseluruhan → Peta armada**) menunjukkan setiap dron dalam organisasi yang dipilih pada satu peta, dikemas kini secara langsung apabila telemetri tiba. Ia direka untuk bilik kawalan: biarkan terbuka dan anda dapat melihat dengan sekali pandang pesawat mana yang berada di udara, ke mana ia menuju dan yang mana perlu diberi perhatian.

![Peta armada dengan banyak penanda dron berwarna, garisan haluan dan jejak penerbangan di atas satu rantau](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map.webp)

*Peta armada dengan gaya Gelap di atas Pelabuhan Rotterdam: setiap dron dalam warnanya sendiri dengan garisan haluan dan jejak, serta penanda kelabu luar talian dilabel dengan masa sejak kali terakhir dilihat.*

## Membaca penanda

Setiap dron dilukis dalam warnanya sendiri, dengan ikon bagi jenis kenderaannya: quadcopter, hexacopter, pesawat sayap tetap, VTOL, rover, bot atau kapal selam. Cincin dan lencana di sekeliling penanda menandakan masalah:

| Pada penanda | Maksud |
| --- | --- |
| Warna dron, tiada cincin | Dalam talian dan sihat. |
| Penanda kelabu, cincin putus-putus kelabu dan lencana jam | **Luar talian**: tiada apa diterima selama 20 saat. |
| Penanda oren dengan lencana **!** | **TIADA MAVLINK**: UAVcast-Pro dalam talian tetapi tiada telemetri daripada pengawal penerbangan selama 10 saat. Semak sambungan pengawal penerbangan. |
| Cincin merah putus-putus | **GPS hilang**: tiada satelit atau tiada kedudukan. |
| Cincin kuning putus-putus | **GPS LEMAH**: kurang daripada 6 satelit atau hanya kedudukan 2D. |
| Penanda **H** | Kedudukan titik asal dron, ditetapkan apabila ia diarmkan. Tuding untuk melihat ketinggiannya (AMSL). |

Keadaan diarmkan atau dinyahdiarmkan tidak ditunjukkan oleh penanda itu sendiri. Buka tetingkap timbul, atau gunakan [panel kawalan](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/), untuk melihat **Diarmkan**.

Label di sebelah penanda berbunyi `Name • FLIGHTMODE`, dengan **TIADA MAVLINK**, **TIADA GPS** atau **GPS LEMAH** ditambah apabila berkenaan, atau `Name • OFFLINE • 5 mins ago` bagi dron luar talian.

### Garisan haluan dan jejak

- **Garisan haluan** ialah garisan putus-putus dalam warna dron yang menunjuk ke arah hidung dron. Ia disembunyikan apabila dron luar talian.
- **Jejak penerbangan** menunjukkan **5 minit** terakhir laluan, sebagai garisan putus-putus dalam warna dron (kelabu apabila luar talian). Titik baharu ditambah kira-kira setiap 11 m pergerakan.

## Tetingkap timbul dron

Pilih penanda untuk membuka tetingkap timbulnya: nama, organisasi dan status, kemudian **Bateri**, **Ketinggian**, **Mod**, **Diarmkan**, **GPS** (bilangan satelit dan jenis kedudukan: Tiada fix, 2D, 3D, DGPS atau RTK), **Isyarat** dan, apabila luar talian, **Kali terakhir dilihat**. Mesej status terkini daripada pengawal penerbangan juga dipaparkan, yang selalunya cara terpantas untuk membaca kegagalan pra-ARM.

**Isyarat** ialah masa pergi-balik antara Fleet Manager dan dron, diukur setiap 10 saat: sangat baik di bawah 100 ms, baik di bawah 300 ms, sederhana di bawah 600 ms, lemah di atas itu atau selepas tiga ping terlepas.

![Tetingkap timbul dron pada peta dengan baris bateri, ketinggian, mod, diarmkan, GPS dan isyarat serta butang Ikut, Sejarah dan Kawalan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--popup.webp)

*Tetingkap timbul bagi dron tinjauan diarmkan dalam AUTO: Bateri 71%, Ketinggian 85.5 m, GPS 20 satelit (3D), Isyarat 61 ms (Sangat baik), dengan Ikut, Sejarah dan Kawalan.*

Tiga butang:

- **Ikut** memastikan dron kekal dalam paparan. Lihat di bawah.
- **Sejarah** membuka [sejarah penerbangan](https://docs.uavmatrix.com/ms/fleet-manager/map/flight-history/) bagi dron ini.
- **Kawalan** membuka [Panel Kawalan UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/).

## Ikut dron

Pilih **Ikut** dalam tetingkap timbul. Peta akan zum masuk (sekurang-kurangnya ke aras zum 14) dan memusatkan dron, kemudian hanya beralih apabila dron menghampiri tepi skrin, supaya peta tidak bergegar. Sepanduk **Mengikuti *nama*** muncul; pilih **X**-nya, atau **Nyahikut**, untuk berhenti. Membuka **Sejarah** juga menghentikan ikutan.

![Peta yang mengikuti satu dron dengan banner Mengikuti di bahagian atas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--follow.webp)

*Mod ikut pada sayap tetap yang memetakan koridor, dengan banner Mengikuti dan jejak di belakangnya.*

## Dron tanpa GPS

Dron yang dalam talian tetapi belum mempunyai kedudukan disenaraikan dalam kotak **dron tanpa GPS** pada peta. Pilih satu untuk membuka panel kawalannya. Pembilang **n dron pada peta** memberitahu anda berapa banyak yang diplot.

## Tetapan peta

Pilih butang gear di bahagian kanan atas untuk membuka **Tetapan peta**. Pilihan anda disimpan dalam pelayar ini.

| Bahagian | Pilihan | Lalai |
| --- | --- | --- |
| **Tindanan** | **Lapisan ruang udara**: zon ruang udara larangan, lapangan terbang, heliport | Mati |
| **Penapis dron** | **Semua dron**, **Dalam talian sahaja** atau **Luar talian sahaja** | Semua dron |
| **Pilihan penanda** | **Garisan haluan** | Hidup |
|  | **Petua alat penanda**: label nama pada penanda | Hidup |
|  | **Sentiasa kelihatan**: tunjukkan label secara kekal dan bukan semasa tuding | Hidup |
|  | **Jejak penerbangan**: laluan penerbangan terkini (5 minit terakhir) | Hidup |
| **Gaya peta** | **Satelit**, **Cerah** atau **Gelap** | Gelap |

![Panel Tetapan peta dengan tindanan, penapis dron, pilihan penanda dan gaya peta](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--settings.webp)

*Panel Tetapan peta dengan Lapisan ruang udara dihidupkan, Penapis dron ditetapkan kepada Dalam talian sahaja dan Gaya peta Satelit.*

> **Untuk peta yang sibuk**
>
> Dengan 20 dron ke atas di satu kawasan, matikan **Sentiasa kelihatan** supaya label hanya muncul semasa tuding, dan gunakan **Dalam talian sahaja** untuk menyembunyikan pesawat yang diletakkan.

## Lapisan ruang udara

**Lapisan ruang udara** melukis zon ruang udara larangan, lapangan terbang dan heliport daripada OpenAIP di atas peta. Lapisan muncul dari aras zum 7 dan lebih dekat. Ia ialah satu lapisan gabungan; anda tidak boleh menghidupkan atau mematikan kategori secara berasingan.

> **Bukan pengganti semakan ruang udara rasmi**
>
> Lapisan ruang udara ialah untuk kesedaran situasi. Semak NOTAM dan peta dron negara anda atau perkhidmatan UTM sebelum setiap penerbangan.

Source: https://docs.uavmatrix.com/ms/fleet-manager/map/
