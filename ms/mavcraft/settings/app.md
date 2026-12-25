# App, Log dan Bantuan

> Tukar tema, bahasa dan unit MavCraft GCS, kawal plugin dan kemas kini, cari dan main semula log penerbangan, dan hantar diagnostik kepada sokongan.

Laci ini berada di **rel kiri**. Ia berkaitan MavCraft itu sendiri, bukan satu kenderaan.

## Rupa

![Bahagian Rupa: tema Gelap atau Cerah, saiz antara muka dari 80 hingga 150, bahasa, dan Skrin permulaan dihidupkan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/app-appearance.webp)

- **Tema:** gelap, atau cerah untuk cahaya siang yang terang.
- **Saiz antara muka:** menjadikan semuanya lebih besar atau lebih kecil. **Ctrl +**, **Ctrl −** dan **Ctrl 0** melakukan perkara yang sama.
- **Bahasa:** MavCraft menyokong 36 bahasa. Perubahan berlaku serta-merta.
- **Skrin permulaan:** dipaparkan pada Terbang apabila tiada drone disambungkan, dengan drone anda dan kerja terakhir anda.

## Unit

![Bahagian Unit: sistem Metrik, Imperial dan Penerbangan, serta pilihan untuk jarak, ketinggian, kelajuan, kadar naik dan suhu](https://docs.uavmatrix.com/ms/img/mavcraft/settings/app-units.webp)

Pilih **Sistem**, atau tetapkan setiap unit sendiri. **Penerbangan** menggunakan kaki untuk ketinggian, knot dan kaki seminit, serta meter untuk jarak.

Unit hanya menukar apa yang anda lihat. Parameter pada kenderaan kekal dengan unitnya sendiri.

## Plugin

![Bahagian Plugin: Semua plugin dimatikan, ditetapkan kepada Mati, dan butang Buka Plugin](https://docs.uavmatrix.com/ms/img/mavcraft/settings/app-plugins.webp)

**Semua plugin dimatikan** menghentikan setiap plugin sekaligus. Gunakannya untuk mengetahui sama ada plugin menyebabkan masalah. **Buka Plugin** memaparkan senarai plugin yang boleh anda pasang. Lihat [Plugin](https://docs.uavmatrix.com/ms/mavcraft/plugins/).

### Had untuk plugin yang menerbangkan

![Bahagian Had untuk plugin yang menerbangkan: ketinggian tertinggi 120 m, jarak terjauh dari titik asal 500 m, kelajuan terpantas 15 m/s, bateri terendah 25 %, kecondongan terbesar 60° dan tugas terpanjang 30 minit](https://docs.uavmatrix.com/ms/img/mavcraft/settings/app-limits.webp)

Tiada plugin yang menerbangkan drone boleh melepasi had ini, termasuk ejen AI. Anda juga memilih, bagi setiap drone dan setiap plugin, sama ada ia boleh terbang sama sekali. Lihat [Kawalan ejen](https://docs.uavmatrix.com/ms/mavcraft/plugins/agent-control/).

## Kemas kini

- **Semak kemas kini** mencari versi baharu apabila aplikasi dimulakan dan setiap beberapa jam. Tiada apa dimuat turun atau dipasang sehingga anda memilih untuk berbuat demikian.
- **Saluran:** **Stabil** untuk semua orang. **Beta** mendapat ciri baharu lebih awal.
- **Semak sekarang** mencari serta-merta.

Kemas kini tidak pernah dipasang semasa kenderaan diarmkan.

## Buka fail

MavCraft membuka log telemetri (`.tlog`), log penerbangan (`.bin`, `.ulg`) dan misi (`.plan`, `.waypoints`) apabila anda klik dua kali padanya. Untuk menjadikannya aplikasi lalai:

**Windows**

Klik kanan log dan pilih **Open with › Choose another app**. Pilih MavCraft GCS dan tandakan **Always**.

**macOS**

Pilih log dalam Finder dan tekan **⌘I**. Di bawah **Open with**, pilih MavCraft GCS, kemudian klik **Change All**.

**Linux**

Klik kanan log dan pilih **Open With**. Pilih MavCraft GCS dan tetapkannya sebagai lalai. Ini memerlukan pakej `.deb` atau `.rpm`.

## Log

Laci **Log** merekodkan setiap penerbangan dan memainkannya semula.

### Rakaman

![Bahagian Rakaman: log telemetri Sentiasa, folder, simpan log selepas setiap penerbangan dihidupkan, padam log lama Tidak sekali dan simpan log CSV dimatikan](https://docs.uavmatrix.com/ms/img/mavcraft/settings/logs-recording.webp)

- **Log telemetri:** **Sentiasa** merekod segala-galanya dari saat anda bersambung. **Hanya bila di-arm** hanya menyimpan sesi ketika kenderaan diarmkan.
- **Folder:** tempat log disimpan. Ikon folder membukanya.
- **Simpan log selepas setiap penerbangan:** menghasilkan satu fail bagi setiap penerbangan.
- **Padam log lama:** membuang log telemetri yang lebih lama daripada tempoh ini. Log yang dimuat turun dari kenderaan dikekalkan.
- **Simpan log CSV:** turut menulis fail yang boleh dibuka dalam hamparan.
- **Tambah penanda:** menanda saat ini dalam log. Tekan **B** semasa terbang.

### Log operator

![Bahagian Log operator, masih kosong: arahan, perubahan mod, tulisan parameter dan penanda dipaparkan di sini](https://docs.uavmatrix.com/ms/img/mavcraft/settings/logs-operator.webp)

Senarai apa yang anda lakukan: arahan, perubahan mod, parameter yang ditukar dan penanda, dengan masa dan jawapan kenderaan.

### Fail log

![Bahagian Log dengan butang Buka log untuk memainkan semula](https://docs.uavmatrix.com/ms/img/mavcraft/settings/logs-files.webp)

Log anda, yang terbaharu dahulu. **Main semula** memainkan semula penerbangan di peta dan HUD. **Eksport** menyimpannya sebagai CSV, KML untuk Google Earth, atau GPX.

## Bantuan

Laci **Bantuan** mempunyai nombor versi, pautan dan pintasan papan kekunci, dan membantu anda apabila ada sesuatu yang tidak kena.

### Diagnostik

![Bahagian Diagnostik: Muat turun diagnostik, Salin diagnostik, Buka halaman isu, log terperinci dimatikan, dan log aplikasi dengan butang Tunjuk](https://docs.uavmatrix.com/ms/img/mavcraft/settings/help-diagnostics.webp)

Jika ada yang tidak berfungsi:

1. Hidupkan **Log terperinci**.
2. Biarkan masalah itu berulang semula.
3. Klik **Muat turun diagnostik** dan hantar fail itu kepada sokongan, atau lampirkannya pada isu di GitHub.

Kunci, token dan kata laluan dibuang daripada fail. Tiada apa yang dihantar dengan sendirinya. Tandakan **Sertakan log penerbangan terbaharu** hanya jika anda mahu berkongsi tempat anda menerbang.

Source: https://docs.uavmatrix.com/ms/mavcraft/settings/app/
