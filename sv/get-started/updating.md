# Uppdatera UAVcast-Pro

> Uppdatera UAVcast-Pro från webbgränssnittet eller kommandoraden, installera en äldre version och se vad som händer med dina inställningar, serverport och inspelningar.

Uppdatera UAVcast-Pro från **Applikation → Uppdatera applikation** i webbgränssnittet, eller genom att köra installationsprogrammet igen via SSH. Båda behåller dina inställningar, användare, licens och inspelningar. Drönaren behöver internetåtkomst, och du måste starta om när uppdateringen är klar.

> **Uppdatera aldrig före en flygning**
>
> En uppdatering stoppar alla UAVcast-Pro-tjänster, inklusive telemetri och video, och kräver en omstart. Uppdatera på marken när drönaren är avarmerad.

## Uppdatera från webbgränssnittet

1. Gå till **Applikation**. Kortet **Uppdatera applikation** visar **Nuvarande version** och **Senaste version**. En grön banderoll *Ny version … tillgänglig* visas när det finns en nyare utgåva.
2. Låt **Välj version att uppdatera** stå på senaste version, eller välj en annan.
3. Välj **Uppdatera till …** (eller **Uppdatera nu**). **Förlopp** visar hämtnings- och installationsstegen. Det tar några minuter, längre på en Pi Zero 2 W eller Pi 3.
4. När banderollen **Omstart väntar** visas väljer du **Starta om nu**. Enheten startar om.
5. Öppna webbgränssnittet igen och kontrollera **Nuvarande version**.

![Kortet Uppdatera applikation med nuvarande och senaste version, en banderoll Ny version tillgänglig och uppdateringsknappen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Applikation → Uppdatera applikation med en nyare version tillgänglig.*

## Uppdatera från kommandoraden

Kör installationsprogrammet igen. Det ersätter programfilerna och behåller databasen:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Om du vill installera en viss version listar du versionerna (ingen root-behörighet behövs) och installerar sedan en med `-b`:

```bash
# Lista versionerna som finns för den här enheten
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installera en viss version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Gå tillbaka till en äldre version

Välj den äldre versionen under **Välj version att uppdatera** och uppdatera som vanligt, eller använd `-b` på kommandoraden. Inställningar som gjorts i en nyare version finns kanske inte i den äldre.

## Vad en uppdatering behåller och ersätter

| Behålls | Ersätts |
| --- | --- |
| Inställningsdatabasen (`/opt/uavcast-pro/uavcast.db`): markstationer, kamera, modem, VPN, användare, licens | Programfiler i `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Inspelningar och telemetriloggar | systemd-tjänstefiler |
| Medlemskap i ZeroTier och Tailscale | Systempaket som UAVcast-Pro är beroende av (uppdateras av apt) |

Från UAVcast-Pro 6.5.3 behålls en egen **Serverport** som ställts in på sidan Applikation när du uppdaterar. Tidigare versioner återställer den till 80. Efter en uppdatering från en av dem öppnar du webbgränssnittet på port 80 och sparar din port igen.

## Se vad som har ändrats

Varje utgåva listas med sina ändringar i [ändringsloggen](https://docs.uavmatrix.com/sv/reference/changelog/). Läs den innan du uppdaterar en drönare som används i drift.

Source: https://docs.uavmatrix.com/sv/get-started/updating/
