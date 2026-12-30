# Gajet

> Tambah gajet pada paparan Terbang MavCraft GCS, guna Nilai pantas, tukar rupa gajet dan bina panel kawalan dengan butang tindakan anda sendiri.

Gajet ialah instrumen yang anda letakkan pada paparan Terbang: tolok, nombor, bar, graf, satu set Nilai pantas, atau panel kawalan dengan butang anda sendiri. Anda boleh mengalih, mengubah saiz, mengunci dan mengeluarkan mana-mana gajet sebagai tetingkap sendiri.

## Tambah gajet

![Menu Gajet: panel siap sedia seperti Panel kawalan dan Bateri, Panel disimpan dan Kokpit, senarai Dicadangkan bagi nilai dengan jenisnya, dan borang Tersuai dengan jenis Dail, Nombor, Bar dan Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klik **Gajet** di penjuru kanan atas paparan Terbang.

2. Pilih daripada menu:

   - **Panel kawalan**, **Kawalan penerbangan**, **Kawalan muatan**, **Jarak dekat** dan **Bateri** ialah panel siap sedia.
   - **Panel disimpan** dan **Kokpit** menyimpan panel dan papan yang pernah anda simpan sebelum ini.
   - **Dicadangkan** menyenaraikan nilai biasa, seperti Kelajuan udara, Kelajuan darat, Ketinggian, Kadar naik dan Voltan bateri. Pilih satu untuk menambahnya.
   - **Tersuai** menambah mana-mana nilai. Cari, contohnya `servo3` atau `ekf vel`, kemudian pilih jenisnya: **Dail**, **Nombor**, **Bar** atau **Graf**, dan pilih **Tambah gajet**.

Klik kanan gajet untuk membuka menunya:

- **Sunting…** menukar apa yang ditunjukkannya, julatnya dan tahap amarannya.
- **Gaya** dan **Rupa…** menukar rupanya (lihat di bawah).
- **Duplikasi**, **Kunci kedudukan**, **Buka dalam tetingkapnya sendiri** dan **Buang**.

Seret gajet untuk mengalihkannya. Gajet yang dikunci tidak boleh dialih sehingga anda membuka kuncinya.

## Nilai pantas

**Nilai pantas** ialah senarai kecil nilai, satu setiap baris, yang anda pilih sendiri. Gunakannya untuk memerhati beberapa nombor yang paling penting bagi anda.

- Tambah nilai dengan **Tambah nilai…**, atau tandakan satu dalam laci **Status**. Tandakan nilai dalam Status dan ia muncul di sini.
- Buang nilai dengan **Buang nilai**, dan buang keseluruhan gajet dengan **Buang gajet**.
- Gajet kosong memberitahu *Tambah nilai, atau tandakan satu dalam laci Status*.

## Rupa

Klik kanan gajet dan pilih **Rupa…** untuk menukar rupanya. Panel itu mempunyai tetapan ini:

![Panel Rupa untuk gajet dail, dengan tetapan Latar belakang, Teks, Warna dan Skala, dan butang Set semula serta Guna untuk semua gajet di bahagian bawah](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Latar belakang:** kelegapan, kabur, sempadan dan bayang.
- **Teks:** tunjuk nama, garis luar teks, kecerahan nama, kecerahan nilai dan saiz nilai.
- **Warna:** warna aksen, daripada sepuluh warna pada panel (oren ialah warna tema).
- **Skala:** nombor skala, kecerahan dan saiz teks paksi, dan trek.

Klik **Set semula** untuk kembali kepada rupa standard. Klik **Guna untuk semua gajet** untuk memberi setiap gajet, dan yang baharu, rupa ini.

## Panel kawalan

![Gajet panel kawalan dengan butang lalainya: Pulang, Mendarat, Tahan, Mulakan misi, ARM dan Nyahdiarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Panel kawalan ialah kumpulan butang yang menghantar arahan kepada kenderaan. Gunakannya untuk tindakan yang anda ulang: pulang, mendarat, tahan, mulakan misi, ARM, tukar mod, atau tetapkan satu output.

### Tambah dan sunting butang

Klik kanan panel dan pilih **Tambah butang**. Klik kanan butang untuk menyuntingnya, menduplikasinya, mengalihkannya atau membuangnya. Setiap butang mempunyai:

- **Tindakan:** pulang, mendarat, tahan, mulakan misi, berlepas, ARM, nyahdiarm, mod penerbangan, tetapkan servo, geganti, fungsi aux, ambil gambar atau tukar kelajuan.
- **Label, ikon dan warna**, serta tajuk untuk panel.
- **Pengesahan:** cara butang meminta sebelum ia menghantar. Pilih **Serta-merta**, **Klik dua kali** (klik, kemudian klik lagi dalam masa 3 saat), **Tahan** (tekan dan tahan sehingga butang penuh) atau **Luncur** (luncur merentasi untuk menghantar).

Sesetengah tindakan sentiasa memerlukan pengesahan. Semasa kenderaan diarmkan, sesebuah butang boleh meminta lebih daripada itu.

Setiap butang menunjukkan sebab ia tidak boleh digunakan apabila ia tidak berfungsi, contohnya *Tiada kenderaan bersambung*, *Kenderaan tidak diarmkan*, atau *Kenderaan ini tiada arahan sedemikian*.

### Butang dan perubahan kenderaan

Butang disediakan untuk kenderaan yang ia dibuat untuknya. Jika anda memilih jenis kenderaan lain, butang menunjukkan **Sediakan untuk ..., bukan ...** dan menunggu. Klik untuknya untuk memetakannya semula, semak tetapannya, kemudian tekan **Selesai** untuk menggunakannya pada kenderaan ini.

Panel yang anda buat disimpan di bawah **Panel disimpan**, supaya anda boleh menambahnya semula selepas anda menutupnya.

## Kawalan penerbangan

**Kawalan penerbangan** ialah panel siap sedia dengan butang penerbangan biasa: Jeda, Ketinggian, Kelajuan dan butang anda sendiri. Ia tempat yang baik untuk bermula sebelum anda membina panel kawalan sendiri.

Source: https://docs.uavmatrix.com/ms/mavcraft/gadgets/
