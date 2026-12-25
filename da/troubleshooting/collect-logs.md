# Indsaml logfiler til support

> Download UAVcast-Pro-logarkivet med diagnostics.txt fra Applikation og Logning, eller over SSH, og send det til UAVmatrix-support med de rigtige oplysninger.

Én logdownload besvarer de fleste af de spørgsmål, support ellers ville stille. Hvert arkiv indeholder de tjenestelogfiler, du vælger, samt et `diagnostics.txt`-øjebliksbillede: version, OS og board, indstillinger, den genererede konfiguration af telemetriroutingen, serielle enheder og hvem der bruger dem, samt strøm- og USB-hændelser fra kernen. Adgangskoder, nøgler og tokens medtages aldrig.

## Download fra webgrænsefladen

1. Gå til **Applikation**, og scroll ned til **Logning**.
2. Lad **Alle logfiler** stå på den første liste, eller vælg den tjeneste, der passer til problemet (se tabellen).
3. Vælg på den anden liste et tidsrum, der dækker problemet. Standard er **Seneste 2 timer**.
4. Tryk på **Download**. Din browser gemmer en `.zip`-fil.

![Kortet Logning på siden Applikation med loglisten sat til Alle logfiler, tidsrummet sat til Seneste 2 timer og knappen Download](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Applikation → Logning med Alle logfiler og Seneste 2 timer valgt.*

| Problem | Vælg på listen |
| --- | --- |
| Flycontrollerforbindelse, intet heartbeat, ingen telemetri | **Mavlink-manager** |
| Kamera, video, forhåndsvisning | **Kameraserver** |
| Modem, mobilforbindelse | **Modemmanager** |
| ZeroTier, Tailscale | **VPN-manager** |
| RTK, NTRIP | **NTRIP-klient** |
| Licens | **Licensadministration** |
| Dynamisk DNS | **DNS-manager** |
| Installation | **Programinstallation** |
| Usikker | **Alle logfiler** |

Kun administratorer kan downloade logfiler. **Slet alle logfiler** sletter hver logfil og kan ikke fortrydes, så download først.

## Fra kommandolinjen

Hvis webgrænsefladen ikke åbner, indsamler du logfilerne over SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Kopiér begge filer til din computer, for eksempel med `scp`.

## Send dem til support

Skriv til **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, og medtag:

- logarkivet,
- din UAVcast-Pro-version (vises nederst i sidepanelet),
- boardet, OS, flycontroller, kamera og modem, du bruger,
- hvad du forventede, hvad der skete, og hvad du allerede har prøvet fra disse sider.

Du kan også spørge på [UAVmatrix Discord](https://discord.gg/xwqMTXh). Læg ikke logfiler offentligt: de indeholder IP-adresser og enhedsnavne.

Relateret: [Applikationsindstillinger](https://docs.uavmatrix.com/da/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/da/troubleshooting/collect-logs/
