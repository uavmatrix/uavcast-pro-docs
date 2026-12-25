# Pembantu AI

> Cara pembantu AI pilihan MavCraft GCS berfungsi: jawapan cara buat dengan pautan ke halaman yang betul, diagnosis masalah ARM dan nahas daripada log penerbangan, parameter, mod penerbangan dan draf misi, kunci API sendiri, dan sebab ia tidak pernah menghantar apa-apa ke pengawal penerbangan.

Pembantu AI menjawab soalan tentang MavCraft GCS dan kenderaan anda dalam bahasa biasa. Tanya "bagaimana saya buat butang alat kawalan tukar mod penerbangan?", "tetapkan baud serial0 kepada 57600", "kenapa ia tidak di-ARM?", "kenapa ia terhempas pada penerbangan terakhir?" atau "buat tinjauan kawasan di peta pada 60 m", dan ia akan mencari jawapannya, membaca kesihatan kenderaan dan log penerbangan, menunjuk anda ke halaman yang betul dengan butang, mencadangkan perubahan atau mendraf misi.

Pembantu ini **dimatikan secara lalai**. Anda menghidupkannya, memilih pembekal AI dan memasukkan kunci API sendiri. Tiada apa-apa dihantar kepada pembekal semasa ia dimatikan.

> **Ia tidak pernah menghantar arahan ke pengawal penerbangan**
>
> Pembantu ini hanya boleh membaca dan mencadangkan. Perubahan parameter yang dicadangkan masuk ke halaman Params sebagai suntingan belum disimpan, dan hanya sampai ke kenderaan apabila **anda** menekan **Tulis** di situ, sama seperti perubahan yang anda taip sendiri. Misi yang didraf masuk ke paparan Rancang sebagai suntingan belum disimpan, dan hanya sampai ke kenderaan apabila **anda** menekan **Tulis** di situ. Pembantu tidak boleh ARM, menukar mod, menulis parameter, memuat naik misi atau menghantar mana-mana arahan lain.

