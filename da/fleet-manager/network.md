# Netværk og VPN

> Slå organisationens private WireGuard-VPN til i Fleet Manager, forbind droner og jordstationers laptops, og administrér enhedstabellen.

Hver organisation kan have sit eget private VPN: et WireGuard-mesh-netværk mellem dine droner og dine jordstationer, styret af Fleet Manager. På netværket får hver enhed en fast `100.x.y.z`-adresse og kan nå de andre direkte, uanset om den er på 4G, Wi-Fi eller satellit, uden portvideresendelse eller offentlige IP-adresser.

Fleet Manager bruger dette netværk til at styre [stream-bindinger](https://docs.uavmatrix.com/da/fleet-manager/network/stream-bindings/): video og MAVLink fra en drone til de computere, hvor pilotene kører QGroundControl eller Mission Planner.

Alt dette ligger under **Netværk** (sidepanel **Flådestyring → Netværk**).

## Har jeg brug for VPN?

VPN er **valgfrit**: Fleet Manager viser og styrer droner uden det, over dronens egen krypterede forbindelse. Slå det til, når du vil have streams ud til jordstationerne.

| VPN anbefales | VPN er ikke nødvendig |
| --- | --- |
| Drone og jordstation på forskellige netværk (4G, fjerne lokaliteter) | Drone og jordstation på samme lokale Wi-Fi |
| Du vil have direkte streaming af video og telemetri | Du bruger en direkte USB- eller seriel telemetriforbindelse |
| Du har brug for krypterede forbindelser mellem lokaliteter | Du tester i et kontrolleret miljø |
| Du opererer på flere lokaliteter |  |

## Slå VPN til

Kun ejere og administratorer.

1. Åbn **Netværk**. Hvis VPN er slået fra, viser siden **Aktivér VPN-netværk** med det, det giver dig: sikre WireGuard-baserede forbindelser, streaming af video og telemetri med lav latens, og at det virker på ethvert netværk.
2. Vælg **Aktivér VPN-netværk**.

![Netværkssiden før VPN er slået til, med kortet Aktivér VPN-netværk for en organisation uden VPN](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Netværkssiden før VPN er slået til, med de tre fordele og knappen Aktivér VPN-netværk.*

Når VPN er slået til, viser siden fire tællere (**Enheder i alt**, **Online**, **UAV’er**, **Jordstationer**) og tre faner: **Enheder**, **Stream-bindinger** og **Indstillinger**.

![Netværkssiden, fanen Enheder med statustællere og en tabel over forbundne enheder](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Netværk → Enheder for en stor operatør: Enheder i alt 51, Online 39, UAV’er 44, Jordstationer 7 og tabellen Forbundne enheder.*

## Læg droner på VPN’et

Droner kræver aldrig en manuel kommando. Der er to måder:

- **Ved parring.** Hvis VPN er slået til, før du parrer, tilslutter trinnet **VPN-forbindelse** i guiden dronen. Se [Tilføj din første drone](https://docs.uavmatrix.com/da/fleet-manager/pair-uav/).
- **Send til drone.** For droner, der blev parret, før VPN blev slået til, viser kortet **Send til drone** på fanen **Enheder** alle droner, der ikke er på dit netværk. Vælg **Forbind** ved siden af en drone for at sende VPN-indstillingerne til den. Dronen skal være online.

Hvis en drone allerede er på et andet Tailscale-netværk, har den et mærke **Eksisterende VPN**. **Forbind** beder så om en bekræftelse (**Eksisterende VPN-forbindelse fundet**), og **Erstat og forbind** flytter den til organisationens netværk.

Dronen vises under **Forbundne enheder** med typen **UAV** og sin VPN-adresse, og UAV-siden får knappen **Åbn via VPN**.

## Læg jordstationer på VPN’et

Jordstationer tilslutter sig med én Tailscale-kommando fra **Forbind en enhed**. Følg [Tilslut en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

## Forbundne enheder

Tabellen viser alle enheder på netværket:

| Kolonne | Viser |
| --- | --- |
| **Status** | Online eller offline på VPN’et |
| **Enhed** | Navn og værtsnavn |
| **Type** | **UAV**, **GCS** eller **Ukendt**. Enheder af typen Ukendt har knappen **Konfigurer**. |
| **IP-adresse** | Enhedens VPN-adresse (`100.x.y.z`) |
| **Seneste check-in** | Hvornår enheden sidst blev set på netværket |

Vælg **Synkroniser** for at opdatere listen fra VPN-serveren. Hver rækkes handlingsmenu har:

- **Omdøb**: et læsbart navn, for eksempel “Feltlaptop – Team Nord”.
- **Skift type**: skift mellem **UAV**, **GCS** og **Ukendt**. For en UAV vælger du, hvilken parret drone det er.
- **Fjern enhed**: fjerner enheden fra netværket. For en drone beder Fleet Manager den om at forlade VPN’et, og dens stream-bindinger fjernes.

### Konfigurer en ukendt enhed

Nye jordstationer vises som **Ukendt**, og et banner tæller de enheder, der skal konfigureres. Vælg **Konfigurer**, og svar på **Hvilken type enhed er dette?**

- **Jordstation (GCS):** en computer, der kører QGroundControl, Mission Planner eller lignende. Den **modtager** video og telemetri og bliver tilgængelig for stream-bindinger.
- **Drone / UAV:** en drone med UAVcast-Pro. Vælg, hvilken parret drone det er, så du kan styre dens streaming.

Vælg **Fortsæt** og derefter **Afslut opsætning**.

## Fanen Indstillinger

**Farezone → Slet netværk** sletter permanent VPN-netværket, alle forbundne enheder, alle godkendelsesnøgler og alle stream-bindinger. Enhederne forsvinder fra netværket, og du skal forbinde hver jordstation og drone igen.

Sletning af netværket slår også VPN fra for organisationen, og UAV’er, der er online, får besked om at forlade VPN’et. Netværkssiden viser så igen **Aktivér VPN-netværk**, som opretter et nyt, tomt netværk. Der er ingen særskilt kontakt til at slå VPN fra: **Slet netværk** er den måde, det gøres på.

## Netværkskrav

| Enhed | Har brug for udgående |
| --- | --- |
| Drone (forbindelse til Fleet Manager) | HTTPS (TCP 443) til `fleet-manager.uavmatrix.com`, TCP 8883 til MQTT over TLS |
| Drone og jordstation (VPN) | HTTPS (TCP 443) til `vpn-connect.uavmatrix.com` samt UDP til WireGuard. Tailscale bruger UDP 41641 som standard. |

De fleste mobilnet- og kontornetværk tillader dette. Hvis enhederne forbinder til VPN’et, men ikke kan nå hinanden, se [VPN forbundet, men kan ikke nå dronen](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/).

Når to enheder ikke kan nå hinanden direkte over UDP, videresendes deres trafik via Tailscales offentlige DERP-relæservere over HTTPS (TCP 443). Trafikken forbliver krypteret fra ende til ende, men relæet giver ekstra forsinkelse, så tillad udgående UDP, hvor du kan.

Source: https://docs.uavmatrix.com/da/fleet-manager/network/
