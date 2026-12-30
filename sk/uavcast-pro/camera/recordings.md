# Nahrávky a rozbor letu

> Nahrávajte video z kamery a telemetriu MAVLink na dronu pomocou UAVcast-Pro, automaticky pri armovaní, na SD kartu alebo USB SSD, a prezerajte si lety s videom, mapou a údajmi.

UAVcast-Pro nahráva každý let priamo na dronu: video z kamery a záznam telemetrie MAVLink (`.tlog`). Nahrávanie používa stream, ktorý je už zakódovaný, takže nezaťažuje procesor navyše a nikdy nepreruší živé video pre pozemnú stanicu. Keďže sa súbory zapisujú na dronu, dostanete video v plnej kvalite, aj keď sa mobilné spojenie preruší. Nahrávanie sa spúšťa automaticky pri armovaní alebo ručne z Letovej mapy. Vyžaduje verziu 6.5.1 alebo novšiu.

Otvorte **Kamera → Nahrávky**. Má dve karty: **Knižnica** a **Nastavenia**.

![Knižnica nahrávok s panelom úložiska a dvoma nahratými letmi s dĺžkou a odznakmi CAM 1 a Telemetria](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Nahrávky → Knižnica s dvoma nahratými letmi.*

## Automatické nahrávanie pri armovaní

Táto funkcia je predvolene zapnutá. Nahrávanie sa spustí, keď sa motory armujú, a zastaví, keď sa disarmujú. Ak sa počas letu preruší spojenie, nahrávanie pokračuje.

Skôr, ako sa na to spoľahnete:

- Skontrolujte voľné miesto v **Úložisko nahrávok** na Letovej mape alebo v **Nastaveniach**.
- Nahrávanie nevyžaduje **Zapnúť živý náhľad?**. Ak je nahrávanie zapnuté, kamera drží kópiu streamu vo vstavanom mediálnom serveri, aj keď je náhľad vypnutý.

## Ručné nahrávanie

Horný panel Letovej mapy má skupinu **Nahrávanie**: **CAM 1** (a **CAM 2** pri dvojitom streame) na spustenie a zastavenie videa a **Telemetria** na spustenie a zastavenie záznamu telemetrie. Červená bodka ukazuje, čo sa nahráva. Používatelia iba na čítanie nemôžu spúšťať nahrávanie.

## Nastavenia úložiska

Otvorte **Kamera → Nahrávky → Nastavenia**.

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Úložisko** | **Interné úložisko** | Interné úložisko, zistený USB disk alebo SSD, **Alebo iný priečinok** | Pripojte disk a na zobrazenie vyberte **Znovu vyhľadať disky**. Interné úložisko je `/opt/uavcast-pro/recordings/video`. |
| **Ponechať voľné** | `2` GB | 0,5–1000 GB | Nahrávanie nikdy nezaplní disk nad túto hodnotu. Systém potrebuje miesto tiež. |
| **Pri nedostatku miesta odstrániť najstaršie nahrávky** | Zapnuté | Zapnuté, vypnuté | Ako palubná kamera: nahrávanie sa kvôli nedostatku miesta nikdy nezastaví. Keď je vypnuté, nahrávanie sa zastaví. |
| **Odstrániť nahrávky staršie ako** | `0` dní | 0–3650 dní | `0` ponechá nahrávky, kým nie je potrebné miesto. |
| **Nahrávať automaticky pri armovaní** | Zapnuté | Zapnuté, vypnuté |  |
| **Nahrávať kameru 1** | Zapnuté | Zapnuté, vypnuté | Týka sa automatického nahrávania. |
| **Nahrávať kameru 2** | Zapnuté | Zapnuté, vypnuté | Len keď je zapnutý dvojitý stream. |
| **Dĺžka súboru** | `1` min | 1–30 min | Video sa ukladá do častí tejto dĺžky. Kratšie časti sa pri výpadku napájania stratia v menšom rozsahu. |
| **Nahrávať telemetriu** | **Pri armovaní** | **Pri armovaní**, **Vždy, keď je pripojené**, **Vypnuté** | `.tlog`, ktorý sa zobrazuje pri videu. **Vždy** zapisuje aj na zemi a začína nový súbor pri každom armovaní, disarmovaní a každú hodinu. |

![Nastavenia nahrávok s vybraným interným úložiskom, 2 GB ponechaných voľných, zapnutým mazaním najstarších nahrávok a automatickým nahrávaním pri armovaní](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Vybrané interné úložisko, s automatickým nahrávaním pri armovaní.*

> **Nahrávanie na USB SSD**
>
> USB 3 SSD je pri nepretržitom videu oveľa rýchlejší a odolnejší ako microSD karta. Pripojte ho, vyberte **Znovu vyhľadať disky** a potom ho zvoľte v **Úložisko**.

## Súbory a formáty

- Video sa zapisuje ako fragmentované segmenty MP4, ktoré zostanú prehrateľné, aj keď sa napájanie počas letu preruší. Stiahnuté súbory sú MP4.
- Telemetria je štandardný `.tlog` MAVLink, čitateľný v Mission Planner, MAVExplorer, UAV Log Viewer a v [Analýze letu](https://docs.uavmatrix.com/sk/uavcast-pro/flight-map/flight-analytics/).
- Nahrávka v knižnici je jeden klip, pokiaľ jej súbory na seba nadväzujú bez medzery dlhšej ako 15 sekúnd.

## Rozbor letu

Vyberte **Prehrať** pri nahrávke a otvorí sa **Kontrola letu**: video, stopa na mape, pohľad z kokpitu a údaje o lete na jednej časovej osi.

- Časová os označuje **Armované**, **Disarmované** a zmeny letového režimu.
- **Späť o 10 sekúnd**, **Prehrať**/**Pozastaviť**, **Vpred o 10 sekúnd** a **Rýchlosť prehrávania** (0,5× až 4×).
- Pri dvoch kamerách **Zmeniť rozloženie videa** prepína medzi **Obraz v obraze** a **Vedľa seba**; **Zobraziť túto kameru vo veľkom** ich vymení.
- Dátový panel v danom okamihu zobrazuje: **Výška**, **Rýchlosť**, **Batéria**, **Satelity** a **Režim**.
- **Stiahnuť** uloží klip ako MP4.

![Prehrávač kontroly letu s oblasťou videa, stopou na mape, pohľadom z kokpitu a časovou osou s ovládaním prehrávania](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Kontrola letu: video, mapa, kokpit a telemetria na jednej časovej osi.*

Ak prehrávač zobrazí *Pre túto nahrávku nie je záznam telemetrie*, telemetria v tom čase nenahrávala (predvolene zapisuje len pri armovaní).

## Mazanie nahrávok

Pri nahrávke vyberte **Odstrániť**. Ak má záznam telemetrie, vyberte **Odstrániť iba video** alebo **Odstrániť video a telemetriu**. Odstránenie je trvalé. Nahrávku, ktorá stále beží, je najprv potrebné zastaviť.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/camera/recordings/
