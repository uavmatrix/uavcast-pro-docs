# Penyuntik

> Gunakan penyuntik UAVcast-Pro untuk menolak bacaan sensor daripada skrip, Arduino atau modem LTE ke dalam strim MAVLink melalui HTTP, UDP atau bersiri, supaya QGC dan Mission Planner dapat melihatnya.

Penyuntik menyalurkan data dari luar UAVcast-Pro, seperti skrip Python, Arduino atau sensor pada rangkaian, ke dalam strim MAVLink sebagai mesej `NAMED_VALUE_FLOAT` (atau `NAMED_VALUE_INT`). Setiap stesen darat yang bersambung menerima nilai itu sebagai telemetri biasa: Mission Planner memaparkannya dalam tab **Status**, dan QGroundControl dalam Pemeriksa MAVLink. Nilai itu juga muncul secara automatik dalam papan pemuka [Strim Data](https://docs.uavmatrix.com/ms/uavcast-pro/data-streams/). Buka **Pengawal penerbangan → Penyuntik**.

Kegunaan biasa: sensor radiasi, gas atau cuaca pada komputer pendamping, nilai isyarat LTE (RSRP, SINR) untuk pemantauan pautan, atau nilai yang dikira oleh skrip anda sendiri.

## Pilih pengangkutan

| Jenis | Cara data tiba | Paling sesuai untuk |
| --- | --- | --- |
| **HTTP** | POST JSON ke URL unik dengan token rahsia | Paling mudah. Apa-apa sahaja yang boleh membuat permintaan HTTP. |
| **UDP** | Paket ke port pada drone, sebagai baris `NAME=VALUE` atau JSON | Beban tambahan paling rendah, rangkaian setempat yang dipercayai. Tiada pengesahan. |
| **Bersiri** | Baris dibaca daripada peranti `/dev/tty*` | Sensor yang disambung terus, seperti Arduino melalui USB. |

Jenis tidak boleh diubah selepas anda mencipta penyuntik.

## Cipta penyuntik

1. Pergi ke **Pengawal penerbangan → Penyuntik** dan pilih **Tambah penyuntik**.
2. Masukkan **Nama** (hanya dipaparkan dalam antara muka) dan pilih **Jenis input**.
3. Kekalkan **sysid MAVLink** `1` supaya nilai tergolong dalam kenderaan yang sama dengan pengawal penerbangan, dan **compid MAVLink** `194` (muatan pengguna) melainkan anda memerlukan yang lain.
4. Pilihan: tetapkan **Awalan nama**, contohnya `BAL_`, supaya `RAD1` dihantar sebagai `BAL_RAD1`.
5. Bagi UDP atau Bersiri, isikan tetapan pendengar. Kemudian pilih **Cipta**.
6. Pilih **Hantar isyarat ujian** pada kad penyuntik untuk menghantar satu nilai, dan semak nilai itu dalam stesen darat anda.

![Tab Penyuntik dengan Tiada penyuntik lagi, kegunaan biasa, pengangkutan HTTP, UDP dan Bersiri, serta butang Tambah penyuntik](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--injectors.webp)

*Pengawal penerbangan → Penyuntik sebelum penyuntik pertama: kegunaan biasa dan tiga pengangkutan.*

## Hantar data

**HTTP**

Selepas anda mencipta penyuntik HTTP, kadnya memaparkan **Titik akhir HTTP**. URL itu berbentuk `http://<drone-ip>/api/inject/<token>` dan melalui port antara muka web yang biasa. **Salin URL** menyalinnya.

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

Balasan mengira apa yang berlaku: `{"accepted":2,"rateLimited":0,"rejected":0}`. Token ialah satu-satunya perlindungan. Jika ia bocor, pilih **Tukar token** dan kemas kini klien anda.

**UDP**

Penyuntik mendengar pada **Port** `14600` dan **Alamat ikatan** `0.0.0.0` (semua antara muka) secara lalai. Gunakan `127.0.0.1` jika penghantar berjalan pada drone itu sendiri.

```bash
echo "RAD1=0.077" | nc -u -w1 192.168.1.50 14600
```

```python
import json, socket
s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
s.sendto(json.dumps({"name": "RAD1", "value": 0.077}).encode(), ("192.168.1.50", 14600))
```

**Bersiri**

Penyuntik membaca baris yang ditamatkan dengan baris baharu daripada **Laluan peranti** (lalai `/dev/ttyUSB0`) pada **Kadar baud** (lalai `115200`). Setiap baris ialah satu sampel: `NAME=VALUE` bagi protokol Key=Value, atau objek JSON. Ia menyambung semula dengan sendirinya jika peranti dicabut.

```cpp
void setup() { Serial.begin(115200); }
void loop() {
  Serial.print("LIGHT=");
  Serial.println(analogRead(A0));
  delay(200);
}
```

> **Nama MAVLink ialah 10 aksara**
>
> Nama `NAMED_VALUE_FLOAT` terhad kepada 10 aksara, termasuk awalan. Pastikan awalan pendek (sehingga 8 aksara) dan nama ringkas.

## Rujukan tetapan

| Tetapan | Lalai | Nilai | Catatan |
| --- | --- | --- | --- |
| **Nama** | kosong | teks | Label dalam antara muka sahaja. |
| **Jenis input** | **HTTP** | **HTTP**, **UDP**, **Bersiri** | Ditetapkan selepas dicipta. |
| **Didayakan** | Hidup | Hidup, mati | Mati menyimpan konfigurasi tetapi menghentikan pendengar. |
| **sysid MAVLink** | `1` | 1–255 | Sama seperti pengawal penerbangan, ia mengumpulkan nilai bersama kenderaan itu. |
| **compid MAVLink** | `194` | 0–255 | 194 biasa digunakan untuk sensor muatan pengguna. |
| **Awalan nama** | kosong | sehingga 8 aksara ASCII | Ditambah di hadapan setiap nama isyarat. |
| **Had kadar (Hz setiap isyarat)** | `10` | sampel sesaat | Sampel berlebihan digugurkan dan dikira sebagai **Had kadar**. Melindungi pautan daripada penghantar yang tidak terkawal. |
| **Protokol** (UDP, Bersiri) | **Key=Value (berbaris)** | **Key=Value (berbaris)**, **JSON** (`{name, value}`) |  |
| **Port** (UDP) | `14600` | 1–65535 |  |
| **Alamat ikatan** (UDP) | `0.0.0.0` | Alamat IP | `127.0.0.1` hanya menerima penghantar tempatan. |
| **Laluan peranti** (Bersiri) | `/dev/ttyUSB0` | laluan peranti | Jalankan `ls /dev/tty*` untuk mencarinya. |
| **Kadar baud** (Bersiri) | `115200` |  | Mesti sepadan dengan penghantar. |

Setiap kad memaparkan pembilang **Diterima**, **Had kadar** dan **Ditolak**, supaya anda dapat melihat sama ada data tiba dan sama ada ia sah.

Penyuntik berjalan dalam perkhidmatan UAVcast-Pro dan bermula semasa but, jadi nilai terus mengalir walaupun antara muka web tidak dibuka.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/flight-controller/injectors/
