# Gadget

> Tambahkan gadget ke tampilan Terbang MavCraft GCS, gunakan Nilai cepat, ubah tampilan gadget, dan buat panel kontrol dengan tombol aksi Anda sendiri.

Gadget adalah instrumen yang Anda letakkan di tampilan Terbang: dial, angka, bar, grafik, sekumpulan Nilai cepat, atau panel kontrol dengan tombol Anda sendiri. Anda bisa memindahkan, mengubah ukuran, mengunci, dan mengeluarkan gadget mana pun.

## Menambah gadget

![Menu Gadget: panel siap pakai seperti Panel kontrol dan Baterai, Panel tersimpan dan Kokpit, daftar Disarankan berisi nilai beserta jenisnya, serta formulir Kustom dengan jenis Dial, Angka, Bar, dan Grafik](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klik **Gadget** di kanan atas tampilan Terbang.

2. Pilih dari menu:

   - **Panel kontrol**, **Kontrol penerbangan**, **Kontrol muatan**, **Proximitas**, dan **Baterai** adalah panel siap pakai.
   - **Panel tersimpan** dan **Kokpit** berisi panel dan papan yang pernah Anda simpan.
   - **Disarankan** berisi nilai umum, seperti Kecepatan udara, Kecepatan darat, Ketinggian, Laju naik, dan Tegangan baterai. Pilih salah satu untuk menambahkannya.
   - **Kustom** menambahkan nilai apa pun. Cari, misalnya `servo3` atau `ekf vel`, lalu pilih jenisnya: **Dial**, **Angka**, **Bar**, atau **Grafik**, dan klik **Tambah gadget**.

Klik kanan gadget untuk membuka menunya:

- **Ubah…** mengubah apa yang ditampilkannya, rentangnya, dan tingkat peringatannya.
- **Gaya** dan **Tampilan…** mengubah tampilannya (lihat di bawah).
- **Duplikat**, **Kunci posisi**, **Buka di jendelanya sendiri**, dan **Hapus**.

Seret gadget untuk memindahkannya. Gadget yang dikunci tidak bisa dipindahkan sampai Anda membukanya kembali.

## Nilai cepat

**Nilai cepat** adalah daftar kecil berisi nilai, satu per baris, yang Anda pilih sendiri. Gunakan untuk memantau beberapa angka yang paling penting bagi Anda.

- Tambahkan nilai dengan **Tambah nilai…**, atau beri bintang pada salah satu di panel **Status**. Nilai yang diberi bintang di Status akan muncul di sini.
- Hapus nilai dengan **Hapus nilai**, dan hapus seluruh gadget dengan **Hapus gadget**.
- Gadget yang kosong menampilkan *Tambahkan nilai, atau beri bintang pada salah satu di panel Status*.

## Tampilan

Klik kanan gadget lalu pilih **Tampilan…** untuk mengubah tampilannya. Panel ini punya pengaturan berikut:

![Panel Tampilan untuk gadget dial, dengan pengaturan Latar belakang, Teks, Warna, dan Skala, serta tombol Atur ulang dan Terapkan ke semua gadget di bagian bawah](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Latar belakang:** opasitas, blur, batas, dan bayangan.
- **Teks:** tampilkan nama, garis tepi teks, kecerahan nama, kecerahan nilai, dan ukuran nilai.
- **Warna:** warna aksen, dari sepuluh warna di panel (oranye adalah warna tema).
- **Skala:** tampilkan angka skala, kecerahan dan ukuran teks sumbu, serta jalurnya.

Klik **Atur ulang** untuk kembali ke tampilan standar. Klik **Terapkan ke semua gadget** untuk memberi semua gadget, termasuk yang baru, tampilan ini.

## Panel kontrol

![Gadget panel kontrol dengan tombol bawaannya: Kembali, Land, Tahan, Mulai misi, Arm, dan Disarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Panel kontrol adalah sekelompok tombol yang mengirim perintah ke kendaraan. Gunakan untuk aksi yang sering Anda ulang: kembali, mendarat, tahan, mulai misi, arm, ganti mode, atau atur output.

### Menambah dan mengubah tombol

Klik kanan panel lalu pilih **Tambah tombol**. Klik kanan tombol untuk mengubahnya, menduplikatnya, memindahkannya, atau menghapusnya. Setiap tombol punya:

- **Aksi:** kembali, mendarat, tahan, mulai misi, lepas landas, arm, disarm, mode terbang, atur servo, relay, fungsi aux, ambil foto, atau ubah kecepatan.
- **Label, ikon, dan warna**, serta judul untuk panel.
- **Konfirmasi:** cara tombol meminta sebelum mengirim. Pilih **Langsung**, **Klik dua kali** (klik, lalu klik lagi dalam 3 detik), **Tahan** (tekan dan tahan sampai tombol penuh), atau **Geser** (geser untuk mengirim).

Beberapa aksi selalu butuh konfirmasi. Saat kendaraan di-arm, sebuah tombol bisa meminta konfirmasi lebih banyak.

Setiap tombol menampilkan alasan mengapa ia tidak bisa dipakai, misalnya *Tidak ada kendaraan terhubung*, *Kendaraan tidak armed*, atau *Kendaraan ini tidak punya perintah tersebut*.

### Tombol dan perubahan kendaraan

Sebuah tombol diatur untuk kendaraan yang dibuatnya. Jika Anda memilih jenis kendaraan lain, tombol menampilkan **Diatur untuk ..., bukan ...** dan menunggu. Klik tombol itu untuk memetakan ulang, periksa pengaturannya, lalu tekan **Selesai** untuk memakainya di kendaraan ini.

Panel yang Anda buat disimpan di **Panel tersimpan**, jadi Anda bisa menambahkannya lagi setelah menutupnya.

## Kontrol penerbangan

**Kontrol penerbangan** adalah panel siap pakai dengan tombol terbang yang umum: Jeda, Ketinggian, Kecepatan, dan tombol Anda sendiri. Ini tempat yang baik untuk mulai sebelum Anda membuat panel kontrol sendiri.

Source: https://docs.uavmatrix.com/id/mavcraft/gadgets/
