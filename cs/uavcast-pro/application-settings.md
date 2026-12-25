# Nastavení aplikace, logy a zálohy

> Změňte webový port a jazyk UAVcast-Pro, stáhněte logy pro podporu v režimu ladění a zálohujte, obnovte nebo resetujte databázi nastavení na stránce Aplikace.

Stránka **Aplikace** obsahuje všechno, co se týká samotného UAVcast-Pro: licenci, aktualizace, nastavení rozhraní, stahování logů a databázi nastavení. Je viditelná jen pro správce a je to jediná stránka, která funguje i před aktivací licence zařízení. Otevřete **Správa → Aplikace**.

![Stránka Aplikace se Správou licencí a Aktualizací aplikace vlevo a kartami Nastavení, Logování a Databáze vpravo](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application.webp)

*Správa → Aplikace.*

| Karta | Popsáno v |
| --- | --- |
| **Správa licencí** | [Licence a aktivace](https://docs.uavmatrix.com/cs/get-started/license-activation/) |
| **Aktualizovat aplikaci** | [Aktualizace UAVcast-Pro](https://docs.uavmatrix.com/cs/get-started/updating/) |
| **Nastavení**, **Logování**, **Databáze** | Tato stránka |

## Nastavení

| Nastavení | Výchozí | Hodnoty | Poznámky |
| --- | --- | --- | --- |
| **Spustit prohlídku** |  |  | Znovu spustí průvodce rozhraním. |
| **Tmavý motiv** | Zapnuto | Zapnuto, vypnuto | Ukládá se pro každý prohlížeč. Je i v přepínači motivu v horní liště. |
| **Port serveru** | `80` | 1–65535 | Port webového rozhraní. Viz níže. |
| **Jazyk** | Jazyk prohlížeče, jinak angličtina | English, Español, Français, Deutsch, Italiano, Nederlands, Polski, Português, Suomi, Русский, Українська, Türkçe, हिन्दी, ไทย, Tiếng Việt, Bahasa Indonesia, Bahasa Melayu, Filipino, 日本語, 한국어, Svenska, Dansk, Norsk bokmål, Čeština, Slovenčina, Magyar, Română, Български, Hrvatski, Srpski, Lietuvių, Ελληνικά, עברית, العربية, 简体中文, 繁體中文 | Je i v uživatelské nabídce ve spodní části bočního panelu. |

### Změna portu webového rozhraní

1. Zadejte nový port do pole **Port serveru**.
2. Vyberte **Odeslat a restartovat server**. Zobrazí se dialog s **Nová URL**, například `http://192.168.1.50:8080`.
3. Počkejte několik sekund a otevřete novou URL.

Záložky a odkazy na starou adresu přestanou fungovat. Po změně portu se zobrazí varování *Port serveru byl změněn z výchozího portu 80.* Od verze UAVcast-Pro 6.5.3 se port při aktualizaci zachová. Starší verze ho vrátily na 80.

## Logování

UAVcast-Pro zaznamenává logy každé služby zvlášť. Když se něco pokazí, stáhněte je a pošlete podpoře.

1. Zapněte **Režim ladění** pro podrobnější údaje. Zopakujte problém.
2. V poli **Vyberte logy ke stažení** ponechte **Všechny logy**, nebo vyberte jednu službu.
3. V poli **Vyberte časový rozsah** zvolte období, které problém pokrývá (od **Poslední 10 minut** až po **Celý čas**).
4. Vyberte **Stáhnout**. Dostanete soubor zip.
5. Pošlete ho e-mailem na [support@uavmatrix.com](mailto:support@uavmatrix.com) s krátkým popisem, co se stalo. Potom **Režim ladění** znovu vypněte.

Stažený soubor obsahuje snímek `diagnostics.txt` (nastavení, sériové porty, události napájení a USB), který podpoře práci urychlí.

| Log | Obsahuje |
| --- | --- |
| **Správce Mavlink**, **Publikátor Mavlink** | Spojení s řídicí jednotkou, směrování na pozemní stanice |
| **Server kamery**, **Detektor kamery** | Videopipeline, hledání kamer |
| **Správce modemu**, **Detektor modemu** | Připojení modemu, pokusy o APN |
| **Správce VPN** | ZeroTier a Tailscale |
| **Klient NTRIP** | Korekce RTK |
| **Správce DNS** | Aktualizace dynamického DNS |
| **Správa licencí** | Aktivace a kontrola licence každé 4 hodiny |
| **Aktualizátor aplikace**, **Instalátor aplikací** | Aktualizace a instalace |
| **Server backendu API** | Interní API |

**Vyčistit všechny logy** smaže všechny soubory logů. Nelze to vzít zpět. Pokud chcete čistý log, udělejte to, než problém zopakujete. Na dronu jsou logy v `/opt/uavcast-pro/logs`.

Každá stránka má navíc konzoli **Logy akcí**, která zobrazuje živý log služby dané stránky.

## Databáze

Všechna nastavení (pozemní stanice, řídicí jednotka, kamera, modem, VPN, NTRIP, uživatelé, přehledy, injektory, údaje o licenci) jsou v jediné databázi SQLite, `/opt/uavcast-pro/uavcast.db`.

| Akce | Co dělá |
| --- | --- |
| **Zálohovat databázi** | Stáhne databázi jako `uavcast_backup.db`. |
| **Obnovit databázi** | Nahraje zálohu `.db` a nahradí aktuální nastavení, včetně uživatelů. |
| **Resetovat databázi** | Vrátí nastavení pozemních stanic, řídicí jednotky, kamery, VPN a dynamického DNS na výchozí hodnoty. Uživatelé, licence, modem, NTRIP, nastavení nahrávání, přehledy, injektory a spárování s Fleet Manager zůstanou zachovány. Nelze vzít zpět. |

Zálohy používejte k uchování ověřené konfigurace před změnami, nebo k tomu, abyste stejně nastavili druhý dron. Po obnovení restartujte zařízení, aby se všechny služby spustily s obnovenými nastaveními.

> **Obnovení na jiném hardwaru**
>
> Údaje o licenci v databázi jsou svázané se zařízením, ze kterého pocházejí. Po obnovení zálohy na jiném Raspberry Pi nebo SD kartě aktivujte licenci na novém zařízení. Obnovení přenese i uživatele a hesla ze zálohy.

Source: https://docs.uavmatrix.com/cs/uavcast-pro/application-settings/