![Laci Pembantu mencadangkan nilai SERIAL0_BAUD baharu pada paparan Terbang](https://docs.uavmatrix.com/ms/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Hidupkan

1. Buka laci **Pembantu**: tab bintang di tepi kanan bawah paparan Terbang. Sehingga kunci disimpan, ia dibuka pada tab **Tetapan**. (**Aplikasi** › **Pembantu AI** juga ada butang yang membawa anda ke sana.)

2. Pilih **Pembekal**:

   - **Anthropic** untuk model Claude. Cipta kunci di [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** untuk model GPT. Cipta kunci di [platform.openai.com](https://platform.openai.com/api-keys).
   - **Pelayan sendiri** untuk mana-mana pelayan serasi OpenAI, seperti Ollama, LM Studio atau vLLM, pada komputer anda atau rangkaian anda.

3. Semak **Model**. MavCraft mengisi nilai lalai untuk setiap pembekal. **Uji sambungan** memuatkan model yang boleh digunakan oleh kunci anda, supaya anda boleh pilih yang lain daripada senarai.

4. Tampal **kunci API** anda dan tekan **Simpan kunci**. Menyimpan kunci menghidupkan **Pembantu**. Pelayan tempatan selalunya tidak perlu kunci: tetapkan **Pembantu** kepada **Hidup** sendiri.

5. Untuk **Pelayan sendiri**, masukkan **URL pelayan**, contohnya `http://localhost:11434/v1` untuk Ollama.

6. Tekan **Uji sambungan** untuk memeriksa sama ada kunci dan URL berfungsi.

Sebaik sahaja kunci disimpan, laci bertukar ke tab **Sembang** dan anda boleh mula bertanya. Tukar antara **Sembang** dan **Tetapan** di bahagian atas laci pada bila-bila masa. Tekan **Ctrl+K** (**Cmd+K** pada macOS) dan taip "pembantu" atau "kunci API" untuk membukanya dari mana-mana sahaja.

![Tab Tetapan laci Pembantu, dengan nota keselamatan di bahagian atas](https://docs.uavmatrix.com/ms/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Kunci API anda

Kunci itu milik anda dan pembekal akan mengenakan bayaran untuk apa yang anda tanya. MavCraft menyimpan kunci dalam rantai kunci sistem anda: Windows Credential Manager, Keychain macOS atau Linux Secret Service. Jika tiada rantai kunci, kunci hanya disimpan sehingga anda menutup MavCraft, dan tetapan akan memberitahu anda. Tekan **Buang kunci** (tanda **×** di sebelahnya) untuk memadamkannya.

Kunci hanya dihantar kepada pembekal yang anda pilih, dan hanya apabila anda bertanya soalan.

## Tanya soalan

Taip dalam kotak di bahagian bawah laci dan tekan **Enter**. **Shift+Enter** menambah baris baharu. Contoh di bawah perbualan kosong ialah permulaan yang baik.

Semasa ia berfungsi, pembantu mencari maklumat dalam MavCraft: setiap halaman, laci, gajet dan alat Rancang serta cara setiap satu digunakan, mod penerbangan kenderaan anda sendiri, nama parameter dan dokumentasinya, port serial, mesej kenderaan terkini dan tempat setiap tetapan. Di bawah setiap jawapan, **Dilihat** menyenaraikan apa yang ia semak. Tekan **Henti** untuk membatalkan, dan **Perbualan baharu** untuk mula semula.

Pembantu menjawab dalam bahasa yang anda tulis. Ia tahu nama parameter ArduPilot dan PX4, termasuk yang ArduPilot 4.7 namakan semula, serta parameter yang MavCraft tahu pada pengawal penerbangan ACFLY.

### Bagaimana saya...?

Tanya di mana sesuatu terletak atau cara melakukannya, dan jawapan memberi laluan dan langkah, contohnya **Persediaan › Radio › Alat kawalan** dengan cara memberi butang tindakan **Mod**. Butang di bawah jawapan, seperti **Buka Persediaan › Radio › Alat kawalan**, membawa anda ke sana.

### Mod penerbangan

Mod berbeza antara autopilot: ArduPilot ada **Loiter** dan, pada kapal terbang, **Jelajah**, manakala PX4 dan ACFLY ada **Kedudukan**. Pembantu membaca senarai mod kenderaan anda sendiri. Jika anda minta mod yang kenderaan anda tidak ada, seperti **Jelajah** pada multikopter, ia memberitahu anda dan menamakan mod yang paling hampir daripada senarainya sendiri.

## Perubahan yang dicadangkan

Apabila jawapan itu ialah perubahan, pembantu menunjukkannya sebagai kad bertanda **Perubahan yang dicadangkan · belum dihantar**:

- parameter, nilai semasanya dan nilai yang dicadangkan, dengan maksud setiap nilai
- unitnya, dan **Perlu mulakan semula** apabila kenderaan hanya menggunakan nilai baharu selepas but semula
- sebab ia mencadangkan perubahan itu
- amaran apabila ia penting: kenderaan diarmkan, nilai itu hasil penentukuran, port itu port USB, atau perubahan itu akan mematikan MAVLink pada port yang anda sambung melaluinya

MavCraft menyemak setiap cadangan sebelum ia menunjukkan kad. Parameter mesti wujud pada kenderaan anda, tidak boleh hanya-baca, dan nilainya mesti dalam julat serta salah satu pilihan yang dibenarkan. Contohnya, ArduPilot tidak ada kadar baud 57000, jadi pembantu mencadangkan 57600 (disimpan sebagai `57`) dan memberitahu sebabnya.

### Semak dan tulis

Tekan **Semak dalam Params** pada kad itu. MavCraft membuka halaman Params yang ditapis kepada parameter itu, dengan nilai yang dicadangkan sebagai suntingan belum disimpan yang ditanda **daripada pembantu**.

![Halaman Params dengan nilai yang dicadangkan sebagai suntingan belum disimpan, ditanda daripada pembantu, dan butang Tulis](https://docs.uavmatrix.com/ms/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Semak nilai itu, kemudian tekan **Tulis** untuk menghantarnya ke kenderaan. Tekan **×** pada nilai untuk membuangnya. Tiada apa ditulis sehingga anda menekan **Tulis**. **Tutup** pada kad itu mengabaikan cadangan.

### Tetapan MavCraft

Sesetengah permintaan adalah tentang MavCraft itu sendiri, bukan kenderaan: "alihkan amaran ke bahagian atas tetingkap", "tunjuk ketinggian dalam kaki", "peta satelit", "besarkan teks". Pembantu tahu tetapan MavCraft, nilai semasanya dan setiap pilihan mengikut nama yang dipaparkan oleh aplikasi, dan menukarnya untuk anda pada komputer ini:

- Tetapan harian (kedudukan dan saiz teks pop timbul, unit, tema, bahasa, saiz antara muka, peta, video, tetapan lalai perancangan dan sebagainya) berubah serta-merta. Kad itu menunjukkan **Diubah**, dengan **Buat asal** untuk mengembalikannya dan **Tunjuk** untuk membuka laci pada tetapan itu.
- Tetapan yang menentukan sama ada anda nampak atau dengar amaran (amaran suara, nada amaran, pop timbul mana yang muncul, dan tahap amaran bateri serta pautan) menunggu anda: kad itu menunjukkan **Guna**, dan tiada apa berubah sehingga anda menekannya. **Buat asal** berfungsi di situ juga.

Tetapan yang pembantu tidak boleh tukar, seperti kunci peta atau alamat sambungan, mendapat butang yang membuka laci tempat tetapan itu berada dan menunjuk kepadanya. Tiada satu pun tetapan ini sampai ke kenderaan.

## Diagnosis masalah

Tanya pembantu apa yang salah, contohnya:

- "Kenapa ia tidak di-ARM?"
- "Kenapa ia terhempas pada penerbangan terakhir?"
- "Kenapa ia masuk RTL?"
- "Adakah getaran pada penerbangan terakhir saya terlalu tinggi?"
- "Ia berpusing-pusing dalam Loiter, apa yang perlu saya semak?"

Pembantu menjawab berdasarkan bukti, bukan tekaan. Ia menamakan masa, nilai dan mesej yang dijumpainya, menerangkan maksudnya, dan mencadangkan langkah seterusnya dengan butang ke halaman yang betul. Apabila bukti tidak mencukupi, ia memberitahu anda dan menyatakan apa yang perlu disemak.

### Apa yang dilihatnya

- **Kesihatan kenderaan:** semakan ARM dan sensor yang sama seperti senarai Preflight dan bar atas, serta mesej PreArm terkini, untuk setiap kenderaan yang bersambung.
- **Log penerbangan:** fail `.bin` dan `.ulg` pada halaman **Log**, dan log yang dibuka dalam **Semakan log**. Ia membaca ringkasan penerbangan dahulu (mod, ralat, failsafe, peristiwa, getaran, bateri, GPS, EKF, output motor, cara penerbangan tamat), kemudian melihat lebih dekat pada saat yang penting, contohnya beberapa saat sebelum nahas. Log telemetri `.tlog` hanya ada apa yang dihantar melalui pautan, jadi ia boleh memberitahu kurang.
- **Log aplikasi:** log terkini MavCraft sendiri, untuk masalah pautan, video dan sambungan.
- **Parameter yang diubah:** parameter yang berbeza daripada nilai lalainya, dengan nilai penentukuran diasingkan.
- **Panduan penyelesaian masalah** untuk masalah biasa (ARM, kompas, GPS, EKF, getaran, nahas, failsafe, bateri, kuasa, motor, penalaan, radio, pautan, video, misi), dengan parameter dan halaman yang membetulkannya.

Untuk membiarkannya membaca log penerbangan yang masih berada pada kenderaan, muat turunnya dahulu: buka **Log**, kemudian **Pada kenderaan**, dan muat turun penerbangan itu. Pembantu hanya membaca log pada komputer ini.

Kedudukan dalam log (latitud dan longitud) tidak pernah dihantar kepada pembekal. Pembekal hanya menerima peristiwa, ralat dan bacaan seperti ketinggian, kelajuan, sikap, getaran dan bateri.

## Lukis draf misi

Minta titik laluan atau tinjauan, contohnya:

- "Buat tinjauan kawasan di peta pada 60 m"
- "Tambah 6 titik laluan dalam bulatan 40 m di sekeliling home"
- "Terbang koridor di sepanjang jalan ini, lebar 50 m"

Pembantu tidak dapat melihat peta. Ia meletakkan misi di tengah paparan Rancang (atau di sekeliling home, atau pada koordinat yang anda beri), dan membina tinjauan dengan alat tinjauan yang sama seperti paparan Rancang. Kad bertanda **Misi draf · belum dihantar** menunjukkan bilangan baris, jarak, masa penerbangan, ketinggian dan gambar, dan memberi amaran tentang ruang udara yang dilalui laluan atau tentang lapangan terbang berdekatan, daripada semakan yang sama seperti bar alat Rancang.

Tekan **Letak dalam Plan**. Baris akan muncul dalam paparan Rancang sebagai suntingan belum disimpan. Tinjauan kekal boleh disunting: seret sudutnya ke atas kawasan sebenar dan tekan **Kemas kini** dalam panel tinjauan. Semak misi itu, kemudian tekan **Tulis** untuk menghantarnya ke kenderaan.

## Apa yang boleh dibaca

Di bawah **Apa yang boleh dibaca** pada tab **Tetapan** pembantu, anda memilih apa yang MavCraft boleh kongsi dengan pembekal:

| Item | Lalai | Apa yang dikongsi |
| --- | --- | --- |
| Jenis kenderaan, perisian tegar dan parameter | Hidup | Nama parameter, nilai dan dokumentasinya, port serial |
| Tetapan MavCraft GCS | Hidup | Peta, video, unit, pop timbul, amaran dan tetapan aplikasi lain dengan nilai semasa, dan laci tempat setiap satu berada. Mati juga menghentikan pembantu daripada mengubahnya |
| Mesej kenderaan, sebab PreArm dan kesihatan | Hidup | Teks status terkini dan semakan ARM serta sensor, supaya ia boleh menerangkan kegagalan PreArm |
| Log penerbangan dan log aplikasi | Hidup | Peristiwa, ralat dan bacaan daripada log penerbangan pada komputer ini (tidak pernah kedudukan), dan log aplikasi MavCraft terkini |
| Misi yang sedang disunting dan kawasan peta | Hidup | Titik laluan, home dan pusat peta, supaya ia boleh mendraf misi |
| Telemetri dan kedudukan langsung | Mati | Mod, sikap, kelajuan, ketinggian, kedudukan, GPS, bateri dan kualiti pautan |

Pembantu hanya melihat apa yang ditandakan. Ia mendapat salinan nilai apabila anda bertanya, bukan sambungan langsung ke kenderaan. Soalan anda dan nilai yang dikongsi pergi kepada pembekal yang anda pilih, di bawah dasar privasi pembekal itu. Dengan **Pelayan sendiri**, tiada apa keluar dari rangkaian anda.

## Cara MavCraft menghalang pembantu daripada menerbangkan dron anda

Peraturan bahawa pembantu tidak pernah menghantar apa-apa ke pengawal penerbangan dibina ke dalam MavCraft, bukan dibiarkan kepada model AI:

- Pembantu ada dua jenis alat: alat yang **membaca** salinan keadaan MavCraft, dan alat yang **mencadangkan** perubahan sebagai kad. Satu-satunya perkara yang boleh ia ubah sendiri ialah tetapan MavCraft sendiri pada komputer ini, disenaraikan satu demi satu, dengan Buat asal untuk setiap satu. Tiada alat yang menulis parameter, memuat naik misi atau menghantar arahan.
- Bahagian MavCraft yang bercakap dengan pembekal AI tidak mempunyai akses kepada pautan kenderaan.
- Parameter yang dicadangkan hanya menjadi suntingan belum disimpan pada halaman Params apabila anda menekan **Semak dalam Params**. Menulisnya masih memerlukan tekanan anda pada **Tulis**, dengan semakan yang sama seperti mana-mana perubahan parameter lain. Misi yang didraf berfungsi dengan cara yang sama pada paparan Rancang.
- Ujian automatik menyemak setiap keluaran bahawa tiada kod pembantu dapat mencapai bahagian MavCraft yang menghantar ke kenderaan.

Walau bagaimanapun, jawapan AI boleh salah. Baca setiap cadangan sebelum anda menulisnya, terutamanya untuk failsafe, port serial dan nilai penentukuran, dan uji perubahan di atas tanah.

## Penyelesaian masalah

- **Tiada kunci disimpan:** tampal kunci anda pada tab **Tetapan** pembantu dan tekan **Simpan kunci**.
- **Kunci ditolak:** semak bahawa anda menyalin keseluruhan kunci dan ia milik pembekal yang anda pilih.
- **Model tidak dijumpai:** tekan **Uji sambungan** dan pilih model daripada senarai.
- **Had kadar atau kredit habis:** tunggu sebentar, atau semak halaman bil pembekal anda.
- **Ia tidak dapat mencari log saya:** muat turun penerbangan daripada kenderaan pada **Log** › **Pada kenderaan**, atau buka dalam **Semakan log**, kemudian tanya semula.
- **Pelayan sendiri tidak menjawab:** semak URL pelayan, termasuk `/v1` di hujungnya, dan pastikan pelayan itu berjalan dan boleh dicapai dari komputer ini.

Source: https://docs.uavmatrix.com/ms/mavcraft/ai-assistant/
