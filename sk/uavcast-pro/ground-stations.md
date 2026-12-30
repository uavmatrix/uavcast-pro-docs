# Pozemné stanice

> Pridajte ciele pozemnej stanice v UAVcast-Pro, ktoré posielajú telemetriu MAVLink (UDP 14550) a video H.264 (UDP 5600) do Mission Planner, QGroundControl alebo na viacero PC.

Cieľ hovorí UAVcast-Pro, kam má posielať telemetriu a video. Každý cieľ je IP adresa plus port telemetrie a port videa. UAVcast-Pro posiela na všetky zapnuté ciele naraz cez UDP, takže Mission Planner na jednom notebooku aj QGroundControl na tablete môžu prijímať dáta z toho istého dronu. Na bočnom paneli otvorte **Pozemné stanice**.

![Stránka Pozemné stanice s dvoma kartami cieľov a tlačidlom Pridať cieľ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Dve karty cieľov: jedna vypnutá a prázdna a jeden zapnutý cieľ so zapnutou telemetriou a videom.*

## Pridanie cieľa

1. Vyberte **Pridať cieľ**. Objaví sa nová karta. (Čerstvá inštalácia už jednu prázdnu kartu obsahuje.)
2. Zadajte **Názov**, napríklad `Pilot laptop`.
3. Do poľa **Cieľová IP adresa alebo hostiteľ** zadajte IPv4 adresu počítača pozemnej stanice a stlačte Enter. Zelená fajka znamená, že je uložené.
4. Skontrolujte **Port telemetrie** (predvolene `14550`) a **Port videa** (predvolene `5600`). Použite porty, na ktorých pozemná stanica počúva.
5. Zapnite **Zapnúť telemetriu** a ak chcete video, aj **Zapnúť video**.

Každé pole sa uloží, keď stlačíte Enter alebo z neho odídete. Tlačidlo na uloženie tu nie je. Smerovanie telemetrie zmenu zachytí do pár sekúnd.

> **Použite IPv4 adresu, nie názov hostiteľa**
>
> Napriek názvu **Cieľová IP adresa alebo hostiteľ** UAVcast-Pro prijíma iba IPv4 adresu, napríklad `192.168.1.20`, alebo adresu VPN, napríklad `10.147.17.5`. Názvy hostiteľov sa odmietnu s hlásením *Zadajte platnú IPv4 adresu, napríklad 192.168.1.10.*

## Ktorú IP adresu použiť

| Kde je pozemná stanica | Použite |
| --- | --- |
| Rovnaká Wi-Fi alebo ethernetová sieť ako dron | LAN adresu pozemnej stanice, napríklad `192.168.1.20`. |
| Kdekoľvek, cez 4G/LTE | VPN adresu pozemnej stanice (vaša sieť ZeroTier alebo Tailscale). Pozri [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/). |
| Viacero počítačov | Jeden cieľ pre každý počítač. |

## Nastavenia cieľa

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť koncový bod** | Zapnuté | Zapnuté, vypnuté | Hlavný vypínač. Vypnutie zastaví telemetriu, video a zvuk do tohto cieľa, ale nastavenia zachová. |
| **Názov** | prázdne | až 49 znakov | Zobrazuje sa na karte a na nástenke. |
| **Cieľová IP adresa alebo hostiteľ** | prázdne | IPv4 adresa | Potrebné pred zapnutím telemetrie alebo videa. |
| **Port telemetrie** | `14550` | 1–65535 | Port UDP, na ktorom pozemná stanica počúva MAVLink. |
| **Port videa** | `5600` | 1–65535 | Port UDP pre video H.264 RTP (kamera 1). |
| **Port videa (kamera 2)** | prázdne = Port videa + 1 | 1–65535 | Zobrazí sa iba vtedy, keď je zapnutý [dvojitý stream](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/). |
| **Zapnúť video** | Vypnuté | Zapnuté, vypnuté | Posiela video z kamery do tohto cieľa. |
| **Zapnúť telemetriu** | Vypnuté | Zapnuté, vypnuté | Posiela MAVLink do tohto cieľa a prijíma z neho príkazy späť. |
| **Iba na čítanie** | Vypnuté | Zapnuté, vypnuté | Vyžaduje **Zapnúť telemetriu**. Pozemná stanica prijíma telemetriu, ale nemôže na vozidle nič zmeniť: príkazy, armovanie, zmeny režimu, zápis parametrov, zápis misie, RC override a manuálne ovládanie z nej sú blokované. Platí od UAVcast-Pro 6.5.3; na starších verziách Iba na čítanie neblokuje zápis parametrov. |

Zvuk, keď na stránke **Kamera** zapnete **Posielať zvuk pozemným staniciam**, ide na každý cieľ, ktorý prijíma video, na **Port videa + 2** (napríklad `5602`). Pozri [Zvuk](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/).

Každý cieľ teda obsadí tri video porty: **Port videa**, + 1 (kamera 2) a + 2 (zvuk). Ak dva ciele smerujú na ten istý počítač, nastavte ich porty videa s odstupom 3, napríklad `5600` a `5603`. Pozri [Dve stanice na jednom počítači](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/#3-two-stations-on-one-computer).

## Nastavenie prijímacej strany

Vyberte program, ktorý používate na zemi. Každá stránka obsahuje presné nastavenia, krok s firewallom a riešenia bežných chýb.

| Pozemná stanica | Telemetria | Video | Stránka |
| --- | --- | --- | --- |
| Mission Planner (Windows) | UDP 14550 | Zdroj GStreamer na 5600 | [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/) |
| QGroundControl (Windows, macOS, Linux) | UDP 14550, pripája sa sám | UDP h.264 na 5600 | [QGroundControl](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/) |
| Tablet alebo telefón s Androidom | QGroundControl, UDP 14550 | UDP h.264 na 5600 | [Android a tablety](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/android/) |
| GStreamer na Windows | – | `gst-launch-1.0` na 5600 | [GStreamer na Windows](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-windows/) |
| GStreamer na Linuxe | – | `gst-launch-1.0` na 5600 | [GStreamer na Linuxe](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-linux/) |
| GStreamer na macOS | – | `gst-launch-1.0` na 5600 | [GStreamer na macOS](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/gstreamer-macos/) |
| VLC alebo sťahovanie RTSP z dronu | – | Súbor SDP, alebo RTSP na 8554 | [VLC a RTSP](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/vlc-and-rtsp/) |

### Čo posiela dron

| Prúd | Formát | Port na pozemnej stanici |
| --- | --- | --- |
| Telemetria | MAVLink cez UDP | **Port telemetrie** (predvolene `14550`) |
| Video kamery 1 | H.264 v RTP, typ payloadu 96, cez UDP | **Port videa** (predvolene `5600`) |
| Video kamery 2 (dvojitý stream) | H.264 v RTP, typ payloadu 96, cez UDP | **Port videa (kamera 2)** (predvolene Port videa + 1, `5601`) |
| Zvuk (voliteľné) | Opus v RTP, typ payloadu 97, 48 kHz, cez UDP. S [AAC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/#aac): typ payloadu 98 | Port videa + 2 (`5602`) |

Dron posiela každý prúd do cieľa. Nič sa nemusí pripájať k dronu, ale firewall pozemnej stanice musí púšťať prichádzajúce UDP pakety.

## Viacero pozemných staníc

Pridajte jeden cieľ pre každý počítač. Ak dve pozemné stanice bežia na **tom istom** počítači (napríklad QGroundControl a nástroj na záznam), dajte im rôzne porty telemetrie, napríklad `14550` a `14551`, a každú aplikáciu nastavte na jej port.

Použite **Iba na čítanie** pre pozorovateľov, operátorov nákladu alebo druhú obrazovku: vidia všetko, ale nemôžu vozidlo ovládať.

## Schválenie direct linku z Fleet Manager

Keď je dron spárovaný s Fleet Manager, pozemná stanica MavCraft sa k nemu môže dostať cez direct link dronu. Čakajúca žiadosť sa zobrazí na tejto stránke v časti **Direct link**: vyberte **Allow** a potvrďte 6-miestny kód. Pozri [Pripojenie pozemnej stanice k Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).

## Kontrola, že dáta tečú

- Riadok **Pozemná stanica** na [nástenke](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/) ukazuje *Odosiela · 16 paketov/s* alebo *Odosiela na 2 · … paketov/s*.
- **Riadiaca jednotka letu → Pripojenie → Kontrola pripojenia** vypisuje každý cieľ s jeho frekvenciou paketov.
- *1 nastavený · čaká sa na riadiacu jednotku letu* znamená, že cieľ je v poriadku, ale riadiaca jednotka letu zatiaľ neposiela žiadnu telemetriu.

Používatelia s právami na čítanie vidia túto stránku, ale nemôžu ju meniť.

## Riešenie problémov

- [Žiadna telemetria na pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/)
- [Žiadne video v QGroundControl alebo Mission Planner](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/
