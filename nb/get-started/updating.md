# Oppdater UAVcast-Pro

> Oppdater UAVcast-Pro fra nettgrensesnittet eller kommandolinjen, installer en eldre versjon, og se hva som skjer med innstillinger, serverport og opptak.

Oppdater UAVcast-Pro fra **Applikasjon → Oppdater applikasjon** i nettgrensesnittet, eller ved å kjøre installasjonsprogrammet på nytt over SSH. Begge måtene beholder innstillingene, brukerne, lisensen og opptakene dine. Dronen trenger internettilgang, og du må starte enheten på nytt når oppdateringen er ferdig.

> **Oppdater aldri før en flytur**
>
> En oppdatering stopper alle UAVcast-Pro-tjenestene, inkludert telemetri og video, og krever omstart. Oppdater på bakken, med flyet avarmert.

## Oppdater fra nettgrensesnittet

1. Gå til **Applikasjon**. Kortet **Oppdater applikasjon** viser **Nåværende versjon** og **Nyeste versjon**. Et grønt banner, *Ny versjon … er tilgjengelig*, vises når det finnes en nyere utgivelse.
2. La **Velg versjon å oppdatere til** stå på den nyeste versjonen, eller velg en annen.
3. Velg **Oppdater til …** (eller **Oppdater nå**). **Fremdrift** viser nedlasting og installasjonstrinn. Dette tar noen minutter, og lenger på en Pi Zero 2 W eller Pi 3.
4. Når banneret **Venter på omstart** vises, velger du **Start på nytt nå**. Enheten starter på nytt.
5. Åpne nettgrensesnittet igjen og sjekk **Nåværende versjon**.

![Kortet Oppdater applikasjon med nåværende og nyeste versjon, et banner for ny versjon tilgjengelig og oppdateringsknappen](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--update-available.webp)

*Applikasjon → Oppdater applikasjon når en nyere versjon er tilgjengelig.*

## Oppdater fra kommandolinjen

Kjør installasjonsprogrammet på nytt. Det erstatter programfilene og beholder databasen:

```bash
curl -fsSL https://install.uavmatrix.com | sudo bash
sudo reboot
```

For å installere en bestemt versjon lister du versjonene først (ingen root nødvendig), og installerer deretter en av dem med `-b`:

```bash
# Vis versjonene som finnes for denne enheten
curl -fsSL https://install.uavmatrix.com | bash -s -- -l

# Installer en bestemt versjon
curl -fsSL https://install.uavmatrix.com | sudo bash -s -- -b 6.5.1
```

## Gå tilbake til en eldre versjon

Velg den eldre versjonen under **Velg versjon å oppdatere til** og oppdater som vanlig, eller bruk `-b` på kommandolinjen. Innstillinger som er laget i en nyere versjon, finnes kanskje ikke i den eldre.

## Hva en oppdatering beholder og erstatter

| Beholdes | Erstattes |
| --- | --- |
| Innstillingsdatabasen (`/opt/uavcast-pro/uavcast.db`): bakkestasjoner, kamera, modem, VPN, brukere og lisens | Programfilene i `/opt/uavcast-pro` (`build`, `dist`, `factory`, `install`) |
| Opptak og telemetriloggene | systemd-tjenestefilene |
| ZeroTier- og Tailscale-medlemskap | Systempakkene UAVcast-Pro er avhengig av (oppdateres av apt) |

Fra UAVcast-Pro 6.5.3 beholdes en egendefinert **Serverport** som er satt på siden Applikasjon, når du oppdaterer. Tidligere versjoner setter den tilbake til 80. Etter oppdatering fra en av dem åpner du nettgrensesnittet på port 80 og lagrer porten på nytt.

## Se hva som er endret

Hver utgivelse er oppført med endringene sine i [endringsloggen](https://docs.uavmatrix.com/nb/reference/changelog/). Les den før du oppdaterer en drone som flyr i drift.

Source: https://docs.uavmatrix.com/nb/get-started/updating/
