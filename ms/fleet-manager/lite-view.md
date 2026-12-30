# Paparan ringkas

> Paparan ringkas ialah skrin kawalan Fleet Manager bersaiz telefon: senarai armada, bateri, GPS dan ketinggian secara langsung, mod penerbangan dan mula, jeda serta RTL misi.

**Kawalan Lite** ialah versi Fleet Manager yang mesra telefon untuk digunakan di lapangan: butang besar, hanya perkara penting, dan kemas kini langsung melalui data mudah alih telefon anda.

## Buka paparan ringkas

Pada telefon anda, log masuk ke Fleet Manager, buka menu dan pilih **Armada → Paparan ringkas**. Anda juga boleh terus ke `https://fleet-manager.uavmatrix.com/lite`. Tambahkannya ke skrin utama untuk akses dengan satu ketukan.

## Senarai armada

Senarai memaparkan setiap dron dengan statusnya dan bateri (oren di bawah 40 %, merah di bawah 20 %), penunjuk **Kemas kini langsung aktif** dan kiraan **n dalam talian / n jumlah**. Ketik dron untuk membuka skrin kawalannya.

![Senarai armada paparan ringkas pada telefon dengan beberapa dron, status dan bateri](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Paparan ringkas pada telefon 390 × 844: senarai Armada dengan 33 dalam talian / 46 jumlah, mod penerbangan dan bateri bagi setiap dron.*

## Skrin dron

- Sepanduk untuk **Kenderaan diarmkan** dan **Failsafe aktif**.
- Kad untuk **Bateri**, **GPS**, **Ketinggian** dan **Kelajuan**.
- **ID peranti**, **Organisasi**, **Kedudukan** dan **Lihat butiran penuh** (membuka halaman UAV penuh).

![Skrin dron paparan ringkas dengan sepanduk diarmkan, kad status dan butang kawalan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Paparan ringkas untuk dron yang diarmkan dalam AUTO: sepanduk Kenderaan diarmkan, kad Bateri, GPS, Ketinggian dan Kelajuan, serta kawalan mod dan misi.*

### Status keselamatan

Paparan ringkas memaparkan **DIARMKAN** (*Motor aktif - berhati-hati*) atau **DINYAHDIARMKAN** (*Selamat untuk didekati*), tetapi tiada butang ARM atau nyahdiarmkan: **Demi keselamatan, ARM/nyahdiarmkan perlu dilakukan melalui stesen kawalan darat anda (QGC, Mission Planner).**

### Mod penerbangan (Pemilik dan Admin)

**Akses pantas** memaparkan mod yang paling kerap anda gunakan untuk jenis kenderaan itu, **Semua mod** pula memaparkan senarai penuh. Mod selamat bertukar selepas pengesahan ringkas; mod navigasi dan mod berbahaya meminta **Tukar kepada *nama mod*?** dengan semakan yang lebih ketat, seperti dalam [panel kawalan](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/#flight-mode).

### Kawalan misi (Pemilik dan Admin)

Untuk misi yang sudah berada pada dron:

- **Mula** / **Teruskan**, **Jeda**, **RTL** dan **Henti**, setiap satu dengan pengesahan. Rover menggunakan HOLD dan bukannya LOITER untuk menjeda dan menghentikan.
- **Lompat ke titik laluan**: pilih nombor dengan − dan +, kemudian **Lompat ke WP n**. **Sedang di titik laluan n** memaparkan kemajuan.
- **Segar semula data misi** memuat semula misi daripada dron.

Jika dron tiada misi, anda akan melihat **Tiada misi dimuatkan**. Muat naik satu misi daripada [Misi](https://docs.uavmatrix.com/ms/fleet-manager/missions/) pada komputer dahulu.

Source: https://docs.uavmatrix.com/ms/fleet-manager/lite-view/
