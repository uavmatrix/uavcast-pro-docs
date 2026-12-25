# Ingen telemetri i QGroundControl eller Mission Planner

> Flycontrolleren er forbundet i UAVcast-Pro, men QGroundControl eller Mission Planner venter stadig? Tjek Aktivér telemetri, IP-adressen, UDP 14550 og VPN.

UAVcast-Pro viser flycontrolleren som **Forbundet**, men QGroundControl siger *Waiting for vehicle connection*, eller Mission Planner fejler med *No heartbeat packets received*. Dronen hører flycontrolleren, men telemetrien når bare ikke din jordstation.

Viser UAVcast-Pro selv **Intet heartbeat**, så ret det først: [Intet MAVLink-heartbeat](https://docs.uavmatrix.com/da/troubleshooting/no-mavlink-heartbeat/).

| Hvad du ser | Sandsynlig årsag | Start ved |
| --- | --- | --- |
| Dashboard: Jordstation Ingen opsat, eller Sender ikke | Ingen destination, eller Aktivér telemetri er slået fra | [Tjek 1](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Dashboard siger Sender, men jordstationen ser intet | Forkert IP, firewall, eller jordstationen lytter på en anden port | [Tjek 2](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Virkede på Wi-Fi, men intet over 4G | Destinationen er en lokal IP i stedet for VPN-IP’en | [Tjek 3](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Plejede at forbinde over TCP 5760, men holdt op efter en opdatering | TCP 5760 blev lukket i v6.5.0 | [Tjek 4](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetri vises, men kommandoer og tilstandsskift virker ikke | Kun visning er slået til for denne destination | [Tjek 5](https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/#check-5) |

## Tjek 1: Sendes telemetrien?

1. Åbn **Dashboard**, og læs rækken **Jordstation** i statuskortet.

   - **Ingen opsat**: der er ingen destination. Tilføj en i trin 2.
   - **Sender ikke**: der er en destination, men intet sendes ud.
   - **Sender til … · n pakker/s**: telemetrien forlader dronen. Gå til tjek 2.

2. Gå til **Jordstationer**. Tryk på **Tilføj destination**, hvis listen er tom.

3. På kortet for din computer slår du **Aktivér endpoint** og **Aktivér telemetri** til. Både video og telemetri er slået fra på en ny destination.

4. Indtast computerens IPv4-adresse i **Destinations-IP eller vært**, og lad **Telemetriport** stå på `14550`.

![Telemetri-sektionen i en destination med Aktivér telemetri slået til og Kun visning slået fra](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Jordstationer: en destination med Aktivér telemetri slået til.*

> **Ugyldige adresser springes over**
>
> UAVcast-Pro accepterer kun IPv4-adresser som `192.168.1.10`. Forsøger du at gemme et værtsnavn, får du *Indtast en gyldig IPv4-adresse, for eksempel 192.168.1.10.* En adresse, der mangler eller er ugyldig, udelades fra telemetriroutingen, og **Forbindelsestjek** på flycontrollersiden viser det.

## Tjek 2: Sørg for, at jordstationen lytter

UAVcast-Pro sender MAVLink over UDP til den adresse og port, du har angivet. Jordstationen skal lytte på den port.

- **QGroundControl** lytter på UDP 14550 som standard. Har du ændret **Telemetriport**, så tilføj en UDP-kommunikationsforbindelse på samme port under **Application Settings → Comm Links**.
- **Mission Planner**: vælg **UDP** i forbindelsesrullelisten øverst til højre, tryk på **Connect**, og accepter port `14550`.
- Kun ét program kan lytte på en port ad gangen. Luk MAVProxy, en ekstra QGroundControl eller et andet værktøj, der kan have 14550.
- Tillad indgående UDP 14550 i firewallen. Kommandoerne findes i [Ingen video, tjek 3](https://docs.uavmatrix.com/da/troubleshooting/no-video-in-gcs/#check-3).

## Tjek 3: Brug VPN-adressen over mobilnet

Over 4G kan dronen ikke nå en lokal adresse som `192.168.1.20`. Sæt din computers VPN-adresse (Fleet Manager-VPN, Tailscale eller ZeroTier) i **Destinations-IP eller vært**.

Fra computeren pinger du dronens VPN-adresse. Fejler pingen, er det VPN'et, der er problemet: se [VPN forbundet, men kan ikke nå dronen](https://docs.uavmatrix.com/da/troubleshooting/vpn-cant-reach-drone/).

## Tjek 4: TCP 5760 virker ikke længere

Siden v6.5.0 accepterer telemetriroutingen ikke TCP-forbindelser på port 5760, så kun de jordstationer, du tilføjer og slår til, får data. Forbandt du Mission Planner over TCP 5760 før, så tilføj din computer som destination, og forbind over UDP i stedet.

## Tjek 5: Kommandoer ignoreres

Viser telemetrien, men armering, tilstandsskift eller upload af missioner gør ingenting, så tjek **Kun visning** på destinationen. Kun visning blokerer alt, der ville ændre flyvetøjet (kommandoer, tilstandsskift samt skrivning af parametre og missioner), så jordstationen kun kan følge med. Det gælder fra UAVcast-Pro 6.5.3. På tidligere versioner blokerer Kun visning ikke skrivning af parametre. Nogle jordstationer viser advarsler i denne tilstand, fordi nogle af deres anmodninger ikke får svar.

## Stadig intet?

[Hent logfilerne](https://docs.uavmatrix.com/da/troubleshooting/collect-logs/) med **Mavlink-manager** valgt, og send dem til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nævn hvilken jordstation du bruger, og dens IP-adresse.

Relateret: [Jordstationer](https://docs.uavmatrix.com/da/uavcast-pro/ground-stations/) · [Porte og protokoller](https://docs.uavmatrix.com/da/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/da/troubleshooting/no-telemetry-in-gcs/
