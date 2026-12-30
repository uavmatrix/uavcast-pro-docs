# Asisten AI

> Cara kerja asisten AI MavCraft GCS yang opsional: jawaban cara dengan tombol ke halaman yang tepat, diagnosis masalah arming dan kecelakaan dari log penerbangan, parameter, mode terbang, dan draf misi, memakai kunci API Anda sendiri, serta alasan asisten tidak pernah mengirim apa pun ke flight controller.

Asisten AI menjawab pertanyaan tentang MavCraft GCS dan kendaraan Anda dengan bahasa sehari-hari. Tanyakan “bagaimana cara membuat tombol joystick mengganti mode terbang?”, “atur baud serial0 ke 57600”, “kenapa tidak mau di-arm?”, “kenapa jatuh di penerbangan terakhir?”, atau “survei lapangan di peta pada 60 m”. Asisten akan mencari jawabannya, membaca kesehatan dan log penerbangan kendaraan, menunjukkan halaman yang tepat dengan tombol, menyarankan perubahan, atau membuat draf misi.

Asisten **mati secara default**. Anda yang menyalakannya, memilih penyedia AI, dan memasukkan kunci API Anda sendiri. Tidak ada yang dikirim ke penyedia selama asisten mati.

> **Asisten tidak pernah mengirim perintah ke flight controller**
>
> Asisten hanya bisa membaca dan menyarankan. Perubahan parameter yang disarankan masuk ke halaman Params sebagai edit yang belum disimpan, dan baru sampai ke kendaraan saat **Anda** menekan **Tulis** di sana, sama seperti perubahan yang Anda ketik sendiri. Misi konsep masuk ke tampilan Rencana sebagai edit yang belum disimpan, dan baru sampai ke kendaraan saat **Anda** menekan **Tulis** di sana. Asisten tidak bisa meng-arm, mengganti mode, menulis parameter, mengunggah misi, atau mengirim perintah lain apa pun.

