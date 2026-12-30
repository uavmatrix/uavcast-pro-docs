# Naplók gyűjtése a támogatáshoz

> Töltse le az UAVcast-Pro naplócsomagját a diagnostics.txt fájllal az Alkalmazás oldal Naplózás részéből vagy SSH-n keresztül, és küldje el az UAVmatrix támogatásnak a megfelelő adatokkal.

Egyetlen naplóletöltés a legtöbb kérdésre választ ad, amelyet a támogatás egyébként megkérdezne. Minden archívum tartalmazza a kiválasztott szolgáltatások naplóit, és egy `diagnostics.txt` pillanatfelvételt: a verziót, az operációs rendszert és a kártyát, a beállításokat, a generált telemetria-router konfigurációt, a soros eszközöket és azt, hogy melyik program használja őket, valamint az áram- és USB-eseményeket a kernelből. A jelszavak, kulcsok és tokenek soha nem kerülnek bele.

## Letöltés a webes felületről

1. Nyissa meg az **Alkalmazás** oldalt, és görgessen le a **Naplózás** részig.
2. Az első listában hagyja az **Összes napló** beállítást, vagy válassza ki a problémának megfelelő szolgáltatást (lásd a táblázatot).
3. A második listában válasszon olyan időtartamot, amely lefedi a problémát. Az alapértelmezett érték az **Utolsó 2 óra**.
4. Nyomja meg a **Letöltés** gombot. A böngésző egy `.zip` fájlt ment.

![Alkalmazás oldal Naplózás kártyával: a naplólista Összes napló értékre van állítva, az időtartam Utolsó 2 óra, és látszik a Letöltés gomb](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Alkalmazás → Naplózás, az Összes napló és az Utolsó 2 óra beállítással.*

| Probléma | Válassza ki a naplólistában |
| --- | --- |
| A repülésvezérlő-kapcsolat, nincs heartbeat, nincs telemetria | **Mavlink-kezelő** |
| Kamera, videó, előnézet | **Kameraszerver** |
| Modem, mobilhálózat | **Modemkezelő** |
| ZeroTier, Tailscale | **VPN-kezelő** |
| RTK, NTRIP | **NTRIP-kliens** |
| Licenc | **Licenckezelő** |
| Dinamikus DNS | **DNS-kezelő** |
| Telepítés | **Alkalmazástelepítő** |
| Nem biztos | **Összes napló** |

Naplót csak adminisztrátorok tölthetnek le. Az **Összes napló törlése** minden naplófájlt töröl, és ezt nem lehet visszavonni, ezért előbb töltse le őket.

## Parancssorból

Ha a webes felület nem nyílik meg, gyűjtse össze a naplókat SSH-n keresztül:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Másolja mindkét fájlt a számítógépére, például a `scp` paranccsal.

## Küldés a támogatásnak

Küldjön e-mailt a **[support@uavmatrix.com](mailto:support@uavmatrix.com)** címre, és mellékelje:

- a naplóarchívumot,
- az UAVcast-Pro verzióját (az oldalsáv alján látható),
- a használt kártyát, operációs rendszert, repülésvezérlőt, kamerát és modemet,
- hogy mit várt, mi történt, és mit próbált már ki ezekről az oldalakról.

Kérdezni az [UAVmatrix Discord-szerveren](https://discord.gg/xwqMTXh) is lehet. Naplófájlokat ne tegyen közzé nyilvánosan: IP-címek és eszköznevek is szerepelnek bennük.

Kapcsolódó: [Alkalmazásbeállítások](https://docs.uavmatrix.com/hu/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/hu/troubleshooting/collect-logs/
