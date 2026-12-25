# Kendaraan, Output, dan Pra-terbang

> Arm, lepas landas, ubah mode terbang, dan periksa kesehatan kendaraan di MavCraft GCS. Gerakkan servo dan relay, jalankan fungsi RC aux, dan atur daftar periksa pra-terbang.

Tiga tab di tepi kanan ini berkaitan dengan kendaraan di depan Anda.

## Aksi

![Bagian Aksi di panel Kendaraan: Geser untuk arm, Arm dan lepas landas 10 m, Arm dan mulai misi, RTL, Land, Ketinggian lepas landas 10 m, dan Kecepatan darat dengan tombol Atur](https://docs.uavmatrix.com/id/img/mavcraft/settings/vehicle-actions.webp)

- **Geser untuk arm:** seret tuasnya sampai ke ujung. Geser lagi untuk men-disarm.
- **Arm dan lepas landas:** melakukan arm dan naik ke **Ketinggian lepas landas** yang Anda atur di bawah tombol-tombol.
- **Arm dan mulai misi:** menerbangkan misi yang ada di kendaraan.
- **RTL** kembali ke home. **Land** mendarat di posisi kendaraan saat ini.
- **Kecepatan darat:** mengubah kecepatan saat terbang.

> **bahaya**
>
> Motor bisa langsung menyala begitu kendaraan armed. Jauhkan orang dari baling-baling, dan lepaskan baling-baling saat Anda menguji di meja kerja.

## Mode terbang

![Bagian Mode terbang dengan satu tombol untuk setiap mode, seperti Stabilize, Guided, Loiter, dan RTL](https://docs.uavmatrix.com/id/img/mavcraft/settings/vehicle-modes.webp)

Klik mode untuk berpindah ke sana. Daftar ini menampilkan mode yang dimiliki kendaraan ini. Saat kendaraan armed, MavCraft bertanya dulu sebelum berpindah ke mode yang memerlukan stik pilot.

## Kesehatan

![Bagian Kesehatan: RC OK, varians EKF 0.10, getaran, beban CPU, dan kualitas link, dengan nilai baik berwarna hijau](https://docs.uavmatrix.com/id/img/mavcraft/settings/vehicle-health.webp)

- **Varians EKF:** seberapa yakin autopilot akan posisinya. Hijau berarti baik. ArduPilot memperingatkan pada 0.8.
- **Getaran:** di ketiga sumbu, dalam m/s². Tetap di bawah 30.
- **Beban CPU** flight controller.
- **Link:** pesan per detik, dan berapa yang hilang.

## Setup dan kalibrasi

![Bagian Setup dan kalibrasi dengan tombol untuk setiap halaman setup, dan Restart kendaraan](https://docs.uavmatrix.com/id/img/mavcraft/settings/vehicle-setup.webp)

Setiap tombol membuka halaman di **Setup**, misalnya frame, kompas, radio, dan tes motor. **Restart kendaraan** memulai ulang flight controller. Tombol ini hanya berfungsi saat kendaraan disarmed.

## Output

Tab **Output** menggerakkan servo dan menyalakan atau mematikan relay secara manual, misalnya untuk gripper, lampu, atau pemicu kamera.

> **peringatan**
>
> Output yang menggerakkan motor atau permukaan kendali dapat menggerakkan kendaraan. MavCraft menyembunyikannya sampai Anda mengklik **+4 output motor**, dan bertanya dulu sebelum mengirim apa pun ke sana atau saat kendaraan armed. Lepaskan baling-baling sebelum menguji.

### Output servo

![Bagian Output servo: satu baris untuk setiap output dengan tombol Rendah, Tengah, Tinggi, dan Ganti. Output 9 bernama Gripper dan output 10 bernama Lampu](https://docs.uavmatrix.com/id/img/mavcraft/settings/outputs-servos.webp)

- **Rendah**, **Tengah**, dan **Tinggi** mengirim nilai PWM itu. **Ganti** berpindah ke Rendah atau Tinggi, mana pun yang lebih jauh.
- Klik ikon pensil untuk **memberi nama output** dan mengatur nilai Rendah dan Tinggi-nya. Nilai awalnya 1100 dan 1900 µs, dan disimpan untuk kendaraan ini.
- ArduPilot hanya membiarkan Anda menggerakkan output yang belum ditetapkan, RC passthrough, gripper, atau sprayer. Output lainnya diberi tanda **sedang dipakai**.

### Relay

![Bagian Relay dengan satu relay bernama Spotlight dan tombol Mati, Nyala, dan Ganti](https://docs.uavmatrix.com/id/img/mavcraft/settings/outputs-relays.webp)

Satu baris untuk setiap relay yang disiapkan di kendaraan. Klik ikon pensil untuk memberi nama.

Tidak ada relay di daftar? Atur fungsi dan pin relay di Parameter, misalnya:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Fungsi aux

![Bagian Fungsi aux dengan baris untuk Camera Trigger, Gripper, Fence Enable, dan Relay2 On/Off, masing-masing dengan Rendah, Tengah, dan Tinggi](https://docs.uavmatrix.com/id/img/mavcraft/settings/outputs-aux.webp)

Menjalankan salah satu fungsi RC aux ArduPilot tanpa sakelar di pemancar. Pilih fungsi di daftar, lalu klik **Rendah**, **Tengah**, atau **Tinggi** seolah-olah Anda menggerakkan sakelar. Klik **+** untuk menambah baris. Baris disimpan untuk kendaraan ini.

### Output PX4

![Bagian Aktuator Offboard di kendaraan PX4: Aktuator 1 di MAIN 5 dan Aktuator 2 di MAIN 6, dengan Rendah, Tengah, dan Tinggi](https://docs.uavmatrix.com/id/img/mavcraft/settings/px4-actuators.webp)

Pada PX4 Anda bisa menggerakkan output yang diatur ke **Offboard Actuator Set 1** sampai **6**. Atur fungsi itu di **Setup › Aktuator** dulu. **Output langsung** menampilkan nilai di setiap output saat ini.

## Pra-terbang

Tab **Pra-terbang** menampilkan daftar periksa Anda, dengan daftar terpisah untuk copter, pesawat, VTOL, dan rover. MavCraft memilih daftar yang sesuai dengan kendaraan yang tersambung. Penghitung di bagian atas menunjukkan berapa item yang sudah lulus.

### Pemeriksaan autopilot

![Bagian Pemeriksaan autopilot: Tidak bisa arm, dengan Kompas belum dikalibrasi dalam merah dan tombol Perbaiki](https://docs.uavmatrix.com/id/img/mavcraft/settings/preflight-autopilot.webp)

Apa yang dikatakan autopilot sendiri tentang arming. Jika tidak bisa arm, setiap alasan tercantum di sini, dan **Perbaiki** membuka halaman tempat Anda bisa menyelesaikannya.

### Pemeriksaan otomatis

![Bagian Otomatis: fix GPS, satelit, baterai, EKF, dan pemeriksaan lain dengan titik hijau, kuning, atau merah, nilai saat ini, dan batasnya](https://docs.uavmatrix.com/id/img/mavcraft/settings/preflight-automatic.webp)

MavCraft membaca ini dari kendaraan. Hijau berarti lulus, merah berarti belum, dan kuning berarti belum ada informasi. Angka abu-abu di kanan adalah batasnya. Klik ikon pensil di bagian atas panel untuk mengubah batas, atau untuk menambah dan menghapus pemeriksaan.

### Pemeriksaan manual

![Bagian Manual: daftar kotak centang, seperti Baling-baling terpasang kencang dan tidak rusak, dan Baterai diikat](https://docs.uavmatrix.com/id/img/mavcraft/settings/preflight-manual.webp)

Hal-hal yang hanya bisa Anda lihat. Centang saat Anda berjalan mengelilingi kendaraan. Centangan dihapus setelah setiap penerbangan. Gunakan ikon pensil untuk menulis item sendiri.

### Opsi

![Bagian Opsi dengan Beri peringatan saat arming aktif](https://docs.uavmatrix.com/id/img/mavcraft/settings/preflight-options.webp)

**Beri peringatan saat arming** bertanya dulu jika Anda menggeser untuk arm saat masih ada item yang belum dicentang. Opsi ini tidak pernah menghalangi arming.

Source: https://docs.uavmatrix.com/id/mavcraft/settings/vehicle/
