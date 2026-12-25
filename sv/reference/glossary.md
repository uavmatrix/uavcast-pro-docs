# Ordlista

> Enkla förklaringar av termer i UAVcast-Pro- och Fleet Manager-dokumentationen: MAVLink, GCS, heartbeat, APN, HiLink, NTRIP, RTCM, VRS, ZeroTier och Tailscale.

### AGL / AMSL

Höjd över markytan (här: över startpunkten) och över havsytan. UAVcast-Pro använder dessa termer sedan v6.5.0 och ersätter REL och MSL.

### APN (Access Point Name)

Namnet på operatörens gateway som ett mobilmodem ansluter via. UAVcast-Pro identifierar det automatiskt när **Access Point Name (APN, valfritt)** är tomt.

### ArduPilot

Autopilot-firmware med öppen källkod för multikoptrar, flygplan, VTOL, markfarkoster (rovers) och båtar. UAVcast-Pro fungerar med ArduPilot och med alla andra MAVLink-flygkontroller, till exempel PX4. Knapparna för flygläge använder ArduPilots lägesnamn.

### Autentiseringsnyckel

En Tailscale-nyckel som loggar in en enhet i ett tailnet utan webbläsare. Fleet Manager använder autentiseringsnycklar för att placera markstationer på organisationens VPN.

### Bitrate

Hur många bitar per sekund videokodaren producerar. Den måste rymmas inom upplänken för din anslutning, med marginal.

### CSI-kamera

En kamera som ansluts till Raspberry Pi:s flatkabelkontakt, till exempel Camera Module 3.

### Mål

I UAVcast-Pro är ett mål en markstationspost under **Markstationer**: en IP-adress med en telemetriport och en videoport.

### Dubbel ström

Att strömma två kameror till markstationen samtidigt, på två videoportar.

### Fleet Manager

Webbinstrumentpanelen från UAVmatrix för att övervaka och styra många UAVcast-Pro-drönare inom en organisation.

### GCS (markstation)

Programvaran, och datorn den körs på, som du använder för att övervaka och styra drönaren: QGroundControl, Mission Planner, MAVProxy.

### GCS-failsafe

En inställning i flygkontrollen som gör att drönaren agerar på egen hand (återvända, landa, loiter) när den slutar höra markstationen.

### GGA

En NMEA-sats med din position. VRS och NTRIP-casters med närmaste mountpoint behöver den för att beräkna korrigeringar för din plats.

### H.264

Videokomprimeringsformatet som UAVcast-Pro skickar. Alla vanliga markstationer kan avkoda det.

### Heartbeat

MAVLink-meddelandet som en flygkontroll skickar ungefär en gång per sekund för att säga ”Jag är här”. *Ingen heartbeat* betyder att länken inte bär läsbar MAVLink.

### HiLink-modem

Ett USB-modem med inbyggd router som ansluter av sig självt och visas för Linux som ett nätverkskort.

### Injektor

En UAVcast-Pro-lyssnare (HTTP, UDP eller seriell) som gör dina egna sensorvärden till MAVLink-meddelanden av typen `NAMED_VALUE_FLOAT`.

### Nyckelbild

En komplett videobild som avkodaren kan börja från. Fler nyckelbilder återhämtar sig snabbare efter paketförlust. Ställs in med **Återhämtningshastighet för ström**.

### MAVLink

Meddelandeprotokollet mellan flygkontroller och markstationer.

### Mountpoint

En namngiven korrigeringsström på en NTRIP-caster, oftast kopplad till en basstation eller en VRS-tjänst.

### MQTT

Meddelandeprotokollet som drönare använder för att kommunicera med Fleet Manager, krypterat med TLS på port 8883.

### NTRIP / NTRIP-caster

Ett protokoll, och servern, för att strömma GNSS-korrigeringar över internet.

### Parkopplingskod

Den 8-siffriga kod som UAVcast-Pro visar när du ansluter en drönare till Fleet Manager. Giltig i 5 minuter, en gång.

### Endast läsning (mål)

Ett markstationsmål som tar emot telemetri men inte kan ändra något på farkosten: kommandon, lägesbyten, parameter- och uppdragsskrivningar från det blockeras. Detta gäller från UAVcast-Pro 6.5.3. I tidigare versioner blockerar Endast läsning inte parameterskrivningar.

### Endast läsning (användare)

En användarroll i UAVcast-Pro som kan visa sidor men inte ändra inställningar eller styra drönaren.

### RTCM3

Standardformatet för meddelanden med GNSS-korrigeringar.

### RTK, RTK Float, RTK Fixed

Realtidskinematisk positionering med korrigeringar. Float är en ungefärlig lösning; Fixed är lösningen på centimeternivå.

### RTP / UDP

Transportprotokollet som UAVcast-Pro använder för video och telemetri: snabbt och utan omsändningar, vilket håller latensen låg.

### SERIALx_PROTOCOL / SERIALx_BAUD

ArduPilot-parametrar som anger vilket protokoll en seriell port talar (2 = MAVLink2) och hur snabbt.

### Strömbindning

I Fleet Manager en länk som skickar en drönares video och telemetri till en markstation på egna portar.

### sysid / compid

MAVLink-system-ID (vilken farkost) och komponent-ID (vilken del av den). Flygkontrollen har oftast sysid 1, compid 1.

### Tailnet

Ett privat Tailscale-nätverk.

### Tailscale

Ett VPN baserat på WireGuard. UAVcast-Pro kan ansluta till ditt tailnet eller till Fleet Manager-organisationens nätverk.

### UAVnet

Den hostade ZeroTier-nätverkskontrollen från UAVmatrix på uavnet.uavmatrix.com. Den avvecklas till förmån för Fleet Manager-VPN:et. Befintliga användare bör flytta till Fleet Manager.

### VRS (virtuell referensstation)

En korrigeringstjänst som beräknar korrigeringar för din position från ett nätverk av basstationer. Kräver GGA uppströms.

### ZeroTier

Ett peer-to-peer-VPN. UAVcast-Pro kan ansluta till ditt eget ZeroTier-nätverk.

Source: https://docs.uavmatrix.com/sv/reference/glossary/
