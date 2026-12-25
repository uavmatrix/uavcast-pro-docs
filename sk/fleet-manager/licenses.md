# Licencie a miesta

> Ako licencie UAVcast-Pro a sloty zariadení určujú, ktoré drony môžete spárovať vo Fleet Manageri, a ako používať licencie kúpené s iným e-mailom.

Fleet Manager je súčasťou vašej licencie UAVcast-Pro. Nemá vlastné predplatné, miesta ani plány. To, čo môžete spárovať, určujú vaše licencie UAVcast-Pro z [obchodu UAVmatrix](https://uavmatrix.com/):

- **Drony:** každý spárovaný dron beží s UAVcast-Pro s aktivovanou licenciou. Každá aktivácia využije jeden z **slotov pre zariadenia** v obchode („využité 2 z 5 slotov pre zariadenia“). Potrebujete viac dronov? Kúpte viac licencií alebo slotov. **Flotila → Potrebujete viac zariadení? → Zobraziť plány** vás zavedie do obchodu.
- **Členovia tímu:** zadarmo. Fleet Manager neobmedzuje počet ľudí, ktorých pozývate, a členovia nepotrebujú vlastnú licenciu.

> Fleet Manager je súčasťou licencie UAVcast-Pro. Každý spárovaný dron potrebuje jednu.
>
> [Kúpiť UAVcast-Pro](https://uavmatrix.com/sk/checkout) · [Pozrieť balíky a ceny](https://uavmatrix.com/sk/products)

## Čo Fleet Manager kontroluje pri párovaní

Keď zadáte párovací kód, Fleet Manager vyhľadá licenciu aktivovanú na tomto drone a skontroluje, či:

1. licencia existuje a je aktívna, nevypršala a nebola vrátená, a
2. jej **e-mail vlastníka** (účet v obchode, ktorý ju kúpil) patrí **členovi organizácie**, do ktorej párujete, v ľubovoľnej role.

Ak platí oboje, dron je spárovaný. Fleet Manager kontroluje znova zakaždým, keď sa dron páruje znova.

| Správa v sprievodcovi párovaním | Význam |
| --- | --- |
| **Licenciu nevlastní žiadny člen tejto organizácie** | Licencia patrí účtu v obchode, ktorého e-mail tu nie je členom. |
| **Platnosť licencie vypršala** | Dátum platnosti licencie uplynul. |
| **Platba za licenciu bola vrátená** | Licencia bola vrátená. |
| **Neplatný licenčný kľúč** | Obchod nepozná licenciu na drone. Skontrolujte aktiváciu v UAVcast-Pro. |

Licencia sa kontroluje aj o krok skôr, keď UAVcast-Pro žiada párovací kód. Ak UAVcast-Pro namiesto kódu zobrazí **Neplatná alebo neaktívna licencia**, licencia vypršala, bola vrátená alebo nie je prepojená s účtom v obchode.

Ak máte problémy s aktiváciou priamo na drone, pozri [Aktivácia licencie](https://docs.uavmatrix.com/sk/get-started/license-activation/) a [Licenciu sa nepodarilo aktivovať](https://docs.uavmatrix.com/sk/troubleshooting/license-activation-failed/).

## Kto má vlastniť licencie

Fleet Manager páruje podľa e-mailu, preto si naplánujte, kto nakupuje:

- **Najjednoduchšie:** vlastník organizácie kúpi všetky licencie e-mailom, ktorým sa prihlasuje do Fleet Manager.
- **Viac kupujúcich:** licencie ľubovoľného člena sa počítajú, vrátane pozorovateľov. Kolega, ktorý nakupuje, môže byť pozorovateľ.
- **Drony vlastnené zákazníkom:** ak licencie kúpil zákazník, pozvite jeho e-mail z obchodu do organizácie (stačí rola Pozorovateľ).

## Licencie kúpené s iným e-mailom

Bežný prípad: licencie boli kúpené s `purchasing@company.com`, ale pilot sa do Fleet Manager prihlasuje ako `anna@company.com`. Párovanie zlyhá s hlásením **Licenciu nevlastní žiadny člen tejto organizácie**.

Máte dve možnosti, ako to opraviť:

1. **Pozvite e-mail, ktorým sa licencie kúpili,** do organizácie. Tento účet sa musí raz prihlásiť, aby pozvánku prijal.
2. **Požiadajte podporu UAVmatrix, aby pridala e-mail licencie** k vášmu účtu. Podpora môže k používateľovi Fleet Manager pridať jeden alebo viac ďalších e-mailov. Licencie vlastnené ktoroukoľvek z týchto adries sa potom pri párovaní počítajú ako licencie tohto používateľa, a to vo všetkých organizáciách, do ktorých patrí.

Ak chcete požiadať, otvorte tiket z bubliny podpory (kategória **Všeobecný dopyt**) alebo napíšte na [support@uavmatrix.com](mailto:support@uavmatrix.com) z adresy, na ktorú sa prihlasujete, a uveďte ďalšie e-maily, ktorými boli licencie kúpené. Pozri [Podpora](https://docs.uavmatrix.com/sk/fleet-manager/support/).

Dobre vedieť:

- E-maily sa porovnávajú bez ohľadu na veľkosť písmen.
- Každý ďalší e-mail môže patriť iba jednému používateľovi Fleet Manager.
- Tieto e-maily môže pridať alebo odobrať iba podpora UAVmatrix. Vo vašich vlastných nastaveniach sa nezobrazujú.
- Licencie zostávajú na pôvodnom účte v obchode. Mení sa iba to, koho Fleet Manager pri párovaní považuje za vlastníka.

## Presun licencií medzi drony

Licencia sa aktivuje pre každé zariadenie v UAVcast-Pro, nie vo Fleet Manageri. Ak ju chcete presunúť, uvoľnite slot pre zariadenie v UAVcast-Pro alebo v obchode, aktivujte ju na novom drone a potom [spárujte nový dron](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/). Pozri [Výmena palubného počítača](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#replace-the-companion-computer).

Source: https://docs.uavmatrix.com/sk/fleet-manager/licenses/
