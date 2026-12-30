# Stream til flere jordstationer

> Send telemetri og live video fra én drone til flere QGroundControl- eller Mission Planner-stationer med UAVcast-Pro, med observatører med kun visning.

Én drone, flere skærme: en pilot på Mission Planner, en nyttelastoperatør på QGroundControl og en supervisor, der følger med fra kontoret. UAVcast-Pro sender telemetri og video til hver destination, du tilføjer, og hver har sine egne kontakter.

## Sådan virker det

Hver post under **Jordstationer** er én destination: en IPv4-adresse plus en telemetriport og en videoport. UAVcast-Pro sender:

- MAVLink-telemetri over UDP til **Telemetriport** (standard 14550), når **Aktivér telemetri** er slået til,
- H.264-video over RTP/UDP til **Videoport** (standard 5600), når **Aktivér video** er slået til,
- slet ingenting, når **Aktivér endpoint** er slået fra.

Kommandoer fra alle destinationer når frem til flycontrolleren, medmindre destinationen er **Kun visning**.

## 1. Tilføj en destination pr. station

1. Åbn **Jordstationer**, og tryk på **Tilføj destination** én gang for hver station.
2. Giv hver et **Navn**, som du genkender i feltet, for eksempel *Pilot – Mission Planner* og *Nyttelast – QGC*.
3. Indtast hver computers IPv4-adresse i **Destinations-IP eller vært**. Over 4G bruger du VPN-adresser.
4. Slå **Aktivér telemetri** og **Aktivér video** til, hvor de er nødvendige. En station, der kun har brug for telemetri, sparer båndbredde, når video er slået fra.

![Siden Jordstationer med to destinationskort og knappen Tilføj destination](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Jordstationer med to destinationskort. Tilføj destination tilføjer ét kort pr. station.*

## 2. Gør observatører til kun visning

Til alle, der skal følge med men aldrig flyve, slår du **Kun visning** til på deres destination. Stationen modtager stadig live telemetri, men den kan ikke ændre noget på køretøjet: kommandoer, skift af flyvetilstand, armering, skrivning af parametre, skrivning af missionen og RC-overstyringer fra den bliver blokeret. Dette gælder fra UAVcast-Pro 6.5.3. I tidligere versioner blokerer Kun visning ikke skrivning af parametre. Jordstationssoftwaren kan vise advarsler i denne tilstand, fordi nogle af dens forespørgsler (for eksempel hentning af parametre eller missionen) ikke får svar.

> **To piloter, én drone**
>
> Uden Kun visning kan alle stationer styre dronen. Aftal, hvem der flyver, og gør alle andre stationer til kun visning.

## 3. To stationer på én computer

To programmer på én computer kan ikke lytte på samme port. Tilføj to destinationer med samme IP og forskellige porte, for eksempel:

| Destination | Telemetriport | Videoport |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Indstil derefter det andet program til at lytte på disse porte (i QGroundControl tilføjer du en UDP-kommunikationsforbindelse på 14551 og sætter UDP-videoporten til 5603).

Læg videoporte **3 fra hinanden** (5600, 5603, 5606 …). Hver destination bruger sin videoport, plus videoport + 1 til det andet kamera i [dobbelt stream](https://docs.uavmatrix.com/da/guides/dual-camera-rc-switching/) og videoport + 2 til [lyd](https://docs.uavmatrix.com/da/uavcast-pro/camera/audio/). Porte, der ligger tættere, kolliderer, så snart du slår dobbelt stream eller lyd til.

## 4. Hold øje med uplinket

Hver videodestination er en separat kopi af streamen. Tre videodestinationer på 1500 kbps kræver cirka 4,5 Mbit/s uplink fra dronen. Over 4G skal du kun sende video til de stationer, der har brug for den, eller sænke bitraten under **Kamera → Kameraindstillinger**. **Dashboard → Netværkstrafik** viser, hvad modemmet faktisk sender.

## 5. Tjek, at hver station får data

På **Dashboard** viser rækken **Jordstation** *Sender til n · x pakker/s*. **Forbindelsestjek** under **Flycontroller → Forbindelse** viser hver jordstationsudgang og alle destinationer, der er udeladt, fordi deres adresse er ugyldig.

## Med Fleet Manager

Med Fleet Manager forbinder du hver drone til MavCraft med dens Connect ID, uden VPN. Til QGroundControl eller Mission Planner opsætter du dronens egen VPN i UAVcast-Pro og tilføjer hver jordstation som destination med sine egne porte. Se [Forbind en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/).

Source: https://docs.uavmatrix.com/da/guides/multiple-ground-stations/
