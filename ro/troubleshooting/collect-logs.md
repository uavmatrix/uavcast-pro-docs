# Colectarea jurnalelor pentru suport

> Descărcați arhiva de jurnale UAVcast-Pro cu diagnostics.txt din Aplicație, Jurnalizare sau prin SSH și trimiteți-o echipei UAVmatrix cu detaliile potrivite.

O singură descărcare de jurnale răspunde la majoritatea întrebărilor pe care le-ar pune suportul. Fiecare arhivă conține serviciile de jurnal pe care le alegeți, plus un instantaneu `diagnostics.txt`: versiunea, sistemul de operare și placa, setările, configurația generată a routerului de telemetrie, dispozitivele seriale și procesele care le țin ocupate, precum și evenimentele de alimentare și USB din kernel. Parolele, cheile și token-urile nu sunt incluse niciodată.

## Descărcarea din interfața web

1. Mergeți la **Aplicație** și derulați până la **Jurnalizare**.
2. În prima listă, lăsați **Toate jurnalele** sau alegeți serviciul care corespunde problemei (vezi tabelul).
3. În a doua listă, alegeți un interval de timp care acoperă problema. Valoarea implicită este **Ultimele 2 ore**.
4. Apăsați **Descarcă**. Browserul salvează un fișier `.zip`.

![Cardul Jurnalizare din pagina Aplicație, cu lista de jurnale pe Toate jurnalele, intervalul pe Ultimele 2 ore și butonul Descarcă](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--logging.webp)

*Aplicație → Jurnalizare cu Toate jurnalele și Ultimele 2 ore selectate.*

| Problema | Alegeți în lista de jurnale |
| --- | --- |
| Legătura cu controlerul de zbor, lipsa heartbeat-ului, lipsa telemetriei | **Manager Mavlink** |
| Cameră, video, previzualizare | **Server cameră** |
| Modem, rețea mobilă | **Manager modem** |
| ZeroTier, Tailscale | **Manager VPN** |
| RTK, NTRIP | **Client NTRIP** |
| Licență | **Manager de licențe** |
| DNS dinamic | **Manager DNS** |
| Instalare | **Program de instalare a aplicațiilor** |
| Nu sunteți sigur | **Toate jurnalele** |

Doar administratorii pot descărca jurnalele. **Șterge toate jurnalele** șterge fiecare fișier de jurnal și nu poate fi anulat, deci descărcați mai întâi.

## Din linia de comandă

Dacă interfața web nu se deschide, colectați jurnalele prin SSH:

```bash
sudo tar czf ~/uavcast-logs.tar.gz /opt/uavcast-pro/logs /opt/uavcast-pro/installer.log
journalctl -u uavcast-web -u uavcast-factory -u mavlink-manager -u uavcast-camera --since "2 hours ago" > ~/uavcast-journal.txt
```

Copiați cele două fișiere pe calculatorul dumneavoastră, de exemplu cu `scp`.

## Trimiterea către suport

Scrieți la **[support@uavmatrix.com](mailto:support@uavmatrix.com)** și includeți:

- arhiva de jurnale,
- versiunea UAVcast-Pro (afișată în partea de jos a barei laterale),
- placa, sistemul de operare, controlerul de zbor, camera și modemul pe care le folosiți,
- ce ați așteptat, ce s-a întâmplat și ce ați încercat deja din aceste pagini.

Puteți întreba și pe [serverul Discord UAVmatrix](https://discord.gg/xwqMTXh). Nu publicați fișierele de jurnal în public: conțin adrese IP și nume de dispozitive.

Vezi și: [Setările aplicației](https://docs.uavmatrix.com/ro/uavcast-pro/application-settings/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/
