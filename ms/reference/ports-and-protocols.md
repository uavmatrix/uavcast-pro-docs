# Port dan protokol

> Setiap port yang digunakan UAVcast-Pro dan Fleet Manager: MAVLink UDP 14550, video UDP 5600, kamera 2 dan audio, web, pratonton, RTSP, NTRIP dan MQTT 8883.

Gunakan halaman ini untuk menyediakan tembok api pada stesen darat, pada rangkaian drone dan dalam rangkaian syarikat. Nilai lalai ditunjukkan; di mana port boleh ditukar, tetapan itu dinamakan.

## Stesen darat: trafik masuk

UAVcast-Pro **menghantar** telemetri dan video ke setiap stesen darat. Stesen darat hanya perlu menerima UDP masuk; tiada apa-apa perlu mendengar pada drone untuk ini.

| Port (lalai) | Protokol | Apa | Tetapan |
| --- | --- | --- | --- |
| **14550** | UDP | Telemetri MAVLink, dua hala apabila GCS menjawab | **Stesen Darat → Port telemetri** |
| **5600** | UDP | Video: H.264 dalam RTP, jenis muatan 96 | **Port Video** |
| **Port Video + 1** (5601) | UDP | Video kamera 2 apabila **Strim dua** dihidupkan | **Port Video (Kamera 2)** (kosong = Port Video + 1) |
| **Port Video + 2** (5602) | UDP | Audio: Opus (jenis muatan 97) atau AAC (98) dalam RTP, apabila **Hantar audio ke stesen darat** dihidupkan | Mengikut **Port Video** |

> **TCP 5760 ditutup**
>
> Sejak v6.5.0 penghala telemetri tidak mendengar pada TCP 5760. Stesen darat bersambung melalui UDP ke destinasi yang anda tambahkan.

**Dengan pengikatan strim Fleet Manager**, drone pertama yang diikat kepada stesen darat menggunakan 5600/14550, dan setiap drone tambahan mendapat blok port sendiri: satu port video dengan ruang untuk kamera 2 dan audio selepasnya, serta satu port telemetri. Baca port pada setiap ikatan.

## Drone: perkhidmatan yang anda sambungkan

| Port | Protokol | Apa | Nota |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Antara muka web | Tukar dalam **Aplikasi → Tetapan → Port pelayan** (80 atau lebih tinggi). |
| **8889** | TCP (HTTP) | Pratonton langsung dalam pelayar (WebRTC) | Digunakan oleh **Kamera → Pratonton Langsung** dan tetingkap video Peta Penerbangan. |
| 8189 | UDP | Media WebRTC untuk pratonton langsung | Lalai pelayan media. |
| **9996** | TCP (HTTP) | Main semula rakaman | Digunakan oleh perpustakaan rakaman dan pemain semakan penerbangan. |
| **8554** | TCP (RTSP) | Salinan RTSP bagi strim kamera (`/camera`, `/camera2`) | Tersedia semasa pratonton langsung atau rakaman dihidupkan. |
| 8888 | TCP (HTTP) | Salinan HLS bagi strim kamera | Tidak digunakan oleh antara muka web. |
| Penyuntik HTTP | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Dihidangkan pada port antara muka web. Lihat [Penyuntik](https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/). |
| Penyuntik UDP | UDP | Pilihan anda (14600 ialah lalai yang selamat) | Ditetapkan untuk setiap penyuntik dalam **Pengawal penerbangan → Penyuntik**. |

Melalui VPN, port ini mesti dapat dicapai pada alamat VPN drone. Tiada port forwarding diperlukan di bahagian selular.

## Drone: trafik keluar

Drone membuka sambungan ini sendiri. Rangkaian yang hanya membenarkan trafik web akan menyekat sebahagian daripadanya.

| Destinasi | Port | Protokol | Apa |
| --- | --- | --- | --- |
| Stesen darat | 14550, 5600 (+1, +2) | UDP | Telemetri, video, audio |
| `uavmatrix.com` | 443 | HTTPS | Pengaktifan lesen dan semakan berkala |
| `install.uavmatrix.com` | 443 | HTTPS | Pemasang dan kemas kini |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Pemasangan Fleet Manager |
| Broker Fleet Manager | **8883** | MQTT melalui TLS (sijil klien) | Status, telemetri dan arahan Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Pelayan log masuk VPN Fleet Manager |
| Pengagih NTRIP anda | 2101 (atau mengikut tetapan) | TCP, TLS pilihan | Pembetulan RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (dan 443 sebagai gantian) | UDP | Terowong VPN |
| Pembekal DNS anda | 443 | HTTPS | Kemas kini DNS dinamik |

## Dalam drone (hanya tempatan)

Port ini digunakan antara perkhidmatan UAVcast-Pro sendiri dan tidak memerlukan peraturan tembok api:

| Port | Apa |
| --- | --- |
| 6379 | Redis, bas mesej dalaman |
| 12550, 12551 | Penghala telemetri ke aplikasi UAVcast-Pro dan ke klien NTRIP |
| 8090 | Pendengar HTTP penyuntik (dicapai melalui `/api/inject/…` pada port 80) |
| 9997 | API pelayan media |
| 5000 | API perkhidmatan latar belakang UAVcast-Pro, digunakan oleh antara muka web |

## Peraturan tembok api untuk stesen darat

**Windows**

```powershell
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600-5602 -Action Allow
```

**Linux (UFW)**

```bash
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
sudo ufw allow 5600:5602/udp comment 'UAV Video and audio'
```

Tambahkan lebih banyak port jika anda menggunakan port telemetri atau video lain, atau beberapa drone melalui pengikatan strim Fleet Manager.

Source: https://docs.uavmatrix.com/ms/reference/ports-and-protocols/
