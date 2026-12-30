# Verbindingen

> Verbind MavCraft GCS via USB, UDP of TCP, of met een UAVcast-drone via 4G of 5G met het Connect ID. Voeg voertuigen toe, sla vloten op en probeer de demo.

Open het paneel **Verbindingen** door op de linkchip in de bovenbalk te klikken. Het toont waarmee u verbonden bent. Hier verbindt u, voegt u voertuigen toe en probeert u de demo.

![Het paneel Verbindingen, verbonden met een UDP-link](https://docs.uavmatrix.com/nl/assets/images/drawer-link-01990e5146102dbd78e867cfed374fa8.webp)

## Twee manieren om verbinding te maken

Het gedeelte **Verbinden** heeft twee tabbladen:

- **Lokaal:** een voertuig in de buurt, via USB, een telemetrieradio, wifi of een netwerkpoort op deze computer.
- **UAVcast 4G/5G:** een drone met UAVcast-Pro waar ook ter wereld op internet, via 4G of 5G, zonder portforwarding en zonder VPN.

## Een lokale link verbinden

![Het paneel Verbinden op het tabblad Lokaal: een knop Voertuig zoeken, het selectievakje Verbinden bij opstarten, en de keuzes voor Handmatige verbinding: Seriële poort, UDP en TCP, met een luisterpoort en een knop Verbinden](https://docs.uavmatrix.com/img/mavcraft/connections-local.webp)

1. Open **Verbindingen** en blijf op het tabblad **Lokaal**.

2. Klik op **Voertuig zoeken**. MavCraft zoekt een voertuig op UDP 14550, op TCP 5760 en op USB-autopiloten of telemetrieradio's. Zet **Verbinden bij opstarten** aan als dit elke keer moet gebeuren wanneer de app opent.

3. Of kies een link onder **Recent**, of open **Handmatige verbinding** en kies het type:

   - **Seriële poort:** kies de poort en de baudrate (van 9600 tot 921600).
   - **UDP:** de luisterpoort (14550 is de gebruikelijke).
   - **TCP:** de host en de poort. De simulator luistert op TCP 5760.

## Verbinding maken met een UAVcast-drone (4G/5G)

Eerst, op de drone:

![De pagina Ground Control Stations van UAVcast-Pro: de schakelaar Direct link staat aan, en het veld Connect ID heeft een knop Kopiëren](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-direct-link.webp)

1. Open in UAVcast-Pro **Ground Control Stations**.
2. Zet **Direct link** aan en kopieer het **Connect ID** van de drone. Het is 64 tekens lang, met de cijfers 0 tot en met 9 en de letters a tot en met f.

Daarna, in MavCraft:

![Het paneel Link wisselen met het tabblad UAVcast 4G/5G geselecteerd: een veld Connect ID, een veld Naam, een uitgeschakelde knop Voertuig toevoegen, en de link Connect ID van deze computer tonen](https://docs.uavmatrix.com/img/mavcraft/connections-uavcast.webp)

1. Open **Verbindingen** en kies het tabblad **UAVcast 4G/5G**.
2. Plak het Connect ID. Geef de drone eventueel een naam en kies **Verbinden**.
3. MavCraft toont **Wacht op goedkeuring** en een goedkeuringscode. Typ in UAVcast-Pro, onder **Ground Control Stations › Direct link**, deze code in bij het verzoek en sta het toe.

![De goedkeuringsmelding van UAVcast-Pro: een verzoek van MavCraft vraagt om verbinding, met zes vakjes voor de code van 6 cijfers, en de knoppen Weigeren, Alleen weergave toestaan en Toestaan](https://docs.uavmatrix.com/img/uavcast-pro/uavcast-pro-approve.webp)

Nadat u het hebt toegestaan, starten telemetrie en video vanzelf. De chip toont of de route **Direct** of via **Relay** loopt. Een relay wordt alleen gebruikt wanneer een directe route is geblokkeerd. De link blijft in beide gevallen versleuteld.

Hebt u een code nodig, dan kunt u ook het eigen Connect ID van deze computer kopiëren met **Connect ID van deze computer tonen**. Sta alleen een verzoek toe dat de code toont die u verwacht, want namen kunnen worden vervalst.

> **notitie**
>
> Direct link aanzetten op de drone vereist een beheerdersaccount in UAVcast-Pro. Zonder zo'n account blijft de link uit.

## Een voertuig toevoegen

Klik op **Voertuig toevoegen** om meerdere voertuigen tegelijk te vliegen. De voertuigen die al verbonden zijn, blijven verbonden. Het nieuwe voertuig sluit zich vanzelf aan bij de vloot, via de eigen link: een Connect ID op het tabblad UAVcast, of een UDP-poort, TCP-adres of USB-poort op het tabblad Lokaal.

Elk voertuig heeft zijn eigen link nodig. Als twee voertuigen hetzelfde systeem-ID hebben, biedt MavCraft aan om een van beide een nieuw ID te geven. Dat herstart de autopilot van die drone. De drone moet eerst ontwapend zijn.

## De statuskaart

![De statuskaart terwijl er verbinding is: een label Verbonden met een knop Verbreken, een opslaanknop en Voertuig toevoegen, en één UDP-linkrij met het ⋯-menu](https://docs.uavmatrix.com/img/mavcraft/connections-status.webp)

De statuskaart bovenaan toont hoeveel links open zijn en hoeveel voertuigen OK zijn, wachten of verloren zijn. Elke link is één rij:

- **Voertuigen filteren** zoekt een voertuig op naam of link.
- Het menu **⋯** op een rij bevat de acties voor die link, zoals het kopiëren van het Connect ID of het sluiten van de link.
- **Dubbelklik** op een naam om die te wijzigen.
- **Alles verbreken** sluit elke link.

## Opgeslagen vloten

![Het gedeelte Opgeslagen vloten met een vloot met de naam Survey team, drie links, en knoppen om de vloot op te slaan in een bestand, te verwijderen en te openen, en Vlootbestand openen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-fleets.webp)

Met **Opgeslagen vloten** bewaart u een set links onder één naam, zodat u meerdere voertuigen samen kunt openen. Verbind uw drones en druk daarna op de opslaanknop naast **Voertuig toevoegen**. Klik op **Openen** om opnieuw verbinding te maken met allemaal, of sla de vloot op in een bestand en open dat op een andere computer.

## Uw positie

![Het gedeelte Uw positie: bron GPS via serieel/USB, seriële poort, baudrate 9600, Nog geen fix, en Positie kwijt na 3 seconden](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-position.webp)

Vertelt MavCraft waar **u** bent. Volg mij en antennetrackers hebben dit nodig. Kies een **Bron**:

- **GPS via serieel/USB:** een GPS-ontvanger die op deze computer is aangesloten.
- **NMEA via TCP** of **UDP:** een telefoonapp die zijn GPS via wifi deelt.
- **Locatie van deze computer:** eenvoudig, maar vaak alleen nauwkeurig tot op tientallen meters.

**Positie kwijt na** is hoe lang Volg mij wacht op een nieuwe positie voordat het voertuig stopt en vasthoudt.

## Demo

![Het gedeelte Demo van het paneel Verbindingen: een knop Demomodus starten en een knop die meer simulators opent, met een korte beschrijving](https://docs.uavmatrix.com/img/mavcraft/connections-demo.webp)

Met **Demo** starten vier gesimuleerde drones die zelfstandig een missie vliegen, met video, waarschuwingen en gesimuleerd luchtverkeer. Hier wordt geen echte hardware aangeraakt. U kunt de demo op elk moment overnemen: de modus wijzigen, scherpzetten of een missie uploaden. Een echt voertuig verbinden beëindigt de demo.

- **Demomodus starten** start de demo met vier drones.
- Onder **Meer simulators** kunt u één ArduCopter- of PX4-simulator starten, een zwerm van 2 tot 20 copters, of een ballon- of raketvlucht.
- Voor een zwerm kiest u het aantal copters, de indeling op de grond (lijn, raster of cirkel) en de afstand ertussen, van 3 tot 50 m.

De demo geeft overal waar hij draait zelf een label aan. Stop hem op dezelfde plek.

## Geavanceerd

**Geavanceerd** bevat de instellingen die de meeste mensen nooit wijzigen.

### Grondstation

![De instellingen van het grondstation: MAVLink-systeem-ID 255, Heartbeat uitzenden aan, Alleen weergave op dit apparaat uit](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-ground-station.webp)

- **MAVLink-systeem-ID:** het ID waarmee deze app verstuurt, van 1 tot 255. 255 is het gebruikelijke ID van een grondstation. Gebruik een ander ID wanneer twee grondstations hetzelfde voertuig bedienen.
- **Heartbeat uitzenden:** laat het voertuig weten dat er een grondstation is. De [GCS-failsafe](https://docs.uavmatrix.com/nl/mavcraft/settings/safety/#gcs-link) heeft dit nodig.
- **Alleen weergave op dit apparaat:** voorkomt dat deze app iets verstuurt dat het voertuig wijzigt. Bij een gewone UDP- of TCP-link dwingt alleen MavCraft dit af, niet het voertuig.

### MAVLink doorsturen

![De instellingen voor MAVLink doorsturen: Inschakelen uit en hostnaam localhost:14445](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-forwarding.webp)

Stuurt alles wat het voertuig verstuurt door naar een ander programma, bijvoorbeeld QGroundControl of uw eigen script. Typ het adres en de poort van dat programma in bij **Hostnaam**.

```python
from pymavlink import mavutil

link = mavutil.mavlink_connection("udpin:0.0.0.0:14445")
link.wait_heartbeat()
print("Vehicle", link.target_system)
```

### Cursor-on-Target (TAK)

![De instellingen voor Cursor-on-Target: Voertuigen verzenden uit, adres 239.2.3.1:6969, roepnaam UAV en Weergeven als Friendly](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-cot.webp)

Toont uw voertuigen op de kaart in ATAK, WinTAK en iTAK.

1. Zet **Voertuigen verzenden** aan.
2. Laat het adres `239.2.3.1:6969` staan als de TAK-apparaten op hetzelfde netwerk zitten. Typ anders het adres van één TAK-apparaat, of van de UDP-invoer van een TAK-server.
3. Kies de **Roepnaam**. Het ID van het voertuig wordt eraan toegevoegd, bijvoorbeeld UAV-1.

### Telemetriesnelheden

![De instellingen voor telemetriesnelheden: Snelheden Auto, ongeveer 3,7 kB/s van het voertuig](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-rates.webp)

Hoe vaak het voertuig zijn data verstuurt. **Auto** is geschikt voor de meeste links. Kies **Aangepast** voor een trage radio en verlaag de snelheden tot de schatting past. Een radio op 57600 baud draagt ongeveer 5 kB/s. **Voertuig** laat de snelheden staan zoals het voertuig ze heeft.

### Berichten ondertekenen

![De instellingen voor het ondertekenen van berichten: een veld Wachtwoordzin met Sleutel maken en Willekeurige sleutel, de sleutel, Sleutel naar voertuig sturen, Sleutel van voertuig verwijderen, Mijn verbindingen ondertekenen en Ongetekende berichten accepteren](https://docs.uavmatrix.com/nl/img/mavcraft/settings/link-signing.webp)

Met ondertekening aan kan alleen een grondstation met dezelfde sleutel het voertuig aansturen.

1. Verbind via een link die u vertrouwt, zoals USB.
2. Typ een wachtwoordzin en klik op **Sleutel maken**, of klik op **Willekeurige sleutel**.
3. Klik op **Sleutel naar voertuig sturen**.
4. Zet **Mijn verbindingen ondertekenen** aan en verbind opnieuw.

Dezelfde wachtwoordzin geeft dezelfde sleutel in Mission Planner. Bewaar er een kopie van. Als u de sleutel kwijtraakt, verbind dan via USB met een ArduPilot-voertuig, dat ook zonder sleutel werkt, en verwijder de sleutel daar.

Source: https://docs.uavmatrix.com/nl/mavcraft/connections/
