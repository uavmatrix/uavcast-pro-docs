# Fleet Manager

> UAVmatrix Fleet Manager menjejak setiap dron UAVcast-Pro pada satu peta langsung, dengan kawalan jauh, misi, sambungan stesen darat dan peranan pasukan.

UAVmatrix Fleet Manager ialah aplikasi web di [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) untuk menguruskan banyak dron dari satu tempat. Setiap dron yang menjalankan UAVcast-Pro boleh dipasangkan ke organisasi anda. Selepas itu, anda melihatnya pada peta langsung, membuka terminalnya, menghantar arahan, memuat naik misi dan menghalakan video serta telemetrinya ke stesen darat yang digunakan oleh juruterbang anda.

![Papan pemuka Fleet Manager dengan kad statistik, senarai status UAV dan aktiviti terkini](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Papan pemuka: kad statistik, senarai Status UAV dan Aktiviti terkini daripada beberapa ahli pasukan.*

## Apa yang boleh anda lakukan dengannya

[Tambah dron pertama andaPasangkan dron UAVcast-Pro dengan kod pemasangan 8 digit dalam kira-kira dua minit.](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/)[Jejak armada secara langsungSetiap dron pada satu peta, dengan cincin status, kesan jejak 5 minit dan mod ikut.](https://docs.uavmatrix.com/ms/fleet-manager/map/)[Kawal dron dari jauhMod penerbangan, ARM dan nyahdiarmkan, misi dan penentukuran pra-penerbangan dari pelayar.](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/)[Sambungkan stesen daratTerbang dari MavCraft melalui pautan terus dron, atau dari QGroundControl atau Mission Planner melalui VPN anda sendiri.](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/)[Jemput pasukan andaPeranan Pemilik, Admin dan Pemerhati bagi setiap organisasi.](https://docs.uavmatrix.com/ms/fleet-manager/team/)[Rancang misiLukis titik laluan, simpan misi untuk organisasi dan muat naikkannya ke mana-mana dron.](https://docs.uavmatrix.com/ms/fleet-manager/missions/)

## Cara ia berfungsi

Fleet Manager tidak pernah bercakap terus dengan pengawal penerbangan. UAVcast-Pro pada komputer pendamping dron yang melakukannya, dan ia mengekalkan satu sambungan yang disulitkan ke Fleet Manager:

1. **Pemasangan.** UAVcast-Pro meminta kod pemasangan daripada Fleet Manager. Anda taip kod itu ke dalam Fleet Manager. Fleet Manager kemudian memberikan dron itu sijil kliennya sendiri.
2. **Saluran kawalan.** Dron menyambung ke broker MQTT Fleet Manager melalui TLS pada port **8883**, disahkan dengan sijil itu. Telemetri, heartbeat, arahan, sesi terminal dan akses jauh ke antara muka web UAVcast-Pro semuanya melalui sambungan ini. Ia berfungsi melalui NAT dan rangkaian selular kerana dron sentiasa menyambung keluar.
3. **Perisian kawalan darat (pilihan).** Untuk menerbangkan dron juga dari perisian di komputer anda sendiri, MavCraft menyambung melalui pautan terus dron, dan QGroundControl atau Mission Planner melalui VPN dron itu sendiri. Fleet Manager tidak memerlukan semua ini untuk memaparkan dan mengawal dron. Lihat [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).

## Konsep

| Istilah | Maksudnya dalam Fleet Manager |
| --- | --- |
| **Organisasi** | Syarikat atau pasukan anda. Dron, misi dan ahli tergolong dalam satu organisasi. Setiap pengguna boleh memiliki satu organisasi dan menjadi ahli bagi berapa banyak organisasi lain pun. |
| **UAV** | Dron (atau rover, bot atau kenderaan lain) yang menjalankan UAVcast-Pro, dipasangkan kepada satu organisasi pada satu masa. Fleet Manager mengenalinya melalui ID peranti yang UAVcast-Pro perolehi daripada CPU dan cakera but komputer pendamping, jadi ia mengekalkan identitinya walaupun selepas but semula dan perubahan rangkaian. |
| **Pemasangan** | Menghubungkan UAV kepada organisasi dengan kod 8 digit yang UAVcast-Pro paparkan. Kod itu sah selama 5 minit. |
| **Stesen darat (GCS)** | Komputer riba atau PC yang menjalankan MavCraft, QGroundControl, Mission Planner atau yang serupa dan menerima video serta telemetri dron. Lihat [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/). |
| **Connect ID** | Kod yang mengenal pasti pautan terus dron. Tampalkannya ke dalam MavCraft untuk menerbangkan dron tanpa VPN. |
| **Peranan** | **Pemilik**, **Admin** atau **Pemerhati**, ditetapkan bagi setiap organisasi. Pemerhati boleh menonton; Admin dan Pemilik boleh memasangkan, mengawal dan mengkonfigurasi. Lihat [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/). |
| **Lesen dan tempat duduk** | Setiap UAV yang dipasangkan memerlukan lesen UAVcast-Pro yang aktif dan dimiliki oleh ahli organisasi. Ahli pasukan tidak menggunakan tempat duduk. Lihat [Lesen](https://docs.uavmatrix.com/ms/fleet-manager/licenses/). |
| **Status dan amaran** | Amaran dalam talian, luar talian, tiada MAVLink dan GPS pada peta dan senarai armada, serta pengumuman sistem. Lihat [Penunjuk status dan pemberitahuan](https://docs.uavmatrix.com/ms/fleet-manager/alerts-and-status/). |

## Apa yang anda perlukan

Fleet Manager disertakan dengan lesen UAVcast-Pro anda: tiada langganan berasingan, tiada tempat duduk tambahan.

> Fleet Manager disertakan dengan lesen UAVcast-Pro. Setiap dron yang anda pasangkan memerlukan satu.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/ms/checkout) · [Lihat pelan dan harga](https://uavmatrix.com/ms/products)

- Akaun UAVmatrix (akaun yang sama yang anda gunakan di [uavmatrix.com](https://uavmatrix.com/) untuk membeli lesen).
- Sekurang-kurangnya satu komputer pendamping dengan UAVcast-Pro dipasang dan lesennya diaktifkan. Lihat [Pemasangan perisian](https://docs.uavmatrix.com/ms/get-started/installation/) dan [Aktifkan lesen anda](https://docs.uavmatrix.com/ms/get-started/license-activation/).
- Internet pada dron dengan HTTPS keluar (443) dan TCP **8883** dibuka.

## Mula di sini

1. [Sediakan organisasi anda](https://docs.uavmatrix.com/ms/fleet-manager/set-up-organization/)
2. [Tambah dron pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/)
3. [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/)
4. [Jemput pasukan anda](https://docs.uavmatrix.com/ms/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ms/fleet-manager/
