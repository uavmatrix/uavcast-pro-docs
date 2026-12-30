# Simulator

> Jalankan autopilot ArduPilot atau PX4 yang asli dengan kopter, pesawat, VTOL, rover, atau kapal selam simulasi di komputer Anda dari MavCraft GCS, lalu uji misi sebelum terbang.

Panel samping **Simulator** menjalankan kode ArduPilot atau PX4 yang asli di komputer Anda dengan kendaraan simulasi. Gunakan untuk belajar, dan untuk menguji misi atau pengaturan keselamatan sebelum Anda menerbangkannya.

Klik **Simulator** di bilah atas saat tidak ada kendaraan yang terhubung, atau klik kanan peta Terbang lalu pilih **Simulasi di sini**.

## Mulai kendaraan simulasi

![Panel samping Simulator: home, ArduPilot atau PX4, jenis kendaraan, model, firmware, heading, kecepatan sim, jumlah kendaraan, dan tombol Mulai dan hubungkan](https://docs.uavmatrix.com/id/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** seret pin oranye di peta ke tempat kendaraan harus mulai.
2. Pilih **ArduPilot** atau **PX4**, jenis kendaraan, dan **Model**.
3. Pilih versi **Firmware**. **Stabil** adalah pilihan yang biasa dipakai.
4. Klik **Mulai dan hubungkan**.

Simulator diunduh pertama kali, sekitar beberapa MB. Setelah itu simulator berjalan luring. Kendaraan lalu berperilaku seperti kendaraan sungguhan: di-arm, ganti mode, dan unggah misi.

- **Kecepatan sim** membuat waktu berjalan lebih cepat, misalnya untuk menguji misi yang panjang.
- **Kendaraan** memulai kawanan. Setiap kendaraan mendapat ID sendiri, dengan jarak 5 m satu sama lain.
- **Hapus parameter** memulai dari pengaturan bawaan, bukan dari pengaturan terakhir.
- **Berjalan** menampilkan daftar kendaraan, dengan **Mulai ulang** dan **Berhenti**.

Untuk menguji rencana, buka [Rencana](https://docs.uavmatrix.com/id/mavcraft/plan/) lalu pilih **Terbangkan di simulator**. Rencana itu diunggah untuk Anda.

> **Windows dan PX4**
>
> Di Windows, PX4 berjalan di WSL. Jika belum memasangnya, jalankan perintah ini sekali di PowerShell sebagai administrator, lalu mulai ulang Windows:
>
> ```powershell
> wsl --install
> ```

## Lanjutan

![Bagian Lanjutan: kolom untuk baris perintah tambahan dengan --rate 400 sebagai contoh, dan Pakai build SITL saya sendiri](https://docs.uavmatrix.com/id/img/mavcraft/settings/sim-advanced.webp)

- **Baris perintah tambahan:** opsi yang diteruskan ke simulator. Untuk PX4, ketik parameter sebagai `NAME=VALUE`.
- **Pakai build SITL saya sendiri:** menjalankan program yang Anda bangun sendiri. Anda membutuhkannya di macOS, atau untuk firmware yang sudah Anda ubah.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# lalu pilih build/sitl/bin/arducopter
```

Untuk contoh cepat tanpa pengaturan apa pun, gunakan [demo](https://docs.uavmatrix.com/id/mavcraft/connections/#demo) sebagai gantinya.

Source: https://docs.uavmatrix.com/id/mavcraft/simulator/
