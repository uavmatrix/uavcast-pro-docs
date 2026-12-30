# Plugin

> Apa itu plugin MavCraft GCS dan cara memakainya: memasang dari registry, label resmi, Komunitas, ditinjau, dan Belum diverifikasi, apa yang ditambahkan plugin (tema, tata letak HUD, lapisan peta, daftar periksa, perintah, tampilan pengganti, driver perangkat), usulan parameter dan misi, lencana Menerbangkan drone dan Akses terbang, plugin akses penuh, strip keselamatan, tanda tangan, dan mode aman.

Plugin menambahkan gadget, tema, data peta, perintah, driver perangkat, dan fitur lain ke MavCraft GCS tanpa mengubah aplikasinya. Anda memasangnya dari halaman **Plugin**. Plugin buatan UAVmatrix sendiri, seperti **Agent MCP** (lihat [Kontrol agen (MCP)](https://docs.uavmatrix.com/id/mavcraft/plugins/agent-control/)), tercantum di bawah **Oleh UAVmatrix**.

## Jenis plugin

Halaman plugin menyebutkan jenisnya.

| Jenis | Isinya | Yang berjalan |
| --- | --- | --- |
| **Hanya data** (paket) | Tema warna, tata letak HUD, lapisan peta, daftar periksa pra-terbang, dan skrip Lua untuk drone. | Tidak ada. MavCraft memakai datanya langsung. |
| **Gadget dan halaman** (plugin UI) | Halaman web kecil: gadget, perintah, halaman yang berjalan di latar belakang, atau halaman yang menggantikan tampilan bawaan. | Kodenya berjalan di sandbox. Ia hanya menjangkau MavCraft lewat SDK. Lihat [Sandbox](https://docs.uavmatrix.com/id/mavcraft/plugins/#the-sandbox). |
| **Driver perangkat** | Membaca perangkat, seperti sonar atau sensor gas, pada satu port yang Anda pilih, lalu menampilkan nilainya. | Di sandbox dalam MavCraft, dengan batas CPU dan memori. Ia hanya mendapat port itu. Hanya desktop. |
| **Program akses penuh** | Program sendiri di komputer Anda, untuk hal yang tidak bisa dilakukan sandbox, seperti perangkat lunak kamera atau radio dari vendor. | Program terpisah dengan hak penuh akun pengguna Anda. Lihat [Akses penuh](https://docs.uavmatrix.com/id/mavcraft/plugins/#full-access-to-this-computer). Hanya desktop. |

## Pasang plugin

1. Buka **Plugin** dari panel kiri. Gunakan chip untuk menampilkan hanya **Paket**, plugin **ditinjau**, **Pembaruan**, atau plugin yang **Bekerja dengan drone ini**.

2. Pilih sebuah plugin. Panel menampilkan apa yang boleh dilakukan plugin, yang paling berisiko di atas.

3. Klik **Pasang**. Dialog meminta Anda menyetujui setiap izin yang tercantum.

   - Plugin komunitas meminta Anda mencentang kotak risiko.
   - Plugin yang bisa menerbangkan drone meminta centang tersendiri. Lihat [Menerbangkan drone](https://docs.uavmatrix.com/id/mavcraft/plugins/#flies-the-drone).
   - Plugin akses penuh meminta Anda mencentang **Saya mengerti bahwa program ini dapat melakukan apa pun yang bisa dilakukan akun pengguna saya**, setiap kali memasang dan memperbarui.

4. Pakai apa yang ditambahkannya dari halamannya. Lihat [Yang ditambahkan](https://docs.uavmatrix.com/id/mavcraft/plugins/#what-it-adds).

Untuk mengelola plugin yang sudah terpasang, buka **Aplikasi › Plugin**. Di sana Anda bisa menyalakan atau mematikan plugin, mengembalikan pembaruan ke versi sebelumnya, menghapusnya, atau menonaktifkan semua plugin sekaligus dengan **Semua plugin nonaktif**.

Tidak ada yang terpasang atau diperbarui sendiri. Pembaruan yang menambah izin akan meminta Anda lagi. Pembaruan menunggu sampai setiap drone disarmed.

## Yang ditambahkan

Halaman plugin memiliki daftar **Yang ditambahkan**. Setiap item punya tombol yang memakainya, jadi Anda tidak perlu mencari di aplikasi. Tombol-tombol itu bekerja selama plugin nyala.

| Item | Tombol | Yang terjadi |
| --- | --- | --- |
| Gadget | **Tambah ke Terbang** atau **Tampilkan** | Menambahkan gadget ke tampilan Terbang, atau menampilkan yang sudah ada. |
| Tema warna | **Gunakan** | Mengganti aplikasi ke tema itu. Anda juga bisa memilihnya di **Aplikasi › Tampilan › Tema plugin**. |
| Tata letak HUD | **Gunakan di HUD** | Mengganti tata letak HUD Anda untuk jenis kendaraan itu. **Atur ulang** di editor tata letak HUD mengembalikan bawaan. |
| Lapisan peta | **Tampilkan** atau **Sembunyikan** | Menampilkan lapisan di setiap peta. Lapisan plugin juga ada di **Peta › Lapisan plugin**. |
| Daftar periksa pra-terbang | **Tambahkan ke pra-terbang** | Menambahkan item ke daftar periksa pra-terbang Anda. Item itu menjadi milik Anda, jadi tetap ada meskipun plugin dihapus. |
| Skrip Lua | **Pasang di drone** | Menyalin skrip ke flight controller (hanya ArduPilot). Hanya saat setiap drone disarmed, setelah konfirmasi. |
| Perintah | **Jalankan** | Menjalankan perintah Ctrl+K. Lihat [Perintah](https://docs.uavmatrix.com/id/mavcraft/plugins/#commands). |
| Menggantikan tampilan | **Gunakan sebagai pengganti Terbang** (atau tampilan lain) | Lihat [Tampilan yang ditampilkan plugin](https://docs.uavmatrix.com/id/mavcraft/plugins/#views-shown-by-a-plugin). |
| Nilai | (tidak ada) | Nilai dari driver perangkat. Lihat [Driver perangkat](https://docs.uavmatrix.com/id/mavcraft/plugins/#device-drivers). |

### Tema

Tema plugin mengubah warna, dan juga bisa mengubah font, ukuran, serta bentuk di seluruh aplikasi. Tema hanya berlaku selama plugin-nya nyala. Dalam mode aman, saat plugin mati, dan setelah **Semua plugin nonaktif**, aplikasi kembali ke tampilan polosnya.

Saat tema plugin nyala, [strip keselamatan](https://docs.uavmatrix.com/id/mavcraft/plugins/#the-safety-strip) tampil di bagian bawah jendela.

### Perintah

Plugin bisa menambahkan perintah ke tiga tempat:

- **Ctrl+K**, palet perintah;
- **menu klik kanan di setiap peta**, dengan tempat yang Anda klik;
- **menu kendaraan**, dengan kendaraan itu.

Setiap perintah menampilkan nama plugin. Perintah tidak bisa melakukan apa pun di luar yang sudah bisa dilakukan plugin: setiap panggilan yang dibuatnya diperiksa terhadap izinnya. Jika sebuah perintah membutuhkan gadget plugin dan tidak ada yang tampil, MavCraft meminta Anda menampilkan gadget itu dulu.

Beberapa plugin menjalankan halaman tanpa jendela saat nyala, jadi perintahnya bisa berjalan tanpa gadget. Itulah izin **Jalan di latar belakang**.

### Usulan

Plugin bisa menyarankan perubahan parameter atau misi. Plugin tidak pernah menulisnya sendiri. Anda mendapat kartu yang menjelaskan apa yang disarankan plugin:

1. Tekan **Tinjau**. Perubahan masuk ke **Parameter**, atau misi masuk ke **Rencana**, sebagai suntingan belum tersimpan yang diberi nama plugin.
2. Periksa. Ubah atau buang sesuai keinginan Anda.
3. Hanya **Tulis** Anda yang mengirim apa pun ke drone.

Tekan **Abaikan** untuk membuang usulan itu.

### Tampilan yang ditampilkan plugin

Plugin dengan izin **Ganti tampilan bawaan** bisa menampilkan halamannya sendiri sebagai pengganti Terbang, Rencana, Setup, Parameter, atau Alat. Tidak ada yang berubah sampai Anda menekan **Gunakan sebagai pengganti Terbang** (atau tampilan yang disebutkannya) di halaman plugin.

Tampilan itu lalu menampilkan bilah di atas: **Ditampilkan oleh** plugin, dan **Gunakan tampilan bawaan**. Satu klik membawa Anda kembali, dan MavCraft mengingat pilihan Anda untuk tampilan itu. [Strip keselamatan](https://docs.uavmatrix.com/id/mavcraft/plugins/#the-safety-strip) tetap di bagian bawah. Tidak ada yang diganti dalam mode aman atau saat plugin mati.

### Driver perangkat

Driver membaca perangkat pada port serial komputer ini, soket UDP, atau koneksi TCP. Di halaman plugin, di bawah **Port perangkat**:

1. Pilih port (dan kecepatannya untuk port serial), atau ketik alamat perangkat.
2. Tekan **Mulai**.

Halaman menampilkan apakah driver berjalan, berapa nilai per detik yang dibacanya, nilainya, dan galat terakhir. Nilai angka juga tampil di **Status** di bawah **Nilai plugin**, di pemilih nilai gadget (Nilai cepat, dial, dan bar), serta dalam aturan peringatan, dengan nama seperti “Jarak (Line sensor)”.

Driver tidak bisa mengambil port serial yang dipakai link drone. Jika gagal, driver mencoba lagi tiga kali, lalu tetap berhenti sampai Anda menekan **Mulai**. Driver hanya berjalan di komputer desktop.

## Label

Setiap plugin membawa salah satu label ini.

| Label | Arti |
| --- | --- |
| **resmi** | Dibuat oleh UAVmatrix. |
| **Komunitas** | Dibuat oleh pihak lain dan dicantumkan di registry lewat pull request. UAVmatrix belum menguji sepenuhnya. Pemasangnya meminta Anda mencentang kotak risiko. Coba dulu di simulator. |
| **ditinjau** | Plugin komunitas yang versi sekarangnya sudah dibaca oleh seorang maintainer. Ini bukan jaminan bahwa aman dipakai untuk terbang. |
| **Belum diverifikasi** | Dimuat dari folder di komputer Anda, bukan dari registry. Lihat [Plugin yang belum diverifikasi](https://docs.uavmatrix.com/id/mavcraft/plugins/#unverified-plugins). |

Dua label merah memperingatkan Anda tentang apa yang bisa dilakukan plugin:

- **Menerbangkan drone**: plugin bisa mengirim perintah terbang. Lihat [Menerbangkan drone](https://docs.uavmatrix.com/id/mavcraft/plugins/#flies-the-drone).
- **Akses penuh ke komputer ini**: plugin menjalankan programnya sendiri. Lihat [Akses penuh](https://docs.uavmatrix.com/id/mavcraft/plugins/#full-access-to-this-computer).

## Izin

Dialog pemasangan mencantumkan setiap izin sebelum Anda menyetujui. Pembaruan yang menambah izin akan bertanya lagi.

| Izin | Di dialog | Yang diizinkan plugin untuk dilakukan | Risiko |
| --- | --- | --- | --- |
| `telemetry.read` | Baca telemetri | Membaca posisi, ketinggian, kecepatan, baterai, dan mode drone Anda, serta nilai driver perangkat yang berjalan. | Rendah |
| `gadget` | Tambah gadget | Menambahkan gadget ke tampilan Terbang dan menyimpan pengaturannya bersama tata letak Anda. | Rendah |
| `notify` | Tampilkan pesan | Menampilkan pop-up singkat dengan namanya, hingga 6 per menit. | Rendah |
| `storage` | Simpan pengaturannya sendiri | Menyimpan penyimpanan kecil di komputer ini, hingga 256 KB. | Rendah |
| `net` | Akses internet | Mengambil alamat https, hanya di host yang tercantum. Paket memakainya untuk ubin peta. | Sedang |
| `service` | Jalan di latar belakang | Menjalankan halaman tanpa jendela saat plugin nyala. | Sedang |
| `params.propose` | Usulkan perubahan parameter | Membaca parameter drone dan menyarankan nilai baru. Tidak ada yang ditulis sampai Anda menekan Tulis. | Sedang |
| `mission.propose` | Usulkan misi | Membaca rencana dan menyarankan misi. Tidak ada yang dikirim sampai Anda menekan Tulis. | Sedang |
| `ui.replace` | Ganti tampilan bawaan | Menampilkan halamannya sendiri sebagai pengganti tampilan bawaan, hanya setelah Anda menyalakannya. | Sedang |
| `local.server` | Dengarkan di komputer ini | Mendengarkan di 127.0.0.1, hanya untuk program di komputer ini. Agent MCP memakainya. | Sedang |
| `device.port` | Pakai port perangkat | Membaca dan menulis satu port yang Anda pilih di halamannya. Tidak ada drone, file, atau internet. Hanya driver. | Tinggi |
| `vehicle.scripts` | Taruh skrip Lua di drone | Menawarkan skrip Lua yang bisa Anda pasang di flight controller, hanya saat Anda menekan Pasang dengan setiap drone disarmed. | Tinggi |
| `flight.command` | Terbangkan drone | Mengirim perintah terbang lewat gerbang perintah, hanya ke drone yang Anda izinkan. Ditandai lencana merah **Menerbangkan drone**. | Tinggi |
| `system.full` | Akses penuh ke komputer ini | Menjalankan programnya sendiri dengan hak akun pengguna Anda. MavCraft tidak bisa membatasi apa yang dilakukannya. | Penuh (di atas tinggi) |

Tidak ada izin untuk pesan MAVLink mentah, arming di luar gerbang perintah, menulis parameter tanpa Anda, link data, atau file. Port driver adalah port yang Anda pilih, bukan link drone.

## Menerbangkan drone

Plugin dengan izin `flight.command` membawa lencana merah **Menerbangkan drone** di daftarnya, di dialog pemasangannya, dan di daftar plugin. Dialog pemasangannya meminta centang tambahan.

- **Hanya lewat gerbang perintah.** Plugin mengirim permintaan bertipe, seperti lepas landas, terbang ke titik, orbit, kembali, atau mendarat. MavCraft memeriksa setiap permintaan terhadap jenis drone, keadaannya, dan batas Anda, serta supervisornya mengawasi tugasnya. Plugin tidak pernah mengirim perintah langsung ke drone.
- **Tidak ada yang terbang sampai Anda mengizinkan.** Memasang tidak memberi izin apa pun. Di halaman plugin, di bawah **Akses terbang**, pilih untuk setiap drone: **Tidak (hanya melihat)**, **Tanya setiap tugas** (setiap tugas menunggu persetujuan Anda di bilah atas), atau **Tanpa bertanya**. Pilih **Sesi ini** atau **Selalu**.
- **Hentikan kapan saja.** **Cabut** (per drone, atau **Cabut semua**) langsung menghentikan tugas plugin; drone menahan posisi. **Hentikan** di bilah atas atau di strip keselamatan melakukan hal yang sama. Mematikan plugin, menghapusnya, memperbaruinya, dan **Semua plugin nonaktif** juga menghentikan tugasnya.
- **Anda selalu mengambil alih.** Jika Anda mengubah mode, menggerakkan stik, atau menekan Return, tugas langsung melepas drone itu.
- **Hanya simulator.** Pada versi ini setiap drone sungguhan ditolak, apa pun yang Anda izinkan. Plugin yang belum diverifikasi hanya boleh menerbangkan simulator.

Batas yang harus dipatuhi plugin, seperti ketinggian tertinggi dan jarak terjauh, adalah yang ada di **Aplikasi › Plugin › Batas untuk plugin yang menerbangkan**. Batas ini berlaku untuk setiap plugin yang menerbangkan, termasuk Agent MCP. Setiap permintaan, penolakan, dan perintah dicatat di `plugin-flight-audit.jsonl` di folder log.

Untuk Agent MCP, lihat [Kontrol agen (MCP)](https://docs.uavmatrix.com/id/mavcraft/plugins/agent-control/).

## Akses penuh ke komputer ini

Plugin akses penuh menjalankan programnya sendiri di komputer Anda, dengan hak akun pengguna Anda. Ia bisa membaca, mengubah, dan mengirim file Anda, memakai jaringan dan perangkat, serta melakukan apa pun yang bisa Anda lakukan. MavCraft tidak bisa membatasinya dalam sandbox. Itulah sebabnya:

- ia membawa label merah terbesar, **Akses penuh ke komputer ini**, di kartunya, di halamannya, dan di **Aplikasi › Plugin**;
- dialog pemasangan meminta Anda mencentang **Saya mengerti bahwa program ini dapat melakukan apa pun yang bisa dilakukan akun pengguna saya**, setiap kali memasang dan memperbarui;
- di registry ia harus **open source**, programnya **dibangun dari sumber oleh registry**, dan **setiap versi ditinjau** oleh seorang maintainer. MavCraft menolak memasang yang belum ditinjau;
- MavCraft memeriksa bahwa programnya adalah yang ditandatangani registry sebelum setiap kali mulai. Jika sudah diubah, programnya tidak akan mulai.

Perintah terbangnya tetap hanya lewat gerbang perintah, ke drone yang Anda izinkan.

Di halaman plugin, di bawah **Program**, Anda melihat apakah ia berjalan, berapa kali ia dimulai ulang setelah crash, dan lognya. **Hentikan** menahannya sampai Anda menekan **Mulai**. Jika crash tiga kali berturut-turut, ia tetap berhenti sampai Anda menekan **Mulai**.

Ia tidak pernah berjalan dalam mode aman. **Semua plugin nonaktif**, mematikannya, menghapus, memperbarui atau mengembalikannya ke versi sebelumnya, pemblokiran dari registry, dan menutup MavCraft akan menghentikannya beserta semua yang dimulainya. Plugin akses penuh hanya berjalan di komputer desktop.

Pasang hanya jika Anda mempercayai penulisnya dan membutuhkan apa yang dilakukannya.

## Strip keselamatan

Saat tema plugin nyala, sebuah tampilan ditampilkan oleh plugin, atau plugin sedang menerbangkan, MavCraft menyediakan strip tipis di bagian bawah jendela. Tidak ada plugin yang bisa menutupi atau mengubah gayanya. Strip menampilkan:

- berapa drone yang sedang armed;
- alarm kritis atau failsafe terbaru;
- plugin mana yang sedang menerbangkan, dengan **Hentikan**;
- **Gunakan tampilan bawaan** saat plugin menampilkan tampilan;
- **Semua plugin nonaktif**, yang meminta konfirmasi di dalam strip itu sendiri.

## Tanda tangan dan pemeriksaan

Plugin dari registry diperiksa sebelum dipasang.

- **Daftar bertanda tangan.** Registry menerbitkan daftar plugin (`index.json`) dengan tanda tangan Ed25519. MavCraft menyimpan kunci publik registry. Daftar yang tidak bisa diverifikasi oleh salah satu kunci itu ditolak, termasuk salinan yang tersimpan di cache.
- **Pemeriksaan paket.** Paket yang diunduh harus cocok dengan ukuran dan hash SHA-256 yang disebut dalam daftar bertanda tangan. Jika tidak, MavCraft tidak membukanya.
- **Pemeriksaan file.** Daftar bertanda tangan juga memuat SHA-256 setiap file dalam paket. Setelah dibuka, tidak boleh ada yang hilang, berubah, atau berlebih. Plugin akses penuh tidak bisa dipasang tanpa daftar ini.
- **Pemeriksaan manifes.** `plugin.toml` dalam paket harus cocok persis dengan entri bertanda tangan, termasuk izinnya, host yang boleh dijangkau, dan gadget-nya.
- **Pembukaan yang aman.** File dibuka ke folder baru. Path yang keluar dari folder itu, dan link, ditolak.
- **Daftar blokir.** Registry bisa memblokir plugin. MavCraft lalu mematikannya: plugin yang bisa menerbangkan langsung dihentikan, dan yang lain pada saat disarm berikutnya. Plugin yang diblokir tidak bisa dinyalakan lagi.

Plugin yang dimuat dari folder tidak ditandatangani oleh registry, jadi selalu berstatus **Belum diverifikasi**.

## Plugin yang belum diverifikasi

Plugin yang dimuat dari folder di komputer Anda hanya berjalan dengan simulator, demo, atau pemutaran ulang log. Untuk membiarkannya berjalan dengan drone sungguhan, nyalakan **Plugin yang belum diverifikasi pada drone sungguhan** di **Aplikasi › Plugin**. Matikan lagi saat Anda tidak memerlukannya.

Dua hal tidak pernah berubah dengan sakelar itu:

- Plugin yang belum diverifikasi hanya boleh menerbangkan simulator.
- Program plugin akses penuh yang belum diverifikasi hanya mulai saat Anda menyalakan **Jalankan plugin akses penuh yang belum diverifikasi** di **Aplikasi › Plugin**, dan tidak pernah saat drone sungguhan tersambung. Sakelar itu untuk pengembang plugin.

## Sandbox

Kode plugin tidak berjalan di jendela utama MavCraft.

- Halaman plugin UI ditampilkan dalam bingkai sandbox. Ia tidak punya cookie, penyimpanan lokal, akses ke bagian dalam aplikasi, dan akses ke jendela MavCraft.
- Ia hanya bisa memuat file miliknya sendiri. Ia tidak bisa membuka koneksi jaringan atau bingkai sendiri.
- Setiap panggilan ke MavCraft lewat broker, yang memeriksanya terhadap izin yang Anda setujui. Plugin yang dimatikan tidak mendapat apa pun.
- Akses jaringan hanya lewat MavCraft, hanya ke host yang dicantumkan plugin, dan hanya lewat https.
- Driver perangkat berjalan di interpreter di dalam MavCraft dengan batas CPU dan memori. Ia hanya mendapat port-nya.

## Mode aman

Untuk menjalankan MavCraft dengan semua plugin mati, mulai dengan opsi `--no-plugins`. Anda juga bisa menekan **Aplikasi › Plugin › Semua plugin nonaktif** saat MavCraft sedang berjalan. Tidak ada yang berjalan sampai Anda menyalakan plugin lagi: tidak ada gadget, tema, tampilan pengganti, driver, program, atau tugas terbang. Halaman Plugin menampilkan pemberitahuan saat MavCraft dibuka dalam mode aman.

## Kebiasaan baik

- Pasang hanya yang Anda butuhkan, dan baca izinnya sebelum menyetujui.
- Pilih paket atau plugin yang ditinjau jika ada pilihan.
- Uji plugin komunitas atau yang belum diverifikasi di simulator atau demo dulu.
- Biarkan **Plugin yang belum diverifikasi pada drone sungguhan** dan **Jalankan plugin akses penuh yang belum diverifikasi** tetap mati, kecuali ada alasan untuk menyalakannya.
- Laporkan plugin yang berbahaya ke [registry plugin](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Contoh plugin

[Registry plugin](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) punya contoh untuk setiap jenis. Muat salah satunya dengan **Plugin › Muat dari folder…** untuk melihat apa yang dilakukannya.

| Contoh | Menunjukkan |
| --- | --- |
| Rain watch | Gadget dengan prakiraan hujan dan peringatan. Lihat [Rain watch](https://docs.uavmatrix.com/id/mavcraft/plugins/rain-watch/). |
| Field pack | Sebuah tema, tata letak HUD, lapisan peta, daftar periksa, dan skrip Lua. |
| Quick commands | Perintah di Ctrl+K dan di menu peta serta kendaraan, dengan usulan parameter dan misi. |
| Simple cockpit | Kokpit dengan angka besar yang bisa dipakai sebagai pengganti tampilan Terbang. |
| Orbit here | Plugin yang menerbangkan: mengorbitkan simulator di sekitar posisinya. |
| Line sensor | Driver perangkat untuk sensor jarak serial. |
| Hello (full access) | Program akses penuh yang menampilkan pop-up saat drone naik melewati 10 m. |

## Halaman di bagian ini

- [Kontrol agen (MCP)](https://docs.uavmatrix.com/id/mavcraft/plugins/agent-control/): plugin Agent MCP, yang memungkinkan agen AI menerbangkan simulator.
- [Rain watch](https://docs.uavmatrix.com/id/mavcraft/plugins/rain-watch/): plugin contoh resmi.
- [Bangun plugin](https://docs.uavmatrix.com/id/mavcraft/plugins/developers/): cara menulis plugin untuk setiap jenis, mengujinya, dan mencantumkannya di registry.

Source: https://docs.uavmatrix.com/id/mavcraft/plugins/
