# Vanliga frågor

> Korta svar om UAVcast-Pro-hårdvara, LTE-modem, markstationer, portar, användning offline, licensiering, uppdateringar, inspelning och parkoppling i Fleet Manager.

## Hårdvara och uppsättning

### Behöver jag ett LTE-modem?

Nej. UAVcast-Pro fungerar över alla IP-anslutningar: 4G/LTE, Wi-Fi eller Ethernet. Ett modem gör att du kan flyga utanför Wi-Fi-räckvidd. Många användare testar på Wi-Fi och byter till modemet innan flygningen under **Nätverk → Nätverksprioritet → Modemprioritet (utomhusläge)**.

### Vilka datorer kan köra UAVcast-Pro?

Alla 64-bitars Linux-kort eller datorer med arm64 eller amd64 som kör Raspberry Pi OS, Debian eller Ubuntu: Raspberry Pi Zero 2 W, 3, 4 och 5, NVIDIA Jetson, Orange Pi och x86-minidatorer. En Raspberry Pi 4 eller 5 är det bekväma valet för video. Se [Stödd hårdvara](https://docs.uavmatrix.com/sv/reference/supported-hardware/).

### Vilka flygkontroller stöds?

Alla flygkontroller som pratar MAVLink över USB eller en TELEM-port: ArduPilot (Copter, Plane, Rover, VTOL och de andra farkostypen) och PX4, på kort i Pixhawk- och Cube-familjen, Matek och liknande. Telemetri, video och vidarebefordran till markstationer fungerar med alla. Knapparna för flygläge i Flygkartan och i Fleet Manager använder ArduPilots lägesnamn. Med PX4 byter du läge från markstationen.

### Kan jag ansluta via flygkontrollens USB-port?

Ja, och det är det enklaste alternativet: anslut den och låt **Port** stå på **Automatisk**. Använd en kort kabel som klarar data. Se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/sv/troubleshooting/no-mavlink-heartbeat/) om den inte hittas.

## Markstationer och nätverk

### Vilka markstationer fungerar?

