# Simulator

> Mulakan autopilot ArduPilot atau PX4 sebenar dengan kopter, kapal terbang, VTOL, rover atau kapal selam simulasi pada komputer anda sendiri daripada MavCraft GCS, dan uji misi sebelum anda menerbangkan.

Laci **Simulator** menjalankan kod ArduPilot atau PX4 sebenar pada komputer anda dengan kenderaan simulasi. Gunakannya untuk belajar, dan untuk menguji misi atau tetapan keselamatan sebelum anda menerbangkannya.

Klik **Simulator** pada bar atas semasa tiada kenderaan disambungkan, atau klik kanan peta Terbang dan pilih **Simulasi di sini**.

## Mulakan kenderaan simulasi

![Laci Simulator: kedudukan home, ArduPilot atau PX4, jenis kenderaan, model, perisian tegar, haluan, kelajuan sim, bilangan kenderaan, dan butang Mula dan sambung](https://docs.uavmatrix.com/ms/img/mavcraft/settings/sim-drawer.webp)

1. **Home:** seret pin oren pada peta ke tempat kenderaan patut bermula.
2. Pilih **ArduPilot** atau **PX4**, jenis kenderaan dan **Model**.
3. Pilih versi **Perisian tegar**. **Stabil** ialah yang biasa.
4. Klik **Mula dan sambung**.

Simulator dimuat turun kali pertama, beberapa MB. Selepas itu ia berfungsi luar talian. Kenderaan kemudian berkelakuan seperti yang sebenar: ARM, tukar mod, muat naik misi.

- **Kelajuan sim** menjadikan masa lebih pantas, contohnya untuk menguji misi yang panjang.
- **Kenderaan** memulakan kawanan. Setiap kenderaan mendapat ID sendiri, 5 m antara satu sama lain.
- **Padam parameter** bermula daripada tetapan lalai dan bukan tetapan dari kali lepas.
- **Berjalan** menyenaraikan kenderaan, dengan **Mulakan semula** dan **Henti**.

Untuk menguji satu rancangan, buka [Rancang](https://docs.uavmatrix.com/ms/mavcraft/plan/) dan pilih **Terbang dalam simulator**. Rancangan itu dimuat naik untuk anda.

> **Windows dan PX4**
>
> Pada Windows, PX4 berjalan dalam WSL. Jika anda tidak mempunyainya, jalankan ini sekali dalam PowerShell sebagai pentadbir dan mulakan semula Windows:
>
> ```powershell
> wsl --install
> ```

## Lanjutan

![Bahagian Lanjutan: medan untuk baris arahan tambahan dengan --rate 400 sebagai contoh, dan Guna binaan SITL saya sendiri](https://docs.uavmatrix.com/ms/img/mavcraft/settings/sim-advanced.webp)

- **Baris arahan tambahan:** pilihan yang dihantar kepada simulator. Untuk PX4, taip parameter sebagai `NAME=VALUE`.
- **Guna binaan SITL saya sendiri:** menjalankan program yang anda bina sendiri. Anda memerlukannya pada macOS, atau untuk perisian tegar yang telah anda ubah.

```bash
git clone --recurse-submodules https://github.com/ArduPilot/ardupilot
cd ardupilot
./waf configure --board sitl
./waf copter
# kemudian pilih build/sitl/bin/arducopter
```

Untuk gambaran pantas tanpa sebarang persediaan, gunakan [demo](https://docs.uavmatrix.com/ms/mavcraft/connections/#demo) sebagai gantinya.

Source: https://docs.uavmatrix.com/ms/mavcraft/simulator/
