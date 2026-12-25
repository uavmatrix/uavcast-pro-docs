# Amaran

> Pilih mesej yang muncul dalam MavCraft GCS, berapa lama ia kekal dan apa yang disebut. Tetapkan tahap amaran bateri dan pautan, serta buat peraturan amaran anda sendiri.

Tab **Amaran** di tepi kanan menetapkan cara anda diberitahu tentang masalah. Tetapan ini untuk komputer ini. Ia tidak menukar apa yang dilakukan kenderaan. Untuk itu, lihat [Keselamatan](https://docs.uavmatrix.com/ms/mavcraft/settings/safety/).

## Mesej pop timbul

![Bahagian Mesej pop timbul: pemilih kedudukan, saiz teks, tahap terendah yang muncul untuk mesej aplikasi dan teks autopilot, berapa lama setiap tahap kekal, dan butang Papar mesej ujian](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-popups.webp)

- **Kedudukan** dan **Saiz teks:** di mana pop timbul muncul dan sebesar mana.
- **Mesej aplikasi muncul daripada:** tahap terendah yang muncul untuk mesej MavCraft sendiri.
- **Teks autopilot muncul daripada:** sama untuk teks yang dihantar kenderaan.
- **Kekal selama:** berapa lama setiap tahap kekal di skrin. **Sehingga ditutup** mengekalkannya di situ.
- **Papar mesej ujian** menunjukkan hasilnya kepada anda.

Semua perkara sentiasa disenaraikan dalam panel Mesej, juga apabila ia tidak muncul sebagai pop timbul. Amaran keselamatan daripada kenderaan yang diarmkan sentiasa muncul sebagai pop timbul.

## Panel mesej

![Bahagian Panel mesej: Kumpulkan ulangan dihidupkan, gabungkan ulangan yang datang dalam masa 2 minit, dan Lajur aktif sekarang dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-panel.webp)

- **Kumpulkan ulangan:** teks yang sama sekali lagi menambah kiraan dan bukannya baris baharu.
- **Gabungkan ulangan yang datang dalam masa:** berapa lama menunggu sebelum ulangan mendapat baris baharu.
- **Lajur aktif sekarang:** memaparkan amaran dan ralat yang masih berlaku.

## Dibisukan buat masa ini

![Bahagian Dibisukan buat masa ini dengan satu mesej, GPS 1: jamming dikesan, tinggal 15 minit, dan butang Nyahbisukan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-silenced.webp)

Klik kanan pada pop timbul atau baris dalam Mesej untuk membisukannya selama 1 minit hingga 1 jam, atau untuk **penerbangan ini**. Ia masih disenaraikan dalam Mesej, tetapi tidak muncul sebagai pop timbul atau disebut. Mesej yang dibisukan disenaraikan di sini, dengan butang untuk mengembalikannya.

Semasa kenderaan diarmkan, amaran keselamatan boleh dibisukan selama 5 minit paling lama.

## Teks yang dibisukan

![Bahagian Teks yang dibisukan dengan satu teks, EKF3 IMU0 is using GPS, butang Nyahbisukan dan Set semula tetapan mesej](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-muted.webp)

Teks yang dibisukan kekal senyap sehingga anda menyahbisukannya. Bisukan teks dari barisnya dalam panel Mesej. **Set semula tetapan mesej** mengembalikan nilai lalai.

## Suara

![Bahagian Suara: Sebut amaran dihidupkan, Suara Ava English, kelantangan, kadar sebutan, nada amaran dan butang Uji](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-voice.webp)

- **Sebut amaran:** menghidupkan atau mematikan suara.
- **Suara:** **Ava** ialah suara Inggeris yang dirakam. Ia datang sebagai plugin percuma. **Lalai sistem** menggunakan suara komputer anda.
- **Rakam nama dan teks baharu:** kali pertama Ava memerlukan nama atau teks baharu, perkataan itu dihantar sekali kepada UAVmatrix untuk dirakam, dan rakaman itu disimpan di komputer ini. Teks itu tidak disimpan. Matikannya untuk tidak menghantar apa-apa.
- **Nada amaran:** satu nada untuk amaran, dua untuk amaran kritikal.
- **Uji** memainkan contoh.

## Pengumuman

![Bahagian Pengumuman: suis hidup atau mati untuk perubahan mod, ARM, titik laluan, bateri, pautan, GPS, mesej autopilot dan trafik, serta sebutan ketinggian](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-announce.webp)

Pilih apa yang disebut.

- **Sebut mesej daripada:** sejauh mana serius mesej autopilot mesti ada sebelum ia dibacakan.
- **Sebutan ketinggian:** menyebut ketinggian setiap beberapa meter. 0 mematikannya.
- **Bacaan status:** menyebut ketinggian, kelajuan dan bateri setiap beberapa saat. 0 mematikannya.

Bateri kritikal sentiasa diumumkan.

## Ambang amaran

![Bahagian Ambang amaran: bateri rendah 30 %, bateri kritikal 15 %, voltan, perbezaan sel, isyarat radio, kehilangan paket, ketinggian dan jarak dari home](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-thresholds.webp)

Tahap di mana MavCraft memberi amaran kepada anda pada HUD, di bar atas dan melalui suara. 0 mematikan semakan.

- Gunakan dua tahap **voltan** apabila peratusan bateri tidak dikalibrasi. Ia untuk keseluruhan pek.
- **Amaran perbezaan sel** memerlukan bateri yang melaporkan setiap sel.
- **Ketinggian di atas home** dan **Jarak dari home** hanya memberi amaran. Ia tidak menghentikan kenderaan. Untuk itu, gunakan [pagar geo](https://docs.uavmatrix.com/ms/mavcraft/settings/safety/#geofence).

## Peraturan amaran

Buat amaran anda sendiri pada mana-mana nilai yang dihantar kenderaan.

![Peraturan amaran yang terbuka: nilai Arus, apabila melebihi 45 A, sekurang-kurangnya selama 3 s, sebut Arus tinggi, keterukan Amaran, kemudian tuturkan, nada dan mesej, untuk kenderaan aktif, ulang setiap 30 s](https://docs.uavmatrix.com/ms/img/mavcraft/settings/alerts-rule-open.webp)

1. Klik **Tambah peraturan**.
2. Pilih **Nilai**, contohnya **Arus**.
3. Dalam **Apabila**, pilih melebihi atau di bawah dan taip had. **Sekarang** memaparkan nilai pada saat ini.
4. **Sekurang-kurangnya selama** ialah berapa lama ia mesti berterusan. Beberapa saat mengelakkan amaran palsu.
5. Dalam **Sebut**, taip apa yang anda mahu dengar dan lihat.
6. Pilih **Keterukan** dan apa yang patut berlaku: **Tuturkan**, **Nada** atau **Mesej**.
7. Klik **Uji** untuk mencubanya.

Beberapa peraturan yang berguna:

| Peraturan | Nilai | Apabila | Sekurang-kurangnya selama |
| --- | --- | --- | --- |
| Arus tinggi | Arus | melebihi 45 A | 3 s |
| Hampir had ketinggian | Ketinggian | melebihi 110 m | 1 s |
| Satelit sedikit | Satelit | di bawah 8 | 5 s |

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/messages-and-alerts/
