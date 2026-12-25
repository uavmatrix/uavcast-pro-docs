# Akses jauh dengan Tailscale

> Capai dron anda melalui LTE dengan Tailscale dan UAVcast-Pro, tanpa pemajuan port: log masuk melalui URL atau kunci pengesahan, tambah komputer riba sebagai GCS, dan hentikan tamat tempoh kunci.

Tailscale ialah VPN berasaskan WireGuard. Jika pasukan anda sudah menggunakannya, ia cara terpantas untuk mencapai dron melalui 4G: dron dan komputer riba anda menyertai tailnet yang sama dan berkomunikasi pada alamat `100.x.y.z` mereka.

Tiada tailnet? VPN Fleet Manager, yang disertakan dengan lesen anda, melakukan perkara yang sama tanpa akaun Tailscale: lihat [Terbang di luar penglihatan visual melalui 4G](https://docs.uavmatrix.com/ms/guides/bvlos-4g/) dan [Sediakan armada](https://docs.uavmatrix.com/ms/guides/fleet-onboarding/).

**Anda perlukan:** UAVcast-Pro dengan internet pada dron (Wi-Fi atau modem), akaun Tailscale, dan klien Tailscale pada komputer riba anda.

## 1. Log masuk dron ke Tailscale

1. Dalam UAVcast-Pro, buka **Rangkaian Persendirian Maya**.

2. Tetapkan **Dayakan VPN** kepada **Ya** dan **Perkhidmatan** kepada **Tailscale**.

3. Pilih cara untuk log masuk:

   - **Log Masuk Web**: tekan **Jana URL Log Masuk**, kemudian **Sahkan peranti ini** dan log masuk dengan akaun Tailscale anda dalam halaman yang dibuka.
   - **Kunci Pengesahan**: cipta kunci pengesahan dalam konsol admin Tailscale, tampalkannya ke dalam **Kunci Pengesahan**, pilih untuk menetapkan **Nama hos (Pilihan)**, dan tekan **Sambung dengan Kunci Pengesahan**. Guna cara ini apabila anda menyediakan dron untuk orang lain, atau banyak dron sekaligus.

4. Tunggu **Bersambung**. Catat **Alamat IPv4** (100.x.y.z).

![Halaman Rangkaian Persendirian Maya dengan Dayakan VPN Ya, Perkhidmatan Tailscale, tab Fleet Manager, Log Masuk Web dan Kunci Pengesahan, dan Maklumat VPN yang memaparkan Tidak Bersambung](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/private-network.webp)

*Rangkaian Persendirian Maya dengan Perkhidmatan ditetapkan kepada Tailscale, sebelum dron log masuk (Tidak Bersambung). Selepas log masuk, Maklumat VPN memaparkan butiran sambungan.*

> **Matikan tamat tempoh kunci untuk dron**
>
> Kunci peranti Tailscale tamat tempoh, dan dron dengan kunci yang tamat tempoh keluar dari tailnet sehingga seseorang log masuknya semula. Medan **Tamat** menunjukkan bila. Dalam konsol admin Tailscale, nyahdayakan tamat tempoh kunci untuk dron yang anda gunakan.

## 2. Letakkan komputer riba pada tailnet yang sama

Pasang Tailscale pada komputer riba dan log masuk dengan akaun atau tailnet yang sama. Jalankan `tailscale status`: dron mesti berada dalam senarai. Kemudian:

```bash
ping <drone tailscale ip>
```

Buka antara muka web dron di `http://<drone tailscale ip>/`.

## 3. Hantar telemetri dan video ke komputer riba

1. Dalam UAVcast-Pro, pergi ke **Stesen Darat** dan tekan **Tambah Destinasi**.
2. Dalam **IP atau Hos Destinasi**, masukkan alamat IPv4 Tailscale **komputer riba** (jalankan `tailscale ip -4` pada komputer riba).
3. Hidupkan **Dayakan Telemetri** dan **Dayakan Video**.
4. Benarkan UDP 14550 dan 5600 masuk pada tembok api komputer riba. Windows selalunya menganggap penyesuai Tailscale sebagai rangkaian awam.

Buka QGroundControl atau Mission Planner. Telemetri tiba pada UDP 14550 dan video pada UDP 5600.

## 4. Semak kualiti sambungan

Medan **Geganti** pada halaman **Rangkaian Persendirian Maya** menunjukkan sama ada trafik melalui geganti Tailscale. Laluan melalui geganti berfungsi tetapi menambah lengah. Sesetengah pengendali mudah alih selular tidak membenarkan sambungan terus, jadi uji dengan pengendali yang anda terbangkan.

## Penyelesaian masalah

- Tidak dapat ping dron: [VPN bersambung tetapi tidak dapat mencapai dron](https://docs.uavmatrix.com/ms/troubleshooting/vpn-cant-reach-drone/)
- Ping berfungsi, tiada telemetri: [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/)
- Jika dron kemudian dipasangkan dengan Fleet Manager dan anda memilih **Gantikan VPN sedia ada dengan rangkaian Fleet Manager**, ia keluar dari tailnet anda dan menyertai rangkaian organisasi.

Source: https://docs.uavmatrix.com/ms/guides/remote-access-tailscale/
