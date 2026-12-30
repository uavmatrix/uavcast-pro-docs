# Forbindelser

> Koble MavCraft GCS til via USB, UDP eller TCP, eller til en UAVcast-drone over 4G eller 5G med Connect ID. Legg til fartøy, lagre flåter og prøv demoen.

Åpne panelet **Forbindelser** ved å klikke på forbindelsesbrikken i toppfeltet. Der ser du hva du er koblet til, og der kobler du til, legger til fartøy og prøver demoen.

![Panelet Forbindelser, koblet til en UDP-forbindelse](https://docs.uavmatrix.com/nb/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## To måter å koble til

Seksjonen **Koble til** har to faner:

- **Lokal:** et fartøy i nærheten, over USB, en telemetriradio, Wi-Fi eller en nettverksport på denne datamaskinen.
- **UAVcast 4G/5G:** en drone som kjører UAVcast-Pro hvor som helst på internett, over 4G eller 5G, uten portvideresending og uten VPN.

## Koble til en lokal forbindelse

![Panelet Koble til på fanen Lokal: en knapp Finn fartøy, avkrysningsboksen Koble til ved oppstart, og valgene for manuell forbindelse Seriell, UDP og TCP med en lytteport og en knapp Koble til](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Åpne **Forbindelser** og bli på fanen **Lokal**.

2. Klikk på **Finn fartøy**. MavCraft leter etter et fartøy på UDP 14550, på TCP 5760 og på USB-autopiloter eller telemetriradioer. Slå på **Koble til ved oppstart** hvis du vil at dette skal skje hver gang appen åpnes.

3. Eller velg en forbindelse under **Nylig**, eller åpne **Manuell forbindelse** og velg typen:

   - **Seriell:** velg porten og baudraten (fra 9600 til 921600).
   - **UDP:** lytteporten (14550 er den vanlige).
   - **TCP:** verten og porten. Simulatoren lytter på TCP 5760.

## Koble til en UAVcast-drone (4G/5G)

Først, på dronen:

![Siden Bakkestasjoner i UAVcast-Pro: bryteren Direkte forbindelse er på, og Connect ID-boksen har en knapp Kopier](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. I UAVcast-Pro åpner du **Bakkestasjoner**.
2. Slå på **Direkte forbindelse**, og kopier droneens **Connect ID**. Den er 64 tegn lang, og bruker sifrene 0 til 9 og bokstavene a til f.

Deretter, i MavCraft:

![Panelet Bytt forbindelse med fanen UAVcast 4G/5G valgt: en Connect ID-boks, et Navn-felt, en deaktivert knapp Legg til fartøy, og lenken Vis denne datamaskinens Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Åpne **Forbindelser** og velg fanen **UAVcast 4G/5G**.
2. Lim inn Connect ID-en. Gi dronen et navn hvis du vil, og velg **Koble til**.
3. MavCraft viser **Venter på godkjenning** og en godkjenningskode. I UAVcast-Pro, under **Bakkestasjoner › Direkte forbindelse**, skriver du inn denne koden i forespørselen og tillater den.

![Godkjenningsdialogen i UAVcast-Pro: en forespørsel fra MavCraft ber om å koble til, med seks kodebokser for den 6-sifrede koden, og knappene Avslå, Tillat bare visning og Tillat](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Etter at du har tillatt det, starter telemetri og video av seg selv. Brikken viser om veien er **Direkte** eller **Rele**. Et rele brukes bare når en direkte vei er blokkert, og forbindelsen er kryptert uansett.

Hvis du trenger en kode, kan du også kopiere denne datamaskinens egen Connect ID med **Vis denne datamaskinens Connect ID**. Tillat bare en forespørsel som viser koden du forventer, fordi navn kan forfalskes.

> **merknad**
>
> For å slå på Direkte forbindelse på dronen trenger du en administratorkonto i UAVcast-Pro. Forbindelsen forblir av på en drone uten en slik konto.

## Legg til et fartøy

Klikk på **Legg til fartøy** for å fly mer enn ett fartøy samtidig. Fartøyene som allerede er koblet til, forblir tilkoblet. Det nye fartøyet blir med i flåten av seg selv, på sin egen forbindelse: en Connect ID på fanen UAVcast, eller en UDP-port, TCP-adresse eller USB-port på fanen Lokal.

Hvert fartøy trenger sin egen forbindelse. Hvis to fartøy deler et system-ID, tilbyr MavCraft å gi ett av dem en ny ID, noe som starter den dronens autopilot på nytt. Dronen må være avarmert først.

## Statuskortet

![Statuskortet når det er tilkoblet: en etikett Tilkoblet med en knapp Koble fra, en lagringsknapp og Legg til fartøy, og én UDP-forbindelsesrad med ⋯-menyen](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Statuskortet øverst viser hvor mange forbindelser som er åpne, og hvor mange fartøy som er OK, venter eller er tapt. Hver forbindelse er én rad:

- **Filtrer fartøyer** finner et fartøy etter navn eller forbindelse.
- Menyen **⋯** på en rad har handlingene for den forbindelsen, for eksempel å kopiere Connect ID eller å lukke forbindelsen.
- **Dobbeltklikk** på et navn for å gi det nytt navn.
- **Koble fra alle** lukker alle forbindelsene.

## Lagrede flåter

![Delen Lagrede flåter med en flåte som heter Kartleggingsteam, tre forbindelser, og knapper for å lagre den til en fil, slette den og åpne den, og Åpne flåtefil](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-fleets.webp)

**Lagrede flåter** samler et sett med forbindelser under ett navn, så du kan åpne flere fartøy sammen. Koble til dronene dine, og trykk på lagre-knappen ved siden av **Legg til fartøy**. Klikk på **Åpne** for å koble til dem alle igjen, eller lagre flåten til en fil og åpne den på en annen datamaskin.

## Din posisjon

![Delen Din posisjon: kilde GPS på serie/USB, seriell port, baud 9600, Ingen posisjon ennå, og Posisjon tapt etter 3 sekunder](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-position.webp)

Forteller MavCraft hvor **du** er. Følg meg og antennesporere trenger den. Velg en **Kilde**:

- **GPS på serie/USB:** en GPS-mottaker koblet til denne datamaskinen.
- **NMEA over TCP** eller **UDP:** en telefonapp som deler GPS-posisjonen sin over Wi-Fi.
- **Denne datamaskinens posisjon:** enkelt, men ofte bare nøyaktig innen titalls meter.

**Posisjon tapt etter** er hvor lenge Følg meg venter på en ny posisjon før fartøyet stopper og holder posisjonen.

## Demo

![Delen Demo i panelet Forbindelser: en knapp Start demomodus og en knapp som åpner flere simulatorer, med en kort beskrivelse](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** starter fire simulerte droner som flyr et oppdrag selv, med video, advarsler og simulert luftrafikk. Ingenting her berører ekte maskinvare. Du kan ta over når som helst: bytte modus, armere eller laste opp et oppdrag. Når du kobler til et ekte fartøy, avsluttes demoen.

- **Start demomodus** starter demoen med fire droner.
- Under **Flere simulatorer** kan du starte én enkelt ArduCopter- eller PX4-simulator, en sverm på 2 til 20 multikoptere, eller en ballong- eller rakettflyvning.
- For en sverm velger du antall multikoptere, bakkeoppsettet (linje, rutenett eller sirkel) og avstanden mellom dem, fra 3 til 50 m.

Demoen merkes tydelig overalt der den kjører. Stopp den fra samme sted.

## Avansert

**Avansert** inneholder innstillingene de fleste aldri endrer.

### Bakkestasjon

![Innstillingene for bakkestasjon: MAVLink-system-ID 255, Send heartbeat på, Bare visning på denne enheten av](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink System ID:** ID-en denne appen sender med, fra 1 til 255. 255 er den vanlige bakkestasjons-ID-en. Bruk en annen når to bakkestasjoner styrer samme fartøy.
- **Send heartbeat:** lar fartøyet vite at en bakkestasjon er der. [GCS-failsafe](https://docs.uavmatrix.com/nb/mavcraft/settings/safety/#gcs-link) trenger den.
- **Bare visning på denne enheten:** hindrer at denne appen sender noe som endrer fartøyet. Over en vanlig UDP- eller TCP-forbindelse er det bare MavCraft som håndhever dette, ikke fartøyet.

### MAVLink-videresending

![Innstillingene for MAVLink-videresending: Aktiver av og vertsnavn localhost:14445](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-forwarding.webp)

Sender alt fartøyet sender, videre til et annet program, for eksempel QGroundControl eller ditt eget skript. Skriv inn programmets adresse og port i **Vertsnavn**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Innstillingene for Cursor-on-Target: Send fartøyer på, adresse 239.2.3.1:6969, kallesignal UAV og Vis som vennlig](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-cot.webp)

Viser fartøyene dine på kartet i ATAK, WinTAK og iTAK.

1. Slå på **Send fartøyer**.
2. Behold adressen `239.2.3.1:6969` hvis TAK-enhetene er på samme nettverk. Ellers skriver du inn adressen til én TAK-enhet, eller til UDP-inngangen på en TAK-server.
3. Velg **Kallesignal**. Fartøyets ID legges til, for eksempel UAV-1.

### Telemetrihastigheter

![Innstillingene for telemetrihastigheter: Hastigheter Auto, omtrent 3,7 kB/s fra fartøyet](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-rates.webp)

Hvor ofte fartøyet sender data. **Auto** passer for de fleste forbindelser. Velg **Egendefinert** for en treg radio, og senk hastighetene til estimatet passer. En radio på 57600 baud bærer omtrent 5 kB/s. **Fartøy** lar hastighetene være slik fartøyet har dem.

### Meldingssignering

![Innstillingene for meldingssignering: et felt for passfrase med Lag nøkkel og Tilfeldig nøkkel, nøkkelen, Send nøkkel til fartøy, Fjern nøkkel fra fartøy, Signer lenkene mine og Godta usignerte meldinger](https://docs.uavmatrix.com/nb/img/mavcraft/settings/link-signing.webp)

Når signering er på, kan bare en bakkestasjon med samme nøkkel styre fartøyet.

1. Koble til over en forbindelse du stoler på, for eksempel USB.
2. Skriv inn en passfrase og klikk på **Lag nøkkel**, eller klikk på **Tilfeldig nøkkel**.
3. Klikk på **Send nøkkel til fartøy**.
4. Slå på **Signer lenkene mine** og koble til på nytt.

Den samme passfrasen gir den samme nøkkelen i Mission Planner. Ta vare på en kopi av den. Hvis du mister nøkkelen, kobler du til et ArduPilot-fartøy over USB, som virker uten den, og fjerner nøkkelen der.

Source: https://docs.uavmatrix.com/nb/mavcraft/connections/
