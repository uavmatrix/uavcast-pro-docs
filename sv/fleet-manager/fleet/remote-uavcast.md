# Öppna UAVcast-Pro på distans

> Nå en drönares UAVcast-Pro-inställningar varifrån som helst via Fleet Managers inbyggda proxy, utan VPN och utan portvidarebefordran.

Du kan ändra en drönares UAVcast-Pro-inställningar (kamera, modem, markstationer och så vidare) utan att vara på samma nätverk som drönaren. På [drönarsidan](https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/) har kortet **UAVcast-programmet** en knapp, **Open via Proxy**, som når drönaren via Fleet Managers krypterade anslutning – alla drönare som är online, ingen VPN behövs. Använd den för ändringar av inställningar och grundläggande hantering.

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

Source: https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-uavcast/
