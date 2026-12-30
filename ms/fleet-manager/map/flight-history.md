# Sejarah penerbangan

> Main semula penerbangan dron yang dirakam pada peta Fleet Manager, baca tempoh, ketinggian dan kelajuan maks, simpan penerbangan dengan nama dan tetapkan tempoh simpanan telemetri.

Fleet Manager merekodkan telemetri setiap dron sekali sesaat semasa ia disambungkan: kedudukan, ketinggian, kelajuan, haluan, bateri, mod penerbangan, keadaan diarmkan dan GPS. **Sejarah penerbangan** memainkan semula rakaman itu di peta.

## Buka sejarah dron

Pada **Peta armada**, pilih penanda dron dan kemudian **Sejarah** dalam tetingkap timbul. Laci ***nama* - Sejarah penerbangan** dibuka di bahagian bawah peta.

![Laci sejarah penerbangan di bawah peta dengan pemilih sesi, kawalan main semula, statistik dan laluan penerbangan yang dimainkan semula](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*Sejarah penerbangan bagi dron pemeriksaan: penerbangan yang disimpan “Pemeriksaan bilah turbin” dipilih, main semula pada 4x, dan Tempoh, Ket maks, Kelajuan maks serta Purata bateri.*

## Pilih sesi

**Pilih sesi penerbangan** menyenaraikan:

1. **Penerbangan disimpan** dahulu (dengan ikon penanda), iaitu penerbangan yang dinamakan oleh pasukan anda.
2. Kemudian satu entri bagi setiap **hari** dengan telemetri yang direkodkan, untuk 30 hari terakhir.

Sehari mengumpulkan semua telemetri dari tarikh itu, jadi beberapa penerbangan pada satu hari muncul sebagai satu sesi. Simpan bahagian yang anda minati sebagai penerbangan dinamakan untuk mencarinya dengan cepat.

## Main semula

- Main dan jeda, undur atau majukan sebanyak 5 % sesi, atau lompat ke permulaan atau penghujung. Seret garis masa untuk mengimbas.
- Kelajuan: **0.5x**, **1x** (masa nyata), **2x**, **4x**, **8x**, **10x** dan **20x**.
- Papan kekunci: **Space** main/jeda, **←** / **→** langkah, **Esc** tutup.

Pada peta, penanda hijau **Mula** dan merah **Tamat** membingkai penerbangan. Bahagian yang sudah dimainkan dilukis dalam warna cyan, bakinya putus-putus dalam kelabu, dan ikon dron berlabel ketinggiannya bergerak di sepanjang laluan.

Panel statistik memaparkan **Tempoh**, **Ket maks**, **Kelajuan maks** dan **Purata bateri**, dan **Kedudukan semasa** memaparkan **Ket**, **Kelajuan**, **Haluan** dan **Mod** pada titik main semula.

## Simpan, namakan semula dan padam penerbangan

Pemilik dan Admin boleh menyimpan, menamakan semula dan memadam penerbangan yang dinamakan. Pemerhati boleh memainkannya semula.

- **Simpan dan namakan penerbangan ini** menyimpan julat masa semasa dengan satu nama (sehingga 100 aksara), contohnya “Tinjauan atas Ladang A”. Dua penerbangan yang disimpan tidak boleh bertindih: **Sesi yang disimpan sudah wujud untuk julat masa ini**.
- **Namakan semula penerbangan** menukar nama.
- **Padam penerbangan disimpan** hanya membuang nama. **Padam penerbangan disimpan?** menerangkan bahawa data telemetri itu sendiri tidak dipadam.

## Berapa lama sejarah disimpan

Pemilik dan Admin menetapkan tempoh simpanan bagi setiap organisasi dalam **Tetapan → Sejarah** (**Sejarah telemetri**):

- **Pengekalan:** 7, 14, 30, 60 atau 90 hari, **6 bulan** atau **1 tahun**. Lalai dan maksimum ialah 1 tahun.
- **Pangkas sekarang** memadam data yang lebih lama daripada 7, 14, 30, 60 atau 90 hari dengan serta-merta (lalai 30), selepas pengesahan **Pangkas sejarah lama**.
- **Padam sejarah dron** (ikon tong sampah bagi setiap dron) atau **Pilih semua** → **Padam yang dipilih (n)** mengosongkan sejarah bagi dron yang dipilih.
- Kad memaparkan **Storan digunakan**, **Jumlah rekod** dan **Pengekalan**.

Fleet Manager membuang data yang melepasi tempoh pengekalan sekali sehari. Data yang lebih lama dimampatkan selepas 7 hari, supaya sejarah setahun untuk armada besar kekal praktikal.

![Tab Tetapan Sejarah dengan pemilih pengekalan, pilihan pangkasan dan senarai sejarah setiap dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Tetapan → Sejarah bagi organisasi dengan 46 dron: Storan digunakan, Jumlah rekod, Pengekalan 90 hari, dan senarai setiap dron dengan butang Padam.*

> **Tiada eksport log**
>
> Fleet Manager tidak mengeksport sejarah penerbangan sebagai fail, dan ia tidak menyimpan video atau log pengawal penerbangan (`.tlog`, DataFlash). Simpan fail itu daripada perisian stesen darat anda atau kad SD pengawal penerbangan. Untuk rakaman video pada dron, lihat [Rakaman dan semakan penerbangan](https://docs.uavmatrix.com/ms/guides/recording-flight-review/).

Membuang dron memadam keseluruhan sejarahnya, termasuk penerbangan yang disimpan. Lihat [Pasangkan semula, buang atau pindahkan dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/map/flight-history/
