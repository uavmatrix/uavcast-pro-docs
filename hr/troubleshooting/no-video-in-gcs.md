# Nema videa u programu QGroundControl ili Mission Planner

> Telemetrija radi, ali video ostaje crn u QGroundControl ili Mission Planneru? Provjerite kameru, Omogući video, IP odredišta, UDP 5600 i zemaljsku stanicu.

Telemetrija stiže i dron se prikazuje na karti, ali područje videa ostaje crno ili prozor za video u programu QGroundControl kaže **WAITING FOR VIDEO**. Provjere obavljajte redom. Većina slučajeva riješi se provjerom 2 ili 3.

![QGroundControl Fly view povezan s ArduPilot letjelicom: traka s alatima s Not Ready i Stabilize, misija s pet putnih točaka na karti s No GPS Lock for Vehicle, te prozor videa u donjem lijevom kutu s WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Simptom u programu QGroundControl: telemetrija stiže (Not Ready, Stabilize na traci s alatima; No GPS Lock jer ova radna postava nema GPS), ali prozor videa u donjem lijevom kutu kaže WAITING FOR VIDEO.*

| Što vidite | Vjerojatni uzrok | Počnite kod |
| --- | --- | --- |
| Video je crn u zemaljskoj stanici i u pregledu UAVcast-Pro uživo | Kamera ne šalje tok na dronu | [Provjera 1](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-1) |
| Pregled uživo radi, zemaljska stanica ostaje crna | Omogući video je isključeno za ovu zemaljsku stanicu ili je IP kriv | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-2) |
| Radilo na Wi-Fi-ju kod kuće, crno preko 4G-a | Odredište koristi lokalnu IP adresu umjesto VPN adrese | [Provjera 2](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-2) |
| Sve izgleda ispravno, a na Windowsu je i dalje crno | Vatrozid blokira dolazni UDP na portu 5600 | [Provjera 3](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl prikazuje video, Mission Planner ne | Mission Planner nema postavljen GStreamer izvor | [Provjera 4](https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/#check-4) |

## Provjera 1: Potvrdite da kamera šalje tok na dronu

Ako dron ne proizvodi video, nijedna postavka u zemaljskoj stanici neće pomoći.

1. Otvorite web sučelje UAVcast-Pro i idite na **Kamera → Postavke kamere**.
2. Provjerite je li **Omogući kameru?** postavljeno na **Da** i je li kamera odabrana u **Odaberi kameru**.
3. Provjerite radi li kamera: redak **Video** na nadzornoj ploči treba pisati **Radi**. Ako je zaustavljena, pritisnite **Pokreni** na stranici Kamera (gumb glasi **Ponovno pokreni** dok kamera radi).
4. Uključite **Omogući pregled uživo?** i pogledajte **Pregled uživo**. Ako vidite sliku, kamera radi i možete prijeći na provjeru 2.
5. Ako **Odaberi kameru** kaže **Nema dostupnih kamera**, idite na [Kamera nije otkrivena](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/).

![Stranica Postavke kamere u UAVcast-Pro s uključenom kamerom CAM 1 i panelom Pregled uživo koji prikazuje No Video Available](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Postavke kamere s uključenom kamerom CAM 1. Pregled uživo prikazuje No Video Available dok ne uključite Omogući pregled uživo?*

> **Pregled nije tok do zemaljske stanice**
>
> Pregled u pregledniku ide kroz ugrađeni medijski poslužitelj (WebRTC na portu 8889). Zemaljska stanica dobiva zaseban H.264 tok preko UDP-a. Radni pregled dokazuje da kamera radi, a ne da UDP tok dolazi do vašeg prijenosnog računala.

Ako **Zapisi radnji** na stranici Kamera kažu da kamera *does not support* neku razlučivost, odaberite drugu vrijednost u **Razlučivost**. UAVcast-Pro se vraća na najveću podržanu veličinu i u zapisu bilježi koju je koristio.

## Provjera 2: Provjerite odredište zemaljske stanice

UAVcast-Pro šalje video samo na odredišta na kojima je video uključen. Telemetrija i video imaju zasebne prekidače, a **oboje je isključeno na novom odredištu**.

1. Idite na **Zemaljske stanice** i pronađite karticu za računalo na kojem radi vaša zemaljska stanica.
2. Provjerite jesu li **Omogući krajnju točku** i **Omogući video** uključeni.
3. Provjerite **Odredišni IP ili host**. Mora biti IPv4 adresa računala zemaljske stanice gledano s drona. Nazivi hostova se ne prihvaćaju.
4. Provjerite je li **Video port** `5600` ili port na kojem vaša zemaljska stanica sluša.
5. Polja se spremaju kad napustite polje ili pritisnete Enter. Zelena kvačica potvrđuje spremanje.

![Video port 5600 i prekidač Omogući video uključen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Zemaljske stanice: odredište s uključenim Omogući video i Video portom 5600.*

> **Letite preko 4G-a? Koristite VPN IP**
>
> Preko mobilne veze dron ne može doći do lokalne adrese vašeg prijenosnog računala (poput `192.168.1.20`). Koristite adresu koju prijenosno računalo ima na VPN-u (VPN Fleet Managera, Tailscale ili ZeroTier). Na Windowsu pokrenite `ipconfig` i potražite Tailscale ili ZeroTier adapter.

Koristite Fleet Manager? Odredišta se stvaraju automatski kad dodate povezivanje toka, a svaki dodatni dron na istoj zemaljskoj stanici dobiva vlastite portove. Provjerite video port prikazan na povezivanju, a ne 5600. Pogledajte [Povezivanja tokova](https://docs.uavmatrix.com/hr/fleet-manager/network/stream-bindings/).

## Provjera 3: Dopustite UDP 5600 kroz vatrozid

Video dolazi kao dolazni UDP promet. Na Windowsu je to blokirano prema zadanim postavkama, čak i kad telemetrija prolazi, jer je zemaljska stanica zatražila iznimku.

**Windows**

Otvorite **PowerShell kao administrator** i pokrenite:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adapteri ZeroTier i Tailscale često su svrstani kao *javna* mreža. Pravilo stvoreno na ovaj način vrijedi za sve profile.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Vatrozid macOS-a dopušta dolazni UDP za aplikacije koje odobrite. Ako ste kliknuli *Deny* kad je QGroundControl prvi put pokrenut, ponovno ga dopustite u **System Settings → Network → Firewall → Options**.

## Provjera 4: Postavite video u zemaljskoj stanici

**QGroundControl**

1. Kliknite ikonu **Q**, zatim **Application Settings**.
2. Otvorite postavke videa (**Video**, ili **General → Video** u starijim verzijama).
3. Postavite **Source** na **UDP h.264 Video Stream** i provjerite da UDP adresa koristi port `5600` (**UDP URL** `0.0.0.0:5600` u novijim verzijama, **UDP Port** `5600` u starijima).
4. Vratite se na Fly view. Pločica s videom trebala bi u roku od nekoliko sekundi prikazati sliku.

**Mission Planner**

Mission Planner prikazuje video u HUD-u. Ako ostane crn, postavite izvor ručno:

1. Desnom tipkom miša kliknite HUD i odaberite **Video → Set GStreamer Source**.
2. Zalijepite ovaj cjevovod i potvrdite:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Provjera 5: Testirajte tok bez zemaljske stanice

Ovo isključuje softver zemaljske stanice iz procesa. Ako se otvori prozor s videom, dron, mreža i vatrozid su u redu, a problem je u postavkama zemaljske stanice.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: odaberite instalaciju Complete**
>
> Kad instalirate GStreamer (MSVC 64-bit runtime), odaberite **Complete**. Opcija Typical izostavlja H.264 dekoder i naredba javi `no element "avdec_h264"`.

Prije nego ponovno otvorite zemaljsku stanicu zatvorite test: na portu 5600 u isto vrijeme može slušati samo jedan program. Korak po korak postavljanje prijemnika: [Mission Planner](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/qgroundcontrol/), te GStreamer na [Windowsu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-windows/), [Linuxu](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-linux/) ili [macOS-u](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video sada, ali isprekidan preko 4G-a?**
>
> Pogledajte [Isprekidan ili kasni video](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/).

## Još uvijek nema videa?

[Preuzmite zapise](https://docs.uavmatrix.com/hr/troubleshooting/collect-logs/) s odabranim **Poslužitelj kamere** na popisu zapisa i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** zajedno s verzijom UAVcast-Pro, modelom kamere i zemaljskom stanicom koju koristite.

Povezano: [Postavke kamere](https://docs.uavmatrix.com/hr/uavcast-pro/camera/) · [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/hr/troubleshooting/no-video-in-gcs/
