# Dashboard

> Prečítajte si nástenku UAVcast-Pro a skontrolujte riadiacu jednotku letu, GPS, batériu, spojenie s pozemnou stanicou, mobilnú sieť, VPN, RTK, video, napájanie Raspberry Pi, teplotu a obmedzenie výkonu (throttling).

Dashboard je predletová kontrola palubného počítača. Jedna karta stavu vám povie, či sú v poriadku riadiaca jednotka letu, GPS, batéria, spojenie s pozemnou stanicou, modem, VPN, RTK, video a napájanie, so súhrnom ako *Všetky systémy v poriadku* alebo *2 problémy*. Pod ňou nájdete informácie o systéme, sieťovú prevádzku, pamäť a úložisko. Otvorte **Dashboard** na bočnom paneli.

![Nástenka UAVcast-Pro s kartou stavu zobrazujúcou 2 problémy, informáciami o systéme s teplotou a grafom sieťovej prevádzky](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/dashboard.webp)

*Dashboard na testovacej jednotke: dva problémy (bez fixu GPS, VPN nie je pripojená), informácie o systéme a sieťová prevádzka.*

## Karta stavu

Karta má tri skupiny. Každý riadok má farebnú bodku: zelená je v poriadku, oranžová je upozornenie, červená je problém.

| Riadok | Príklady hodnôt | Čo robiť, ak nie je zelený |
| --- | --- | --- |
| **Riadiaca jednotka letu** | *Armované*, *Disarmované*, *Spojenie zastavené*, *Pripája sa…* | Pozrite si [Riadiaca jednotka letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/). |
| **GPS** | *3D určenie · 14 satelitov*, *RTK fixed*, *Bez fixu*, *Žiadne GPS* | Počkajte vonku na fix alebo skontrolujte zapojenie GPS. |
| **Batéria** | napätie a percento | Nabite ju alebo skontrolujte nastavenie monitora batérie v riadiacej jednotke letu. |
| **Pozemná stanica** | *Odosielanie na 2 · 16 paketov/s*, *Neodosiela sa*, *1 nastavený · čaká sa na riadiacu jednotku letu*, *Nenastavené* | Pozrite si [Pozemné riadiace stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/). |
| **Mobilné dáta** | operátor a signál, *Modem sa nenašiel* | Pozrite si [Mobilný modem](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/cellular-modem/). |
| **VPN** | *Pripojené*, *Nepripojené*, *Vypnuté* | Pozrite si [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/). |
| **Korekcie RTK** | *Pripája sa…*, *Chyba – skontrolujte nastavenia*, *Vypnuté* | Pozrite si [NTRIP / RTK](https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/). |
| **Video** | *Beží*, *Zastavené*, *Vypnuté* | Pozrite si [Kamera](https://docs.uavmatrix.com/sk/uavcast-pro/camera/). |
| **Dynamický DNS** | *Beží*, *Vypnuté* | Pozrite si [Dynamický DNS](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/dynamic-dns/). |
| **Napájanie** | *Stabilné*, *Napätie je príliš nízke – použite silnejší zdroj napájania*, *Spomalené (teplo alebo napájanie)*, *Napätie od štartu kleslo* | Pozrite si [Napájanie a teplota](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/#power-and-temperature). |

*Služba zlyhala – reštartuje sa* na ľubovoľnom riadku znamená, že služba spadla a automaticky sa reštartuje. Ak sa to stále zobrazuje, stiahnite záznamy v **Aplikácia → Záznam**.

## Napájanie a teplota

Na Raspberry Pi **Informácie o systéme** zobrazujú **Napájanie**, **Obmedzenie výkonu CPU** a **Teplota**:

- **Napätie je príliš nízke – použite silnejší zdroj napájania**: Pi má práve teraz podpätie. To spôsobuje resety USB, takže modem alebo riadiaca jednotka letu môžu vypadnúť. Pred letom napájanie opravte.
- **Napätie od štartu kleslo**: stalo sa to niekedy od spustenia. Často to spôsobujú špičky vysielania modemu.
- **Spomalené (teplo alebo napájanie)**: procesor je obmedzený. Kódovanie videa trpí ako prvé. Pridajte chladič alebo prúdenie vzduchu, prípadne opravte napájanie.

Panel teploty sa sfarbí na červeno, keď sa Pi blíži k bodu obmedzenia výkonu.

## Ďalšie karty

| Karta | Zobrazuje |
| --- | --- |
| **Informácie o systéme** | **Operačný systém**, **Hardvér** (CPU a jadrá), **Doba behu**, napájanie a **Teplota**. |
| **Sieťová prevádzka** | Celkové hodnoty a rýchlosti prijatých a odoslaných dát pre každé sieťové rozhranie. Vyberte **Posledných 50** až **Posledných 1000** vzoriek. Užitočné na kontrolu, koľko prenosu spotrebuje video na modeme. |
| **Využitie pamäte** | **Celkom**, **Spotrebované** a **Voľné**. Údaje sa zbierajú každých 10 sekúnd. |
| **Úložisko** | **Celkom**, **Spotrebované** a **Voľné** pre každý oddiel. |

Grafy potrebujú po štarte niekoľko minút údajov, kým niečo zobrazia.

## Prehliadka rozhrania

Pri prvom otvorení webového rozhrania vám prehliadka ponúkne sprievodcu hlavnými stránkami. Môžete zvoliť **Preskočiť prehliadku** alebo **Už nezobrazovať**. Znova ju spustíte v **Aplikácia → Nastavenia → Spustiť prehliadku**.

Problémy s napájaním podrobne: [Podpätie a obmedzenie výkonu](https://docs.uavmatrix.com/sk/troubleshooting/undervoltage-and-throttling/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/
