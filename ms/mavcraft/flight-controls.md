# Kawalan penerbangan

> Guna gajet Kawalan penerbangan pada paparan Terbang MavCraft GCS untuk menjeda atau meneruskan kenderaan, menukar ketinggian atau kelajuannya, membatalkan pendaratan dan menyambung semula misi yang terhenti.

MavCraft GCS masih dalam versi alfa. Jangkakan pepijat, dan uji arahan dalam penerbangan dengan teliti sebelum anda bergantung kepadanya.

Gajet **Kawalan penerbangan** ialah baris kecil butang dalam penerbangan pada paparan Terbang. Ia bertindak ke atas kenderaan yang anda pilih dalam panel [Armada](https://docs.uavmatrix.com/ms/mavcraft/fleet/), atau pada kenderaan aktif apabila tiada yang dipilih.

## Gajet Kawalan penerbangan

![Baris Kawalan penerbangan: butang Jeda berwarna oren, butang ketinggian menunjukkan 42 m dengan anak panah atas-bawah, dan butang kelajuan menunjukkan 6.5 m/s dengan tolok. Baris itu mempunyai latar belakang gelap berbucu bulat](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Baris itu ialah gajet pada paparan Terbang. Ia berada di penjuru kanan atas, betul-betul di sebelah kiri **+ Gajet**, dan paparan Terbang bermula dengannya sekali. Butangnya menunjukkan nilai langsung: ketinggian dan kelajuan kenderaan yang anda kawal.

- Buang seperti mana-mana gajet. Untuk menambahnya semula, pilih **Gajet**, kemudian **Kawalan penerbangan**. Ada satu baris bagi setiap paparan Terbang.
- Alih, gayakan atau kunci seperti mana-mana gajet lain. Baris itu mengambil lebarnya daripada butangnya dan tidak boleh diubah saiz.
- Klik kanan baris dan pilih **Sunting kawalan penerbangan** untuk menambah, membuang atau menyeret butang. Anda juga boleh menambah butang tindakan sendiri, ditekan dengan pengesahan yang sama seperti panel kawalan.
- Setiap jenis kenderaan mempunyai senarainya sendiri: multikopter, kapal terbang, kapal terbang VTOL, rover dan bot, kapal selam, dan kenderaan lain. **Tetapkan semula untuk ...** mengembalikan satu senarai kepada lalai.

Baris itu menunjukkan kawalan terbina di bawah. Satu kawalan hanya muncul apabila kenderaan yang dipilih boleh menggunakannya.

| Kawalan | Dipaparkan apabila | Berfungsi apabila |
| --- | --- | --- |
| Jeda, kemudian Teruskan | Kenderaan mempunyai mod Tahan | Jeda: ia diarmkan dan tidak dijeda. Teruskan: ia dijeda |
| Ketinggian | Kenderaan boleh menukar ketinggian | Ia diarmkan dan sedang terbang |
| Kelajuan | Kenderaan boleh menukar kelajuan | Ia diarmkan |
| Jejari | Kenderaan ialah kapal terbang | Sentiasa |
| Batalkan pendaratan | Kenderaan aktif sedang terbang satu pendaratan dalam misi | Sentiasa |

## Jeda dan Teruskan

![Baris Kawalan penerbangan semasa kenderaan dijeda: butang Jeda bertukar kepada butang Teruskan oren dengan ikon main, diikuti butang ketinggian menunjukkan 42 m dan butang kelajuan menunjukkan 6.5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Jeda** menghentikan kenderaan yang dipilih di tempatnya. Dalam misi, **Teruskan** menyambung semula misi. Semasa kenderaan dijeda, butang Jeda bertukar menjadi **Teruskan**, dan butang itu kekal diserlahkan.

Jika mod penerbangan kenderaan boleh berhenti di tempat, Jeda mengekalkannya dalam mod itu. Dalam mod lain, Jeda menukar kenderaan ke mod Tahan. Teruskan meminta pratonton dan luncuran, seperti arahan lain yang dihantar kepada kenderaan.

Jeda meminta klik kedua secara lalai. Anda boleh menukarnya dalam **Sunting kawalan penerbangan**.

## Tukar ketinggian

![Panel Tukar ketinggian: bacaan Sekarang 42 m, butang tolak, medan dengan 42 dan unit m, butang tambah, baris Di atas home, dan butang oren berbunyi Pergi ke 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klik butang ketinggian untuk membuka **Tukar ketinggian**. Panel menunjukkan ketinggian semasa sebagai **Sekarang**, dan sasaran di atas home dalam unit yang anda guna. Tetapkannya dengan butang **−** dan **+** atau taipnya, kemudian tekan **Pergi ke** ketinggian baharu. Apabila sasarannya ialah ketinggian semasa, panel memberitahu anda dan butang itu dimatikan.

Dengan beberapa kenderaan dipilih, panel bermula daripada yang tertinggi. Arahan melalui pratonton yang sama seperti arahan armada lain, supaya anda boleh menyemak setiap kenderaan sebelum anda luncur untuk menghantar.

Ketinggian juga boleh ditetapkan untuk melangkah dengan jumlah tetap setiap klik, tanpa membuka panel. Pilih **Langkah** untuknya dalam **Sunting kawalan penerbangan**.

## Tukar kelajuan

![Panel Kelajuan darat: bacaan Sekarang 6.5 m/s, butang tolak, medan dengan 7 dan unit m/s, butang tambah, dan butang oren berbunyi Tetapkan 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klik butang kelajuan untuk membuka panel kelajuan. Ia bertajuk **Kelajuan darat** untuk kebanyakan kenderaan, atau **Kelajuan udara** untuk kapal terbang, dan menunjukkan nilai semasa sebagai **Sekarang**. Tetapkan sasaran dengan **−** dan **+**, atau taipnya, kemudian tekan **Tetapkan** dengan kelajuan baharu.

Perubahan kelajuan hanya diterima dalam Auto atau Guided. Dalam mod lain, pratonton memberi amaran bahawa ia *Tidak diterima dalam ...*, jadi tukar mod dahulu.

## Jejari (kapal terbang)

Butang **Jejari** hanya muncul untuk kapal terbang. Ia menetapkan jejari bulatan yang diterbangkan kapal terbang apabila berlegar, dalam Loiter, Guided, Pulang dan berlegar misi. Tetapkannya sebelum berlepas juga.

## Orbit di sini

**Orbit di sini** tidak berada pada baris. Klik kanan satu titik pada peta dan pilih **Orbit di sini…**. Satu kad meminta jejari, arah, kelajuan dan ketinggian, dan bulatan pada peta menunjukkan orbit itu, yang boleh anda seret untuk ubah saiznya.

Hanya kenderaan yang boleh berlegar di satu titik menawarkannya. Bagi kopter, batang throttle masih naik dan turun dalam mod bulatan, jadi kekalkannya di tengah semasa kenderaan mengorbit. Pratonton memberitahu bila kenderaan terbang ke pusat dalam Guided dahulu dan kemudian keluar ke bulatan.

## Batalkan pendaratan

**Batalkan pendaratan** hanya muncul semasa kenderaan aktif sedang terbang bahagian pendaratan dalam misi. Ia ialah pusingan semula: kenderaan naik ke ketinggian batal pendaratan dan terbang pendaratan semula. Ia meminta klik kedua secara lalai.

Butang itu hanya muncul untuk kenderaan yang boleh pusing semula, seperti ArduPlane dan QuadPlane.

## Sambung misi

**Sambung misi** ialah kad pada paparan Terbang. Ia muncul selepas misi berhenti, contohnya selepas Pulang, Mendarat, atau nyahdiarm, dan ia menjejaki tempat kenderaan berhenti:

- Semasa kenderaan masih diarmkan, kad menawarkan **Teruskan misi di WP** dan nombor titik laluan.
- Setelah kenderaan dinyahdiarmkan, anda memilih **Sambung dari** titik laluan dengan pengira. Kad kemudian boleh **Muat naik misi dari WP** dan berkata *ARM kenderaan, kemudian mulakan misi*.
- Apabila kenderaan telah mendarat selepas titik laluan terakhir, kad memberitahu *Telah mendarat selepas titik laluan terakhir* dan bertanya sama ada mahu membuang misi daripada kenderaan. **Kekal** membiarkannya di situ.

Menyambung semula melangkau titik laluan yang sudah diterbangkan dan mengekalkan tetapan berlepas, kelajuan dan kamera bagi rancangan itu.

Source: https://docs.uavmatrix.com/ms/mavcraft/flight-controls/
