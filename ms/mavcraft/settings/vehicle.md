# Kenderaan, Output dan Pra-penerbangan

> ARM, berlepas, tukar mod penerbangan dan semak kesihatan kenderaan dalam MavCraft GCS. Gerakkan servo dan geganti, jalankan fungsi aux RC, dan sediakan senarai semak pra-penerbangan.

Tiga tab ini di tepi kanan berkaitan kenderaan di depan anda.

## Tindakan

![Bahagian Tindakan dalam laci Kenderaan: Luncur untuk ARM, ARM dan berlepas 10 m, ARM dan mulakan misi, RTL, Mendarat, Ketinggian berlepas 10 m, dan Kelajuan darat dengan butang Tetapkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/vehicle-actions.webp)

- **Luncur untuk ARM:** seret pemegang sehingga ke hujung. Luncur sekali lagi untuk menyahdiarmkan.
- **ARM dan berlepas:** ARM dan naik ke **Ketinggian berlepas** yang anda tetapkan di bawah butang.
- **ARM dan mulakan misi:** menerbangkan misi yang ada pada kenderaan.
- **RTL** pulang ke titik asal. **Mendarat** mendarat di tempat kenderaan berada.
- **Kelajuan darat:** menukar kelajuan semasa terbang.

> **bahaya**
>
> Motor boleh mula sebaik sahaja kenderaan diarmkan. Jauhkan orang dari bilah, dan tanggalkan bilah apabila anda menguji di bangku.

## Mod penerbangan

