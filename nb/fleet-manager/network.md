# Nettverk og VPN

> Aktiver organisasjonens private WireGuard-VPN i Fleet Manager, koble til droner og bærbare bakkestasjoner, og administrer enhetstabellen.

Hver organisasjon kan ha sitt eget private VPN: et WireGuard-nett mellom dronene og bakkestasjonene dine, drevet av Fleet Manager. På nettet får hver enhet en fast `100.x.y.z`-adresse og kan nå de andre direkte, enten den er på 4G, Wi-Fi eller satellitt, uten portvideresending eller offentlige IP-adresser.

Fleet Manager bruker dette nettet til å sende [strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/): video og MAVLink fra en drone til de bærbare maskinene der pilotene kjører QGroundControl eller Mission Planner.

Alt dette ligger under **Nettverk** (sidemenyen **Flåtestyring → Nettverk**).

## Når trenger jeg VPN?

VPN er **valgfritt**: Fleet Manager viser, kartlegger og styrer droner uten det, over dronens egen krypterte forbindelse. Slå det på når du vil at strømmer skal nå bakkestasjoner.

| VPN anbefales | VPN er ikke nødvendig |
| --- | --- |
| Drone og bakkestasjon er på ulike nettverk (4G, eksterne steder) | Drone og bakkestasjon er på samme lokale Wi-Fi |
| Du vil ha direkte strømming av video og telemetri | Du bruker en direkte USB- eller seriell telemetriforbindelse |
| Du trenger kryptert forbindelse mellom steder | Du tester i et kontrollert miljø |
| Du opererer på flere steder |  |

## Aktiver VPN

Bare eiere og administratorer.

1. Åpne **Nettverk**. Hvis VPN er av, viser siden **Aktiver VPN-nettverk** med det det gir deg: sikre WireGuard-baserte forbindelser, strømming av video og telemetri med lav forsinkelse, og drift på alle nettverk.
2. Velg **Aktiver VPN-nettverk**.

![Nettverkssiden med kortet Aktiver VPN-nettverk for en organisasjon uten VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Nettverkssiden før VPN er aktivert, med de tre fordelene og knappen Aktiver VPN-nettverk.*

Når VPN er på, viser siden fire tellere (**Enheter totalt**, **Tilkoblet**, **Droner**, **Bakkestasjoner**) og tre faner: **Enheter**, **Strømbindinger** og **Innstillinger**.

![Nettverkssiden, fanen Enheter, med statustellere og en tabell over tilkoblede enheter](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Nettverk → Enheter for en stor operatør: Enheter totalt 51, Tilkoblet 39, Droner 44, Bakkestasjoner 7, og tabellen Tilkoblede enheter.*

## Sett droner på VPN-en

Droner trenger aldri en manuell kommando. Det finnes to måter:

- **Ved paring.** Hvis VPN er aktivert før du parer, legger trinnet **VPN-tilkobling** i veiviseren dronen til. Se [Legg til den første dronen](https://docs.uavmatrix.com/nb/fleet-manager/pair-uav/).
- **Send til drone.** For droner som ble paret før VPN ble slått på, lister kortet **Send til drone** på fanen **Enheter** alle droner som ikke er på nettverket ditt. Velg **Koble til** ved siden av en drone for å sende den VPN-innstillingene. Dronen må være tilkoblet.

Hvis en drone allerede er på et annet Tailscale-nettverk, har den et merke **Eksisterende VPN**. **Koble til** ber deg da bekrefte (**Fant en eksisterende VPN-tilkobling**), og **Erstatt og koble til** flytter den over til organisasjonens nettverk.

Dronen vises under **Tilkoblede enheter** med typen **UAV** og VPN-adressen sin, og dronesiden får knappen **Åpne via VPN**.

## Sett bakkestasjoner på VPN-en

Bakkestasjoner blir med med én Tailscale-kommando fra **Koble til en enhet**. Følg [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/).

## Tilkoblede enheter

Tabellen lister alle enheter på nettverket:

| Kolonne | Viser |
| --- | --- |
| **Status** | Tilkoblet eller frakoblet på VPN-en |
| **Enhet** | Navn og vertsnavn |
| **Type** | **UAV**, **GCS** eller **Ukjent**. Ukjente enheter har en knapp **Konfigurer**. |
| **IP-adresse** | Enhetens VPN-adresse (`100.x.y.z`) |
| **Siste innsjekking** | Når enheten sist ble sett på nettverket |

Velg **Synkroniser** for å oppdatere listen fra VPN-serveren. Handlingsmenyen på hver rad har:

- **Gi nytt navn**: et lesbart navn, for eksempel «Feltlaptop, Team Nord».
- **Endre type**: bytt mellom **UAV**, **GCS** og **Ukjent**. For en UAV velger du hvilken paret drone det er.
- **Fjern enhet**: tar enheten av nettverket. For en drone ber Fleet Manager den forlate VPN-en, og strømbindingene fjernes.

### Konfigurer en ukjent enhet

Nye bakkestasjoner dukker opp som **Ukjent**, og et banner teller enhetene som må konfigureres. Velg **Konfigurer** og svar på **Hva slags enhet er dette?**

- **Bakkestasjon (GCS):** en datamaskin som kjører QGroundControl, Mission Planner eller lignende. Den vil **motta** video og telemetri, og blir tilgjengelig for strømbindinger.
- **Drone / UAV:** en drone med UAVcast-Pro. Velg hvilken paret drone det er, slik at du kan administrere strømmingen.

Velg **Fortsett**, og deretter **Fullfør oppsettet**.

## Innstillinger-fanen

**Faresone → Slett nettverket** sletter VPN-nettverket, alle tilkoblede enheter, alle autentiseringsnøkler og alle strømbindinger permanent. Enhetene faller av nettverket, og du må koble til hver bakkestasjon og drone på nytt.

Å slette nettverket slår også av VPN for organisasjonen, og tilkoblede droner får beskjed om å forlate VPN-en. Nettverkssiden viser da **Aktiver VPN-nettverk** igjen, som lager et nytt, tomt nettverk. Det finnes ingen egen bryter for å slå av VPN: **Slett nettverket** er måten å gjøre det på.

## Nettverkskrav

| Enhet | Trenger utgående |
| --- | --- |
| Drone (tilkobling til Fleet Manager) | HTTPS (TCP 443) til `fleet-manager.uavmatrix.com`, TCP 8883 for MQTT over TLS |
| Drone og bakkestasjon (VPN) | HTTPS (TCP 443) til `vpn-connect.uavmatrix.com`, pluss UDP for WireGuard. Tailscale bruker UDP 41641 som standard. |

De fleste mobilnett og kontornett tillater dette. Hvis enhetene blir med i VPN-en, men ikke finner hverandre, se [VPN tilkoblet, men kan ikke nå dronen](https://docs.uavmatrix.com/nb/troubleshooting/vpn-cant-reach-drone/).

Når to enheter ikke kan nå hverandre direkte over UDP, sendes trafikken deres via Tailscales offentlige DERP-reléservere over HTTPS (TCP 443). Den forblir ende-til-ende-kryptert, men reléet gir forsinkelse, så tillat utgående UDP der du kan.

Source: https://docs.uavmatrix.com/nb/fleet-manager/network/
