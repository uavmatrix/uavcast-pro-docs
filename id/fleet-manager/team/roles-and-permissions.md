# Peran dan izin

> Matriks izin lengkap untuk peran Pemilik, Admin, dan Pengamat di Fleet Manager: pemasangan, perintah terbang, terminal, misi, VPN, dan tim.

Fleet Manager memiliki tiga peran, yang diatur per organisasi. Seseorang bisa menjadi Admin di satu organisasi dan Pengamat di organisasi lain.

| Peran | Ringkasnya |
| --- | --- |
| **Pemilik** | Semua yang dapat dilakukan Admin, ditambah menghapus organisasi dan mengalihkan kepemilikan. Hanya ada satu per organisasi: orang yang membuatnya, atau orang yang menerima pengalihan kepemilikan. |
| **Admin** | Menjalankan armada: memasangkan dan menghapus drone, mengirim perintah, membuka terminal, merencanakan dan mengunggah misi, mengelola VPN dan binding stream, serta mengelola tim. |
| **Pengamat** | Hanya baca. Melihat dasbor, armada, peta langsung, riwayat penerbangan, misi, jaringan, dan tim, tetapi tidak dapat mengubah atau memberi perintah apa pun. |

Anggota baru diundang sebagai Admin atau Pengamat. Peran Pemilik hanya berpindah tangan lewat [Alihkan kepemilikan](https://docs.uavmatrix.com/id/fleet-manager/team/#transfer-ownership).

## Matriks izin

Matriks ini berasal dari aturan izin yang diterapkan Fleet Manager di server, sehingga tombol yang tersembunyi bukan satu-satunya yang menghalangi.

| Tindakan | Pemilik | Admin | Pengamat |
| --- | --- | --- | --- |
| **Armada dan drone** |  |  |  |
| Melihat dasbor, daftar armada, halaman UAV dan peta langsung | ✓ | ✓ | ✓ |
| Menonton pemutaran riwayat penerbangan | ✓ | ✓ | ✓ |
| Menyimpan, mengganti nama, dan menghapus penerbangan bernama | ✓ | ✓ | – |
| Memasangkan drone (**Pasangkan perangkat**) | ✓ | ✓ | – |
| Mengganti nama drone, mengubah warna petanya | ✓ | ✓ | – |
| Menghapus drone | ✓ | ✓ | – |
| **Perintah** |  |  |  |
| Mengubah mode terbang, RTL, Loiter, Circle | ✓ | ✓ | – |
| Arm, disarm, paksa arm | ✓ | ✓ | – |
| Kalibrasi pra-terbang | ✓ | ✓ | – |
| Memulai, menghentikan, dan membaca misi di drone | ✓ | ✓ | – |
| Memulai ulang atau mematikan komputer pendamping | ✓ | ✓ | – |
| **Terminal** SSH di halaman UAV | ✓ | ✓ | – |
| **Buka via proxy** (antarmuka web UAVcast-Pro lewat Fleet Manager) | ✓ | ✓ | – |
| **Misi** |  |  |  |
| Melihat misi tersimpan | ✓ | ✓ | ✓ |
| Membuat, mengedit, dan menghapus misi | ✓ | ✓ | – |
| **Unggah ke drone** | ✓ | ✓ | – |
| **Jaringan dan VPN** |  |  |  |
| Melihat halaman Jaringan, perangkat, dan binding stream | ✓ | ✓ | ✓ |
| Melihat kunci autentikasi VPN dan **Perintah koneksi GCS** | ✓ | ✓ | – |
| Mengaktifkan VPN, membuat kunci autentikasi, **Kirim ke drone** | ✓ | ✓ | – |
| Mengganti nama, mengubah jenis, atau menghapus perangkat VPN | ✓ | ✓ | – |
| Menambah, menjeda, atau menghapus binding stream | ✓ | ✓ | – |
| Menghapus jaringan VPN | ✓ | ✓ | – |
| **Tim** |  |  |  |
| Melihat anggota dan peran | ✓ | ✓ | ✓ |
| Mengundang anggota (sebagai Admin atau Pengamat) | ✓ | ✓ | – |
| Mengubah peran anggota (kecuali Pemilik) | ✓ | ✓ | – |
| Mengeluarkan anggota (kecuali Pemilik), mencabut undangan | ✓ | ✓ | – |
| Mengalihkan kepemilikan | ✓ | – | – |
| **Organisasi dan pengaturan** |  |  |  |
| Mengganti nama organisasi, mengedit deskripsinya | ✓ | ✓ | – |
| Mengubah retensi telemetri, memangkas atau menghapus riwayat | ✓ | ✓ | – |
| Menghapus organisasi | ✓ | – | – |
| **Semua orang** |  |  |  |
| Menggunakan FleetBot, membuat dan menutup tiket dukungan sendiri | ✓ | ✓ | ✓ |
| Mengedit profil sendiri (di akun UAVmatrix) | ✓ | ✓ | ✓ |

> **Admin dapat mengelola Admin lain**
>
> Admin dapat mengundang Admin baru, menurunkan Admin lain menjadi Pengamat, dan mengeluarkan Admin lain. Berikan peran Admin hanya kepada orang yang Anda percaya untuk mengelola seluruh armada. Pemilik adalah satu-satunya anggota yang tidak dapat diubah oleh Admin.

> **Yang dilihat Pengamat**
>
> Pengamat mendapat halaman yang sama, tanpa kontrol. Panel kontrol UAV menampilkan status langsung dan log kepada Pengamat, tetapi tanpa tombol mode terbang, misi, atau arm, dan tanpa tab Terminal. Di **Jaringan**, Pengamat tidak melihat kunci autentikasi VPN: *Hanya Pemilik dan Admin yang dapat melihat kunci autentikasi VPN.* Fleet Manager juga memeriksa setiap perintah di server, sehingga Pengamat tidak dapat mengirim perintah dengan cara lain.

## Memilih peran untuk armada bisnis

| Orang | Peran yang disarankan |
| --- | --- |
| Manajer armada atau operasi | Pemilik (satu orang) |
| Pilot, teknisi, orang yang memasangkan airframe baru | Admin |
| Pelanggan yang mengikuti pekerjaan mereka secara langsung, manajemen, auditor | Pengamat |
| Kontraktor yang perlu menerbangkan drone Anda | Admin, dikeluarkan saat pekerjaan selesai |

## Bukan peran: super admin

Staf UAVmatrix memiliki peran dukungan terpisah di semua organisasi. Peran ini dipakai untuk tugas dukungan, misalnya [menambahkan email lisensi tambahan](https://docs.uavmatrix.com/id/fleet-manager/licenses/#licenses-bought-with-another-email) ke sebuah akun. Peran ini bukan bagian dari organisasi Anda dan tidak dapat ditetapkan.

Source: https://docs.uavmatrix.com/id/fleet-manager/team/roles-and-permissions/
