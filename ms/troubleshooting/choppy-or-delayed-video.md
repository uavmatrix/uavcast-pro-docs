# Video tersekat, lambat atau kelabu melalui 4G

> Betulkan video tersekat, kesan kelabu dan lewat dalam UAVcast-Pro melalui LTE atau VPN dengan menyesuaikan kadar bit, resolusi, FPS dan Kadar Pemulihan Strim.

Gambar sampai, tetapi ia tersekat, beku, meninggalkan jalur kelabu di seluruh skrin atau lewat beberapa saat di belakang. Hampir selalu strim meminta lebih daripada yang mampu dibawa pautan, atau pengekod menghantar bingkai kunci terlalu jarang untuk pulih daripada paket yang hilang.

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Kesan kelabu atau hijau yang hilang selepas sesaat atau dua | Paket hilang dan terlalu sedikit bingkai kunci untuk pulih | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/#check-2) |
| Lancar pada Wi-Fi, tersekat atau beku melalui LTE | Kadar bit melebihi apa yang dibawa uplink selular | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/#check-1) |
| Masih tersekat walaupun pada rangkaian tempatan | Had CPU pada drone, atau GCS tidak dapat menyahkod cukup pantas | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video beberapa saat di belakang drone | Anda melihat pratonton pelayar, atau GCS menimbal | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/#check-4) |

## Semakan 1: Turunkan kadar bit dan resolusi

Uplink selular jauh lebih perlahan daripada kelajuan muat turunnya dan berubah apabila drone bergerak antara sel. Mulakan rendah dan naikkan secara beransur.

1. Pergi ke **Kamera → Tetapan kamera**.
2. Tetapkan **Resolusi** kepada 1280×720 atau lebih rendah.
3. Tetapkan **Pilih FPS** kepada 15 atau 20.
4. Gerakkan peluncur **Kadar bit:** ke sekitar 1000–1500 kbps. `0` bermaksud auto.
5. Tetapan disimpan semasa anda mengubahnya, dan kamera mengambilnya.
6. Terbangkan, atau pandu, laluan yang anda ambil berat. Jika ia kekal stabil, naikkan satu nilai pada satu-satu masa.

![Kad Tetapan Kamera dengan Resolusi, Pilih FPS, Kadar bit dan Kadar Pemulihan Strim](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Kamera → Tetapan Kamera: Resolusi, Pilih FPS, Kadar bit dan Kadar Pemulihan Strim ialah nilai yang perlu ditala mengikut uplink.*

> **Berapa banyak pautan boleh bawa?**
>
> **Papan pemuka → Trafik rangkaian** menunjukkan kadar TX langsung bagi setiap antara muka. Jika antara muka modem kekal pada had yang sama walau apa pun kadar bit yang anda tetapkan, had itulah uplink anda.

## Semakan 2: Tetapkan Kadar Pemulihan Strim yang lebih pantas

Kesan kelabu datang daripada paket yang hilang. Penyahkod hanya boleh membaiki gambar pada bingkai kunci seterusnya. **Kadar Pemulihan Strim** menetapkan kekerapan bingkai kunci dihantar.

1. Dalam **Kamera → Tetapan kamera**, cari **Kadar Pemulihan Strim**.
2. Gerakkan peluncur dari **Auto** ke arah **Sangat Pantas**: lebih sedikit bingkai antara bingkai kunci membaiki gambar lebih cepat tetapi menggunakan lebih banyak lebar jalur. Ke arah **Penjimat Lebar Jalur** menjimatkan lebar jalur tetapi pemulihan lebih perlahan. Petunjuk di bawah peluncur (contohnya *Mesra VPN/WiFi*) memberitahu anda kedudukan mana yang sesuai.
3. Simpan, dan bandingkan. Jika pautan sangat perlahan, gabungkan kadar pemulihan yang lebih pantas dengan kadar bit yang lebih rendah (semakan 1).

Pada **Auto**, UAVcast-Pro menghantar satu bingkai kunci sesaat (satu setiap *FPS* bingkai, atau setiap 30 bingkai apabila FPS berada pada auto).

## Semakan 3: Lihat beban CPU

UAVcast-Pro mengekod H.264 secara perisian. Pada Raspberry Pi Zero 2 W, atau apabila dua kamera distrim serentak, CPU boleh kehabisan kapasiti.

1. Buka **Kamera → Tetapan kamera** dan lihat kad **Beban sistem**.
2. Jika ia berbunyi **CPU hampir had. Turunkan resolusi atau kadar bit.**, lakukan betul-betul itu.
3. Dengan **Strim dua** dihidupkan, turunkan resolusi atau kadar bit satu strim, atau matikan strim kedua.
4. Semak **Papan pemuka** untuk **Diperlahankan (haba atau kuasa)** di bawah **Bekalan kuasa**. CPU yang diperlahankan mengekod lebih perlahan. Lihat [Voltan rendah dan CPU diperlahankan](https://docs.uavmatrix.com/ms/troubleshooting/undervoltage-and-throttling/).

## Semakan 4: Ketahui strim yang anda tonton

**Pratonton langsung** dalam pelayar dan tetingkap video pada **Peta Penerbangan** melalui pelayan media terbina dalam, yang menambah kelewatan. Ia untuk persediaan, bukan untuk menerbang. Strim ke stesen darat anda dihantar terus melalui UDP dan mempunyai kependaman yang jauh lebih rendah.

Jika stesen darat itu sendiri lewat:

- Dalam QGroundControl, semak bahawa mod kependaman rendah dihidupkan dalam tetapan video.
- Dalam saluran paip GStreamer, gunakan `sync=false` pada video sink, seperti dalam [arahan ujian](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-5).
- Melalui VPN, pastikan ZeroTier atau Tailscale mencapai drone secara terus dan bukan melalui geganti. Tailscale menunjukkan geganti yang digunakan di bawah **Geganti** pada halaman **Rangkaian Persendirian Maya**.

## Semakan 5: Semak isyarat selular

Pergi ke **Modem** dan lihat **Kualiti Isyarat** dan **Teknologi** di bawah **Maklumat Modem**. Isyarat yang lemah, atau turun dari LTE ke 3G, memotong uplink. Alihkan modem jauh dari pengawal penerbangan, ESC dan wayar kuasa, atau gunakan modem dengan antena luaran.

## Masih tersekat?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) (**Pelayan Kamera**, 30 minit terakhir) dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)** bersama model kamera anda, resolusi, FPS, kadar bit dan jenis pautan yang anda terbangkan.

Berkaitan: [Tetapan kamera](https://docs.uavmatrix.com/ms/uavcast-pro/camera/) · [Modem selular](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/choppy-or-delayed-video/
