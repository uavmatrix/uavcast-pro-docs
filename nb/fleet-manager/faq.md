# Vanlige spørsmål om Fleet Manager

> Svar på vanlige spørsmål om Fleet Manager: grenser for droner, lisenser, VPN, bakkestasjoner, ArduPilot og PX4, datalagring og flytting av droner.

### Hva trenger jeg for å bruke Fleet Manager?

En UAVmatrix-konto, og droner med UAVcast-Pro og en aktivert lisens. Lisensen til hver drone må eies av et medlem av organisasjonen din. Se [Lisenser og plasser](https://docs.uavmatrix.com/nb/fleet-manager/licenses/).

### Koster Fleet Manager noe ekstra?

Nei. Fleet Manager er inkludert i UAVcast-Pro-lisensen din. Det finnes ikke noe eget abonnement, og teammedlemmer er gratis.

### Hvor mange droner kan jeg styre?

Fleet Manager setter selv ingen grense. Hver drone trenger sin egen aktivering av UAVcast-Pro, så antallet droner følger lisensene og enhetsplassene du eier.

### Trenger teammedlemmer en lisens?

Nei. Inviter så mange administratorer og observatører du trenger. Se [Inviter teamet ditt](https://docs.uavmatrix.com/nb/fleet-manager/team/).

### Hvilke roller finnes?

**Eier**, **Administrator** og **Observatør**. Det finnes ingen rolle som «Medlem». Se [Roller og tillatelser](https://docs.uavmatrix.com/nb/fleet-manager/team/roles-and-permissions/).

### Hvor kommer paringskoden fra?

Fra dronen. I UAVcast-Pro åpner du **Flåtestyring → Koble til Fleet Manager**. Der vises en 8-sifret kode som gjelder i 5 minutter. Du skriver inn koden i Fleet Manager under **Flåte → Par enhet**. Se [Legg til den første dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).

### Fungerer Fleet Manager over 4G/LTE?

Ja. Dronen kobler seg utover til Fleet Manager på TCP 8883, så den fungerer bak mobiloperatørens NAT uten offentlig IP-adresse. Mobiloperatøren må ikke blokkere port 8883.

### Trenger jeg en VPN?

Nei. Fleet Manager kjører ikke lenger sin egen VPN. Den viser, kartlegger og styrer droner over deres egen krypterte forbindelse, uten noe å sette opp. For å fly fra MavCraft kobler du deg til over dronens direkte forbindelse, som ikke krever VPN. Bare QGroundControl og Mission Planner trenger et nettverk til dronen, og for det bruker du dronens egen Tailscale- eller ZeroTier-VPN. Se [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

### Kan én bakkestasjon motta flere droner?

Ja. I MavCraft kobler du til hver drone med Connect ID-en. For QGroundControl eller Mission Planner over din egen VPN legger du til et mål i UAVcast-Pro for hver drone, hver med egne porter. Se [Send til flere bakkestasjoner](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/).

### Kan jeg bruke mitt eget ZeroTier- eller Tailscale-nettverk?

Ja. Sett opp Tailscale eller ZeroTier i UAVcast-Pro, så lar Fleet Manager det være i fred. Paringen har ikke lenger et VPN-trinn, og Fleet Manager kjører ikke lenger sitt eget VPN, så ditt eget nettverk er måten QGroundControl eller Mission Planner når dronen på.

### Fungerer det med ArduPilot og PX4?

Fleet Manager fungerer med alle MAVLink-flykontrollere som UAVcast-Pro snakker med, ArduPilot eller PX4. Kart, telemetri, status og terminal er like. Flymoduskontrollene bruker ArduPilot-modusene for Copter, Plane, Rover og Sub, og kommandolisten for oppdrag følger ArduPilot-navnene. På PX4 bytter du moduser og planlegger oppdrag fra bakkestasjonen.

### Kan jeg fly en drone bare fra Fleet Manager?

Fleet Manager kan bytte moduser, armere, og starte, pause og stoppe oppdrag. Den er ikke laget for manuell styring med spaker. Ha alltid en pilot med bakkestasjon eller RC-sender i kontroll, og følg lokale regler.

### Hvor lenge beholdes flyhistorikken?

Opptil 1 år som standard. Eiere og administratorer kan korte ned til 7, 14, 30, 60 eller 90 dager, eller 6 måneder. Se [Flyhistorikk](https://docs.uavmatrix.com/nb/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Kan jeg eksportere flylogger?

Ikke i dag. Fleet Manager spiller av flyvninger på kartet, men eksporterer ingen filer og lagrer ikke `.tlog`, DataFlash eller video.

### Sender Fleet Manager varsler på e-post?

Ikke ennå. Status vises fortløpende på kartet, i flåtelisten og på sidene for droner. Se [Statusindikatorer og varsler](https://docs.uavmatrix.com/nb/fleet-manager/alerts-and-status/).

### Hva skjer når en drone mister forbindelsen?

Etter 20 sekunder uten data vises den som **FRAKOBLET**, og den kobler seg til igjen av seg selv når forbindelsen kommer tilbake. Flykontrollerens egne failsafe-funksjoner avgjør hva flyet gjør. Fleet Manager sender ingen kommando ved tap av forbindelse.

### Hvordan flytter jeg en drone til en annen organisasjon?

Fjern den fra den nåværende organisasjonen (dette sletter historikken der), og par den deretter inn i den nye. Se [Fjern eller overfør en drone](https://docs.uavmatrix.com/nb/fleet-manager/fleet/remove-or-transfer/).

### Jeg kjøpte lisenser med en annen e-post. Hva nå?

Inviter den e-postadressen til organisasjonen, eller be support legge den til som ekstra lisens-e-post på kontoen din. Se [Lisenser kjøpt med en annen e-post](https://docs.uavmatrix.com/nb/fleet-manager/licenses/#licenses-bought-with-another-email).

### Finnes det en mobilapp?

Det finnes en mobilvennlig [enkel visning](https://docs.uavmatrix.com/nb/fleet-manager/lite-view/) i nettleseren.

### Er dataene mine trygge?

Hver drone har sitt eget TLS-klientsertifikat, snakker med Fleet Manager over sin egen krypterte forbindelse, og roller håndheves på serveren. Se [Sikkerhet og personvern](https://docs.uavmatrix.com/nb/fleet-manager/security/).

Source: https://docs.uavmatrix.com/nb/fleet-manager/faq/
