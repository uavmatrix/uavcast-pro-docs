# Åpne UAVcast-Pro eksternt

> Nå innstillingene til en drones UAVcast-Pro hvor som helst via Fleet Managers innebygde proxy, uten VPN og uten portvideresending.

Du kan endre en drones innstillinger i UAVcast-Pro (kamera, modem, bakkestasjoner og så videre) uten å være på samme nettverk som dronen. På [dronesiden](https://docs.uavmatrix.com/nb/fleet-manager/fleet/uav-details/) har kortet **UAVcast-applikasjonen** en knapp, **Open via Proxy**, som når dronen gjennom Fleet Managers krypterte forbindelse til dronen — alle tilkoblede droner, uten VPN. Bruk den til endringer i konfigurasjon og enkel administrasjon.

Proxyen er for eiere og administratorer. Fleet Manager avviser den for observatører med **Tilgang nektet. Bare administratorer kan åpne UAVcast eksternt.**

## Open via Proxy

1. På dronesiden velger du **Open via Proxy**.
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

Source: https://docs.uavmatrix.com/nb/fleet-manager/fleet/remote-uavcast/
