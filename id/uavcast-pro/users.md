# Pengguna dan akses

> Amankan antarmuka web UAVcast-Pro dengan login admin, tambahkan pengguna hanya-baca yang bisa melihat telemetri dan video tetapi tidak bisa mengendalikan drone, serta ubah atau atur ulang kata sandi.

Instalasi UAVcast-Pro yang baru belum punya pengguna dan tidak ada login: siapa pun yang bisa membuka antarmuka web memiliki hak admin penuh. Tambahkan pengguna admin untuk mengaktifkan login. Setelah itu, Anda bisa menambahkan pengguna **Hanya baca** untuk pengamat, pelanggan, atau operator muatan yang boleh melihat semuanya tetapi tidak boleh mengubah apa pun. Buka **Manajemen → Pengguna**.

![Halaman Pengguna dengan dialog Tambah pengguna baru terbuka, berisi kolom nama pengguna, kata sandi, konfirmasi kata sandi, dan peran](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Manajemen → Pengguna dengan dialog Tambah pengguna baru terbuka.*

## Aktifkan login

1. Buka **Pengguna** dan pilih **Tambah pengguna**.
2. Masukkan **Nama pengguna** (minimal 3 karakter), **Kata sandi** (minimal 6 karakter), dan **Konfirmasi kata sandi**.
3. Pilih **Buat pengguna**. Pengguna pertama selalu **Admin** (*Pengguna pertama harus berupa admin*).

Mulai sekarang setiap pengunjung mendapat halaman login. Login bertahan 7 hari di browser tersebut, atau sampai Anda memilih **Keluar** di menu pengguna di bagian bawah bilah samping.

> **Antarmuka web memakai HTTP biasa**
>
> Login dan pengaturan dikirim tanpa enkripsi. Itu tidak masalah di LAN Anda sendiri atau di dalam [VPN](https://docs.uavmatrix.com/id/uavcast-pro/connectivity/vpn/), tetapi jangan pernah meneruskan port antarmuka web ke internet.

## Peran

| Bisa… | **Admin** | **Hanya baca** |
| --- | --- | --- |
| Melihat halaman Dashboard, Aliran data, Flight controller, Peta Penerbangan, Stasiun kontrol darat, dan Kamera | Ya | Ya |
| Menonton video dan telemetri langsung, melihat dasbor dan rekaman | Ya | Ya |
| Mengubah pengaturan apa pun | Ya | Tidak |
| Meng-arm, men-disarm, mengubah mode, memulai atau menghapus misi | Ya | Tidak |
| Memulai atau menghentikan rekaman | Ya | Tidak |
| Membuka Modem, Jaringan privat virtual, DNS dinamis, Jaringan, Manajemen Fleet, Pengguna, dan Aplikasi | Ya | Tidak (disembunyikan) |

Anda tidak bisa membuat pengguna **Hanya baca** sebelum ada admin (*Buat pengguna admin terlebih dahulu sebelum menambahkan pengguna hanya-baca*).

Pengguna web hanya-baca berbeda dengan sakelar **Hanya baca** pada tujuan stasiun darat, yang memblokir perintah dari program stasiun darat. Lihat [Stasiun kontrol darat](https://docs.uavmatrix.com/id/uavcast-pro/ground-stations/).

## Ubah kata sandi

Pilih **Ubah kata sandi**, masukkan **Kata sandi saat ini** dan **Kata sandi baru** dua kali, lalu pilih **Perbarui kata sandi**. Kata sandi disimpan sebagai hash bcrypt.

## Hapus pengguna

Pilih **Hapus** pada baris pengguna tersebut lalu konfirmasi.

- Anda tidak bisa menghapus akun Anda sendiri selama masih ada pengguna lain.
- Menghapus pengguna **terakhir** akan menonaktifkan login kembali: *Setelah dihapus, aplikasi akan terbuka tanpa autentikasi sampai pengguna baru dibuat.*

## Lupa kata sandi admin

Tidak ada tautan atur ulang, karena drone tidak punya email, dan pemulihan kata sandi tidak bisa dilakukan sendiri.

- Jika admin lain masih bisa login, ia bisa menghapus pengguna Anda di **Pengguna** lalu membuatnya kembali.
- Jika tidak ada yang punya peran admin bisa login, hubungi dukungan di **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Sertakan kunci lisensi Anda (atau email yang dipakai saat membeli), nama host atau nama perangkat seperti yang tampil di **Aplikasi → Manajer lisensi → Perangkat yang diaktifkan**, versi UAVcast-Pro, dan apakah Anda bisa menjangkau perangkat lewat SSH.

Source: https://docs.uavmatrix.com/id/uavcast-pro/users/
