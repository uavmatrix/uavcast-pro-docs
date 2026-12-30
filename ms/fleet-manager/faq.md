# Soalan lazim Fleet Manager

> Jawapan kepada soalan lazim Fleet Manager: had dron, lesen, VPN, stesen darat, ArduPilot dan PX4, tempoh simpanan data dan memindahkan dron.

### Apakah yang saya perlukan untuk menggunakan Fleet Manager?

Akaun UAVmatrix, dan dron yang menjalankan UAVcast-Pro dengan lesen yang diaktifkan. Lesen setiap dron mesti dimiliki oleh ahli organisasi anda. Lihat [Lesen dan tempat duduk](https://docs.uavmatrix.com/ms/fleet-manager/licenses/).

### Adakah Fleet Manager berharga tambahan?

Tidak. Fleet Manager disertakan dengan lesen UAVcast-Pro anda. Tiada langganan berasingan, dan ahli pasukan tidak dikenakan bayaran.

### Berapa banyak dron yang boleh saya urus?

Fleet Manager sendiri tidak menetapkan had. Setiap dron memerlukan pengaktifan lesen UAVcast-Pro sendiri, jadi bilangan dron bergantung pada lesen dan slot peranti yang anda miliki.

### Adakah ahli pasukan memerlukan lesen?

Tidak. Jemput seberapa ramai Admin dan Pemerhati yang anda perlukan. Lihat [Jemput pasukan anda](https://docs.uavmatrix.com/ms/fleet-manager/team/).

### Apakah peranan yang ada?

**Pemilik**, **Admin** dan **Pemerhati**. Tiada peranan "Ahli". Lihat [Peranan dan kebenaran](https://docs.uavmatrix.com/ms/fleet-manager/team/roles-and-permissions/).

### Dari mana kod pemasangan datang?

Daripada dron. Dalam UAVcast-Pro, buka **Pengurusan armada → Sambung ke Fleet Manager**. Ia memaparkan kod 8 digit yang sah selama 5 minit. Anda taip kod itu ke dalam Fleet Manager di bawah **Armada → Pasangkan peranti**. Lihat [Tambah dron pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/).

### Adakah Fleet Manager berfungsi melalui 4G/LTE?

Ya. Dron menyambung keluar ke Fleet Manager pada TCP 8883, jadi ia berfungsi di sebalik NAT pengendali mudah alih tanpa IP awam. Pengendali mudah alih mesti tidak menyekat port 8883.

### Adakah saya memerlukan VPN?

Tidak. Fleet Manager tidak lagi menjalankan VPN sendiri. Ia memaparkan, memetakan dan mengawal dron melalui sambungan tersulit setiap dron, tanpa sebarang persediaan. Untuk menerbangkan dari MavCraft, sambung melalui pautan terus dron, yang tidak memerlukan VPN. Hanya QGroundControl dan Mission Planner memerlukan rangkaian ke dron, dan untuk itu anda guna VPN Tailscale atau ZeroTier milik dron. Lihat [Sambungkan stesen darat](https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/).

### Bolehkah satu stesen darat menerima beberapa dron?

Boleh. Dalam MavCraft, sambungkan setiap dron melalui Connect IDnya. Untuk QGroundControl atau Mission Planner melalui VPN anda sendiri, tambah destinasi dalam UAVcast-Pro untuk setiap dron, masing-masing dengan port sendiri. Lihat [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/).

### Bolehkah saya menggunakan rangkaian ZeroTier atau Tailscale sendiri?

Boleh. Sediakan Tailscale atau ZeroTier dalam UAVcast-Pro, dan Fleet Manager tidak menyentuhnya. Pemasangan tidak lagi mempunyai langkah VPN, dan Fleet Manager tidak lagi menjalankan VPN sendiri, jadi rangkaian anda sendiri ialah cara QGroundControl atau Mission Planner mencapai dron.

### Adakah ia berfungsi dengan ArduPilot dan PX4?

Fleet Manager berfungsi dengan mana-mana pengawal penerbangan MAVLink yang UAVcast-Pro berkomunikasi dengannya, sama ada ArduPilot atau PX4: peta langsung, telemetri, status dan terminal adalah sama. Kawalan mod penerbangan menggunakan mod ArduPilot untuk Copter, Plane, Rover dan Sub, dan senarai arahan misi mengikut penamaan ArduPilot. Maka, pada PX4, tukar mod dan rancang misi daripada stesen darat anda.

### Bolehkah saya menerbangkan dron daripada Fleet Manager sahaja?

Fleet Manager boleh menukar mod, ARM, serta memulakan, menjeda dan menghentikan misi. Ia tidak direka untuk kawalan manual menggunakan kayu kawal. Sentiasa pastikan juruterbang dengan stesen darat atau pemancar RC memegang kawalan, dan ikuti peraturan tempatan anda.

### Berapa lama sejarah penerbangan disimpan?

Sehingga 1 tahun secara lalai. Pemilik dan Admin boleh memendekkannya kepada 7, 14, 30, 60 atau 90 hari, atau 6 bulan. Lihat [Sejarah penerbangan](https://docs.uavmatrix.com/ms/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Bolehkah saya mengeksport log penerbangan?

Belum boleh buat masa ini. Fleet Manager memainkan semula penerbangan pada peta tetapi tidak mengeksport fail atau menyimpan `.tlog`, DataFlash atau video.

### Adakah Fleet Manager menghantar amaran melalui e-mel?

Belum. Status dipaparkan secara langsung pada peta, senarai armada dan halaman UAV. Lihat [Penunjuk status dan pemberitahuan](https://docs.uavmatrix.com/ms/fleet-manager/alerts-and-status/).

### Apa yang berlaku apabila dron kehilangan sambungannya?

Selepas 20 saat tanpa data, ia dipaparkan sebagai **LUAR TALIAN**, dan ia menyambung semula sendiri apabila pautannya kembali. Failsafe pengawal penerbangan sendiri menentukan apa yang dilakukan oleh pesawat; Fleet Manager tidak menghantar sebarang arahan apabila sambungan terputus.

### Bagaimana saya memindahkan dron ke organisasi lain?

Buang dron itu daripada organisasi semasa (ini memadam sejarahnya di sana), kemudian pasangkan ke organisasi baharu. Lihat [Buang atau pindahkan dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/).

### Saya membeli lesen dengan e-mel yang lain. Apa sekarang?

Jemput e-mel itu ke organisasi, atau minta sokongan menambah e-mel lesen tambahan pada akaun anda. Lihat [Lesen yang dibeli dengan e-mel lain](https://docs.uavmatrix.com/ms/fleet-manager/licenses/#licenses-bought-with-another-email).

### Adakah terdapat aplikasi mudah alih?

Ada [Paparan ringkas](https://docs.uavmatrix.com/ms/fleet-manager/lite-view/) yang mesra telefon dalam pelayar.

### Adakah data saya selamat?

Setiap dron mempunyai sijil klien TLS sendiri, berkomunikasi dengan Fleet Manager melalui sambungan tersulitnya sendiri, dan peranan dikuatkuasakan pada pelayan. Lihat [Keselamatan dan privasi](https://docs.uavmatrix.com/ms/fleet-manager/security/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/faq/
