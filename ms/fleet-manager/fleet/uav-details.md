# Butiran UAV

> Halaman dron di Fleet Manager memaparkan telemetri langsung dan kesihatan komputer pendamping, terminal SSH dan log MAVLink, serta but semula atau buang.

Setiap dron mempunyai halamannya sendiri. Buka dengan **Butiran** pada kad [Armada](https://docs.uavmatrix.com/ms/fleet-manager/fleet/), dari papan pemuka, atau dengan **Lihat UAV** di hujung pemasangan.

Pengepala memaparkan nama, lencana status langsung, **Perlu dipasangkan semula** jika perlu, organisasi, **ID** peranti dan **Kali terakhir dilihat**. Pemilik dan Admin juga mendapat **Namakan semula** dan **Buang**.

Halaman ini mempunyai empat tab: **Gambaran keseluruhan**, **Terminal**, **Log** dan **Tindakan**.

## Gambaran keseluruhan

Data langsung, dihantar ke pelayar semasa ia tiba.

![Tab Gambaran keseluruhan butiran UAV dengan kad Aplikasi UAVcast dan kad MAVLink / Pengawal penerbangan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Tab Gambaran keseluruhan bagi VTOL yang diarmkan dalam AUTO: kad Aplikasi UAVcast dengan Suhu CPU, CPU, Memori dan Cakera, dan kad MAVLink / Pengawal penerbangan dengan bateri, GPS, ketinggian dan haluan.*

**Aplikasi UAVcast** menerangkan komputer pendamping: keadaan sambungan (**Bersambung**, **Menunggu data...** atau **Menyambung...**), **Nama hos**, **Masa hidup**, **Suhu CPU**, penggunaan **CPU**, **Memori** dan **Cakera**, perkhidmatan UAVcast-Pro dan keadaannya, serta alamat rangkaian dron (LAN dan VPN). Ia juga mempunyai butang untuk [membuka UAVcast-Pro dari jauh](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-uavcast/): **Buka melalui proksi** dan, apabila dron berada pada VPN, **Buka melalui VPN**.

**MAVLink / Pengawal penerbangan** menunjukkan apa yang dilaporkan oleh pengawal penerbangan: **DIARMKAN** atau **DINYAHDIARMKAN**, bendera **FAILSAFE** dan **Failsafe GCS**, **Bateri**, **GPS** (satelit dan kedudukan), **Ketinggian** dan **Haluan**.

> **Pantau Suhu CPU pada hari panas**
>
> Raspberry Pi yang panas akan menjadi perlahan, dan video ialah perkara pertama yang terjejas. Jika **Suhu CPU** meningkat semasa penerbangan, lihat [Voltan rendah dan throttling](https://docs.uavmatrix.com/ms/troubleshooting/undervoltage-and-throttling/).

### Stesen darat bersambung

Di bawah kad, **Stesen darat bersambung** menyenaraikan stesen darat yang menerima strim dron ini, dengan suis **Video** dan **Telemetri** serta **Jeda** / **Teruskan**. **Tambah GCS** (Pemilik dan Admin) mengikat stesen darat lain kepada dron ini. Ia mencipta pengikatan strim yang sama dengan **Rangkaian → Pengikatan strim**, dengan port kosong seterusnya pada stesen darat itu, dan menghantar destinasi baharu kepada dron. Lihat [Pengikatan strim](https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/).

## Terminal

Sesi SSH pelayar ke komputer pendamping, melalui sambungan disulitkan Fleet Manager. Tiada port forwarding dan tiada VPN diperlukan. Pemilik dan Admin sahaja. Dron mesti dalam talian.

Pilih **Connect** untuk membuka shell. Butang arahan pantas menjalankan semakan biasa untuk anda: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` dan `ps aux`. **Disconnect** menutup sesi.

![Tab Terminal dengan sesi SSH yang memaparkan output df -h dan butang arahan pantas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Tab Terminal yang disambungkan kepada dron lapangan, selepas menjalankan arahan pantas df -h.*

> **Ini ialah shell langsung pada pesawat**
>
> Terminal ialah shell sebenar pada komputer pendamping. Memulakan semula perkhidmatan atau rangkaian semasa dron berada di udara boleh memutuskan telemetri dan video. Gunakannya di darat melainkan anda tahu apa yang dilakukan oleh sesuatu arahan.

## Log

Paparan langsung mesej telemetri dan heartbeat yang dihantar dron kepada Fleet Manager, dengan penapis **Telemetri** dan **Degupan**, **Tatal auto**, **Jeda** dan kosongkan. **Muat turun log** menyimpan apa yang dipaparkan kepada fail teks (`mavlink-log-<id>-<time>.txt`), yang berguna untuk dihantar melalui e-mel kepada sokongan bersama nombor tiket anda (tiket hanya menerima imej).

Ini ialah log langsung, bukan arkib log penerbangan. Fleet Manager menyimpan telemetri untuk [sejarah penerbangan](https://docs.uavmatrix.com/ms/fleet-manager/map/flight-history/), tetapi tidak menyimpan atau mengeksport fail DataFlash atau `.tlog`. Fail tersebut kekal pada pengawal penerbangan dan dalam perisian stesen darat anda.

![Tab Log yang menstrim senarai entri telemetri dan heartbeat yang bergulir, dengan suis Telemetri, Degupan dan Tatal auto](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Tab Log yang menstrim entri TELEMETRY dan HEARTBEAT, dengan Telemetri, Degupan dan Tatal auto dihidupkan.*

## Tindakan

**Tindakan sistem** ada **But semula** (mulakan semula komputer pendamping) dan **Matikan** (matikan kuasa komputer pendamping). Kedua-duanya memerlukan dron dalam talian. Untuk mengesahkan, anda menaip nama tindakan itu.

Tindakan ini hanya berlaku pada komputer pendamping, bukan pada pengawal penerbangan. Matikan tidak boleh dibatalkan dari jauh: seseorang perlu memutuskan dan menyambung semula kuasa dron di lokasi.

![Tab Tindakan dengan kad Tindakan sistem dan butang But semula dan Matikan](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Tab Tindakan dengan dialog Sahkan But semula terbuka, meminta anda menaip reboot untuk mengesahkan.*

## Namakan semula

Pilih **Namakan semula**, masukkan nama baharu dalam **Edit UAV** dan simpan. Nama itu disegerakkan ke UAVcast-Pro apabila dron dalam talian.

## Buang

**Buang** memadam dron daripada organisasi dan menyahpasangnya. Lihat [Pasangkan semula, buang atau pindahkan dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/
