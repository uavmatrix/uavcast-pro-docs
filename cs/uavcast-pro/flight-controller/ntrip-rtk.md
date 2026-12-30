# Korekce NTRIP / RTK

> Posílejte korekce RTCM3 z NTRIP casteru přes 4G/LTE do řídicí jednotky pro polohování RTK Fixed. Nastavení casteru, mountpointu, VRS a GGA.

UAVcast-Pro má vestavěného klienta NTRIP. Připojuje se k casteru NTRIP v1 nebo v2 přes internetové spojení dronu, přijímá korekce RTCM3 a předává je řídicí jednotce jako MAVLink `GPS_RTCM_DATA`, stejně jako to dělá Mission Planner funkcí „Inject GPS“, ale přímo z dronu. Pozemní stanici ani základnu na místě nepotřebujete. Najdete to v **Řídicí jednotka → NTRIP / RTK**.

## Před začátkem

- GPS s podporou RTK na řídicí jednotce: vícefrekvenční přijímač s měřením fáze nosné, například u-blox F9P, Holybro H-RTK, CUAV C-RTK, Here3+ nebo Septentrio Mosaic. Běžné GPS M8/M10 korekce ignorují.
- Účet u casteru NTRIP: národní síť CORS, komerční služba (Trimble, Hexagon, Topcon a další), nebo [RTK2go](http://rtk2go.com/). Potřebujete adresu hostitele, port, mountpoint a obvykle uživatelské jméno a heslo.
- Internet na dronu a připojená řídicí jednotka.

## Nastavení klienta NTRIP

1. Přejděte na **Řídicí jednotka → NTRIP / RTK**.
2. V části **Caster** zadejte **Adresa casteru** (například `ntrip.example.com`) a **Port** (`2101` u většiny casterů).
3. Zadejte **Uživatelské jméno** a **Heslo** v části **Ověření**. Vyberte **Otestovat připojení** a ověřte je: *Caster přijal přihlašovací údaje.*
4. Vyberte **Procházet mountpointy**, vyberte nejbližší z seznamu a potvrďte **Vybrat**. Nebo ho napište do pole **Mountpoint**.
5. Pokud je mountpoint VRS nebo „nejbližší základna“ (ve sloupci **NMEA** je **Vyžadováno**), nechte zapnuté **Odesílat GGA upstream**.
6. Zapněte **Zapnout klienta NTRIP**.

Karta **Stav** se změní na **Přijímají se korekce** a ukáže **Celkem přijato**, **Propustnost**, **Poslední rámec RTCM** a **Nedávné typy zpráv**. Při volném nebi přejde **RTK fix řídicí jednotky** z **3D fix** na **RTK float** a pak na **RTK pevný**, obvykle za minutu nebo dvě.

![Záložka NTRIP / RTK se stavovým panelem ve stavu Vypnuto, nulovými počítadly a kartou kvality GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Řídicí jednotka → NTRIP / RTK před nastavením casteru: stav Vypnuto, počítadla na nule a bez fixu GPS.*

## Přehled nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Zapnout klienta NTRIP** | Vypnuto | Zapnuto, vypnuto |  |
| **Adresa casteru** | prázdné | název hostitele nebo IP adresa | Povinné. |
| **Port** | `2101` | 1–65535 | Některé casters s TLS používají 2102 nebo 443. |
| **Mountpoint** | prázdné | název mountpointu casteru | Povinné. Pomocí **Procházet mountpointy** načtete sourcetable casteru. |
| **Použít TLS (HTTPS)** | Vypnuto | Zapnuto, vypnuto | Pro casters, které vyžadují TLS. Většina veřejných casterů používá prosté TCP. |
| **Uživatelské jméno** / **Heslo** | prázdné |  | Pro anonymní casters nechte prázdné. RTK2go chce jako uživatelské jméno skutečnou e-mailovou adresu a žádné heslo. |
| **Odesílat GGA upstream** | Zapnuto | Zapnuto, vypnuto | Posílá vaši polohu jako NMEA `$GPGGA`, aby casters VRS a casters s nejbližším mountpointem mohly spočítat korekce pro vaši polohu. |
| **Interval odesílání (sekundy)** | `10` | sekundy | Jak často se posílá GGA. |
| **Zdroj polohy** | **Živá poloha z letového regulátoru** | **Živá poloha z letového regulátoru**, **Pevná ruční poloha** |  |
| **Zeměpisná šířka** / **Zeměpisná délka** / **Výška (m)** | `0` |  | Ruční poloha. Používá se také jako záložní, dokud řídicí jednotka nemá fix GPS. |

## Čtení karty kvality GPS

**Kvalita GPS** ukazuje živý fix z řídicí jednotky a měření, které se nespoléhá na vlastní odhad přijímače:

- **Typ fixu** a **Družice**.
- **Vodorovná přesnost** a **Svislá přesnost**: vlastní odhad přijímače.
- **Stabilita polohy (1σ)**: o kolik se poloha skutečně hýbe, když dron stojí, měřeno v krátkém okně. Za letu ukazuje **Pohyb**.
- **Poslední korekce**: čas od posledního přeposlaného rámce RTCM. Pokud tahle hodnota stále roste, korekce přestaly chodit.

Pokud vidíte **Přijímač neposílá stav RTK**, řídicí jednotka nikdy nenahlásila stav RTK. Obvykle GPS není schopné RTK. Korekce se přesto přeposílají.

## Přes mobilní spojení

Korekce jsou malé (obvykle 1 až 5 kbit/s), takže se snadno vejdou vedle telemetrie a videa. Po krátkém výpadku internetu se klient připojí zpět během několika sekund. Tichý spoj s casterem se zjistí do 15 sekund a znovu se otevře.

[Přehled](https://docs.uavmatrix.com/cs/uavcast-pro/dashboard/) ukazuje stav klienta v řádku **Korekce RTK**.

## Řešení problémů

| Příznak | Co zkontrolovat |
| --- | --- |
| Stav **Chyba**, **Odpověď casteru** ukazuje `401` | Špatné uživatelské jméno nebo heslo, nebo účet na tomto mountpointu nemá přístup. |
| **Připojeno**, ale žádné rámce RTCM | Mountpoint potřebuje GGA. Zapněte **Odesílat GGA upstream** a ověřte, že řídicí jednotka má 3D fix, nebo nastavte ruční polohu. |
| Přicházejí RTCM, fix zůstává na **3D fix** | GPS není schopné RTK, nebo systémy GNSS mountpointu neodpovídají vašemu přijímači. Zkontrolujte sloupec **GNSS** v sourcetable. |
| **RTK float**, nikdy **RTK pevný** | Základna je příliš daleko (cílte pod 20 až 30 km), špatný výhled na oblohu nebo vícecestné šíření. Zkuste bližší mountpoint. |

**Protokol služby NTRIP** ve spodní části stránky ukazuje každé připojení, opětovné připojení a odpověď casteru.

Další kontroly: [Korekce RTK nepřicházejí](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/).

Source: https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/
