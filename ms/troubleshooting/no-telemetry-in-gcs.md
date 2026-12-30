# Tiada telemetri dalam QGroundControl atau Mission Planner

> Pengawal penerbangan bersambung dalam UAVcast-Pro tetapi QGroundControl atau Mission Planner terus menunggu? Semak Dayakan Telemetri, IP, UDP 14550 dan VPN.

UAVcast-Pro memaparkan pengawal penerbangan sebagai **Bersambung**, tetapi QGroundControl berkata *Waiting for vehicle connection* atau Mission Planner tamat masa dengan *No heartbeat packets received*. Drone mendengar pengawal penerbangan; telemetri cuma tidak sampai ke stesen darat anda.

Jika UAVcast-Pro sendiri memaparkan **Tiada heartbeat**, betulkan itu dahulu: [Tiada heartbeat MAVLink](https://docs.uavmatrix.com/ms/troubleshooting/no-mavlink-heartbeat/).

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Papan pemuka: Stesen darat Tiada disediakan, atau Tidak menghantar | Tiada destinasi, atau Dayakan Telemetri dimatikan | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Papan pemuka berkata Menghantar, tetapi GCS tidak nampak apa-apa | IP salah, tembok api, atau GCS mendengar pada port lain | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Berfungsi di Wi-Fi, tiada apa melalui 4G | Destinasi ialah IP tempatan dan bukan IP VPN | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Digunakan untuk bersambung melalui TCP 5760, berhenti selepas kemas kini | TCP 5760 ditutup dalam v6.5.0 | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetri dipaparkan, tetapi arahan dan perubahan mod tidak berfungsi | Baca sahaja dihidupkan untuk destinasi ini | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Semakan 1: Adakah telemetri dihantar?

1. Buka **Papan pemuka** dan baca baris **Stesen darat** dalam kad status.

   - **Tiada disediakan**: tiada destinasi. Tambahkan satu dalam langkah 2.
   - **Tidak menghantar**: destinasi wujud tetapi tiada apa yang dihantar.
   - **Menghantar ke … · n paket/s**: telemetri keluar dari drone. Pergi ke semakan 2.

2. Pergi ke **Stesen Darat**. Tekan **Tambah Destinasi** jika senarai itu kosong.

3. Pada kad komputer anda, hidupkan **Dayakan Titik Akhir** dan **Dayakan Telemetri**. Kedua-dua video dan telemetri dimatikan pada destinasi baharu.

4. Masukkan alamat IPv4 komputer dalam **IP atau Hos Destinasi** dan kekalkan **Port telemetri** pada `14550`.

![Bahagian telemetri bagi destinasi dengan Dayakan Telemetri dihidupkan dan Baca sahaja dimatikan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Stesen Darat: destinasi dengan Dayakan Telemetri dihidupkan.*

> **Alamat tidak sah dilangkau**
>
> UAVcast-Pro hanya menerima alamat IPv4 seperti `192.168.1.10`. Jika anda cuba menyimpan nama hos, anda akan mendapat *Masukkan alamat IPv4 yang sah, contohnya 192.168.1.10.* Alamat yang hilang atau tidak sah ditinggalkan daripada penghala telemetri, dan **Semakan sambungan** pada halaman Pengawal penerbangan menyenaraikannya.

## Semakan 2: Pastikan stesen darat mendengar

UAVcast-Pro menghantar MAVLink melalui UDP ke alamat dan port yang anda tetapkan. Stesen darat mesti mendengar pada port itu.

- **QGroundControl** mendengar pada UDP 14550 secara lalai. Jika anda menukar **Port telemetri**, tambah pautan comm UDP pada port yang sama dalam **Application Settings → Comm Links**.
- **Mission Planner**: pilih **UDP** dalam senarai lungsur di penjuru kanan atas, tekan **Connect** dan terima port `14550`.
- Hanya satu program boleh mendengar pada satu port. Tutup MAVProxy, QGroundControl kedua atau alat lain yang mungkin memegang 14550.
- Benarkan UDP masuk 14550 dalam tembok api. Arahannya ada dalam [Tiada video, semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/#check-3).

## Semakan 3: Gunakan alamat VPN melalui selular

Melalui 4G drone tidak dapat mencapai alamat tempatan seperti `192.168.1.20`. Letakkan alamat VPN komputer anda (rangkaian Tailscale atau ZeroTier anda sendiri) dalam **IP atau Hos Destinasi**.

Dari komputer, ping alamat VPN drone. Jika ping gagal, VPN ialah masalahnya: lihat [VPN bersambung tetapi tidak dapat mencapai drone](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/).

## Semakan 4: TCP 5760 tidak lagi berfungsi

Sejak v6.5.0, penghala telemetri tidak menerima sambungan TCP pada port 5760, jadi hanya stesen darat yang anda tambah dan hidupkan akan menerima data. Jika anda biasa bersambung Mission Planner melalui TCP 5760, tambahkan komputer anda sebagai destinasi dan bersambung melalui UDP.

## Semakan 5: Arahan diabaikan

Jika telemetri dipaparkan tetapi ARM, perubahan mod atau muat naik misi tidak berbuat apa-apa, semak **Baca sahaja** pada destinasi itu. Baca sahaja menyekat semua yang akan mengubah kenderaan (arahan, perubahan mod, serta penulisan parameter dan misi), jadi stesen darat hanya boleh menonton. Ini terpakai dari UAVcast-Pro 6.5.3; pada versi lebih awal, Baca sahaja tidak menyekat penulisan parameter. Sesetengah stesen darat menunjukkan amaran dalam mod ini kerana sesetengah permintaannya tidak dijawab.

## Masih tiada apa-apa?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pengurus Mavlink** dipilih dan hantar kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nyatakan perisian stesen darat yang anda guna dan alamat IPnya.

Berkaitan: [Stesen Darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/) · [Rujukan port dan protokol](https://docs.uavmatrix.com/ms/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/
