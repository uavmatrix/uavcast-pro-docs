# Lisensi dan slot

> Cara lisensi UAVcast-Pro dan slot perangkat menentukan drone yang bisa Anda pasangkan di Fleet Manager, dan cara memakai lisensi yang dibeli dengan email lain.

Fleet Manager sudah termasuk dalam lisensi UAVcast-Pro Anda. Fleet Manager tidak punya langganan, slot, atau paket sendiri. Yang bisa Anda pasangkan ditentukan oleh lisensi UAVcast-Pro Anda dari [Toko UAVmatrix](https://uavmatrix.com/):

- **Drone:** setiap drone yang dipasangkan menjalankan UAVcast-Pro dengan lisensi yang aktif. Setiap aktivasi memakai satu **Slot perangkat** dari lisensi di toko (misalnya "2 dari 5 slot perangkat terpakai"). Butuh lebih banyak drone? Beli lebih banyak lisensi atau slot. **Armada → Perlu lebih banyak perangkat? → Lihat paket** membawa Anda ke toko.
- **Anggota tim:** gratis. Fleet Manager tidak membatasi berapa banyak orang yang Anda undang, dan anggota tidak memerlukan lisensi sendiri.

> Fleet Manager sudah termasuk dalam lisensi UAVcast-Pro. Setiap drone yang Anda pasangkan memerlukan satu lisensi.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/id/checkout) · [Lihat paket dan harga](https://uavmatrix.com/id/products)

## Yang diperiksa Fleet Manager saat memasangkan

Saat Anda memasukkan kode pemasangan, Fleet Manager mencari lisensi yang diaktifkan pada drone itu dan memeriksa bahwa:

1. lisensi ada dan aktif, belum kedaluwarsa, dan belum dikembalikan, dan
2. **email pemiliknya** (akun toko yang membelinya) adalah **anggota organisasi** tempat Anda memasangkan, dengan peran apa pun.

Jika keduanya benar, drone dipasangkan. Fleet Manager memeriksa lagi setiap kali drone dipasangkan ulang.

| Pesan di wizard pemasangan | Artinya |
| --- | --- |
| **Lisensi tidak dimiliki oleh anggota organisasi ini** | Lisensi dimiliki oleh akun toko yang emailnya bukan anggota di sini. |
| **Lisensi sudah kedaluwarsa** | Tanggal kedaluwarsa lisensi sudah lewat. |
| **Dana lisensi sudah dikembalikan** | Lisensi sudah dikembalikan. |
| **Kunci lisensi tidak valid** | Toko tidak mengenali lisensi di drone. Periksa aktivasinya di UAVcast-Pro. |

Lisensi juga diperiksa satu langkah lebih awal, yaitu saat UAVcast-Pro meminta kode pemasangan. Jika UAVcast-Pro menampilkan **Lisensi tidak valid atau tidak aktif** alih-alih kode, lisensi sudah kedaluwarsa, dikembalikan, atau belum terhubung ke akun toko.

Untuk masalah aktivasi di drone itu sendiri, lihat [Aktifkan lisensi Anda](https://docs.uavmatrix.com/id/get-started/license-activation/) dan [Lisensi tidak bisa diaktifkan](https://docs.uavmatrix.com/id/troubleshooting/license-activation-failed/).

## Siapa yang sebaiknya memiliki lisensi

Fleet Manager mencocokkan berdasarkan email, jadi rencanakan siapa yang membeli:

- **Paling sederhana:** Pemilik organisasi membeli semua lisensi dengan email yang dipakainya untuk masuk ke Fleet Manager.
- **Beberapa pembeli:** lisensi anggota mana pun dihitung, termasuk Pengamat. Rekan yang membeli bisa menjadi Pengamat.
- **Drone milik pelanggan:** jika pelanggan yang membeli lisensi, undang email toko pelanggan ke organisasi Anda (peran Pengamat sudah cukup).

## Lisensi yang dibeli dengan email lain

Kasus umum: lisensi dibeli dengan `purchasing@company.com`, tetapi pilot masuk ke Fleet Manager sebagai `anna@company.com`. Pemasangan gagal dengan **Lisensi tidak dimiliki oleh anggota organisasi ini**.

Ada dua cara memperbaikinya:

1. **Undang email pembelian** ke organisasi. Akun itu harus masuk sekali untuk menerima undangan.
2. **Minta dukungan UAVmatrix menambahkan email lisensi** ke akun Anda. Dukungan dapat menambahkan satu atau lebih email tambahan ke pengguna Fleet Manager. Lisensi yang dimiliki salah satu email itu kemudian dihitung sebagai milik pengguna tersebut saat memasangkan, di setiap organisasi yang diikuti pengguna itu.

Untuk memintanya, buka tiket dari gelembung dukungan (kategori **Pertanyaan umum**) atau kirim email ke [support@uavmatrix.com](mailto:support@uavmatrix.com) dari alamat yang Anda pakai untuk masuk, lalu sebutkan email lain tempat lisensi dibeli. Lihat [Dukungan](https://docs.uavmatrix.com/id/fleet-manager/support/).

Perlu diketahui:

- Email dicocokkan tanpa membedakan huruf besar dan kecil.
- Setiap email tambahan hanya bisa dimiliki oleh satu pengguna Fleet Manager.
- Hanya dukungan UAVmatrix yang dapat menambah atau menghapus email ini. Email ini tidak muncul di pengaturan Anda sendiri.
- Lisensi tetap berada di akun toko aslinya. Ini hanya mengubah siapa yang dihitung Fleet Manager sebagai pemilik saat Anda memasangkan.

## Memindahkan lisensi antar drone

Lisensi diaktifkan per perangkat di UAVcast-Pro, bukan di Fleet Manager. Untuk memindahkannya, kosongkan slot perangkat di UAVcast-Pro atau di toko, aktifkan lisensi di drone baru, lalu [pasangkan drone baru](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/). Lihat [Ganti komputer pendamping](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/id/fleet-manager/licenses/
