# Sieťové kamery (IP)

> Pridajte k UAVcast-Pro RTSP IP kameru alebo gimbal, napríklad SIYI, ViewPro, Hikvision, Dahua alebo Axis, a posielajte ich video H.264 alebo H.265 pozemným staniciam bez opätovného kódovania.

Sieťová kamera je IP kamera alebo gimbal, ktorý posiela video cez Ethernet pomocou RTSP: gimbaly SIYI a ViewPro, termokamery a bezpečnostné kamery od Hikvision, Dahua, Axis a ďalších. UAVcast-Pro toto video prijme a posiela ďalej ako každú inú kameru: do zoznamu vašich pozemných staníc, cez priame spojenie, na živý náhľad a do nahrávania. Funguje samostatne, [s prepínaním cez RC a dvojitým streamom](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/), alebo vedľa kamery USB či CSI.

Video H.264 a H.265 sa odovzdáva bez zmeny. Dron ho nedekóduje ani nekóduje, takže takmer nepridáva oneskorenie a takmer nezaťažuje procesor.

Sieťové kamery vyžadujú UAVcast-Pro vo verzii v6.6.7 alebo novšej.

## Pripojte kameru

Pripojte kameru k portu Ethernet dronu alebo do sieťového prepínača, do ktorého je zapojený aj dron. Dron a kamera musia mať adresy v rovnakom rozsahu. Kamera s pevnou IP adresou, napríklad gimbal SIYI na `192.168.144.25`, potrebuje, aby port Ethernet dronu mal adresu z tohto rozsahu, napríklad `192.168.144.20`.

Na doske s NetworkManagerom (Raspberry Pi OS a väčšina ďalších systémov) to nastavte raz cez SSH:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Prvý príkaz vypíše názvy spojení. V dvoch ďalších príkazoch použite názov spojenia, ktoré patrí k `eth0` alebo `end0`.

> **Len pre port Ethernet, ktorý slúži kamere**
>
> Tieto príkazy dajú portu Ethernet pevnú adresu bez brány. Ak sa dnes k dronu alebo k internetu pripájate cez tento port, toto spojenie stratíte. Pri internete cez 4G modem alebo Wi-Fi sa nič ďalšie nemení.

Skontrolujte, či dron dosiahne kameru príkazom `ping 192.168.144.25`.

## Pridanie kamery

1. Prejdite na **Kamera → Nastavenia kamery**.
2. Kliknite na políčko **CAM 1** alebo na **Pridať kameru** pre druhú kameru a vyberte **Sieťová kamera (RTSP)…**.
3. Vyberte svoju kameru v poli **Model kamery**. Tým sa vyplní pole **Adresa kamery**. Pri IP kamere nahraďte `CAMERA-IP` IP adresou kamery. Ak vašej kamery nie je v zozname, zadajte RTSP adresu z jej návodu.
4. Ak kamera vyžaduje prihlásenie, zadajte **Používateľské meno** a **Heslo**.
5. Vyberte **Otestovať pripojenie**. Po niekoľkých sekundách uvidíte **Kamera odpovedá** s formátom, veľkosťou a snímkovou frekvenciou, alebo to, čo nie je v poriadku a čo skontrolovať.
6. Vyberte **Pridať kameru**.

