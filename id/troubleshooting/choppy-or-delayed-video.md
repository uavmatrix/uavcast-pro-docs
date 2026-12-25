# Video patah-patah, tertinggal, atau abu-abu lewat 4G

> Atasi video yang tersendat, bercak abu-abu, dan tertinggal di UAVcast-Pro lewat LTE atau VPN dengan menyesuaikan bitrate, resolusi, FPS, dan Kecepatan Pemulihan Stream dengan link.

Gambar tetap sampai, tetapi tersendat, membeku, berbintik abu-abu, atau tertinggal beberapa detik. Hampir selalu stream meminta lebih banyak dari yang bisa dibawa link, atau encoder mengirim keyframe terlalu jarang untuk pulih dari paket yang hilang.

| Yang Anda lihat | Kemungkinan penyebab | Mulai di |
| --- | --- | --- |
| Bercak abu-abu atau hijau yang hilang setelah satu atau dua detik | Paket hilang dan keyframe terlalu sedikit untuk pemulihan | [Pemeriksaan 2](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/#check-2) |
| Lancar di Wi-Fi, tetapi tersendat atau membeku lewat LTE | Bitrate di atas kapasitas uplink seluler | [Pemeriksaan 1](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/#check-1) |
| Tersendat bahkan di jaringan lokal | Batas CPU di drone, atau GCS tidak bisa mendekode cukup cepat | [Pemeriksaan 3](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video tertinggal beberapa detik dari drone | Anda melihat pratinjau browser, atau GCS melakukan buffering | [Pemeriksaan 4](https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/#check-4) |

## Cek 1: Turunkan bitrate dan resolusi

Uplink seluler jauh lebih lambat daripada kecepatan download-nya, dan kapasitasnya berubah saat drone berpindah antarsel. Mulai dari nilai rendah lalu naikkan perlahan.

1. Buka **Kamera → Pengaturan kamera**.
2. Atur **Resolusi** ke 1280×720 atau lebih rendah.
3. Atur **Pilih FPS** ke 15 atau 20.
4. Geser slider **Bitrate:** ke sekitar 1.000–1.500 kbps. `0` berarti otomatis.
5. Pengaturan tersimpan saat Anda mengubahnya, dan kamera langsung memakainya.
6. Terbang, atau berkendara, di rute yang ingin Anda uji. Jika stabil, naikkan satu nilai dalam satu waktu.

![Kartu Pengaturan Kamera dengan Resolusi, Pilih FPS, Bitrate, dan Kecepatan Pemulihan Stream](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Pengaturan Kamera: Resolusi, Pilih FPS, Bitrate, dan Kecepatan Pemulihan Stream adalah nilai yang perlu disesuaikan dengan uplink.*

> **Seberapa besar kapasitas link?**
>
> **Dashboard → Lalu lintas jaringan** menampilkan laju TX langsung per antarmuka. Jika antarmuka modem tetap pada batas yang sama berapa pun bitrate yang Anda atur, batas itulah kapasitas uplink Anda.

## Cek 2: Atur Kecepatan Pemulihan Stream yang lebih cepat

Bercak abu-abu muncul karena paket yang hilang. Decoder hanya bisa memperbaiki gambar pada keyframe berikutnya. **Kecepatan Pemulihan Stream** menentukan seberapa sering keyframe dikirim.

1. Di **Kamera → Pengaturan kamera**, cari **Kecepatan Pemulihan Stream**.
2. Geser slider dari **Auto** ke arah **Sangat Cepat**: semakin sedikit frame di antara keyframe, gambar pulih lebih cepat tetapi memakai lebih banyak bandwidth. Ke arah **Hemat Bandwidth**, bandwidth lebih hemat tetapi pemulihannya lambat. Teks di bawah slider (misalnya *Ramah VPN/WiFi*) menjelaskan posisi mana yang cocok untuk apa.
3. Simpan, lalu bandingkan. Jika link sangat lambat, gabungkan kecepatan pemulihan yang lebih cepat dengan bitrate yang lebih rendah (cek 1).

Pada **Auto**, UAVcast-Pro mengirim satu keyframe per detik (satu setiap *FPS* frame, atau setiap 30 frame jika FPS diatur ke auto).

## Cek 3: Lihat beban CPU

UAVcast-Pro meng-encode H.264 secara perangkat lunak. Di Raspberry Pi Zero 2 W, atau saat dua kamera mengirim stream sekaligus, CPU bisa kehabisan kapasitas.

1. Buka **Kamera → Pengaturan kamera** dan lihat kartu **Beban sistem**.
2. Jika tertulis **CPU hampir mencapai batasnya. Turunkan resolusi atau bitrate.**, lakukan persis itu.
3. Dengan **Dual stream** aktif, turunkan resolusi atau bitrate salah satu stream, atau matikan stream kedua.
4. Periksa **Dashboard** untuk **Diperlambat (panas atau daya)** di bawah **Catu daya**. CPU yang dibatasi akan meng-encode lebih lambat. Lihat [Tegangan rendah dan throttling](https://docs.uavmatrix.com/id/troubleshooting/undervoltage-and-throttling/).

## Cek 4: Ketahui stream mana yang Anda tonton

**Pratinjau langsung** di browser dan jendela video di **Peta Penerbangan** melewati media server bawaan, yang menambah delay. Keduanya untuk pengaturan, bukan untuk terbang. Stream ke stasiun darat Anda dikirim langsung lewat UDP dan memiliki latensi jauh lebih rendah.

Jika stasiun darat itu sendiri tertinggal:

- Di QGroundControl, pastikan mode latensi rendah aktif di pengaturan video.
- Di pipeline GStreamer, gunakan `sync=false` pada video sink, seperti pada [perintah uji](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/#check-5).
- Melalui VPN, pastikan ZeroTier atau Tailscale menjangkau drone secara langsung dan tidak lewat relay. Tailscale menampilkan relay yang sedang dipakai di bagian **relay** pada halaman **Jaringan Pribadi Virtual**.

## Cek 5: Periksa sinyal seluler

Buka **Modem** dan lihat **Kualitas sinyal** dan **Teknologi** di bawah **Informasi modem**. Sinyal lemah, atau turun dari LTE ke 3G, memotong uplink. Jauhkan modem dari flight controller, ESC, dan kabel daya, atau gunakan modem dengan antena eksternal.

## Masih patah-patah?

[Unduh log](https://docs.uavmatrix.com/id/troubleshooting/collect-logs/) (**Server kamera**, 30 menit terakhir) dan kirim ke **[support@uavmatrix.com](mailto:support@uavmatrix.com)** beserta model kamera, resolusi, FPS, bitrate, dan jenis link tempat Anda terbang.

Terkait: [Pengaturan kamera](https://docs.uavmatrix.com/id/uavcast-pro/camera/) · [Modem seluler](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/id/troubleshooting/choppy-or-delayed-video/
