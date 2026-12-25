# Roly a oprávnenia

> Presná matica oprávnení pre roly Vlastník, Správca a Pozorovateľ vo Fleet Manager: párovanie, letové príkazy, terminál, misie, VPN a tím.

Fleet Manager má tri roly, ktoré sa nastavujú pre každú organizáciu. Osoba môže byť správcom v jednej organizácii a pozorovateľom v inej.

| Rola | Stručne |
| --- | --- |
| **Vlastník** | Všetko, čo môže správca, plus odstránenie organizácie a prenos vlastníctva. Presne jeden na organizáciu: osoba, ktorá ju vytvorila, alebo ten, na koho sa vlastníctvo previedlo. |
| **Správca** | Riadi flotilu: páruje a odstraňuje drony, posiela príkazy, otvára terminál, plánuje a nahráva misie, spravuje VPN a priradenia streamov a tím. |
| **Pozorovateľ** | Iba na čítanie. Vidí nástenku, flotilu, živú mapu, históriu letov, misie, sieť a tím, ale nič nemôže meniť ani ovládať. |

Nových členov pozývate ako správcov alebo pozorovateľov. Rola vlastníka sa prenáša len cez [Previesť vlastníctvo](https://docs.uavmatrix.com/sk/fleet-manager/team/#transfer-ownership).

## Matica oprávnení

Matica vychádza z pravidiel oprávnení, ktoré Fleet Manager presadzuje na serveri, takže skryté tlačidlo nie je nikdy jedinou prekážkou.

| Akcia | Vlastník | Správca | Pozorovateľ |
| --- | --- | --- | --- |
| **Flotila a drony** |  |  |  |
| Zobraziť nástenku, zoznam flotily, stránky UAV a živú mapu | ✓ | ✓ | ✓ |
| Sledovať prehrávanie histórie letov | ✓ | ✓ | ✓ |
| Ukladať, premenúvať a odstraňovať pomenované lety | ✓ | ✓ | – |
| Spárovať dron (**Spárovať zariadenie**) | ✓ | ✓ | – |
| Premenovať dron, zmeniť jeho farbu na mape | ✓ | ✓ | – |
| Odstrániť dron | ✓ | ✓ | – |
| **Príkazy** |  |  |  |
| Zmeniť letový režim, RTL, Loiter, Kruh | ✓ | ✓ | – |
| Armovať, disarmovať, vynútiť armovanie | ✓ | ✓ | – |
| Predletová kalibrácia | ✓ | ✓ | – |
| Spustiť, zastaviť a načítať misie na drone | ✓ | ✓ | – |
| Reštartovať alebo vypnúť palubný počítač | ✓ | ✓ | – |
| SSH **Terminál** na stránke UAV | ✓ | ✓ | – |
| **Otvoriť cez proxy** (webové rozhranie UAVcast-Pro cez Fleet Manager) | ✓ | ✓ | – |
| **Misie** |  |  |  |
| Zobraziť uložené misie | ✓ | ✓ | ✓ |
| Vytvárať, upravovať a odstraňovať misie | ✓ | ✓ | – |
| **Nahrať do dronu** | ✓ | ✓ | – |
| **Sieť a VPN** |  |  |  |
| Zobraziť stránku Sieť, zariadenia a priradenia streamov | ✓ | ✓ | ✓ |
| Zobraziť autentifikačný kľúč VPN a **Príkaz na pripojenie GCS** | ✓ | ✓ | – |
| Zapnúť VPN, generovať autentifikačné kľúče, **Odoslať do dronu** | ✓ | ✓ | – |
| Premenovať, meniť typ alebo odstrániť zariadenia VPN | ✓ | ✓ | – |
| Pridať, pozastaviť alebo odstrániť priradenia streamov | ✓ | ✓ | – |
| Odstrániť sieť VPN | ✓ | ✓ | – |
| **Tím** |  |  |  |
| Zobraziť členov a roly | ✓ | ✓ | ✓ |
| Pozývať členov (ako správcov alebo pozorovateľov) | ✓ | ✓ | – |
| Meniť rolu člena (okrem roly vlastníka) | ✓ | ✓ | – |
| Odstraňovať členov (okrem vlastníka), rušiť pozvánky | ✓ | ✓ | – |
| Previesť vlastníctvo | ✓ | – | – |
| **Organizácia a nastavenia** |  |  |  |
| Premenovať organizáciu, upraviť jej popis | ✓ | ✓ | – |
| Meniť uchovávanie telemetrie, prečisťovať alebo odstraňovať históriu | ✓ | ✓ | – |
| Odstrániť organizáciu | ✓ | – | – |
| **Všetci** |  |  |  |
| Používať FleetBot, vytvárať a zatvárať vlastné tikety podpory | ✓ | ✓ | ✓ |
| Upraviť vlastný profil (v účte UAVmatrix) | ✓ | ✓ | ✓ |

> **Správcovia môžu spravovať iných správcov**
>
> Správca môže pozvať nových správcov, znížiť iného správcu na pozorovateľa a odstrániť iných správcov. Rolu správcu prideľte len ľuďom, ktorým by ste zverili celú flotilu. Vlastník je jediný člen, ktorého správca nemôže zmeniť.

> **Čo vidia pozorovatelia**
>
> Pozorovatelia vidia tie isté stránky bez ovládacích prvkov. Ovládací panel UAV pozorovateľovi zobrazí živý stav a záznamy, ale žiadne tlačidlá letového režimu, misie ani armovania a žiadnu kartu Terminál. Na karte **Sieť** pozorovatelia nevidia autentifikačný kľúč VPN: *Autentifikačný kľúč VPN vidia len vlastníci a správcovia.* Služba Fleet Manager navyše kontroluje každý príkaz na serveri, takže pozorovateľ ho nemôže poslať ani iným spôsobom.

## Výber rolí pre firemnú flotilu

| Osoba | Odporúčaná rola |
| --- | --- |
| Manažér flotily alebo prevádzky | Vlastník (jedna osoba) |
| Piloti, technici a osoba, ktorá páruje nové drony | Správca |
| Zákazníci, ktorí sledujú svoju zákazku naživo, vedenie, auditori | Pozorovateľ |
| Dodávatelia, ktorí potrebujú lietať s vašimi dronmi | Správca, odstránený po skončení zákazky |

## Nie je rola: superadministrátor

Zamestnanci UAVmatrix majú oddelenú podpornú rolu naprieč všetkými organizáciami. Používa sa na podporné úlohy, napríklad [pridanie ďalších e-mailov licencií](https://docs.uavmatrix.com/sk/fleet-manager/licenses/#licenses-bought-with-another-email) k účtu. Nie je súčasťou vašej organizácie a nedá sa priradiť.

Source: https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/
