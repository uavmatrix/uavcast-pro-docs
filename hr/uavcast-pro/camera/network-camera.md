# Mrežne kamere (IP)

> Dodajte RTSP IP kameru ili gimbal, npr. SIYI, ViewPro, Hikvision, Dahua ili Axis, u UAVcast-Pro i šaljite H.264 ili H.265 video na zemaljske stanice bez ponovnog kodiranja.

Mrežna kamera je IP kamera ili gimbal koji šalje video preko Etherneta pomoću RTSP-a: SIYI i ViewPro gimbali, termalne kamere te sigurnosne kamere marki Hikvision, Dahua, Axis i drugih. UAVcast-Pro preuzima taj video i šalje ga dalje kao i svaku drugu kameru: na popis zemaljskih stanica, preko izravne veze, na pregled uživo i u snimač. Može raditi sama, [s RC prebacivanjem i dvostrukim tokom](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/), ili uz USB ili CSI kameru.

H.264 i H.265 video prosljeđuje se bez promjene. Dron ga ne dekodira niti kodira, pa gotovo ne dodaje kašnjenje i gotovo ne opterećuje CPU.

Mrežne kamere zahtijevaju UAVcast-Pro v6.6.7 ili noviji.

## Spojite kameru

Priključite kameru na port Ethernet na dronu ili na preklopnik (switch) na koji je spojen i dron. Dron i kamera moraju imati adrese u istom rasponu. Kamera sa statičkom IP adresom, npr. SIYI gimbal na `192.168.144.25`, zahtijeva da Ethernet port drona ima adresu iz tog raspona, npr. `192.168.144.20`.

Na računalu s NetworkManagerom (Raspberry Pi OS i većina drugih sustava) postavite to jednom preko SSH-a:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Prva naredba prikazuje nazive veza. U preostale dvije naredbe upotrijebite naziv veze koji pripada `eth0` ili `end0`.

> **Samo za Ethernet port koji se koristi za kameru**
>
> Ove naredbe daju Ethernet portu fiksnu adresu bez pristupnika (gatewaya). Ako danas preko tog porta dolazite do drona ili interneta, izgubit ćete tu vezu. Uz 4G modem ili Wi-Fi za internet ništa se drugo ne mijenja.

Provjerite dosiže li dron kameru naredbom `ping 192.168.144.25`.

## Dodavanje kamere

1. Idite na **Kamera → Postavke kamere**.
2. Kliknite utor **CAM 1** ili **Dodaj kameru** za drugu kameru i odaberite **Mrežna kamera (RTSP)…**.
3. Odaberite kameru pod **Model kamere**. To popunjava **Adresa kamere**. Za IP kameru zamijenite `CAMERA-IP` IP adresom kamere. Ako vaše kamere nema na popisu, upišite RTSP adresu iz njezina priručnika.
4. Ako kamera traži prijavu, upišite podatke u polja **Korisničko ime** i **Lozinka**.
5. Odaberite **Testiraj vezu**. Nakon nekoliko sekundi vidjet ćete **Kamera odgovara** s formatom, veličinom i brzinom sličica ili što nije u redu i što provjeriti.
6. Odaberite **Dodaj kameru**.

