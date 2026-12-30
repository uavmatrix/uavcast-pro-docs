# Nastavenia, záznamy a zálohy

> Zmeňte webový port a jazyk UAVcast-Pro, stiahnite záznamy pre podporu v režime ladenia a zálohujte, obnovte alebo resetujte databázu nastavení na stránke Aplikácia.

Na stránke **Aplikácia** sú všetky nastavenia samotného UAVcast-Pro: licencia, aktualizácie, nastavenia rozhrania, sťahovanie záznamov a databáza nastavení. Stránku vidia iba správcovia a je to jediná stránka, ktorá funguje aj pred licencovaním zariadenia. Otvorte **Správa → Aplikácia**.

![Stránka Aplikácia: vľavo Správa licencií a Aktualizovať aplikáciu, vpravo karty Nastavenia, Záznam a Databáza](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Správa → Aplikácia.*

| Karta | Popísané v |
| --- | --- |
| **Správa licencií** | [Licencia a aktivácia](https://docs.uavmatrix.com/sk/get-started/license-activation/) |
| **Aktualizovať aplikáciu** | [Aktualizácia UAVcast-Pro](https://docs.uavmatrix.com/sk/get-started/updating/) |
| **Nastavenia**, **Záznam**, **Databáza** | Táto stránka |

## Nastavenia

| Nastavenie | Predvolená hodnota | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Spustiť prehliadku** |  |  | Znova spustí sprievodcu rozhraním. |
| **Tmavý motív** | Zapnuté | Zapnuté, vypnuté | Uložené pre každý prehliadač. Je aj v prepínači motívu na hornom paneli. |
| **Port servera** | `80` | 1–65535 | Port webového rozhrania. Pozri nižšie. |
| **Jazyk** | Jazyk prehliadača, inak angličtina | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Aj v používateľskej ponuke v dolnej časti bočného panela. |

### Zmena portu webového rozhrania

1. Zadajte nový port do poľa **Port servera**.
2. Vyberte **Odoslať a reštartovať server**. Zobrazí sa okno s **novou adresou URL**, napríklad `http://192.168.1.50:8080`.
3. Počkajte pár sekúnd a otvorte novú adresu.

Záložky a odkazy na starú adresu prestanú fungovať. Po zmene portu sa zobrazí upozornenie *Port servera bol zmenený z predvoleného portu 80.* Od verzie UAVcast-Pro 6.5.3 sa port pri aktualizácii zachová; staršie verzie ho vrátia na 80.

## Záznam

UAVcast-Pro zapisuje záznam každej služby osobitne. Keď niečo zlyhá, stiahnite ich a pošlite podpore.

1. Zapnite **Režim ladenia** pre podrobnejšie údaje. Problém vyvolajte znova.
2. V časti **Vyberte záznamy na stiahnutie** nechajte **Všetky záznamy** alebo vyberte jednu službu.
3. V časti **Vyberte časové obdobie** zvoľte obdobie, ktoré pokrýva problém (od **Posledných 10 minút** po **Celé obdobie**).
4. Vyberte **Stiahnuť**. Stiahne sa súbor ZIP.
5. Pošlite ho e-mailom na [support@uavmatrix.com](mailto:support@uavmatrix.com) spolu s krátkym popisom, čo sa stalo. Potom vypnite **Režim ladenia**.

Súčasťou sťahovania je snímka `diagnostics.txt` (nastavenia, sériové porty, udalosti napájania a USB), ktorá urýchli podporu.

| Záznam | Čo obsahuje |
| --- | --- |
| **Správca Mavlink**, **Publikátor Mavlink** | Spojenie s riadiacou jednotkou letu, smerovanie na pozemné stanice |
| **Server kamery**, **Detektor kamery** | Video pipeline, zisťovanie kamier |
| **Správca modemu**, **Detektor modemu** | Pripojenie modemu, pokusy o APN |
| **Správca VPN** | ZeroTier a Tailscale |
| **Klient NTRIP** | Korekcie RTK |
| **Správca DNS** | Aktualizácie dynamického DNS |
| **Správa licencií** | Aktivácia a kontrola licencie každé 4 hodiny |
| **Aktualizátor aplikácie**, **Inštalátor aplikácií** | Aktualizácie a inštalácie |
| **Backendový server API** | Interné API |

**Odstrániť všetky záznamy** zmaže všetky súbory záznamov. Nedá sa to vrátiť späť, takže to urobte pred tým, ako problém vyvoláte znova, ak chcete čistý záznam. Na dronu sú záznamy v `/opt/uavcast-pro/logs`.

Každá stránka má aj konzolu **Záznamy akcií**, ktorá zobrazuje živý záznam služby danej stránky.

## Databáza

Všetky nastavenia (pozemné stanice, riadiaca jednotka letu, kamera, modem, VPN, NTRIP, používatelia, nástenky, injektory, údaje o licencii) sú uložené v jednej databáze SQLite `/opt/uavcast-pro/uavcast.db`.

| Akcia | Čo robí |
| --- | --- |
| **Zálohovať databázu** | Stiahne databázu ako `uavcast_backup.db`. |
| **Obnoviť databázu** | Nahrá zálohu `.db` a nahradí aktuálne nastavenia vrátane používateľov. |
| **Resetovať databázu** | Obnoví predvolené nastavenia pozemných staníc, riadiacej jednotky letu, kamery, VPN a Dynamický DNS. Používatelia, licencia, modem, NTRIP, nastavenia nahrávania, nástenky, injektory a párovanie s Fleet Manager sa zachovajú. Nedá sa to vrátiť späť. |

Zálohy používajte na uchovanie overenej konfigurácie pred zmenami alebo na to, aby ste druhý dron nastavili rovnako. Po obnovení reštartujte palubný počítač, aby sa každá služba spustila s obnovenými nastaveniami.

> **Obnovenie na inom hardvéri**
>
> Údaje o licencii v databáze sú viazané na zariadenie, z ktorého pochádzajú. Po obnovení zálohy na inom Pi alebo SD karte aktivujte licenciu na novom zariadení. Obnovenie zároveň prenesie aj používateľov a heslá zo zálohy.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/application-settings/
