# Hubungkan stasiun darat

> Setelah pemasangan, Fleet Manager menampilkan drone Anda tanpa VPN dan tanpa pengaturan apa pun. Terbangkan dari MavCraft lewat tautan langsung drone, atau dari QGroundControl atau Mission Planner lewat VPN milik drone.

Setelah drone [dipasangkan](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/), Fleet Manager sudah menampilkannya di peta langsung, mengalirkan telemetrinya, dan memungkinkan Anda mengendalikannya, tanpa VPN dan tanpa pengaturan apa pun. Koneksi itu berjalan lewat tautan terenkripsi milik drone, jadi bagi sebagian besar tim **tidak ada lagi yang perlu dilakukan di sini**: Fleet Manager adalah stasiun darat Anda, di browser.

Anda hanya memerlukan sisa halaman ini jika ingin juga menerbangkan drone dari perangkat lunak kontrol darat terpisah di komputer Anda sendiri.

> **VPN Fleet Manager sudah dihentikan**
>
> Fleet Manager tidak lagi menjalankan VPN pribadi untuk organisasi Anda. Drone terhubung ke Fleet Manager lewat koneksi terenkripsinya sendiri, dan stasiun darat terhubung baik lewat tautan langsung drone maupun lewat VPN milik drone, seperti di bawah. Jaringan Tailscale atau ZeroTier milik drone, yang diatur di UAVcast-Pro, tetap berfungsi.

## Terbang dari MavCraft

[MavCraft](https://docs.uavmatrix.com/id/mavcraft/) adalah aplikasi kontrol darat UAVmatrix untuk Windows, macOS, dan Linux. Aplikasi ini terhubung langsung ke drone lewat **tautan langsung** (direct link) drone: tanpa VPN, tanpa port forwarding, dan tidak ada yang perlu dibuka di router Anda.

1. **Salin Connect ID drone.** Di Fleet Manager, buka **Connect GCS** di bilah samping. Setiap drone Anda menampilkan **Connect ID**, kode yang mengidentifikasi tautan langsungnya. Salin Connect ID drone yang ingin Anda terbangkan.
2. **Tambahkan koneksi di MavCraft.** Di MavCraft, tambahkan koneksi dan tempel Connect ID. (Membuka kartu **Open in MavCraft** pada drone di Fleet Manager akan mengisi Connect ID untuk Anda.)
3. **Setujui stasiun darat di drone.** Buka UAVcast-Pro, masuk ke **Ground Control Stations**, lalu di bawah **Direct link** pilih **Allow** untuk stasiun darat yang menunggu. Konfirmasi kode 6 digit yang ditampilkan MavCraft.

MavCraft kini menerima video dan telemetri drone lewat tautan langsung. Setiap stasiun darat disetujui per drone, sehingga satu orang tidak pernah bisa menjangkau drone milik operator lain.

## Terbang dari QGroundControl atau Mission Planner

QGroundControl dan Mission Planner menjangkau drone lewat jaringan privat, bukan tautan langsung. Fleet Manager tidak lagi menyediakan jaringan itu, jadi gunakan **VPN milik drone** sendiri:

1. **Aktifkan VPN di UAVcast-Pro.** Di drone, buka UAVcast-Pro dan aktifkan **Tailscale** atau **ZeroTier** di pengaturan VPN. Lihat [Jangkau drone lewat 4G dengan VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/).

2. **Hubungkan stasiun darat ke jaringan yang sama.** Gabungkan laptop yang menjalankan QGroundControl atau Mission Planner ke tailnet Tailscale atau jaringan ZeroTier yang sama, sehingga laptop memiliki alamat privat yang sama dengan drone.

3. **Kirim stream ke laptop.** Di UAVcast-Pro, buka **Ground Control Stations** dan tambahkan alamat VPN laptop sebagai tujuan, beserta port telemetri dan video-nya. Lihat [Kirim telemetri dan video ke stasiun darat Anda](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/).

4. **Hubungkan perangkat lunak kontrol darat.**

   - **QGroundControl:** telemetri di UDP 14550 terhubung otomatis. Untuk video, buka **Application Settings → Video**, atur **Source** ke **UDP h.264 Video Stream**, lalu atur port UDP ke port yang Anda atur di UAVcast-Pro.
   - **Mission Planner:** pilih **UDP** di daftar koneksi, pilih **Connect**, lalu masukkan port telemetri.

Untuk beberapa drone ke satu laptop, dan tata letak port-nya, lihat [Stream ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/
