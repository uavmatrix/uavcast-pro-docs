# Armada

> Gunakan panel Armada di tampilan Terbang MavCraft GCS untuk memilih, memberi perintah, dan menerbangkan beberapa drone sekaligus, memimpin formasi, dan mengirim satu rencana ke seluruh armada.

MavCraft GCS masih alpha. Bug mungkin muncul, jadi uji alur kerja baru dengan hati-hati sebelum Anda mengandalkannya.

Panel **Armada** mencantumkan setiap kendaraan yang sudah Anda pasangkan dengan MavCraft GCS. Pilih satu atau beberapa kendaraan di dalamnya, lalu beri perintah, terbangkan dalam formasi, atau beri rencana yang sama.

## Panel Armada

![Panel Armada di tampilan Terbang dengan empat kendaraan: Copter 1 adalah Aktif dan ARMED di 42 m dengan baterai 76 persen; Copter 2 juga ARMED dan dipilih; Copter 3 Disarmed dalam mode Loiter dengan peringatan baterai; Copter 4 ARMED dengan link yang sudah lama tidak diperbarui. Bilah perintah ada di bagian bawah panel](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Setiap baris menampilkan satu kendaraan:

- Namanya, dengan **Aktif** dan mahkota di kendaraan yang aktif.
- Mode terbangnya, ketinggian di atas home dan jarak ke home, atau peringatan seperti *Baterai 31%*.
- **ARMED** atau **Disarmed**, tingkat baterainya, dan titik untuk link: hijau saat datanya terbaru, kuning saat datanya sudah usang, dan merah saat link hilang.

Header panel menampilkan berapa kendaraan yang dipilih dari seluruhnya.

## Pilih dan jadikan kendaraan aktif

- Klik baris untuk memilih kendaraan itu. Shift-klik atau Ctrl-klik menambahkan kendaraan ke pilihan.
- Klik dua kali baris, atau tekan Enter di atasnya, untuk membuat kendaraan itu menjadi aktif. HUD, Setup, dan Parameter mengikuti kendaraan aktif, kecuali Anda memasang HUD pada satu kendaraan dengan **Tetap tampilkan HUD pada kendaraan ini**.
- **Pilih semua** memilih setiap kendaraan. **Bersihkan** mengosongkan pilihan.
- Dengan dua kendaraan atau lebih dipilih, **Simpan sebagai grup** memberi nama pada pilihan itu. Grup yang tersimpan muncul sebagai chip di atas baris: klik chip untuk memilih anggotanya, dan gunakan tombol hapusnya untuk menghapus grup.
- Klik kanan baris untuk membuka menunya.

![Menu klik kanan untuk Copter 2 di panel Armada: Tampilkan di peta, Jadikan aktif, Tetap tampilkan HUD pada kendaraan ini, Ikuti saya, Pimpin formasi, Setup, Parameter, Video, Nama dan warna, Ikon kendaraan, Label kendaraan, Grup, Mode, Kembali ke titik lepas landas, Land, Berhenti dan tahan, Putuskan, dan Lepas pasangan](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menu ini punya aksi berikut untuk satu kendaraan:

- **Tampilkan di peta** memusatkan peta ke kendaraan itu dan mengikutinya.
- **Jadikan aktif**, **Tetap tampilkan HUD pada kendaraan ini**, **Setup**, **Parameter**, dan **Video**.
- **Ikuti saya…** dan **Pimpin formasi**.
- **Nama dan warna**, **Ikon kendaraan**, **Label kendaraan**, dan **Grup**.
- **Mode**, **Kembali ke titik lepas landas**, **Land**, dan **Berhenti dan tahan**, yang hanya berlaku untuk kendaraan ini.
- **Putuskan** berhenti mendengarkan kendaraan tetapi tetap memasangkannya. **Lepas pasangan** menghapus kendaraan dari armada.

## Kirim perintah ke pilihan

Bilah perintah di bagian bawah panel mengirim perintah ke kendaraan yang dipilih. Jika tidak ada yang dipilih, perintah dikirim ke seluruh armada, dan labelnya menyebutkan hal itu (*Perintah, semua 4 kendaraan*).

![Bilah perintah Armada untuk dua kendaraan yang dipilih: tombol Arm, Lepas landas, Misi, Mode, RTL, Land, dan Disarm dalam satu baris; di bawahnya tombol Formasi dan bilah merah Tahan untuk menghentikan semua](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Tombolnya adalah **Arm**, **Lepas landas**, **Misi**, **Mode**, **RTL**, **Land**, dan **Disarm**. **Mode** mencantumkan mode terbang yang dimiliki semua target, lalu mode yang hanya dimiliki sebagian.

Setiap perintah membuka pratinjau sebelum apa pun dikirim. Pratinjau menjelaskan apa yang terjadi pada setiap kendaraan, misalnya *Mendarat di sini dari 40 m*, dan mencantumkan kendaraan yang dilewati beserta alasannya, seperti *Sudah disarmed*. Anda bisa membuat ketinggian bertingkat, sehingga setiap kendaraan naik satu langkah lebih tinggi dari yang sebelumnya, dan mengatur jeda awal dalam detik, sehingga kendaraan mulai satu per satu. Geser untuk mengirim.

**Tahan untuk menghentikan semua** menghentikan setiap kendaraan yang di-arm di tempatnya. Tekan dan tahan selama satu detik.

## Formasi

Formasi punya satu pemimpin dan beberapa wingman. Pemimpin terbang seperti biasa, dan wingman menjaga posisinya di sekeliling pemimpin.

![Dialog Terbang dalam formasi dengan Copter 1 sebagai pemimpin, bentuk Vee dipilih, jarak 15 m, dan lapisan ketinggian 5 m. Copter 2 dicentang sebagai wingman di lapisan 1, 5 m lebih tinggi; Copter 3 dicentang tetapi tidak terbang; Copter 4 tidak dicentang. Penggeser di bagian bawah bertuliskan Geser untuk mulai dengan 1 wingman](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Untuk memulai formasi:

1. Pilih kendaraannya, dua atau lebih, lalu pilih **Formasi** di bilah perintah. Atau klik kanan sebuah kendaraan lalu pilih **Pimpin formasi**.
2. Pilih **Pemimpin**. Kendaraan aktif dipilih lebih dulu.
3. Pilih bentuk: Vee, Berjajar, Kolom, Eselon kanan, Eselon kiri, Berlian, Kotak, atau Lingkaran.
4. Atur **Jarak**, dari 5 sampai 200 m antara posisi yang bersebelahan, dan **Lapisan ketinggian**, dari 0 sampai 20 m, sehingga tidak ada dua wingman yang terbang di ketinggian yang sama.
5. Centang wingman. Wingman harus di-arm dan sedang terbang, dengan posisi, untuk ikut serta. Kendaraan yang belum siap memberi tahu alasannya, misalnya *Tidak terbang*.
6. Geser untuk memulai.

Sejak saat itu, wingman beralih ke Guided dan mengikuti posisi serta heading pemimpin. **Terbang ke**, Misi, Tahan, serta ketinggian dan kecepatan yang dikirim ke grup diarahkan ke pemimpin, dan wingman mengikutinya. Kembali, Land, dan perubahan mode dikirim ke setiap kendaraan. Wingman keluar dari formasi saat modenya berubah atau saat Anda mengirim perintah sendiri ke wingman itu. Pesawat terbang di titik di depan posisinya dan mempercepat atau memperlambat untuk menjaganya.

**Berhenti** di bilah formasi, di panel Armada, mengakhiri formasi, dan wingman menahan posisinya sampai Anda mengirim perintah. Jika pemimpin hilang atau di-disarm, setiap wingman menahan posisinya.

## Kirim satu rencana ke armada

Di tampilan Rencana, tombol **Ke armada** di bilah alat mengirim satu rencana ke beberapa kendaraan, masing-masing dengan rutenya sendiri. Dibutuhkan dua kendaraan atau lebih di armada.

![Bilah alat tampilan Rencana dengan tab Misi, Pagar, dan Rally, tombol Baca dan Tulis, tombol Ke armada berikon grup, serta tombol Terbang yang terlihat sebagian](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Setiap kendaraan mendapat salinan rencananya sendiri. Anda memilih cara rute dibagi:

- **Berdampingan** memberi setiap kendaraan seluruh rencana, digeser ke samping dari kendaraan berikutnya, dengan jarak di antara rute.
- **Bagi jalur** membagi waypoint, sehingga setiap kendaraan terbang di bagian jalur survei sendiri.

Anda juga bisa mengatur selisih ketinggian antar kendaraan, jeda awal dalam detik, dan jarak yang harus dijaga antar rute. Sebelum ada yang dikirim, MavCraft memeriksa rute-rute itu satu sama lain menurut waktu, dan memperingatkan jika dua kendaraan terlalu dekat dari jarak yang harus dijaga.

## Tambah drone

![Header panel Armada: judul Armada, hitungan 2 dari 4 dipilih, tombol Bersihkan dan Pilih semua, tombol + Tambah, serta ikon kecilkan dan buka di jendela](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klik **+ Tambah** di header panel Armada untuk menghubungkan satu kendaraan lagi di samping yang sudah terhubung. Masukkan Connect ID-nya, port UDP, alamat TCP, atau port USB. Formulir yang sama dibuka oleh **Tambah kendaraan** di panel samping Koneksi.

Kendaraan yang didengar MavCraft lewat link tetapi tidak ada di armada akan muncul di bawah **Kendaraan baru terdeteksi**. Hanya kendaraan yang Anda tambahkan yang menerima perintah. Kendaraan yang memakai ID sistem yang sama dengan kendaraan lain akan meminta Anda memberinya ID baru.

## Kecilkan dan keluarkan

Header panel Armada juga punya dua tombol:

- **Kecilkan** memindahkan armada ke navigasi.
- **Buka armada di jendelanya sendiri** menampilkan panel di jendela terpisah. Pilihan dan pengaturan ikuti tetap sinkron antara jendela utama dan jendela Armada.

Untuk kontrol saat terbang yang bekerja pada kendaraan yang dipilih, lihat [Kontrol penerbangan](https://docs.uavmatrix.com/id/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/id/mavcraft/fleet/
