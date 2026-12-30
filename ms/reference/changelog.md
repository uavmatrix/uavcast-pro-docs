# Log perubahan

> Apa yang berubah dalam setiap keluaran UAVcast-Pro v6, dari penulisan semula Rust dalam v6.0.0 kepada rakaman, semakan penerbangan, audio, RTK melalui NTRIP dan Fleet Manager.

Semua keluaran UAVcast-Pro v6, yang terbaharu dahulu. Kemas kini dari **Aplikasi → Kemas Kini Aplikasi**, atau jalankan semula pemasang.

## v6.6.7 (30 Dis 2026)

**Baharu**

- **Kamera rangkaian (IP)**: kamera IP atau gimbal yang menghantar RTSP, melalui port Ethernet dron atau di belakang suis, kini boleh ditambah seperti mana-mana kamera lain. Pada **Kamera → Tetapan kamera**, kedua-dua slot kamera menawarkan **Kamera rangkaian (RTSP)…**. Dialog ini mengisi alamat untuk kamera SIYI, ViewPro, Hikvision, Dahua, Axis dan kamera lain, dan **Uji sambungan** menunjukkan apa yang dihantar oleh kamera, atau apa yang tidak kena dan apa yang perlu diperiksa. Kamera rangkaian menggunakan senarai stesen darat anda, pautan terus, pratonton langsung, rakaman, strim dua dan pertukaran RC, iaitu menukar antara dua kamera dengan suis pada pemancar kawalan radio, dan berfungsi bersama kamera USB atau CSI. Video H.264 dan H.265 dihantar seperti sedia ada, tanpa pengekodan pada dron. Tetapan gambar yang tidak terpakai ketika itu disembunyikan, dan **Kodkan semula pada drone** memulihkannya. Dron menunggu kamera semasa but dan bersambung semula dengan sendiri, dan halaman Kamera menunjukkan keadaan setiap kamera rangkaian serta sebab ia tidak menghantar. Kata laluan kamera kekal pada dron dan tidak akan dipaparkan lagi. Bunyi daripada kamera rangkaian belum lagi dihantar. Lihat [Kamera rangkaian (IP)](https://docs.uavmatrix.com/ms/uavcast-pro/camera/network-camera/).

**Ditingkatkan**

- **Halaman Pengurusan Fleet**: halaman ini dibina semula sekitar satu tugas, iaitu menyambungkan dron kepada Fleet Manager. Kod kekal selepas halaman dimuat semula, memberitahu bila ia tamat tempoh, dan membuka Fleet Manager dengan kod yang sudah diisi. **Bersambung** kini bermaksud Fleet Manager benar-benar menerima isyarat daripada dron, bukan sekadar dron telah dipasangkan. Lihat [Pemasangan Pengurusan Fleet](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/).

**Dibetulkan**

- Selepas gangguan internet, dron boleh berhenti melaporkan kepada Fleet Manager sehingga ia dimulakan semula. Kini ia mula melapor semula dengan sendiri apabila internet kembali.

## v6.6.6 (25 Dis 2026)

**Baharu**

- **36 bahasa**: UAVcast-Pro kini tersedia dalam 36 bahasa, bukan lagi 10. Yang baharu ialah Arab, Bulgaria, Croatia, Czech, Denmark, Filipino, Finland, Greek, Hindi, Hungary, Ibrani, Indonesia, Jepun, Jerman, Korea, Lithuania, Melayu, Norway, Perancis, Romania, Serbia, Slovak, Sweden, Thai, Ukraine dan Vietnam. Teks yang masih dalam bahasa Inggeris dalam bahasa lain, seperti di halaman Pengurusan Fleet, turut diterjemahkan. Tarikh dan nombor mengikut bahasa yang anda pilih, dan bahasa Arab serta Ibrani disusun dari kanan ke kiri. Sesetengah mesej yang dihantar oleh dron sendiri, contohnya sebab sambungan pengawal penerbangan gagal, masih dalam bahasa Inggeris.
- **Menu bahasa baharu**: halaman log masuk, menu pengguna dan halaman Aplikasi kini menggunakan menu yang sama, dengan bendera di sebelah setiap bahasa dan medan carian. Bahasa yang telah anda pilih dikekalkan.

**Ditingkatkan**

- Teks panjang tidak lagi menolak butang dan medan keluar daripada paparan di halaman kamera, pengawal penerbangan, NTRIP, pengurusan fleet, stesen darat dan peta penerbangan. Pada telefon, alat peta penerbangan yang berada di luar skrin kini boleh dicapai.
- Halaman Aplikasi hanya menawarkan kemas kini apabila ia lebih baharu daripada versi anda. Dron dengan versi beta tidak lagi ditawarkan versi stabil yang lebih lama sebagai kemas kini.

**Dibetulkan**

- **Mikrofon yang hilang hanya menyenyapkan kameranya sendiri**: dalam strim dua, mencabut satu kamera menghilangkan bunyi kedua-duanya dan mengganggu gambar kamera yang satu lagi, dan bunyi tidak kembali sehingga dimulakan semula. Kini kamera yang satu lagi mengekalkan gambar dan bunyinya, dan mikrofon yang hilang kembali sendiri apabila dipasang semula. Halaman Kamera menunjukkan ralat audio hanya untuk kamera yang kehilangan mikrofonnya.
- Apabila dron tidak dapat mencapai pelayan kemas kini, halaman Aplikasi menyatakan bahawa anda menggunakan versi terkini. Kini ia memaparkan **Tidak dapat menyemak kemas kini**, dengan butang **Cuba lagi**.

## v6.6.5 (22 Dis 2026)

**Baharu**

- **Bunyi AAC**: bahagian Audio pada halaman Kamera mempunyai tetapan baharu, **Format**, **Opus** (lalai) atau **AAC**, untuk kamera 1 dan kamera 2. Pilih AAC apabila pelayan strim atau pemain tidak menyokong Opus. Pelayan RTMP kemudian boleh menerima gambar dan bunyi RTSP dron tanpa mengekodkannya semula. AAC juga digunakan dalam rakaman dan bunyi yang dihantar ke stesen darat, dan menambah sedikit lebih banyak lengah daripada Opus. Pratonton langsung mempunyai bunyi dengan kedua-dua format. MavCraft mesti dikemas kini untuk memainkan AAC. Lihat [Pilih Opus atau AAC](https://docs.uavmatrix.com/ms/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 Dis 2026)

**Baharu**

- **Bunyi kamera melalui pautan terus**: apabila audio kamera dihidupkan dan **Pautan terus** dihidupkan, MavCraft kini turut menerima bunyi, walaupun **Hantar audio ke stesen darat** dimatikan. MavCraft memainkannya apabila anda menghidupkan bunyi untuk video itu. Hanya stesen darat yang anda luluskan untuk video menerima bunyi.
- **Audio untuk kamera 2**: dalam strim dua, bahagian Audio kini mempunyai **Audio dengan kamera 1** dan **Audio dengan kamera 2**. Kamera 2 boleh menggunakan mikrofonnya sendiri, mana-mana peranti rakaman lain, nada ujian, atau **Sama seperti audio kamera 1**. Bunyinya dimainkan dalam pratonton kamera 2 dan dihantar ke setiap stesen darat pada port video kamera 2 + 2 (5603 secara lalai). Setiap pratonton memaparkan aras audionya sendiri.
- **Balik dan putaran untuk kedua-dua kamera** dalam mod pertukaran (dua kamera, satu dihantar pada satu masa): halaman Kamera menyenaraikan tetapan kedua-dua kamera, dengan tag **LIVE** pada kamera yang sedang dihantar, supaya kamera 2 boleh dibalik tanpa bertukar kepadanya dahulu.
- **Setiap halaman dalam bahasa anda**: kira-kira 530 teks bagi setiap bahasa masih dalam bahasa Inggeris (halaman kamera, papan pemuka, pengawal penerbangan, stesen darat, VPN, Aplikasi dan log masuk). Kini ia diterjemahkan ke dalam kesemua sepuluh bahasa, begitu juga nama mod penerbangan, penerangan dan dialog pengesahan pada Peta Penerbangan. Selepas kemas kini, pelayar terus memuat terjemahan baharu.

**Ditingkatkan**

- **Kemas kini tidak lagi membekukan halaman**: skrin kemas kini berhenti pada “Stopping UAVcast services...” (14%) sehingga pemasangan selesai, dan pemasangan yang gagal membiarkan halaman web dan pautan pengawal penerbangan terputus. Kini semuanya terus berjalan semasa kemas kini dipasang, dan setiap perkhidmatan dimulakan semula sekali pada versi baharu di hujungnya, jadi telemetri dan video terhenti hanya beberapa saat. Kemajuan akan mengejar jika halaman terlepas sebahagian daripadanya.
- **Tiada kamera disambungkan**: kamera kini menunggu kamera dan tidak lagi dimulakan semula setiap 10 saat, jadi halaman Kamera dan papan pemuka tidak lagi bertukar-tukar antara **LIVE** dan berhenti. Halaman Kamera memaparkan **Menunggu kamera**, papan pemuka memaparkan **Tiada kamera dijumpai**, dan strim bermula dengan sendirinya apabila kamera dipasang.
- **Papan pemuka**: tiada **Pautan dihentikan** dan **1 masalah** palsu untuk beberapa saat pertama selepas dibuka dengan pengawal penerbangan bersambung. Masa operasi dipaparkan dalam bahasa anda dan berbunyi “1 j 44 min” dan bukannya “0 days 1 hours 44 minutes”. Nama CPU tidak lagi mengulang nama pengeluar (“Intel Intel(R) …”).
- **Mod penerbangan**: ArduPlane kini menyenaraikan **Manual** dan **Latihan**, ArduSub menyenaraikan **Manual**, dan dekakopter mendapat senarai mod.
- **Rangkaian**: apabila **Antara muka untuk strim** kosong, halaman menerangkan sebabnya: NetworkManager tidak mengawal mana-mana antara muka pada papan ini, jadi video dan telemetri menggunakan laluan lalai sistem.
- **Log Tindakan** pada halaman Pengawal penerbangan tidak lagi dipenuhi mesej fail misi setiap kali peta penerbangan dibuka.
- Pemasang tidak lagi berhenti pada langkah pertama pada sistem yang tiada arahan `ping`.

**Dibetulkan**

- ArduPilot memaparkan “No ap_message for mavlink id (252)” setiap kali bersambung, dan mesej itu dihantar kepada setiap stesen darat. UAVcast-Pro tidak lagi meminta strim yang tiada pada ArduPilot.
- **RTL** pada sub sentiasa ditolak; kini ia bertukar kepada mod Surface. **Berlegar Tanpa Had** pada rover sentiasa ditolak; kini ia bertukar kepada mod Loiter.
- HDOP dan VDOP dipaparkan 100 kali ganda terlalu besar (contohnya 121.00 bukannya 1.21), dan kad peta melabelkan HDOP dalam meter.
- Ketinggian dan kadar naik di darat boleh memaparkan “-0.0”.
- Pada pesawat, kotak kelajuan udara pada HUD tersasar dari garis tengah dan “GS” dilukis di atas pita.
- Semakan sambungan pengawal penerbangan memaparkan nama port dua kali, contohnya “Hardware UART (ttyS0) (ttyS0)”.
- Pautan **peranti yang disokong** pada halaman Modem tidak berfungsi, dan medan PPP terlalu sempit.

## v6.6.3 (17 Dis 2026)

**Ditingkatkan**

- **Strim dua terus berjalan apabila satu kamera terputus**: dengan dua kamera USB, mencabut salah satu (atau penyambung longgar yang bergegar semasa terbang) menghentikan kedua-duanya, dan kamera pertama hanya kembali selepas kamera kedua dikeluarkan secara manual. Kini hanya kamera yang hilang yang berhenti. Kamera yang lain terus menstrim kepada setiap stesen darat dan pratontonnya, dan audio tidak berhenti. Kamera yang hilang kembali dengan sendirinya apabila dipasang semula, juga apabila ia kembali sebagai peranti `/dev/video` yang lain. Kamera yang hilang atau tidak dapat dibuka pada permulaan tidak lagi menghalang yang satu lagi daripada bermula.
- **Senarai kamera kekal terkini**: senarai kamera pada halaman Kamera dimuat semula apabila anda membuka menu kamera dan setiap 15 saat, jadi kamera yang dipasang kemudian muncul dalam **Tambah kamera**.
- **Balik untuk kamera USB**: **Balik Mendatar** dan **Balik Menegak** kini terdapat pada halaman Kamera (dan dalam tetapan strim dua) untuk kamera USB juga, bukan hanya untuk kamera Raspberry Pi. Jika gambar tercermin dan teks terbaca ke belakang, hidupkan **Balik Mendatar**.
- **Putaran yang lebih jelas**: butang **Putaran** kini menunjukkan cara kamera dipasang, dilihat dari belakangnya: **Tegak**, **Diputar ke kanan**, **Terbalik** atau **Diputar ke kiri**, dengan gambar kecil. Video diputar semula supaya tegak.

**Dibetulkan**

- Dengan pemprosesan video perkakasan (GPU), putaran tergugur apabila balik juga dihidupkan, jadi 180° ditambah **Balik Mendatar** hanya memberikan balik. Kini putaran dan balik kedua-duanya digunakan, sama seperti dengan pemprosesan perisian.

## v6.6.2 (14 Dis 2026)

**Dibetulkan**

- **Pratonton langsung pada Raspberry Pi**: pratonton halaman Kamera pada Raspberry Pi dan papan arm64 lain memaparkan “could not load reader.js” dan tidak memainkan apa-apa. Ia berfungsi semula, dan pratonton akan mencuba semula dengan sendirinya jika pemain tidak dapat dimuatkan pada mulanya, juga dalam tetingkap yang telah menyimpan ralat lama.
- **Video lancar daripada kamera USB dengan Kadar bingkai pada Automatik**: Automatik boleh memilih mod mentah yang kamera hanya jalankan pada 5 fps (biasa pada 1080p melalui USB 2.0), jadi video tersekat-sekat dan beku beberapa saat selepas sebarang paket hilang. Kini Automatik menggunakan MJPEG pada saiz yang sama sebagai gantinya, pada kadar terbaik sehingga 30 fps, dan menghantar bingkai kunci setiap saat supaya gambar cepat pulih.
- **Diagnostik langsung** pada halaman Kamera menunjukkan kadar bit sebenar dan keadaan hantar bagi setiap stesen darat. Sebelum ini, stesen boleh memaparkan kira-kira 1 kbit/s dan **Tidak menghantar** walaupun video sedang dihantar.

## v6.6.1 (13 Dis 2026)

**Baharu**

- **Kemas kini yang ditandatangani**: setiap kemas kini UAVcast-Pro kini ditandatangani oleh UAVmatrix, dan dron menyemak tandatangan sebelum ia mengeluarkan atau menyahmampat apa-apa. Kemas kini yang gagal semakan, atau yang dibuat untuk saluran, jenis papan atau versi lain, ditolak, dan dron terus menjalankan versi yang ada padanya. Arahan pemasangan turut menyemak tandatangan.

**Ditingkatkan**

- Apabila kemas kini gagal, halaman Aplikasi kini memaparkan sebabnya: muat turun gagal, pakej tidak lulus semakan tandatangan, atau pemasangan terhenti separuh jalan.

## v6.6.0 (11 Dis 2026)

**Baharu**

- **Pautan terus**: terbang dengan MavCraft melalui 4G/5G dari mana-mana sahaja, tanpa VPN untuk disediakan. Hidupkannya di bawah **Stesen Darat → Pautan terus**, tampalkan **ID Sambungan** dron ke dalam MavCraft, kemudian luluskan stesen darat dengan menaip kod enam digit yang dipaparkannya. Pautan disulitkan dari hujung ke hujung (dengan pertukaran kunci pasca-kuantum) dan berjalan secara peer-to-peer; pelayan UAVmatrix hanya memperkenalkan kedua-dua hujung, dan memajukan trafik apabila laluan terus disekat. Menghidupkannya memerlukan akaun admin, dan pautan kekal mati pada dron tanpa akaun admin.
- **Stesen Darat** direka semula: destinasi IP dalam satu jadual dengan suis hidup/mati pada setiap baris, dan panel sisi untuk menambah atau menyunting satu destinasi dengan pratetapan untuk Mission Planner, QGroundControl dan MavCraft. **Yang mana satu saya perlukan?** membuka gambar rajah beranimasi yang menerangkan destinasi IP dan Pautan terus.
- **Papan pemuka** direka semula sebagai laluan pautan langsung: pengawal penerbangan dan kamera, peranti ini, setiap rangkaian (selular, Ethernet, Wi-Fi, VPN), kemudian stesen darat dan RTK, dengan status setiap satu dan apa yang mengalir antara mereka. Trafik rangkaian bagi setiap antara muka, memori dan storan berada di bawahnya.
- **Antara muka untuk strim** pada halaman Rangkaian: pilih susunan Ethernet, Wi-Fi dan selular, matikan antara muka, dan gunakan **Failover automatik** untuk melangkau antara muka yang tiada internet. Tanpa susunan yang disimpan, Ethernet dan modem kini datang sebelum Wi-Fi, jadi strim tidak lagi kekal pada Wi-Fi rumah apabila modem dipasang.
- **VPN** mempunyai halamannya sendiri di bawah **Rangkaian → VPN**, dengan persediaan 1-2-3 untuk ZeroTier atau Tailscale dan alamat VPN dron dengan butang salin.
- Halaman **Kamera** direka semula: semua tetapan dalam satu senarai, dengan pratonton langsung, keadaan strim dan ke mana video dihantar dipin di sebelah kanan.
- **Pengekodan video perkakasan**: kamera mengekod H.264 pada GPU atau pengekod video papan itu apabila ada (Intel/AMD VA-API, NVIDIA, Jetson, Rockchip, kamera USB Raspberry Pi 4 dan pengekod V4L2 yang lain), yang menggunakan CPU jauh lebih sedikit. UAVcast-Pro menyemak sama ada pengekod mengikut kadar bingkai dan kembali kepada perisian jika tidak. Pilih dengan tetapan **Pengekod** yang baharu; halaman Kamera memberitahu pengekod mana yang digunakan dan sebabnya.
- **Diagnostik langsung** pada halaman Kamera: CPU kamera, kadar bingkai dan kadar bit berbanding tetapan, apa yang dihantar kamera, bingkai kamera yang gugur, pengekod yang digunakan, dan keadaan hantar bagi setiap stesen darat.
- **Pemain pratonton langsung** dengan lengah yang lebih rendah: ia memaparkan lengah semasa dan mengejar sendiri apabila ketinggalan.
- **Nama papan**: namakan setiap dron di bawah **Aplikasi → Nama papan**. Nama itu dipaparkan pada bar atas dan tab pelayar, dan dihantar kepada Fleet Manager dan MavCraft.
- Halaman **Aplikasi** direka semula, dengan mesej lesen yang jelas: setiap masalah (kunci tidak diketahui, semua dron telah digunakan, tamat tempoh, tiada internet) memberitahu apa yang berlaku dan memberikan butang yang membetulkannya. **Tukar kunci** bermula dari kunci semasa yang penuh (admin sahaja).
- Halaman **log masuk** baharu: Tab terus dari nama pengguna ke kata laluan, **Alt+F8** memaparkan atau menyembunyikan kata laluan, dan pemasangan baharu meminta anda mencipta akaun admin.
- **Peta Penerbangan**: setiap kenderaan mempunyai ikon untuk rangkanya (quad, hexa, octo, heli, pesawat, VTOL, rover, bot, sub dan lain-lain), dan kenderaan yang kehilangan pautannya dikelabukan pada kedudukan terakhirnya dan ditanda **Tiada pautan**.

**Ditingkatkan**

- **Kamera dimulakan dengan sendirinya** selepas but semula atau kemas kini. **Henti** diingati sehingga anda menekan **Mula**, dan perubahan tetapan kamera digunakan tanpa dimulakan semula secara manual.
- Satu stesen darat yang perlahan tidak lagi boleh melambatkan video untuk yang lain atau untuk pratonton langsung.
- **Kamera USB**: mod yang kamera tawarkan hanya sebagai MJPEG kini berfungsi, dan 5, 10 dan 15 fps boleh dipilih.
- **Pengawal penerbangan pada kabel USB-ke-bersiri** (FTDI, CP210x, CH340, PL2303) berfungsi dengan lebih boleh dipercayai: pemasang menghentikan pengurus modem dan pemacu braille daripada merampasnya, dan menetapkan lengah FTDI yang lebih rendah. Pada komputer x86, **Serial automatik** mencuba kabel USB-bersiri dahulu, dan port bersiri kosong tidak lagi ditawarkan.
- UAVcast-Pro kini berjalan **sepenuhnya dalam Rust** pada dron (tanpa Node.js, Redis atau Python), dan muat turunnya kira-kira 25 MB lebih kecil.
- Rupa pemasang baharu dalam terminal: senarai langkah dengan kemajuan, ringkasan dengan alamat web di hujungnya, dan kad ralat yang jelas jika sesuatu gagal.
- Kembali ke versi lama, dari halaman Aplikasi atau dengan pemasang, berfungsi semula.
- Butang **Salin** berfungsi apabila UAVcast-Pro dibuka melalui `http://` biasa. Jika pelayar masih menyekat penyalinan, teks dipilih untuk anda.
- Tetapan **Bahasa** tidak lagi kosong pada pemasangan baharu apabila bahasa pelayar bukan salah satu daripada sepuluh yang disokong.
- Fail diagnostik dalam muat turun log kini menyertakan lebih banyak butiran sistem, USB, peranti video dan SSH untuk sokongan.
- Halaman yang direka semula memaparkan tag **Baharu** pada bar sisi sehingga anda membukanya.
- Lawatan berpandu telah dialih keluar.

## v6.5.3 (4 Dis 2026)

**Baharu**

- Suis **Strim RTSP** pada halaman Kamera, dengan nama pengguna dan kata laluan pilihan. Peranti lain hanya boleh menarik video melalui RTSP (port 8554) semasa suis dihidupkan, dan jika nama pengguna ditetapkan, mereka mesti log masuk. Pratonton langsung dalam pelayar tidak terjejas. **RTSP dimatikan selepas kemas kini**: jika PC rakaman, pemain video atau stesen darat menarik video melalui RTSP, hidupkan **Strim RTSP**.
- **Penggera failsafe dalam Fleet Manager**: apabila pengawal penerbangan mencetuskan failsafe, dron melaporkannya dan Fleet Manager memaparkan **Failsafe aktif** dengan sebabnya, contohnya *Failsafe radio*. Penggera hilang apabila pengawal penerbangan membersihkan failsafe.
- **Kelajuan udara untuk pesawat dan VTOL**: pandangan kokpit dan pemain semakan penerbangan memaparkan kelajuan udara dahulu, dengan kelajuan darat di bawahnya. Kelajuan darat ditanda sebagai tidak boleh dipercayai tanpa kunci 3D GPS.

**Ditingkatkan**

- Stesen darat **Baca sahaja** tidak lagi boleh mengubah apa-apa pada kenderaan: penulisan parameter, muat naik misi, arahan dan RC override daripadanya disekat. Sebelum ini, Baca sahaja tidak menyekat penulisan parameter.
- Pemasang kini berfungsi pada **mana-mana papan arm64** (Jetson, Orange Pi, Banana Pi dan lain-lain), bukan hanya pada Raspberry Pi. Pakej kamera Raspberry Pi dan persediaan port bersiri hanya digunakan pada Pi.
- **Port pelayan** tersuai pada halaman Aplikasi dikekalkan apabila anda mengemas kini (versi terdahulu menetapkannya semula kepada 80). Hanya nombor port bulat dari 80 hingga 65535 diterima.
- **Nyahpasang** berfungsi semula. Ia meminta pengesahan, dan mengekalkan rakaman penerbangan anda melainkan anda menambah `--delete-recordings`.
- **RTK**: mesej pembetulan yang besar (seperti MSM7 dengan banyak satelit) kini dihantar kepada GPS dan bukannya digugurkan.
- Apabila log masuk anda tamat tempoh, UAVcast-Pro kini memaparkan **anda telah dilog keluar** dan membuka halaman log masuk, kemudian membawa anda kembali ke halaman tadi. Sebelum ini, ini memaparkan ralat yang tidak berkaitan seperti *Insufficient permissions*.
- Port video Kamera 2 yang ditetapkan secara manual dikekalkan apabila Fleet Manager mengemas kini destinasi stesen darat.
- Pautan ke dokumentasi telah dibetulkan.

## v6.5.2 (21 Nov 2026)

- Dibetulkan: mendayakan kamera boleh memaparkan **"Insufficient permissions"**.
- Dibetulkan: kamera berhenti apabila **pratonton langsung** dimatikan semasa rakaman dihidupkan. Video ke stesen darat kini terus berjalan, dan pratonton serta rakaman kembali dengan sendirinya apabila pelayan video tersedia semula.
- Dibetulkan: perkhidmatan kamera boleh tergantung selepas video dimulakan semula secara automatik sehingga perkhidmatan itu dimulakan semula.

## v6.5.1 (16 Nov 2026)

**Baharu**

- **Rakaman kamera**: rakam kamera 1 dan kamera 2 dengan satu klik dari peta penerbangan, atau secara automatik semasa dron diarmkan. Rakaman menggunakan strim yang sudah dikodkan, jadi ia tidak menambah CPU dan tidak sekali-kali mengganggu video langsung ke stesen darat.
- **Pengurusan storan**: rakam ke cakera dalaman atau pemacu USB atau SSD, kekalkan rizab ruang kosong, dan keluarkan rakaman tertua secara automatik sebelum cakera penuh (atau berhenti merakam sebaliknya).
- Halaman **Kamera → Rakaman**: setiap penerbangan dengan video dan telemetrinya, imej kecil, lencana langsung semasa merakam, muat turun MP4, dan padam (video sahaja, atau video dan telemetri).
- **Pemain semakan penerbangan**: video penerbangan bersama trek peta, pandangan kokpit dan data penerbangan pada satu garis masa, dengan penanda ARM/nyahdiarmkan dan mod penerbangan, kelajuan 0.5×–4× dan susun atur dua kamera.
- Tetapan **Rakam telemetri**: semasa diarmkan (lalai), sentiasa semasa bersambung, atau mati.
- Butang **ARM / DISARM** pada peta penerbangan, sentiasa memerlukan pengesahan. Pemeriksaan keselamatan pengawal penerbangan sendiri masih menentukan.
- Senarai **Mesej** pada peta penerbangan: setiap mesej pengawal penerbangan, dengan masalah pra-ARM semasa dipaparkan berasingan. Mesej yang tiba secara berkumpulan tidak lagi hilang.
- **APN automatik**: biarkan APN kosong dan UAVcast-Pro mencari yang betul untuk SIM anda dan mengingatinya.

**Ditingkatkan**

- **Kosongkan Misi** kini memadam misi dari pengawal penerbangan dan menunggu pengesahannya; sebelum ini, ia hanya menyembunyikannya pada peta.
- Ketinggian **AGL** kini menunjukkan ketinggian di atas titik berlepas (sebelum ini ia menunjukkan ketinggian di atas aras laut).
- **Pandangan kokpit** direka semula supaya tiada teks bertindih pada mana-mana saiz panel; panel sisi mempunyai pemegang yang kelihatan untuk mengubah saiznya.
- **Tetingkap kamera** direka semula: mengekalkan bentuk kamera sendiri (tiada bar hitam), dengan kawalan yang muncul apabila kursor berada di atasnya.
- **Lengah video yang lebih rendah pada Raspberry Pi 5**: kira-kira separuh CPU, tiada penimbalan bingkai, dan kadar bingkai penuh pada kamera CSI.
- Pratonton langsung pulih dengan sendirinya jika pelayan video dimulakan semula.
- **Pengguna baca sahaja** boleh menonton semuanya tetapi tidak lagi boleh mengawal dron atau rakaman.
- Sambungan modem automatik dibetulkan pada Ubuntu dan sistem netplan yang lain; modem yang dipasang kini bersambung secara automatik secara lalai.
- Sambungan modem lebih teguh, termasuk modem yang bersambung tanpa mendapat alamat internet.
- Halaman modem memaparkan maklumatnya sebaik sahaja ia dibuka.
- Versi yang dipasang dipaparkan pada bar sisi.

## v6.5.0 (9 Nov 2026)

- **Audio kamera** baharu: bunyi dari mikrofon USB atau mikrofon terbina dalam kamera USB, dikodkan sebagai Opus. Mikrofon kamera sendiri dipilih secara automatik apabila ia ada.
- Audio dibawa dalam **pratonton langsung** (nyahbisukan pemain untuk mendengarnya) dan boleh dihantar kepada setiap stesen darat sebagai strim RTP/Opus berasingan pada **Port Video + 2** untuk penerima GStreamer atau VLC.
- **Penunjuk audio** baharu pada halaman Kamera: meter aras langsung, peranti aktif, dan sebab yang mudah difahami jika audio tidak dapat dimulakan. Mikrofon yang gagal tidak sekali-kali mengganggu video.
- Memilih kamera yang tidak dapat menghasilkan resolusi yang ditetapkan tidak lagi menghentikan video: strim kembali kepada saiz terbesar yang disokong dan log menyatakan resolusi mana yang patut dipilih.
- Ralat video kritikal kini memulakan semula saluran pemprosesan secara automatik.
- **Pemulihan NTRIP/RTK yang lebih pantas**: selepas putus internet seketika, pembetulan disambung semula dalam beberapa saat dan bukannya sehingga kira-kira 18 minit. Sambungan pengagih yang senyap dikesan dalam masa 15 s dan disambungkan semula.
- **Suis telemetri kini mengawal akses sepenuhnya**: penghala telemetri tidak lagi menerima sambungan TCP pada port 5760, jadi stesen darat dengan telemetri dinyahdayakan tidak menerima data. Jika anda bersambung melalui TCP 5760, tambah PC anda sebagai stesen darat dan sambung melalui UDP.
- Mematikan **Dayakan Titik Akhir** pada stesen darat kini turut menghentikan video dan audionya, bukan hanya telemetri.
- Lapisan Terang dan Gelap pada peta penerbangan tidak lagi memaparkan “API key required”.
- Label ketinggian dinamakan semula kepada istilah penerbangan: **REL → AGL** dan **MSL → AMSL**.
- Dibetulkan: tindakan perkhidmatan (suis pratonton langsung, mula/henti kamera) gagal dalam pemasangan pembangunan.

## v6.4.3 (2 Okt 2026)

- **Sambungan pengawal penerbangan dibina semula untuk kebolehpercayaan**: pautan bersambung semula dengan sendirinya selepas pengawal penerbangan but semula, gangguan USB atau kuasa yang lewat dihidupkan.
- **Port dan kadar baud automatik** baharu (lalai, juga selepas menaik taraf): UAVcast-Pro mencari pengawal penerbangan, mengingati apa yang berjaya dan mengikutinya jika nama peranti berubah.
- Butang **Kesan automatik** baharu dan **Semakan sambungan** langsung pada halaman Pengawal penerbangan, memaparkan langkah demi langkah sama ada peranti dijumpai, data sampai dan telemetri sampai ke setiap stesen darat, dengan pembetulan yang mudah difahami untuk masalah pertama yang ditemui.
- Telemetri dan video **dimulakan semasa kuasa dihidupkan tanpa menunggu internet** dan mula menstrim sebaik sahaja sambungan sedia, walau berapa lama pun modem mengambil masa.
- **Kad status papan pemuka** direka semula dengan ringkasan kesihatan keseluruhan, jenis kedudukan GPS, bateri, isyarat selular, trafik stesen darat dan amaran bekalan kuasa (voltan rendah).
- **Muat turun log** kini menyertakan gambar `diagnostics.txt` (tetapan, port bersiri, peristiwa kuasa dan USB).
- Pilihan jenis pengawal dialih keluar (ArduPilot sahaja); tetapan sambungan digunakan serta-merta tanpa dimulakan semula.

## v6.4.2 (26 Jul 2026)

- Pemasangan lebih boleh dipercayai pada papan kuasa rendah (Pi Zero 2 W), dengan anggaran masa yang realistik.
- Pengelogan yang lengkap dan kekal merentasi semua perkhidmatan, digabungkan ke dalam arkib log yang boleh dimuat turun, dan pengelogan sambungan pengawal penerbangan yang lebih jelas.
- Dibetulkan: alamat IP destinasi yang hilang atau tidak sah boleh memutuskan sambungan pengawal penerbangan. Alamat sebegini kini ditolak dalam antara muka dan dilangkau oleh penghala telemetri.

## v6.4.1 (9 Jul 2026)

- **Strim dua kamera** baharu: strim dua kamera pada masa yang sama, setiap satu dengan resolusi, FPS dan kadar bit sendiri.
- **Penunjuk beban CPU** baharu pada halaman Kamera, yang memberi amaran apabila pengekodan perisian H.264 hampir had.
- **Peta penerbangan** memaparkan tetingkap video bagi setiap strim aktif, yang boleh anda sembunyikan sebagai tab di bahagian bawah peta.
- Pemasang menyelesaikan pakej kamera yang dinamakan semula (`rpicam-apps` → `rpicam-apps-core`) dan plugin GStreamer, membetulkan pemasangan pada Raspberry Pi OS dan Debian yang lebih baharu.
- Strim CSI kembali kepada saluran GStreamer x264 apabila rpicam-apps tidak menyokong H.264 (Raspberry Pi OS Lite / Debian trixie pada Pi 5).
- Berbilang kamera dan strim dua dimulakan dengan boleh dipercayai pada setiap OS yang disokong, dengan pemulihan automatik jika strim terhenti.
- Resolusi yang tidak disokong tidak lagi menghalang kamera daripada bermula (termasuk **Padankan Resolusi Kamera 1**): penangkapan kembali kepada resolusi lain dan output diskalakan.

## v6.4.0 (20 Mei 2026)

- Halaman **Strim Data** baharu: papan pemuka telemetri tersuai dengan carta, tolok, sparkline dan jubin berangka yang diikat kepada mana-mana nilai MAVLink atau isyarat `NAMED_VALUE_FLOAT`. Pelbagai papan, susun atur seret-dan-ubah saiz, sejarah dikekalkan merentasi muat semula halaman.
- **Penyuntik telemetri** baharu (Pengawal penerbangan → Penyuntik): masukkan data penderia luaran ke dalam strim MAVLink melalui HTTP, UDP atau bersiri sebagai `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Pendengar bermula semasa but tanpa antara muka web dibuka.
- Tab **NTRIP / RTK** baharu: sambung ke pengagih NTRIP, semak titik lekapnya dan strim pembetulan RTCM ke pengawal penerbangan, termasuk pengagih TLS.
- Terima kasih kepada Bobby Russell atas permintaan ciri dan maklum balas daripada penerbangan belon ketinggian tingginya, yang mengilhamkan Strim Data dan penyuntik.

## v6.3.2 (13 Apr 2026)

- Kemas kini kebergantungan untuk keselamatan dan prestasi (Vite, Axios, pustaka backend dan frontend, crate Rust).

## v6.3.1 (20 Mac 2026)

- Dibetulkan pemasang pada Raspberry Pi Compute Module.
- Lebih banyak pilihan kadar baud untuk telemetri bersiri.
- Pengendalian ralat dan maklum balas yang lebih baik.
- Kemas kini kebergantungan.

## v6.3.0 (19 Feb 2026)

- **Pengurusan Fleet** baharu: sambungkan peranti UAVcast-Pro ke Fleet Manager untuk memantau dan mengurus seluruh armada dari satu tempat.
- Rupa yang konsisten merentasi UAVcast-Pro, Fleet Manager dan kedai.
- Pratonton langsung untuk saluran pemprosesan tersuai dengan strim RTSP pada halaman Kamera.

## v6.2.3 (12 Jan 2026)

- Berbilang kamera CSI masing-masing muncul sebagai peranti berasingan (contohnya “Raspberry Pi Camera 0 - imx219” dan “Raspberry Pi Camera 1 - imx708”).
- Resolusi kamera CSI dan FPS maksimum dikesan daripada penderia yang disambungkan.

## v6.2.2 (5 Jan 2026)

- Kategori bar sisi.
- Dibetulkan pemulihan aplikasi daripada sandaran pangkalan data.
- Ikon peta penerbangan diperbaiki.
- Pautan ke log perubahan dalam kad kemas kini.
- Dibetulkan rakaman yang disimpan dalam folder yang salah.
- Pemasang menambah `rpicam-apps` pada Ubuntu dan Debian pada Raspberry Pi untuk kamera CSI, dan menaikkan memori CMA (128 MB → 512 MB) dalam `config.txt` untuk persediaan berbilang kamera.
- Dibetulkan pertukaran kamera secara manual selepas menyahdayakan pertukaran saluran RC.
- Dibetulkan data MAVLink tidak dimuatkan pada tab Radio dan Pemeriksa tanpa muat semula halaman.

## v6.2.1 (29 Dis 2025)

- Bahasa Cina (Tradisional).
- Pengesahan lesen diperbaiki; sesetengah pengguna tidak dapat menyahdaftar peranti lama.

## v6.2.0 (20 Dis 2025)

- **Sokongan arm64 dan amd64**: UAVcast-Pro tidak lagi terhad kepada Raspberry Pi dan berjalan pada NVIDIA Jetson, komputer x86/x64 dan peranti arm64/amd64 yang lain.

## v6.1.0 (7 Dis 2025)

- **Sokongan dua kamera** dengan pertukaran serta-merta dari antara muka atau saluran RC (saluran 1–18).

## v6.0.5

- Dibetulkan port telemetri tidak disimpan apabila ia berbeza daripada 14550.
- Dibetulkan konflik nama titik akhir dengan beberapa destinasi pada IP yang sama dan port yang berbeza.

## v6.0.4

- Sokongan untuk semua jenis kenderaan ArduPilot, termasuk VTOL.
- Pengendalian sambungan MAVLink yang lebih stabil.

## v6.0.3

- Halaman **Analitik Penerbangan** baharu dengan data MAVLink dalam graf.
- Rakaman MAVLink ke fail untuk analisis.
- Kebenaran yang lebih ketat untuk pengguna baca sahaja.

## v6.0.2

- ID sistem MAVLink dan versi MAVLink dikesan daripada pengawal penerbangan.

## v6.0.1

- Pemasang lebih boleh dipercayai pada peranti sumber rendah seperti Raspberry Pi Zero 2 W.
- Persediaan UART yang diperbaiki pada Pi Zero 2 W.

## v6.0.0

- Keluaran utama: bahagian belakang ditulis semula dalam Rust untuk prestasi dan penggunaan sumber yang lebih rendah, dan pakej itu kira-kira 70% lebih kecil.
- Halaman **Peta Penerbangan**, **Mission Planner**, **Pemeriksa Mavlink** dan **Radio** baharu.
- Tetapan **keutamaan rangkaian** baharu untuk memilih antara Wi-Fi dan modem.
- **Pengurusan Pengguna** baharu dengan peranan.
- Pengendalian kamera dan pratonton langsung baharu berasaskan MediaMTX.
- v6 menggunakan pangkalan data baharu: tetapan dari v4 dan v5 tidak boleh diimport.

Source: https://docs.uavmatrix.com/ms/reference/changelog/
