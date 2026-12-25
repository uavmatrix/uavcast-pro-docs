# Korekce RTK nedorazí

> NTRIP uvízl na stavu Připojování, nepředávají se zprávy RTCM nebo není RTK pevný? Zkontrolujte adresu casteru, port, mountpoint, přihlášení, GGA upstream a GPS přijímač.

V **Řídicí jednotka → NTRIP / RTK** stav nedosáhne na **Přijímají se korekce**, **Předané zprávy RTCM** zůstávají na nule, nebo korekce tečou, ale řídicí jednotka se nikdy nedostane za **3D fix** nebo **RTK float**.

Řetězec má čtyři články: internet → caster → UAVcast-Pro → řídicí jednotka → GPS přijímač. Najděte první, který se přeruší.

![Záložka NTRIP / RTK se stavovým panelem, počítadly, řádkem odpovědi casteru a kartou Kvalita GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Řídicí jednotka → NTRIP / RTK na jednotce bez nastaveného casteru: stav Vypnuto, počítadla na nule a Odpověď casteru prázdná. Zdravý stav je Přijímají se korekce, odpověď casteru 200 a počítadla rostou.*

| Co vidíte | Pravděpodobná příčina | Začněte u |
| --- | --- | --- |
| Stav Připojování nebo Chyba, bez odpovědi casteru | Špatný host nebo port, nesoulad TLS, nebo žádný internet | [Kontrola 1](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Odpověď casteru 401 Unauthorized | Špatné uživatelské jméno, heslo nebo mountpoint | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Log hlásí, že caster vrátil sourcetable | Název mountpointu je špatně | [Kontrola 2](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Připojeno, ale žádná data RTCM, každých pár sekund se znovu připojuje | Caster nejdřív potřebuje pozici GGA | [Kontrola 3](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM předáno, fix zůstává na 3D fix | Spojení s řídicí jednotkou je přerušeno, nebo přijímač neumí RTK | [Kontrola 4](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, nikdy RTK pevný | Výhled na oblohu, vzdálenost od základny, nebo čas | [Kontrola 5](https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Kontrola 1: Dostaňte se na caster

1. Zkontrolujte **Adresa casteru** a **Port**. Většina veřejných casterů používá prosté TCP na portu `2101`.
2. **Použít TLS (HTTPS)** musí odpovídat casteru. Komerční castery (Trimble, Hexagon, Topcon a další) často vyžadují TLS, obvykle stále na portu 2101, někdy na 2102 nebo 443. Veřejné castery TLS obvykle nepoužívají.
3. Ujistěte se, že dron má internet. **Přehled → Mobilní síť** by mělo být připojeno. Pokud ne, viz [Modem 4G je připojen, ale bez internetu](https://docs.uavmatrix.com/cs/troubleshooting/modem-no-internet/).
4. Některé mobilní tarify blokují neobvyklé odchozí porty. Pokud caster nabízí port 443, zkuste ho.

## Kontrola 2: Přihlášení a mountpoint

1. Stiskněte **Otestovat připojení**. **Caster přijal přihlašovací údaje.** znamená, že uživatelské jméno a heslo jsou správné.
2. U rtk2go.com použijte jako **Uživatelské jméno** skutečnou e-mailovou adresu a pole **Heslo** nechte prázdné.
3. Stiskněte **Procházet mountpointy** a vyberte mountpoint ze seznamu, místo abyste název psali. Dávejte přednost tomu, který je blízko místa, kde létáte.

Pokud caster místo dat odpoví svým sourcetable, log NTRIP hlásí *caster returned sourcetable — check mountpoint*. Název mountpointu je špatně nebo už neexistuje.

## Kontrola 3: Posílejte GGA upstream

Castery typu VRS a castery s nejbližším mountpointem posílají korekce, až zjistí, kde jste. Sloupec **NMEA** v prohlížeči mountpointů u těchto mountpointů ukazuje **Vyžadováno**.

1. Zapněte **Odesílat GGA upstream** (ve výchozím stavu zapnuto). **Interval odesílání (sekundy)** je ve výchozím stavu 10.
2. **Zdroj polohy**: **Živá poloha z letového regulátoru** je správná v letu. Dokud řídicí jednotka nehlásí GPS fix, UAVcast-Pro použije **Pevná ruční poloha**, takže pro testy na stole zadejte zeměpisnou šířku a délku blízko vás.
3. Sledujte, jak se aktualizuje **Naposledy odeslaná GGA**.

UAVcast-Pro se sám znovu připojí, když caster zmlkne, a log ukazuje *no data from caster for …s — reconnecting*. Po krátkém výpadku internetu se korekce obnoví během několika sekund.

## Kontrola 4: Od UAVcast-Pro k přijímači

Korekce se k GPS dostávají přes spojení s řídicí jednotkou jako MAVLink `GPS_RTCM_DATA`.

1. Řídicí jednotka musí být **Připojeno** na **Řídicí jednotka → Připojení**. Pokud ne, viz [Chybí heartbeat MAVLink](https://docs.uavmatrix.com/cs/troubleshooting/no-mavlink-heartbeat/).
2. Podívejte se na kartu **Kvalita GPS**. **Přijímač neposílá stav RTK** znamená, že řídicí jednotka nikdy nehlásila stav RTK. Připojené GPS obvykle neumí RTK: RTK potřebuje přijímač s měřením fáze nosné, například u-blox F9P, Here3+ nebo Septentrio Mosaic. Běžný navigační modul M8N nebo M10 RTK nezvládne.
3. **Nedávné typy zpráv** by měly obsahovat konstelace, které přijímač používá (například 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou), a zprávu s pozicí základny (1005 nebo 1006).

## Kontrola 5: Float, ale nikdy Fixed

- Dejte anténě volnou oblohu. Stromy, budovy a vlastní elektronika dronu způsobují vícecestné šíření a šum.
- Počkejte. Studený start může trvat minutu nebo dvě i za dobrých podmínek.
- Vyberte bližší základnu. Přesnost a šance na fix klesají se vzdáleností od základní stanice.
- **Poslední korekce** v **Kvalita GPS** by měla zůstat na několika sekundách. Pokud roste, korekce se na spojení ztrácejí.

## Pořád nefunguje?

[Stáhněte logy](https://docs.uavmatrix.com/cs/troubleshooting/collect-logs/) s vybranou položkou **Klient NTRIP** a pošlete je spolu s poskytovatelem casteru a modelem GPS na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Celé nastavení je v článku [Nastavení RTK s NTRIP casterem](https://docs.uavmatrix.com/cs/guides/rtk-ntrip-caster/).

Související: [Nastavení NTRIP / RTK](https://docs.uavmatrix.com/cs/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/cs/troubleshooting/rtk-corrections-not-arriving/
