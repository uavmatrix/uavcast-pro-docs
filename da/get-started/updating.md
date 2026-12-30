# Opdater UAVcast-Pro

> Opdater UAVcast-Pro fra webgrænsefladen eller kommandolinjen, installér en ældre version, og se hvad der sker med dine indstillinger, serverporten og optagelserne.

Opdater UAVcast-Pro under **Applikation → Opdater applikation** i webgrænsefladen, eller ved at køre installationsprogrammet igen over SSH. Begge måder beholder dine indstillinger, brugere, licens og optagelser. Dronen skal have internetadgang, og du skal genstarte, når opdateringen er færdig.

> **Opdater aldrig før en flyvning**
>
> En opdatering stopper alle UAVcast-Pro-tjenester, herunder telemetri og video, og kræver en genstart. Opdater på jorden, med flyet afarmeret.

## Opdater fra webgrænsefladen

1. Gå til **Applikation**. Kortet **Opdater applikation** viser **Nuværende version** og **Seneste version**. Et grønt banner med *Ny version … tilgængelig* vises, når der findes en nyere udgivelse.
2. Lad **Vælg version til opdatering** stå på den nyeste version, eller vælg en anden.
3. Vælg **Opdater til …** (eller **Opdater nu**). **Forløb** viser download- og installationstrinnene. Det tager et par minutter, længere på en Pi Zero 2 W eller Pi 3.
4. Når banneret **Afventer genstart** vises, vælger du **Genstart nu**. Enheden genstarter.
5. Åbn webgrænsefladen igen, og tjek **Nuværende version**.

![Kortet Opdater applikation med nuværende og seneste version, et banner med Ny version tilgængelig og opdateringsknappen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Applikation → Opdater applikation, når der findes en nyere version.*

## Opdater fra kommandolinjen

Kør installationsprogrammet igen. Det erstatter programfilerne og beholder databasen:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

Vil du installere en bestemt version, så vis versionerne først (ingen root nødvendig), og installér derefter en af dem med `-b`:

```bash
# Vis versionerne til denne enhed
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installér en bestemt version
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Gå tilbage til en ældre version

Vælg den ældre version i **Vælg version til opdatering**, og opdater som normalt, eller brug `-b` på kommandolinjen. Indstillinger, der er lavet i en nyere version, findes muligvis ikke i den ældre.

## Hvad en opdatering beholder og erstatter

| Beholdes | Erstattes |
| --- | --- |
| Indstillingsdatabasen (`/opt/uavcast-pro/uavcast.db`): jordstationer, kamera, modem, VPN, brugere, licens | Programfiler i `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Optagelser og telemetrilogs | systemd-tjenestefiler |
| ZeroTier- og Tailscale-medlemskab | Systempakker, som UAVcast-Pro er afhængig af (opdateres af apt) |

Fra UAVcast-Pro 6.5.3 beholdes en brugerdefineret **Serverport**, der er sat på siden Applikation, når du opdaterer. Tidligere versioner nulstiller den til 80: efter en opdatering fra en af dem skal du åbne webgrænsefladen på port 80 og gemme din port igen.

## Se hvad der er ændret

Hver udgivelse er listet med sine ændringer i [ændringsloggen](https://docs.uavmatrix.com/da/reference/changelog/). Læs den, før du opdaterer en drone, der flyver operativt.

Source: https://docs.uavmatrix.com/da/get-started/updating/
