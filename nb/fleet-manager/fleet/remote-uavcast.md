# Åpne UAVcast-Pro eksternt

> Nå innstillingene til en drones UAVcast-Pro hvor som helst via Fleet Manager, enten via den innebygde proxyen uten VPN eller direkte over organisasjonens VPN.

Du kan endre en drones innstillinger i UAVcast-Pro (kamera, modem, bakkestasjoner og så videre) uten å være på samme nettverk som dronen. På [dronesiden](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/) har kortet **UAVcast-applikasjonen** to knapper:

| Knapp | Slik kobles det til | Bruk den til |
| --- | --- | --- |
| **Åpne via proxy** | Gjennom den krypterte forbindelsen fra Fleet Manager til dronen. Fungerer for alle tilkoblede droner, uten VPN. | Endringer i konfigurasjon og enkel administrasjon. |
| **Åpne via VPN** | Åpner `http://<drone VPN address>` direkte. Vises bare når dronen er på organisasjonens VPN, og datamaskinen din må også være på VPN-en. | Alt, inkludert det live flykartet og telemetrien. |

Proxyen er for eiere og administratorer. Fleet Manager avviser den for observatører med **Tilgang nektet. Bare administratorer kan åpne UAVcast eksternt.**

## Åpne via proxy

1. På dronesiden velger du **Åpne via proxy**.
2. Les dialogen **Fjerntilgang til UAVcast via proxy** og velg **Fortsett**.
3. UAVcast-Pro åpnes i en ny fane, på siden **Applikasjon**. Logg inn med UAVcast-Pro-brukeren til dronen: proxyen sender ikke innloggingen din fra Fleet Manager videre. (En drone uten UAVcast-Pro-brukere åpnes uten innlogging.)

![Dialogen Fjerntilgang til UAVcast via proxy med en liste over funksjoner som ikke er tilgjengelige](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialogen Fjerntilgang til UAVcast via proxy, som lister opp WebSocket-funksjoner som ikke er tilgjengelige: live telemetri, MAVLink-tilkoblingsstatus og flykartet.*

Proxyen tar seg av vanlige sideforespørsler, ikke live tilkoblinger. **WebSocket-funksjoner er ikke tilgjengelige** betyr at dette ikke fungerer gjennom den:

- live telemetri og oppdateringer i sanntid
- MAVLink-tilkoblingsstatus
- flykartet

Hver forespørsel har 30 sekunder på seg til å fullføres. På en treg forbindelse kan store sider få tidsavbrudd med **Forespørselen tidsavbrutt. UAVcast er kanskje ikke tilgjengelig.** Hvis dronen er frakoblet, får du **Dronen er frakoblet. Grensesnittet til UAVcast er ikke tilgjengelig.**

> **Vær forsiktig med nettverksinnstillinger via proxyen**
>
> Proxyen går over dronens egen internettforbindelse. Hvis du endrer modemet, nettverksprioriteten eller VPN-innstillingene og dronen mister internett, mister du også proxyen, og du må ha lokal tilgang for å fikse det.

## Åpne via VPN

Koble datamaskinen din til organisasjonens VPN på samme måte som en bakkestasjon (se [Koble til en bakkestasjon](https://docs.uavmatrix.com/nb/fleet-manager/connect-gcs/)). Deretter åpner **Åpne via VPN** grensesnittet til dronen direkte, med alle live-funksjoner. Det er det bedre valget for alt utover å endre en innstilling.

Source: https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-uavcast/
