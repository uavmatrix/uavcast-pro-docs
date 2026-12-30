# Åbn UAVcast-Pro eksternt

> Nå en drones UAVcast-Pro-indstillinger fra hvor som helst via Fleet Managers indbyggede proxy, uden VPN og uden portvideresendelse.

Du kan ændre en drones UAVcast-Pro-indstillinger (kamera, modem, jordstationer og så videre) uden at være på det samme netværk som dronen. På [UAV-siden](https://docs.uavmatrix.com/da/fleet-manager/fleet/uav-details/) har kortet **UAVcast-program** en knap, **Open via Proxy**, som når dronen via Fleet Managers krypterede forbindelse – enhver online drone, ingen VPN nødvendig. Brug den til ændringer af indstillinger og almindelig administration.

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

Source: https://docs.uavmatrix.com/da/fleet-manager/fleet/remote-uavcast/
