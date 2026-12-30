# Mrežne kamere (IP)

> Dodajte RTSP IP kameru ili gimbal, na primer SIYI, ViewPro, Hikvision, Dahua ili Axis, u UAVcast-Pro i šaljite njihov H.264 ili H.265 video zemaljskim stanicama bez ponovnog kodiranja.

Mrežna kamera je IP kamera ili gimbal koji šalje video preko Etherneta pomoću RTSP-a: SIYI i ViewPro gimbali, termalne kamere i sigurnosne kamere kompanija Hikvision, Dahua, Axis i drugih. UAVcast-Pro preuzima taj video i šalje ga dalje kao i svaku drugu kameru: na listu vaših zemaljskih stanica, preko direktne veze, na pregled uživo i u snimač. Može da radi sama, [sa prebacivanjem preko RC kanala i dvostrukim prenosom](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/), ili uz USB ili CSI kameru.

H.264 i H.265 video se prosleđuje bez promene. Dron ga ne dekodira niti kodira, pa gotovo ne dodaje kašnjenje i gotovo ne opterećuje procesor.

Mrežne kamere zahtevaju UAVcast-Pro verziju v6.6.7 ili noviju.

## Povežite kameru

Priključite kameru na Ethernet port drona ili na svič (switch) na koji je povezan i dron. Dron i kamera moraju imati adrese u istom opsegu. Kamera sa statičkom IP adresom, na primer SIYI gimbal na `192.168.144.25`, zahteva da Ethernet port drona ima adresu iz tog opsega, na primer `192.168.144.20`.

Na ploči sa NetworkManager-om (Raspberry Pi OS i većina drugih sistema) to podesite jednom preko SSH-a:

```bash
nmcli -t -f NAME,DEVICE connection show
sudo nmcli connection modify "Wired connection 1" ipv4.method manual ipv4.addresses 192.168.144.20/24 ipv4.gateway ""
sudo nmcli connection up "Wired connection 1"
```

Prva komanda prikazuje nazive veza. U dve preostale komande upotrebite naziv veze koji pripada `eth0` ili `end0`.

> **Samo za Ethernet port koji se koristi za kameru**
>
> Ove komande dodeljuju Ethernet portu fiksnu adresu bez gateway-a. Ako preko tog porta danas pristupate dronu ili internetu, izgubićete tu vezu. Uz 4G modem ili Wi-Fi za internet ništa drugo se ne menja.

Proverite da dron dostiže kameru komandom `ping 192.168.144.25`.

## Dodavanje kamere

1. Idite na **Kamera → Podešavanja kamere**.
2. Kliknite slot **CAM 1** ili **Dodaj kameru** za drugu kameru i izaberite **Mrežna kamera (RTSP)…**.
3. Izaberite kameru pod **Model kamere**. To popunjava **Adresa kamere**. Za IP kameru zamenite `CAMERA-IP` IP adresom kamere. Ako vaše kamere nema na listi, upišite RTSP adresu iz njenog uputstva.
4. Ako kamera traži prijavu, unesite podatke u polja **Korisničko ime** i **Lozinka**.
5. Izaberite **Proveri vezu**. Posle nekoliko sekundi videćete **Kamera odgovara** sa formatom, veličinom i brzinom kadrova ili šta nije u redu i šta da proverite.
6. Izaberite **Dodaj kameru**.

![Dijalog mrežne kamere sa adresom kamere, korisničkim imenom, sačuvanom lozinkom i uspešnim testom veze koji prikazuje H.264, 1280×720 i 30 fps](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-dialog.webp)

*Uspešan test pokazuje šta kamera šalje. H.264 video ove kamere se prosleđuje bez promene.*

Strim se pokreće sam. Svaka mrežna kamera ima svoj red ispod slotova za kamere, sa adresom, stanjem i onim što šalje. **Izmeni** otvara podešavanja ponovo.

![Dve mrežne kamere, Gimbal i Thermal, obe Uživo, sa adresom, formatom, veličinom i brzinom kadrova](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--network-status.webp)

*Dve mrežne kamere u dvostrukom prenosu. Zelena tačka i Uživo znače da kamera šalje.*