![Dijalog mrežne kamere s adresom kamere, korisničkim imenom, spremljenom lozinkom i uspješnim testom veze koji prikazuje H.264, 1280×720 i 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Uspješan test pokazuje što kamera šalje. H.264 video ove kamere prosljeđuje se bez promjene.*

Tok se pokreće sam. Svaka mrežna kamera ima svoj redak ispod utora za kamere s adresom, stanjem i onim što šalje. **Uredi** ponovno otvara postavke.

![Dvije mrežne kamere, Gimbal i Thermal, obje Uživo, s adresom, formatom, veličinom i brzinom sličica](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dvije mrežne kamere u dvostrukom toku. Zelena točka i Uživo znače da kamera šalje.*

### Adrese kamera

**Model kamere** poznaje ove adrese. Mnoge kamere imaju glavni tok pune veličine i manji pomoćni tok. Preko 4G-a pomoćni tok često je bolji izbor.

| Kamera | Adresa |
| --- | --- |
| SIYI A8 mini, ZR10 i drugi | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termalna), `/video2` (dnevna) |
| ViewPro (T serija) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (pomoćni tok: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (pomoćni tok: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (pomoćni tok: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

To su zadane adrese proizvođača. Kamera s promijenjenim postavkama ili drugim firmverom može imati drugu adresu: nalazi se u priručniku kamere ili na stranici njezinih postavki.

## Prosljeđivanje ili ponovno kodiranje

U odjeljku **Video** birate što dron radi s videom kamere:

| Izbor | Što se događa | Kada koristiti |
| --- | --- | --- |
| **Prosljeđivanje bez promjene** (zadano) | Video ide zemaljskim stanicama točno onako kako ga kamera šalje. Najmanje kašnjenje i gotovo nikakvo opterećenje CPU-a. | Gotovo uvijek. Veličinu, brzinu sličica i bitni protok postavite u samoj kameri. |
| **Ponovno kodiranje na dronu** | Dron dekodira video i ponovno ga kodira u H.264 s **Razlučivost**, **Brzina sličica** i **Bitni protok** koje birate na stranici Kamera. Možete i zrcaliti ili rotirati sliku. Troši CPU i dodaje malo kašnjenja. | Bitni protok kamere je prevelik za vašu vezu, a u kameri ga ne možete smanjiti, ili zemaljska stanica ne može reproducirati H.265. |

Dok se kamera prosljeđuje bez promjene, postavke **Razlučivost**, **Brzina sličica** i **Bitni protok**, kao i postavke okretanja i rotacije, skrivene su na stranici Kamera, jer dron ne mijenja sliku. Vraćaju se kad odaberete **Ponovno kodiranje na dronu**.

Video se uvijek ponovno kodira u dva slučaja:

- Kamera šalje MJPEG. Dron ga tada kodira u H.264. Ako kamera može slati H.264 ili H.265, odaberite to u kameri da uštedite CPU.
- Dvije kamere s [RC prebacivanjem](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/). Prebacivanje treba jednu zajedničku sliku. U dvostrukom toku svaka kamera prosljeđuje se bez promjene.

### Kamere H.265

H.265 se prosljeđuje kao H.265, pa prijemnik to mora očekivati:

- **MavCraft GCS** reproducira H.264 i H.265 na istom portu. Ništa ne treba mijenjati.
- **QGroundControl**: postavite **Source** na **UDP h.265 Video Stream** umjesto **UDP h.264 Video Stream**. Pogledajte [QGroundControl](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: desnom tipkom miša kliknite HUD, odaberite **Video → Set GStreamer Source** i zalijepite ovaj cjevovod. Pogledajte [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Neki preglednici ne mogu reproducirati H.265. Pregled uživo tada ostaje crn, a stranica Kamera to kaže. Zemaljske stanice i dalje dobivaju video. Snimke H.265 kamere su H.265 datoteke: reproducirajte ih u VLC-u ako preglednik ne može.

## Više postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Naziv** | Prazno | Slobodan tekst | Prikazuje se na utoru kamere i u pregledu, na primjer *Gimbal*. |
| **Veza** | **Automatski (prvo UDP, zatim TCP)** | Automatski, **UDP (najmanje kašnjenje)**, **TCP (bez izgubljenih paketa)** | Kako dron dobiva video od kamere. Odaberite TCP kad se slika raspada između kamere i drona. |
| **Međuspremnik** | **Nema (najmanje kašnjenje)** | Nema, 100 ms, 300 ms, 1000 ms | Ublažava štucanje slike s kamere. Dodaje toliko kašnjenja. |

## Kad kamera ne odgovara

Dron čeka mrežnu kameru umjesto da se zaustavi. Pri pokretanju pokreće tok čim kamera odgovori, a kad kamera tijekom leta prestane slati, sama se ponovno spoji. U dvostrukom toku i s RC prebacivanjem druga kamera u međuvremenu nastavlja slati. Redak kamere prikazuje razlog:

| Poruka | Što provjeriti |
| --- | --- |
| **Nema odgovora od** adrese kamere | Kabel, napajanje kamere i ima li dron adresu u istom rasponu kao kamera. Pogledajte [Spojite kameru](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera je odbila prijavu** | Korisničko ime i lozinka. |
| **Kamera odgovara, ali na ovoj adresi nema videa** | Dio adrese iza IP adrese. Razlikuje se po modelu kamere. |
| **Kamera je odgovorila, ali video nije stigao na vrijeme** | Pokušajte ponovno. Ako se to ponavlja, postavite **Veza** na TCP. |
| **Kamera šalje video format koji se ne može koristiti** | Postavite kameru na H.264 ili H.265 u njezinim vlastitim postavkama. |
| **Kamera je prestala slati** | Kabel i napajanje kamere. |

## Lozinka

Lozinka kamere pohranjena je samo na dronu. Nikad se ne šalje natrag u preglednik niti se zapisuje u zapise, pa je kasnije ne možete pročitati u web sučelju. Za promjenu otvorite **Uredi** i upišite novu. Prazno polje zadržava spremljenu lozinku, a **Ukloni je** je briše.

## Ograničenja

- Zvuk iz mrežne kamere ne prosljeđuje se. Za zvuk dodajte mikrofon na dron: pogledajte [Zvuk](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/).
- Kamere se ne pronalaze automatski. Unosite adresu ili birate model kamere.
- Samo RTSP kamere. Za kameru koja šalje nešto drugo koristite [prilagođeni cjevovod](https://docs.uavmatrix.com/hr/uavcast-pro/camera/custom-pipeline/).

## Povezano

- [Postavke kamere](https://docs.uavmatrix.com/hr/uavcast-pro/camera/)
- [Dvije kamere: RC prebacivanje i dvostruki tok](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/)
- [Snimke i pregled leta](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/)
- [Rješavanje problema: nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/
