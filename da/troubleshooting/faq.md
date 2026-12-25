# Ofte stillede spørgsmål

> Korte svar om UAVcast-Pro-hardware, LTE-modemer, jordstationer, porte, brug uden internet, licens, opdateringer, optagelse og parring med Fleet Manager.

## Hardware og opsætning

### Har jeg brug for et LTE-modem?

Nej. UAVcast-Pro virker over alle IP-forbindelser: 4G/LTE, Wi-Fi eller Ethernet. Et modem er det, der gør det muligt at flyve uden for Wi-Fi-rækkevidde. Mange tester på Wi-Fi først og skifter til modemmet før flyvningen med **Netværk → Netværksprioritet → Modemprioritet (udendørstilstand)**.

### Hvilke computere kan køre UAVcast-Pro?

Ethvert 64-bit Linux-board eller pc på arm64 eller amd64 med Raspberry Pi OS, Debian eller Ubuntu: Raspberry Pi Zero 2 W, 3, 4 og 5, NVIDIA Jetson, Orange Pi og x86-minipc'er. En Raspberry Pi 4 eller 5 er det komfortable valg til video. Se [Understøttet hardware](https://docs.uavmatrix.com/da/reference/supported-hardware/).

### Hvilke flycontrollere understøttes?

Enhver flycontroller, der taler MAVLink over USB eller en TELEM-port: ArduPilot (Copter, Plane, Rover, VTOL og de øvrige køretøjstyper) og PX4, på Pixhawk- og Cube-familiens boards, Matek og lignende. Telemetri, video og routing til jordstationer virker med alle dem. Flyvetilstandsknapperne i flykortet og i Fleet Manager bruger ArduPilots tilstandsnavne. Med PX4 skifter du tilstand fra din jordstation.

### Kan jeg forbinde over flycontrollerens USB-port?

Ja, og det er den enkleste løsning: sæt den i og lad **Port** stå på **Automatisk**. Brug et kort kabel, der kan overføre data. Se [Intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/), hvis den ikke bliver fundet.

## Jordstationer og netværk

### Hvilke jordstationer virker?

Al software, der tager MAVLink over UDP, herunder QGroundControl, Mission Planner og MAVProxy. Video er H.264 over RTP/UDP, som QGroundControl og Mission Planner afspiller direkte. GStreamer og VLC virker også: se [Jordstationer og video](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/).

### Kan flere jordstationer følge med samtidig?

