# Tampilan Rencana

> Susun misi di tampilan Rencana MavCraft GCS, tulis ke kendaraan, mulai atau lanjutkan misi, cek statistiknya, tambahkan pola survei dan pagar, serta simpan peta untuk terbang luring.

Tampilan Rencana adalah tempat Anda membuat misi: waypoint, lepas landas, mendarat, dan item pulang yang akan diterbangkan kendaraan. Buka lewat tombol **Rencana** di panel kiri.

> **Perangkat alpha**
>
> MavCraft GCS masih alpha. Periksa setiap misi di peta dan di daftar sebelum Anda menulisnya, dan uji dulu di simulator.

## Ikhtisar

![Tampilan Rencana: peta di bagian atas dengan misi enam item yang digambar di atas citra satelit Mestia, Georgia, dan daftar misi di panel bawahnya, dengan tombol Tulis serta tab Misi, Pagar, dan Rally di bilah alat](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Peta mengisi bagian atas layar. **Daftar misi** berjalan di bagian bawah: satu baris per item, dengan perintahnya, parameternya, posisinya, ketinggian dan frame-nya, serta jarak, gradien, bearing, dan perkiraan waktu dari item sebelumnya. Baris pertama, **Home**, selalu ada.

Anda bisa merencanakan tanpa kendaraan. Tambah, pindahkan, dan simpan waypoint tanpa ada yang terhubung. **Baca** dan **Tulis** butuh kendaraan yang bisa dilihat MavCraft, jadi keduanya tetap abu-abu sampai ada kendaraan yang terhubung. Rencana yang sudah Anda ubah menampilkan penanda **Belum disimpan**.

## Membuat misi

- **Tambah waypoint:** klik peta. Waypoint ditempatkan di akhir misi, dengan ketinggian dan frame bawaan yang diatur di bilah alat.
- **Tambah item lain:** pakai **+Lepas landas**, **+Waypoint**, **+Land**, atau **+RTL** di bilah alat, atau pakai tombol **+** di sebuah baris untuk menambah item setelahnya.
- **Ubah baris:** ganti perintahnya dari daftar, atau ketik nilainya langsung di baris.
- **Urutkan ulang:** seret baris lewat gagangnya ke posisi baru dalam daftar. Anda juga bisa memilih baris lalu memakai panah **Naikkan** dan **Turunkan**.
- **Hapus:** pilih baris lalu tekan **Delete**, atau pakai tombol hapus di baris itu.

Home selalu di urutan pertama. Waypoint di 0° 0° tidak punya posisi: MavCraft menandainya begitu, karena ArduPilot akan menerbangkannya sebagai “di mana kendaraan berada sekarang”. Klik penanda baris itu, lalu seret ke tempat yang Anda inginkan.

## Tulis misi ke kendaraan

![Tampilan dekat baris daftar misi, dengan chip Ditulis ke kendaraan 1, tombol Baca dan Tulis di atasnya, serta kolom Perintah, P1 sampai P4, Lat, Lon, dan Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Tekan **Tulis** di bilah alat untuk mengirim misi ke kendaraan yang terhubung. **Baca** melakukan kebalikannya: memuat misi kendaraan ke peta.

![Bilah alat Rencana dengan tab Misi, Pagar, dan Rally, chip hijau bertuliskan Ditulis ke kendaraan 1, 6 item, 19.16, dan tombol Baca dan Tulis](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Chip di sebelah tombol menyatakan apa yang dimiliki kendaraan:

- **Sedang menulis ke kendaraan, dengan bilah kemajuan:** item sedang dikirim. Chip menghitungnya saat dikirim.
- **Sudah ditulis ke kendaraan, dengan jumlah item dan waktu:** kendaraan memiliki rencana ini.
- **Belum ada di kendaraan:** rencana di layar sudah berubah sejak ditulis atau dibaca. Tekan **Tulis** untuk mengirimnya.
- **Punya rencana lain:** rencana kendaraan diganti dari stasiun darat lain atau dari skrip. Baca rencana itu, atau tulis yang ini.
- **Belum ditulis, dengan alasannya:** kendaraan menolak sebuah item. Alasannya menyebutkan apa yang salah, misalnya “item tidak valid” atau “frame ketinggiannya tidak didukung”. Klik pesan itu untuk memilih item yang dimaksud, ubah, lalu tulis lagi.

## Mulai misi

Mulai misi yang sudah ditulis dari bagian **Aksi** di panel samping **Kendaraan** pada tampilan Terbang. **Mulai misi** meminta konfirmasi sebelum berjalan. **Arm dan mulai misi** akan meng-arm kendaraan lebih dulu jika belum di-arm.

- **Lanjutkan misi:** jika kendaraan berhenti di tengah jalan, misalnya setelah RTL atau pendaratan, kartu **Lanjutkan misi** di tampilan Terbang menawarkan untuk melanjutkan dari waypoint yang Anda pilih. Ubah waypoint dengan panah, lalu lanjutkan. Jika belum ada waypoint yang dicapai, kartu menyatakan misi akan mulai dari awal.
- **Batalkan pendaratan:** saat kendaraan di-arm, dalam mode AUTO, dan sedang terbang di item pendaratan, **Batalkan pendaratan** muncul. Kendaraan akan naik ke ketinggian batal pendaratan dan mengulang pendaratan. Fitur ini hanya untuk ArduPlane dan QuadPlane.
- **Ubah kecepatan:** tampilan Terbang bisa mengubah kecepatan jelajah saat terbang. ArduPlane menerimanya dalam AUTO, GUIDED, atau AVOID_ADSB. Copter menerimanya dalam AUTO, GUIDED, RTL, FOLLOW, atau AVOID_ADSB. Kenaikan 5 m/s atau lebih ke atas akan meminta konfirmasi.
- **Orbit di sini:** klik kanan sebuah titik di peta lalu pilih **Orbit di sini…** untuk mengatur radius, arah, kecepatan, dan ketinggiannya. Ini membutuhkan kendaraan yang sedang terbang dan bisa mengorbit.

## Statistik misi

Angka jumlah item di ujung bilah alat membuka panel statistik misi (tooltip-nya berbunyi “Tampilkan statistik misi”). Panel ini menghitung apa saja yang dibutuhkan misi sebelum Anda menerbangkannya.

![Grup Waktu terbang di panel statistik misi: total 12:23, jelajah 11:18, naik 0:12, turun 0:53, tahan dan tunda 0:00, dan kembali ke home 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Waktu terbang:** totalnya, dan berapa bagian yang jelajah, naik, turun, tahan dan tunda, serta kembali ke home.
- **Rute:** jaraknya, berapa bagian yang ditempuh untuk kembali ke home, titik terjauh dari home, serta ketinggian di atas home dan di atas tanah.
- **Baterai:** muatan yang terpakai dan sisanya saat mendarat. Ini membutuhkan kapasitas baterai yang diatur di **Setup › Baterai**. Arus rata-rata berasal dari penerbangan kendaraan ini yang berlangsung satu menit atau lebih, atau Anda bisa mengetik nilai sendiri.
- **Lainnya:** jumlah item foto, cara misi berakhir, serta laju naik dan turun.

Ketinggian di atas tanah membutuhkan data ketinggian medan, yang diatur di **Pengaturan Peta**. Tanpa data itu, MavCraft menghitung ketinggian medan sebagai ketinggian di atas home.

## Survei, pagar, dan rally

- **+Survei:** menambahkan pola survei. **Kisi** terbang bolak-balik di atas suatu area. **Koridor** terbang di sepanjang jalan, sungai, atau jalur listrik. **Struktur** terbang mengelilingi gedung atau menara, lapis demi lapis. Jenis kendaraan yang tidak bisa terbang misi survei menampilkan pilihan ini sebagai tidak tersedia.
- **Pagar:** tab **Pagar** menggambar area masuk dan area larangan, serta lingkaran. Area masuk adalah tempat kendaraan harus tetap berada. Area larangan adalah tempat kendaraan tidak boleh pergi. Atur apa yang dilakukan kendaraan di pagar pada panel samping **Keselamatan**. Lihat [Panel pengaturan](https://docs.uavmatrix.com/id/mavcraft/settings/).
- **Rally:** tab **Rally** menambahkan titik rally. Klik peta untuk menaruh masing-masing titik.

![Tab Pagar pada bilah alat Rencana, dengan tombol Baca dan Tulis, empat tombol Area masuk, Lingkaran masuk, Area larangan, dan Lingkaran larangan, serta pesan bahwa belum ada zona yang diatur](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Tab Pagar dan Rally punya tombol **Baca**, **Tulis**, **Muat**, dan **Simpan** sendiri.

## Simpan misi ini untuk dipakai luring

**Simpan misi ini** (ikon awan di bilah alat) mengunduh ubin peta dan data medan di sekitar misi, sehingga Anda bisa menerbangkannya tanpa internet. Titik di tombol menunjukkan apakah area itu sudah tersimpan (hijau) atau baru sebagian (kuning). Item pemeriksaan luring, di bawah **Rencana › Simpan misi ini**, mencantumkan apa yang masih belum ada.

Source: https://docs.uavmatrix.com/id/mavcraft/plan/
