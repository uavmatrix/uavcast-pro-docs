# Paparan Terbang

> Guna paparan Terbang MavCraft GCS: HUD dan pilihannya, penyunting susun atur HUD, menu klik kanan pada peta, HUD dan kenderaan, serta garisan arah, label dan ruang udara peta.

Paparan Terbang ialah tempat anda memantau dan mengawal kenderaan. Peta memenuhi skrin. HUD berada dalam panel di penjuru kiri atas, dan jalur mesej berjalan di bahagian bawah. Bar atas menunjukkan nama kenderaan, perisian tegar, keadaan ARM, mod penerbangan, fix GPS, bateri dan pautan.

![Paparan Terbang dengan kopter bersambung: HUD di penjuru kiri atas, peta, jalur telemetri di bahagian bawah kiri dan tab laci di sebelah kanan](https://docs.uavmatrix.com/img/mavcraft/fly-main.webp)

- **Rel kiri:** tukar antara Terbang, Rancang, Persediaan, Params dan Alat. Log, Aplikasi dan Bantuan berada di bahagian bawah.
- **Rel kanan:** membuka laci tetapan kenderaan. Lihat [Laci tetapan](https://docs.uavmatrix.com/ms/mavcraft/settings/).
- **Jalur telemetri:** ketinggian, kelajuan darat, kadar naik, haluan, jarak ke home, titik laluan, throttle dan arus. Matikannya di bawah **Peta › Jalur telemetri** jika anda mahu peta yang lebih jelas.
- **Kawalan penerbangan** dan **Gajet** (penjuru kanan atas) menambah instrumen anda sendiri. Lihat [Gajet](https://docs.uavmatrix.com/ms/mavcraft/gadgets/).
- **Peta atau video dalam paparan utama:** klik dua kali panel HUD atau video untuk menukarnya dengan paparan utama.

## HUD

HUD ialah paparan kokpit: ufuk buatan, tangga pic, pita haluan, pita kelajuan dan ketinggian, serta item status. Seret untuk mengalihkannya, dan seret penjurunya untuk mengubah saiznya. Klik kanan untuknya bagi menunya.

Pinkan HUD kepada satu kenderaan dengan **Kekalkan HUD pada kenderaan ini** (dalam menu klik kanan kenderaan) supaya memilih kenderaan lain tidak mengalihkannya.

### Pilihan HUD

Klik kanan HUD (atau video) untuk membuka menunya:

| Pilihan | Fungsinya |
| --- | --- |
| **Overlay HUD: Penuh, Minimum, Mati** | Berapa banyak HUD dilukis di atas video. |
| **Paparan utama: Peta atau Video** | Paparan mana yang memenuhi skrin. |
| **Sunting susun atur HUD…** | Alih, ubah saiz, sembunyikan atau gayakan setiap elemen. Lihat di bawah. |
| **Item pengguna** | Tambah nilai telemetri lain pada HUD. |
| **Warna langit dan tanah** | Tukar dua warna ufuk, atau tetapkan semula. |
| **Voltan sel bateri** | Tunjuk volt bagi setiap sel: mati, automatik daripada voltan, atau bilangan sel yang ditetapkan. |
| **Penglihatan sintetik** | Tunjuk rupa bumi di belakang HUD, dengan peta dilitupkan di atasnya. |
| **Tunjuk ikon** | Tunjuk atau sembunyikan bar pautan dan penanda home serta titik laluan. |
| **Pita kelajuan dan ketinggian** | Kelajuan daripada kelajuan darat atau kelajuan udara, dan ketinggian di atas home atau di atas aras laut. |
| **Item HUD** | Tunjuk atau sembunyi setiap item: haluan, kelajuan, ketinggian, sambungan, ralat jejak silang, roll dan pitch, GPS, bateri, bateri 2, EKF, getaran, status pra-ARM, sudut serangan, angin, jam dan mesej autopilot. |
| **Tukar peta dan video** | Tukar paparan (tekan **V**). |
| **Skrin penuh** | Penuhkan tetingkap dengan HUD atau video. |

Menu ini juga mempunyai **Video** (pilih strim, rakamnya, atau buka dalam tetingkapnya sendiri), **Statistik strim** dan **Tap untuk halakan gimbal**. Ini diliputi pada tab Video dalam [Laci tetapan](https://docs.uavmatrix.com/ms/mavcraft/settings/#video).

### Penyunting susun atur HUD

Pilih **Sunting susun atur HUD…** untuk menukar HUD. Setiap jenis kenderaan mempunyai susun atur sendiri: multikopter, helikopter, kapal terbang, kapal terbang VTOL, rover, bot, kapal selam dan lain-lain. Perubahan pertama anda memberi jenis itu susun atur sendiri. Tanpa kenderaan disambungkan, penyunting menunjukkan nilai contoh.

- **Alih** elemen dengan menyeretnya. **Ubah saiz** dengan penjurunya. Tahan **Alt** untuk meletakkannya tanpa melekat pada grid.
- **Sembunyikan** elemen dengan **Del** atau ikon mata dalam senarai **Elemen**.
- **Buat asal** dan **buat semula** dengan **Ctrl+Z** dan **Ctrl+Shift+Z**.
- Bagi setiap elemen anda boleh menetapkan warnanya, kelegapan, latar belakang, saiz, ketebalan garis, garis luar serta saiz dan ketebalan teks. Tangga pic mempunyai tetapan jarak, julat, lengkung roll dan tanda.
- **Salin ke…** memberi jenis kenderaan lain susun atur ini. **Eksport** menyimpan susun atur ke fail, dan **Import** memuatkan satu.
- **Tetapkan semula ke lalai** mengembalikan setiap elemen untuk jenis kenderaan itu.
- **Tambah nilai** meletakkan mana-mana nilai telemetri pada HUD.

Tekan **Selesai** untuk keluar dari penyunting.

![Penyunting susun atur HUD untuk multikopter, dengan senarai Elemen di sebelah kanan](https://docs.uavmatrix.com/ms/assets/images/hud-editor-59a3ebfb04838abf185f135ee482b21d.webp)

![Menu klik kanan HUD](https://docs.uavmatrix.com/ms/assets/images/hud-menu-3b5f5cbbaaa982d950c8984bd23869b6.webp)

## Klik kanan peta

Klik kanan di mana-mana pada peta. Bahagian atas menu menunjukkan koordinat, serta ketinggian dan bearing dari kenderaan. Item yang memerlukan kenderaan sedang terbang dilarutkan sehingga satu bersambung.

| Pilihan | Fungsinya |
| --- | --- |
| **Terbang ke sini** | Hantar kenderaan ke titik ini, dengan mengekalkan ketinggiannya. Pratonton dahulu. |
| **Terbang ke sini pada ketinggian…** | Sama, pada ketinggian yang anda pilih. |
| **Terbang ke koordinat…** | Taip kedudukan untuk diterbangkan ke sana. |
| **Orbit di sini…** | Berlegar di sekitar titik ini: jejari, arah, kelajuan dan ketinggian. Seret pemegang pada peta untuk menukar jejari. |
| **Berlepas…** | Berlepas dan pilih ketinggian. Pratonton dahulu. |
| **Halakan kamera ke sini** | Halakan kenderaan dan gimbal ke titik ini. **Halakan kamera ke koordinat…** melakukan perkara yang sama untuk kedudukan yang ditaip. |
| **Ambil gambar sekarang** dan **Gimbal** | Cetuskan kamera, atau lihat terus ke bawah atau ke hadapan. **Henti menghala** mengosongkan sasaran. |
| **Jejak kamera** | Lukis apa yang kamera lihat, dan satu jejak bagi setiap gambar untuk menyemak pertindihan. |
| **Tetapkan home** | Tetapkan home di sini, atau tetapkan asal EKF untuk terbang tanpa GPS. |
| **Lompat ke item misi** | Teruskan misi dari salah satu itemnya. |
| **Titik kepentingan** | Tambah titik di sini, padam titik, atau simpan dan muat titik sebagai fail. |
| **Ukur jarak dari sini** | Klik untuk menetapkan titik akhir. Klik lagi atau tekan **Esc** untuk mengosongkannya. |
| **Salin koordinat** | Salin kedudukan sebagai darjah perpuluhan atau darjah, minit dan saat. |
| **Jarak pagar geo** | Lukis gelang pada jejari pagar geo di sekeliling home. |
| **Simulasi di sini** | Mulakan simulator ArduPilot dengan home di tempat ini. |

![Menu klik kanan peta tanpa kenderaan disambungkan](https://docs.uavmatrix.com/ms/assets/images/map-menu-46186684e4bb565df32594d26fe7e636.webp)

## Klik kanan kenderaan

Klik kanan kenderaan dalam senarai armada untuk membuka menunya. Item di dalamnya termasuk **Tunjuk pada peta**, **Jadikan aktif**, **Pin HUD**, **Persediaan**, **Parameter**, **Video**, **Nama dan warna**, gaya dan saiz ikon, **Label kenderaan** dan pengumpulan.

## Overlay peta

Tab **Peta** di tepi kanan mengawal apa yang dilukis pada peta. Lihat [Laci tetapan › Peta](https://docs.uavmatrix.com/ms/mavcraft/settings/#map) untuk senarai penuh. Overlay yang paling kerap digunakan ialah:

- **Garisan arah:** setiap garisan mempunyai warnanya sendiri dan hanya muncul apabila ia berguna.

  - **Tajuk** (merah): ke arah mana hidung menghala.
  - **Navigasi** (hijau, semasa diarmkan): haluan yang dimahukan autopilot.
  - **Titik laluan** (oren, semasa diarmkan): bearing ke titik laluan semasa.
  - **Haluan** (hitam, melebihi 1 m/s): arah sebenar kenderaan bergerak.
  - **Pusingan** (cyan): lengkung yang diterbangkan kenderaan pada kelajuan dan kecondongan semasanya.

- **Legenda:** kunci kecil yang menamakan setiap warna garisan. Sembunyikannya tanpa menyembunyikan garisan.

- **Anak panah angin:** arah dan kelajuan angin di sebelah kenderaan, daripada anggaran anginnya sendiri.

- **Kenderaan lain:** lukis garisan pada kenderaan armada yang lain juga: mati, dipilih atau semua.

- **Label kenderaan:** tunjuk label di atas setiap kenderaan dengan namanya, mod, ketinggian, kelajuan, bateri atau pautan. Pilih **Mati**, **Armada** atau **Sentiasa**.

- **Ruang udara dan lapangan terbang:** tunjuk lapangan terbang dan gelangnya, dan semak misi terhadapnya. Data ruang udara memerlukan kunci openAIP, dan senarai lapangan terbang dimuat turun pada kali pertama digunakan.

- **Peta asas:** pilih pembekal, jenis jalan atau satelit, dan gaya gelap jika pembekal mempunyainya.

> **Jubin peta**
>
> Peta asas memuatkan jubin daripada pembekal yang anda pilih. Jika anda tiada sambungan internet, muat turun kawasan luar talian di bawah **Peta › Peta luar talian** sebelum anda keluar, atau guna pelayan jubin yang anda miliki.

Source: https://docs.uavmatrix.com/ms/mavcraft/fly/
