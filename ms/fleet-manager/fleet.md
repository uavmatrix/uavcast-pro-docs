# Armada

> Halaman Armada menyenaraikan setiap UAV dalam organisasi anda dengan status langsung, bateri dan lapor diri terakhir, dan di sinilah anda memasangkan dron serta membuka kawalan.

**Armada** (bar sisi **Pengurusan armada → Armada**) menyenaraikan setiap UAV dalam organisasi yang dipilih. Ia dikemas kini secara langsung, jadi anda boleh membiarkannya terbuka pada skrin dinding di sebelah [peta](https://docs.uavmatrix.com/ms/fleet-manager/map/).

![Halaman Armada dengan grid kad UAV yang menunjukkan status dalam talian dan luar talian, bateri serta kali terakhir dilihat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Halaman Armada dengan UAV (46): kad DALAM TALIAN dengan aras bateri, dan kad LUAR TALIAN yang malap dengan masa Kali terakhir dilihat.*

## Kad UAV

Pengepala memaparkan **UAV (n)**. Setiap kad memaparkan:

- **Nama** dan lencana status: **DALAM TALIAN**, **LUAR TALIAN** atau **PEMASANGAN**.
- **Bateri** dalam peratus. Ia bertukar kuning di bawah 50 % dan merah di bawah 20 %.
- **Kali terakhir dilihat**, sebagai masa relatif. Kad luar talian dimalapkan.
- **Perlu dipasangkan semula**, apabila dron perlu dipasangkan sekali lagi (lihat [Pasangkan semula dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Dron dianggap luar talian selepas **20 saat** tanpa mesej daripada UAVcast-Pro, yang menghantar heartbeat setiap 5 saat.

Dua butang pada setiap kad:

- **Operasi** membuka [panel kawalan](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remote-control/): mod penerbangan, ARM dan nyahdiarmkan, misi.
- **Butiran** membuka [halaman UAV](https://docs.uavmatrix.com/ms/fleet-manager/fleet/uav-details/): telemetri langsung, terminal, log, tindakan sistem, namakan semula dan buang.

## Butang pada halaman

- **Pasangkan peranti** memulakan [wizard pemasangan](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/). Pemilik dan Admin sahaja.
- **Segar semula** memuat semula senarai.
- **Perlukan lebih banyak peranti?** → **Lihat pelan** membuka kedai UAVmatrix, tempat anda membeli lebih banyak lesen UAVcast-Pro. Lihat [Lesen](https://docs.uavmatrix.com/ms/fleet-manager/licenses/).

## Banner pasangkan semula

Apabila satu atau lebih dron menggunakan sijil sambungan yang lebih lama, banner di bahagian atas memaparkan **n UAV(s) mesti dipasangkan semula**. Pasangkan semula setiap dron yang disenaraikan sekali sahaja; ia mengekalkan namanya dan sejarahnya. Lihat [Pasangkan semula dron](https://docs.uavmatrix.com/ms/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Halaman Armada dengan banner pasangkan semula dan lencana Perlu dipasangkan semula pada dua kad](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Halaman Armada dengan banner 2 UAV mesti dipasangkan semula dan lencana Perlu dipasangkan semula pada dua kad yang terlibat.*

## Petua untuk armada besar

- **Namakan dron untuk peta.** Nama dipaparkan pada label peta dan dalam senarai pengikatan. Nombor ekor atau peranan ("Inspection-07") lebih baik daripada nama hos lalai. Namakan semula dari halaman UAV.
- **Beri setiap dron warnanya sendiri.** Fleet Manager memberi warna secara automatik daripada palet 24 warna. Tetapkan warna tetap dalam panel kawalan (**Tukar warna peta**) untuk dron yang pasukan anda perlu kenali sekali pandang.
- **Gunakan organisasi untuk asingkan pelanggan.** Dron hanya tergolong dalam tepat satu organisasi. Jika anda beroperasi untuk beberapa pelanggan yang masing-masing hanya boleh melihat dron mereka, beri setiap seorang organisasi sendiri.

Source: https://docs.uavmatrix.com/ms/fleet-manager/fleet/
