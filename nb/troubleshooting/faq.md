# Ofte stilte spørsmål

> Korte svar om UAVcast-Pro-maskinvare, LTE-modemer, bakkestasjoner, porter, drift uten internett, lisens, oppdateringer, opptak og paring med Fleet Manager.

## Maskinvare og oppsett

### Trenger jeg et LTE-modem?

Nei. UAVcast-Pro fungerer over alle IP-forbindelser: 4G/LTE, Wi-Fi eller Ethernet. Et modem er det som lar deg fly utenfor Wi-Fi-rekkevidde. Mange piloter tester på Wi-Fi og bytter til modemet før flyging med **Nettverk → Nettverksprioritet → Modemprioritet (utendørsmodus)**.

### Hvilke datamaskiner kan kjøre UAVcast-Pro?

Alle 64-bit Linux-kort eller PC-er med arm64 eller amd64 som kjører Raspberry Pi OS, Debian eller Ubuntu: Raspberry Pi Zero 2 W, 3, 4 og 5, NVIDIA Jetson, Orange Pi og x86-minimaskiner. En Raspberry Pi 4 eller 5 er det komfortable valget for video. Se [Støttet maskinvare](https://docs.uavmatrix.com/nb/reference/supported-hardware/).

### Hvilke flykontrollere støttes?

Alle flykontrollere som snakker MAVLink over USB eller en TELEM-port: ArduPilot (Copter, Plane, Rover, VTOL og de andre fartøystypene) og PX4, på Pixhawk- og Cube-kort, Matek og lignende. Telemetri, video og ruting til bakkestasjoner fungerer med alle disse. Knappene for flymodus i Flykart og i Fleet Manager bruker ArduPilots modusnavn. Med PX4 bytter du modus fra bakkestasjonen.

### Kan jeg koble til over flykontrollerens USB-port?

Ja, og det er det enkleste alternativet: koble den til og la **Port** stå på **Automatisk**. Bruk en kort kabel som overfører data. Se [Ingen MAVLink-heartbeat](https://docs.uavmatrix.com/nb/troubleshooting/no-mavlink-heartbeat/) hvis den ikke blir funnet.

## Bakkestasjoner og nettverk

### Hvilke bakkestasjoner fungerer?

All programvare som tar imot MAVLink over UDP, også QGroundControl, Mission Planner og MAVProxy. Video er H.264 over RTP/UDP, og det spiller QGroundControl og Mission Planner direkte. GStreamer og VLC fungerer også: se [Bakkestasjoner og video](https://docs.uavmatrix.com/nb/uavcast-pro/ground-stations/).

### Kan flere bakkestasjoner se samtidig?

Ja. Legg til ett mål per datamaskin under **Bakkestasjoner**, hver med egne brytere for video og telemetri. Bruk **Kun lesing** for stasjoner som bare skal se på. Se [Strøm til flere bakkestasjoner](https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/).

### Hvilke porter bruker UAVcast-Pro?

Som standard går telemetri til UDP **14550** og video til UDP **5600** på hver bakkestasjon. Et andre kamera bruker videoporten + 1, og lyd bruker videoporten + 2. Nettgrensesnittet ligger på port **80**. Hele listen står i [Porter og protokoller](https://docs.uavmatrix.com/nb/reference/ports-and-protocols/).

### Trenger jeg portvideresending på ruteren?

Nei. Over 4G setter du dronen og bakkestasjonen på samme VPN: VPN-en i Fleet Manager (inkludert i lisensen din), eller ditt eget Tailscale- eller ZeroTier-nettverk. Dronen sender telemetri og video til bakkestasjonens VPN-adresse. Se [Fly utenfor synsrekkevidde over 4G](https://docs.uavmatrix.com/nb/guides/bvlos-4g/).

### Kan jeg fortsatt koble til over TCP 5760?

Nei. Fra v6.5.0 er TCP 5760 stengt, så bare bakkestasjonene du legger til, får data. Legg til datamaskinen din som mål og bruk UDP.

### Fungerer det uten internett?

Ja. Forbindelsen til flykontrolleren, telemetrien og videoen starter når strømmen slås på, uten å vente på internett, så et lokalt Wi-Fi-nettverk eller radiolink fungerer. Aktivering av lisensen krever internett én gang. Etter det sperrer ikke en mislykket lisenssjekk på grunn av en tapt forbindelse enheten.

## Lisens og konto

> Du trenger en UAVcast-Pro-lisens for å aktivere dronen. Kjøp en i UAVmatrix-butikken.
>
> [Kjøp UAVcast-Pro](https://uavmatrix.com/nb/checkout) · [Se planer og priser](https://uavmatrix.com/nb/products)

### Lisensen min aktiveres ikke. Hva nå?

Se [Lisensen aktiveres ikke](https://docs.uavmatrix.com/nb/troubleshooting/license-activation-failed/). De vanligste årsakene er en feilskrevet nøkkel, ingen ledig enhetsplass, eller ingen internett på enheten.

### Hva skjer når lisensen utløper?

UAVcast-Pro er låst: nettgrensesnittet åpner bare **App**, og telemetri, video og de andre tjenestene stopper til du fornyer. Forny i butikken før utløpsdatoen, og valider nøkkelen på dronen. Se [Når en lisens utløper](https://docs.uavmatrix.com/nb/get-started/license-activation/#when-a-license-expires).

### Er Fleet Manager inkludert i lisensen min?

Ja. Fleet Manager, inkludert VPN-en, følger med UAVcast-Pro-lisensen din uten ekstra kostnad.

### Jeg byttet SD-kort. Trenger jeg en ny lisens?

Nei, men enheten regnes som ny og tar en plass. Avregistrer den gamle oppføringen under **App → Lisensbehandler → Aktiverte enheter**.

### Er Fleet Manager et eget produkt?

Fleet Manager er UAVmatrix sitt nettbaserte dashbord for å styre mange droner, på [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Det følger med UAVcast-Pro-lisensen din. Du logger inn med uavmatrix.com-kontoen din, og hver drone du parer må ha en aktiv UAVcast-Pro-lisens som eies av et medlem av organisasjonen din. Se [Fleet Manager](https://docs.uavmatrix.com/nb/fleet-manager/).

### Hvordan parer jeg en drone med Fleet Manager?

I UAVcast-Pro åpner du **Flåtestyring** og trykker på **Koble til Fleet Manager**. Skriv inn den 8-sifrede koden i Fleet Manager under **Flåte → Par enhet** innen 5 minutter. Se [Par din første UAV](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/), og hvis det mislykkes, [Paringskoden er ugyldig eller utløpt](https://docs.uavmatrix.com/nb/troubleshooting/pairing-code-invalid/).

## Oppdateringer og data

### Hvordan oppdaterer jeg UAVcast-Pro?

Gå til **App → Oppdater applikasjon**, velg en versjon under **Velg versjon å oppdatere til** og trykk på **Oppdater nå**. Hvis kortet viser **Venter på omstart**, trykker du på **Start på nytt nå**. Du kan også kjøre installasjonsprogrammet på nytt.

### Kan jeg importere innstillinger fra v4 eller v5?

Nei. v6 bruker en ny database, så du må sette opp på nytt etter en ny installasjon. Innen v6 bruker du **App → Database → Sikkerhetskopier database** og **Gjenopprett database** for å flytte innstillinger mellom installasjoner.

### Kan UAVcast-Pro ta opp video?

Ja, fra v6.5.1. Den tar opp kamera 1 og 2 fra flykartet, eller automatisk mens dronen er armert, sammen med en telemetrilogg. Se [Ta opp flyvninger og gå gjennom dem](https://docs.uavmatrix.com/nb/guides/recording-flight-review/).

### Hvor lagrer UAVcast-Pro filene sine?

Under `/opt/uavcast-pro`: databasen `uavcast.db`, `logs/`, `recordings/` og `missions/`. Se [Tjenester og filer](https://docs.uavmatrix.com/nb/reference/services-and-files/).

### Jeg har glemt admin-passordet.

Det finnes ingen tilbakestilling av passord i nettgrensesnittet. En annen administrator kan slette brukeren din under **Brukere** og opprette den på nytt. Hvis du var den eneste administratoren, er ikke gjenoppretting selvbetjent: kontakt **[support@uavmatrix.com](mailto:support@uavmatrix.com)** med opplysningene som står under [Glemt admin-passordet](https://docs.uavmatrix.com/nb/uavcast-pro/users/#forgot-the-admin-password).

### Hvor får jeg hjelp?

Samle loggene som beskrevet i [Samle logger til support](https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/), og send e-post til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, eller spør i [UAVmatrix Discord](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/nb/troubleshooting/faq/
