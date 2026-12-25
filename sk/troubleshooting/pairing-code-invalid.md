# Párovací kód je neplatný alebo vypršal

> Oprava chýb Neplatný párovací kód, Platnosť tohto párovacieho kódu vypršala a Licenciu nevlastní žiadny člen tejto organizácie pri párovaní UAV s Fleet Manager.

Zadali ste kód z UAVcast-Pro do sprievodcu **Spárovať zariadenie** vo Fleet Manager a ten bol odmietnutý.

Párovanie funguje týmto smerom: **UAVcast-Pro zobrazí kód a vy ho zadáte do Fleet Manager**. Kód má 8 číslic a platí 5 minút.

![Sprievodca Spárovať UAV vo Fleet Manager s chybovým hlásením Platnosť tohto párovacieho kódu vypršala](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager odmieta kód: chyba sa zobrazí ako oznámenie na kroku Párovací kód, tu Platnosť tohto párovacieho kódu vypršala.*

| Chyba vo Fleet Manager | Príčina | Riešenie |
| --- | --- | --- |
| **Párovací kód musí mať 8 číslic** / **Zadajte platný 8-miestny kód** | Príliš málo číslic alebo písmená | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-1) |
| **Neplatný párovací kód** | Preklep alebo kód, ktorý nikdy neexistoval | [Kontrola 1](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-1) |
| **Platnosť tohto párovacieho kódu vypršala** | Uplynulo viac ako 5 minút | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-2) |
| **Tento párovací kód už bol použitý** | Kód sa už raz použil | [Kontrola 2](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-2) |
| **Licenciu nevlastní žiadny člen tejto organizácie** | Licenciu drona vlastní účet mimo organizácie | [Kontrola 3](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-3) |
| **Neplatný licenčný kľúč** / **Platnosť licencie vypršala** / **Platba za licenciu bola vrátená** | Licencia drona nie je v obchode platná | [Kontrola 4](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-4) |
| **Toto UAV je už spárované s organizáciou** | UAV je spárované s inou organizáciou | [Kontrola 5](https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/#check-5) |
| **Príliš veľa pokusov. Počkajte minútu a skúste to znova.** | Limit po opakovaných pokusoch | Počkajte minútu |

## Kontrola 1: Zadajte aktuálny kód

1. V UAVcast-Pro prejdite na **Správa flotily** a kliknite na **Pripojiť k Fleet Manager**.
2. Skopírujte 8 číslic zobrazených pod **Párovací kód**.
3. Vo Fleet Manager prejdite na **Flotila → Spárovať zariadenie**, vyberte organizáciu a zadajte kód pod **Zadajte párovací kód**.

## Kontrola 2: Získajte nový kód

Kód platí 5 minút a funguje len raz. Keď časovač **Vyprší o** dosiahne nulu, kliknite v UAVcast-Pro znova na **Pripojiť k Fleet Manager** a dostanete nový kód. Ak UAVcast-Pro kód vôbec nedostane, zobrazí *Unable to connect to Fleet Manager. Please check your internet connection.*: najprv opravte internet na drone.

## Kontrola 3: Licenciu vlastní niekto mimo organizácie

Fleet Manager prijme drona len vtedy, ak jeho licenciu UAVcast-Pro kúpil člen organizácie, do ktorej párujete. Zhoda sa robí podľa e-mailovej adresy účtu v obchode, ktorý licenciu vlastní.

Vyriešte to jedným z týchto spôsobov:

- Pozvite účet, ktorý kúpil licenciu, do organizácie (**Tím**), a potom párujte znova.
- Spárujte do organizácie, v ktorej je vlastníkom licencie člen.
- Ak ste licenciu kúpili inou e-mailovou adresou, požiadajte **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, aby pridal túto adresu ako e-mailovú adresu licencie k vášmu používateľovi vo Fleet Manager.

Pozrite si [Licencie vo Fleet Manager](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).

## Kontrola 4: Licencia nie je platná

Na drone otvorte **Aplikácia → Správa licencií** a skontrolujte **Stav licencie**. Vypršanú alebo vrátenú licenciu treba predĺžiť na [uavmatrix.com](https://uavmatrix.com/). Ak UAVcast-Pro nemá aktívnu licenciu, nemôže požiadať o kód (*No valid license found. Please activate your license first.*): pozrite si [Licenciu sa nedarí aktivovať](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/).

## Kontrola 5: Už spárované inde

UAV patrí do jednej organizácie. Ak ho chcete presunúť, najprv ho odstráňte zo starej organizácie. Spárovanie do rovnakej organizácie je povolené a zachová históriu UAV. Pozrite si [Odstránenie alebo prenos UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/).

## Stále odmietnuté?

Pošlite presné znenie chyby, názov hostiteľa UAV a názov organizácie na **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Súvisiace: [Spárovanie Fleet Manager v UAVcast-Pro](https://docs.uavmatrix.com/sk/uavcast-pro/fleet-pairing/) · [Spárovanie prvého UAV](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/sk/troubleshooting/pairing-code-invalid/
