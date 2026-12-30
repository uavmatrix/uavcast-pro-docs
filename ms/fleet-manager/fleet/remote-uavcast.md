# Buka UAVcast-Pro dari jauh

> Capai tetapan UAVcast-Pro dron dari mana-mana melalui proksi terbina dalam Fleet Manager, tanpa VPN dan tanpa pemajuan port.

Anda boleh menukar tetapan UAVcast-Pro dron (kamera, modem, stesen darat dan sebagainya) tanpa berada pada rangkaian yang sama dengan dron. Pada [halaman UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/), kad **Aplikasi UAVcast** mempunyai butang **Open via Proxy**, yang mencapai dron melalui sambungan disulitkan Fleet Manager — mana-mana dron dalam talian, tanpa VPN. Gunakannya untuk perubahan konfigurasi dan pengurusan asas.

Proksi hanya untuk Pemilik dan Admin. Fleet Manager menolak akses kepada Pemerhati dengan mesej **Akses ditolak. Hanya pentadbir boleh mengakses UAVcast dari jauh.**

## Buka melalui proksi

1. Pada halaman UAV, pilih **Buka melalui proksi**.
2. Baca dialog **Akses jauh UAVcast melalui proksi** dan pilih **Teruskan**.
3. UAVcast-Pro dibuka dalam tab baharu pada halaman **Aplikasi**. Log masuk dengan pengguna UAVcast-Pro dron: proksi tidak menghantar log masuk Fleet Manager anda. (Dron yang belum mempunyai pengguna UAVcast-Pro dibuka tanpa log masuk.)

![Dialog Akses jauh UAVcast melalui proksi yang menyenaraikan ciri yang tidak tersedia](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialog Akses jauh UAVcast melalui proksi, menyenaraikan Ciri WebSocket tidak tersedia: telemetri langsung, status sambungan MAVLink dan peta penerbangan.*

Proksi hanya menghantar permintaan halaman biasa, bukan sambungan langsung. **Ciri WebSocket tidak tersedia** bermaksud perkara berikut tidak berfungsi melalui proksi:

- telemetri langsung dan kemas kini masa nyata
- status sambungan MAVLink
- peta penerbangan

Setiap permintaan mempunyai 30 saat untuk selesai. Pada pautan yang perlahan, halaman besar boleh tamat masa dengan **Permintaan tamat masa. UAVcast mungkin tidak dapat dicapai.** Jika dron luar talian, anda akan melihat **Dron luar talian. Antara muka UAVcast tidak tersedia.**

> **Berhati-hati dengan tetapan rangkaian melalui proksi**
>
> Proksi berjalan melalui sambungan internet dron itu sendiri. Jika anda menukar modem, keutamaan rangkaian atau tetapan VPN dan dron kehilangan internet, proksi turut hilang, jadi anda perlukan akses setempat untuk membetulkannya.

Source: https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-uavcast/
