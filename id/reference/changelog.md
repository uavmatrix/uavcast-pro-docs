# Log perubahan

> Apa yang berubah di setiap rilis UAVcast-Pro v6, dari penulisan ulang dalam Rust di v6.0.0 sampai rekaman, tinjauan penerbangan, audio, RTK lewat NTRIP, dan Fleet Manager.

Semua rilis UAVcast-Pro v6, dari yang terbaru. Perbarui dari **Aplikasi → Perbarui aplikasi**, atau jalankan installer lagi.

## v6.6.7 (30 Des 2026)

**Baru**

- **Kamera jaringan (IP)**: kamera IP atau gimbal yang mengirim RTSP, lewat port Ethernet drone atau di belakang switch, kini bisa ditambahkan seperti kamera lain. Di **Kamera → Pengaturan kamera**, kedua slot kamera menawarkan **Kamera jaringan (RTSP)…**. Dialog mengisi alamat untuk kamera SIYI, ViewPro, Hikvision, Dahua, Axis, dan lainnya, dan **Uji koneksi** menampilkan apa yang dikirim kamera, atau apa yang salah dan yang perlu dicek. Kamera jaringan memakai daftar stasiun darat Anda, link langsung, pratinjau langsung, perekaman, dual stream, dan perpindahan antarkamera dengan saklar RC di pemancar radio, serta bisa berjalan bersama kamera USB atau CSI. Video H.264 dan H.265 diteruskan apa adanya tanpa pengodean ulang di drone. Pengaturan gambar yang tidak berlaku lalu disembunyikan, dan **Kodekan ulang di drone** memunculkannya lagi. Drone menunggu kamera saat boot dan menyambung ulang sendiri, dan halaman Kamera menampilkan status tiap kamera jaringan beserta alasan jika kamera tidak mengirim. Kata sandi kamera tetap di drone dan tidak ditampilkan lagi. Suara dari kamera jaringan belum diteruskan. Lihat [Kamera jaringan (IP)](https://docs.uavmatrix.com/id/uavcast-pro/camera/network-camera/).

**Peningkatan**

- **Halaman Manajemen Fleet**: halaman dibangun ulang di sekitar satu tugas, yaitu menghubungkan drone ke Fleet Manager. Kode tetap ada setelah halaman dimuat ulang, menunjukkan kapan kedaluwarsa, dan membuka Fleet Manager dengan kode yang sudah terisi. **Terhubung** sekarang berarti Fleet Manager benar-benar menerima sinyal dari drone, bukan hanya drone sudah dipasangkan. Lihat [Pemasangan Fleet Management](https://docs.uavmatrix.com/id/uavcast-pro/fleet-pairing/).

**Diperbaiki**

- Setelah gangguan internet, drone bisa berhenti melapor ke Fleet Manager sampai dimulai ulang. Sekarang drone mulai melapor lagi sendiri ketika internet kembali.

## v6.6.6 (25 Des 2026)

**Baru**

- **36 bahasa**: UAVcast-Pro kini tersedia dalam 36 bahasa, sebelumnya 10. Yang baru adalah Arab, Bulgaria, Ceko, Denmark, Filipino, Finlandia, Hindi, Hungaria, Ibrani, Indonesia, Jepang, Jerman, Korea, Kroasia, Lituania, Melayu, Norwegia, Prancis, Rumania, Serbia, Slovakia, Swedia, Thai, Ukraina, Vietnam, dan Yunani. Teks yang masih berbahasa Inggris di bahasa lain, misalnya di halaman Manajemen Fleet, juga sudah diterjemahkan. Tanggal dan angka mengikuti bahasa yang Anda pilih, dan bahasa Arab serta Ibrani ditata dari kanan ke kiri. Beberapa pesan yang dikirim oleh drone sendiri, misalnya mengapa koneksi ke flight controller gagal, masih berbahasa Inggris.
- **Menu bahasa baru**: halaman masuk, menu pengguna, dan halaman Aplikasi kini memakai menu yang sama, dengan bendera di samping setiap bahasa dan kolom pencarian. Bahasa yang sudah Anda pilih tetap dipertahankan.

**Peningkatan**

- Teks panjang tidak lagi mendorong tombol dan kolom keluar dari tampilan di halaman kamera, flight controller, NTRIP, manajemen fleet, stasiun darat, dan peta penerbangan. Di ponsel, alat peta penerbangan yang tadinya berada di luar layar kini bisa dijangkau.
- Halaman Aplikasi hanya menawarkan pembaruan jika lebih baru dari versi yang Anda miliki. Drone dengan versi beta tidak lagi ditawari versi stabil yang lebih lama sebagai pembaruan.

**Diperbaiki**

- **Mikrofon yang hilang hanya membisukan kameranya sendiri**: pada dual stream, mencabut satu kamera menghilangkan suara keduanya dan memutus gambar kamera lainnya, dan suara tetap mati sampai dimulai ulang. Kini kamera lainnya tetap memiliki gambar dan suara, dan mikrofon yang hilang kembali sendiri saat dicolokkan lagi. Halaman Kamera hanya menampilkan kesalahan audio untuk kamera yang kehilangan mikrofonnya.
- Saat drone tidak bisa menjangkau server pembaruan, halaman Aplikasi mengatakan bahwa Anda memakai versi terbaru. Kini halaman itu menampilkan **Pembaruan tidak dapat diperiksa**, dengan tombol **Coba lagi**.

## v6.6.5 (22 Des 2026)

**Baru**

- **Suara AAC**: bagian Audio di halaman Kamera punya pengaturan baru **Format**, **Opus** (bawaan) atau **AAC**, untuk kamera 1 dan kamera 2. Pilih AAC jika server streaming atau pemutar tidak mendukung Opus. Server RTMP kemudian bisa menerima gambar RTSP dan suara drone tanpa encoding ulang. AAC juga dipakai pada rekaman dan pada suara yang dikirim ke stasiun darat, dan menambah sedikit penundaan dibanding Opus. Pratinjau langsung memiliki suara dengan kedua format. MavCraft harus diperbarui agar bisa memutar AAC. Lihat [Pilih Opus atau AAC](https://docs.uavmatrix.com/id/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 Des 2026)

**Baru**

- **Suara kamera lewat tautan langsung**: saat audio kamera aktif dan **Tautan langsung** aktif, MavCraft kini juga menerima suaranya, meskipun **Kirim audio ke stasiun darat** mati. MavCraft memutarnya saat Anda menyalakan suara untuk video tersebut. Hanya stasiun darat yang Anda setujui untuk video yang menerima suara.
- **Audio untuk kamera 2**: pada dual stream, bagian Audio kini memiliki **Audio dengan kamera 1** dan **Audio dengan kamera 2**. Kamera 2 bisa memakai mikrofonnya sendiri, perangkat capture lain, nada uji, atau **Audio sama dengan kamera 1**. Suaranya diputar di pratinjau kamera 2 dan dikirim ke setiap stasiun darat di port video kamera 2 + 2 (5603 secara bawaan). Setiap pratinjau menampilkan level audionya sendiri.
- **Flip dan rotasi untuk kedua kamera** dalam mode switcher (dua kamera, satu yang dikirim pada satu waktu): halaman Kamera mencantumkan pengaturan kedua kamera, dengan tag **LIVE** pada kamera yang sedang dikirim, sehingga kamera 2 bisa di-flip tanpa harus berpindah ke sana lebih dulu.
- **Setiap halaman dalam bahasa Anda**: sekitar 530 teks per bahasa masih dalam bahasa Inggris (halaman kamera, dasbor, flight controller, stasiun darat, VPN, Aplikasi, dan masuk). Teks-teks itu kini diterjemahkan ke semua sepuluh bahasa, begitu pula nama mode terbang, deskripsi, dan dialog konfirmasi di peta penerbangan. Setelah pembaruan, browser langsung memuat terjemahan baru.

**Peningkatan**

- **Pembaruan tidak lagi membekukan halaman**: layar pembaruan berhenti di "Menghentikan layanan UAVcast..." (14%) sampai instalasi selesai, dan instalasi yang gagal membuat halaman web dan link flight controller mati. Kini semuanya tetap berjalan selama pembaruan dipasang, dan setiap layanan dimulai ulang sekali dengan versi baru di akhir, sehingga telemetri dan video hanya terhenti beberapa detik. Progres akan menyusul jika halaman melewatkan sebagian.
- **Tanpa kamera**: kamera kini menunggu kamera alih-alih memulai ulang setiap 10 detik, sehingga halaman Kamera dan dasbor tidak lagi berpindah-pindah antara **LIVE** dan berhenti. Halaman Kamera menampilkan **Menunggu kamera**, dasbor menampilkan **Kamera tidak ditemukan**, dan streaming mulai sendiri saat kamera dicolokkan.
- **Dasbor**: tidak ada lagi **Tautan berhenti** dan **1 masalah** palsu selama beberapa detik pertama setelah dibuka dengan flight controller terhubung. Uptime ditampilkan dalam bahasa Anda dan terbaca "1 j 44 m", bukan "0 hari 1 jam 44 menit". Nama CPU tidak lagi mengulang nama pembuatnya ("Intel Intel(R) …").
- **Mode terbang**: ArduPlane kini mencantumkan **Manual** dan **Training**, ArduSub mencantumkan **Manual**, dan dekakopter mendapat daftar mode.
- **Jaringan**: saat **Antarmuka untuk streaming** kosong, halaman menjelaskan alasannya: NetworkManager tidak mengendalikan antarmuka mana pun di papan ini, sehingga video dan telemetri memakai rute bawaan sistem.
- **Log Aksi** di halaman Flight Controller tidak lagi terisi pesan file misi setiap kali peta penerbangan dibuka.
- Installer tidak lagi berhenti di langkah pertama pada sistem yang tidak punya perintah `ping`.

**Diperbaiki**

- ArduPilot menampilkan "No ap_message for mavlink id (252)" setiap kali terhubung, dan pesan itu diteruskan ke setiap stasiun darat. UAVcast-Pro tidak lagi meminta stream yang tidak dimiliki ArduPilot.
- **RTL** pada sub selalu ditolak; kini beralih ke mode Surface. **Loiter Tak Terbatas** pada rover selalu ditolak; kini beralih ke mode Loiter.
- HDOP dan VDOP ditampilkan 100 kali terlalu besar (misalnya 121.00 alih-alih 1.21), dan kartu peta memberi label HDOP dalam meter.
- Ketinggian dan laju naik di darat bisa menampilkan "-0.0".
- Pada pesawat, kotak kecepatan udara di HUD berada di luar garis tengah dan "GS" digambar di atas pita.
- Pemeriksaan koneksi flight controller menampilkan nama port dua kali, misalnya "Hardware UART (ttyS0) (ttyS0)".
- Tautan **perangkat yang didukung** di halaman Modem tidak melakukan apa pun, dan kolom PPP terlalu sempit.

## v6.6.3 (17 Des 2026)

**Peningkatan**

- **Dual stream tetap berjalan saat salah satu kamera lepas**: dengan dua kamera USB, mencabut salah satunya (atau konektor longgar yang bergetar saat terbang) menghentikan keduanya, dan kamera pertama baru kembali setelah kamera kedua dilepas dengan tangan. Kini hanya kamera yang hilang yang berhenti. Kamera lainnya tetap men-stream ke setiap stasiun darat dan ke pratinjaunya, dan audio tidak ikut terhenti. Kamera yang hilang kembali sendiri saat dicolokkan lagi, termasuk saat muncul sebagai perangkat `/dev/video` yang lain. Kamera yang hilang atau tidak bisa dibuka saat start tidak lagi menghentikan kamera lain agar ikut mulai.
- **Daftar kamera tetap mutakhir**: daftar kamera di halaman Kamera disegarkan saat Anda membuka menu kamera dan setiap 15 detik, sehingga kamera yang dicolokkan kemudian muncul di **Tambah Kamera**.
- **Flip untuk kamera USB**: **Balik Horizontal** dan **Balik Vertikal** kini ada di halaman Kamera (dan di pengaturan dual stream) untuk kamera USB juga, tidak hanya kamera Raspberry Pi. Jika gambar tercermin dan tulisan terbaca terbalik, aktifkan **Balik Horizontal**.
- **Rotasi yang lebih jelas**: tombol **Rotasi** kini menjelaskan cara kamera dipasang, dilihat dari belakang kamera: **Tegak**, **Diputar ke kanan**, **Terbalik** atau **Diputar ke kiri**, dengan gambar kecil. Video diputar kembali agar tegak.

**Diperbaiki**

- Dengan pemrosesan video perangkat keras (GPU), rotasi hilang saat flip juga aktif, sehingga 180° ditambah **Balik Horizontal** hanya memberikan flip. Kini rotasi dan flip keduanya diterapkan, sama seperti dengan pemrosesan perangkat lunak.

## v6.6.2 (14 Des 2026)

**Diperbaiki**

- **Pratinjau langsung di Raspberry Pi**: pratinjau di halaman Kamera pada Raspberry Pi dan papan arm64 lain menampilkan "could not load reader.js" dan tidak memutar apa pun. Kini berfungsi lagi, dan pratinjau mencoba ulang sendiri jika pemutar belum termuat di awal, termasuk di jendela yang masih menyimpan galat lama di cache.
- **Video lancar dari kamera USB dengan Frame rate di Auto**: Auto bisa memilih mode raw yang hanya dijalankan kamera pada 5 fps (umum pada 1080p lewat USB 2.0), sehingga video patah-patah dan membeku beberapa detik setelah paket hilang. Kini Auto memakai MJPEG pada ukuran yang sama, dengan laju terbaik hingga 30 fps, dan mengirim keyframe setiap detik agar gambar cepat pulih.
- **Diagnostik langsung** di halaman Kamera menampilkan bitrate sebenarnya dan status pengiriman untuk setiap stasiun darat. Sebelumnya, stasiun bisa menampilkan sekitar 1 kbit/s dan **Tidak mengirim** saat video sedang dikirim.

## v6.6.1 (13 Des 2026)

**Baru**

- **Pembaruan bertanda tangan**: setiap pembaruan UAVcast-Pro kini ditandatangani oleh UAVmatrix, dan drone memeriksa tanda tangan sebelum menghapus atau membuka paket apa pun. Pembaruan yang gagal pemeriksaan, atau dibuat untuk kanal, jenis papan, atau versi lain, ditolak, dan drone tetap menjalankan versi yang ada. Perintah instalasi juga memeriksa tanda tangan.

**Peningkatan**

- Saat pembaruan gagal, halaman Aplikasi kini menjelaskan alasannya: unduhan gagal, paket tidak lolos pemeriksaan tanda tangan, atau instalasi berhenti di tengah jalan.

## v6.6.0 (11 Des 2026)

**Baru**

- **Tautan langsung**: terbang dengan MavCraft lewat 4G/5G dari mana saja, tanpa VPN yang perlu diatur. Aktifkan di **Stasiun Darat → Tautan langsung**, tempel **Connect ID** drone ke MavCraft, lalu setujui stasiun darat dengan mengetik kode enam digit yang ditampilkannya. Tautannya terenkripsi ujung ke ujung (dengan pertukaran kunci pascakuantum) dan berjalan peer to peer; server UAVmatrix hanya memperkenalkan kedua ujung, dan meneruskan lalu lintas saat jalur langsung diblokir. Mengaktifkannya memerlukan akun admin, dan tautan tetap mati pada drone yang tidak punya akun admin.
- **Stasiun Darat** didesain ulang: tujuan IP dalam satu tabel dengan sakelar hidup/mati di setiap baris, dan panel samping untuk menambah atau mengubah satu tujuan dengan preset untuk Mission Planner, QGroundControl, dan MavCraft. **Yang mana yang saya perlukan?** membuka diagram animasi yang menjelaskan tujuan IP dan Tautan langsung.
- **Dasbor** didesain ulang sebagai jalur tautan langsung: flight controller dan kamera, perangkat ini, setiap jaringan (seluler, Ethernet, Wi-Fi, VPN), lalu stasiun darat dan RTK, dengan status masing-masing dan apa yang mengalir di antaranya. Lalu lintas jaringan per antarmuka, memori, dan penyimpanan ditampilkan di bawahnya.
- **Antarmuka untuk streaming** di halaman Jaringan: pilih urutan Ethernet, Wi-Fi, dan seluler, matikan antarmuka, dan gunakan **Failover otomatis** untuk melewati antarmuka yang tidak punya internet. Tanpa urutan tersimpan, Ethernet dan modem kini didahulukan sebelum Wi-Fi, sehingga stream tidak lagi tetap di Wi-Fi rumah saat modem dicolokkan.
- **VPN** punya halaman sendiri di bawah **Jaringan → VPN**, dengan pengaturan 1-2-3 untuk ZeroTier atau Tailscale serta alamat VPN drone dengan tombol salin.
- Halaman **Kamera** didesain ulang: semua pengaturan dalam satu daftar, dengan pratinjau langsung, status stream, dan tujuan video dipasang tetap di sisi kanan.
- **Encoding video perangkat keras**: kamera meng-encode H.264 pada GPU atau encoder video papan jika ada (VA-API Intel/AMD, NVIDIA, Jetson, Rockchip, kamera USB Raspberry Pi 4, dan encoder V4L2 lainnya), yang memakai CPU jauh lebih sedikit. UAVcast-Pro memeriksa apakah encoder mengikuti frame rate dan beralih ke perangkat lunak jika tidak. Pilih lewat pengaturan baru **Encoder**; halaman Kamera menunjukkan encoder mana yang dipakai dan alasannya.
- **Diagnostik langsung** di halaman Kamera: CPU kamera, frame rate dan bitrate dibandingkan dengan pengaturan, apa yang dikirim kamera, frame kamera yang terbuang, encoder yang dipakai, dan status pengiriman setiap stasiun darat.
- **Pemutar pratinjau langsung** dengan penundaan lebih rendah: menampilkan penundaan saat ini dan menyusul sendiri saat tertinggal.
- **Nama board**: beri nama setiap drone di **Aplikasi → Nama board**. Nama itu tampil di bilah atas dan tab browser, dan dikirim ke Fleet Manager dan MavCraft.
- Halaman **Aplikasi** didesain ulang, dengan pesan lisensi yang jelas: setiap masalah (kunci tidak dikenal, semua drone terpakai, kedaluwarsa, tanpa internet) menjelaskan apa yang terjadi dan memberikan tombol yang memperbaikinya. **Ubah kunci** dimulai dari kunci lengkap saat ini (hanya admin).
- **Halaman masuk** baru: Tab berpindah dari nama pengguna langsung ke kata sandi, **Alt+F8** menampilkan atau menyembunyikan kata sandi, dan instalasi baru meminta Anda membuat akun admin.
- **Peta penerbangan**: setiap kendaraan punya ikon untuk rangkanya (quad, hexa, octo, heli, pesawat, VTOL, rover, kapal, sub, dan lainnya), dan kendaraan yang kehilangan link diredupkan di posisi terakhirnya dan diberi tanda **Tanpa tautan**.

**Peningkatan**

- Kamera **mulai sendiri** setelah dimulai ulang atau pembaruan. **Berhenti** diingat sampai Anda menekan **Mulai**, dan perubahan pengaturan kamera diterapkan tanpa mulai ulang manual.
- Satu stasiun darat yang lambat tidak lagi bisa menahan video untuk stasiun lain atau untuk pratinjau langsung.
- **Kamera USB**: mode yang hanya ditawarkan kamera sebagai MJPEG kini berfungsi, dan 5, 10, serta 15 fps bisa dipilih.
- **Flight controller pada kabel USB-ke-serial** (FTDI, CP210x, CH340, PL2303) bekerja lebih andal: installer menghentikan modem manager dan driver braille agar tidak mengambilnya, dan mengatur latensi FTDI lebih rendah. Pada komputer x86, **Serial otomatis** mencoba kabel USB-serial lebih dulu, dan port serial kosong tidak lagi ditawarkan.
- UAVcast-Pro kini berjalan **sepenuhnya dalam Rust** di drone (tanpa Node.js, Redis, atau Python), dan unduhannya sekitar 25 MB lebih kecil.
- Tampilan installer baru di terminal: daftar langkah dengan progres, ringkasan dengan alamat web di akhir, dan kartu galat yang jelas jika ada yang gagal.
- Kembali ke versi lama, dari halaman Aplikasi atau dengan installer, kini berfungsi lagi.
- Tombol **Salin** berfungsi saat UAVcast-Pro dibuka lewat `http://` biasa. Jika browser tetap memblokir penyalinan, teks dipilih untuk Anda.
- Pengaturan **Bahasa** tidak lagi kosong pada instalasi baru saat bahasa browser bukan salah satu dari sepuluh bahasa yang didukung.
- Berkas diagnostik dalam unduhan log kini menyertakan lebih banyak detail sistem, USB, perangkat video, dan SSH untuk dukungan.
- Halaman yang didesain ulang diberi tag **Baru** di bilah samping sampai Anda membukanya.
- Tur terpandu dihapus.

## v6.5.3 (4 Des 2026)

**Baru**

- **Sakelar Stream RTSP** di halaman Kamera, dengan nama pengguna dan kata sandi opsional. Perangkat lain hanya bisa mengambil video lewat RTSP (port 8554) selama sakelar aktif, dan jika nama pengguna diatur, mereka harus masuk. Pratinjau langsung di browser tidak terpengaruh. **RTSP mati setelah pembaruan**: jika PC perekam, pemutar video, atau stasiun darat mengambil video lewat RTSP, aktifkan **Stream RTSP**.
- **Alarm failsafe di Fleet Manager**: saat flight controller memicu failsafe, drone melaporkannya dan Fleet Manager menampilkan **Failsafe aktif** beserta alasannya, misalnya *Failsafe radio*. Alarm hilang saat flight controller menghapus failsafe.
- **Kecepatan udara untuk pesawat dan VTOL**: tampilan kokpit dan pemutar tinjauan penerbangan menampilkan kecepatan udara lebih dulu, dengan kecepatan darat di bawahnya. Kecepatan darat ditandai tidak andal tanpa fix GPS 3D.

**Peningkatan**

- Stasiun darat dengan **Hanya baca** tidak bisa lagi mengubah apa pun pada kendaraan: penulisan parameter, unggahan misi, perintah, dan RC override darinya diblokir. Sebelumnya, Hanya baca tidak memblokir penulisan parameter.
- Installer kini berfungsi pada **papan arm64 mana pun** (Jetson, Orange Pi, Banana Pi, dan lainnya), tidak hanya pada Raspberry Pi. Paket kamera Raspberry Pi dan pengaturan port serial hanya diterapkan pada Pi.
- **Port server** kustom di halaman Aplikasi dipertahankan saat Anda memperbarui (versi sebelumnya mengatur ulang ke 80). Hanya nomor port bulat dari 80 sampai 65535 yang diterima.
- **Copot instalasi** berfungsi lagi. Ia meminta konfirmasi, dan menyimpan rekaman penerbangan Anda kecuali Anda menambahkan `--delete-recordings`.
- **RTK**: pesan koreksi besar (seperti MSM7 dengan banyak satelit) kini diteruskan ke GPS alih-alih dibuang.
- Saat login Anda kedaluwarsa, UAVcast-Pro kini menampilkan **Anda telah keluar** dan membuka halaman masuk, lalu mengembalikan Anda ke halaman tempat Anda berada. Sebelumnya, ini menampilkan galat yang tidak berkaitan seperti *Izin tidak cukup*.
- Port video kamera 2 yang diatur sendiri dipertahankan saat Fleet Manager memperbarui tujuan stasiun darat.
- Tautan ke dokumentasi diperbaiki.

## v6.5.2 (21 Nov 2026)

- Diperbaiki: mengaktifkan kamera bisa menampilkan **"Izin tidak cukup"**.
- Diperbaiki: kamera berhenti saat **pratinjau langsung** dimatikan sementara perekaman aktif. Video ke stasiun darat kini tetap berjalan, dan pratinjau serta perekaman kembali sendiri saat server video tersedia lagi.
- Diperbaiki: layanan kamera bisa macet setelah restart video otomatis sampai layanan dimulai ulang.

## v6.5.1 (16 Nov 2026)

**Baru**

- **Perekaman kamera**: rekam kamera 1 dan kamera 2 dengan satu klik dari peta penerbangan, atau otomatis saat drone armed. Perekaman memakai stream yang sudah di-encode, jadi tidak menambah CPU dan tidak pernah mengganggu video langsung ke stasiun darat.
- **Pengelolaan penyimpanan**: rekam ke disk internal atau drive USB atau SSD, sisakan cadangan ruang kosong, dan hapus rekaman tertua secara otomatis sebelum disk penuh (atau berhenti merekam).
- Halaman **Kamera → Rekaman**: setiap penerbangan dengan video dan telemetrinya, thumbnail, lencana langsung saat merekam, unduhan MP4, serta hapus (hanya video, atau video dan telemetri).
- **Pemutar tinjauan penerbangan**: video penerbangan bersama jejak peta, tampilan kokpit, dan data penerbangan dalam satu lini waktu, dengan penanda arm/disarm dan mode terbang, kecepatan 0,5×–4×, serta tata letak dua kamera.
- Pengaturan **Rekam telemetri**: saat armed (bawaan), selalu saat terhubung, atau mati.
- Tombol **ARM / DISARM** di peta penerbangan, selalu melalui konfirmasi. Pemeriksaan keselamatan flight controller tetap menjadi penentu.
- Daftar **Pesan** di peta penerbangan: setiap pesan flight controller, dengan masalah pra-arm yang sedang berlangsung ditampilkan terpisah. Pesan yang datang beruntun tidak lagi hilang.
- **APN otomatis**: biarkan APN kosong dan UAVcast-Pro mencari yang tepat untuk kartu SIM Anda, lalu mengingatnya.

**Peningkatan**

- **Hapus Misi** kini menghapus misi dari flight controller dan menunggu konfirmasinya; sebelumnya, hanya menyembunyikannya di peta.
- Ketinggian **AGL** kini menampilkan tinggi di atas titik lepas landas (sebelumnya menampilkan tinggi di atas permukaan laut).
- **Tampilan kokpit** didesain ulang agar tidak ada teks yang tumpang tindih pada ukuran panel apa pun; panel samping memiliki pegangan yang terlihat untuk mengubah ukurannya.
- **Jendela kamera** didesain ulang: mempertahankan bentuk asli kamera (tanpa bilah hitam), dengan kontrol yang muncul saat kursor di atasnya.
- **Latensi video lebih rendah di Raspberry Pi 5**: sekitar separuh CPU, tanpa buffer frame, dan frame rate penuh pada kamera CSI.
- Pratinjau langsung pulih sendiri jika server video dimulai ulang.
- **Pengguna hanya-baca** bisa menonton semuanya, tetapi tidak lagi bisa mengendalikan drone atau rekaman.
- Koneksi otomatis modem diperbaiki di Ubuntu dan sistem netplan lainnya; modem yang dicolokkan kini tersambung otomatis secara bawaan.
- Koneksi modem lebih tangguh, termasuk modem yang tersambung tanpa mendapat alamat internet.
- Halaman modem menampilkan informasinya segera setelah dibuka.
- Versi yang terpasang ditampilkan di bilah samping.

## v6.5.0 (9 Nov 2026)

- **Audio kamera** baru: suara dari mikrofon USB atau mikrofon bawaan kamera USB, di-encode sebagai Opus. Mikrofon bawaan kamera dipilih otomatis jika ada.
- Audio dibawa di **pratinjau langsung** (bunyikan pemutar untuk mendengarnya) dan bisa dikirim ke setiap stasiun darat sebagai stream RTP/Opus terpisah di **Port video + 2** untuk penerima GStreamer atau VLC.
- **Indikator audio** baru di halaman Kamera: meteran level langsung, perangkat yang aktif, dan alasan dalam bahasa sederhana jika audio tidak bisa dimulai. Mikrofon yang gagal tidak pernah mengganggu video.
- Memilih kamera yang tidak bisa menghasilkan resolusi yang diatur tidak lagi menghentikan video: stream beralih ke ukuran terbesar yang didukung, dan log menyebutkan resolusi mana yang harus dipilih.
- Galat video fatal kini memulai ulang pipeline secara otomatis.
- **Pemulihan NTRIP/RTK lebih cepat**: setelah internet terputus sebentar, koreksi kembali berjalan dalam hitungan detik, bukan hingga sekitar 18 menit. Koneksi caster yang diam terdeteksi dalam 15 s dan disambung ulang.
- **Sakelar telemetri kini mengatur akses sepenuhnya**: router telemetri tidak lagi menerima koneksi TCP di port 5760, sehingga stasiun darat dengan telemetri nonaktif tidak mendapat data. Jika Anda tersambung lewat TCP 5760, tambahkan PC Anda sebagai stasiun darat dan sambungkan lewat UDP.
- Mematikan **Aktifkan Endpoint** pada stasiun darat kini juga menghentikan video dan audionya, tidak hanya telemetri.
- Layer Light dan Dark pada peta penerbangan tidak lagi menampilkan "API key required".
- Label ketinggian diganti dengan istilah penerbangan: **Rel → AGL** dan **MSL → AMSL**.
- Aksi layanan (tombol pratinjau langsung, start/stop kamera) yang gagal pada instalasi pengembangan telah diperbaiki.

## v6.4.3 (2 Okt 2026)

- **Koneksi flight controller dibangun ulang agar lebih andal**: link tersambung ulang sendiri setelah flight controller dimulai ulang, glitch USB, atau saat daya dinyalakan terlambat.
- **Port dan baud rate otomatis** baru (bawaan, juga setelah peningkatan versi): UAVcast-Pro menemukan flight controller, mengingat apa yang berhasil, dan mengikutinya jika nama perangkat berubah.
- Tombol **Deteksi otomatis** baru dan **Pemeriksaan koneksi** langsung di halaman Flight Controller, menampilkan langkah demi langkah apakah perangkat ditemukan, data masuk, dan telemetri mencapai setiap stasiun darat, dengan perbaikan dalam bahasa sederhana untuk masalah pertama yang ditemukan.
- Telemetri dan video **mulai saat daya dinyalakan tanpa menunggu internet** dan mulai di-stream begitu koneksi aktif, berapa pun lama modem membutuhkan waktu.
- Kartu **status dasbor** yang didesain ulang dengan ringkasan kesehatan keseluruhan, jenis fix GPS, baterai, sinyal seluler, lalu lintas stasiun darat, dan peringatan catu daya (undervoltage).
- **Unduhan log** kini menyertakan cuplikan `diagnostics.txt` (pengaturan, port serial, peristiwa daya dan USB).
- Pemilihan jenis kontroler dihapus (hanya ArduPilot); pengaturan koneksi langsung berlaku tanpa mulai ulang.

## v6.4.2 (26 Jul 2026)

- Instalasi lebih andal pada papan berdaya rendah (Pi Zero 2 W), dengan perkiraan waktu yang realistis.
- Pencatatan log yang lengkap dan tetap tersimpan di semua layanan, dikemas ke dalam arsip log yang bisa diunduh, serta pencatatan koneksi flight controller yang lebih jelas.
- Diperbaiki: alamat IP tujuan yang hilang atau tidak valid bisa merusak koneksi flight controller. Alamat seperti itu kini ditolak di antarmuka dan dilewati oleh router telemetri.

## v6.4.1 (9 Jul 2026)

- **Streaming dua kamera** baru: stream dua kamera sekaligus, masing-masing dengan resolusi, FPS, dan bitrate sendiri.
- **Indikator beban CPU** baru di halaman Kamera, yang memberi peringatan saat encoding H.264 perangkat lunak mendekati batas.
- **Peta penerbangan** menampilkan jendela video untuk setiap stream aktif, yang bisa Anda sembunyikan sebagai tab di bagian bawah peta.
- Installer menangani nama paket kamera yang diganti (`rpicam-apps` → `rpicam-apps-core`) dan plugin GStreamer, sehingga instalasi di Raspberry Pi OS dan Debian yang lebih baru kembali berfungsi.
- Streaming CSI beralih ke pipeline GStreamer x264 saat rpicam-apps tidak mendukung H.264 (Raspberry Pi OS Lite / Debian trixie di Pi 5).
- Multi-kamera dan dual stream dimulai dengan andal di setiap OS yang didukung, dengan pemulihan otomatis jika stream macet.
- Resolusi yang tidak didukung tidak lagi menghentikan kamera dimulai (termasuk **Samakan dengan resolusi Kamera 1**): penangkapan beralih ke alternatif dan keluarannya diskalakan.

## v6.4.0 (20 Mei 2026)

- Halaman **Aliran Data** baru: dasbor telemetri kustom dengan grafik, pengukur, sparkline, dan kotak angka yang terikat ke nilai MAVLink atau sinyal `NAMED_VALUE_FLOAT` apa pun. Beberapa papan, tata letak seret-dan-ubah-ukuran, dan riwayat yang tersimpan setelah halaman dimuat ulang.
- **Injektor Telemetri** baru (Flight controller → Injektor): masukkan data sensor eksternal ke stream MAVLink lewat HTTP, UDP, atau serial sebagai `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Pendengar mulai saat boot tanpa antarmuka web terbuka.
- Tab **NTRIP / RTK** baru: sambungkan ke caster NTRIP, telusuri mountpoint-nya, dan alirkan koreksi RTCM ke flight controller, termasuk caster TLS.
- Terima kasih kepada Bobby Russell atas permintaan fitur dan masukannya dari penerbangan balon ketinggian tinggi, yang menginspirasi Aliran Data dan injektor.

## v6.3.2 (13 Apr 2026)

- Pembaruan dependensi untuk keamanan dan performa (Vite, Axios, pustaka backend dan frontend, crate Rust).

## v6.3.1 (20 Mar 2026)

- Memperbaiki installer di Raspberry Pi Compute Module.
- Lebih banyak opsi baud rate untuk telemetri serial.
- Penanganan galat dan umpan balik yang lebih baik.
- Pembaruan dependensi.

## v6.3.0 (19 Feb 2026)

- **Fleet Management** baru: hubungkan perangkat UAVcast-Pro ke Fleet Manager untuk memantau dan mengelola seluruh armada dari satu tempat.
- Tampilan yang konsisten di UAVcast-Pro, Fleet Manager, dan toko.
- Pratinjau langsung untuk pipeline kustom dengan stream RTSP di halaman Kamera.

## v6.2.3 (12 Jan 2026)

- Beberapa kamera CSI masing-masing muncul sebagai perangkat terpisah (misalnya "Raspberry Pi Camera 0 - imx219" dan "Raspberry Pi Camera 1 - imx708").
- Resolusi dan FPS maksimum kamera CSI dideteksi dari sensor yang tersambung.

## v6.2.2 (5 Jan 2026)

- Kategori bilah samping.
- Memperbaiki pemulihan aplikasi dari cadangan basis data.
- Ikon peta penerbangan diperbaiki.
- Tautan ke log perubahan di kartu pembaruan.
- Memperbaiki rekaman yang tersimpan di folder yang salah.
- Installer menambahkan `rpicam-apps` di Ubuntu dan Debian pada Raspberry Pi untuk kamera CSI, dan menaikkan memori CMA (128 MB → 512 MB) di `config.txt` untuk pengaturan multi-kamera.
- Memperbaiki pergantian kamera manual setelah menonaktifkan pergantian channel RC.
- Memperbaiki data MAVLink yang tidak dimuat di tab Radio dan Inspector tanpa memuat ulang halaman.

## v6.2.1 (29 Des 2025)

- Bahasa Tionghoa (Tradisional).
- Validasi lisensi yang lebih baik; beberapa pengguna tidak bisa membatalkan pendaftaran perangkat lama.

## v6.2.0 (20 Des 2025)

- **Dukungan arm64 dan amd64**: UAVcast-Pro tidak lagi terbatas pada Raspberry Pi dan berjalan di NVIDIA Jetson, komputer x86/x64, serta perangkat arm64/amd64 lainnya.

## v6.1.0 (7 Des 2025)

- **Dukungan dua kamera** dengan pergantian instan dari antarmuka atau channel RC (channel 1–18).

## v6.0.5

- Memperbaiki port telemetri yang tidak tersimpan saat berbeda dari 14550.
- Memperbaiki konflik nama endpoint dengan beberapa tujuan di IP yang sama dan port yang berbeda.

## v6.0.4

- Dukungan untuk semua jenis kendaraan ArduPilot, termasuk VTOL.
- Penanganan koneksi MAVLink yang lebih stabil.

## v6.0.3

- Halaman **Analitik Penerbangan** baru dengan data MAVLink dalam grafik.
- Perekaman MAVLink ke berkas untuk analisis.
- Izin yang lebih ketat untuk pengguna hanya-baca.

## v6.0.2

- ID sistem MAVLink dan versi MAVLink dideteksi dari flight controller.

## v6.0.1

- Installer yang lebih andal pada perangkat dengan sumber daya terbatas seperti Raspberry Pi Zero 2 W.
- Pengaturan UART yang lebih baik pada Pi Zero 2 W.

## v6.0.0

- Rilis besar: backend ditulis ulang dalam Rust untuk performa dan penggunaan sumber daya yang lebih rendah, dan paketnya sekitar 70% lebih kecil.
- Halaman **Peta Penerbangan**, **Mission Planner**, **Inspektur MAVLink**, dan **Radio** baru.
- Pengaturan **prioritas jaringan** baru untuk memilih antara Wi-Fi dan modem.
- **Manajemen Pengguna** baru dengan peran.
- Penanganan kamera dan pratinjau langsung yang baru, berbasis MediaMTX.
- v6 memakai basis data baru: pengaturan dari v4 dan v5 tidak bisa diimpor.

Source: https://docs.uavmatrix.com/id/reference/changelog/
