# Hubungkan stasiun darat

> Gabungkan laptop QGroundControl atau Mission Planner ke VPN organisasi Anda dengan satu perintah Tailscale, lalu mulai terima video dan telemetri drone.

Stasiun darat (GCS) adalah laptop atau PC tempat pilot menjalankan QGroundControl, Mission Planner, atau perangkat lunak serupa. Agar bisa menerima video dan telemetri drone lewat Fleet Manager, stasiun darat bergabung ke VPN pribadi organisasi Anda. Setelah itu, Anda memutuskan drone mana yang di-stream ke stasiun darat tersebut lewat [binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/).

Proses ini memakan waktu sekitar lima menit untuk setiap stasiun darat.

## Sebelum memulai

- **Peran Pemilik atau Admin.** Pengamat dapat melihat halaman **Jaringan**, tetapi tidak dapat melihat kunci autentikasi atau perintah koneksi, dan tidak dapat mengaktifkan VPN atau mengonfigurasi perangkat. Mereka melihat *Minta Pemilik atau Admin organisasi ini untuk menghubungkan perangkat baru ke VPN.*
- **VPN diaktifkan** untuk organisasi. Jika **Jaringan** menampilkan **Aktifkan jaringan VPN**, pilih tombol itu dulu. Lihat [Jaringan dan VPN](https://docs.uavmatrix.com/id/fleet-manager/network/).
- **Hak admin di komputer stasiun darat** untuk memasang Tailscale dan menjalankan satu perintah.
- Minimal satu drone sudah [dipasangkan](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/) dan bergabung ke VPN.

> **Fleet Manager menjalankan server VPN sendiri**
>
> Jaringan organisasi memakai klien Tailscale, tetapi server kontrolnya milik Fleet Manager sendiri, bukan akun tailscale.com. Anda tidak perlu mendaftar ke Tailscale. Jika komputer sudah berada di jaringan Tailscale lain, perintah di bawah akan memindahkannya ke jaringan organisasi Anda.

## Gabungkan stasiun darat ke VPN

1. **Pasang Tailscale** di stasiun darat dari [tailscale.com/download](https://tailscale.com/download) (Windows, macOS, atau Linux).

2. **Salin perintah koneksi.** Di Fleet Manager, buka **Jaringan**, tetap di tab **Perangkat**, lalu cari **Hubungkan perangkat**. Di bawah **Perintah koneksi GCS**, salin perintahnya. Bentuknya seperti ini:

   ```bash
   tailscale up --authkey=<your-org-key> --login-server=https://vpn-connect.uavmatrix.com
   ```

   ![Kartu Hubungkan perangkat dengan peringatan Khusus komputer GCS dan perintah tailscale up](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--connect-device.webp)

   *Jaringan → Perangkat → Hubungkan perangkat, dengan peringatan Khusus komputer GCS dan tombol salin di samping perintah (kunci autentikasi disamarkan).*

   > **Hanya untuk stasiun darat**
   >
   > Jangan tempel perintah ini ke UAVcast-Pro atau jalankan di drone. Drone bergabung ke VPN saat pemasangan, atau lewat **Kirim ke drone** di halaman yang sama.

3. **Jalankan perintah sebagai administrator.**

   - Windows: buka **Terminal** atau **PowerShell**, pilih **Run as administrator**, lalu tempel perintahnya.
   - macOS dan Linux: tempel di terminal, dengan awalan `sudo`.

   Saat perintah selesai tanpa galat, komputer sudah berada di jaringan. `tailscale status` menampilkan drone dan perangkat lain yang bisa dilihatnya.

4. **Cari komputer di Perangkat terhubung.** Kembali ke Fleet Manager, komputer muncul di **Perangkat terhubung** dengan nama host dan alamat `100.x.y.z`. Pilih **Sinkronkan** jika belum muncul dalam beberapa detik. Perangkat baru bertipe **Tidak diketahui**, dan banner menyebutkan berapa perangkat yang perlu dikonfigurasi.

5. **Tandai sebagai stasiun darat.** Di kolom **Jenis**, pilih **Konfigurasi**. Pilih **Stasiun kendali darat (GCS)**, pilih **Lanjutkan**, lalu **Selesaikan penyiapan**.

   ![Dialog penyiapan perangkat yang menanyakan Ini perangkat jenis apa, dengan Stasiun kendali darat dipilih](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--setup-wizard.webp)

   *Dialog Konfigurasi: Ini perangkat jenis apa? dengan Stasiun kendali darat (GCS) dipilih untuk laptop bernama ops-laptop-03.*

Komputer sekarang memiliki lencana **GCS** dan muncul di daftar **Stasiun darat** saat Anda menambahkan binding stream.

> **Beri nama stasiun darat sesuai orang atau posisinya**
>
> Gunakan **Ganti nama** di menu aksi perangkat (tombol **⋯**) untuk memberi nama seperti "Laptop lapangan – Tim Utara". Daftar binding jauh lebih mudah dibaca di armada yang besar.

## Mulai menerima drone

1. Buka **Jaringan → Binding stream**, lalu pilih **Tambah binding**.

2. Pilih **Drone** dan **Stasiun darat**, lalu pilih **Buat binding**. Drone harus dalam keadaan daring.

3. Baca port di kolom **Port**, misalnya `5600 / 14550`.

4. Di perangkat lunak stasiun kontrol Anda, dengarkan port tersebut:

   - **QGroundControl:** telemetri di UDP 14550 terhubung otomatis. Untuk video, buka **Application Settings → Video** (di bawah **General** pada versi lama), atur **Source** ke **UDP h.264 Video Stream**, lalu atur port UDP ke port video binding (**UDP URL** `0.0.0.0:<port>` pada versi terbaru). Untuk drone tambahan, tambahkan link UDP di port telemetri tiap binding di **Application Settings → Comm Links**.
   - **Mission Planner:** pilih **UDP** di daftar koneksi, pilih **Connect**, lalu masukkan port telemetri.

Penjelasan lebih lengkap, termasuk banyak drone di satu stasiun darat: [Binding stream](https://docs.uavmatrix.com/id/fleet-manager/network/stream-bindings/) dan [Stream ke beberapa stasiun darat](https://docs.uavmatrix.com/id/guides/multiple-ground-stations/).

## Kunci autentikasi

Perintah berisi kunci yang dapat dipakai ulang untuk jaringan organisasi Anda. Kunci berlaku 90 hari dan bisa dipakai di stasiun darat berapa pun. Pemilik dan Admin dapat memilih tombol segarkan di **Hubungkan perangkat** untuk membuat kunci baru. Stasiun darat yang sudah bergabung tetap terhubung. Jika kartu menampilkan **Tidak ada kunci autentikasi yang valid. Buat kunci baru untuk menghubungkan perangkat.**, kunci sudah kedaluwarsa. Buat yang baru.

## Hapus stasiun darat

Di **Jaringan → Perangkat**, buka menu aksi perangkat dan pilih **Hapus perangkat**. Tindakan ini menghapusnya dari VPN dan menghapus binding stream-nya. Untuk menghubungkannya lagi nanti, jalankan lagi perintah koneksi.

## Pemecahan masalah

- **Perintah gagal atau waktu habis:** periksa apakah komputer bisa menjangkau `https://vpn-connect.uavmatrix.com` dan kuncinya belum kedaluwarsa.
- **Stasiun darat terhubung, tetapi tidak ada telemetri atau video:** periksa apakah ada binding, apakah **Video** dan **Telemetry** dalam keadaan aktif, dan apakah perangkat lunak stasiun darat mendengarkan port binding. Firewall Windows sering memblokir UDP masuk untuk aplikasi baru. Lihat [Tidak ada telemetri di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-telemetry-in-gcs/) dan [Tidak ada video di stasiun darat](https://docs.uavmatrix.com/id/troubleshooting/no-video-in-gcs/).
- **Tidak bisa menjangkau drone lewat VPN:** lihat [VPN terhubung tetapi tidak bisa menjangkau drone](https://docs.uavmatrix.com/id/troubleshooting/vpn-cant-reach-drone/).

Source: https://docs.uavmatrix.com/id/fleet-manager/connect-gcs/
