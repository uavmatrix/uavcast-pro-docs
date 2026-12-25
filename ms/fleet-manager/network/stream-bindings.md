# Pengikatan strim

> Hala video dan MAVLink dari mana-mana dron ke mana-mana stesen darat melalui VPN, cara Fleet Manager memberi port UDP, dan persediaan QGC serta Mission Planner.

Pengikatan strim memberitahu dron supaya menghantar video dan telemetrinya ke satu stesen darat melalui VPN organisasi anda. Satu dron boleh strim ke beberapa stesen darat, dan satu stesen darat boleh menerima beberapa dron. Fleet Manager memilih port supaya strim tidak pernah bertindih.

## Sebelum anda bermula

- [VPN didayakan](https://docs.uavmatrix.com/ms/fleet-manager/network/#enable-vpn) dan dron berada pada VPN (jenis **UAV** dalam **Peranti bersambung**).
- Stesen darat [disambungkan dan dikonfigurasikan sebagai **GCS**](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).
- Peranan **Pemilik atau Admin**.
- Dron **dalam talian**. Fleet Manager menghantar destinasi baharu kepada UAVcast-Pro serta-merta dan menunggu ia mengesahkan.

## Tambah pengikatan

1. Pergi ke **Rangkaian → Pengikatan strim** dan pilih **Tambah pengikatan**.
2. Dalam **Tambah pengikatan strim**, pilih **Dron** dan **Stesen darat**.
3. Pilih **Cipta pengikatan**.

![Dialog Tambah pengikatan strim dengan pemilih dron dan stesen darat serta nota tentang port automatik](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialog Tambah pengikatan strim dengan dron dan stesen darat dipilih, dan nota bahawa port diberikan secara automatik.*

Pengikatan muncul dalam jadual dengan **Video** dan **Telemetri** dihidupkan serta **Port** (video / telemetri). UAVcast-Pro mula menghantar dalam beberapa saat.

Jika dron tidak mengesahkan dalam masa 15 saat, Fleet Manager membatalkan pengikatan dengan mesej **Gagal menghantar konfigurasi kepada dron - ia mungkin luar talian**. Semak bahawa dron dalam talian dan cuba semula.

## Cara port diberikan

Port dikira **bagi setiap stesen darat**. Setiap pengikatan mendapat blok port UDP sendiri pada stesen darat itu, supaya dron tidak pernah bertindih:

- port **video** bagi kamera 1, diikuti ruang untuk **kamera 2** (strim dua) dan **audio**, yang UAVcast-Pro hantar ke port seterusnya selepas port video;
- port **telemetri** bagi MAVLink.

Pengikatan pertama pada stesen darat menggunakan nilai lalai, video **5600** dan telemetri **14550**. Pengikatan kemudian mendapat blok kosong seterusnya.

Beberapa akibat yang perlu diketahui:

- **Setiap stesen darat bermula pada nilai lalai.** Dron yang sama boleh mempunyai port berbeza pada dua komputer riba, bergantung pada apa lagi yang diterima oleh setiap komputer riba.
- **Port yang dibebaskan digunakan semula.** Membuang pengikatan membebaskan bloknya untuk pengikatan baharu seterusnya ke komputer riba itu.
- **Port tidak mengikut dron.** Membuang dan menambah semula pengikatan boleh memberikan port yang berbeza. Sentiasa baca lajur **Port** sebelum menyediakan perisian stesen darat.
- Port diberikan oleh Fleet Manager dan tidak boleh disunting dalam aplikasi.
- **Port Video (Kamera 2)** yang ditetapkan secara manual pada dron dikekalkan apabila Fleet Manager mengemas kini destinasinya hanya daripada UAVcast-Pro 6.5.3. Pada versi lebih awal, kemas kini seterusnya akan mengosongkannya.

## Sediakan perisian stesen darat

Gunakan port daripada lajur **Port** pengikatan. Strim tiba dari alamat VPN dron.

**QGroundControl**

- **Telemetri:** QGroundControl mendengar pada UDP 14550 secara lalai, jadi dron pertama bersambung sendiri. Untuk lebih banyak dron, buka **Application Settings → Comm Links**, tambah pautan jenis **UDP** dengan port telemetri pengikatan, dan sambungkannya.
- **Video:** dalam **Application Settings → Video** (di bawah **General** dalam versi lama), tetapkan **Source** kepada **UDP h.264 Video Stream** dan port UDP kepada port video pengikatan (**UDP URL** `0.0.0.0:<port>` dalam versi semasa). QGroundControl menunjukkan satu video pada satu masa; untuk menonton beberapa dron, jalankan contoh kedua atau gunakan pemain video untuk yang lain.

**Mission Planner**

- **Telemetri:** dalam senarai lungsur sambungan di bahagian kanan atas, pilih **UDP**, pilih **Connect** dan masukkan port telemetri pengikatan. Untuk beberapa dron, sambung sekali bagi setiap port; Mission Planner menyenaraikan setiap kenderaan mengikut ID sistem.
- **Video:** klik kanan HUD, pilih **Video → Set GStreamer Source** dan masukkan pipeline yang mendengar pada port video pengikatan. Lihat [Mission Planner](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/mission-planner/) untuk pipeline tepat.

> **Beri setiap dron ID sistem MAVLink sendiri**
>
> Apabila satu stesen darat menerima beberapa dron, setiap pengawal penerbangan memerlukan `SYSID_THISMAV` (ArduPilot) atau `MAV_SYS_ID` (PX4) yang unik. Jika tidak, stesen darat akan mengelirukan dron-dron itu.

Maklumat lanjut tentang menjalankan banyak kenderaan daripada satu stesen: [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/).

## Jeda atau buang pengikatan

- Matikan **Video** atau **Telemetri** dalam jadual untuk menghentikan strim itu tanpa kehilangan pengikatan atau portnya. Lakukan ini semasa dron dalam talian, supaya ia menerima perubahan itu.
- Pilih ikon tong sampah untuk membuang pengikatan. Port menjadi kosong untuk pengikatan seterusnya ke stesen darat itu.

Gunakan kotak carian dan penapis **Status video** (**Semua video**, **Video hidup**, **Video mati**) untuk mencari pengikatan dalam armada besar.

![Jadual Pengikatan strim yang menyenaraikan dron, stesen darat, suis video dan telemetri serta port](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Tab Pengikatan strim: setiap pengikatan menyenaraikan dronnya, stesen darat, suis Video dan Telemetri serta portnya.*

## Pengikatan pada halaman UAV

Setiap [halaman UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/#connected-ground-stations) dron menyenaraikan stesen darat di bawah **Stesen darat bersambung**, dengan suis yang sama dan **Jeda** / **Teruskan**. **Tambah GCS** di sana mencipta pengikatan dengan cara yang sama seperti **Tambah pengikatan** di sini, dengan port kosong seterusnya pada stesen darat itu.

## Tiada strim sampai?

Lihat [Tiada telemetri dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-telemetry-in-gcs/) dan [Tiada video dalam stesen darat](https://docs.uavmatrix.com/ms/troubleshooting/no-video-in-gcs/). Punca biasa ialah tembok api pada komputer riba yang menyekat UDP masuk, perisian stesen darat mendengar pada port yang salah, atau strim dimatikan dalam pengikatan.

Source: https://docs.uavmatrix.com/ms/fleet-manager/network/stream-bindings/