Ja. Tilføj én destination pr. computer under **Jordstationer**, hver med sin egen kontakt til video og telemetri. Brug **Kun visning** til stationer, der kun skal følge med. Se [Stream til flere jordstationer](https://docs.uavmatrix.com/da/guides/multiple-ground-stations/).

### Hvilke porte bruger UAVcast-Pro?

Som standard sendes telemetri til UDP **14550** og video til UDP **5600** på hver jordstation; et andet kamera bruger videoporten + 1, og lyd bruger videoporten + 2. Webgrænsefladen ligger på port **80**. Den fulde liste findes i [Porte og protokoller](https://docs.uavmatrix.com/da/reference/ports-and-protocols/).

### Har jeg brug for portvideresendelse på min router?

Nej. Over 4G sætter du dronen og jordstationen på samme VPN: Fleet Manager-VPN'et (inkluderet i din licens) eller dit eget Tailscale- eller ZeroTier-netværk. Dronen sender telemetri og video til jordstationens VPN-adresse. Se [Flyvning uden for synsvidde over 4G](https://docs.uavmatrix.com/da/guides/bvlos-4g/).

### Kan jeg stadig forbinde over TCP 5760?

Nej. Siden v6.5.0 er TCP 5760 lukket, så kun de jordstationer, du tilføjer, får data. Tilføj din computer som destination, og brug UDP.

### Virker det uden internet?

Ja. Forbindelsen til flycontrolleren, telemetrien og videoen starter ved opstart uden at vente på internet, så et lokalt Wi-Fi-netværk eller en radioforbindelse virker. Aktivering af licensen kræver internet én gang. Bagefter deaktiverer et mislykket licenstjek på grund af en tabt forbindelse ikke enheden.

## Licens og konto

> Du skal bruge en UAVcast-Pro-licens for at aktivere dronen. Køb en i UAVmatrix-butikken.
>
> [Køb UAVcast-Pro](https://uavmatrix.com/da/checkout) · [Se planer og priser](https://uavmatrix.com/da/products)

### Min licens aktiveres ikke. Hvad nu?

Se [Licens aktiveres ikke](https://docs.uavmatrix.com/da/troubleshooting/license-activation-failed/). De typiske årsager er en forkert skrevet nøgle, ingen ledig enhedsplads eller intet internet på enheden.

### Hvad sker der, når min licens udløber?

UAVcast-Pro er låst: webgrænsefladen åbner kun **Applikation**, og telemetri, video og de andre tjenester stopper, indtil du fornyer. Forny i butikken før udløbsdatoen, og valider derefter nøglen på dronen. Se [Når en licens udløber](https://docs.uavmatrix.com/da/get-started/license-activation/#when-a-license-expires).

### Er Fleet Manager inkluderet i min licens?

Ja. Fleet Manager, inklusive dets VPN, er inkluderet i din UAVcast-Pro-licens uden ekstra omkostninger.

### Jeg har skiftet SD-kortet. Skal jeg have en ny licens?

Nej, men enheden tæller som ny og tager en plads. Afregistrér den gamle post under **Applikation → Licensadministration → Aktiverede enheder**.

### Er Fleet Manager et separat produkt?

Fleet Manager er UAVmatrix’ webdashboard til at styre mange droner på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Det er inkluderet i din UAVcast-Pro-licens. Du logger ind med din uavmatrix.com-konto, og hver drone, du parrer, kræver en aktiv UAVcast-Pro-licens, der ejes af et medlem af din organisation. Se [Fleet Manager](https://docs.uavmatrix.com/da/fleet-manager/).

### Hvordan parrer jeg en drone med Fleet Manager?

I UAVcast-Pro åbner du **Flådestyring** og trykker på **Forbind til Fleet Manager**. Indtast den 8-cifrede kode i Fleet Manager under **Flåde → Par enhed** inden for 5 minutter. Se [Par din første UAV](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/), og hvis det mislykkes, [Parringskode ugyldig eller udløbet](https://docs.uavmatrix.com/da/troubleshooting/pairing-code-invalid/).

## Opdateringer og data

### Hvordan opdaterer jeg UAVcast-Pro?

Gå til **Applikation → Opdater applikation**, vælg en version under **Vælg version til opdatering**, og tryk på **Opdater nu**. Viser kortet **Afventer genstart**, trykker du på **Genstart nu**. Du kan også køre installationsprogrammet igen.

### Kan jeg importere indstillinger fra v4 eller v5?

Nej. v6 bruger en ny database, så du skal opsætte den igen efter en frisk installation. Inden for v6 bruger du **Applikation → Database → Sikkerhedskopiér database** og **Gendan database** til at flytte indstillinger mellem installationer.

### Kan UAVcast-Pro optage video?

Ja, siden v6.5.1. Den optager kamera 1 og 2 fra flykortet, eller automatisk mens dronen er armeret, sammen med en telemetrilog. Se [Optag flyvninger, og gennemgå dem](https://docs.uavmatrix.com/da/guides/recording-flight-review/).

### Hvor gemmer UAVcast-Pro sine filer?

Under `/opt/uavcast-pro`: databasen `uavcast.db`, `logs/`, `recordings/` og `missions/`. Se [Tjenester og filer](https://docs.uavmatrix.com/da/reference/services-and-files/).

### Jeg har glemt adgangskoden til administratoren.

Der er ingen nulstilling af adgangskode i webgrænsefladen. En anden administrator kan slette din bruger under **Brugere** og oprette den igen. Var du den eneste administrator, er gendannelse ikke selvbetjening: kontakt **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med de oplysninger, der er listet under [Glemt adgangskoden til administratoren](https://docs.uavmatrix.com/da/uavcast-pro/users/#forgot-the-admin-password).

### Hvor får jeg hjælp?

Indsaml logfilerne som beskrevet i [Indsaml logfiler til support](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/), og skriv til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, eller spørg på [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/da/troubleshooting/faq/
