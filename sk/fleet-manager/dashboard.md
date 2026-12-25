# Nástenka

> Prehľad nástenky Fleet Manager: celkový a online počet UAV, veľkosť tímu, zoznam stavu UAV, zoznam Začíname a záznam nedávnej aktivity.

**Nástenka** je prvá stránka po prihlásení. Odpovie na tri otázky: koľko dronov je práve v prevádzke, ktoré to sú a čo tím nedávno zmenil.

![Nástenka Fleet Manager so štyrmi kartami so štatistikami, zoznamom Stav UAV a Nedávnou aktivitou](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Nástenka: štyri karty so štatistikami, Stav UAV s batériou a GPS pre každý dron a Nedávna aktivita od tímu.*

## Karty so štatistikami

| Karta | Zobrazuje |
| --- | --- |
| **UAV spolu** | Drony spárované s organizáciou, ktorú máte otvorenú (*V tejto organizácii*). |
| **Online** | Drony v tejto organizácii, ktoré sú práve pripojené a od ktorých sa niečo prijalo za posledných 20 sekúnd (*Momentálne pripojené*). |
| **Organizácie** | Organizácie, ktorých ste členom. |
| **Členovia tímu** | Členovia organizácie, ktorú máte otvorenú. |

Ak chcete vidieť čísla inej organizácie, prepnite ju v bočnom paneli.

## Stav UAV

Zoznam vašich najnedávnejšie videných dronov so stavom, batériou a posledným hlásením. Vyberte dron a otvorte jeho [stránku UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/), alebo vyberte **Zobraziť všetko** a prejdite na [Flotilu](https://docs.uavmatrix.com/sk/fleet-manager/fleet/).

## Začíname

Nové organizácie vidia dvojkrokový zoznam, kým nie sú hotové oba kroky:

1. **Vytvorte organizáciu alebo sa k nejakej pripojte** (**Prejsť do sekcie Tím**)
2. **Spárujte UAV (UAVcast)** (**Spárovať zariadenie**), dokončené, keď má organizácia aspoň jeden dron

Pri druhom kroku postupujte podľa [Pridanie prvého dronu](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

## Nedávna aktivita

Posledných 10 udalostí vo vašej organizácii a to, kto ich vykonal. Fleet Manager zaznamenáva okrem iného:

- spárovanie, opätovné párovanie a odstránenie dronov
- vytvorenie a odstránenie priradení streamov a priradenie pozemných staníc
- pozvanie a odstránenie členov, zmeny rolí a prevody vlastníctva
- zapnutie alebo vypnutie VPN

Záznam aktivity sa uchováva aj po odstránení dronu alebo člena, takže stále vidíte, kto čo urobil.

Source: https://docs.uavmatrix.com/sk/fleet-manager/dashboard/