![Bahagian Mod penerbangan dengan satu butang bagi setiap mod, seperti Stabilize, Guided, Loiter dan RTL](https://docs.uavmatrix.com/ms/img/mavcraft/settings/vehicle-modes.webp)

Klik satu mod untuk menukar kepadanya. Senarai memaparkan mod yang ada pada kenderaan ini. Semasa kenderaan diarmkan, MavCraft bertanya sebelum ia menukar kepada mod yang memerlukan kayu kawalan juruterbang.

## Kesihatan

![Bahagian Kesihatan: RC OK, varians EKF 0.10, getaran, beban CPU dan kualiti pautan, dengan nilai baik dalam hijau](https://docs.uavmatrix.com/ms/img/mavcraft/settings/vehicle-health.webp)

- **Varians EKF:** sejauh mana autopilot yakin dengan kedudukannya. Hijau bermakna baik. ArduPilot memberi amaran pada 0.8.
- **Getaran:** pada tiga paksi, dalam m/s². Kekalkan di bawah 30.
- **Beban CPU** pengawal penerbangan.
- **Pautan:** mesej sesaat, dan berapa banyak yang hilang.

## Persediaan dan penentukuran

![Bahagian Persediaan dan penentukuran dengan butang bagi setiap halaman persediaan, dan But semula kenderaan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/vehicle-setup.webp)

Setiap butang membuka halaman dalam **Persediaan**, seperti rangka, kompas, radio dan ujian motor. **But semula kenderaan** memulakan semula pengawal penerbangan. Ia hanya berfungsi semasa kenderaan dinyahdiarmkan.

## Output

Tab **Output** menggerakkan servo dan menukar geganti secara manual, untuk pencengkam, lampu atau pencetus kamera.

> **amaran**
>
> Output yang menggerakkan motor atau permukaan kawalan boleh menggerakkan kenderaan. MavCraft menyembunyikannya sehingga anda klik **+4 output motor**, dan bertanya sebelum ia menghantar apa-apa kepadanya atau semasa kenderaan diarmkan. Tanggalkan bilah sebelum anda menguji.

### Output servo

![Bahagian Output servo: satu baris bagi setiap output dengan butang Rendah, Tengah, Tinggi dan Tukar. Output 9 dinamakan Gripper dan output 10 Lampu](https://docs.uavmatrix.com/ms/img/mavcraft/settings/outputs-servos.webp)

- **Rendah**, **Tengah** dan **Tinggi** menghantar nilai PWM itu. **Tukar** pergi ke Rendah atau Tinggi, yang mana lebih jauh.
- Klik pensel untuk **menamakan output** dan tetapkan nilai Rendah dan Tinggi. Ia bermula pada 1100 dan 1900 µs, dan disimpan untuk kenderaan ini.
- ArduPilot hanya membenarkan anda menggerakkan output yang tidak diberikan, RC passthrough, gripper atau sprayer. Yang lain ditanda **digunakan**.

### Geganti

![Bahagian Geganti dengan satu geganti dinamakan Spotlight dan butang Mati, Hidup dan Tukar](https://docs.uavmatrix.com/ms/img/mavcraft/settings/outputs-relays.webp)

Satu baris bagi setiap geganti yang disediakan pada kenderaan. Klik pensel untuk menamakannya.

Tiada geganti dalam senarai? Tetapkan fungsi dan pin geganti dalam Param, contohnya:

```text
RELAY1_FUNCTION  1
RELAY1_PIN       54
```

### Fungsi aux

![Bahagian Fungsi aux dengan baris untuk Camera Trigger, Gripper, Fence Enable dan Relay2 On/Off, masing-masing dengan Rendah, Tengah dan Tinggi](https://docs.uavmatrix.com/ms/img/mavcraft/settings/outputs-aux.webp)

Menjalankan salah satu fungsi aux RC ArduPilot tanpa suis pada pemancar. Pilih fungsi dalam senarai, kemudian klik **Rendah**, **Tengah** atau **Tinggi** seolah-olah anda menggerakkan suis. Klik **+** untuk menambah baris. Baris disimpan untuk kenderaan ini.

### Output PX4

![Bahagian penggerak Offboard pada kenderaan PX4: Actuator 1 pada MAIN 5 dan Actuator 2 pada MAIN 6, dengan Rendah, Tengah dan Tinggi](https://docs.uavmatrix.com/ms/img/mavcraft/settings/px4-actuators.webp)

Pada PX4 anda boleh menggerakkan output yang ditetapkan kepada **Offboard Actuator Set 1** hingga **6**. Tetapkan fungsi itu di bawah **Persediaan › Penggerak** dahulu. **Output langsung** memaparkan nilai pada setiap output sekarang.

## Pra-penerbangan

Tab **Pra-penerbangan** memaparkan senarai semak anda, dengan senarai berasingan untuk copter, pesawat, VTOL dan rover. MavCraft memilih senarai yang sesuai dengan kenderaan yang bersambung. Pembilang di bahagian atas menunjukkan berapa banyak item yang telah lulus.

### Semakan autopilot

![Bahagian Semakan autopilot: Tidak boleh ARM, dengan Kompas belum ditentukur dalam merah dan pautan Betulkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/preflight-autopilot.webp)

Apa yang autopilot sendiri katakan tentang ARM. Jika ia tidak boleh ARM, setiap sebab disenaraikan di sini, dan **Betulkan** membuka halaman tempat anda boleh menyelesaikannya.

### Semakan automatik

![Bahagian Automatik: fix GPS, satelit, bateri, EKF dan semakan lain dengan titik hijau, kuning atau merah, nilai sekarang dan had](https://docs.uavmatrix.com/ms/img/mavcraft/settings/preflight-automatic.webp)

MavCraft membaca semua ini daripada kenderaan. Hijau bermaksud lulus, merah bermaksud tidak lulus, dan kuning bermaksud belum ada maklumat. Nombor kelabu di sebelah kanan ialah had. Klik pensel di bahagian atas laci untuk menukar had, atau untuk menambah dan membuang semakan.

### Semakan manual

![Bahagian Manual: senarai kotak semak, seperti Bilah kukuh dan tidak rosak, dan Bateri diikat](https://docs.uavmatrix.com/ms/img/mavcraft/settings/preflight-manual.webp)

Perkara yang hanya anda boleh lihat. Tandakannya semasa anda berjalan di sekeliling kenderaan. Tanda dikosongkan selepas setiap penerbangan. Gunakan pensel untuk menulis item anda sendiri.

### Pilihan

![Bahagian Pilihan dengan Beri amaran semasa ARM dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/preflight-options.webp)

**Beri amaran semasa ARM** bertanya dahulu jika anda meluncur untuk ARM dengan item yang belum selesai. Ia tidak sekali-kali menghalang ARM.

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/vehicle/
