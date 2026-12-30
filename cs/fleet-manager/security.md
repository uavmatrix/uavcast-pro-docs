# Zabezpečení a soukromí

> Jak aplikace Fleet Manager zabezpečuje drony certifikáty TLS pro každý dron, vynucuje role pro každou organizaci a ukládá data.

Tato stránka je určena lidem, kteří musí aplikaci Fleet Manager schválit: bezpečnostním pracovníkům a vedoucím IT a provozu.

## Připojení dronu

- **Klientské certifikáty pro každý dron.** Při párování vydá Fleet Manager každému dronu vlastní klientský certifikát TLS. Dron ho používá k připojení k MQTT brokeru aplikace Fleet Manager na portu **8883**, což je jediný veřejný listener brokeru. Žádné sdílené heslo neexistuje.
- **Každý dron smí používat jen svá vlastní témata.** Identitou certifikátu je ID zařízení dronu a broker dovolí dronu publikovat a odebírat jen pod jeho vlastními tématy. Jeden napadený dron nemůže číst ani ovládat jiný.
- **Jen odchozí spojení.** Drony se připojují ven k aplikaci Fleet Manager. Na dronu ani v jeho síti neotevíráte příchozí porty.
- **Krátké okno pro párování.** Párovací kódy mají 8 náhodných číslic, platí 5 minut a dají se použít jen jednou. Kontroly kódů mají omezenou rychlost (10 kontrol a 5 pokusů o párování na uživatele za minutu). Certifikát dronu se vydá jen do chvíle, kdy se dron poprvé připojí, a nejpozději 15 minut po vypršení kódu.
- **Aktualizace certifikátů.** Když Fleet Manager zpřísní schéma certifikátů, starší drony se označí **Nutné nové párování** a nebudou tiše považovány za důvěryhodné.

## Dosah ke dronům z pozemní stanice

- Fleet Manager už nemá vlastní VPN. Pozemní stanice se dostane k dronu přes přímé spojení dronu nebo přes vlastní VPN dronu. Viz [Připojení pozemní stanice](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).
- Přímé spojení se schvaluje pro každý dron zvlášť, přímo na dronu v UAVcast-Pro, takže pozemní stanice jedné organizace nikdy nedosáhne na drony jiné organizace.

## Řízení přístupu

- Přihlášení probíhá přes váš účet UAVmatrix. Fleet Manager neukládá žádná hesla.
- Tři role pro každou organizaci (Vlastník, Správce, Pozorovatel), které server vynucuje u každé akce. Viz [Role a oprávnění](https://docs.uavmatrix.com/cs/fleet-manager/team/roles-and-permissions/).
- SSH terminál a vzdálený přístup k UAVcast-Pro jsou omezené na vlastníky a správce.
- Odkazy na pozvánky jsou šifrované, dají se použít jednou a po 7 dnech vyprší.
- UAVmatrix může pozastavit účty nebo organizace, které poruší podmínky. Pozastavení uživatelé uvidí **Účet pozastaven** nebo **Organizace pozastavena** s důvodem a kontaktem na podporu.

## Data, která Fleet Manager ukládá

| Data | Uchovávání |
| --- | --- |
| Telemetrie (poloha, výška, rychlost, kurz, baterie, režim, stav armování, GPS, stav služeb), jednou za sekundu | Podle nastavení uchovávání organizace: 7 dnů až 1 rok (výchozí 1 rok). Po 7 dnech se komprimuje. Smaže se při odebrání dronu. |
| Názvy uložených letů a časové rozsahy | Dokud se nesmažou, nebo dokud se dron neodebere |
| Příkazy odeslané dronům, včetně toho, kdo je odeslal | Dokud se dron neodebere |
| Záznam aktivity (kdo spároval, odebral, pozval a měnil role) | Zachová se, když se odeberou drony nebo členové |
| Mise | Dokud se nesmažou, nebo dokud se nesmaže organizace |
| Tikety podpory a jejich snímky obrazovky | Uchovávají se pro podporu |

Fleet Manager neukládá video. Video a MAVLink na pozemní stanice putují přímo mezi vašimi zařízeními, přes přímé spojení dronu nebo vlastní VPN, a Fleet Manager je nenahrává.

Terminál a vzdálený proxy přístup k UAVcast-Pro procházejí šifrovaným spojením aplikace Fleet Manager k dronu; jejich obsah se neukládá.

## Třetí strany

- **Mapy:** mapové dlaždice pocházejí od Esri; vrstvu vzdušného prostoru poskytuje OpenAIP přes aplikaci Fleet Manager.
- **FleetBot:** zprávy z chatu se posílají společnosti Anthropic, aby vygenerovala odpovědi. Nic dalšího z vaší organizace se neposílá. Viz [Podpora a FleetBot](https://docs.uavmatrix.com/cs/fleet-manager/support/#ask-fleetbot).
- **Analytika produktu a hlášení chyb:** Fleet Manager používá PostHog pro analýzu použití, například které stránky se otevírají a která tlačítka se používají, a pro hlášení chyb aplikace.

Source: https://docs.uavmatrix.com/cs/fleet-manager/security/
