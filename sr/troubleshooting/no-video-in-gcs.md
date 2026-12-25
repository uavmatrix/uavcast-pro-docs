# Nema videa u programu QGroundControl ili Mission Planner

> Telemetrija radi, ali video ostaje crn u QGroundControl ili Mission Planner? Proverite kameru, Uključi video, IP odredišta, UDP 5600 i GCS.

Telemetrija stiže i dron se vidi na mapi, ali polje za video ostaje crno, ili prozor za video u programu QGroundControl piše **WAITING FOR VIDEO**. Prođite provere redom. Većina slučajeva se reši proverom 2 ili 3.

![Pogled Fly u programu QGroundControl povezan sa ArduPilot vozilom: traka sa alatkama sa Not Ready i Stabilize, misija sa pet putnih tačaka na mapi sa No GPS Lock for Vehicle i prozor za video u donjem levom uglu sa WAITING FOR VIDEO](https://docs.uavmatrix.com/img/screenshots/gcs/qgroundcontrol--fly-view.webp)

*Simptom u programu QGroundControl: telemetrija stiže (Not Ready i Stabilize na traci sa alatkama; No GPS Lock jer ova radna postavka nema GPS), ali prozor za video u donjem levom uglu piše WAITING FOR VIDEO.*

| Šta vidite | Verovatan uzrok | Počnite na |
| --- | --- | --- |
| Video je crn u GCS-u i u pregledu uživo programa UAVcast-Pro | Kamera nije pokrenuta na dronu | [Provera 1](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-1) |
| Pregled uživo radi, a zemaljska stanica ostaje crna | Opcija Uključi video nije uključena za ovu zemaljsku stanicu, ili je IP adresa pogrešna | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-2) |
| Radilo je kod kuće na Wi-Fi-ju, a preko 4G-a je crno | Odredište koristi lokalnu IP adresu umesto VPN adrese | [Provera 2](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-2) |
| Sve izgleda ispravno, a na Windows-u je i dalje crno | Zaštitni zid blokira dolazni UDP na portu 5600 | [Provera 3](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-3) |
| QGroundControl prikazuje video, a Mission Planner ne | Mission Planner nema podešen GStreamer izvor | [Provera 4](https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/#check-4) |

## Provera 1: Potvrdite da kamera šalje na dronu

Ako dron ne proizvodi video, nijedno podešavanje zemaljske stanice neće pomoći.

1. Otvorite veb-interfejs programa UAVcast-Pro i idite na **Kamera → Podešavanja kamere**.
2. Proverite da je **Uključiti kameru?** postavljeno na **Da** i da je kamera izabrana u **Izaberi kameru**.
3. Proverite da kamera radi: red **Video** na kontrolnoj tabli treba da piše **Radi**. Ako je zaustavljena, pritisnite **Pokreni** na stranici Kamera (dugme glasi **Ponovo pokreni** dok kamera radi).
4. Uključite **Uključiti pregled uživo?** i pogledajte **Pregled uživo**. Ako vidite sliku, kamera radi i možete preći na proveru 2.
5. Ako **Izaberi kameru** prikazuje **Nema dostupnih kamera**, idite na [Kamera nije prepoznata](https://docs.uavmatrix.com/sr/troubleshooting/camera-not-detected/).

![Stranica Podešavanja kamere programa UAVcast-Pro sa uključenom kamerom CAM 1 i panelom Pregled uživo na kome piše Nema dostupnog videa](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Podešavanja kamere sa uključenom kamerom CAM 1. Pregled uživo prikazuje Nema dostupnog videa dok opcija Uključiti pregled uživo? nije štiklirana.*

> **Pregled nije strim do zemaljske stanice**
>
> Pregled u pregledaču ide preko ugrađenog medijskog servera (WebRTC na portu 8889). Zemaljska stanica dobija poseban H.264 strim preko UDP-a. Ispravan pregled dokazuje da kamera radi, ali ne i da UDP strim stiže do vašeg laptopa.

Ako **Zapisi akcija** na stranici Kamera kažu da kamera *does not support* neku rezoluciju, izaberite drugu vrednost u **Rezolucija**. UAVcast-Pro prelazi na najveću podržanu veličinu i beleži koju je koristio.

## Provera 2: Proverite odredište u zemaljskoj stanici

UAVcast-Pro šalje video samo na odredišta na kojima je video uključen. Telemetrija i video imaju zasebne prekidače, a **na novom odredištu su oba isključena**.

1. Idite na **Zemaljske stanice** i nađite karticu za računar na kojem radi vaša zemaljska stanica.
2. Proverite da su **Uključi krajnju tačku** i **Uključi video** uključeni.
3. Proverite **Odredišna IP adresa ili host**. Mora biti IPv4 adresa računara zemaljske stanice vidljiva sa drona. Imena hostova nisu prihvaćena.
4. Proverite da je **Video port** `5600`, ili port na kojem vaša zemaljska stanica sluša.
5. Polja se čuvaju kad ih napustite ili pritisnete Enter. Zelena kvačica potvrđuje čuvanje.

![Video port 5600 i prekidač Uključi video uključen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--video-enabled.webp)

*Zemaljske stanice: odredište sa uključenim Uključi video i Video port 5600.*

> **Letite preko 4G-a? Koristite VPN adresu**
>
> Preko mobilne veze dron ne može da dođe do lokalne adrese vašeg laptopa (kao `192.168.1.20`). Koristite adresu koju laptop ima na VPN-u (VPN aplikacije Fleet Manager, Tailscale ili ZeroTier). Na Windows-u pokrenite `ipconfig` i potražite Tailscale ili ZeroTier adapter.

Koristite aplikaciju Fleet Manager? Odredišta se prave automatski kad dodate povezivanje strima, a svaki dodatni dron na istoj zemaljskoj stanici dobija sopstvene portove. Proverite video port prikazan na povezivanju, a ne 5600. Pogledajte [Povezivanja strima](https://docs.uavmatrix.com/sr/fleet-manager/network/stream-bindings/).

## Provera 3: Dozvolite UDP 5600 kroz zaštitni zid

Video stiže kao dolazni UDP saobraćaj. Na Windows-u je to podrazumevano blokirano, čak i kad telemetrija prolazi, jer je zemaljska stanica zatražila izuzetak.

**Windows**

Otvorite **PowerShell** kao administrator i pokrenite:

```powershell
New-NetFirewallRule -DisplayName "UAV Video" -Direction Inbound -Protocol UDP -LocalPort 5600 -Action Allow
New-NetFirewallRule -DisplayName "MAVLink Telemetry" -Direction Inbound -Protocol UDP -LocalPort 14550 -Action Allow
```

Adapteri ZeroTier i Tailscale često se svrstavaju kao *Public* mreža. Pravilo napravljeno ovako važi za sve profile.

**Linux**

```bash
sudo ufw allow 5600/udp comment 'UAV Video'
sudo ufw allow 14550/udp comment 'MAVLink Telemetry'
```

**macOS**

Zaštitni zid macOS-a dozvoljava dolazni UDP za aplikacije koje odobrite. Ako ste kliknuli *Odbij* kad je QGroundControl prvi put pokrenut, ponovo ga dozvolite u **System Settings → Network → Firewall → Options**.

## Provera 4: Podesite video u zemaljskoj stanici

**QGroundControl**

1. Kliknite ikonicu **Q**, pa **Application Settings**.
2. Otvorite podešavanja videa (**Video**, ili **General → Video** u starijim verzijama).
3. Postavite **Source** na **UDP h.264 Video Stream** i proverite da UDP adresa koristi port `5600` (**UDP URL** `0.0.0.0:5600` u novijim verzijama, **UDP Port** `5600` u starijim).
4. Vratite se na Fly prikaz. Prozor za video treba da prikaže sliku za nekoliko sekundi.

**Mission Planner**

Mission Planner prikazuje video u HUD-u. Ako ostane crno, ručno podesite izvor:

1. Desnim klikom kliknite na HUD i izaberite **Video → Set GStreamer Source**.
2. Nalepite ovaj pipeline i potvrdite:

```text
udpsrc port=5600 caps="application/x-rtp, media=video, clock-rate=90000, encoding-name=H264, payload=96" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! video/x-raw,format=BGRA ! appsink name=outsink
```

## Provera 5: Testirajte strim bez zemaljske stanice

Ovim se softver zemaljske stanice isključuje iz provere. Ako se otvori prozor sa videom, dron, mreža i zaštitni zid su u redu, a problem je u podešavanjima GCS-a.

```bash
gst-launch-1.0 -v udpsrc port=5600 caps="application/x-rtp, media=(string)video, clock-rate=(int)90000, encoding-name=(string)H264" ! rtpjitterbuffer ! rtph264depay ! avdec_h264 ! videoconvert ! autovideosink sync=false
```

> **Windows: izaberite Complete instalaciju**
>
> Kad instalirate GStreamer (MSVC 64-bit runtime), izaberite **Complete**. Typical instalacija ne sadrži H.264 dekoder, pa komanda ne uspeva uz `no element "avdec_h264"`.

Zatvorite test pre nego što ponovo otvorite zemaljsku stanicu: na portu 5600 u isto vreme može da sluša samo jedan program. Korak po korak podešavanje prijemnika: [Mission Planner](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/mission-planner/), [QGroundControl](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/qgroundcontrol/), i GStreamer na [Windows-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-windows/), [Linux-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-linux/) ili [macOS-u](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/gstreamer-macos/).

> **Video sad, ali seče preko 4G-a?**
>
> Pogledajte [Video se seče ili kasni](https://docs.uavmatrix.com/sr/troubleshooting/choppy-or-delayed-video/).

## Još uvek nema videa?

[Preuzmite zapise](https://docs.uavmatrix.com/sr/troubleshooting/collect-logs/) sa izabranim **Server kamere** na listi zapisa i pošaljite ih na **[support@uavmatrix.com](mailto:support@uavmatrix.com)** zajedno sa verzijom UAVcast-Pro, modelom kamere i zemaljskom stanicom koju koristite.

Srodno: [Podešavanja kamere](https://docs.uavmatrix.com/sr/uavcast-pro/camera/) · [Zemaljske stanice](https://docs.uavmatrix.com/sr/uavcast-pro/ground-stations/)

Source: https://docs.uavmatrix.com/sr/troubleshooting/no-video-in-gcs/