![Panel samping Asisten yang menyarankan nilai SERIAL0_BAUD baru di tampilan Terbang](https://docs.uavmatrix.com/id/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Nyalakan

1. Buka panel samping **Asisten**: tab berikon kilau di bagian bawah tepi kanan tampilan Terbang. Sampai kunci disimpan, panel ini terbuka di tab **Pengaturan**. (**Aplikasi** › **Asisten AI** juga punya tombol yang membawa Anda ke sana.)

2. Pilih **Penyedia**:

   - **Anthropic** untuk model Claude. Buat kunci di [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** untuk model GPT. Buat kunci di [platform.openai.com](https://platform.openai.com/api-keys).
   - **Server sendiri** untuk server apa pun yang kompatibel dengan OpenAI, seperti Ollama, LM Studio, atau vLLM, di komputer atau jaringan Anda.

3. Periksa **Model**. MavCraft mengisi nilai bawaan untuk setiap penyedia. **Uji koneksi** memuat model yang bisa dipakai kunci Anda, sehingga Anda bisa memilih model lain dari daftar.

4. Tempel **Kunci API** Anda dan tekan **Simpan kunci**. Menyimpan kunci akan menyalakan **Asisten**. Server lokal sering tidak butuh kunci: atur **Asisten** ke **Aktif** sendiri.

5. Untuk **Server sendiri**, masukkan **URL server**, misalnya `http://localhost:11434/v1` untuk Ollama.

6. Tekan **Uji koneksi** untuk memastikan kunci dan URL berfungsi.

Setelah kunci disimpan, panel beralih ke tab **Obrolan**, dan Anda bisa mulai bertanya. Berpindah antara **Obrolan** dan **Pengaturan** bisa dilakukan di bagian atas panel kapan saja. Tekan **Ctrl+K** (**Cmd+K** di macOS) dan ketik “asisten” atau “kunci API” untuk membukanya dari mana saja.

![Tab Pengaturan panel Asisten, dengan catatan keselamatan di bagian atas](https://docs.uavmatrix.com/id/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Kunci API Anda

Kunci itu milik Anda, dan penyedia menagih Anda untuk apa yang Anda tanyakan. MavCraft menyimpannya di keychain sistem Anda: Windows Credential Manager, Keychain di macOS, atau Linux Secret Service. Jika tidak ada keychain, kunci hanya disimpan sampai Anda menutup MavCraft, dan pengaturan akan memberi tahu hal itu. Tekan **Hapus kunci** (tanda **×** di sebelahnya) untuk menghapusnya.

Kunci hanya dikirim ke penyedia yang Anda pilih, dan hanya saat Anda mengajukan pertanyaan.

## Ajukan pertanyaan

Ketik di kotak di bagian bawah panel lalu tekan **Enter**. **Shift+Enter** menambahkan baris baru. Contoh di bawah percakapan yang masih kosong adalah awal yang baik.

Selama bekerja, asisten mencari informasi di MavCraft: setiap halaman, panel, dan alat Rencana beserta cara masing-masing dipakai, mode terbang kendaraan Anda sendiri, nama parameter dan dokumentasinya, port serial, pesan kendaraan terbaru, dan tempat setiap pengaturan berada. Di bawah setiap jawaban, **Dilihat** mencantumkan apa yang diperiksa. Tekan **Berhenti** untuk membatalkan, dan **Percakapan baru** untuk memulai lagi.

Asisten menjawab dalam bahasa yang Anda tulis. Asisten mengenal nama parameter ArduPilot dan PX4, termasuk yang diganti namanya di ArduPilot 4.7, serta parameter yang dikenal MavCraft pada flight controller ACFLY.

### Bagaimana caranya...?

Tanyakan di mana sesuatu berada atau cara melakukannya, dan jawabannya memberi jalur serta langkah-langkahnya, misalnya **Setup › Radio › Joystick** beserta cara memberi tombol aksi **Mode**. Tombol di bawah jawaban, seperti **Buka Setup › Radio › Joystick**, akan membawa Anda ke sana.

### Mode terbang

Mode berbeda antar autopilot: ArduPilot punya **Loiter** dan, pada pesawat, **Cruise**, sedangkan PX4 dan ACFLY punya **Posisi**. Asisten membaca daftar mode milik kendaraan Anda sendiri. Jika Anda meminta mode yang tidak dimiliki kendaraan Anda, seperti Cruise pada multikopter, asisten akan memberi tahu dan menyebut mode terdekat dari daftarnya sendiri.

## Perubahan yang disarankan

Jika jawabannya berupa perubahan, asisten menampilkannya sebagai kartu bertanda **Saran perubahan · belum dikirim**:

- parameternya, nilai saat ini, dan nilai yang disarankan, beserta arti masing-masing nilai
- satuannya, dan **Perlu reboot** jika kendaraan hanya memakai nilai baru setelah reboot
- alasan perubahan itu disarankan
- peringatan jika penting: kendaraan sedang di-arm, nilainya hasil kalibrasi, portnya adalah port USB, atau perubahan itu akan mematikan MAVLink di port tempat Anda terhubung

MavCraft memeriksa setiap saran sebelum menampilkan kartunya. Parameter harus ada di kendaraan Anda, tidak boleh hanya-baca, dan nilainya harus berada dalam rentang serta salah satu pilihan yang diizinkan. Misalnya, ArduPilot tidak punya baud rate 57000, jadi asisten menyarankan 57600 (disimpan sebagai `57`) dan menjelaskan alasannya.

### Tinjau dan tulis

Tekan **Tinjau di Params** pada kartu. MavCraft membuka halaman Params yang difilter ke parameter itu, dengan nilai yang disarankan sebagai edit yang belum disimpan dan bertanda **dari asisten**.

![Halaman Params dengan nilai yang disarankan sebagai edit yang belum disimpan, bertanda dari asisten, dan tombol Tulis](https://docs.uavmatrix.com/id/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Periksa nilainya, lalu tekan **Tulis** untuk mengirimnya ke kendaraan. Tekan **×** di nilai itu untuk membuangnya. Tidak ada yang ditulis sebelum Anda menekan **Tulis**. **Tutup** pada kartu mengabaikan saran itu.

### Pengaturan MavCraft

Beberapa permintaan menyangkut MavCraft sendiri, bukan kendaraan: “pindahkan alarm ke atas jendela”, “tampilkan ketinggian dalam kaki”, “peta satelit”, atau “perbesar teksnya”. Asisten mengenal pengaturan MavCraft, nilai saat ini, dan setiap pilihan dengan nama yang ditampilkan aplikasi. Ia mengubahnya untuk Anda di komputer ini:

- Pengaturan sehari-hari (posisi dan ukuran teks pop-up, satuan, tema, bahasa, ukuran antarmuka, peta, video, default perencanaan, dan lainnya) langsung berubah. Kartu menampilkan **Diubah**, dengan **Urungkan** untuk mengembalikannya dan **Tampilkan** untuk membuka panel di pengaturan itu.
- Pengaturan yang menentukan apakah Anda melihat atau mendengar peringatan (peringatan suara, nada peringatan, pop-up mana yang muncul, serta tingkat peringatan baterai dan link) menunggu Anda. Kartu menampilkan **Terapkan**, dan tidak ada yang berubah sampai Anda menekannya. **Urungkan** juga berfungsi di sana.

Pengaturan yang tidak bisa diubah asisten, seperti kunci peta atau alamat koneksi, mendapat tombol yang membuka panel tempat pengaturan itu berada dan menunjuknya. Tidak satu pun pengaturan ini sampai ke kendaraan.

## Diagnosis masalah

Tanyakan kepada asisten apa yang salah, misalnya:

- “Kenapa tidak mau di-arm?”
- “Kenapa jatuh di penerbangan terakhir?”
- “Kenapa masuk ke RTL?”
- “Apakah getaran di penerbangan terakhir saya terlalu tinggi?”
- “Berputar-putar di Loiter, apa yang harus saya cek?”

Asisten menjawab berdasarkan bukti, bukan tebakan. Ia menyebut waktu, nilai, dan pesan yang ditemukannya, menjelaskan artinya, dan menyarankan langkah berikutnya dengan tombol ke halaman yang tepat. Jika bukti belum cukup, ia mengatakannya dan memberi tahu apa yang perlu diperiksa.

### Yang diperiksa

- **Kesehatan kendaraan:** pemeriksaan arming dan sensor yang sama dengan daftar Preflight dan bilah atas, ditambah pesan PreArm terbaru, untuk setiap kendaraan yang terhubung.
- **Log penerbangan:** file `.bin` dan `.ulg` di halaman **Log**, dan log yang dibuka di **Tinjau log**. Asisten membaca ringkasan penerbangan lebih dulu (mode, galat, failsafe, kejadian, getaran, baterai, GPS, EKF, output motor, dan cara penerbangan berakhir), lalu melihat lebih dekat ke momen yang penting, misalnya beberapa detik sebelum kecelakaan. Log telemetri `.tlog` hanya berisi apa yang dikirim lewat link, jadi jawabannya bisa lebih sedikit.
- **Log aplikasi:** log MavCraft sendiri yang terbaru, untuk masalah link, video, dan koneksi.
- **Parameter yang diubah:** parameter yang berbeda dari nilai bawaannya, dengan nilai kalibrasi dipisahkan.
- **Panduan pemecahan masalah** untuk masalah umum (arming, kompas, GPS, EKF, getaran, kecelakaan, failsafe, baterai, daya, motor, penyetelan, radio, link, video, misi), dengan parameter dan halaman yang memperbaikinya.

Untuk membiarkannya membaca log dari penerbangan yang masih ada di kendaraan, unduh dulu: buka **Log**, lalu **Di wahana**, dan unduh penerbangannya. Asisten hanya membaca log di komputer ini.

Posisi dalam log (lintang dan bujur) tidak pernah dikirim ke penyedia. Penyedia menerima kejadian, galat, dan pembacaan seperti ketinggian, kecepatan, sikap, getaran, dan baterai.

## Draf misi

Minta waypoint atau survei, misalnya:

- “Survei lapangan di peta pada 60 m”
- “Tambahkan 6 waypoint dalam lingkaran 40 m di sekitar home”
- “Terbangkan koridor di sepanjang jalan ini, lebar 50 m”

Asisten tidak bisa melihat peta. Ia menempatkan misi di tengah peta Rencana (atau di sekitar home, atau di koordinat yang Anda berikan), dan membuat survei dengan alat survei yang sama seperti di tampilan Rencana. Kartu bertanda **Misi konsep · belum dikirim** menampilkan jumlah baris, jarak, waktu terbang, ketinggian, dan foto, serta memperingatkan tentang ruang udara yang dilewati rute atau bandara di dekatnya, dari pemeriksaan yang sama dengan bilah alat Rencana.

Tekan **Masukkan ke Rencana**. Baris-baris itu muncul di tampilan Rencana sebagai edit yang belum disimpan. Survei tetap bisa diubah: seret sudutnya ke lapangan yang sebenarnya, lalu tekan **Perbarui** di panel survei. Periksa misinya, lalu tekan **Tulis** untuk mengirimnya ke kendaraan.

## Apa yang boleh dibaca

Di bawah **Yang boleh dibaca** pada tab **Pengaturan** asisten, Anda memilih apa yang boleh dibagikan MavCraft dengan penyedia:

| Item | Bawaan | Yang dibagikan |
| --- | --- | --- |
| Jenis kendaraan, firmware, dan parameter | Aktif | Nama parameter, nilai, dan dokumentasinya, port serial |
| Pengaturan MavCraft GCS | Aktif | Peta, video, satuan, pop-up, peringatan, dan pengaturan aplikasi lain beserta nilai saat ini, serta panel tempat masing-masing berada. Mati juga menghentikan asisten untuk mengubahnya |
| Pesan kendaraan, alasan PreArm, dan kesehatan | Aktif | Teks status terbaru dan pemeriksaan arming serta sensor, agar asisten bisa menjelaskan kegagalan PreArm |
| Log penerbangan dan log aplikasi | Aktif | Kejadian, galat, dan pembacaan dari log penerbangan di komputer ini (tidak pernah posisi), serta log aplikasi MavCraft yang terbaru |
| Misi yang sedang diedit dan area peta | Aktif | Waypoint, home, dan pusat peta, agar asisten bisa membuat draf misi |
| Telemetri dan posisi langsung | Mati | Mode, sikap, kecepatan, ketinggian, posisi, GPS, baterai, dan kualitas link |

Asisten hanya melihat apa yang dicentang. Ia mendapat salinan nilai saat Anda bertanya, bukan koneksi langsung ke kendaraan. Pertanyaan Anda dan nilai yang dibagikan dikirim ke penyedia yang Anda pilih, sesuai ketentuan privasi penyedia itu. Dengan **Server sendiri**, tidak ada yang keluar dari jaringan Anda.

## Bagaimana MavCraft menjaga asisten agar tidak menerbangkan drone Anda

Aturan bahwa asisten tidak pernah mengirim apa pun ke flight controller dibangun ke dalam MavCraft, bukan diserahkan pada model AI:

- Asisten punya dua jenis alat: alat yang **membaca** salinan keadaan MavCraft, dan alat yang **mengusulkan** perubahan sebagai kartu. Satu-satunya yang bisa diubah asisten sendiri adalah pengaturan MavCraft di komputer ini, yang didaftar satu per satu, masing-masing dengan Urungkan. Tidak ada alat yang menulis parameter, mengunggah misi, atau mengirim perintah.
- Bagian MavCraft yang berbicara dengan penyedia AI tidak punya akses ke link kendaraan.
- Parameter yang disarankan hanya menjadi edit yang belum disimpan di halaman Params saat Anda menekan **Tinjau di Params**. Menulisnya tetap membutuhkan tekanan Anda pada **Tulis**, dengan pemeriksaan yang sama seperti perubahan parameter lainnya. Misi konsep bekerja dengan cara yang sama di tampilan Rencana.
- Pengujian otomatis memeriksa setiap rilis untuk memastikan tidak ada kode asisten yang bisa menjangkau bagian MavCraft yang mengirim ke kendaraan.

Meski begitu, jawaban AI bisa salah. Baca setiap saran sebelum Anda menulisnya, terutama untuk failsafe, port serial, dan nilai kalibrasi, dan uji perubahan di darat.

## Pemecahan masalah

- **Belum ada kunci tersimpan:** tempel kunci Anda di tab **Pengaturan** asisten, lalu tekan **Simpan kunci**.
- **Kunci ditolak:** periksa apakah Anda menyalin seluruh kuncinya, dan apakah kunci itu milik penyedia yang Anda pilih.
- **Model tidak ditemukan:** tekan **Uji koneksi** dan pilih model dari daftar.
- **Dibatasi laju atau kredit habis:** tunggu sebentar, atau periksa halaman tagihan penyedia Anda.
- **Asisten tidak bisa menemukan log saya:** unduh penerbangan dari kendaraan lewat **Log** › **Di wahana**, atau buka di **Tinjau log**, lalu tanyakan lagi.
- **Server sendiri tidak merespons:** periksa URL server, termasuk `/v1` di ujungnya, dan pastikan server berjalan serta bisa dijangkau dari komputer ini.

Source: https://docs.uavmatrix.com/id/mavcraft/ai-assistant/
