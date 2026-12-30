# Postavke kamere

> Postavite Raspberry Pi kameru ili USB web kameru u UAVcast-Pro i šaljite H.264 video male latencije preko UDP-a na QGroundControl ili Mission Planner. Razlučivost, FPS i bitni protok.

UAVcast-Pro hvata video s Raspberry Pi CSI kamere ili USB web kamere, kodira ga kao H.264 i šalje kao RTP preko UDP-a svakoj zemaljskoj stanici s uključenom opcijom **Omogući video**. Mission Planner i QGroundControl ga reproduciraju izravno na portu 5600. Kopija toka napaja pregled uživo u web sučelju i snimač na dronu. Otvorite **Kamera → Postavke kamere**.

![Upravljačka ploča kamere s CAM 1 postavljenom na Raspberry Pi kameru, postavkama za razlučivost, FPS, bitni protok i oporavak toka te panelom Pregled uživo](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera.webp)

*Kamera → Postavke kamere s Raspberry Pi kamerom kao CAM 1 na 1536×864 i 30 FPS, bitni protok Auto. Pregled uživo ovdje je isključen.*

## Postavljanje kamere

1. Priključite kameru i idite na **Kamera → Postavke kamere**.
2. Postavite **Omogućiti kameru?** na **Da**.
3. Kliknite utor **CAM 1** i odaberite kameru. CSI kamere se prikazuju kao *Raspberry Pi Camera - imx708 (CSI)* ili slično, a USB kamere po svom nazivu.
4. U odjeljku **Postavke kamere** odaberite **Razlučivost** koju kamera podržava. Nepodržane veličine su označene.
5. Ostavite polje **Odaberite FPS** na **Auto** i **Bitni protok** na `0` (auto) za početak.
6. U odjeljku **Postavke toka** označite **Omogućiti pregled uživo?** i odaberite **Pokreni**.
7. Na stranici [Zemaljske stanice](https://docs.uavmatrix.com/hr/uavcast-pro/ground-stations/) uključite **Omogući video** za svaku zemaljsku stanicu koja treba primati video.

Ako se kamera ne pojavi na popisu, pogledajte **Zapisi radnji** na dnu stranice. Tamo se vidi svaki uređaj koji je detektor kamera provjerio i zašto je preskočen.

## Referenca postavki

| Postavka | Zadano | Vrijednosti | Napomene |
| --- | --- | --- | --- |
| **Omogućiti kameru?** | **Da** | **Da**, **Ne** | **Ne** potpuno zaustavlja video. |
| **CAM 1** | Raspberry Pi kamera | Otkrivene kamere, **Mrežna kamera (RTSP)…**, **Unesite prilagođeni cjevovod** | Odaberite **Mrežna kamera (RTSP)…** za IP kameru ili gimbal. Vidi [Mrežne kamere (IP)](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/). Odaberite **Unesite prilagođeni cjevovod** da napišete vlastiti GStreamer cjevovod. Vidi [Prilagođeni cjevovod](https://docs.uavmatrix.com/hr/uavcast-pro/camera/custom-pipeline/). |
| **Razlučivost** | `640x480` | Veličine koje kamera prijavljuje | Ako kamera ne može isporučiti tu veličinu, UAVcast-Pro prelazi na najveću podržanu i u zapisu bilježi koju je koristio. |
| **Odaberite FPS** | **Auto** | **Auto** ili brzine koje kamera podržava pri toj razlučivosti | **Auto** prepušta izbor kameri. |
| **Bitni protok** | `0` (**Auto**) | 0–10000 kbps, u koracima od 100 | Za mobilne veze postavite fiksnu vrijednost. |
| **Brzina oporavka toka** | **Auto** | **Auto** (0), 1, 5, 10, 15, 30, 60, 90, 120 kadrova | Interval ključnih kadrova. Niže vrijednosti brže se oporavljaju nakon gubitka paketa i uklanjaju sivo zamućenje preko VPN-a, uz veću potrošnju propusnosti. |
| **Postavke zrcaljenja** | Isključeno | **Okomito zrcaljenje**, **Vodoravno zrcaljenje** | CSI kamere. |
| **Okretanje** | `0°` | 0°, 90°, 180°, 270° | USB i druge kamere koje nisu CSI. |
| **Omogućiti pregled uživo?** | Uključeno | Uključeno, isključeno | Pregled na ovoj stranici i na Karti leta. Snimanje također koristi ovu kopiju toka. |

Postavke se spremaju čim ih promijenite. Ako pokrenuti tok ne primi promjenu, odaberite **Ponovno pokreni** u odjeljku **Postavke toka**.

## Odabir postavki za vašu vezu

Ne postoji jedna ispravna postavka: bitni protok mora stati u najsporiji dio veze uz ostavljen prostor za telemetriju. Polazne vrijednosti za jednu kameru:

| Veza | Razlučivost | FPS | Bitni protok | Brzina oporavka toka |
| --- | --- | --- | --- | --- |
| Lokalni Wi-Fi ili Ethernet | 1920x1080 | 30 | 4000–6000 kbps | Auto |
| Dobar 4G/LTE | 1280x720 | 30 | 1500–2500 kbps | 30 kadrova |
| Slab 4G ili veliki domet | 1280x720 ili 854x480 | 15–20 | 800–1200 kbps | 15 kadrova |

Ako slika zamrzne ili posivi nakon gubitka paketa, prvo smanjite bitni protok, pa zatim postavku **Brzina oporavka toka** da ključni kadrovi dolaze češće.

### Opterećenje procesora

Indikator **Opterećenje sustava** pokazuje koliko naporno enkoder radi. Na Raspberry Pi 5 svaki tok kodira se softverski (Pi 5 nema H.264 enkoder), pa visoke razlučivosti ili dva toka mogu u potpunosti opteretiti CPU. Kad se pojavi upozorenje *CPU je blizu granice. Smanjite razlučivost ili bitni protok.*, to učinite prije leta.

## Pregled uživo

**Pregled uživo** reproducira tok u pregledniku preko ugrađenog medijskog poslužitelja (WebRTC na portu **8889**). Kasni nekoliko stotina milisekundi u odnosu na UDP tok koji prima zemaljska stanica, ovisno o mreži. Za gledanje preko cijelog zaslona upotrijebite gumb za otvaranje u novoj kartici. Preglednici pokreću pregled bez zvuka. Uključite zvuk u playeru ako koristite [zvuk](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/).

Pregled zahtijeva da preglednik izravno dosegne port 8889 na dronu. Radi na lokalnoj mreži i preko VPN-a, ali ne preko opcije **Otvori preko proxyja** u Fleet Manageru, koja prenosi samo web sučelje. Preko interneta pregled vidite preko VPN adrese drona (Tailscale ili ZeroTier).

## Kako se tok šalje

| Tok | Prijenos | Port na zemaljskoj stanici |
| --- | --- | --- |
| Video kamere 1 | H.264, RTP preko UDP-a | **Video port** (zadano `5600`) |
| Video kamere 2 (dvostruki tok) | H.264, RTP preko UDP-a | **Video port (kamera 2)**, zadano Video port + 1 (`5601`) |
| Zvuk (opcionalno) | Opus ili [AAC](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/#aac), RTP preko UDP-a | Video port + 2 (`5602`) |
| Pregled | WebRTC | Preglednik do drona, port 8889 |

Dron šalje tok zemaljskoj stanici. Zemaljska stanica ga ne mora tražiti, a na dronu ništa ne sluša dolazne video veze.

## Povezano

- [Mrežne kamere (IP)](https://docs.uavmatrix.com/hr/uavcast-pro/camera/network-camera/)
- [Dvije kamere: prebacivanje RC kanalom i dvostruki tok](https://docs.uavmatrix.com/hr/uavcast-pro/camera/multi-camera/)
- [Zvuk](https://docs.uavmatrix.com/hr/uavcast-pro/camera/audio/)
- [Snimke i pregled leta](https://docs.uavmatrix.com/hr/uavcast-pro/camera/recordings/)
- [Prilagođeni GStreamer cjevovod](https://docs.uavmatrix.com/hr/uavcast-pro/camera/custom-pipeline/)
- [Rješavanje problema: kamera nije pronađena](https://docs.uavmatrix.com/hr/troubleshooting/camera-not-detected/)
- [Rješavanje problema: trzavi ili zakašnjeli video](https://docs.uavmatrix.com/hr/troubleshooting/choppy-or-delayed-video/)

Source: https://docs.uavmatrix.com/hr/uavcast-pro/camera/
