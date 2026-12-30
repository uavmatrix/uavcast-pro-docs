# Injektor

> Gunakan injektor UAVcast-Pro untuk mengirim pembacaan sensor dari skrip, Arduino, atau modem LTE ke aliran MAVLink lewat HTTP, UDP, atau serial, agar QGC dan Mission Planner bisa membacanya.

Injektor memasukkan data dari luar UAVcast-Pro, seperti skrip Python, Arduino, atau sensor di jaringan, ke aliran MAVLink sebagai pesan `NAMED_VALUE_FLOAT` (atau `NAMED_VALUE_INT`). Setiap stasiun darat yang terhubung menerima nilai-nilai tersebut sebagai telemetri biasa: Mission Planner menampilkannya di tab **Status** dan QGroundControl di Inspektor MAVLink. Nilai-nilai ini juga otomatis muncul di dasbor [Aliran data](https://docs.uavmatrix.com/id/uavcast-pro/data-streams/). Buka **Flight controller → Injektor**.

Contoh penggunaan: sensor radiasi, gas, atau cuaca di komputer pendamping, nilai sinyal LTE (RSRP, SINR) untuk pemantauan link, atau nilai yang dihitung oleh skrip Anda sendiri.

## Pilih transport

| Jenis | Cara data masuk | Paling cocok untuk |
| --- | --- | --- |
| **HTTP** | POST JSON ke URL unik dengan token rahasia | Paling mudah. Apa pun yang bisa membuat permintaan HTTP. |
| **UDP** | Paket ke port di drone, berupa baris `NAME=VALUE` atau JSON | Overhead paling rendah, jaringan lokal tepercaya. Tanpa autentikasi. |
| **Serial** | Baris yang dibaca dari perangkat `/dev/tty*` | Sensor yang tersambung dengan kabel, misalnya Arduino lewat USB. |

Jenis tidak bisa diubah setelah Anda membuat injektor.

## Buat injektor

1. Buka **Flight controller → Injektor** dan pilih **Tambah injektor**.
2. Masukkan **Nama** (hanya tampil di antarmuka) dan pilih **Jenis input**.
3. Biarkan **sysid MAVLink** `1` agar nilai-nilai termasuk kendaraan yang sama dengan flight controller, dan **compid MAVLink** `194` (muatan pengguna) kecuali Anda membutuhkan yang lain.
4. Opsional: atur **Awalan nama**, misalnya `BAL_`, sehingga `RAD1` dikirim sebagai `BAL_RAD1`.
5. Untuk UDP atau Serial, isi pengaturan pendengar. Lalu pilih **Buat**.
6. Pilih **Kirim sinyal uji** pada kartu injektor untuk mengirim nilai dan memeriksanya di stasiun darat Anda.

![Tab Injektor dengan tulisan Belum ada injektor, kegunaan umum, transport HTTP, UDP, dan Serial, serta tombol Tambah injektor](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Flight controller → Injektor sebelum injektor pertama: kegunaan umum dan ketiga transport.*

## Kirim data

**HTTP**

Setelah membuat injektor HTTP, kartunya menampilkan **Endpoint HTTP**. URL-nya berbentuk `http://<drone-ip>/api/inject/<token>` dan melewati port antarmuka web biasa. **Salin URL** untuk menyalinnya.

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"name":"RAD1","value":0.077}'
```

```bash
curl -X POST http://192.168.1.50/api/inject/<token> \
  -H "Content-Type: application/json" \
  -d '{"samples":[{"name":"TEMP","value":21.4},{"name":"HUM","value":48}]}'
```

Balasan menghitung apa yang terjadi: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token adalah satu-satunya pelindung. Jika bocor, pilih **Ganti token** dan perbarui klien Anda.

**UDP**

Injektor mendengarkan di **Port** `14600` dan **Alamat bind** `0.0.0.0` (semua antarmuka) secara bawaan. Gunakan `127.0.0.1` jika pengirim berjalan di drone itu sendiri.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Serial**

Injektor membaca baris yang diakhiri karakter baris baru dari **Path perangkat** (bawaan `/dev/ttyUSB0`) pada **Baud rate** (bawaan `115200`). Setiap baris adalah satu sampel: `NAME=VALUE` untuk protokol Key=Value, atau objek JSON. Injektor menyambung ulang sendiri jika perangkat dicabut.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Nama MAVLink maksimal 10 karakter**
>
> Nama `NAMED_VALUE_FLOAT` dibatasi 10 karakter, termasuk awalan. Buat awalan pendek (maksimal 8 karakter) dan nama yang ringkas.

## Referensi pengaturan

| Pengaturan | Bawaan | Nilai | Catatan |
| --- | --- | --- | --- |
| **Nama** | kosong | teks | Label hanya di antarmuka. |
| **Jenis input** | **HTTP** | **HTTP**, **UDP**, **Serial** | Tidak bisa diubah setelah dibuat. |
| **Aktif** | Aktif | Aktif, nonaktif | Nonaktif menyimpan konfigurasi tetapi menghentikan pendengar. |
| **sysid MAVLink** | `1` | 1–255 | Sama seperti flight controller agar nilai dikelompokkan dengan kendaraan itu. |
| **compid MAVLink** | `194` | 0–255 | 194 umum dipakai untuk sensor muatan pengguna. |
| **Awalan nama** | kosong | hingga 8 karakter ASCII | Ditambahkan di depan setiap nama sinyal. |
| **Batas laju (Hz per sinyal)** | `10` | sampel per detik | Sampel berlebih dibuang dan dihitung sebagai **Dibatasi lajunya**. Melindungi link dari pengirim yang tidak terkendali. |
| **Protokol** (UDP, Serial) | **Key=Value (per baris)** | **Key=Value (per baris)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Alamat bind** (UDP) | `0.0.0.0` | alamat IP | `127.0.0.1` hanya menerima pengirim lokal. |
| **Path perangkat** (Serial) | `/dev/ttyUSB0` | path perangkat | Jalankan `ls /dev/tty*` untuk menemukannya. |
| **Baud rate** (Serial) | `115200` |  | Harus sama dengan pengirim. |

Setiap kartu menampilkan penghitung **Diterima**, **Dibatasi lajunya**, dan **Ditolak**, sehingga Anda bisa melihat apakah data masuk dan apakah datanya valid.

Injektor berjalan di dalam layanan UAVcast-Pro dan mulai saat boot, sehingga nilai tetap mengalir tanpa antarmuka web terbuka.

Source: https://docs.uavmatrix.com/id/uavcast-pro/flight-controller/injectors/
