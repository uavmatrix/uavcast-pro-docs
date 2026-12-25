# Öppna UAVcast-Pro på distans

> Nå en drönares UAVcast-Pro-inställningar varifrån som helst via Fleet Manager, antingen via den inbyggda proxyn utan VPN eller direkt över din organisations VPN.

Du kan ändra en drönares UAVcast-Pro-inställningar (kamera, modem, markstationer och så vidare) utan att vara på samma nätverk som drönaren. På [drönarsidan](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/) har kortet **UAVcast-programmet** två knappar:

| Knapp | Så ansluter den | Använd den till |
| --- | --- | --- |
| **Öppna via proxy** | Via Fleet Managers krypterade anslutning till drönaren. Fungerar för alla drönare som är online, ingen VPN behövs. | Ändringar av inställningar och grundläggande hantering. |
| **Öppna via VPN** | Öppnar `http://<drone VPN address>` direkt. Visas bara när drönaren är på din organisations VPN, och din dator måste vara på samma VPN. | Allt, inklusive den live-uppdaterade flygkartan och telemetrin. |

Proxyn är till för ägare och admins. Fleet Manager nekar betraktare med **Åtkomst nekad. Endast administratörer kan komma åt UAVcast på distans.**

## Öppna via proxy

1. På drönarsidan väljer du **Öppna via proxy**.
2. Läs dialogen **Fjärråtkomst till UAVcast via proxy** och välj **Fortsätt**.
3. UAVcast-Pro öppnas i en ny flik på sidan **Applikation**. Logga in med drönarens UAVcast-Pro-användare: proxyn skickar inte vidare dina Fleet Manager-inloggningsuppgifter. (En drönare som ännu inte har några UAVcast-Pro-användare öppnas utan inloggning.)

![Dialogen Fjärråtkomst till UAVcast via proxy med en lista över funktioner som inte är tillgängliga](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialogen Fjärråtkomst till UAVcast via proxy, som listar att WebSocket-funktioner inte är tillgängliga: live-telemetri, MAVLink-anslutningens status och flygkartan.*

Proxyn skickar vanliga sidförfrågningar, inte live-anslutningar. **WebSocket-funktioner är inte tillgängliga** betyder att följande inte fungerar via den:

- live-telemetri och uppdateringar i realtid
- MAVLink-anslutningens status
- flygkartan

Varje förfrågan har 30 sekunder på sig att slutföras. På en långsam länk kan stora sidor få tidsgränsen överskriden med **Tidsgränsen för begäran gick ut. UAVcast kanske inte går att nå.** Om drönaren är offline får du **Drönaren är offline. UAVcast-gränssnittet är inte tillgängligt.**

> **Var försiktig med nätverksinställningar via proxyn**
>
> Proxyn går över drönarens egen internetanslutning. Om du ändrar modem, nätverksprioritet eller VPN-inställningar och drönaren tappar internet, försvinner proxyn med den, och du behöver lokal åtkomst för att åtgärda det.

## Öppna via VPN

Anslut din dator till organisationens VPN på samma sätt som en markstation (se [Anslut en markstation](https://docs.uavmatrix.com/sv/fleet-manager/connect-gcs/)). Sedan öppnar **Öppna via VPN** drönarens gränssnitt direkt, med alla live-funktioner. Det är det bättre valet för allt utöver att ändra en inställning.

Source: https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-uavcast/