### Adrese kamera

**Model kamere** zna ove adrese. Mnoge kamere imaju glavni strim pune veličine i manji pomoćni strim. Preko 4G-a je pomoćni strim često bolji izbor.

| Kamera | Adresa |
| --- | --- |
| SIYI A8 mini, ZR10 i drugi | `rtsp://192.168.144.25:8554/main.264` |
| SIYI ZT6 | `rtsp://192.168.144.25:8554/video1` (termalna), `/video2` (dnevna) |
| ViewPro (T serija) | `rtsp://192.168.2.119:554` |
| ViewPro Z10N | `rtsp://192.168.1.160:554` |
| ViewPro Z5S, Z40K | `rtsp://192.168.1.100/stream0` |
| ViewPro Z-Fusion Pro | `rtsp://192.168.1.100:554/majorAV` |
| Hikvision | `rtsp://CAMERA-IP:554/Streaming/channels/101` (pomoćni strim: `102`) |
| Dahua, Amcrest | `rtsp://CAMERA-IP:554/cam/realmonitor?channel=1&subtype=0` (pomoćni strim: `subtype=1`) |
| Axis | `rtsp://CAMERA-IP:554/axis-media/media.amp` |
| Reolink | `rtsp://CAMERA-IP:554/Preview_01_main` (pomoćni strim: `Preview_01_sub`) |
| Uniview | `rtsp://CAMERA-IP:554/media/video1` |
| TP-Link Tapo | `rtsp://CAMERA-IP:554/stream1` |
| Bosch | `rtsp://CAMERA-IP:554/?inst=1` |
| Vivotek | `rtsp://CAMERA-IP:554/live.sdp` |
| Foscam | `rtsp://CAMERA-IP:554/videoMain` |

Ovo su podrazumevane adrese proizvođača. Kamera sa promenjenim podešavanjima ili drugim firmverom može imati drugu adresu: nalazi se u uputstvu kamere ili na stranici njenih podešavanja.

## Prosleđivanje bez promene ili ponovno kodiranje

U delu **Video** birate šta dron radi sa videom kamere:

| Izbor | Šta se dešava | Kada koristiti |
| --- | --- | --- |
| **Prosleđivanje bez promene** (podrazumevano) | Video ide zemaljskim stanicama tačno onako kako ga kamera šalje. Najmanje kašnjenje i gotovo nikakvo opterećenje procesora. | Gotovo uvek. Veličinu, brzinu kadrova i protok podesite u samoj kameri. |
| **Ponovno kodiranje na dronu** | Dron dekodira video i ponovo ga kodira u H.264 sa podešavanjima **Rezolucija**, **Brzina kadrova** i **Protok** koje birate na stranici Kamera. Može i da preslika ili rotira sliku. Troši procesor i dodaje malo kašnjenja. | Protok kamere je prevelik za vašu vezu i ne možete ga smanjiti u kameri, ili zemaljska stanica ne može da pusti H.265. |

Dok se video kamere prosleđuje bez promene, podešavanja **Rezolucija**, **Brzina kadrova** i **Protok**, kao i preslikavanje i rotacija, skrivena su na stranici Kamera, jer dron ne menja sliku. Vraćaju se kada izaberete **Ponovno kodiranje na dronu**.

Video se uvek ponovo kodira u dva slučaja:

- Kamera šalje MJPEG. Dron ga tada kodira u H.264. Ako kamera može da šalje H.264 ili H.265, izaberite to u kameri da uštedite procesor.
- Dve kamere sa [prebacivanjem preko RC kanala](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/). Prebacivanje zahteva jednu zajedničku sliku. U dvostrukom prenosu svaka kamera se prosleđuje bez promene.

### Kamere H.265

H.265 se prosleđuje kao H.265, pa prijemnik mora da ga očekuje:

- **MavCraft GCS** pušta H.264 i H.265 na istom portu. Ništa ne treba menjati.
- **QGroundControl**: postavite **Source** na **UDP h.265 Video Stream** umesto **UDP h.264 Video Stream**. Pogledajte [QGroundControl](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/).
- **Mission Planner**: desnim tasterom miša kliknite na HUD, izaberite **Video → Set GStreamer Source** i nalepite ovaj pipeline. Pogledajte [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/).

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H265, payload=96" ! rtpjitterbuffer ! rtph265depay ! avdec_h265 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

Neki pregledači ne mogu da puste H.265. Pregled uživo tada ostaje crn, a stranica Kamera to kaže. Zemaljske stanice i dalje dobijaju video. Snimci H.265 kamere su H.265 fajlovi: ako vaš pregledač ne može da ih pusti, pustite ih u VLC-u.

## Više podešavanja

| Podešavanje | Podrazumevano | Vrednosti | Napomene |
| --- | --- | --- | --- |
| **Naziv** | Prazno | Slobodan tekst | Prikazuje se na slotu kamere i u pregledu, na primer *Gimbal*. |
| **Veza** | **Automatski (prvo UDP, pa TCP)** | Automatski, **UDP (najmanje kašnjenje)**, **TCP (bez izgubljenih paketa)** | Kako dron dobija video od kamere. Izaberite TCP kada se slika lomi između kamere i drona. |
| **Bafer** | **Nema (najmanje kašnjenje)** | Nema, 100 ms, 300 ms, 1000 ms | Ublažava trzanje slike iz kamere. Dodaje toliko kašnjenja. |

## Kada kamera ne odgovara

Dron čeka mrežnu kameru umesto da se zaustavi. Pri pokretanju pokreće strim čim kamera odgovori, a kada kamera tokom leta prestane da šalje, sama se ponovo poveže. Kod dvostrukog prenosa i prebacivanja preko RC kanala druga kamera u međuvremenu nastavlja da šalje. Red kamere prikazuje razlog:

| Poruka | Šta proveriti |
| --- | --- |
| **Nema odgovora od** adrese kamere | Kabl, napajanje kamere i to da li dron ima adresu u istom opsegu kao kamera. Pogledajte [Povežite kameru](https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/#connect-the-camera). |
| **Kamera je odbila prijavu** | Korisničko ime i lozinka. |
| **Kamera odgovara, ali na ovoj adresi nema videa** | Deo adrese posle IP adrese. Razlikuje se po modelu kamere. |
| **Kamera je odgovorila, ali video nije stigao na vreme** | Pokušajte ponovo. Ako se ponavlja, podesite **Veza** na TCP. |
| **Kamera šalje video format koji se ne može koristiti** | Podesite kameru na H.264 ili H.265 u njenim sopstvenim podešavanjima. |
| **Kamera je prestala da šalje** | Kabl i napajanje kamere. |

## Lozinka

Lozinka kamere se čuva samo na dronu. Nikada se ne šalje nazad u pregledač i nikada se ne upisuje u logove, pa je kasnije ne možete pročitati iz veb-interfejsa. Da je promenite, otvorite **Izmeni** i unesite novu. Prazno polje zadržava sačuvanu lozinku, a **Ukloni je** je briše.

## Ograničenja

- Zvuk iz mrežne kamere se ne prosleđuje. Za zvuk dodajte mikrofon na dron: pogledajte [Zvuk](https://docs.uavmatrix.com/sr/uavcast-pro/camera/audio/).
- Kamere se ne pronalaze automatski. Unosite adresu ili birate model kamere.
- Samo RTSP kamere. Za kameru koja šalje nešto drugo koristite [prilagođeni pipeline](https://docs.uavmatrix.com/sr/uavcast-pro/camera/custom-pipeline/).

## Povezano

- [Podešavanja kamere](https://docs.uavmatrix.com/sr/uavcast-pro/camera/)
- [Dve kamere: prebacivanje preko RC kanala i dvostruki prenos](https://docs.uavmatrix.com/sr/uavcast-pro/camera/multi-camera/)
- [Snimci i pregled leta](https://docs.uavmatrix.com/sr/uavcast-pro/camera/recordings/)
- [Rešavanje problema: nema videa u zemaljskoj stanici](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/)

Source: https://docs.uavmatrix.com/sr/uavcast-pro/camera/network-camera/
