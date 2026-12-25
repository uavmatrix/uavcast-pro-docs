# Forbindelser

> Forbind MavCraft GCS via USB, UDP eller TCP, eller til en UAVcast-drone over 4G eller 5G med dens Connect ID. Tilføj køretøjer, gem flåder og prøv demoen.

Åbn **Forbindelser**-panelet ved at klikke på forbindelses-chippen i topbjælken. Det viser, hvad du er forbundet til, og det er her, du forbinder, tilføjer køretøjer og prøver demoen.

![Forbindelser-panelet, forbundet til en UDP-forbindelse](https://docs.uavmatrix.com/da/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## To måder at forbinde på

Afsnittet **Forbind** har to faner:

- **Lokal:** et køretøj i nærheden, via USB, en telemetriradio, Wi-Fi eller en netværksport på denne computer.
- **UAVcast 4G/5G:** en drone, der kører UAVcast-Pro hvor som helst på internettet, via 4G eller 5G, uden portvideresendelse og uden VPN.

## Forbind en lokal forbindelse

![Forbind-panelet på fanen Lokal: en knap Find køretøj, afkrydsningsfeltet Forbind ved opstart, og de manuelle valg Seriel, UDP og TCP med en lytteport og en knap Forbind](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Åbn **Forbindelser**, og bliv på fanen **Lokal**.

2. Klik på **Find køretøj**. MavCraft leder efter et køretøj på UDP 14550, på TCP 5760 og på USB-autopiloter eller telemetriradioer. Slå **Forbind ved opstart** til, hvis det skal ske, hver gang appen åbnes.

3. Eller vælg en forbindelse under **Seneste**, eller åbn **Manuel forbindelse** og vælg typen:

   - **Seriel:** vælg porten og baudraten (fra 9600 til 921600).
   - **UDP:** lytteporten (14550 er den almindelige).
   - **TCP:** værten og porten. Simulatoren lytter på TCP 5760.

## Forbind til en UAVcast-drone (4G/5G)

Først på dronen:

![UAVcast-Pro-siden Jordstationer: kontakten Direkte forbindelse er slået til, og Connect ID-feltet har en knap Kopiér](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. I UAVcast-Pro skal du åbne **Jordstationer**.
2. Slå **Direkte forbindelse** til, og kopiér dronens **Connect ID**. Det er 64 tegn langt, med cifrene 0 til 9 og bogstaverne a til f.

Derefter i MavCraft:

![Skift forbindelse-panelet med fanen UAVcast 4G/5G valgt: et Connect ID-felt, et Navn-felt, en deaktiveret knap Tilføj køretøj, og linket Vis denne computers Connect ID](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Åbn **Forbindelser**, og vælg fanen **UAVcast 4G/5G**.
2. Indsæt Connect ID'et. Giv dronen et navn, hvis du vil, og vælg **Forbind**.
3. MavCraft viser **Venter på godkendelse** og en godkendelseskode. I UAVcast-Pro skal du under **Jordstationer › Direkte forbindelse** skrive denne kode i anmodningen og tillade den.

![UAVcast-Pro-godkendelsesprompten: en MavCraft-anmodning spørger om at forbinde, med seks kodefelter til den 6-cifrede kode, og knapperne Afvis, Tillad kun visning og Tillad](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Når du har tilladt det, starter telemetri og video af sig selv. Chippen viser, om stien er **Direkte** eller **Relæ**. Et relæ bruges kun, når en direkte sti er blokeret, og forbindelsen er krypteret i begge tilfælde.

Hvis du har brug for en kode, kan du også kopiere denne computers egen Connect ID med **Vis denne computers Connect ID**. Godkend kun en anmodning, der viser den kode, du forventer, for navne kan forfalskes.

> **note**
>
> At slå Direkte forbindelse til på dronen kræver en administratorkonto i UAVcast-Pro. Forbindelsen forbliver slukket på en drone uden en.

## Tilføj et køretøj

Klik på **Tilføj køretøj** for at flyve flere køretøjer på én gang. De køretøjer, der allerede er forbundet, forbliver forbundet. Det nye slutter sig til flåden af sig selv, på sin egen forbindelse: et Connect ID på UAVcast-fanen, eller en UDP-port, TCP-adresse eller USB-port på fanen Lokal.

Hvert køretøj skal have sin egen forbindelse. Hvis to køretøjer deler et system-ID, tilbyder MavCraft at give et af dem et nyt ID, hvilket genstarter den drones autopilot. Dronen skal være afarmeret først.

## Statuskortet

![Statuskortet, mens det er forbundet: en etiket Forbundet med en knap Afbryd, en gemknap og Tilføj køretøj, og en UDP-forbindelsesrække med dens ⋯-menu](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

Statuskortet øverst viser, hvor mange forbindelser der er åbne, og hvor mange køretøjer der er OK, venter eller er tabt. Hver forbindelse er én række:

- **Filtrer køretøjer** finder et køretøj efter navn eller forbindelse.
- **⋯**-menuen på en række indeholder forbindelsens handlinger, fx at kopiere Connect ID'et eller lukke forbindelsen.
- **Dobbeltklik** på et navn for at omdøbe det.
- **Afbryd alle** lukker alle forbindelser.

## Gemte flåder

![Afsnittet Gemte flåder med en flåde ved navn Opmålingshold, tre forbindelser, og knapper til at gemme den i en fil, slette den og åbne den, og Åbn flådefil](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-fleets.webp)

**Gemte flåder** gemmer et sæt forbindelser under ét navn, så du kan åbne flere køretøjer sammen. Forbind dine droner, og tryk på gemknappen ved siden af **Tilføj køretøj**. Klik på **Åbn** for at forbinde til dem alle igen, eller gem flåden i en fil og åbn den på en anden computer.

## Din position

![Afsnittet Din position: kilde GPS på seriel/USB, seriel port, baud 9600, Ingen fix endnu, og Position tabt efter 3 sekunder](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-position.webp)

Fortæller MavCraft, hvor **du** er. Følg mig og antennesporere har brug for det. Vælg en **Kilde**:

- **GPS på seriel/USB:** en GPS-modtager sat i denne computer.
- **NMEA over TCP** eller **UDP:** en telefon-app, der deler sin GPS over Wi-Fi.
- **Denne computers position:** nemt, men ofte kun præcist inden for titals meter.

**Position tabt efter** er, hvor længe Følg mig venter på en ny position, før køretøjet stopper og holder.

## Demo

![Demo-afsnittet i Forbindelser-panelet: en knap Start demotilstand og en knap, der åbner flere simulatorer, med en kort beskrivelse](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

**Demo** starter fire simulerede droner, der flyver en mission af sig selv, med video, advarsler og simuleret lufttrafik. Intet her rører ved rigtig hardware. Overtag når som helst: skift tilstand, arm eller upload en mission. Når du forbinder et rigtigt køretøj, slutter demoen.

- **Start demotilstand** starter fire-drone-demoen.
- Under **Flere simulatorer** kan du starte en enkelt ArduCopter- eller PX4-simulator, en sværm på 2 til 20 kopter eller en ballon- eller raketflyvning.
- Ved en sværm vælger du antal kopter, jordopstillingen (linje, gitter eller cirkel) og afstanden mellem dem, fra 3 til 50 m.

Demoen markerer sig selv alle steder, den kører. Stop den fra samme sted.

## Avanceret

**Avanceret** rummer de indstillinger, de fleste aldrig ændrer.

### Jordstation

![Indstillingerne for jordstation: MAVLink-system-ID 255, Send heartbeat til, Kun visning på denne enhed fra](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink-system-ID:** ID'et, denne app sender med, fra 1 til 255. 255 er det almindelige jordstations-ID. Brug et andet, når to jordstationer styrer samme køretøj.
- **Send heartbeat:** lader køretøjet vide, at en jordstation er der. [GCS-failsafen](https://docs.uavmatrix.com/da/mavcraft/settings/safety/#gcs-link) kræver den.
- **Kun visning på denne enhed:** forhindrer denne app i at sende noget, der ændrer køretøjet. Over et almindeligt UDP- eller TCP-link håndhæves det kun af MavCraft, ikke af køretøjet.

### MAVLink-videresendelse

![Indstillingerne for MAVLink-videresendelse: Aktivér fra og værtsnavnet localhost:14445](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-forwarding.webp)

Sender alt, køretøjet sender, videre til et andet program, fx QGroundControl eller dit eget script. Skriv programmets adresse og port i **Værtsnavn**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![Indstillingerne for Cursor-on-Target: Send køretøjer fra, adresse 239.2.3.1:6969, kaldesignal UAV og Vis som venlig](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-cot.webp)

Viser dine køretøjer på kortet i ATAK, WinTAK og iTAK.

1. Slå **Send køretøjer** til.
2. Behold adressen `239.2.3.1:6969`, hvis TAK-enhederne er på samme netværk. Ellers skriv adressen på én TAK-enhed, eller på en TAK-servers UDP-indgang.
3. Vælg **Kaldesignal**. Køretøjets ID tilføjes til det, fx UAV-1.

### Telemetrihastigheder

![Indstillingerne for telemetrihastigheder: Hastigheder Auto, ca. 3,7 kB/s fra køretøjet](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-rates.webp)

Hvor ofte køretøjet sender sine data. **Auto** passer til de fleste forbindelser. Vælg **Brugerdefineret** til en langsom radio, og sæt hastighederne lavere, indtil skønnet passer. En radio på 57600 baud bærer cirka 5 kB/s. **Køretøj** lader hastighederne være, som køretøjet har dem.

### Meddelelsessignering

![Indstillingerne for meddelelsessignering: et adgangssætningsfelt med Lav nøgle og Tilfældig nøgle, nøglen, Send nøgle til farkost, Fjern nøgle fra køretøj, Signér mine links og Acceptér usignerede meddelelser](https://docs.uavmatrix.com/da/img/mavcraft/settings/link-signing.webp)

Med signering slået til kan kun en jordstation med den samme nøgle styre køretøjet.

1. Forbind over en forbindelse, du stoler på, fx USB.
2. Skriv en adgangssætning, og klik på **Lav nøgle**, eller klik på **Tilfældig nøgle**.
3. Klik på **Send nøgle til farkost**.
4. Slå **Signér mine links** til, og forbind igen.

Den samme adgangssætning giver den samme nøgle i Mission Planner. Gem en kopi af den. Mister du nøglen, så forbind til et ArduPilot-køretøj over USB, som virker uden den, og fjern nøglen dér.

Source: https://docs.uavmatrix.com/da/mavcraft/connections/