All programvara som tar emot MAVLink över UDP, till exempel QGroundControl, Mission Planner och MAVProxy. Video är H.264 över RTP/UDP, och det spelas upp direkt i QGroundControl och Mission Planner. GStreamer och VLC fungerar också: se [Markstationer och video](https://docs.uavmatrix.com/sv/uavcast-pro/ground-stations/).

### Kan flera markstationer titta samtidigt?

Ja. Lägg till ett mål per dator under **Markstationer**, var och en med egna reglage för video och telemetri. Använd **Endast läsning** för stationer som bara ska titta. Se [Strömma till flera markstationer](https://docs.uavmatrix.com/sv/guides/multiple-ground-stations/).

### Vilka portar använder UAVcast-Pro?

Som standard går telemetrin till UDP **14550** och videon till UDP **5600** på varje markstation. En andra kamera använder videoporten + 1 och ljudet videoporten + 2. Webbgränssnittet finns på port **80**. Hela listan finns i [Portar och protokoll](https://docs.uavmatrix.com/sv/reference/ports-and-protocols/).

### Behöver jag portvidarebefordran i min router?

Nej. Över 4G placerar du drönaren och markstationen på samma VPN: Fleet Managers VPN (ingår i din licens), eller ditt eget Tailscale- eller ZeroTier-nätverk. Drönaren skickar telemetri och video till markstationens VPN-adress. Se [Flyga bortom synhåll över 4G](https://docs.uavmatrix.com/sv/guides/bvlos-4g/).

### Kan jag fortfarande ansluta över TCP 5760?

Nej. Från och med v6.5.0 är TCP 5760 stängd, så bara de markstationer du lägger till får data. Lägg till din dator som mål och använd UDP.

### Fungerar det utan internet?

Ja. Länken till flygkontrollen, telemetrin och videon startar direkt vid strömpåslag utan att vänta på internet, så ett lokalt Wi-Fi-nätverk eller en radiolänk fungerar. För att aktivera licensen behövs internet en gång. Efter det inaktiverar inte en misslyckad licenskontroll på grund av tappad anslutning enheten.

## Licens och konto

> Du behöver en UAVcast-Pro-licens för att aktivera drönaren. Köp en i UAVmatrix-butiken.
>
> [Köp UAVcast-Pro](https://uavmatrix.com/sv/checkout) · [Se abonnemang och priser](https://uavmatrix.com/sv/products)

### Min licens aktiveras inte. Vad gör jag nu?

Se [Licensen aktiveras inte](https://docs.uavmatrix.com/sv/troubleshooting/license-activation-failed/). De vanligaste orsakerna är en felskriven nyckel, ingen ledig enhetsplats eller inget internet på enheten.

### Vad händer när min licens går ut?

UAVcast-Pro låses: webbgränssnittet öppnar bara **Applikation**, och telemetri, video och de andra tjänsterna stoppas tills du förnyar. Förnya i butiken före utgångsdatumet och validera sedan nyckeln på drönaren. Se [När en licens går ut](https://docs.uavmatrix.com/sv/get-started/license-activation/#when-a-license-expires).

### Ingår Fleet Manager i min licens?

Ja. Fleet Manager, inklusive dess VPN, ingår i din UAVcast-Pro-licens utan extra kostnad.

### Jag bytte SD-kort. Behöver jag en ny licens?

Nej, men enheten räknas som ny och tar en plats. Avregistrera den gamla posten under **Applikation → Licenshantering → Aktiverade enheter**.

### Är Fleet Manager en separat produkt?

Fleet Manager är en webbinstrumentpanel från UAVmatrix för att hantera många drönare på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Den ingår i din UAVcast-Pro-licens. Du loggar in med ditt uavmatrix.com-konto, och varje drönare du parkopplar behöver en aktiv UAVcast-Pro-licens som ägs av en medlem i din organisation. Se [Fleet Manager](https://docs.uavmatrix.com/sv/fleet-manager/).

### Hur parkopplar jag en drönare med Fleet Manager?

I UAVcast-Pro öppnar du **Flotthantering** och trycker på **Anslut till Fleet Manager**. Ange den 8-siffriga koden i Fleet Manager under **Flotta → Parkoppla enhet** inom 5 minuter. Se [Parkoppla din första drönare](https://docs.uavmatrix.com/sv/fleet-manager/pair-uav/) och, om det inte fungerar, [Parkopplingskoden är ogiltig eller har gått ut](https://docs.uavmatrix.com/sv/troubleshooting/pairing-code-invalid/).

## Uppdateringar och data

### Hur uppdaterar jag UAVcast-Pro?

Gå till **Applikation → Uppdatera applikation**, välj en version under **Välj version att uppdatera** och tryck på **Uppdatera nu**. Om kortet visar **Omstart väntar** trycker du på **Starta om nu**. Du kan också köra installationsprogrammet igen.

### Kan jag importera inställningar från v4 eller v5?

Nej. v6 använder en ny databas, så ställ in den igen efter en ny installation. Inom v6 använder du **Applikation → Databas → Säkerhetskopiera databasen** och **Återställ databasen** för att flytta inställningar mellan installationer.

### Kan UAVcast-Pro spela in video?

Ja, från och med v6.5.1. Den spelar in kamera 1 och 2 från flygkartan, eller automatiskt medan drönaren är armerad, tillsammans med en telemetrilogg. Se [Spela in flygningar och granska dem](https://docs.uavmatrix.com/sv/guides/recording-flight-review/).

### Var sparar UAVcast-Pro sina filer?

Under `/opt/uavcast-pro`: databasen `uavcast.db`, `logs/`, `recordings/` och `missions/`. Se [Tjänster och filer](https://docs.uavmatrix.com/sv/reference/services-and-files/).

### Jag har glömt administratörslösenordet.

Det finns ingen återställning av lösenord i webbgränssnittet. En annan administratör kan ta bort din användare under **Användare** och skapa den igen. Om du var den enda administratören kan du inte återställa själv: kontakta **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med de uppgifter som listas i [Glömt administratörslösenordet](https://docs.uavmatrix.com/sv/uavcast-pro/users/#forgot-the-admin-password).

### Var får jag hjälp?

Samla in loggarna enligt [Samla in loggar till support](https://docs.uavmatrix.com/sv/troubleshooting/collect-logs/) och skicka e-post till **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, eller fråga på [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/sv/troubleshooting/faq/
