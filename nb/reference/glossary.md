# Ordliste

> Enkle forklaringer på begrepene i UAVcast-Pro- og Fleet Manager-dokumentasjonen: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier og Tailscale.

### AGL / AMSL

Høyde over bakken (her: over startpunktet) og over havet. UAVcast-Pro bruker disse begrepene fra v6.5.0, og de erstatter REL og MSL.

### APN (Access Point Name)

Navnet på bærerens gateway som et mobilmodem kobler seg til gjennom. UAVcast-Pro finner det automatisk når **Access Point Name (valgfritt)** er tomt.

### ArduPilot

Autopilotfastvare med åpen kildekode for multikoptre, fly, VTOL, roverer og båter. UAVcast-Pro fungerer med ArduPilot og med alle andre MAVLink-flykontrollere, for eksempel PX4. Knappene for flymodus bruker ArduPilots modusnavn.

### Autentiseringsnøkkel

En Tailscale-nøkkel som logger en enhet inn i et tailnet uten nettleser. Fleet Manager bruker autentiseringsnøkler for å legge bakkestasjoner på organisasjonens VPN.

### Bitrate

Hvor mange bits per sekund videokoderen produserer. Den må få plass i opplinken for forbindelsen din, med margin.

### CSI-kamera

Et kamera på båndkabelkontakten til Raspberry Pi, for eksempel Camera Module 3.

### Mål

I UAVcast-Pro er et mål en bakkestasjonsoppføring under **Bakkestasjoner**: en IP-adresse med en telemetriport og en videoport.

### Dobbel strøm

Å strømme to kameraer til bakkestasjonen samtidig, på to videoporter.

### Fleet Manager

UAVmatrix' nettbaserte dashbord for å overvåke og styre mange UAVcast-Pro-droner i én organisasjon.

### GCS (bakkestasjon)

Programvaren, og datamaskinen den kjører på, som du bruker til å overvåke og styre dronen: QGroundControl, Mission Planner, MAVProxy.

### GCS-failsafe

En innstilling i flykontrolleren som får dronen til å handle selv (returnere, lande, holde posisjon) når den slutter å høre bakkestasjonen.

### GGA

En NMEA-setning med posisjonen din. VRS-casters og NTRIP-casters med nærmeste mountpoint trenger den for å beregne korreksjoner for din posisjon.

### H.264

Videokomprimeringsformatet UAVcast-Pro sender. Alle vanlige bakkestasjoner kan dekode det.

### Heartbeat

MAVLink-meldingen en flykontroller sender omtrent én gang i sekundet for å si «Jeg er her». *Ingen heartbeat* betyr at forbindelsen ikke bærer lesbar MAVLink.

### HiLink-modem

Et USB-modem med innebygd ruter. Det kobler seg til av seg selv og vises for Linux som et nettverkskort.

### Injektor

En lytter i UAVcast-Pro (HTTP, UDP eller seriell) som gjør dine egne sensorverdier om til MAVLink-meldinger av typen `NAMED_VALUE_FLOAT`.

### Nøkkelbilde

Et komplett videobilde som dekoderen kan starte fra. Hyppigere nøkkelbilder gjenoppretter raskere etter pakketap. Settes med **Gjenopprettingshastighet for strømmen**.

### MAVLink

Meldingsprotokollen mellom flykontrollere og bakkestasjoner.

### Mountpoint

Et navngitt korreksjonsstrøm på en NTRIP-caster, vanligvis knyttet til én basestasjon eller én VRS-tjeneste.

### MQTT

Meldingsprotokollen dronene bruker for å snakke med Fleet Manager. Den er kryptert med TLS på port 8883.

### NTRIP / NTRIP-caster

En protokoll, og serveren som bruker den, for å strømme GNSS-korreksjoner over internett.

### Paringskode

Den 8-sifrede koden UAVcast-Pro viser når du kobler en drone til Fleet Manager. Den er gyldig i 5 minutter og kan bare brukes én gang.

### Kun lesing (mål)

Et bakkestasjonsmål som får telemetri, men ikke kan endre noe på kjøretøyet. Kommandoer, modusendringer og skriving av parametere og oppdrag fra det blir blokkert. Dette gjelder fra UAVcast-Pro 6.5.3. I eldre versjoner blokkerer ikke Kun lesing skriving av parametere.

### Kun lesing (bruker)

En brukerrolle i UAVcast-Pro som kan se sidene, men ikke endre innstillinger eller styre dronen.

### RTCM3

Standard meldingsformat for GNSS-korreksjoner.

### RTK, RTK Float, RTK Fixed

Sanntids kinematisk posisjonering med korreksjoner. Float er en omtrentlig løsning. Fixed er løsningen på centimeternivå.

### RTP / UDP

Transporten UAVcast-Pro bruker for video og telemetri. Den er rask og sender ikke pakker på nytt, og det holder forsinkelsen lav.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot-parametere som setter hva en seriellport snakker (2 = MAVLink2) og hvor raskt den gjør det.

### Strømbinding

I Fleet Manager en forbindelse som sender én drones video og telemetri til én bakkestasjon, på sine egne porter.

### sysid / compid

MAVLink-systemets ID (hvilket kjøretøy) og komponentens ID (hvilken del av det). Flykontrolleren er vanligvis sysid 1 og compid 1.

### Tailnet

Et privat Tailscale-nettverk.

### Tailscale

Et WireGuard-basert VPN. UAVcast-Pro kan bli med i tailnetet ditt, eller i nettverket til Fleet Manager-organisasjonen.

### UAVnet

UAVmatrix' hostede ZeroTier-nettverkskontroller på uavnet.uavmatrix.com. Den blir avviklet til fordel for VPN-en i Fleet Manager, og eksisterende brukere bør flytte til Fleet Manager.

### VRS (virtuell referansestasjon)

En korreksjonstjeneste som beregner korreksjoner for din posisjon fra et nettverk av basestasjoner. Den krever GGA oppstrøms.

### ZeroTier

Et peer-to-peer-VPN. UAVcast-Pro kan bli med i ditt eget ZeroTier-nettverk.

Source: https://docs.uavmatrix.com/nb/reference/glossary/
