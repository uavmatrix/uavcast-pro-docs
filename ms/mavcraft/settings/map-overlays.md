# Overlay peta

> Tunjukkan ruang udara, lapangan terbang, radar hujan, angin dan trafik udara pada peta MavCraft GCS, dapatkan kunci openAIP percuma, dan pilih label, garis arah serta nilai lalai perancangan.

Bahagian ini dalam tab **Peta** memilih apa yang dilukis di atas peta. Untuk peta itu sendiri, lihat [Peta](https://docs.uavmatrix.com/ms/mavcraft/settings/map/).

## Ruang udara dan lapangan terbang

![Bahagian Ruang udara dan lapangan terbang: Ruang udara dihidupkan, jenis Prohibited, Restricted, Danger, Controlled dan Other, sembunyi di atas 1500 m, isi, semakan misi dan medan untuk kunci openAIP](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-airspace.webp)

Ruang udara memerlukan kunci percuma daripada openAIP:

1. Buat akaun di [openaip.net](https://www.openaip.net/) dan log masuk.
2. Buka profil anda dan pergi ke **API clients**.
3. Cipta klien dan salin **API key**-nya.
4. Tampal dalam **Kunci openAIP** dan klik **Simpan**.

Kemudian pilih jenis yang hendak ditunjukkan, dan sembunyikan ruang udara yang bermula jauh di atas anda dengan **Sembunyi di atas**. **Semakan misi** memberi amaran dalam Rancang apabila laluan merentasi ruang udara atau menghampiri lapangan terbang.

- **Ambil semasa peta bergerak** memuatkan ruang udara bagi negara dalam pandangan, dan menyimpannya untuk terbang luar talian.
- **Fail OpenAir** mengimport fail daripada pihak berkuasa atau kelab anda. Ia tidak memerlukan kunci.
- **Lapangan terbang**, **Pelabuhan helikopter** dan **Gelang sekitar lapangan terbang** tidak memerlukan kunci. Klik **Kemas kini** sekali untuk memuat turun senarai lapangan terbang.

> **amaran**
>
> Ini untuk perancangan sahaja. Sentiasa semak peta rasmi dan NOTAM sebelum anda terbang.

## Cuaca

![Bahagian pertama Cuaca: radar hujan dengan sumber, kelegapan dan animasi, serta angin dengan ketinggian, gaya, kepadatan, bar cuaca dan ramalan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-weather-radar.webp)

- **Tunjuk radar hujan:** hujan dua jam terakhir, yang bergerak. **Sumber radar** juga boleh ditetapkan kepada NEXRAD untuk Amerika Syarikat, atau alamat anda sendiri.
- **Tunjuk angin:** angin sebagai garisan atau anak panah yang bergerak. **Ketinggian: Auto** mengikut kenderaan anda.
- **Bar cuaca pada peta:** peluncur untuk masa dan ketinggian, betul-betul pada peta.
- **Ramalan:** angin sehingga 12 jam ke hadapan.

![Bahagian kedua Cuaca: tapak untuk taklimat tapak pelancaran, Buka taklimat, Tambah gajet cuaca, dan Had saya untuk angin, hembusan, hujan, guruh, suhu dan indeks Kp](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-weather-limits.webp)

**Buka taklimat** memaparkan cuaca di tapak pelancaran anda jam demi jam dan memberitahu **Go**, **Berhati-hati** atau **No-go** dengan membandingkannya dengan **Had saya**. Tetapkan had itu daripada manual drone anda.

Peta angin percuma untuk penggunaan bukan komersial. Pengguna komersial menambah kunci [Open-Meteo](https://open-meteo.com/en/pricing) sendiri di bahagian bawah bahagian ini.

## Lapisan plugin

Plugin boleh menambah lapisan peta sendiri, seperti NOTAM atau trafik kapal. Ia disenaraikan di sini dengan suis masing-masing, apabila anda telah memasang satu. Lihat [Plugin](https://docs.uavmatrix.com/ms/mavcraft/plugins/).

## Jalur telemetri

![Bahagian Jalur telemetri: Tunjuk pada paparan Terbang dihidupkan, saiz teks Normal, dan kotak semak untuk setiap nilai](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-tele-strip.webp)

Kad kecil pada paparan Terbang dengan nombor yang paling penting. Pilih saiz teks dan tandakan nilai yang anda mahu.

## Garis arah

![Bahagian Garis arah: suis untuk garis haluan, nav, titik laluan, haluan gerak dan pusingan dengan warnanya, panjang garisan, anak panah angin, butiran apabila dilalukan tetikus, ikon kenderaan dan saiz ikon](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-lines.webp)

Garis berwarna menunjukkan ke mana kenderaan menghala dan ke mana ia pergi. **Legenda pada peta** meletakkan nama garisan pada peta.

Bahagian ini juga mempunyai **Anak panah angin**, halangan daripada penderia **Jarak dekat**, butiran yang anda lihat apabila menghala ke kenderaan, serta saiz dan rupa ikon kenderaan.

| Garisan | Warna | Menunjukkan |
| --- | --- | --- |
| Haluan | Merah | Ke mana hidung menghala |
| Nav | Hijau | Haluan yang dikehendaki autopilot |
| Titik laluan | Oren | Arah ke titik laluan semasa |
| Haluan gerak | Hitam | Ke mana kenderaan benar-benar bergerak |
| Pusingan | Sian | Lengkung yang sedang diterbangnya |

## Label kenderaan

![Bahagian Label kenderaan: Tunjuk ditetapkan kepada Armada, dengan Nama, Mod, Ketinggian dan Bateri % dipilih](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-vehicle-label.webp)

Label di atas setiap kenderaan. **Armada** memaparkan label apabila terdapat lebih daripada satu kenderaan. Klik nilai yang anda mahu dalam label. Nilai daripada skrip Lua anda juga muncul di sini:

```lua
gcs:send_named_float("TANK", 7.5)
```

## Trafik ADS-B

![Bahagian trafik ADS-B: Tunjuk trafik dihidupkan, Tunjuk trafik demo, callsign dan ketinggian, dan sumber trafik Kenderaan sahaja](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-adsb.webp)

Memaparkan pesawat berkru berdekatan anda. **Sumber trafik** ialah dari mana ia datang:

- **Kenderaan sahaja:** penerima ADS-B pada drone.
- **Penerima tempatan (SBS):** dump1090, readsb atau PiAware pada rangkaian anda. Taip alamatnya dan port, biasanya `30003`.
- **Internet:** percuma, tetapi lewat beberapa saat dan ada jurang. Jangan sekali-kali menggunakannya untuk mengelakkan perlanggaran.

**Tunjuk trafik demo** memaparkan pesawat olok-olok, supaya anda dapat melihat rupanya.

### Glider dan amaran jarak dekat

![Glider (OGN) dengan Tunjuk glider dan paraglider dimatikan, dan jarak amaran jarak dekat: amaran dalam 1000 m dan 150 m menegak, nasihat dalam 3000 m dan 300 m menegak](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-ogn.webp)

- **Tunjuk glider dan paraglider:** menambah penjejak FLARM, FANET dan OGN dari Open Glider Network, melalui internet.
- **Amaran dalam** dan **Nasihat dalam:** sejauh mana pesawat mesti berada, secara mendatar dan menegak, sebelum anda diberi amaran. Anda juga mendapat amaran apabila haluannya akan membawanya sedekat itu dalam masa 30 saat.

## Perancangan

![Bahagian Perancangan: ketinggian lalai 30 m, ketinggian berlepas 10 m, bingkai ketinggian Relatif, sahkan ketinggian dimatikan, jenis titik laluan Lurus, tahan, jejari penerimaan dan kelajuan jelajah](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-planning.webp)

Nilai permulaan untuk titik laluan baharu dalam [Rancang](https://docs.uavmatrix.com/ms/mavcraft/plan/). Titik laluan yang sudah ada tidak berubah.

- **Bingkai ketinggian:** ketinggian diukur dari: titik asal, aras laut atau tanah di bawah.
- **Sahkan ketinggian:** mengekalkan titik laluan baharu pada ketinggian yang sama di atas tanah, juga di kawasan bukit.
- **Jenis titik laluan:** **Lurus** terbang dari satu titik ke titik seterusnya. **Spline** menerbangkan lengkung yang licin (ArduCopter dan Rover).
- **Jejari penerimaan:** 0 menggunakan tetapan kenderaan itu sendiri.
- **Kelajuan jelajah (untuk masa):** hanya digunakan untuk mengira masa penerbangan.

## Maklumat kursor

![Bahagian Maklumat kursor: kotak Maklumat kursor dihidupkan, kedudukan Kursor dan koordinat Perpuluhan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/map-cursor-info.webp)

Kotak kecil pada peta Rancang dengan kedudukan dan ketinggian tanah di bawah tetikus, serta jarak dari titik laluan terakhir dan dari titik asal. Ia boleh mengikut tetikus atau kekal di satu sudut. **Koordinat** boleh dalam perpuluhan, darjah-minit-saat atau MGRS.

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/map-overlays/
