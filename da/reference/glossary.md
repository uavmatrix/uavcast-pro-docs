# Ordliste

> Enkle forklaringer på begreber i UAVcast-Pro- og Fleet Manager-dokumentationen: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier, Tailscale.

### AGL / AMSL

Højde over jorden (her: over startpunktet) og over middelvandstanden. UAVcast-Pro bruger disse begreber fra v6.5.0 i stedet for REL og MSL.

### APN (Access Point Name)

Navnet på teleselskabets gateway, som et mobilmodem forbinder sig igennem. UAVcast-Pro finder den automatisk, når **Access Point Name (valgfrit)** er tomt.

### ArduPilot

Open source-autopilotfirmware til multikoptere, fly, VTOL, rovere og både. UAVcast-Pro virker med ArduPilot og med enhver anden MAVLink-flycontroller, for eksempel PX4. Dens knapper til flyvetilstande bruger ArduPilots navne på tilstande.

### Auth-nøgle

En Tailscale-nøgle, der logger en enhed ind i et tailnet uden en browser. Fleet Manager bruger auth-nøgler til at sætte jordstationer på organisationens VPN.

### Bitrate

Hvor mange bit per sekund videoenkoderen producerer. Den skal kunne være inden for din forbindelses uplink med noget overskud.

### CSI-kamera

Et kamera på Raspberry Pi'ens stik til båndkabel, for eksempel Camera Module 3.

### Destination

I UAVcast-Pro en jordstationspost under **Jordstationer**: en IP-adresse med en telemetriport og en videoport.

### Dobbelt stream

At streame to kameraer til jordstationen samtidig, på to videoporte.

### Fleet Manager

UAVmatrix' webdashboard til overvågning og styring af mange UAVcast-Pro-droner i én organisation.

### GCS (jordstation)

Softwaren, og computeren den kører på, som du bruger til at overvåge og styre dronen: QGroundControl, Mission Planner, MAVProxy.

### GCS-failsafe

En indstilling i flycontrolleren, der får dronen til at handle selv (vende tilbage, lande eller holde position), når den holder op med at høre jordstationen.

### GGA

En NMEA-sætning med din position. VRS-casters og casters, der vælger nærmeste mountpoint, har brug for den for at beregne korrektioner for din position.

### H.264

Videokomprimeringsformatet, som UAVcast-Pro sender. Alle almindelige jordstationer kan afkode det.

### Heartbeat

MAVLink-beskeden, som en flycontroller sender cirka en gang i sekundet for at sige "Jeg er her". *Intet heartbeat* betyder, at forbindelsen ikke bærer læsbar MAVLink.

### HiLink-modem

Et USB-modem med en indbygget router, der forbinder sig selv og vises i Linux som en netværksadapter.

### Injektor

En UAVcast-Pro-lytter (HTTP, UDP eller seriel), der omsætter dine egne sensorværdier til MAVLink-beskeder af typen `NAMED_VALUE_FLOAT`.

### Nøglebillede

Et komplet videobillede, som afkoderen kan starte fra. Hyppigere nøglebilleder genopretter hurtigere efter pakketab. Indstilles med **Stream-genopretningshastighed**.

### MAVLink

Beskedprotokollen mellem flycontrollere og jordstationer.

### Mountpoint

En navngiven korrektionsstrøm på en NTRIP-caster, typisk knyttet til én basestation eller en VRS-tjeneste.

### MQTT

Beskedprotokollen, som droner bruger til at tale med Fleet Manager. Den krypteres med TLS på port 8883.

### NTRIP / NTRIP-caster

En protokol, og serveren, der streamer GNSS-korrektioner over internettet.

### Parringskode

Den 8-cifrede kode, UAVcast-Pro viser, når du forbinder en drone til Fleet Manager. Gyldig i 5 minutter og kun til én brug.

### Kun visning (destination)

En jordstationsdestination, der modtager telemetri, men ikke kan ændre noget på køretøjet: kommandoer, tilstandsskift samt skrivning af parametre og missioner fra den bliver blokeret. Dette gælder fra UAVcast-Pro 6.5.3; i tidligere versioner blokerer Kun visning ikke skrivning af parametre.

### Kun visning (bruger)

En brugerrolle i UAVcast-Pro, der kan se siderne, men ikke kan ændre indstillinger eller styre dronen.

### RTCM3

Standardformatet for GNSS-korrektionsbeskeder.

### RTK, RTK Float, RTK Fixed

Positionering i realtid med korrektioner. Float er en omtrentlig løsning; Fixed er løsningen på centimeterniveau.

### RTP / UDP

Transporten, UAVcast-Pro bruger til video og telemetri. Den er hurtig og sender ikke pakker om, hvilket holder latensen lav.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot-parametre, der angiver, hvad en seriel port taler (2 = MAVLink2), og hvor hurtigt den gør det.

### Stream-binding

I Fleet Manager en forbindelse, der sender én drones video og telemetri til én jordstation på sine egne porte.

### sysid / compid

MAVLink-systemets ID (hvilket køretøj) og komponentens ID (hvilken del af køretøjet). Flycontrolleren er normalt sysid 1, compid 1.

### Tailnet

Et privat Tailscale-netværk.

### Tailscale

En WireGuard-baseret VPN. UAVcast-Pro kan tilslutte sig dit tailnet eller netværket for Fleet Manager-organisationen.

### UAVnet

UAVmatrix' hostede ZeroTier-netværkscontroller på uavnet.uavmatrix.com. Den udfases til fordel for Fleet Manager-VPN'en; eksisterende brugere bør flytte til Fleet Manager.

### VRS (virtuel referencestation)

En korrektionstjeneste, der beregner korrektioner for din position ud fra et netværk af basestationer. Kræver GGA upstream.

### ZeroTier

En peer-to-peer-VPN. UAVcast-Pro kan tilslutte sig dit eget ZeroTier-netværk.

Source: https://docs.uavmatrix.com/da/reference/glossary/
