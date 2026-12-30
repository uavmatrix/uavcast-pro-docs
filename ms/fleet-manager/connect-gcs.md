# Sambungkan stesen darat

> Selepas pemasangan, Fleet Manager memaparkan dron anda tanpa VPN dan tanpa sebarang persediaan. Terbangkannya dari MavCraft melalui pautan terus dron, atau dari QGroundControl atau Mission Planner melalui VPN dron itu sendiri.

Sebaik sahaja dron [dipasangkan](https://docs.uavmatrix.com/ms/fleet-manager/pair-uav/), Fleet Manager sudah memaparkannya pada peta langsung, menstrim telemetrinya dan membolehkan anda mengawalnya — tanpa VPN dan tanpa sebarang persediaan. Sambungan itu berjalan melalui sambungan tersulit dron itu sendiri, jadi bagi kebanyakan pasukan **tiada apa lagi yang perlu dibuat di sini**: Fleet Manager ialah stesen darat anda, dalam pelayar.

Anda hanya perlukan bahagian selebihnya halaman ini jika anda juga mahu menerbangkan dron dari perisian kawalan darat berasingan di komputer anda sendiri.

> **VPN Fleet Manager telah dihentikan**
>
> Fleet Manager tidak lagi menjalankan VPN persendirian untuk organisasi anda. Dron menghubungi Fleet Manager melalui sambungan tersulitnya sendiri, dan stesen darat menyambung sama ada melalui pautan terus dron atau melalui VPN dron itu sendiri, seperti di bawah. Rangkaian Tailscale atau ZeroTier milik dron, yang disediakan dalam UAVcast-Pro, masih berfungsi.

## Terbang dari MavCraft

[MavCraft](https://docs.uavmatrix.com/ms/mavcraft/) ialah aplikasi kawalan darat UAVmatrix untuk Windows, macOS dan Linux. Ia menyambung terus ke dron melalui **pautan terus** dron — tanpa VPN, tanpa pemajuan port, dan tiada apa yang perlu dibuka pada penghala anda.

1. **Salin Connect ID dron.** Dalam Fleet Manager, buka **Connect GCS** dalam bar sisi. Setiap dron anda memaparkan **Connect ID**, kod yang mengenal pasti pautan terusnya. Salin Connect ID dron yang mahu anda terbangkan.
2. **Tambah sambungan dalam MavCraft.** Dalam MavCraft, tambah sambungan dan tampal Connect ID. (Membuka kad **Open in MavCraft** pada dron dalam Fleet Manager akan mengisi Connect ID untuk anda.)
3. **Luluskan stesen darat pada dron.** Buka UAVcast-Pro, pergi ke **Ground Control Stations**, dan di bawah **Direct link** pilih **Allow** untuk stesen darat yang sedang menunggu. Sahkan kod 6 digit yang dipaparkan MavCraft.

MavCraft kini menerima video dan telemetri dron melalui pautan terus. Setiap stesen darat diluluskan mengikut dron, jadi seorang pengendali tidak akan dapat mencapai dron pengendali lain.

## Terbang dari QGroundControl atau Mission Planner

QGroundControl dan Mission Planner mencapai dron melalui rangkaian persendirian dan bukan pautan terus. Fleet Manager tidak lagi menyediakan rangkaian itu, jadi gunakan **VPN dron** sendiri:

1. **Hidupkan VPN dalam UAVcast-Pro.** Pada dron, buka UAVcast-Pro dan dayakan **Tailscale** atau **ZeroTier** di bawah tetapan VPN. Lihat [Capai dron anda melalui 4G dengan VPN](https://docs.uavmatrix.com/ms/uavcast-pro/connectivity/vpn/).

2. **Letakkan stesen darat pada rangkaian yang sama.** Sertai komputer riba yang menjalankan QGroundControl atau Mission Planner ke tailnet Tailscale atau rangkaian ZeroTier yang sama, supaya ia berkongsi alamat peribadi dengan dron.

3. **Hantar strim kepadanya.** Dalam UAVcast-Pro, buka **Ground Control Stations** dan tambah alamat VPN komputer riba sebagai destinasi, dengan port telemetri dan video. Lihat [Hantar telemetri dan video ke stesen darat anda](https://docs.uavmatrix.com/ms/uavcast-pro/ground-stations/).

4. **Sambungkan perisian kawalan darat.**

   - **QGroundControl:** telemetri pada UDP 14550 bersambung secara automatik. Untuk video, buka **Application Settings → Video**, tetapkan **Source** kepada **UDP h.264 Video Stream** dan port UDP kepada port yang anda tetapkan dalam UAVcast-Pro.
   - **Mission Planner:** pilih **UDP** dalam senarai juntai bawah sambungan, pilih **Connect** dan masukkan port telemetri.

Untuk beberapa dron pada satu komputer riba, dan susun atur port, lihat [Strim ke beberapa stesen darat](https://docs.uavmatrix.com/ms/guides/multiple-ground-stations/).

Source: https://docs.uavmatrix.com/ms/fleet-manager/connect-gcs/
