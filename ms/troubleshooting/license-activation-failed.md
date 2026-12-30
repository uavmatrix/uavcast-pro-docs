# Lesen UAVcast-Pro tidak akan diaktifkan

> Betulkan Kunci lesen tidak sah, Had pengaktifan telah dicapai dan Pengaktifan lesen gagal dalam UAVcast-Pro: kunci, internet, slot kosong dan perkakasan yang diganti.

Anda memasukkan kunci di bawah **Aplikasi → Pengurus Lesen**, menekan **Sahkan**, dan mendapat ralat dan bukannya **Lesen berjaya diaktifkan**. Selagi lesen tidak aktif pada peranti ini, setiap halaman akan menghantar anda kembali ke **Aplikasi**.

> Anda memerlukan lesen UAVcast-Pro untuk mengaktifkan dron. Beli satu dalam kedai UAVmatrix.
>
> [Beli UAVcast-Pro](https://uavmatrix.com/ms/checkout) · [Lihat pelan dan harga](https://uavmatrix.com/ms/products)

![Halaman Aplikasi dengan Pengurus Lesen, medan kunci lesen, Butiran Lesen dan jadual Peranti Diaktifkan](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplikasi → Pengurus Lesen pada peranti yang telah diaktifkan: Butiran Lesen dan jadual Peranti Diaktifkan, dengan peranti ini ditanda Semasa.*

| Apa yang anda lihat | Punca yang mungkin | Mula di |
| --- | --- | --- |
| Kunci lesen tidak sah, atau Format kunci lesen tidak sah | Salah taip, ruang tambahan, atau kunci untuk produk lain | [Semakan 1](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/#check-1) |
| Had pengaktifan telah dicapai | Semua slot peranti pada kunci sedang digunakan | [Semakan 2](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/#check-2) |
| Berjaya sebelum ini, tetapi bertanya semula selepas kad SD atau papan baharu | Peranti itu dikira sebagai peranti baharu | [Semakan 3](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/#check-3) |
| Pengaktifan lesen gagal, atau tiada apa yang berlaku | Tiada internet, atau masa yang salah pada peranti | [Semakan 4](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/#check-4) |
| Tidak dapat bersambung ke perkhidmatan lesen | Perkhidmatan latar belakang UAVcast-Pro tidak berjalan | [Semakan 5](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/#check-5) |
| Status Lesen: Tamat tempoh | Lesen berasaskan masa telah tamat | [Semakan 6](https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/#check-6) |

## Semakan 1: Kunci itu sendiri

1. Salin kunci dari e-mel pesanan anda atau dari akaun anda di [uavmatrix.com](https://uavmatrix.com/), dan tampalkannya dalam medan **Kunci lesen**. Menaip dengan tangan ialah punca ralat yang paling biasa.
2. Pastikan tiada ruang sebelum atau selepas kunci.
3. Tekan **Sahkan**.

## Semakan 2: Kosongkan slot peranti

Setiap lesen membenarkan bilangan peranti yang tetap (**Peranti Dibenarkan**). Apabila **Baki Peranti** ialah 0, pengaktifan gagal dengan **Had pengaktifan telah dicapai. Sila nyahaktifkan peranti lain dahulu atau naik taraf lesen anda.**

1. Pada mana-mana peranti yang lesen itu aktif, buka **Aplikasi → Pengurus Lesen → Peranti Diaktifkan**.
2. Cari peranti yang tidak lagi anda gunakan dan tekan **Nyahdaftar**. Slot itu dibebaskan serta-merta.
3. Aktifkan peranti baharu.

Jika anda tidak dapat mencapai mana-mana peranti yang diaktifkan, hubungi **[support@uavmatrix.com](mailto:support@uavmatrix.com)** dengan kunci lesen, dan mereka boleh membebaskan satu slot. Untuk menambah slot, beli lebih banyak peranti untuk lesen itu di [uavmatrix.com](https://uavmatrix.com/).

## Semakan 3: Anda menggantikan kad SD atau papan

Lesen dikaitkan dengan perkakasan, termasuk peranti storan. Kad SD baharu, SSD baharu atau papan baharu dikira sebagai peranti baharu dan mengambil slot baharu. Nyahdaftarkan entri lama dalam **Peranti Diaktifkan** sama ada sebelum atau selepas anda berpindah, seperti dalam semakan 2. **Lesen sudah diaktifkan pada peranti ini** bukan ralat: kunci itu memang sudah aktif di sini.

## Semakan 4: Sambungan internet dan masa

Pengaktifan menghubungi pelayan lesen UAVmatrix melalui HTTPS (port 443), jadi peranti perlu mempunyai internet yang berfungsi pada masa itu.

1. Pada peranti, jalankan `curl -I https://uavmatrix.com`. Anda sepatutnya mendapat respons HTTP, bukan tamat masa.
2. Jika anda menggunakan modem selular, semak bahawa ia benar-benar mempunyai internet: [Modem bersambung, tiada internet](https://docs.uavmatrix.com/ms/troubleshooting/modem-no-internet/).
3. Semak tarikh dengan `date`. Peranti dengan jam yang salah tidak dapat membuka sambungan HTTPS. Papan tanpa jam masa nyata menetapkan masa dari internet selepas but, jadi tunggu seminit selepas but dan cuba lagi.

## Semakan 5: Tidak dapat bersambung ke perkhidmatan lesen

Mesej ini bermaksud antara muka web tidak dapat mencapai perkhidmatan latar belakang UAVcast-Pro sendiri, bukan internet. Mulakan semulanya dan cuba lagi:

```bash
sudo systemctl restart uavcast-factory
sudo systemctl status uavcast-factory
```

Jika ia tidak kekal **active (running)**, [kumpul log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pengurus Lesen** dipilih.

## Semakan 6: Lesen tamat tempoh

Butiran lesen memaparkan **Status Lesen:** dan **Tarikh Tamat Tempoh:**. Lesen yang telah tamat tempoh mesti diperbaharui di [uavmatrix.com](https://uavmatrix.com/).

> **Sistem operasi 64-bit**
>
> UAVcast-Pro v6 hanya berjalan pada OS 64-bit. Jika anda sudah sampai ke sini, OS itu tidak bermasalah; pada OS 32-bit, pemasang sudah berhenti dengan *No installation candidate*.

## Masih gagal?

[Muat turun log](https://docs.uavmatrix.com/ms/troubleshooting/collect-logs/) dengan **Pengurus Lesen** dipilih. Ia mengandungi kod respons daripada pelayan lesen, contohnya `code 550` untuk tiada slot kosong. Hantar bersama empat aksara pertama dan empat aksara terakhir kunci anda kepada **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Menggunakan Fleet Manager? Lesen yang diaktifkan dengan baik masih boleh ditolak semasa pemasangan. Lihat [Kod pemasangan tidak sah atau tamat tempoh](https://docs.uavmatrix.com/ms/troubleshooting/pairing-code-invalid/).

Berkaitan: [Aktifkan lesen anda](https://docs.uavmatrix.com/ms/get-started/license-activation/)

Source: https://docs.uavmatrix.com/ms/troubleshooting/license-activation-failed/
