# Siaran langsung

> Di mana menemukan kunci streaming YouTube, di mana menempelkannya di MavCraft GCS, dan cara siaran langsung dengan HUD di atas video. Juga Twitch, Facebook, server RTMP apa pun, dan SRT.

**Siaran langsung** mengirim video drone, dengan HUD yang digambar di atasnya, langsung dari MavCraft ke YouTube, Twitch, Facebook, server Anda sendiri, atau penerima siaran. Anda tidak perlu OBS atau program lain.

Buka tab **Video** di tepi kanan, lalu buka bagian **Siaran langsung**.

## Stream ke YouTube

Anda memerlukan satu hal dari YouTube: **kunci streaming** Anda. Kunci ini memberi tahu YouTube bahwa video itu milik kanal yang mana.

### 1. Salin kunci streaming

*Ilustrasi YouTube Studio: 1 tombol Create di pojok kanan atas dengan Go live di menunya, 2 Stream di menu kiri, 3 kolom Stream key dengan tombol Copy di sebelahnya.*

*Ilustrasi Letak kunci streaming di YouTube Studio.*

1. Di MavCraft, klik **Buka YouTube Studio** di bagian Siaran langsung, lalu masuk ke kanal Anda.
2. Klik **Buat** di kanan atas, lalu **Siaran langsung**.
3. Klik **Stream** di menu kiri. Pertama kali, klik **Buat stream** lalu beri judul.
4. Di samping **Kunci streaming**, klik **Salin**.

Anda tidak perlu URL stream di halaman itu. MavCraft sudah tahu alamat YouTube dan mengirim video dalam keadaan terenkripsi.

