# Korekcie NTRIP / RTK

> Streamujte korekcie RTCM3 z NTRIP casteru cez 4G/LTE do riadiacej jednotky letu pre polohovanie RTK Fixed. Nastavenia casteru, mountpointu, VRS a GGA.

UAVcast-Pro má vstavaného klienta NTRIP. Pripája sa k casteru NTRIP v1 alebo v2 cez internetové spojenie dronu, prijíma korekcie RTCM3 a posiela ich riadiacej jednotke letu ako MAVLink `GPS_RTCM_DATA`. Robí to rovnako ako „Inject GPS“ v Mission Planner, ale priamo z dronu. Nepotrebujete pozemnú stanicu ani základňovú stanicu na mieste. Otvorte ho v **Riadiaca jednotka letu → NTRIP / RTK**.

## Predtým, ako začnete

- GPS s podporou RTK na riadiacej jednotke letu: viacfrekvenčný prijímač s fázovými meraniami, napríklad u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ alebo Septentrio Mosaic. Štandardná GPS M8/M10 korekcie ignoruje.
- Účet u NTRIP casteru: národná sieť CORS, komerčná služba (Trimble, Hexagon, Topcon a ďalší) alebo [RTK2go](http://rtk2go.com/). Potrebujete hostiteľa, port, mountpoint a zvyčajne používateľské meno a heslo.
- Internet na dronu a pripojenú riadiacu jednotku letu.

## Nastavenie klienta NTRIP

1. Otvorte **Riadiaca jednotka letu → NTRIP / RTK**.
2. V časti **Caster** zadajte **Hostiteľ casteru** (napríklad `ntrip.example.com`) a **Port** (`2101` pre väčšinu casterov).
3. V časti **Overenie** zadajte **Používateľské meno** a **Heslo**. Overte ich tlačidlom **Otestovať pripojenie**: *Caster prijal prihlasovacie údaje.*
4. Vyberte **Prehliadať mountpointy**, v zozname zvoľte najbližší a vyberte **Vybrať**. Alebo ho napíšte do poľa **Mountpoint**.
5. Ak je mountpoint stream VRS alebo „najbližšia základňa“ (v stĺpci **NMEA** je **Vyžadované**), nechajte **Odosielať GGA smerom nahor** zapnuté.
6. Zapnite **Zapnúť klienta NTRIP**.

Karta **Stav** sa zmení na **Streamujú sa korekcie** a zobrazí **Celkovo prijaté**, **Priepustnosť**, **Posledný rámec RTCM** a **Nedávne typy správ**. Pri čistom nebi sa **RTK fix** riadiacej jednotky letu zmení z **3D určenie** na **RTK float** a potom na **RTK fixed**, zvyčajne do minúty či dvoch.

![Karta NTRIP / RTK s panelom stavu zobrazujúcim Vypnuté a nulovými počítadlami a kartou kvality GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Riadiaca jednotka letu → NTRIP / RTK pred nastavením casteru: stav Vypnuté, počítadlá na nule a bez fixu GPS.*

## Prehľad nastavení

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnúť klienta NTRIP** | Vypnuté | Zapnuté, vypnuté |  |
| **Hostiteľ casteru** | prázdne | názov hostiteľa alebo IP | Vyžadované. |
| **Port** | `2101` | 1–65535 | Niektoré casteri s TLS používajú 2102 alebo 443. |
| **Mountpoint** | prázdne | názov mountpointu casteru | Vyžadované. Zoznam mountpointov casteru načítate tlačidlom **Prehliadať mountpointy**. |
| **Použiť TLS (HTTPS)** | Vypnuté | Zapnuté, vypnuté | Pre casters, ktoré vyžadujú TLS. Väčšina verejných casterov používa obyčajný TCP. |
| **Používateľské meno** / **Heslo** | prázdne |  | Pri anonymných casteroch nechajte prázdne. RTK2go chce ako používateľské meno skutočnú e-mailovú adresu a bez hesla. |
| **Odosielať GGA smerom nahor** | Zapnuté | Zapnuté, vypnuté | Posiela vašu polohu ako NMEA `$GPGGA`, aby VRS a casteri s najbližším mountpointom mohli vytvoriť korekcie pre vašu polohu. |
| **Interval odosielania (sekundy)** | `10` | sekundy | Ako často sa GGA posiela. |
| **Zdroj polohy** | **Živá poloha z riadiacej jednotky letu** | **Živá poloha z riadiacej jednotky letu**, **Pevná ručne zadaná poloha** |  |
| **Zemepisná šírka** / **Zemepisná dĺžka** / **Výška (m)** | `0` |  | Ručne zadaná poloha. Používa sa aj ako záložná, kým riadiaca jednotka letu nemá GPS fix. |

## Čítanie karty kvality GPS

**Kvalita GPS** zobrazuje živý fix z riadiacej jednotky letu a meranie, ktoré sa nespolieha na vlastný odhad prijímača:

- **Typ určenia** a **Satelity**.
- **Vodorovná presnosť** a **Zvislá presnosť**: odhad samotného prijímača.
- **Stabilita polohy (1σ)**: o koľko sa poloha skutočne pohybuje, keď dron stojí, meraná v krátkom okne. Za letu zobrazuje **Pohybuje sa**.
- **Posledná korekcia**: čas od posledného preposlaného rámca RTCM. Ak tento údaj stále rastie, korekcie sa zastavili.

Ak vidíte **Prijímač neposiela stav RTK**, riadiaca jednotka letu nikdy nenahlásila stav RTK. Zvyčajne GPS nepodporuje RTK. Korekcie sa aj tak preposielajú.

## Cez mobilné spojenie

Korekcie sú malé (zvyčajne 1 až 5 kbit/s), takže sa ľahko zmestia vedľa telemetrie a videa. Po krátkom výpadku internetu sa klient pripojí znova do niekoľkých sekúnd. Spojenie s casterom, ktoré prestalo prenášať dáta, sa zistí do 15 sekúnd a znova sa otvorí.

[Dashboard](https://docs.uavmatrix.com/sk/uavcast-pro/dashboard/) zobrazuje stav klienta v riadku **Korekcie RTK**.

## Riešenie problémov

| Príznak | Čo skontrolovať |
| --- | --- |
| Stav **Chyba**, **Odpoveď casteru** zobrazuje `401` | Zlé používateľské meno alebo heslo, alebo účet nemá na tomto mountpointe povolený prístup. |
| **Pripojené**, ale žiadne rámce RTCM | Mountpoint vyžaduje GGA. Zapnite **Odosielať GGA smerom nahor** a skontrolujte, či má riadiaca jednotka letu 3D určenie, alebo nastavte ručnú polohu. |
| Prichádza RTCM, určenie zostáva na **3D určenie** | GPS nepodporuje RTK alebo GNSS systémy mountpointu nezodpovedajú vášmu prijímaču. Skontrolujte stĺpec **GNSS** v zozname mountpointov. |
| **RTK float**, nikdy nie **RTK fixed** | Základňa je príliš ďaleko (cieľte na menej ako 20 až 30 km), zlý výhľad na oblohu alebo viacnásobný odraz signálu. Skúste bližší mountpoint. |

**Záznam služby NTRIP** v dolnej časti stránky zobrazuje každé pripojenie, opätovné pripojenie a odpoveď casteru.

Ďalšie kontroly: [Korekcie RTK neprichádzajú](https://docs.uavmatrix.com/sk/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/sk/uavcast-pro/flight-controller/ntrip-rtk/
