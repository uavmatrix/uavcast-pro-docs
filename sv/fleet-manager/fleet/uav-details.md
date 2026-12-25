# Drönardetaljer

> Drönarsidan i Fleet Manager visar live-telemetri och följdatorns hälsa, en SSH-terminal och MAVLink-logg samt starta om eller ta bort.

Varje drönare har en egen sida. Öppna den med **Detaljer** på [flottkortet](https://docs.uavmatrix.com/sv/fleet-manager/fleet/), från instrumentpanelen eller med **Visa drönare** i slutet av parkopplingen.

Rubriken visar namnet, en live-statusbricka, **Ny parkoppling krävs** vid behov, organisationen, enhets-**ID** och **Senast sedd**. Ägare och admins får också **Byt namn** och **Ta bort**.

Sidan har fyra flikar: **Översikt**, **Terminal**, **Loggar** och **Åtgärder**.

## Översikt

Live-data som skickas till webbläsaren i takt med att den kommer in.

![Översikten för drönardetaljer med kortet UAVcast-programmet och kortet MAVLink / Flygkontroll](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail.webp)

*Översikten för en armerad VTOL i AUTO: kortet UAVcast-programmet med CPU-temp., CPU, Minne och Disk, samt kortet MAVLink / Flygkontroll med batteri, GPS, höjd och kurs.*

**UAVcast-programmet** beskriver följdatorn: anslutningsläge (**Ansluten**, **Väntar på data...** eller **Ansluter...**), **Värdnamn**, **Drifttid**, **CPU-temp.**, **CPU**, användningen av **Minne** och **Disk**, UAVcast-Pro-tjänsterna och deras läge, samt drönarens nätverksadresser (LAN och VPN). Där finns också knapparna för att [öppna UAVcast-Pro på distans](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remote-uavcast/): **Öppna via proxy** och, när drönaren är på VPN:et, **Öppna via VPN**.

**MAVLink / Flygkontroll** visar vad flygkontrollen rapporterar: **ARMERAD** eller **AVARMERAD**, flaggorna **FAILSAFE** och **GCS-failsafe**, **Batteri**, **GPS** (satelliter och fix), **Höjd** och **Kurs**.

> **Håll koll på CPU-temp. vid varmt väder**
>
> En Raspberry Pi som blir för varm saktar ner, och videon är det första som lider. Om **CPU-temp.** stiger under en flygning, se [Undervolt och strypning](https://docs.uavmatrix.com/sv/troubleshooting/undervoltage-and-throttling/).

### Anslutna markstationer

Under korten listar **Anslutna markstationer** de markstationer som tar emot den här drönarens strömmar, med omkopplarna **Video** och **Telemetri** samt **Pausa** / **Återuppta**. **Lägg till GCS** (ägare och admins) kopplar en annan markstation till den här drönaren. Det skapar samma strömbindning som **Nätverk → Strömbindningar**, med nästa lediga portar på den markstationen, och skickar det nya målet till drönaren. Se [Strömbindningar](https://docs.uavmatrix.com/sv/fleet-manager/network/stream-bindings/).

## Terminal

En SSH-session i webbläsaren till följdatorn, över Fleet Managers krypterade anslutning. Ingen portvidarebefordran och ingen VPN behövs. Endast ägare och admins. Drönaren måste vara online.

Välj **Anslut** för att öppna ett skal. Snabbkommandoknapparna kör vanliga kontroller åt dig: `df -h`, `free -h`, `top -bn1`, `ip a`, `ip r`, `uptime`, `dmesg` och `ps aux`. **Koppla från** stänger sessionen.

![Fliken Terminal med en SSH-session som visar utdata från df -h och snabbkommandoknappar](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--terminal.webp)

*Fliken Terminal ansluten till en drönare i fält, efter att snabbkommandot df -h körts.*

> **Det här är ett live-skal på luftfartyget**
>
> Terminalen är ett riktigt skal på följdatorn. Om du startar om tjänster eller nätverket medan drönaren är i luften kan telemetrin och videon avbrytas. Använd den på marken, om du inte vet vad ett kommando gör.

## Loggar

En live-vy över telemetri- och heartbeat-meddelandena som drönaren skickar till Fleet Manager, med filtren **Telemetri** och **Heartbeat**, **Autorullning**, **Pausa** och rensa. **Ladda ner loggar** sparar det som visas på skärmen i en textfil (`mavlink-log-<id>-<time>.txt`), vilket är praktiskt att mejla till supporten med ditt ärendenummer (i ärenden går det bara att bifoga en bild).

Det här är en live-logg, inte ett arkiv med flygloggar. Fleet Manager lagrar telemetri för [flyghistoriken](https://docs.uavmatrix.com/sv/fleet-manager/map/flight-history/), men lagrar eller exporterar inte DataFlash- eller `.tlog`-filer. De stannar i flygkontrollen och i din markstationsprogramvara.

![Fliken Loggar med en rullande lista över telemetri- och heartbeat-poster och omkopplarna Telemetri, Heartbeat och Autorullning](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--logs.webp)

*Fliken Loggar som strömmar TELEMETRY- och HEARTBEAT-poster, med Telemetri, Heartbeat och Autorullning påslagna.*

## Åtgärder

**Systemåtgärder** har **Starta om** (startar om följdatorn) och **Stäng av** (stänger av följdatorn). Båda kräver att drönaren är online. För att bekräfta skriver du åtgärdens namn.

De här åtgärderna gäller bara följdatorn, inte flygkontrollen. En avstängning kan inte ångras på distans: någon måste slå av och på strömmen till drönaren.

![Fliken Åtgärder med kortet Systemåtgärder och knapparna Starta om och Stäng av](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--actions.webp)

*Fliken Åtgärder med dialogen Bekräfta omstart öppen, som ber dig skriva reboot för att bekräfta.*

## Byt namn

Välj **Byt namn**, skriv det nya namnet i **Redigera drönare** och spara. Namnet synkas till UAVcast-Pro när drönaren är online.

## Ta bort

**Ta bort** tar bort drönaren från organisationen och tar bort parkopplingen. Se [Parkoppla om, ta bort eller flytta en drönare](https://docs.uavmatrix.com/sv/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/sv/fleet-manager/fleet/uav-details/
