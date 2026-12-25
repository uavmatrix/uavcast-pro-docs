# Åbn UAVcast-Pro eksternt

> Nå en drones UAVcast-Pro-indstillinger fra hvor som helst via Fleet Manager, enten via den indbyggede proxy uden VPN eller direkte over organisationens VPN.

Du kan ændre en drones UAVcast-Pro-indstillinger (kamera, modem, jordstationer og så videre) uden at være på det samme netværk som dronen. På [UAV-siden](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/) har kortet **UAVcast-program** to knapper:

| Knap | Sådan forbinder den | Brug den til |
| --- | --- | --- |
| **Åbn via proxy** | Via Fleet Managers krypterede forbindelse til dronen. Virker for enhver online drone, og VPN er ikke nødvendig. | Ændringer af indstillinger og almindelig administration. |
| **Åbn via VPN** | Åbner `http://<drone VPN address>` direkte. Vises kun, når dronen er på organisationens VPN, og din computer skal også være på VPN’et. | Alt, herunder det live flykort og telemetrien. |

Proxyen er til ejere og administratorer. Fleet Manager afviser den for læsere med **Adgang nægtet. Kun administratorer kan få adgang til UAVcast eksternt.**

## Åbn via proxy

1. Vælg **Åbn via proxy** på UAV-siden.
2. Læs dialogen **Fjernadgang til UAVcast via proxy**, og vælg **Fortsæt**.
3. UAVcast-Pro åbner i en ny fane på siden **Applikation**. Log ind med dronens UAVcast-Pro-bruger: proxyen sender ikke dit Fleet Manager-login videre. (En drone, der endnu ikke har nogen UAVcast-Pro-brugere, åbner uden login.)

![Dialogen Fjernadgang til UAVcast via proxy med en liste over funktioner, der ikke er tilgængelige](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialogen Fjernadgang til UAVcast via proxy, der viser, at WebSocket-funktioner ikke er tilgængelige: live-telemetri, status for MAVLink-forbindelsen og flykortet.*

Proxyen videresender almindelige sideforespørgsler, ikke live-forbindelser. **WebSocket-funktioner er ikke tilgængelige** betyder, at disse ikke virker gennem den:

- live-telemetri og opdateringer i realtid
- status for MAVLink-forbindelsen
- flykortet

Hver forespørgsel har 30 sekunder til at blive færdig. På en langsom forbindelse kan store sider give timeout med **Anmodningen fik timeout. UAVcast er muligvis ikke tilgængelig.** Hvis dronen er offline, får du **Dronen er offline. UAVcast-grænsefladen er ikke tilgængelig.**

> **Vær forsigtig med netværksindstillinger via proxyen**
>
> Proxyen kører over dronens egen internetforbindelse. Hvis du ændrer modem-, netværksprioritets- eller VPN-indstillinger, og dronen mister internettet, mister du også proxyen, og så skal du have lokal adgang for at rette fejlen.

## Åbn via VPN

Tilslut din computer til organisationens VPN på samme måde som en jordstation (se [Tilslut en jordstation](https://docs.uavmatrix.com/da/fleet-manager/connect-gcs/)). Derefter åbner **Åbn via VPN** dronens grænseflade direkte med alle live-funktioner. Det er det bedre valg til alt ud over at ændre en indstilling.

Source: https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-uavcast/
