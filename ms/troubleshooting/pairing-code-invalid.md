# Kod pemasangan tidak sah atau tamat tempoh

> Betulkan Kod pemasangan tidak sah, Kod pemasangan ini telah tamat tempoh dan Lesen tidak dimiliki oleh mana-mana ahli organisasi ini semasa memasangkan UAV dengan Fleet Manager.

Anda memasukkan kod dari UAVcast-Pro dalam wizard **Pasangkan peranti** Fleet Manager, dan ia ditolak.

Pemasangan berfungsi dalam satu arah: **UAVcast-Pro memaparkan kod, anda menaipnya ke dalam Fleet Manager**. Kod itu mempunyai 8 digit dan sah selama 5 minit.

![Wizard Pasangkan UAV Fleet Manager dengan mesej ralat Kod pemasangan ini telah tamat tempoh](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager menolak kod: ralat muncul sebagai mesej timbul pada langkah Kod Pemasangan, di sini Kod pemasangan ini telah tamat tempoh.*

| Ralat dalam Fleet Manager | Punca | Betulkan |
| --- | --- | --- |
| **Kod pemasangan mestilah 8 digit** / **Sila masukkan kod 8 digit yang sah** | Terlalu sedikit digit, atau huruf | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-1) |
| **Kod pemasangan tidak sah** | Salah taip, atau kod yang tidak pernah wujud | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-1) |
| **Kod pemasangan ini telah tamat tempoh** | Lebih 5 minit telah berlalu | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-2) |
| **Kod pemasangan ini sudah digunakan** | Kod itu telah digunakan sekali | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-2) |
| **Lesen tidak dimiliki oleh mana-mana ahli organisasi ini** | Lesen drone itu tergolong kepada akaun di luar organisasi | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-3) |
| **Kunci lesen tidak sah** / **Lesen telah tamat tempoh** / **Bayaran lesen telah dikembalikan** | Lesen drone itu tidak sah di kedai | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-4) |
| **UAV ini sudah dipasangkan ke sebuah organisasi** | Telah dipasangkan kepada organisasi lain | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/#check-5) |
| **Terlalu banyak percubaan. Sila tunggu seminit dan cuba lagi.** | Had kadar selepas percubaan berulang | Tunggu seminit |

## Semakan 1: Taip kod semasa

1. Dalam UAVcast-Pro, pergi ke **Pengurusan Fleet** dan tekan **Sambung ke Fleet Manager**.
2. Salin 8 digit yang dipaparkan di bawah **Kod Pemasangan**.
3. Dalam Fleet Manager, pergi ke **Armada → Pasangkan peranti**, pilih organisasi dan masukkan kod di bawah **Masukkan kod pemasangan**.

## Semakan 2: Dapatkan kod baharu

Kod sah selama 5 minit dan berfungsi sekali sahaja. Apabila **Tamat dalam** mencapai sifar, tekan **Sambung ke Fleet Manager** sekali lagi dalam UAVcast-Pro untuk mendapatkan kod baharu. Jika UAVcast-Pro langsung tidak dapat mendapatkan kod, ia memaparkan *Tidak dapat bersambung ke Fleet Manager. Sila semak sambungan internet anda.*: betulkan internet drone dahulu.

## Semakan 3: Lesen dimiliki oleh seseorang di luar organisasi

Fleet Manager hanya menerima drone yang lesen UAVcast-Pro dibeli oleh ahli organisasi yang anda pasangkan. Padanan dibuat berdasarkan alamat e-mel akaun kedai yang memiliki lesen itu.

Betulkan dengan salah satu cara berikut:

- Jemput akaun yang membeli lesen itu ke organisasi (**Pasukan**), kemudian pasangkan semula.
- Pasangkan ke organisasi yang pemilik lesennya ialah ahli.
- Jika lesen dibeli dengan alamat e-mel lain milik anda, minta **[support@uavmatrix.com](mailto:support@uavmatrix.com)** menambah alamat itu sebagai e-mel lesen pada pengguna Fleet Manager anda.

Lihat [Lesen dalam Fleet Manager](https://docs.uavmatrix.com/ms/fleet-manager/licenses/).

## Semakan 4: Lesen tidak sah

Buka **Aplikasi → Pengurus Lesen** pada drone dan semak **Status Lesen**. Lesen yang telah tamat tempoh atau dikembalikan mesti diperbaharui di [uavmatrix.com](https://uavmatrix.com/). Jika UAVcast-Pro sendiri tiada lesen aktif, ia tidak dapat meminta kod (*Tiada lesen sah dijumpai. Sila aktifkan lesen anda dahulu.*): lihat [Lesen tidak akan diaktifkan](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/).

## Semakan 5: Sudah dipasangkan di tempat lain

UAV hanya tergolong kepada satu organisasi. Untuk memindahkannya, alih keluarnya daripada organisasi lama dahulu. Memasang semula ke organisasi yang sama dibenarkan dan mengekalkan sejarah UAV. Lihat [Alih keluar atau pindahkan UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/).

## Masih ditolak?

Hantar teks ralat yang tepat, nama hos UAV dan nama organisasi kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Berkaitan: [Pasangkan drone UAVcast-Pro dengan Fleet Manager](https://docs.uavmatrix.com/ms/uavcast-pro/fleet-pairing/) · [Pasangkan UAV pertama anda](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/
