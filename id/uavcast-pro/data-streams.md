# Aliran data

> Buat dasbor Aliran Data UAVcast-Pro dengan bagan, pengukur, dan kotak untuk field MAVLink atau nilai sensor NAMED_VALUE_FLOAT, lengkap dengan ambang batas, riwayat, dan impor atau ekspor JSON.

**Aliran data** memungkinkan Anda membuat dasbor telemetri langsung sendiri. Tambahkan kotak numerik, bagan garis, pengukur, batang, dan lampu status, lalu hubungkan masing-masing ke nilai MAVLink apa pun yang dikirim flight controller, atau ke sinyal `NAMED_VALUE_FLOAT` dari sensor atau [injektor](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/). Dasbor disimpan di drone, sehingga setiap orang yang membuka antarmuka web melihat dasbor yang sama. Buka **Aliran data** di bilah samping.

Contoh penggunaan: layar operator muatan dengan pembacaan sensor, panel link LTE dengan RSRP dan SINR, atau panel baterai dan daya untuk penerbangan panjang.

![Halaman Aliran data dengan tulisan Belum ada dasbor dan tombol Buat dasbor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/mission-data.webp)

*Aliran data sebelum dasbor pertama: Buat dasbor untuk membuatnya.*

## Buat dasbor

1. Pilih **Buat dasbor** (atau **Dashboard baru** jika Anda sudah punya), beri **Nama**, lalu pilih **Buat**.
2. Pilih **Ubah** untuk masuk ke mode edit, lalu **Tambah widget** dan pilih jenisnya.
3. Di tab **Sumber**, cari sinyal dan pilih. Titik hijau menunjukkan sampel sudah datang.
4. Atur judul, satuan, dan desimal di **Tampilan**, batas dan ambang warna di **Rentang**, serta opsi bagan di **Bagan**. Pilih **Simpan**.
5. Seret dan ubah ukuran widget, lalu pilih **Selesai**.

Hanya admin yang bisa membuat dan mengubah dasbor. Pengguna hanya-baca bisa melihatnya.

## Jenis widget

| Jenis | Menampilkan |
| --- | --- |
| **Kotak numerik** | Nilai saat ini, dalam ukuran besar, dengan awalan dan akhiran opsional. |
| **Sparkline** | Garis tren kecil di bawah nilai. |
| **Bagan garis** | Satu atau lebih sinyal dalam rentang waktu tertentu. |
| **Pengukur** | Nilai pada skala bulat dengan ambang berwarna. |
| **Indikator batang** | Nilai sebagai batang antara min dan max. |
| **Status** | Keadaan berwarna dari ambang, misalnya OK / peringatan / alarm. |
| **Tabel nilai bernama** | Setiap sinyal `NAMED_VALUE_FLOAT` dengan **Nilai**, **Umur**, dan **Sumber**. **Saring** menerima potongan teks atau `*.glob`. |

Widget menampilkan **Usang** jika tidak ada sampel yang datang selama 5 detik, dan *Belum ada sampel* jika sinyal belum pernah terlihat.

## Sinyal

- **Field MAVLink**: setiap field numerik yang dikirim flight controller (attitude, VFR HUD, baterai, GPS, home, RTK, failsafe, serta nilai heartbeat dan status) muncul otomatis, dengan nama yang mudah dibaca dan satuan jika diketahui.
- **Nilai bernama**: sinyal `NAMED_VALUE_FLOAT`, ditampilkan sebagai `NAME@sysid:compid`, misalnya `LTE_RSRP@1:194`.

Anda bisa mengetik sinyal yang belum mengirim dan menekan Enter untuk menambahkannya, sehingga Anda bisa menyusun dasbor sebelum menyambungkan sensor. Gunakan ikon pensil pada sumber yang dipilih untuk memberinya nama tampilan.

## Opsi bagan

| Opsi | Nilai |
| --- | --- |
| **Jendela** | **1 mnt**, **5 mnt**, **15 mnt**, **1 jam**, atau **Kustom (detik)** |
| **Kurva** | **Linear**, **Halus (monoton)**, **Langkah**, **Langkah sebelum**, **Langkah sesudah**, **Spline basis** |
| Lainnya | **Tampilkan legenda**, **Tampilkan kisi**, **Lebar garis**, **Isi area**, **Tampilkan titik data**, **Garis referensi ambang batas**, **Label sumbu Y** |

## Riwayat

UAVcast-Pro menyimpan riwayat singkat untuk setiap sinyal di drone (hingga 3600 sampel per sinyal, sekitar satu jam pada 1 Hz), sehingga bagan langsung terisi begitu Anda membuka dasbor, bahkan setelah halaman dimuat ulang.

## Bagikan dasbor

- **Ekspor JSON** menyalin dasbor ke papan klip.
- **Impor JSON** membuat dasbor dari JSON yang ditempel. Gunakan untuk menyalin dasbor ke drone lain.
- **Duplikat** dan **Ganti nama** ada di bilah alat; **Hapus** menghapus dasbor beserta semua widgetnya.
- **Layar penuh** menyembunyikan bagian antarmuka lainnya, untuk monitor khusus.

Source: https://docs.uavmatrix.com/id/uavcast-pro/data-streams/