> **Pertama kali di kanal ini?**
>
> YouTube bisa memerlukan **hingga 24 jam** untuk mengaktifkan siaran langsung, dan kanal harus diverifikasi. Lakukan ini sehari sebelum Anda memerlukannya. Lihat [Memulai siaran langsung](https://support.google.com/youtube/answer/2474026) di Pusat Bantuan YouTube.

### 2. Tempel di MavCraft lalu siaran langsung

![Bagian Siaran langsung dengan lima tanda bernomor: Streaming ke diatur ke YouTube, kolom Kunci streaming terisi titik-titik, Kirim diatur ke Video + HUD, bitrate, dan tombol oranye Siaran langsung](https://docs.uavmatrix.com/id/img/mavcraft/settings/golive-youtube.webp)

1. Atur **Streaming ke** ke **YouTube**.
2. Tempel kunci di **Kunci streaming** lalu tekan **Enter**. Kunci disimpan di keychain komputer ini, jadi Anda hanya perlu melakukannya sekali.
3. Pilih apa yang dikirim di kotak **Kirim**. **Video + HUD** adalah pilihan yang paling umum.
4. Untuk percobaan pertama, biarkan Ukuran dan Bitrate seperti semula. Lihat [Kualitas gambar](https://docs.uavmatrix.com/id/mavcraft/settings/go-live/#quality).
5. Klik **Siaran langsung**.

### 3. Pastikan Anda sedang siaran

![Bagian bawah Siaran langsung saat streaming: tombol Hentikan streaming dan baris dengan titik merah, Langsung, 1280×720, 30 fps, 4.1 Mbit/s, encoder GPU, suara aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/golive-live.webp)

Baris di bawah tombol menampilkan **Langsung** saat YouTube sudah menerima video. Ini memerlukan beberapa detik.

Chip merah **LIVE** dengan waktu siaran tetap ada di bilah atas di setiap halaman, jadi Anda tidak akan lupa bahwa siaran sedang berjalan. Klik chip itu untuk kembali ke pengaturan ini.

![Chip LIVE dengan waktu siaran di bilah atas](data:image/webp;base64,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)

YouTube Studio menampilkan gambarnya beberapa detik kemudian. Jika **auto-start** dimatikan untuk stream Anda, tekan juga **Siaran langsung** di YouTube Studio.

Klik **Hentikan streaming** di MavCraft jika sudah selesai.

> **Coba dulu secara pribadi**
>
> Atur stream ke **Pribadi** atau **Tidak dicantumkan** di YouTube Studio sebelum uji coba. Penonton melihat semua yang ditampilkan HUD.

> **Jaga kerahasiaan kunci streaming**
>
> Siapa pun yang memiliki kunci Anda bisa melakukan streaming ke kanal Anda. MavCraft tidak pernah menampilkan kunci yang tersimpan, dan kunci tidak pernah ditulis ke file pengaturan atau log. Jika kunci bocor, misalnya di tangkapan layar, klik **Atur ulang** di sebelahnya di YouTube Studio, lalu tempel kunci baru di MavCraft.

## Twitch, Facebook, dan server RTMP lain

![Bagian Siaran langsung dengan Streaming ke diatur ke RTMP, alamat server yang dimulai dengan rtmps://live.example.com/app, dan kunci streaming ditampilkan sebagai titik-titik](https://docs.uavmatrix.com/id/img/mavcraft/settings/golive-rtmp.webp)

1. Atur **Streaming ke** ke **RTMP**.
2. Ketik alamat **Server** dari tabel di bawah.
3. Tempel **Kunci streaming** lalu tekan **Enter**.
4. Klik **Siaran langsung**.

Jika Anda diberi satu alamat panjang dengan kunci di ujungnya, tempel semuanya di **Server**. MavCraft memindahkan kunci ke kolomnya sendiri.

| Layanan | Server | Di mana menemukan kunci |
| --- | --- | --- |
| Twitch | `rtmp://live.twitch.tv/app` | Creator Dashboard › Settings › Stream, **Primary Stream key** |
| Facebook | **URL server** yang ditampilkan di samping kunci | Live Producer › Streaming software |
| Vimeo, Wowza, dan lainnya | Alamat RTMP atau RTMPS di pengaturan acara | Halaman yang sama |
| MediaMTX atau nginx-rtmp server Anda sendiri | `rtmp://192.168.1.10/live` | Nama apa pun yang Anda suka, misalnya `drone` |

Pilih alamat yang dimulai dengan `rtmps://` jika layanan menyediakannya. Dengan begitu video dienkripsi selama pengiriman.

## SRT, untuk pusat komando atau penyiar

SRT mengirim ulang video yang hilang, sehingga lebih tahan terhadap jaringan yang buruk dibanding RTMP. Gunakan saat penerima memintanya.

![Bagian Siaran langsung dengan Streaming ke diatur ke SRT: server 203.0.113.5:9000, ID stream dan frasa sandi ditampilkan sebagai titik-titik, dan latensi 200 ms](https://docs.uavmatrix.com/id/img/mavcraft/settings/golive-srt.webp)

1. Atur **Streaming ke** ke **SRT**.
2. Di **Server**, ketik host dan port penerima, misalnya `203.0.113.5:9000`.
3. Isi **Stream ID** dan **Passphrase** jika Anda diberi. Frasa sandi terdiri dari 10 sampai 79 karakter dan mengenkripsi stream.
4. Atur **Latency**. Gunakan sekitar empat kali waktu pulang-pergi (RTT) ke penerima, dan lebih jika jaringannya buruk. 200 ms adalah awal yang baik.
5. Klik **Siaran langsung**.

Anda juga bisa menempel seluruh alamat SRT di **Server**. MavCraft mengisi kolom lain darinya:

```text
srt://203.0.113.5:9000?streamid=drone1&passphrase=your-passphrase&latency=200
```

Untuk menguji dengan [MediaMTX](https://mediamtx.org/) di jaringan Anda sendiri, gunakan server `192.168.1.10:8890` dan Stream ID `publish:drone`. Lalu buka `http://192.168.1.10:8888/drone` di browser untuk menonton.

## Kualitas gambar

| Koneksi internet Anda | Ukuran | Frame rate | Bitrate |
| --- | --- | --- | --- |
| 4G lemah, sekitar 3 Mbit/s unggah | 480p | 25 | 1500 kbit/s |
| 4G atau 5G normal, 6 Mbit/s unggah atau lebih | 720p | 30 | 4000 kbit/s (bawaan) |
| Cepat, 12 Mbit/s unggah atau lebih | 1080p | 30 | 8000 kbit/s |

Ini adalah titik awal yang baik. Kecepatan unggah Anda sebaiknya sekitar satu setengah kali bitrate, karena koneksi tidak pernah stabil. YouTube punya daftar [bitrate yang disarankan](https://support.google.com/youtube/answer/2853702) sendiri.

- **Kirim:** **Video + HUD** menggambar instrumen di atas video. **HUD saja** mengirim instrumen tanpa gambar kamera. **Video saja** meneruskan stream kamera apa adanya, yang hampir tidak memakai CPU.
- **HUD:** instrumen **Lengkap** atau **Minimal** di dalam stream. Ini tidak mengubah layar Anda sendiri.
- **Suara:** mengirim suara dari video utama, meskipun speaker Anda mati. Anda bisa mengubahnya saat sedang siaran langsung.

Pengaturan lainnya dikunci saat Anda sedang siaran langsung. Hentikan stream untuk mengubahnya.

## Jika tidak berhasil

| Pesan | Yang harus dilakukan |
| --- | --- |
| **Menunggu video** | Video utama belum diputar. Mulailah di [Video › Sumber](https://docs.uavmatrix.com/id/mavcraft/settings/video/#source). |
| **Server menolak streaming. Periksa kunci streaming** | Salin kuncinya lagi. Pastikan itu kunci untuk kanal ini dan belum diatur ulang. |
| **Server terus menutup koneksi** | Kuncinya salah, atau siaran langsung belum diaktifkan untuk kanal ini. |
| **Nama server tidak ditemukan** atau **Tidak dapat menjangkau server** | Periksa alamat server dan koneksi internet komputer ini. Beberapa jaringan kantor memblokir port 1935 (RTMP). Coba alamat `rtmps://`. |
| **Koneksi internet tidak sanggup mengimbangi** | Turunkan **Bitrate**, lalu **Ukuran**. |
| **Komputer ini tidak sanggup menggambar stream dengan cukup cepat** | Turunkan **Ukuran** atau **Frame rate**, atau pakai **Video saja**. |
| **Penerima tidak menjawab** (SRT) | Periksa alamatnya, dan pastikan penerima sedang berjalan dan mendengarkan di port UDP itu. |
| **Frasa sandi salah, atau hanya salah satu sisi yang menggunakan frasa sandi** (SRT) | Ketik frasa sandi yang sama di kedua sisi, atau kosongkan di kedua sisi. |
| **Menyambung ulang** | Koneksi terputus. MavCraft terus mencoba sendiri. |

Saat Anda melakukan streaming [demo](https://docs.uavmatrix.com/id/mavcraft/connections/#demo), HUD diberi cap **DEMO**, supaya tidak ada yang mengira itu penerbangan sungguhan.

Untuk mengirim gambar ke program di jaringan Anda sendiri, lihat [Output HUD](https://docs.uavmatrix.com/id/mavcraft/settings/hud-output/).

Source: https://docs.uavmatrix.com/id/mavcraft/settings/go-live/
