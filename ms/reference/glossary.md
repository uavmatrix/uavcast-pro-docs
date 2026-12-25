# Glosari

> Penjelasan ringkas istilah dalam dokumentasi UAVcast-Pro dan Fleet Manager: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Ketinggian di atas aras tanah (di sini: di atas titik berlepas) dan di atas aras laut purata. UAVcast-Pro menggunakan istilah ini sejak v6.5.0, menggantikan REL dan MSL.

### APN (Nama Titik Akses)

Nama get laluan pengendali mudah alih yang digunakan oleh modem selular untuk bersambung. UAVcast-Pro mengesannya secara automatik apabila **Nama Titik Akses (Pilihan)** kosong.

### ArduPilot

Perisian tegar autopilot sumber terbuka untuk multikopter, pesawat, VTOL, rover dan kapal. UAVcast-Pro berfungsi dengan ArduPilot dan dengan mana-mana pengawal penerbangan MAVLink lain, seperti PX4. Butang mod penerbangannya menggunakan nama mod ArduPilot.

### Kunci pengesahan

Kunci Tailscale yang log masuk peranti ke dalam tailnet tanpa pelayar. Fleet Manager menggunakan kunci pengesahan untuk meletakkan stesen darat pada VPN organisasi.

### Kadar bit

Berapa bit sesaat yang dihasilkan oleh pengekod video. Ia perlu muat dalam uplink sambungan anda, dengan sedikit ruang lebihan.

### Kamera CSI

Kamera yang disambungkan pada penyambung kabel reben Raspberry Pi, seperti Camera Module 3.

### Destinasi

Dalam UAVcast-Pro, kemasukan stesen darat di bawah **Stesen Darat**: alamat IP dengan port telemetri dan port video.

### Strim dua

Menghantar strim dua kamera ke stesen darat serentak, melalui dua port video.

### Fleet Manager

Papan pemuka web UAVmatrix untuk memantau dan mengawal banyak drone UAVcast-Pro dalam satu organisasi.

### GCS (stesen kawalan darat)

Perisian, dan komputer tempat ia berjalan, yang anda gunakan untuk memantau dan mengawal drone: QGroundControl, Mission Planner, MAVProxy.

### Failsafe GCS

Tetapan pengawal penerbangan yang menjadikan drone bertindak sendiri (pulang, mendarat, loiter) apabila ia berhenti mendengar stesen darat.

### GGA

Ayat NMEA yang mengandungi kedudukan anda. VRS dan pengagih NTRIP titik lekap terdekat memerlukannya untuk mengira pembetulan bagi lokasi anda.

### H.264

Format mampatan video yang dihantar oleh UAVcast-Pro. Setiap stesen darat yang biasa boleh menyahkodnya.

### Heartbeat

Mesej MAVLink yang dihantar oleh pengawal penerbangan kira-kira sekali sesaat untuk menyatakan “Saya di sini”. *Tiada heartbeat* bermaksud pautan itu tidak membawa MAVLink yang boleh dibaca.

### Modem HiLink

Modem USB dengan penghala terbina dalam yang bersambung sendiri dan muncul kepada Linux sebagai penyesuai rangkaian.

### Penyuntik

Pendengar UAVcast-Pro (HTTP, UDP atau bersiri) yang menukar nilai sensor anda sendiri kepada mesej MAVLink `NAMED_VALUE_FLOAT`.

### Bingkai kunci

Bingkai video lengkap yang boleh dijadikan titik mula oleh penyahkod. Bingkai kunci yang lebih kerap pulih lebih cepat daripada kehilangan paket. Ditetapkan melalui **Kadar Pemulihan Strim**.

### MAVLink

Protokol pemesejan antara pengawal penerbangan dan stesen darat.

### Titik lekap

Strim pembetulan bernama pada pengagih NTRIP, biasanya dikaitkan dengan satu stesen asas atau perkhidmatan VRS.

### MQTT

Protokol pemesejan yang digunakan drone untuk berkomunikasi dengan Fleet Manager, disulitkan dengan TLS pada port 8883.

### NTRIP / pengagih NTRIP

Protokol, dan pelayan untuk protokol itu, bagi menghantar pembetulan GNSS melalui internet.

### Kod pemasangan

Kod 8 digit yang dipaparkan oleh UAVcast-Pro apabila anda menyambungkan drone ke Fleet Manager. Sah selama 5 minit, untuk sekali guna sahaja.

### Baca Sahaja (destinasi)

Destinasi stesen darat yang menerima telemetri tetapi tidak boleh menukar apa-apa pada kenderaan: arahan, perubahan mod, tulisan parameter dan misi daripadanya disekat. Ini terpakai mulai UAVcast-Pro 6.5.3; pada versi terdahulu, Baca Sahaja tidak menyekat tulisan parameter.

### Baca sahaja (pengguna)

Peranan pengguna UAVcast-Pro yang boleh melihat halaman tetapi tidak boleh menukar tetapan atau mengawal drone.

### RTCM3

Format mesej piawai untuk pembetulan GNSS.

### RTK, RTK Terapung, RTK Tetap

Penentuan kedudukan kinematik masa nyata dengan pembetulan. Terapung ialah penyelesaian anggaran; Tetap ialah penyelesaian pada tahap sentimeter.

### RTP / UDP

Protokol pengangkutan yang digunakan UAVcast-Pro untuk video dan telemetri: pantas, tiada penghantaran semula, yang mengekalkan kependaman rendah.

### SERIALx_PROTOCOL / SERIALx_BAUD

Parameter ArduPilot yang menetapkan protokol yang digunakan oleh port bersiri (2 = MAVLink2) dan kelajuannya.

### Pengikatan strim

Dalam Fleet Manager, satu pautan yang menghantar video dan telemetri satu drone ke satu stesen darat pada port tersendiri.

### sysid / compid

ID sistem MAVLink (kenderaan yang mana) dan ID komponen (bahagian yang mana satu daripadanya). Pengawal penerbangan biasanya ialah sysid 1, compid 1.

### Tailnet

Rangkaian Tailscale peribadi.

### Tailscale

VPN berasaskan WireGuard. UAVcast-Pro boleh menyertai tailnet anda, atau rangkaian organisasi Fleet Manager.

### UAVnet

Pengawal rangkaian ZeroTier yang dihoskan oleh UAVmatrix di uavnet.uavmatrix.com. Ia sedang dihentikan dan digantikan oleh VPN Fleet Manager; pengguna sedia ada patut berpindah ke Fleet Manager.

### VRS (stesen rujukan maya)

Perkhidmatan pembetulan yang mengira pembetulan bagi kedudukan anda daripada rangkaian stesen asas. Memerlukan GGA ke hulu.

### ZeroTier

VPN peer-to-peer. UAVcast-Pro boleh menyertai rangkaian ZeroTier anda sendiri.

Source: https://docs.uavmatrix.com/ms/reference/glossary/
