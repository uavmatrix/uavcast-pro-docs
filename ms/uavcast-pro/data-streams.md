# Strim Data

> Cipta papan pemuka Strim Data UAVcast-Pro dengan carta, tolok dan jubin untuk sebarang medan MAVLink atau nilai sensor NAMED_VALUE_FLOAT, dengan ambang, sejarah dan import atau eksport JSON.

Strim Data membolehkan anda membina papan pemuka telemetri langsung anda sendiri. Tambah jubin nombor, carta garis, tolok, bar dan lampu status, dan ikat setiap satu kepada mana-mana nilai MAVLink yang dihantar oleh pengawal penerbangan, atau mana-mana isyarat `NAMED_VALUE_FLOAT` daripada sensor atau [penyuntik](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/). Papan pemuka disimpan pada drone, jadi semua orang yang membuka antara muka web melihat papan yang sama. Buka **Strim Data** pada bar sisi.

Kegunaan biasa: skrin operator muatan dengan bacaan sensor, panel pautan LTE dengan RSRP dan SINR, atau papan bateri dan kuasa untuk penerbangan panjang.

![Halaman Strim Data dengan Belum ada papan pemuka dan butang Cipta papan pemuka](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Strim Data sebelum papan pemuka pertama: Cipta papan pemuka memulakan satu.*

## Cipta papan pemuka

1. Pilih **Cipta papan pemuka** (atau **Papan pemuka baharu** jika anda sudah mempunyai satu), beri **Nama** dan pilih **Cipta**.
2. Pilih **Sunting** untuk masuk ke mod sunting, kemudian **Tambah widget** dan pilih jenisnya.
3. Pada tab **Sumber**, cari isyarat dan pilihnya. Titik hijau bermakna sampel sedang tiba.
4. Tetapkan tajuk, unit dan titik perpuluhan pada **Paparan**, had dan ambang warna pada **Julat**, serta pilihan carta pada **Carta**. Pilih **Simpan**.
5. Seret dan ubah saiz widget, kemudian pilih **Selesai**.

Hanya pentadbir boleh mencipta dan menyunting papan pemuka. Pengguna baca sahaja boleh melihatnya.

## Jenis widget

| Jenis | Memaparkan |
| --- | --- |
| **Jubin nombor** | Nilai semasa, besar, dengan awalan dan akhiran pilihan. |
| **Sparkline** | Garis arah aliran kecil di bawah nilai. |
| **Carta garis** | Satu atau lebih isyarat dalam tempoh masa tertentu. |
| **Tolok** | Nilai pada skala bulat dengan ambang berwarna. |
| **Penunjuk bar** | Nilai sebagai bar antara minimum dan maksimum. |
| **Status** | Keadaan berwarna daripada ambang, contohnya OK / amaran / penggera. |
| **Jadual nilai bernama** | Setiap isyarat `NAMED_VALUE_FLOAT` dengan **Nilai**, **Umur** dan **Sum**. **Tapis** menerima subrentetan atau `*.glob`. |

Widget memaparkan **Lapuk** apabila tiada sampel tiba selama 5 saat, dan *Belum ada sampel* apabila isyarat itu tidak pernah dikesan.

## Isyarat

- **Medan MAVLink**: setiap medan berangka yang dihantar oleh pengawal penerbangan (sikap, VFR HUD, bateri, GPS, home, RTK, failsafe, heartbeat dan nilai status) muncul secara automatik, dengan nama mesra dan unit jika diketahui.
- **Nilai bernama**: isyarat `NAMED_VALUE_FLOAT`, dipaparkan sebagai `NAME@sysid:compid`, contohnya `LTE_RSRP@1:194`.

Isyarat yang belum dihantar boleh ditaip dan ditambah dengan menekan Enter, jadi papan itu boleh dibina sebelum sensor disambungkan. Gunakan ikon pensel pada sumber yang dipilih untuk memberinya nama paparan.

## Pilihan carta

| Pilihan | Nilai |
| --- | --- |
| **Tingkap** | **1 min**, **5 min**, **15 min**, **1 jam**, atau **Tersuai (saat)** |
| **Lengkung** | **Linear**, **Licin (monotone)**, **Langkah**, **Langkah sebelum**, **Langkah selepas**, **Spline asas** |
| Lain-lain | **Tunjuk legenda**, **Tunjuk grid**, **Lebar garisan**, **Isian kawasan**, **Tunjuk titik data**, **Garisan rujukan ambang**, **Label paksi-Y** |

## Sejarah

UAVcast-Pro menyimpan sejarah ringkas bagi setiap isyarat pada drone (sehingga 3600 sampel bagi setiap isyarat, kira-kira satu jam pada 1 Hz), jadi carta diisi sebaik sahaja anda membuka papan pemuka, walaupun selepas halaman dimuat semula.

## Kongsi papan pemuka

- **Eksport JSON** menyalin papan pemuka ke papan keratan.
- **Import JSON** mencipta papan pemuka daripada JSON yang ditampal. Gunakannya untuk menyalin papan ke drone lain.
- **Duplikasi** dan **Namakan semula** terdapat dalam bar alat; **Padam** memadam papan pemuka beserta widgetnya.
- **Skrin penuh** menyembunyikan bahagian lain antara muka, untuk monitor khusus.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/data-streams/
