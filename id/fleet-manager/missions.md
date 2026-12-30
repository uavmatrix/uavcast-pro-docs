# Misi

> Gambar misi waypoint di peta, pilih perintah MAVLink dan frame ketinggian, simpan misi untuk seluruh organisasi, lalu unggah ke drone mana pun yang daring.

**Misi** (bilah samping **Manajemen armada → Misi**) adalah perencana waypoint di browser. Misi disimpan untuk organisasi, sehingga siapa pun di tim bisa memuatnya, dan Pemilik atau Admin dapat mengunggahnya ke drone daring mana pun.

![Perencana misi dengan pola survei waypoint pada peta satelit](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Perencana misi dengan gaya Satellite, kisi survei 18 waypoint, Takeoff dan Return to Launch, serta header yang menampilkan 18 waypoint dan total jarak.*

Pengamat dapat membuka dan melihat misi yang tersimpan. Menyimpan, mengunggah, dan menghapus memerlukan peran Pemilik atau Admin.

## Rencanakan misi

1. Pilih **Buat baru** (atau **Misi → Misi baru**).
2. Klik peta untuk menambah waypoint. Seret waypoint untuk memindahkannya. Saat menempatkan waypoint, **WP berikutnya** menampilkan jarak dari waypoint sebelumnya (**Sblm:**) dan dari home (**Home:**).
3. Buka panel waypoint (**n Waypoint**) untuk mengedit tiap baris: **Perintah**, **Parameter**, **Alt**, **Frame**, dan **Radius**. Seret baris untuk mengurutkan ulang. Baris **H** adalah home.
4. Atur **Default:** untuk waypoint baru di bagian atas panel: **Alt** (default 50 m) dan **Radius WP** (default 30 m).

![Panel waypoint dengan kolom perintah, parameter, koordinat, ketinggian, frame, radius, dan jarak](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Panel waypoint dengan Takeoff, beberapa baris Waypoint, Change Speed, dan Return to Launch, dengan Frame diatur ke Relatif.*

### Frame ketinggian

| Frame | Ketinggian diukur dari |
| --- | --- |
| **Relatif** (default) | Posisi home |
| **Absolut** | Permukaan laut rata-rata |
| **Terrain** | Tanah di bawah waypoint (memerlukan data terrain di flight controller) |

### Perintah

Pemilih **Perintah** dapat dicari dan menampilkan perintah misi MAVLink yang dipahami ArduPilot, dikelompokkan sebagai:

- **Navigasi:** Waypoint, Takeoff, Land, Return to Launch, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Delay, dan lainnya.
- **Kondisi:** Delay, Change Alt, Distance, Yaw.
- **Perintah Do:** Change Speed, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition, dan lainnya.

Perintah yang memerlukan parameter (misalnya waktu tunda, loiter turns, kecepatan, atau PWM servo) mendapat kolom yang bisa diedit di **Parameter**.

Batasan: ketinggian 0 hingga 10.000 m, radius 1 hingga 1.000 m, dan minimal satu waypoint.

## Simpan

Pilih **Simpan**, masukkan **Nama** (hingga 100 karakter) dan **Deskripsi** opsional, lalu konfirmasi **Simpan misi**. Header menampilkan **Belum disimpan** selama ada perubahan. **Perbarui misi** menyimpannya. Buka misi yang tersimpan dari **Misi → Misi tersimpan**.

## Unggah ke drone

1. Simpan misi. Misi yang belum disimpan tidak bisa diunggah (**Misi belum disimpan**).
2. Pilih **Unggah ke drone**, pilih UAV di **Pilih UAV**, lalu konfirmasi.
3. Tunggu konfirmasinya. Unggahan habis waktu setelah 30 detik jika drone tidak merespons.

![Dialog Unggah misi ke drone dengan daftar UAV daring](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialog Unggah misi ke drone dengan UAV daring yang bisa dipilih.*

Untuk menerbangkannya, pilih misi di [panel kontrol](https://docs.uavmatrix.com/id/fleet-manager/fleet/remote-control/#mission) drone, lalu pilih **Mulai**. Jika misi di drone berbeda dari misi yang Anda pilih, panel menawarkan **Unggah & mulai**.

## Baca misi dari drone

Di **Misi → Baca dari drone**, pilih drone daring. Misi yang sedang ada di drone akan dimuat ke perencana sebagai **Misi dari *name***. Simpan untuk membuat salinan, misalnya sebelum Anda menimpanya.

> **Periksa misi di stasiun darat sebelum terbang**
>
> Fleet Manager mengunggah tepat apa yang Anda rencanakan. Sebelum penerbangan otomatis, periksa misi dan failsafe kendaraan di QGroundControl atau Mission Planner, seperti yang Anda lakukan pada alat perencanaan lainnya.

Source: https://docs.uavmatrix.com/id/fleet-manager/missions/
