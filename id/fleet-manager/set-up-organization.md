# Siapkan organisasi Anda

> Masuk ke Fleet Manager dengan akun UAVmatrix Anda, buat organisasi tempat drone dan tim Anda berada, lalu ganti, ganti nama, atau hapus organisasi.

Semua yang ada di Fleet Manager termasuk dalam sebuah organisasi: drone, misi, jaringan VPN, binding stream, dan anggota tim. Buat satu organisasi sebelum Anda memasangkan drone pertama.

## Masuk

Fleet Manager tidak punya kata sandi terpisah. Fleet Manager memakai akun UAVmatrix Anda untuk masuk, akun yang sama dengan yang Anda pakai di [uavmatrix.com](https://uavmatrix.com/) untuk membeli dan mengelola lisensi UAVcast-Pro.

1. Buka [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), lalu pilih **Masuk** (atau **Mulai sekarang**).
2. Masuk di halaman UAVmatrix tempat Anda diarahkan. Jika belum punya akun, buat dulu di sana.
3. Anda kembali ke **Dasbor** Fleet Manager.

> **Masuk dengan email yang memiliki lisensi Anda**
>
> Fleet Manager hanya menerima drone jika lisensi UAVcast-Pro-nya dimiliki oleh anggota organisasi, dicocokkan berdasarkan email. Masuk dengan akun yang Anda pakai untuk membeli lisensi akan menghemat permintaan dukungan nanti. Lihat [Lisensi](https://docs.uavmatrix.com/id/fleet-manager/licenses/).

Detail profil (nama, email, kata sandi) dikelola di akun UAVmatrix Anda, bukan di Fleet Manager. **Pengaturan → Profil** menautkan ke sana.

## Buat organisasi

1. Buka pengalih organisasi di bagian atas bilah samping, lalu pilih **Buat organisasi**. Jika belum punya organisasi, halaman seperti **Armada** dan **Jaringan** juga menampilkan **Belum ada organisasi** dengan tombol **Buat Organisasi**.
2. Masukkan **Nama organisasi** (2 hingga 50 karakter), misalnya nama perusahaan Anda atau "Survey Operations North". Tambahkan **Deskripsi (opsional)** jika Anda mau.
3. Pilih **Buat**.

![Dialog Buat Organisasi dengan kolom Nama organisasi dan Deskripsi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialog Buat Organisasi, diisi dengan nama perusahaan seperti Nordic Aerial Survey AS.*

Anda menjadi **Pemilik** organisasi. Fleet Manager juga membuat jaringan VPN pribadi untuk organisasi di latar belakang. Jaringan itu tetap mati sampai Anda [mengaktifkan VPN](https://docs.uavmatrix.com/id/fleet-manager/network/).

> **Satu organisasi per pemilik**
>
> Setiap pengguna dapat membuat (memiliki) satu organisasi. Jika Anda mencoba membuat yang kedua, Fleet Manager menjawab **Anda sudah memiliki sebuah organisasi**. Anda tetap bisa menjadi Admin atau Pengamat di organisasi lain, misalnya milik pelanggan atau mitra.

## Berpindah antar organisasi

Jika Anda menjadi anggota lebih dari satu organisasi, pengalih di bagian atas bilah samping mencantumkannya di bawah **Organisasi**. Organisasi yang Anda pilih menentukan apa yang ditampilkan **Armada**, **Peta armada**, **Misi**, **Jaringan**, dan dasbor. Fleet Manager mengingat pilihan Anda di browser ini.

![Pengalih organisasi di bilah samping terbuka, menampilkan dua organisasi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Pengalih organisasi terbuka, menampilkan Nordwind Aerial Services dan Nordwind R&D Sandbox.*

## Ganti nama atau hapus organisasi

Buka **Pengaturan → Organisasi**. Tab ini menampilkan organisasi tempat Anda menjadi Pemilik atau Admin.

- **Ganti nama atau ubah deskripsi:** Pemilik atau Admin. Ubah **Nama** atau **Deskripsi**, lalu pilih **Simpan perubahan**.
- **Hapus:** hanya Pemilik. Pilih **Hapus organisasi** lalu konfirmasi. Ini menghapus semua drone, riwayat telemetrinya, misi, binding stream, dan keanggotaan tim. Tindakan ini tidak bisa dibatalkan.

![Tab Organisasi di Pengaturan dengan nama, deskripsi, dan tombol Hapus organisasi](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Pengaturan → Organisasi untuk Pemilik, dengan Simpan perubahan dan Hapus organisasi.*

> **Lepas pasangan drone sebelum menghapus organisasi**
>
> Menghapus organisasi tidak memberi tahu drone. Drone akan terus mencoba terhubung lagi sampai Anda memilih **Putuskan dari Fleet** di UAVcast-Pro pada setiap drone. Hapus drone lebih dulu dari halaman UAV masing-masing (lihat [Hapus atau alihkan drone](https://docs.uavmatrix.com/id/fleet-manager/fleet/remove-or-transfer/)) agar Fleet Manager melepas pasangannya untuk Anda.

Untuk menyerahkan organisasi kepada orang lain, [alihkan kepemilikan](https://docs.uavmatrix.com/id/fleet-manager/team/#transfer-ownership) sebagai gantinya.

## Langkah berikutnya

- [Tambahkan drone pertama Anda](https://docs.uavmatrix.com/id/fleet-manager/pair-uav/)
- [Undang tim Anda](https://docs.uavmatrix.com/id/fleet-manager/team/)

Source: https://docs.uavmatrix.com/id/fleet-manager/set-up-organization/
