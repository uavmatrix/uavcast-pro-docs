# Indikátory stavu a upozornenia

> Čo znamenajú indikátory Fleet Manager pre offline stav, chýbajúci MAVLink, GPS, failsafe a batériu, a aké sú systémové oznamy, stránka stavu a upozornenia.

Fleet Manager zobrazuje problémy tam, kde sa už pozeráte: na mape, v zozname flotily a na stránke každého dronu. Na tejto stránke nájdete každý indikátor a to, čo s ním treba urobiť.

## Indikátory dronu

| Indikátor | Kde | Význam | Čo skontrolovať ako prvé |
| --- | --- | --- | --- |
| **OFFLINE**, šedý marker s odznakom hodín | Flotila, mapa, stránka UAV | Od UAVcast-Pro neprišli 20 sekúnd žiadne údaje | Internetové pripojenie dronu a port 8883. Pozri [Dron je offline vo Fleet Manager](https://docs.uavmatrix.com/sk/troubleshooting/drone-offline-fleet-manager/). |
| **ŽIADNY MAVLINK**, oranžový krúžok s **!** | Mapa | UAVcast-Pro je online, ale 10 sekúnd nemá dáta z riadiacej jednotky letu | Napájanie riadiacej jednotky letu a kábel. Pozri [Žiadny heartbeat MAVLink](https://docs.uavmatrix.com/sk/troubleshooting/no-mavlink-heartbeat/). |
| Červený prerušovaný krúžok, **ŽIADNE GPS** | Mapa | Žiadne satelity alebo žiadny fix polohy | Výhľad antény na oblohu, kábel GPS. |
| Žltý prerušovaný krúžok, **SLABÉ GPS** | Mapa | Menej ako 6 satelitov alebo iba 2D fix | Pred letom počkajte na viac satelitov. |
| Batéria žltá / červená | Karty flotily | Pod 50 % / pod 20 % | Naplánujte pristátie. |
| **ARMOVANÉ** | Stránka UAV, ovládací panel, bublina na mape | Motory sú armované | Lietadlo považujte za pod napätím. |
| **FAILSAFE** | Stránka UAV, ovládací panel | Riadiaca jednotka letu je vo failsafe | Správy riadiacej jednotky letu v bubline na mape a na karte **Záznamy**. |
| **Failsafe GCS** / **Failsafe GCS nie je zapnutý** | Stránka UAV, ovládací panel | Failsafe pozemnej stanice sa spustil, alebo nie je nastavený | Pred letmi BVLOS nastavte `FS_GCS_ENABLE`. |
| **Treba znova spárovať** | Flotila, stránka UAV | Dron používa starý certifikát spojenia | [Znova spárujte dron](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signál** slabý | Bublina na mape | Odozva k dronu je nad 600 ms, alebo chýbajú tri pingy | Pokrytie mobilnou sieťou alebo preťažené spojenie. |

Indikátory sa aktualizujú naživo, kým je stránka otvorená. Fleet Manager kontroluje offline drony každých 5 sekúnd.

![Priblížený pohľad na mapu s markermi pre OFFLINE, ŽIADNY MAVLINK a SLABÉ GPS](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Priblíženie na štyri markery: zdravý dron, jeden OFFLINE s odznakom hodín, jeden ŽIADNY MAVLINK s oranžovým krúžkom a jeden SLABÉ GPS so žltým prerušovaným krúžkom.*

## Záznam aktivity

Zmeny, ktoré robí váš tím (párovanie, odstraňovanie dronov, priradenia streamov, pozvánky, zmeny rolí a VPN), sa zaznamenávajú v sekcii **Nedávna aktivita** na [Nástenke](https://docs.uavmatrix.com/sk/fleet-manager/dashboard/) spolu s tým, kto ich urobil.

## Systémové oznamy

Keď má UAVmatrix plánovanú údržbu alebo incident, na vrchu každej stránky sa zobrazí banner: modrý pre informáciu, oranžový pre upozornenie a červený pre kritické oznámenie. Keď ho zavriete, skryje sa, kým Fleet Manager neotvoríte v novej relácii prehliadača.

## Stránka stavu

Na stránke **Systém → Stav** (stránka **Stav systému**) vidíte, či Fleet Manager funguje normálne: **Všetky systémy fungujú**, alebo **Momentálne máme problémy** s **Aktívnymi incidentmi**. **Minulé incidenty** ukazujú posledné vyriešené incidenty s ich **Rozlíšením**. Keď naraz prejde do offline veľa dronov, pozrite sa na ňu ako prvú.

![Stránka Stav systému so správou Všetky systémy fungujú a zoznamom minulých incidentov](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Stav systému so správou Všetky systémy fungujú a dvoma Minulými incidentmi označenými ako Vyriešené.*

## Upozornenia e-mailom a cez webhooky

Fleet Manager zatiaľ neposiela e-mailové, SMS ani webhook upozornenia na udalosti dronov (napríklad nízka batéria alebo offline dron). Nechajte mapu alebo zoznam flotily otvorené na riadiacom stanovišti a pri batérii a strate spojenia sa spoľahnite na failsafe, ktoré má riadiaca jednotka letu.

Source: https://docs.uavmatrix.com/sk/fleet-manager/alerts-and-status/
