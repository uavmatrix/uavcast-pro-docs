# Používatelia a prístup

> Zabezpečte webové rozhranie UAVcast-Pro prihlásením správcu, pridajte používateľov iba na čítanie, ktorí môžu sledovať telemetriu a video, ale nemôžu ovládať dron, a zmeňte alebo obnovte heslá.

Čerstvá inštalácia UAVcast-Pro nemá žiadnych používateľov ani prihlásenie: každý, kto otvorí webové rozhranie, má plné práva správcu. Ak chcete zapnúť prihlásenie, pridajte používateľa so správcovskými právami. Potom môžete pridať používateľov **Iba na čítanie** pre pozorovateľov, zákazníkov alebo operátorov nákladu, ktorí majú vidieť všetko, ale nič nemeniť. Otvorte **Správa → Používatelia**.

![Stránka Používatelia s otvoreným oknom pridania používateľa: meno, heslo, potvrdenie hesla a rola](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/users.webp)

*Správa → Používatelia s otvoreným oknom pridania používateľa.*

## Zapnutie prihlásenia

1. Otvorte **Používatelia** a vyberte **Pridať používateľa**.
2. Zadajte **Používateľské meno** (aspoň 3 znaky), **Heslo** (aspoň 6 znakov) a **Potvrdiť heslo**.
3. Vyberte **Vytvoriť používateľa**. Prvý používateľ je vždy **Správca** (*Prvý používateľ musí byť správca*).

Od tejto chvíle každý návštevník uvidí prihlasovaciu stránku. Prihlásenie vydrží 7 dní v danom prehliadači alebo dovtedy, kým nevyberiete **Odhlásiť sa** v používateľskej ponuke v dolnej časti bočného panela.

> **Webové rozhranie používa obyčajný HTTP**
>
> Prihlasovacie údaje a nastavenia sa prenášajú nešifrovane. To je v poriadku vo vašej vlastnej lokálnej sieti alebo vo [VPN](https://docs.uavmatrix.com/sk/uavcast-pro/connectivity/vpn/), ale port webového rozhrania nikdy nepresmerujte na internet.

## Roly

| Môže… | **Správca** | **Iba na čítanie** |
| --- | --- | --- |
| Zobraziť stránky Dashboard, Dátové toky, Riadiaca jednotka letu, Letová mapa, Pozemné riadiace stanice a Kamera | Áno | Áno |
| Sledovať živé video a telemetriu, zobrazovať nástenky a nahrávky | Áno | Áno |
| Meniť ľubovoľné nastavenie | Áno | Nie |
| Armovať, disarmovať, meniť režim, spúšťať alebo mazať misie | Áno | Nie |
| Spúšťať alebo zastavovať nahrávanie | Áno | Nie |
| Otvoriť Modem, Virtuálna privátna sieť (VPN), Dynamický DNS, Siete, Správa flotily, Používatelia a Aplikácia | Áno | Nie (skryté) |

Používateľa **Iba na čítanie** nemôžete vytvoriť skôr, než existuje správca (*Najprv vytvorte používateľa so správcovskými právami, až potom pridajte používateľov iba na čítanie*).

Weboví používatelia iba na čítanie sa líšia od prepínača **Iba na čítanie** na cieli pozemnej stanice, ktorý blokuje príkazy z programu pozemnej stanice. Pozrite si [Pozemné riadiace stanice](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/).

## Zmena hesla

Vyberte **Zmeniť heslo**, zadajte **Aktuálne heslo** a dvakrát **Nové heslo** a vyberte **Aktualizovať heslo**. Heslá sa ukladajú ako hashe bcrypt.

## Odstránenie používateľa

Vyberte **Odstrániť** v riadku používateľa a potvrďte.

- Svoj účet nemôžete odstrániť, kým existujú ďalší používatelia.
- Odstránením **posledného** používateľa sa prihlásenie znova vypne: *Po odstránení bude aplikácia otvorená bez overenia, kým nebude vytvorený nový používateľ.*

## Zabudnuté heslo správcu

Neexistuje odkaz na obnovenie, pretože dron nemá e-mail a obnovenie hesla nie je samoobslužné.

- Ak sa môže prihlásiť iný správca, môže váš účet odstrániť v časti **Používatelia** a vytvoriť ho znova.
- Ak sa nikto s rolou správcu nemôže prihlásiť, kontaktujte podporu na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Uveďte svoj licenčný kľúč (alebo e-mail, ktorým ste ho kúpili), názov hostiteľa alebo názov zariadenia tak, ako sa zobrazuje v **Aplikácia → Správa licencií → Aktivované zariadenia**, verziu UAVcast-Pro a či sa k zariadeniu viete pripojiť cez SSH.

Source: https://docs.uavmatrix.com/sk/uavcast-pro/users/
