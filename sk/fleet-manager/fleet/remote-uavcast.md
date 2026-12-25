# Vzdialené otvorenie UAVcast-Pro

> Dosiahnite nastavenia UAVcast-Pro dronu odkiaľkoľvek cez Fleet Manager, buď cez zabudovaný proxy server bez VPN, alebo priamo cez VPN vašej organizácie.

Nastavenia UAVcast-Pro dronu (kameru, modem, pozemné stanice a ďalšie) môžete meniť bez toho, aby ste boli v rovnakej sieti ako dron. Na [stránke UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/) má karta **Aplikácia UAVcast** dve tlačidlá:

| Tlačidlo | Spôsob pripojenia | Na čo ho použiť |
| --- | --- | --- |
| **Otvoriť cez proxy** | Cez šifrované spojenie služby Fleet Manager s dronom. Funguje pri každom online drone, VPN nie je potrebná. | Zmeny konfigurácie a základnú správu. |
| **Otvoriť cez VPN** | Otvorí priamo `http://<drone VPN address>`. Zobrazí sa len vtedy, keď je dron vo VPN vašej organizácie, a váš počítač musí byť vo VPN tiež. | Všetko vrátane letovej mapy a telemetrie naživo. |

Proxy je určená pre vlastníkov a správcov. Pre pozorovateľov ju Fleet Manager odmietne s hlásením **Prístup odmietnutý. Vzdialený prístup k UAVcast môžu mať len správcovia.**

## Otvorenie cez proxy

1. Na stránke UAV vyberte **Otvoriť cez proxy**.
2. Prečítajte si dialóg **Vzdialený prístup k UAVcast cez proxy** a vyberte **Pokračovať**.
3. UAVcast-Pro sa otvorí na novej karte na stránke **Aplikácia**. Prihláste sa používateľom UAVcast-Pro daného dronu, lebo proxy neprenáša vaše prihlásenie do služby Fleet Manager. (Dron, ktorý zatiaľ nemá používateľov UAVcast-Pro, sa otvorí bez prihlásenia.)

![Dialóg Vzdialený prístup k UAVcast cez proxy so zoznamom funkcií, ktoré nie sú dostupné](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--proxy-warning.webp)

*Dialóg Vzdialený prístup k UAVcast cez proxy so zoznamom „Funkcie WebSocket nie sú dostupné“: telemetria naživo, stav spojenia MAVLink a letová mapa.*

Proxy prenáša bežné požiadavky na stránky, nie živé spojenia. **Funkcie WebSocket nie sú dostupné** znamená, že tieto funkcie cez ňu nefungujú:

- telemetria naživo a aktualizácie v reálnom čase
- stav spojenia MAVLink
- letová mapa

Každá požiadavka má na dokončenie 30 sekúnd. Pri pomalom spojení môžu veľké stránky skončiť s chybou **Časový limit požiadavky vypršal. UAVcast môže byť nedostupný.** Ak je dron offline, zobrazí sa **Dron je offline. Rozhranie UAVcast nie je dostupné.**

> **Pri zmenách sieťových nastavení cez proxy buďte opatrní**
>
> Proxy beží cez vlastné internetové pripojenie dronu. Ak zmeníte nastavenia modemu, priority siete alebo VPN a dron stratí internet, proxy sa stratí spolu s ním a na opravu budete potrebovať miestny prístup.

## Otvorenie cez VPN

Pripojte počítač k VPN organizácie rovnako ako pozemnú stanicu (pozrite si [Pripojenie pozemnej stanice](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/)). Potom **Otvoriť cez VPN** otvorí rozhranie dronu priamo so všetkými funkciami naživo. Je to lepšia voľba pre všetko, čo presahuje zmenu jedného nastavenia.

Source: https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-uavcast/
