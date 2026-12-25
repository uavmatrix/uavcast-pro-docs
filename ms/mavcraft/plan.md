# Paparan Rancang

> Bina misi dalam paparan Rancang MavCraft GCS, tulis ke kenderaan, mulakan atau sambung semula, semak statistik, tambah corak tinjauan dan pagar, dan cache peta untuk terbang luar talian.

Paparan Rancang ialah tempat anda membina misi: titik laluan, item berlepas, mendarat dan pulang yang diterbangkan kenderaan. Buka dengan butang **Rancang** di rel kiri.

> **Perisian alfa**
>
> MavCraft GCS masih dalam versi alfa. Semak setiap misi pada peta dan dalam senarai sebelum anda menulisnya, dan uji dalam simulator dahulu.

## Gambaran keseluruhan

![Paparan Rancang: peta di bahagian atas dengan misi enam item dilukis di atas imej satelit Mestia, Georgia, dan senarai misi dalam panel di bawahnya, dengan butang Tulis dan tab Misi, Pagar dan Rally pada bar alat](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Peta memenuhi bahagian atas skrin. **Senarai misi** berjalan di bahagian bawah: satu baris bagi setiap item, dengan arahan, parameternya, kedudukan, ketinggian dan rujukan ketinggian, serta jarak, kecerunan, bearing dan anggaran masa dari item sebelumnya. Baris pertama, **Home**, sentiasa ada.

Anda boleh merancang tanpa kenderaan. Tambah, alihkan dan simpan titik laluan tanpa apa-apa disambungkan. **Baca** dan **Tulis** memerlukan kenderaan yang boleh dilihat MavCraft, jadi ia kekal malap sehingga satu bersambung. Rancangan yang telah anda ubah menunjukkan penanda **Belum disimpan**.

## Cipta misi

- **Tambah titik laluan:** klik peta. Titik laluan diletakkan di hujung misi, pada ketinggian dan bingkai lalai yang ditetapkan dalam bar alat.
- **Tambah item lain:** guna **+Berlepas**, **+Titik laluan**, **+Mendarat** atau **+RTL** pada bar alat, atau guna butang **+** pada baris untuk menambah item selepasnya.
- **Sunting baris:** tukar arahannya daripada senarai, atau taip nilainya dalam baris.
- **Susun semula:** seret baris mengikut pegangannya ke tempat baharu dalam senarai. Anda juga boleh pilih baris dan guna anak panah **Alih ke atas** dan **Alih ke bawah**.
- **Padam:** pilih baris dan tekan **Padam**, atau guna butang padam pada baris itu.

Home sentiasa kekal pertama. Titik laluan pada 0° 0° tiada kedudukan: MavCraft menandakannya begitu, kerana ArduPilot akan menerbangkannya sebagai "di mana kenderaan sekarang". Klik penanda baris itu, kemudian seretnya ke tempat yang anda mahu.

## Tulis misi ke kenderaan

![Gambar dekat baris senarai misi, dengan cip Ditulis ke Kenderaan 1, butang Baca dan Tulis di atasnya, dan lajur Arahan, P1 hingga P4, Lat, Lon dan Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Tekan **Tulis** pada bar alat untuk menghantar misi ke kenderaan yang bersambung. **Baca** melakukan sebaliknya: ia memuatkan misi kenderaan ke peta.

![Bar alat Rancang dengan tab Misi, Pagar dan Rally, cip hijau berbunyi Ditulis ke Kenderaan 1, 6 item, 7:16 PM, dan butang Baca dan Tulis](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Cip di sebelah butang memberitahu apa yang ada pada kenderaan:

- **Menulis ke kenderaan, dengan bar kemajuan:** item sedang dihantar. Cip mengira mereka semasa dihantar.
- **Ditulis ke kenderaan, dengan bilangan item dan masanya:** kenderaan mempunyai rancangan ini.
- **Belum ada pada kenderaan:** rancangan di skrin telah berubah sejak ditulis atau dibaca. Tekan **Tulis** untuk menghantarnya.
- **Ada rancangan lain:** rancangan kenderaan telah digantikan daripada stesen darat lain atau skrip. Baca, atau tulis rancangan ini.
- **Tidak ditulis, dengan sebab:** kenderaan menolak satu item. Sebabnya menamakan apa yang salah, contohnya "item tidak sah" atau "bingkai ketinggian tidak disokong". Klik mesej untuk memilih item yang berkaitan, ubahnya, dan tulis semula.

## Mulakan misi

Mulakan misi yang telah ditulis daripada bahagian **Tindakan** dalam laci **Kenderaan** pada paparan Terbang. **Mulakan misi** meminta anda mengesahkan sebelum ia berjalan. **ARM dan mulakan misi** mengarm kenderaan dahulu jika ia belum diarmkan.

- **Sambung misi:** jika kenderaan berhenti separuh jalan, contohnya selepas RTL atau pendaratan, kad **Sambung misi** pada paparan Terbang menawarkan untuk meneruskan dari titik laluan yang anda pilih. Langkah titik laluan dengan anak panah, kemudian teruskan. Jika tiada titik laluan dicapai lagi, kad memberitahu misi akan bermula dari awal.
- **Batalkan pendaratan:** semasa kenderaan diarmkan, dalam AUTO dan terbang satu item pendaratan, **Batalkan pendaratan** muncul. Ia membuat kenderaan naik ke ketinggian batal pendaratan dan terbang pendaratan semula. Ia hanya untuk ArduPlane dan QuadPlane.
- **Tukar kelajuan:** paparan Terbang boleh menukar kelajuan jelajah semasa penerbangan. ArduPlane menerimanya dalam AUTO, GUIDED atau AVOID_ADSB. Copter menerimanya dalam AUTO, GUIDED, RTL, FOLLOW atau AVOID_ADSB. Kenaikan 5 m/s atau lebih meminta anda mengesahkan.
- **Orbit di sini:** klik kanan satu titik pada peta dan pilih **Orbit di sini…** untuk menetapkan jejari, arah, kelajuan dan ketinggiannya. Ia memerlukan kenderaan yang sedang terbang dan boleh berorbit.

## Statistik misi

Bilangan item di hujung bar alat membuka panel statistik misi (tooltipnya berbunyi "Tunjuk statistik misi"). Ia mengira apa yang diperlukan misi sebelum anda menerbangkannya.

![Kumpulan Masa penerbangan dalam panel statistik misi: jumlah 12:23, jelajah 11:18, naik 0:12, turun 0:53, tahan dan lengah 0:00 dan pulang ke home 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Masa penerbangan:** jumlahnya, dan berapa banyak daripadanya ialah jelajah, naik, turun, tahan dan lengah, serta pulang ke home.
- **Laluan:** jaraknya, berapa banyak daripadanya diterbangkan pulang ke home, titik paling jauh dari home, dan ketinggian di atas home serta di atas tanah.
- **Bateri:** cas yang digunakan dan baki pada pendaratan. Ini memerlukan kapasiti bateri ditetapkan dalam **Persediaan › Bateri**. Arus purata datang daripada penerbangan kenderaan ini selama satu minit atau lebih, atau anda boleh taip nilai sendiri.
- **Lain-lain:** bilangan item gambar, cara misi tamat, dan kadar naik serta turun.

Ketinggian di atas tanah memerlukan ketinggian rupa bumi ditetapkan di bawah **Tetapan Peta**. Tanpanya, MavCraft mengira ketinggian rupa bumi sebagai ketinggian di atas home.

## Tinjauan, pagar dan rally

- **+Tinjauan:** menambah corak tinjauan. **Grid** menerbangkan lorong ke depan dan ke belakang merentasi satu kawasan. **Koridor** menerbangkan lorong sepanjang jalan, sungai atau talian kuasa. **Struktur** menerbangkan gelung di sekeliling bangunan atau menara, lapisan demi lapisan. Jenis kenderaan yang tidak boleh menerbangkan misi tinjauan menunjukkan pilihan ini sebagai tidak tersedia.
- **Pagar:** tab **Pagar** melukis kawasan kekal-dalam dan kekal-luar serta bulatan. Kawasan kekal-dalam ialah tempat kenderaan mesti kekal. Kawasan kekal-luar ialah tempat ia tidak boleh pergi. Tetapkan apa yang dilakukan kenderaan di pagar dalam laci **Keselamatan**. Lihat [Laci tetapan](https://docs.uavmatrix.com/ms/mavcraft/settings/).
- **Rally:** tab **Rally** menambah titik rally. Klik peta untuk meletakkan setiap satu.

![Tab Pagar pada bar alat Rancang, dengan butang Baca dan Tulis, empat butang Kawasan kekal-dalam, Bulatan kekal-dalam, Kawasan kekal-luar dan Bulatan kekal-luar, dan mesej bahawa tiada zon ditetapkan lagi](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Tab Pagar dan Rally mempunyai butang **Baca**, **Tulis**, **Muat** dan **Simpan** sendiri.

## Cache misi ini untuk kegunaan luar talian

**Cache misi ini** (ikon awan pada bar alat) memuat turun jubin peta dan ketinggian rupa bumi di sekeliling misi, supaya anda boleh menerbangkannya tanpa internet. Titik pada butang menunjukkan sama ada kawasan itu telah di-cache (hijau) atau sebahagiannya (kuning). Item pra-penerbangan luar talian, di bawah **Rancang › Cache misi ini**, menyenaraikan apa yang belum ada.

Source: https://docs.uavmatrix.com/ms/mavcraft/plan/
