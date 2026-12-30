# Pengguna dan akses

> Lindungi antara muka web UAVcast-Pro dengan log masuk pentadbir, tambah pengguna baca sahaja yang boleh melihat telemetri dan video tetapi tidak boleh mengawal drone, serta tukar atau tetapkan semula kata laluan.

Pemasangan baharu UAVcast-Pro tidak mempunyai pengguna dan tiada log masuk: sesiapa sahaja yang boleh membuka antara muka web mempunyai hak pentadbir penuh. Tambah pengguna pentadbir untuk mengaktifkan log masuk. Selepas itu, anda boleh menambah pengguna **Baca Sahaja** untuk pemerhati, pelanggan atau pengendali muatan yang patut melihat semuanya tetapi tidak mengubah apa-apa. Buka **Pengurusan → Pengguna**.

![Halaman Pengguna dengan dialog Tambah Pengguna Baharu dibuka, dengan medan nama pengguna, kata laluan, sahkan kata laluan dan peranan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Pengurusan → Pengguna dengan dialog Tambah Pengguna Baharu dibuka.*

## Hidupkan log masuk

1. Pergi ke **Pengguna** dan pilih **Tambah Pengguna**.
2. Masukkan **Nama pengguna** (sekurang-kurangnya 3 aksara), **Kata laluan** (sekurang-kurangnya 6 aksara) dan **Sahkan Kata Laluan**.
3. Pilih **Cipta Pengguna**. Pengguna pertama sentiasa **Pentadbir** (*Pengguna pertama mestilah pentadbir*).

Mulai sekarang setiap pelawat akan mendapat halaman log masuk. Log masuk kekal selama 7 hari pada pelayar itu, atau sehingga anda memilih **Log keluar** dalam menu pengguna di bahagian bawah bar sisi.

> **Antara muka web menggunakan HTTP biasa**
>
> Log masuk dan tetapan dihantar tanpa penyulitan. Ini tidak mengapa pada LAN anda sendiri atau dalam [VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/), tetapi jangan sekali-kali majukan port antara muka web ke internet.

## Peranan

| Boleh… | **Pentadbir** | **Baca Sahaja** |
| --- | --- | --- |
| Melihat halaman Papan pemuka, Strim Data, Pengawal penerbangan, Peta Penerbangan, Stesen darat dan Kamera | Ya | Ya |
| Menonton video dan telemetri langsung, melihat papan pemuka dan rakaman | Ya | Ya |
| Menukar mana-mana tetapan | Ya | Tidak |
| ARM, nyahARM, menukar mod, memulakan atau mengosongkan misi | Ya | Tidak |
| Memulakan atau menghentikan rakaman | Ya | Tidak |
| Membuka Modem, VPN, DNS Dinamik, Rangkaian, Pengurusan Fleet, Pengguna dan Aplikasi | Ya | Tidak (tersembunyi) |

Pengguna **Baca Sahaja** tidak boleh dicipta sebelum wujud pentadbir (*Cipta pengguna pentadbir dahulu sebelum menambah pengguna baca sahaja*).

Pengguna web baca sahaja berbeza daripada suis **Baca Sahaja** pada destinasi stesen darat, yang menyekat arahan daripada program stesen darat. Lihat [Stesen darat](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/).

## Tukar kata laluan

Pilih **Tukar Kata Laluan**, masukkan **Kata Laluan Semasa** dan **Kata Laluan Baharu** dua kali, kemudian pilih **Kemas Kini Kata Laluan**. Kata laluan disimpan sebagai cincang bcrypt.

## Padam pengguna

Pilih **Padam** pada baris pengguna itu dan sahkan.

- Akaun sendiri tidak boleh dipadam selagi ada pengguna lain.
- Memadam pengguna **terakhir** akan mematikan log masuk semula: *Selepas pemadaman, aplikasi akan dibuka tanpa pengesahan sehingga pengguna baharu dicipta.*

## Lupa kata laluan pentadbir

Tiada pautan tetapan semula, kerana drone tidak mempunyai e-mel, dan pemulihan kata laluan bukan layanan kendiri.

- Jika pentadbir lain masih boleh log masuk, dia boleh memadam pengguna anda di bawah **Pengguna** dan mencipta semula.
- Jika tiada sesiapa dengan peranan pentadbir boleh log masuk, hubungi sokongan di **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Sertakan kunci lesen anda (atau e-mel yang digunakan untuk membelinya), nama hos atau nama peranti seperti yang dipaparkan di bawah **Aplikasi → Pengurus Lesen → Peranti Diaktifkan**, versi UAVcast-Pro, dan sama ada anda boleh mencapai peranti melalui SSH.

Source: https://docs.uavmatrix.com/ms/uavcast-pro/users/
