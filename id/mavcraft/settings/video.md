# Video

> Atur video drone di MavCraft GCS: temukan kamera atau ketik alamat RTSP, UDP, atau MJPEG, pasang HUD di atas video, pilih dekoder, dan rekam ke disk.

Tab **Video** di tepi kanan mengatur dari mana video berasal, serta cara video ditampilkan dan direkam. Untuk mengirim video ke penonton, lihat [Siaran langsung](https://docs.uavmatrix.com/id/mavcraft/settings/go-live/) dan [Output HUD](https://docs.uavmatrix.com/id/mavcraft/settings/hud-output/).

## Sumber

![Bagian Sumber: kolom alamat berisi udp://0.0.0.0:5600, tombol Tampilkan dan Hentikan, dan Status: Video mati](https://docs.uavmatrix.com/id/img/mavcraft/settings/video-source.webp)

Ketik atau tempel alamat stream Anda lalu klik **Tampilkan**. **Status** memberi tahu apa yang sedang terjadi.

Jika Anda tidak tahu alamatnya, gunakan **Cari sumber video** di bagian berikutnya.

```text
udp://0.0.0.0:5600                        H.264 atau H.265 lewat RTP, dikirim ke port 5600 di komputer ini
udp://239.255.0.1:5600                    sama, dari grup multicast
rtsp://192.168.1.20:8554/main             kamera atau server RTSP
rtsp://user:password@192.168.1.20/stream  kamera RTSP dengan login
http://192.168.1.20:8080/video            MJPEG di halaman web
```

Drone dengan UAVcast-Pro di [link langsung](https://docs.uavmatrix.com/id/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) tidak memerlukan alamat. Videonya mulai sendiri.

## Sumber video

![Bagian Sumber video: Belum ada video yang ditemukan, tombol Cari sumber video, tombol Perangkat tangkapan USB, dan Mulai video otomatis aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/video-sources.webp)

- **Cari sumber video** mencari stream di jaringan dan menampilkannya dalam daftar. Klik salah satu untuk menampilkannya, atau tambahkan sebagai stream lain.
- **Perangkat tangkapan USB** menampilkan webcam dan stik tangkapan HDMI di komputer ini, misalnya penerima goggles analog atau digital.
- **Mulai video otomatis** menampilkan stream pertama yang ditemukannya: di UDP 5600 sampai 5602, lewat RTSP di kendaraan, atau yang diumumkan oleh kamera kendaraan.

## Tampilan

![Bagian Tampilan: Overlay HUD Lengkap, Ikuti kendaraan aktif aktif, Stream terbanyak sekaligus 6, Tampilan utama Peta, Rasio aspek Otomatis, dan volume suara video](https://docs.uavmatrix.com/id/img/mavcraft/settings/video-display.webp)

- **Overlay HUD:** instrumen di atas video. Pilih **Lengkap**, **Minimal**, atau **Mati**.
- **Ikuti kendaraan aktif:** saat Anda beralih ke kendaraan lain, video ikut beralih ke kameranya.
- **Stream terbanyak sekaligus:** berapa panel video yang bisa diputar bersamaan. Turunkan di komputer yang lambat.
- **Tampilan utama:** apakah peta atau video mengisi jendela. Klik dua kali yang kecil untuk menukarnya.
- **Rasio aspek:** biarkan di **Otomatis** kecuali gambarnya terlihat meregang.
- **Volume suara video:** nyalakan suara satu video dengan tombol speaker di video itu.

## Dekode

![Bagian Dekode: Dekoder video Otomatis, dan Mode latensi rendah aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/video-decoding.webp)

- **Dekoder video:** **Otomatis** memakai kartu grafis jika bisa, dan perangkat lunak jika tidak. Pilih yang lain hanya jika gambarnya rusak atau membeku.
- **Mode latensi rendah:** melewati frame yang terlambat untuk penundaan sesingkat mungkin. Matikan untuk gambar yang lebih mulus dengan sedikit lebih banyak penundaan, misalnya saat Anda hanya menonton atau merekam.

## Penyimpanan video lokal

![Bagian Penyimpanan video lokal: Format file rekaman MP4, Hapus otomatis rekaman tersimpan mati, dan Penggunaan penyimpanan maks 20 GB](https://docs.uavmatrix.com/id/img/mavcraft/settings/video-storage.webp)

- **Format file rekaman:** MP4 bisa diputar di mana saja dan bisa diputar ulang bersama log penerbangan. MKV tetap menyimpan apa yang sudah direkam jika aplikasi atau komputer berhenti di tengah. Stream H.265 selalu disimpan sebagai MKV.
- **Hapus otomatis rekaman tersimpan:** saat ini menyala, rekaman baru akan menghapus rekaman tertua begitu folder lebih besar dari **Penggunaan penyimpanan maks**.

Mulai rekaman dari menu klik kanan video.

Video mati sampai Anda memulainya. [Demo](https://docs.uavmatrix.com/id/mavcraft/connections/#demo) menampilkan kamera simulasi.

Source: https://docs.uavmatrix.com/id/mavcraft/settings/video/
