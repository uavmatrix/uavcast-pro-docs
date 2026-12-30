# Plugin

> Apa itu plugin MavCraft GCS dan cara menggunakannya: memasang dari pendaftaran, label Rasmi, Komuniti, Disemak dan Tidak disahkan, apa yang ditambah plugin (tema, susun atur HUD, lapisan peta, senarai semak, skrip Lua, arahan, paparan yang digantikan, pemacu peranti), cadangan parameter dan misi, lencana Menerbangkan drone dan Akses terbang, plugin akses penuh, jalur keselamatan, tandatangan dan mula selamat.

Plugin menambah gajet, tema, data peta, arahan, pemacu peranti dan ciri lain ke MavCraft GCS tanpa mengubah aplikasi. Anda memasangnya dari halaman **Plugin**. Plugin milik UAVmatrix sendiri, seperti **Agent MCP** (lihat [Kawalan ejen (MCP)](https://docs.uavmatrix.com/ms/mavcraft/plugins/agent-control/)), disenaraikan di bawah **Oleh UAVmatrix**.

## Jenis plugin

Halaman plugin memberitahu jenisnya.

| Jenis | Apa itu | Apa yang berjalan |
| --- | --- | --- |
| **Data sahaja** (pek) | Tema warna, susun atur HUD, lapisan peta, senarai semak pra-penerbangan dan skrip Lua untuk drone. | Tiada apa. MavCraft menggunakan data itu sendiri. |
| **Gajet dan halaman** (plugin UI) | Halaman web kecil: gajet, arahan, halaman yang berjalan di latar belakang, atau halaman yang menggantikan paparan terbina dalam. | Kodnya berjalan dalam sandbox. Ia hanya sampai ke MavCraft melalui SDK. Lihat [Sandbox](https://docs.uavmatrix.com/ms/mavcraft/plugins/#the-sandbox). |
| **Pemacu peranti** | Membaca peranti, seperti sonar atau penderia gas, pada satu port yang anda pilih, dan memaparkan nilainya. | Dalam sandbox di dalam MavCraft, dengan had CPU dan memori. Ia hanya mendapat port itu. Hanya desktop. |
| **Program akses penuh** | Program sendiri di komputer anda, untuk perkara yang tidak boleh dibuat sandbox, seperti perisian kamera atau radio pembekal. | Program berasingan dengan hak penuh akaun pengguna anda. Lihat [Akses penuh](https://docs.uavmatrix.com/ms/mavcraft/plugins/#full-access-to-this-computer). Hanya desktop. |

## Pasang plugin

1. Buka **Plugin** dari rel kiri. Gunakan cip untuk hanya tunjuk **Pek**, plugin **Disemak**, **Kemas kini**, atau plugin yang **Berfungsi dengan drone ini**.

2. Pilih plugin. Panel menyenaraikan apa yang dibenarkan untuk dilakukannya, yang paling berisiko dahulu.

3. Klik **Pasang**. Dialog meminta anda bersetuju dengan setiap kebenaran yang disenaraikan plugin.

   - Plugin Komuniti meminta anda menandakan kotak risiko.
   - Plugin yang boleh menerbangkan drone meminta tandaan sendiri. Lihat [Menerbangkan drone](https://docs.uavmatrix.com/ms/mavcraft/plugins/#flies-the-drone).
   - Plugin akses penuh meminta anda menandakan **Saya faham program ini boleh melakukan apa sahaja yang akaun pengguna saya boleh.**, pada setiap pemasangan dan setiap kemas kini.

4. Gunakan apa yang ditambahnya dari halamannya. Lihat [Apa yang ditambah](https://docs.uavmatrix.com/ms/mavcraft/plugins/#what-it-adds).

Untuk mengurus plugin yang dipasang, buka **App › Plugin**. Di situ anda boleh menghidupkan atau mematikan plugin, mengundur kemas kini, membuangnya, atau mematikan **Semua plugin dimatikan** sekaligus.

Tiada apa yang dipasang atau dikemas kini dengan sendirinya. Kemas kini yang menambah kebenaran akan bertanya semula kepada anda. Kemas kini menunggu sehingga setiap drone dinyahdiarmkan.

## Apa yang ditambah

Halaman plugin mempunyai senarai bernama **Apa yang ditambah**. Setiap item mempunyai butang untuk menggunakannya, jadi anda tidak perlu mencari dalam aplikasi. Butang berfungsi semasa plugin dihidupkan.

| Item | Butang | Apa yang berlaku |
| --- | --- | --- |
| Gajet | **Tambah ke Terbang** atau **Tunjuk** | Menambah gajet ke paparan Terbang, atau memaparkan yang sedia ada di situ. |
| Tema warna | **Guna** | Menukar aplikasi kepada tema itu. Anda juga boleh memilihnya di **App › Rupa › Tema plugin**. |
| Susun atur HUD | **Guna pada HUD** | Menggantikan susun atur HUD anda untuk jenis kenderaan itu. **Set semula** dalam editor susun atur HUD mengembalikan nilai lalai. |
| Lapisan peta | **Tunjuk** atau **Sembunyi** | Memaparkan lapisan pada setiap peta. Anda juga boleh cari lapisan plugin di bawah **Peta › Lapisan plugin**. |
| Senarai semak pra-penerbangan | **Tambah ke pra-penerbangan** | Menambah item ke senarai semak pra-penerbangan anda. Ia menjadi milik anda, jadi ia kekal jika anda membuang plugin. |
| Skrip Lua | **Pasang pada drone** | Menyalin skrip ke pengawal penerbangan (ArduPilot sahaja). Hanya semasa setiap drone dinyahdiarmkan, selepas disahkan. |
| Arahan | **Jalankan** | Menjalankan arahan Ctrl+K. Lihat [Arahan](https://docs.uavmatrix.com/ms/mavcraft/plugins/#commands). |
| Menggantikan paparan | **Guna dan bukannya Terbang** (atau paparan lain) | Lihat [Paparan yang ditunjukkan oleh plugin](https://docs.uavmatrix.com/ms/mavcraft/plugins/#views-shown-by-a-plugin). |
| Nilai | (tiada) | Nilai daripada pemacu peranti. Lihat [Pemacu peranti](https://docs.uavmatrix.com/ms/mavcraft/plugins/#device-drivers). |

### Tema

Tema plugin menukar warna, dan ia juga boleh menukar fon, saiz dan bentuk di seluruh aplikasi. Ia hanya terpakai semasa plugin itu dihidupkan. Dalam mula selamat, apabila plugin dimatikan dan selepas **Semua plugin dimatikan**, aplikasi kembali kepada rupa biasanya.

Semasa tema plugin dihidupkan, [jalur keselamatan](https://docs.uavmatrix.com/ms/mavcraft/plugins/#the-safety-strip) dipaparkan di bahagian bawah tetingkap.

### Arahan

Plugin boleh menambah arahan di tiga tempat:

- **Ctrl+K**, palet arahan;
- **menu klik kanan setiap peta**, dengan tempat yang anda klik;
- **menu kenderaan**, dengan kenderaan itu.

Setiap arahan dipaparkan dengan nama plugin. Arahan tidak boleh melakukan apa-apa yang plugin itu sendiri tidak boleh lakukan: setiap panggilan yang dibuatnya disemak terhadap kebenarannya. Jika arahan memerlukan gajet plugin dan tiada yang dipaparkan, MavCraft memberitahu anda supaya memaparkan gajet dahulu.

Sesetengah plugin menjalankan halaman tanpa tetingkap semasa dihidupkan, jadi arahannya berfungsi tanpa gajet. Itulah kebenaran **Jalan di latar belakang**.

### Cadangan

Plugin boleh mencadangkan perubahan parameter atau misi. Ia tidak pernah menulisnya. Anda mendapat kad yang menyatakan apa yang dicadangkan plugin:

1. Tekan **Semak**. Perubahan dimasukkan ke dalam **Parameter**, atau misi ke dalam **Rancang**, sebagai suntingan belum disimpan yang ditanda dengan nama plugin.
2. Lihat semuanya. Tukar atau buangnya mengikut kehendak anda.
3. Hanya **Tulis** anda menghantar apa-apa ke drone.

Tekan **Tutup** untuk membuang cadangan itu.

### Paparan yang ditunjukkan oleh plugin

Plugin dengan kebenaran **Gantikan paparan terbina dalam** boleh memaparkan halamannya sendiri sebagai ganti Terbang, Rancang, Persediaan, Param atau Alat. Tiada yang berubah sehingga anda menekan **Guna dan bukannya Terbang** (atau paparan yang dinamakannya) di halaman plugin.

Paparan itu kemudian memaparkan bar di bahagian atas: **Ditunjukkan oleh** plugin, dan **Guna paparan terbina dalam**. Satu klik membawa anda kembali, dan MavCraft mengingati pilihan anda untuk paparan itu. [Jalur keselamatan](https://docs.uavmatrix.com/ms/mavcraft/plugins/#the-safety-strip) kekal di bahagian bawah. Tiada apa yang digantikan dalam mula selamat atau semasa plugin dimatikan.

### Pemacu peranti

Pemacu membaca peranti pada port bersiri komputer ini, soket UDP atau sambungan TCP. Di halaman plugin, di bawah **Port peranti**:

1. Pilih port (dan kelajuan untuk port bersiri), atau taip alamat peranti itu.
2. Tekan **Mula**.

Halaman itu memaparkan sama ada ia berjalan, berapa banyak nilai sesaat yang dibacanya, nilainya dan ralat terakhirnya. Nilai nombor juga dipaparkan dalam **Status** di bawah **Nilai pemalam**, dalam pemilih nilai gajet (Nilai pantas, dail, bar) dan dalam peraturan amaran, dinamakan seperti “Distance (Line sensor)”.

Pemacu tidak boleh mengambil port bersiri yang digunakan oleh pautan drone. Jika ia gagal, ia cuba semula tiga kali, kemudian kekal berhenti sehingga anda menekan **Mula**. Pemacu hanya berjalan pada komputer desktop.

## Label

Setiap plugin membawa salah satu label ini.

| Label | Maksud |
| --- | --- |
| **Rasmi** | Dibina oleh UAVmatrix. |
| **Komuniti** | Dibuat oleh orang lain dan disenaraikan dalam pendaftaran melalui pull request. UAVmatrix belum menguji sepenuhnya. Pemasangnya meminta anda menandakan kotak risiko. Uji dalam simulator dahulu. |
| **Disemak** | Plugin komuniti yang versi semasanya telah dibaca oleh penyelenggara. Ia bukan jaminan bahawa selamat digunakan untuk menerbang. |
| **Tidak disahkan** | Dimuatkan dari folder di komputer anda, bukan dari pendaftaran. Lihat [Plugin tidak disahkan](https://docs.uavmatrix.com/ms/mavcraft/plugins/#unverified-plugins). |

Dua label merah memberi amaran tentang apa yang boleh dilakukan plugin:

- **Menerbangkan drone**: ia boleh menghantar arahan penerbangan. Lihat [Menerbangkan drone](https://docs.uavmatrix.com/ms/mavcraft/plugins/#flies-the-drone).
- **Akses penuh kepada komputer ini**: ia menjalankan programnya sendiri. Lihat [Akses penuh](https://docs.uavmatrix.com/ms/mavcraft/plugins/#full-access-to-this-computer).

## Kebenaran

Dialog pemasangan menyenaraikan setiap kebenaran sebelum anda bersetuju. Kemas kini yang menambah satu kebenaran akan bertanya lagi.

| Kebenaran | Dalam dialog | Apa yang dibenarkan plugin lakukan | Risiko |
| --- | --- | --- | --- |
| `telemetry.read` | Baca telemetri | Baca kedudukan, ketinggian, kelajuan, bateri dan mod drone anda, serta nilai pemacu peranti yang berjalan. | Rendah |
| `gadget` | Tambah gajet | Tambah gajet ke paparan Terbang dan simpan tetapannya bersama susun atur anda. | Rendah |
| `notify` | Papar mesej | Papar pop timbul pendek dengan namanya, sehingga 6 setiap minit. | Rendah |
| `storage` | Simpan tetapannya sendiri | Simpan storan kecil di komputer ini, sehingga 256 KB. | Rendah |
| `net` | Capai internet | Ambil alamat https, hanya pada hos yang disenaraikannya. Pek menggunakannya untuk jubin peta. | Sederhana |
| `service` | Jalan di latar belakang | Jalankan halaman tanpa tetingkap semasa plugin dihidupkan. | Sederhana |
| `params.propose` | Cadang perubahan parameter | Baca parameter drone dan cadangkan nilai baharu. Tiada apa yang ditulis sehingga anda menekan Tulis. | Sederhana |
| `mission.propose` | Cadang misi | Baca rancangan dan cadangkan misi. Tiada apa yang dihantar sehingga anda menekan Tulis. | Sederhana |
| `ui.replace` | Gantikan paparan terbina dalam | Papar halamannya sendiri dan bukannya paparan terbina dalam, hanya selepas anda menghidupkannya. | Sederhana |
| `local.server` | Dengar pada komputer ini | Mendengar pada 127.0.0.1, untuk program di komputer ini sahaja. Agent MCP menggunakannya. | Sederhana |
| `device.port` | Guna port peranti | Baca dan tulis port yang anda pilih di halamannya. Tiada drone, fail atau internet. Pemacu sahaja. | Tinggi |
| `vehicle.scripts` | Letak skrip Lua pada drone | Tawarkan skrip Lua yang boleh anda pasang pada pengawal penerbangan, hanya apabila anda menekan Pasang dengan setiap drone dinyahdiarmkan. | Tinggi |
| `flight.command` | Menerbangkan drone | Hantar arahan penerbangan melalui get arahan, hanya kepada drone yang anda benarkan. Dipaparkan dengan lencana merah **Menerbangkan drone**. | Tinggi |
| `system.full` | Akses penuh kepada komputer ini | Jalankan programnya sendiri dengan hak akaun pengguna anda. MavCraft tidak boleh mengehadkan apa yang dilakukannya. | Penuh (melebihi tinggi) |

Tiada kebenaran untuk mesej MAVLink mentah, ARM di luar get arahan, menulis parameter tanpa anda, pautan data atau fail. Port pemacu ialah port yang anda pilih, bukan pautan drone.

## Menerbangkan drone

Plugin dengan kebenaran `flight.command` membawa lencana merah **Menerbangkan drone** pada senaraiannya, dalam dialog pemasangannya dan dalam senarai plugin. Dialog pemasangannya meminta tandaan tambahan.

- **Hanya melalui get arahan.** Plugin menghantar permintaan bertaip, seperti berlepas, pergi ke, orbit, pulang atau mendarat. MavCraft menyemak setiap satu dengan jenis drone, keadaannya dan had anda, dan penyelianya memantau tugas itu. Plugin tidak pernah menghantar arahan terus ke drone.
- **Tiada apa terbang sehingga anda benarkan.** Memasang tidak memberi apa-apa kebenaran. Di halaman plugin, di bawah **Akses terbang**, pilih untuk setiap drone: **Tidak (lihat sahaja)**, **Tanya setiap tugas** (setiap tugas menunggu anda meluluskannya dalam bar atas) atau **Tanpa bertanya**. Pilih **Sesi ini** atau **Sentiasa**.
- **Hentikannya pada bila-bila masa.** **Tarik balik** (setiap drone, atau **Tarik balik semua**) menghentikan tugas plugin serta-merta; drone menahan kedudukan. **Henti** dalam bar atas atau dalam jalur keselamatan melakukan perkara yang sama. Mematikan plugin, membuangnya, mengemas kininya dan **Semua plugin dimatikan** juga menghentikan tugasnya.
- **Anda sentiasa mengambil alih.** Jika anda menukar mod, menggerakkan kayu kawalan atau menekan Return, tugas melepaskan drone itu serta-merta.
- **Simulator sahaja.** Dalam versi ini setiap drone sebenar ditolak, walau apa pun yang anda benarkan. Plugin yang tidak disahkan hanya boleh menerbangkan simulator.

Had yang mesti dipatuhi plugin, seperti ketinggian tertinggi dan jarak terjauh, ialah had di bawah **App › Plugin › Had untuk plugin yang menerbangkan**. Ia terpakai kepada setiap plugin yang menerbangkan, termasuk Agent MCP. Setiap permintaan, penolakan dan arahan ditulis ke `plugin-flight-audit.jsonl` dalam folder log.

Untuk Agent MCP, lihat [Kawalan ejen (MCP)](https://docs.uavmatrix.com/ms/mavcraft/plugins/agent-control/).

## Akses penuh kepada komputer ini

Plugin akses penuh menjalankan programnya sendiri di komputer anda, dengan hak akaun pengguna anda. Ia boleh membaca, menukar dan menghantar fail anda, menggunakan rangkaian dan peranti, dan melakukan apa sahaja yang boleh anda lakukan. MavCraft tidak dapat meletakkannya dalam sandbox. Sebab itu:

- ia membawa label merah terbesar, **Akses penuh kepada komputer ini**, pada kadnya, halamannya dan dalam **App › Plugin**;
- dialog pemasangan meminta anda menandakan **Saya faham program ini boleh melakukan apa sahaja yang akaun pengguna saya boleh.**, pada setiap pemasangan dan setiap kemas kini;
- dalam pendaftaran ia mesti **sumber terbuka**, programnya **dibina daripada sumber oleh pendaftaran**, dan **setiap versi disemak** oleh penyelenggara. MavCraft enggan memasang yang tidak disemak;
- MavCraft menyemak bahawa program itu ialah yang ditandatangani pendaftaran sebelum setiap permulaan. Jika ia telah diubah, ia tidak akan bermula.

Arahan penerbangannya tetap hanya melalui get arahan, kepada drone yang anda benarkan.

Di halaman plugin, di bawah **Program**, anda melihat sama ada ia berjalan, berapa kerap ia dimulakan semula selepas ranap, dan log programnya. **Henti** menahannya sehingga anda menekan **Mula**. Jika ia ranap tiga kali berturut-turut, ia kekal berhenti sehingga anda menekan **Mula**.

Ia tidak pernah berjalan dalam mula selamat. **Semua plugin dimatikan**, mematikannya, membuang, mengemas kini atau mengundurnya, sekatan daripada pendaftaran dan menutup MavCraft menghentikannya dan apa sahaja yang dimulakannya. Plugin akses penuh hanya berjalan pada komputer desktop.

Pasang hanya apabila anda mempercayai penciptanya dan memerlukan apa yang dilakukannya.

## Jalur keselamatan

Semasa tema plugin dihidupkan, paparan ditunjukkan oleh plugin, atau plugin menerbang, MavCraft mengekalkan jalur nipis di bahagian bawah tetingkap. Tiada plugin boleh menutup atau menggayakannya semula. Ia memaparkan:

- berapa banyak drone yang diarmkan;
- amaran kritikal atau failsafe terbaharu;
- plugin mana yang sedang menerbang, dengan **Henti**;
- **Guna paparan terbina dalam** apabila plugin menunjukkan paparan;
- **Semua plugin dimatikan**, yang meminta anda mengesahkan dalam jalur itu sendiri.

## Tandatangan dan semakan

Plugin dari pendaftaran disemak sebelum dipasang.

- **Senarai bertandatangan.** Pendaftaran menerbitkan senarai plugin (`index.json`) dengan tandatangan Ed25519. MavCraft membawa kunci awam pendaftaran. Senarai yang tidak disahkan oleh mana-mana kunci itu ditolak, termasuk salinan simpanan.
- **Semakan pakej.** Pakej yang dimuat turun mesti sepadan dengan saiz dan hash SHA-256 yang dinyatakan dalam senarai bertandatangan. Jika tidak, MavCraft tidak menyahmampatkannya.
- **Semakan fail.** Senarai bertandatangan juga menyimpan SHA-256 setiap fail dalam pakej. Selepas dinyahmampat, tiada yang boleh hilang, berubah atau berlebihan. Plugin akses penuh tidak boleh dipasang tanpa senarai ini.
- **Semakan manifes.** `plugin.toml` pakej mesti sepadan tepat dengan entri bertandatangan, termasuk kebenarannya, hos yang boleh dicapainya dan gajetnya.
- **Nyahmampat selamat.** Fail dinyahmampat ke dalam folder baharu. Laluan yang akan keluar dari folder itu, dan pautan, ditolak.
- **Senarai sekatan.** Pendaftaran boleh menyekat plugin. MavCraft kemudian mematikannya: plugin yang boleh menerbang dihentikan serta-merta, dan yang lain pada nyahdiarmkan yang seterusnya. Plugin yang disekat tidak boleh dihidupkan semula.

Plugin yang dimuatkan dari folder tidak ditandatangani oleh pendaftaran, jadi ia sentiasa **Tidak disahkan**.

## Plugin tidak disahkan

Plugin yang dimuatkan dari folder di komputer anda hanya berjalan dengan simulator, demo atau main semula log. Untuk membenarkannya berjalan dengan drone sebenar, hidupkan **Plugin tidak disahkan pada drone sebenar** dalam **App › Plugin**. Matikannya semula apabila anda tidak lagi memerlukannya.

Dua perkara tidak pernah berubah dengan suis itu:

- Plugin yang tidak disahkan hanya boleh menerbangkan simulator.
- Program plugin akses penuh yang tidak disahkan hanya bermula apabila anda menghidupkan **Jalankan plugin akses penuh yang tidak disahkan** dalam **App › Plugin**, dan tidak pernah semasa drone sebenar disambungkan. Suis itu untuk pembangun plugin.

## Sandbox

Kod plugin tidak berjalan dalam tetingkap utama MavCraft.

- Halaman plugin UI dipaparkan dalam bingkai sandbox. Ia tiada kuki, tiada storan tempatan, tiada akses kepada bahagian dalam aplikasi dan tiada akses kepada tetingkap MavCraft.
- Ia hanya boleh memuatkan failnya sendiri. Ia tidak boleh membuka sambungan rangkaian atau bingkai sendiri.
- Setiap panggilan ke MavCraft melalui broker, yang menyemaknya terhadap kebenaran yang anda setujui. Plugin yang dimatikan tidak mendapat apa-apa.
- Akses rangkaian hanya melalui MavCraft, hanya kepada hos yang disenaraikan plugin, melalui https.
- Pemacu peranti berjalan dalam penterjemah di dalam MavCraft dengan had CPU dan memori. Ia hanya mendapat portnya.

## Mula selamat

Untuk menjalankan MavCraft dengan setiap plugin dimatikan, mulakannya dengan pilihan `--no-plugins`. Anda juga boleh menekan **App › Plugin › Semua plugin dimatikan** semasa MavCraft berjalan. Tiada apa yang berjalan sehingga anda menghidupkan semula plugin: tiada gajet, tema, paparan yang digantikan, pemacu, program atau tugas penerbangan. Halaman Plugin memaparkan notis apabila MavCraft dimulakan dalam mod selamat.

## Amalan baik

- Pasang hanya yang anda perlukan, dan baca kebenaran sebelum anda bersetuju.
- Utamakan pek atau plugin yang disemak apabila ada pilihan.
- Uji plugin komuniti atau yang tidak disahkan dalam simulator atau demo dahulu.
- Kekalkan **Plugin tidak disahkan pada drone sebenar** dan **Jalankan plugin akses penuh yang tidak disahkan** dimatikan melainkan ada sebab untuk menghidupkannya.
- Laporkan plugin yang berbahaya kepada [pendaftaran plugin](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Contoh plugin

[Pendaftaran plugin](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) mempunyai contoh bagi setiap jenis. Muatkan satu dengan **Plugin › Muatkan daripada folder…** untuk melihat apa yang dilakukannya.

| Contoh | Memaparkan |
| --- | --- |
| Pemantauan hujan | Gajet dengan ramalan hujan dan amaran. Lihat [Pemantauan hujan](https://docs.uavmatrix.com/ms/mavcraft/plugins/rain-watch/). |
| Pek lapangan | Tema, susun atur HUD, lapisan peta, senarai semak dan skrip Lua. |
| Arahan pantas | Arahan dalam Ctrl+K dan menu peta dan kenderaan, dengan cadangan parameter dan misi. |
| Kokpit ringkas | Kokpit nombor besar yang boleh anda guna dan bukannya paparan Terbang. |
| Orbit di sini | Plugin menerbang: mengorbitkan simulator di sekitar kedudukannya. |
| Sensor garisan | Pemacu peranti untuk penderia jarak bersiri. |
| Hello (akses penuh) | Program akses penuh yang memaparkan pop timbul apabila drone naik melebihi 10 m. |

## Halaman dalam bahagian ini

- [Kawalan ejen (MCP)](https://docs.uavmatrix.com/ms/mavcraft/plugins/agent-control/): plugin Agent MCP, yang membolehkan ejen AI menerbangkan simulator.
- [Pemantauan hujan](https://docs.uavmatrix.com/ms/mavcraft/plugins/rain-watch/): contoh plugin rasmi.
- [Bina plugin](https://docs.uavmatrix.com/ms/mavcraft/plugins/developers/): cara menulis plugin bagi setiap jenis, mengujinya, dan menyenaraikannya dalam pendaftaran.

Source: https://docs.uavmatrix.com/ms/mavcraft/plugins/
