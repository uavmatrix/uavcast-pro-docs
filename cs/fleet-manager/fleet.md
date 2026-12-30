# Flotila

> Stránka Flotila ukazuje všechny drony vaší organizace se stavem, baterií a časem posledního spojení. Tady párujete drony a otevíráte jejich ovládání.

**Flotila** (v postranním panelu **Správa flotily → Flotila**) ukazuje všechny drony ve vybrané organizaci. Aktualizuje se živě, takže ji můžete nechat otevřenou na velké obrazovce vedle [mapy](https://docs.uavmatrix.com/cs/fleet-manager/map/).

![Stránka Flotila s mřížkou karet dronů se stavem online a offline, baterií a časem posledního spojení](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Stránka Flotila s drony (46): karty ONLINE s úrovněmi baterie a ztlumené karty OFFLINE s časy Naposledy viděn.*

## Karty dronů

V záhlaví je **Drony (n)**. Každá karta ukazuje:

- **Název** a stavový štítek: **ONLINE**, **OFFLINE** nebo **PÁROVÁNÍ**.
- **Baterie** v procentech. Pod 50 % má žlutou barvu, pod 20 % červenou.
- **Naposledy viděn** jako relativní čas. Karty offline jsou ztlumené.
- **Nutné nové párování**, pokud se dron musí znovu spárovat (viz [Opětovné spárování dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Dron se považuje za offline po 20 sekundách bez zprávy z UAVcast-Pro, který posílá heartbeat každých 5 sekund.

Na každé kartě jsou dvě tlačítka:

- **Provoz** otevře [ovládací panel](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remote-control/) s letovými režimy, armováním a odarmováním a misemi.
- **Podrobnosti** otevřou [stránku dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/): živou telemetrii, terminál, logy, systémové akce, přejmenování a odebrání.

## Tlačítka na stránce

- **Spárovat zařízení** spustí [průvodce párováním](https://docs.uavmatrix.com/cs/fleet-manager/pair-uav/). Pouze vlastníci a správci.
- **Obnovit** znovu načte seznam.
- **Potřebujete více zařízení?** → **Zobrazit tarify** otevře obchod UAVmatrix, kde kupujete další licence UAVcast-Pro. Viz [Licence](https://docs.uavmatrix.com/cs/fleet-manager/licenses/).

## Banner opětovného párování

Pokud některé drony používají starší certifikát připojení, nahoře se zobrazí banner s textem **n UAV: je nutné znovu spárovat**. Každý uvedený dron znovu spárujte jednou. Zachová si své jméno i historii. Viz [Opětovné spárování dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Stránka Flotila s bannerem o opětovném párování a štítky Nutné nové párování na dvou kartách](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Stránka Flotila s bannerem 2 UAV: je nutné znovu spárovat a se štítkem Nutné nové párování na obou dotčených kartách.*

## Tipy pro velké flotily

- **Pojmenujte drony tak, aby to dávalo smysl na mapě.** Názvy se zobrazují u značek na mapě a v seznamech přiřazení. Registrační značka nebo role („Inspekce-07“) je lepší než výchozí název hostitele. Přejmenujte je na stránce dronu.
- **Dejte každému dronu vlastní barvu.** Fleet Manager přiřazuje barvy automaticky z palety 24 barev. Pevnou barvu nastavte v ovládacím panelu (**Změnit barvu na mapě**) u dronů, které má váš tým poznat na první pohled.
- **Organizace oddělujte podle zákazníků.** Každý dron patří přesně jedné organizaci. Pokud provozujete služby pro více zákazníků, z nichž každý má vidět jen své drony, založte pro každého z nich organizaci.

Source: https://docs.uavmatrix.com/cs/fleet-manager/fleet/