![Dialóg sieťovej kamery s adresou kamery, používateľským menom, uloženým heslom a úspešným testom pripojenia, ktorý ukazuje H.264, 1280×720 a 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Úspešný test ukazuje, čo kamera posiela. H.264 video tejto kamery sa odovzdáva bez zmeny.*

Stream sa spustí sám. Každá sieťová kamera má vlastný riadok pod políčkami kamier s adresou, stavom a tým, čo posiela. **Upraviť** otvorí nastavenia znova.

![Dve sieťové kamery, Gimbal a Thermal, obe Naživo, s adresou, formátom, veľkosťou a snímkovou frekvenciou](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dve sieťové kamery v dvojitom streame. Zelená bodka a Naživo znamenajú, že kamera posiela.*

### Adresy kamier

**Model kamery** pozná tieto adresy. Veľa kamier má hlavný stream v plnej veľkosti a menší vedľajší stream. Cez 4G bude vedľajší stream často lepšou voľbou.

| Kamera | Adresa |
| --- | --- |
| SIYI A8 mini, ZR10 a ďalšie | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termokamera), `/video2` (denná) |
| ViewPro (rad T) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (vedľajší stream: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (vedľajší stream: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (vedľajší stream: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Toto sú predvolené adresy výrobcov. Kamera so zmeneným nastavením alebo iným firmvérom môže mať inú adresu: nájdete ju v návode ku kamere alebo na jej stránke nastavení.

## Odovzdanie bez zmeny alebo nové kódovanie

V časti **Video** vyberiete, čo dron robí s videom z kamery:

| Voľba | Čo sa stane | Kedy použiť |
| --- | --- | --- |
| **Odovzdanie bez zmeny** (predvolené) | Video ide pozemným staniciam presne tak, ako ho posiela kamera. Najnižšie oneskorenie a takmer žiadna záťaž procesora. | Takmer vždy. Veľkosť, snímkovú frekvenciu a bitovú rýchlosť nastavte priamo v kamere. |
| **Nové kódovanie v drone** | Dron video dekóduje a znova zakóduje do H.264 s hodnotami **Rozlíšenie**, **Snímková frekvencia** a **Bitová rýchlosť** nastavenými na stránke Kamera. Môžete tiež prevrátiť alebo otočiť obraz. Zaťažuje procesor a pridáva trochu oneskorenia. | Bitová rýchlosť kamery je pre vaše spojenie príliš vysoká a v kamere ju nemôžete znížiť, alebo pozemná stanica nezvláda H.265. |

Kým sa video z kamery odovzdáva bez zmeny, nastavenia **Rozlíšenie**, **Snímková frekvencia**, **Bitová rýchlosť**, preklopenie a otočenie sa na stránke Kamera skryjú, lebo dron obraz nemení. Vrátia sa, keď zvolíte **Nové kódovanie v drone**.

Video sa vždy kóduje znova v dvoch prípadoch:

- Kamera posiela MJPEG. Dron ho potom zakóduje do H.264. Ak kamera vie posielať H.264 alebo H.265, zvoľte to v kamere a ušetríte procesor.
- Dve kamery s [prepínaním cez RC](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/). Prepínanie potrebuje jeden spoločný obraz. V dvojitom streame sa každá kamera odovzdáva bez zmeny.

### Kamery H.265

H.265 sa odovzdáva ako H.265, takže prijímač na to musí byť pripravený:

- **MavCraft GCS** prehrá H.264 aj H.265 na tom istom porte. Nič netreba meniť.
- **QGroundControl**: nastavte **Source** na **UDP h.265 Video Stream** namiesto **UDP h.264 Video Stream**. Pozri [QGroundControl](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: kliknite pravým tlačidlom na HUD, vyberte **Video → Set GStreamer Source** a vložte túto pipeline. Pozri [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Niektoré prehliadače nedokážu prehrať H.265. Živý náhľad potom zostane čierny a stránka Kamera to oznámi. Pozemné stanice video dostávajú ďalej. Nahrávky z kamery H.265 sú súbory H.265: ak váš prehliadač nedokáže prehrať, otvorte ich vo VLC.

## Ďalšie nastavenia

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Názov** | Prázdne | Ľubovoľný text | Zobrazuje sa na políčku kamery a v náhľade, napríklad *Gimbal*. |
| **Pripojenie** | **Automaticky (najprv UDP, potom TCP)** | Automaticky, **UDP (najmenšie oneskorenie)**, **TCP (bez stratených paketov)** | Ako dron získava video z kamery. Vyberte TCP, keď sa obraz medzi kamerou a dronom trhá. |
| **Vyrovnávacia pamäť** | **Žiadna (najmenšie oneskorenie)** | Žiadna, 100 ms, 300 ms, 1000 ms | Vyhladzuje trhavý obraz z kamery. Pridáva toľko oneskorenia. |

## Keď kamera neodpovedá

Dron čaká na sieťovú kameru namiesto toho, aby sa zastavil. Po štarte spustí stream hneď, ako kamera odpovie, a keď kamera za letu prestane posielať, pripojí sa znova sama. Pri dvojitom streame a prepínaní cez RC medzitým ďalej streamuje druhá kamera. Riadok kamery ukazuje dôvod:

| Správa | Čo skontrolovať |
| --- | --- |
| **Žiadna odpoveď od** adresy kamery | Kábel, napájanie kamery a to, či má dron adresu v rovnakom rozsahu ako kamera. Pozri [Pripojte kameru](https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera odmietla prihlásenie** | Používateľské meno a heslo. |
| **Kamera odpovedá, ale na tejto adrese nie je žiadne video** | Časť adresy za IP adresou. Líši sa podľa modelu kamery. |
| **Kamera odpovedala, ale video nedorazilo včas** | Skúste to znova. Ak sa to opakuje, nastavte **Pripojenie** na TCP. |
| **Kamera posiela video vo formáte, ktorý sa nedá použiť** | Nastavte kameru na H.264 alebo H.265 v jej vlastných nastaveniach. |
| **Kamera prestala posielať** | Kábel a napájanie kamery. |

## Heslo

Heslo kamery je uložené len na dronu. Nikdy sa neposiela späť do prehliadača a nikdy sa nezapíše do záznamov, takže ho z webového rozhrania neskôr nemožno prečítať. Ak ho chcete zmeniť, otvorte **Upraviť** a zadajte nové. Prázdne pole ponechá uložené heslo a **Odstrániť** ho vymaže.

## Obmedzenia

- Zvuk zo sieťovej kamery sa neodovzdáva. Pre zvuk pridajte na dron mikrofón: pozri [Zvuk](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/).
- Kamery sa nehľadajú automaticky. Zadáte adresu alebo vyberiete model kamery.
- Len kamery RTSP. Pre kameru, ktorá posiela niečo iné, použite [vlastný pipeline](https://docs.uavmatrix.com/sk/uavcast-pro/camera/custom-pipeline/).

## Súvisiace témy

- [Nastavenia kamery](https://docs.uavmatrix.com/sk/uavcast-pro/camera/)
- [Dve kamery: prepínanie cez RC a dvojitý stream](https://docs.uavmatrix.com/sk/uavcast-pro/camera/multi-camera/)
- [Nahrávky a rozbor letu](https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/)
- [Riešenie problémov: žiadne video v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/sk/uavcast-pro/camera/network-camera/
