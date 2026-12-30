# Samle logger til support

> Last ned UAVcast-Pro-loggarkivet med diagnostics.txt fra App → Logging, eller over SSH, og send det til UAVmatrix-support med de riktige opplysningene.

Én loggnedlasting besvarer de fleste spørsmålene support ellers ville stilt. Hvert arkiv inneholder tjenestelogger du velger, pluss et `diagnostics.txt`-øyeblikksbilde: versjon, OS og kort, innstillinger, den genererte konfigurasjonen for telemetriruteren, seriell-enheter og hvilket program som holder dem, og strøm- og USB-hendelser fra kjernen. Passord, nøkler og tokens tas aldri med.

## Last ned fra nettgrensesnittet

1. Gå til **App** og rull ned til **Logging**.
2. I den første listen lar du **Alle logger** stå, eller velger tjenesten som passer til problemet (se tabellen).
3. I den andre listen velger du et tidsrom som dekker problemet. Standard er **Siste 2 timer**.
4. Trykk på **Last ned**. Nettleseren din lagrer en `.zip`-fil.

![App-siden, Logging-kortet med loggelisten satt til Alle logger, tidsrommet satt til Siste 2 timer og knappen Last ned](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*App → Logging med Alle logger og Siste 2 timer valgt.*

| Problem | Velg i listen over logger |
| --- | --- |
| Forbindelse til flykontrolleren, ingen heartbeat, ingen telemetri | **Mavlink-behandler** |
| Kamera, video, forhåndsvisning | **Kameraserver** |
| Modem, mobilnett | **Modembehandler** |
| ZeroTier, Tailscale | **VPN-behandler** |
| RTK, NTRIP | **NTRIP-klient** |
| Lisens | **Lisensbehandler** |
| Dynamisk DNS | **DNS-behandler** |
| Installasjon | **Applikasjonsinstallasjon** |
| Usikker | **Alle logger** |

Bare administratorer kan laste ned logger. **Slett alle logger** sletter alle loggfilene og kan ikke angres, så last ned først.

## Fra kommandolinjen

Hvis nettgrensesnittet ikke åpnes, samler du loggene over SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopier begge filene til datamaskinen din, for eksempel med `scp`.

## Send dem til support

Send e-post til **[support@uavmatrix.com](mailto:support@uavmatrix.com)** og legg ved:

- loggarkivet,
- versjonen av UAVcast-Pro (vises nederst i sidepanelet),
- kortet, OS-en, flykontrolleren, kameraet og modemet du bruker,
- hva du forventet, hva som skjedde, og hva du allerede har prøvd fra disse sidene.

Du kan også spørre på [UAVmatrix Discord](https://discord.gg/xwqMTXh). Ikke legg ut loggfiler offentlig: de inneholder IP-adresser og enhetsnavn.

Se også: [Appinnstillinger](https://docs.uavmatrix.com/nb/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/nb/troubleshooting/collect-logs/
