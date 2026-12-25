# Send til flere bakkestasjoner

> Send telemetri og direkte video fra én drone til flere QGroundControl- eller Mission Planner-stasjoner med UAVcast-Pro, med observatører som kun kan lese.

Én drone, flere skjermer: en pilot på Mission Planner, en nyttelastoperatør på QGroundControl, og en veileder som følger med fra kontoret. UAVcast-Pro sender telemetri og video til alle mål du legger til, hver med sine egne brytere.

## Slik fungerer det

Hver oppføring under **Bakkestasjoner** er ett mål: en IPv4-adresse pluss en telemetriport og en videoport. UAVcast-Pro sender:

- MAVLink-telemetri over UDP til **Telemetriport** (standard 14550) når **Aktiver telemetri** er på,
- H.264-video over RTP/UDP til **Videoport** (standard 5600) når **Aktiver video** er på,
- ingenting i det hele tatt når **Aktiver endepunkt** er av.

Kommandoer fra alle mål når flykontrolleren, med mindre målet er satt til **Kun lesing**.

## 1. Legg til ett mål per stasjon

1. Åpne **Bakkestasjoner** og trykk på **Legg til mål** én gang for hver stasjon.
2. Gi hver et **Navn** du kjenner igjen i feltet, for eksempel *Pilot – Mission Planner* og *Nyttelast – QGC*.
3. Skriv inn hver datamaskins IPv4-adresse i **Mål-IP eller vert**. Over 4G bruker du VPN-adresser.
4. Slå på **Aktiver telemetri** og **Aktiver video** der det trengs. En stasjon som bare trenger telemetri, sparer båndbredde når video er av.

![Siden Bakkestasjoner med to målkort og knappen Legg til mål](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Bakkestasjoner med to målkort. Legg til mål legger til ett kort per stasjon.*

## 2. Gjør observatørene til kun lesing

For alle som skal følge med, men aldri fly, slår du på **Kun lesing** på målet deres. Stasjonen mottar fortsatt direkte telemetri, men kan ikke endre noe på dronen: kommandoer, moduskifter, armering, parameterskriving, oppdragsskriving og RC-overstyringer fra den blokkeres. Dette gjelder fra UAVcast-Pro 6.5.3. På tidligere versjoner blokkerer ikke Kun lesing parameterskriving. Programvaren på bakkestasjonen kan vise advarsler i denne modusen, fordi noen av forespørslene den sender (for eksempel nedlasting av parametere eller oppdraget) står ubesvart.

> **To piloter, én drone**
>
> Uten Kun lesing kan alle stasjoner styre dronen. Bli enige om hvem som flyr, og gjør alle de andre stasjonene til kun lesing.

## 3. To stasjoner på én datamaskin

To programmer på én datamaskin kan ikke lytte på samme port. Legg til to mål med samme IP og ulike porter, for eksempel:

| Mål | Telemetriport | Videoport |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Still så det andre programmet til å lytte på disse portene. I QGroundControl legger du til en UDP-forbindelse på 14551 og setter video-UDP-porten til 5603.

Legg videoportene **3 fra hverandre** (5600, 5603, 5606 …). Hvert mål bruker sin videoport, pluss videoport + 1 for det andre kameraet i [dobbel strøm](https://docs.uavmatrix.com/nb/guides/dual-camera-rc-switching/) og videoport + 2 for [lyd](https://docs.uavmatrix.com/nb/uavcast-pro/camera/audio/). Porter som ligger tettere, kolliderer så snart du slår på dobbel strøm eller lyd.

## 4. Ha kontroll på opplinken

Hvert videomål er en egen kopi av strømmen. Tre videomål på 1500 kbps trenger omtrent 4,5 Mbit/s opplink fra dronen. Over 4G sender du video bare til stasjonene som trenger det, eller senker bitraten under **Kamera → Kamerainnstillinger**. **Dashbord → Nettverkstrafikk** viser hva modemet faktisk sender.

## 5. Sjekk at hver stasjon får data

På **Dashbord** viser raden **Bakkestasjon** *Sender til n · x pakker/s*. **Tilkoblingssjekk** under **Flykontroller → Tilkobling** lister opp hver utgang til en bakkestasjon, og alle mål som er utelatt fordi adressen er ugyldig.

## Med Fleet Manager

I Fleet Manager blir bakkestasjonene med i VPN-en til organisasjonen, og du kobler dem til droner med **Strømbindinger** på siden **Nettverk**. Hver ekstra drone som er bundet til samme bakkestasjon, får sin egen blokk med porter. Se [Strømbindinger](https://docs.uavmatrix.com/nb/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/nb/guides/multiple-ground-stations/
