# Video

> Sediakan video drone dalam MavCraft GCS: cari kamera atau taip alamat RTSP, UDP atau MJPEG, letakkan HUD di atas video, pilih penyahkod dan rakam ke cakera.

Tab **Video** di tepi kanan menetapkan dari mana video datang dan bagaimana ia dipaparkan dan dirakam. Untuk menghantar video kepada penonton, lihat [Siaran langsung](https://docs.uavmatrix.com/ms/mavcraft/settings/go-live/) dan [Output HUD](https://docs.uavmatrix.com/ms/mavcraft/settings/hud-output/).

## Sumber

![Bahagian Sumber: medan alamat dengan udp://0.0.0.0:5600, butang Tunjuk dan Henti, dan Keadaan: Video dimatikan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/video-source.webp)

Taip atau tampal alamat strim anda dan klik **Tunjuk**. **Keadaan** memberitahu anda apa yang sedang berlaku.

Jika anda tidak tahu alamatnya, guna **Cari sumber video** dalam bahagian seterusnya.

```text
udp://0.0.0.0:5600                        H.264 atau H.265 melalui RTP, dihantar ke port 5600 di komputer ini
udp://239.255.0.1:5600                    sama, dari kumpulan multicast
rtsp://192.168.1.20:8554/main             kamera atau pelayan RTSP
rtsp://user:password@192.168.1.20/stream  kamera RTSP dengan log masuk
http://192.168.1.20:8080/video            MJPEG dalam halaman web
```

Drone dengan UAVcast-Pro melalui [pautan terus](https://docs.uavmatrix.com/ms/mavcraft/connections/#connect-to-a-uavcast-drone-4g5g) tidak memerlukan alamat. Videonya bermula dengan sendirinya.

## Cari sumber

![Bahagian Sumber: Belum ada video dijumpai, butang Cari sumber video, butang Peranti tangkapan USB, dan Mula video secara automatik dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/video-sources.webp)

- **Cari sumber video** mencari strim pada rangkaian dan menyenaraikannya. Klik satu untuk menunjukkannya, atau tambahkannya sebagai strim lain.
- **Peranti tangkapan USB** menyenaraikan webcam dan pemacu tangkapan HDMI pada komputer ini, contohnya penerima goggle analog atau digital.
- **Mula video secara automatik** memaparkan strim pertama yang dijumpainya: pada UDP 5600 hingga 5602, melalui RTSP pada kenderaan, atau yang diumumkan oleh kamera kenderaan.

## Paparan

![Bahagian Paparan: Overlay HUD Penuh, Ikut kenderaan aktif dihidupkan, Strim paling banyak serentak 6, Paparan utama Peta, Nisbah aspek Auto dan kelantangan bunyi video](https://docs.uavmatrix.com/ms/img/mavcraft/settings/video-display.webp)

- **Overlay HUD:** instrumen di atas video. Pilih **Penuh**, **Minimum** atau **Mati**.
- **Ikut kenderaan aktif:** apabila anda beralih ke kenderaan lain, video beralih ke kameranya.
- **Strim paling banyak serentak:** berapa banyak kad video boleh dimainkan serentak. Turunkannya pada komputer yang perlahan.
- **Paparan utama:** sama ada peta atau video memenuhi tetingkap. Klik dua kali pada yang kecil untuk menukarkannya.
- **Nisbah aspek:** biarkan pada **Auto** melainkan gambar kelihatan terregang.
- **Kelantangan bunyi video:** hidupkan bunyi satu video dengan butang pembesar suara pada video itu.

## Penyahkodan

![Bahagian Penyahkodan: Penyahkod video Automatik, dan Mod kependaman rendah dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/video-decoding.webp)

- **Penyahkod video:** **Automatik** menggunakan kad grafik apabila boleh, dan perisian jika tidak. Pilih yang lain hanya jika gambar rosak atau beku.
- **Mod kependaman rendah:** melangkau bingkai lewat untuk kelewatan paling pendek. Matikannya untuk gambar yang lebih licin dengan sedikit kelewatan tambahan, contohnya apabila anda hanya menonton atau merakam.

## Storan video tempatan

![Bahagian Storan video tempatan: Format fail rakaman MP4, Padam rakaman yang disimpan secara automatik dimatikan, dan Penggunaan storan maksimum 20 GB](https://docs.uavmatrix.com/ms/img/mavcraft/settings/video-storage.webp)

- **Format fail rakaman:** MP4 boleh dimainkan di mana-mana dan boleh dimainkan semula bersama log penerbangan. MKV mengekalkan apa yang dirakam jika aplikasi atau komputer berhenti di tengah-tengah. Strim H.265 sentiasa disimpan sebagai MKV.
- **Padam rakaman yang disimpan secara automatik:** apabila ini dihidupkan, rakaman baharu memadam yang paling lama apabila folder lebih besar daripada **Penggunaan storan maksimum**.

Mulakan rakaman dari menu klik kanan video.

Video dimatikan sehingga anda memulakannya. [Demo](https://docs.uavmatrix.com/ms/mavcraft/connections/#demo) memaparkan kamera simulasi.

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/video/
