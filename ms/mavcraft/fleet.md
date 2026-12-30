# Armada

> Guna panel Armada dalam paparan Terbang MavCraft GCS untuk memilih, mengarahkan dan menerbangkan beberapa dron, mengetuai formasi dan menghantar satu rancangan kepada armada.

MavCraft GCS masih dalam versi alfa. Jangkakan pepijat, dan uji sebarang aliran kerja baharu dengan teliti sebelum anda bergantung kepadanya.

Panel **Armada** menyenaraikan setiap kenderaan yang anda pasangkan dengan MavCraft GCS. Pilih satu atau beberapa kenderaan dalamnya, kemudian hantar arahan, terbangkan mereka dalam formasi atau beri mereka rancangan yang sama.

## Panel Armada

![Panel Armada dalam paparan Terbang dengan empat kenderaan: Copter 1 aktif dan diarmkan pada 42 m dengan bateri 76 peratus; Copter 2 juga diarmkan dan dipilih; Copter 3 dinyahdiarmkan dalam Loiter dengan amaran bateri; Copter 4 diarmkan dengan pautan lapuk. Bar arahan berada di bahagian bawah panel](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Setiap baris menunjukkan satu kenderaan:

- Namanya, dengan **Aktif** dan mahkota pada kenderaan aktif.
- Mod penerbangannya, ketinggian di atas home dan jarak ke home, atau amaran seperti *Bateri pada 31%*.
- **Diarmkan** atau **Dinyahdiarmkan**, tahap bateri, dan titik untuk pautan: hijau apabila data terkini, kuning apabila lapuk, merah apabila pautan hilang.

Pengepala panel menunjukkan berapa kenderaan yang dipilih, daripada jumlah keseluruhan.

## Pilih dan jadikan kenderaan aktif

- Klik baris untuk memilih kenderaan itu. Klik dengan Shift atau klik dengan Ctrl menambah kenderaan kepada pilihan.
- Klik dua kali baris, atau tekan Enter padanya, untuk menjadikan kenderaan itu **aktif**. HUD, Persediaan dan Parameter mengikut kenderaan aktif, melainkan anda menyimpan HUD pada satu kenderaan dengan **Kekalkan HUD pada kenderaan ini**.
- **Pilih semua** memilih setiap kenderaan. **Kosongkan** mengosongkan pilihan.
- Dengan dua atau lebih kenderaan dipilih, **Simpan sebagai kumpulan** menamakan pilihan itu. Kumpulan yang disimpan muncul sebagai cip di atas baris: klik cip untuk memilih ahlinya, dan guna butang padamnya untuk membuang kumpulan itu.
- Klik kanan baris untuk membuka menunya.

![Menu klik kanan untuk Copter 2 dalam panel Armada: Tunjuk pada peta, Jadikan aktif, Kekalkan HUD pada kenderaan ini, Ikut saya, Ketuai formasi, Persediaan, Parameter, Video, Nama dan warna, Ikon kenderaan, Label kenderaan, Kumpulan, Mod, Pulang ke pelancaran, Mendarat, Henti dan tahan, Putuskan dan Nyahpasang](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Menu ini mempunyai tindakan ini untuk satu kenderaan:

- **Tunjuk pada peta** memusatkan peta pada kenderaan itu dan mengikutinya.
- **Jadikan aktif**, **Kekalkan HUD pada kenderaan ini**, **Persediaan**, **Parameter** dan **Video**.
- **Ikut saya…** dan **Ketuai formasi**.
- **Nama dan warna**, **Ikon kenderaan**, **Label kenderaan** dan **Kumpulan**.
- **Mod**, **Pulang ke pelancaran**, **Mendarat** dan **Henti dan tahan**, yang hanya bertindak ke atas kenderaan ini.
- **Putuskan** berhenti mendengar kenderaan tetapi kekal dipasangkan. **Nyahpasang** mengeluarkannya daripada armada.

## Arahkan pilihan

Bar arahan di bahagian bawah panel menghantar arahan kepada kenderaan yang dipilih. Jika tiada yang dipilih, ia menghantar kepada seluruh armada, dan labelnya memberitahu begitu (*Arahan, semua 4 kenderaan*).

![Bar arahan Armada untuk dua kenderaan dipilih: butang ARM, Berlepas, Misi, Mod, RTL, Mendarat dan Nyahdiarm dalam satu baris; di bawahnya butang Formasi dan bar merah Tahan untuk henti semua](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Butangnya ialah **ARM**, **Berlepas**, **Misi**, **Mod**, **RTL**, **Mendarat** dan **Nyahdiarm**. **Mod** menyenaraikan mod penerbangan yang dikongsi semua sasaran, kemudian yang hanya dimiliki sebahagian daripadanya.

Setiap arahan membuka pratonton sebelum apa-apa dihantar. Pratonton memberitahu apa yang berlaku kepada setiap kenderaan, contohnya *Mendarat di sini dari 40 m*, dan menyenaraikan mana-mana kenderaan yang dilangkau dan sebabnya, seperti *Sudah dinyahdiarmkan*. Anda boleh menyusun ketinggian secara berperingkat, supaya setiap kenderaan naik satu langkah lebih tinggi daripada yang sebelumnya, dan menetapkan jurang mula dalam saat, supaya kenderaan bermula satu demi satu. Luncur untuk menghantar.

**Tahan untuk henti semua** menghentikan setiap kenderaan yang diarmkan di tempatnya. Tekan dan tahan selama satu saat.

## Penerbangan formasi

Formasi mempunyai satu pemimpin dan pengiring. Pemimpin terbang seperti biasa, dan pengiring mengekalkan kedudukan mereka di sekelilingnya.

![Dialog Terbang dalam formasi dengan Copter 1 sebagai pemimpin, bentuk Vee dipilih, jarak 15 m dan lapisan ketinggian 5 m. Copter 2 ditanda sebagai pengiring pada lapisan 1 dan 5 m lebih tinggi; Copter 3 ditanda tetapi tidak terbang; Copter 4 tidak ditanda. Peluncur di bawah berbunyi Luncur untuk mula dengan 1 pengiring](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Untuk memulakan formasi:

1. Pilih kenderaan, dua atau lebih, dan pilih **Formasi** pada bar arahan. Atau klik kanan kenderaan dan pilih **Ketuai formasi**.
2. Pilih **Pemimpin**. Kenderaan aktif dipilih dahulu.
3. Pilih bentuk: Vee, Barisan sisi, Lajur, Eselon kanan, Eselon kiri, Berlian, Kotak atau Bulatan.
4. Tetapkan **Jarak**, dari 5 hingga 200 m antara tempat yang bersebelahan, dan **Lapisan ketinggian**, dari 0 hingga 20 m, supaya tiada dua pengiring terbang pada ketinggian yang sama.
5. Tandakan pengiring. Pengiring mesti diarmkan dan sedang terbang, dengan kedudukan, untuk menyertai. Kenderaan yang belum sedia memberitahu sebabnya, seperti *Tidak terbang*.
6. Luncur untuk mula.

Sejak itu, pengiring beralih ke Guided dan mengikut kedudukan dan haluan pemimpin. **Terbang ke**, Misi, Tahan, ketinggian dan kelajuan yang dihantar kepada kumpulan pergi kepada pemimpin, dan pengiring mengikutinya. Pulang, Mendarat dan perubahan mod pergi kepada setiap kenderaan. Pengiring keluar daripada formasi apabila modnya bertukar atau anda menghantar arahan sendiri kepadanya. Kapal terbang terbang pada satu titik di hadapan tempatnya dan memecut atau memperlahan untuk mengekalkannya.

**Henti** dalam bar formasi, pada panel Armada, menamatkan formasi, dan pengiring kekal di tempat mereka sehingga anda menghantar arahan kepada mereka. Jika pemimpin hilang atau dinyahdiarmkan, setiap pengiring akan tahan.

## Hantar satu rancangan kepada armada

Dalam paparan Rancang, butang **Ke armada** pada bar alat menghantar satu rancangan kepada beberapa kenderaan, setiap satu pada laluannya sendiri. Ia memerlukan dua atau lebih kenderaan dalam armada.

![Bar alat paparan Rancang dengan tab Misi, Pagar dan Rally, butang Baca dan Tulis, butang Ke armada dengan ikon kumpulan, dan butang Terbang yang kelihatan sebahagian](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Setiap kenderaan mendapat salinan rancangannya sendiri. Anda memilih cara laluan dikongsi:

- **Sebelah-menyebelah** memberi setiap kenderaan keseluruhan rancangan, dialihkan ke sisi dari kenderaan seterusnya, dengan jurang antara laluan.
- **Bahagi lorong** membahagikan titik laluan, supaya setiap kenderaan terbang larian lorong tinjauannya sendiri.

Anda juga boleh menetapkan langkah ketinggian antara kenderaan, jurang mula dalam saat, dan jarak yang mesti laluan kekalkan antara satu sama lain. Sebelum apa-apa dihantar, MavCraft menyemak laluan antara satu sama lain mengikut masa dan memberi amaran jika dua kenderaan lebih dekat daripada jarak pemisahan.

## Tambah dron

![Pengepala panel Armada: tajuk Armada, kiraan 2 daripada 4 dipilih, pautan Kosongkan dan Pilih semua, butang + Tambah, dan ikon kecilkan serta buka dalam tetingkap](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Klik **+ Tambah** dalam pengepala panel Armada untuk menyambung satu lagi kenderaan di sebelah yang sudah bersambung. Masukkan ID Sambungannya, port UDP, alamat TCP atau port USB. Borang yang sama dibuka oleh **Tambah kenderaan** dalam laci Sambungan.

Kenderaan yang MavCraft dengar pada pautan tetapi tidak berada dalam armada muncul di bawah **Kenderaan baharu dilihat**. Hanya kenderaan yang anda tambah menerima arahan. Kenderaan yang berkongsi ID sistem dengan kenderaan lain meminta anda memberinya ID baharu.

## Kecilkan dan keluarkan

Pengepala panel Armada juga mempunyai dua butang:

- **Kecilkan** memindahkan armada ke dalam navigasi.
- **Buka armada dalam tetingkap sendiri** memaparkan panel dalam tetingkap berasingan. Pilihan dan tetapan ikut kekal selari antara tetingkap utama dan tetingkap Armada.

Untuk kawalan penerbangan dalam penerbangan yang bertindak ke atas kenderaan yang dipilih, lihat [Kawalan penerbangan](https://docs.uavmatrix.com/ms/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/ms/mavcraft/fleet/
