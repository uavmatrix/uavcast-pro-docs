# Kontrol penerbangan

> Gunakan gadget Kontrol penerbangan di tampilan Terbang MavCraft GCS untuk menjeda atau melanjutkan kendaraan, mengubah ketinggian atau kecepatannya, membatalkan pendaratan, dan melanjutkan misi yang berhenti.

MavCraft GCS masih alpha. Bug mungkin muncul, jadi uji perintah saat terbang dengan hati-hati sebelum Anda mengandalkannya.

Gadget **Kontrol penerbangan** adalah deretan kecil tombol saat terbang di tampilan Terbang. Tombol ini bekerja pada kendaraan yang Anda pilih di panel [Armada](https://docs.uavmatrix.com/id/mavcraft/fleet/), atau pada kendaraan aktif jika tidak ada yang dipilih.

## Gadget Kontrol penerbangan

![Deretan Kontrol penerbangan: tombol Jeda berwarna oranye, tombol ketinggian yang menampilkan 42 m dengan panah naik-turun, dan tombol kecepatan yang menampilkan 6,5 m/s dengan pengukur. Deretan ini memiliki latar belakang gelap yang membulat](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Deretan ini adalah gadget di tampilan Terbang. Posisinya di pojok kanan atas, tepat di kiri **+ Gadget**, dan tampilan Terbang memulainya sekali. Tombolnya menampilkan nilai langsung: ketinggian dan kecepatan kendaraan yang sedang Anda kontrol.

- Hapus seperti gadget lainnya. Untuk menambahkannya lagi, pilih **Gadget**, lalu **Kontrol penerbangan**. Hanya ada satu deretan per tampilan Terbang.
- Pindahkan, beri gaya, atau kunci seperti gadget lainnya. Lebar deretan mengikuti tombolnya dan tidak bisa diubah ukurannya.
- Klik kanan deretan lalu pilih **Ubah kontrol penerbangan** untuk menambah, menghapus, atau menyeret tombol. Anda juga bisa menambahkan tombol aksi sendiri, yang dikonfirmasi dengan cara yang sama seperti panel kontrol.
- Setiap jenis kendaraan punya daftarnya sendiri: kopter, pesawat, pesawat VTOL, rover dan kapal, kapal selam, serta kendaraan lainnya. **Atur ulang untuk ...** mengembalikan satu daftar ke bawaan.

Deretan ini menampilkan kontrol bawaan di bawah. Sebuah kontrol hanya muncul jika kendaraan yang dipilih bisa memakainya.

| Kontrol | Tampil saat | Berfungsi saat |
| --- | --- | --- |
| Jeda, lalu Lanjutkan | Kendaraan punya mode Hold | Jeda: kendaraan di-arm dan belum dijeda. Lanjutkan: kendaraan sedang dijeda |
| Ketinggian | Kendaraan bisa mengubah ketinggian | Kendaraan di-arm dan sedang terbang |
| Kecepatan | Kendaraan bisa mengubah kecepatan | Kendaraan di-arm |
| Radius | Kendaraan adalah pesawat | Selalu |
| Batalkan pendaratan | Kendaraan aktif sedang terbang dalam pendaratan pada misi | Selalu |

## Jeda dan Lanjutkan

![Deretan Kontrol penerbangan saat kendaraan dijeda: tombol Jeda sudah berubah menjadi tombol Lanjutkan berwarna oranye dengan ikon putar, diikuti tombol ketinggian yang menampilkan 42 m dan tombol kecepatan yang menampilkan 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Jeda** menghentikan kendaraan yang dipilih di tempatnya. Dalam misi, **Lanjutkan** melanjutkan misi dari titik itu. Saat kendaraan dijeda, tombol Jeda berubah menjadi **Lanjutkan** dan tetap menyala.

Jika mode terbang kendaraan bisa berhenti di tempat, Jeda mempertahankannya di mode itu. Di mode lain, Jeda beralih ke mode Hold. **Lanjutkan** meminta pratinjau dan geseran, seperti perintah lain yang dikirim ke kendaraan.

Jeda meminta klik kedua secara default. Anda bisa mengubahnya di **Ubah kontrol penerbangan**.

## Ubah ketinggian

![Panel Ubah ketinggian: tampilan Sekarang 42 m, tombol minus, kolom berisi 42 dengan satuan m, tombol plus, baris Di atas home, dan tombol oranye bertuliskan Pergi ke 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klik tombol ketinggian untuk membuka **Ubah ketinggian**. Panel menampilkan ketinggian saat ini sebagai **Sekarang**, dan target di atas home dalam satuan yang Anda pakai. Atur dengan tombol **−** dan **+**, atau ketik langsung, lalu tekan **Pergi ke** dengan ketinggian baru. Jika targetnya sama dengan ketinggian saat ini, panel akan memberi tahu dan tombolnya nonaktif.

Saat beberapa kendaraan dipilih, panel mulai dari kendaraan yang paling tinggi. Perintahnya melewati pratinjau yang sama seperti perintah armada lainnya, sehingga Anda bisa memeriksa tiap kendaraan sebelum menggeser untuk mengirim.

Ketinggian juga bisa diatur agar bertambah dengan jumlah tetap setiap klik, tanpa membuka panel. Pilih **Langkah** untuknya di **Ubah kontrol penerbangan**.

## Ubah kecepatan

![Panel Kecepatan darat: tampilan Sekarang 6,5 m/s, tombol minus, kolom berisi 7 dengan satuan m/s, tombol plus, dan tombol oranye bertuliskan Atur 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klik tombol kecepatan untuk membuka panel kecepatan. Judulnya **Kecepatan darat** untuk sebagian besar kendaraan, atau **Kecepatan udara** untuk pesawat, dan nilai saat ini ditampilkan sebagai **Sekarang**. Atur target dengan **−** dan **+**, atau ketik langsung, lalu tekan **Atur** dengan kecepatan baru.

Perubahan kecepatan hanya diterima dalam mode Auto atau Guided. Di mode lain, pratinjau akan memperingatkan bahwa perubahan *Tidak diterima di ...*, jadi ubah mode terlebih dahulu.

## Radius (pesawat)

Tombol **Radius** hanya muncul untuk pesawat. Tombol ini mengatur radius lingkaran yang diterbangkan pesawat saat loiter, dalam mode Loiter, Guided, Return, dan loiter pada misi. Atur juga sebelum lepas landas.

## Orbit di sini

**Orbit di sini** tidak ada di deretan. Klik kanan sebuah titik di peta lalu pilih **Orbit di sini…**. Sebuah kartu meminta radius, arah, kecepatan, dan ketinggian. Lingkaran di peta menampilkan orbitnya, dan Anda bisa menyeretnya untuk mengubah ukurannya.

Hanya kendaraan yang bisa mengorbit titik yang menawarkannya. Untuk kopter, stik throttle tetap naik dan turun dalam mode circle, jadi biarkan di tengah saat kendaraan mengorbit. Pratinjau akan memberi tahu jika kendaraan terbang ke pusat lebih dulu dalam Guided, lalu keluar ke lingkaran.

## Batalkan pendaratan

**Batalkan pendaratan** hanya muncul saat kendaraan aktif sedang terbang di bagian pendaratan dari sebuah misi. Ini adalah go-around: kendaraan naik ke ketinggian batal pendaratan, lalu mengulang pendaratan. Secara default tombol ini meminta klik kedua.

Tombol ini hanya muncul untuk kendaraan yang bisa go-around, seperti ArduPlane dan QuadPlane.

## Lanjutkan misi

**Lanjutkan misi** adalah kartu di tampilan Terbang. Kartu ini muncul setelah misi berhenti, misalnya setelah Return, Land, atau disarm, dan mencatat di mana kendaraan berhenti:

- Selama kendaraan masih di-arm, kartu menawarkan **Lanjutkan misi di WP** dan nomor waypoint.
- Setelah kendaraan di-disarm, Anda memilih **Lanjutkan dari** sebuah waypoint dengan pengatur angka. Kartu lalu bisa **Unggah misi dari WP** dan menampilkan *Arm wahana, lalu mulai misi*.
- Saat kendaraan sudah mendarat setelah waypoint terakhir, kartu menampilkan *Sudah mendarat setelah waypoint terakhir* dan menanyakan apakah misi dihapus dari kendaraan. **Pertahankan** membiarkannya tetap di kendaraan.

Melanjutkan misi melewati waypoint yang sudah diterbangkan, dan tetap memakai pengaturan lepas landas, kecepatan, dan kamera dari rencana.

Source: https://docs.uavmatrix.com/id/mavcraft/flight-controls/
