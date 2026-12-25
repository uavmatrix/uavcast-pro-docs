# Port dan protokol

> Setiap port yang dipakai UAVcast-Pro dan Fleet Manager: MAVLink UDP 14550, video UDP 5600, kamera 2 dan audio, web, pratinjau, RTSP, NTRIP, dan MQTT 8883.

Gunakan halaman ini untuk mengatur firewall di stasiun darat, di jaringan drone, dan di jaringan perusahaan. Nilai bawaan ditampilkan; jika port bisa diubah, nama pengaturannya disebutkan.

## Stasiun darat: trafik masuk

UAVcast-Pro **mengirim** telemetri dan video ke setiap stasiun darat. Stasiun darat hanya perlu menerima UDP masuk; tidak ada yang perlu mendengarkan di drone untuk ini.

| Port (bawaan) | Protokol | Fungsi | Pengaturan |
| --- | --- | --- | --- |
| **14550** | UDP | Telemetri MAVLink, dua arah setelah GCS merespons | **Stasiun Darat → Port telemetri** |
| **5600** | UDP | Video: H.264 dalam RTP, payload type 96 | **Port video** |
| **Port video + 1** (5601) | UDP | Video kamera 2 saat **Dual stream** aktif | **Port video (Kamera 2)** (kosong = Port video + 1) |
| **Port video + 2** (5602) | UDP | Audio: Opus (payload type 97) atau AAC (98) dalam RTP, saat **Kirim audio ke stasiun darat** aktif | Mengikuti **Port video** |

> **TCP 5760 ditutup**
>
> Sejak v6.5.0, router telemetri tidak lagi mendengarkan TCP 5760. Stasiun darat terhubung lewat UDP ke tujuan yang Anda tambahkan.

**Dengan binding stream Fleet Manager**, drone pertama yang dihubungkan ke stasiun darat memakai 5600/14550, dan setiap drone tambahan mendapat blok port sendiri: satu port video dengan ruang untuk kamera 2 dan audio di belakangnya, serta satu port telemetri. Baca port pada setiap binding.

## Drone: layanan yang Anda hubungi

| Port | Protokol | Fungsi | Keterangan |
| --- | --- | --- | --- |
| **80** | TCP (HTTP) | Antarmuka web | Ubah di **Aplikasi → Pengaturan → Port server** (80 atau lebih tinggi). |
| **8889** | TCP (HTTP) | Pratinjau langsung di browser (WebRTC) | Dipakai oleh **Kamera → Pratinjau langsung** dan jendela video Peta penerbangan. |
| 8189 | UDP | Media WebRTC untuk pratinjau langsung | Bawaan media server. |
| **9996** | TCP (HTTP) | Pemutaran rekaman | Dipakai oleh pustaka rekaman dan pemutar tinjauan penerbangan. |
| **8554** | TCP (RTSP) | Salinan RTSP dari stream kamera (`/camera`, `/camera2`) | Tersedia selama pratinjau langsung atau rekaman aktif. |
| 8888 | TCP (HTTP) | Salinan HLS dari stream kamera | Tidak dipakai oleh antarmuka web. |
| Injektor HTTP | TCP (HTTP) | `http://<drone>/api/inject/<token>` | Disajikan di port antarmuka web. Lihat [Injektor](https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/). |
| Injektor UDP | UDP | Pilihan Anda (14600 adalah nilai aman) | Diatur per injektor di **Flight controller → Injektor**. |

Lewat VPN, port-port ini harus bisa dijangkau di alamat VPN drone. Tidak perlu port forwarding di sisi seluler.

## Drone: trafik keluar

Drone membuka koneksi ini sendiri. Jaringan yang hanya mengizinkan trafik web akan memblokir sebagian di antaranya.

| Tujuan | Port | Protokol | Fungsi |
| --- | --- | --- | --- |
| Stasiun darat | 14550, 5600 (+1, +2) | UDP | Telemetri, video, audio |
| `uavmatrix.com` | 443 | HTTPS | Aktivasi lisensi dan pemeriksaan berkala |
| `install.uavmatrix.com` | 443 | HTTPS | Installer dan pembaruan |
| `fleet-manager.uavmatrix.com` | 443 | HTTPS | Pemasangan Fleet Manager |
| Broker Fleet Manager | **8883** | MQTT melalui TLS (sertifikat klien) | Status, telemetri, dan perintah Fleet Manager |
| `vpn-connect.uavmatrix.com` | 443 | HTTPS | Server login VPN Fleet Manager |
| Caster NTRIP Anda | 2101 (atau sesuai pengaturan) | TCP, TLS opsional | Koreksi RTCM |
| ZeroTier / Tailscale | ZeroTier 9993, Tailscale 41641 (dan 443 sebagai cadangan) | UDP | Terowongan VPN |
| Penyedia DNS Anda | 443 | HTTPS | Pembaruan DNS dinamis |

## Dalam drone (hanya lokal)

Port-port ini dipakai di antara service UAVcast-Pro sendiri dan tidak memerlukan aturan firewall:

| Port | Fungsi |
| --- | --- |
| 6379 | Redis, bus pesan internal |
| 12550, 12551 | Router telemetri ke aplikasi UAVcast-Pro dan ke klien NTRIP |
| 8090 | Listener HTTP injektor (diakses lewat `/api/inject/…` di port 80) |
| 9997 | API media server |
| 5000 | API service latar belakang UAVcast-Pro, dipakai oleh antarmuka web |

## Aturan firewall untuk stasiun darat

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

Tambahkan port lain jika Anda memakai port telemetri atau video yang berbeda, atau beberapa drone lewat binding stream Fleet Manager.

Source: https://docs.uavmatrix.com/id/reference/ports-and-protocols/
