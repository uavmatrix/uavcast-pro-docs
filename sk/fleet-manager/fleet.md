# Flotila

> Stránka Flotila zobrazuje všetky UAV vo vašej organizácii so stavom naživo, batériou a posledným hlásením. Tu párujete drony a otvárate ovládanie.

**Flotila** (v bočnom paneli **Správa flotily → Flotila**) zobrazuje všetky UAV vo vybranej organizácii. Aktualizuje sa naživo, takže ju môžete nechať otvorenú na nástennej obrazovke vedľa [mapy](https://docs.uavmatrix.com/sk/fleet-manager/map/).

![Stránka Flotila s mriežkou kariet UAV, ktoré ukazujú stav online a offline, batériu a naposledy videný](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet.webp)

*Stránka Flotila s UAV (46): karty so stavom ONLINE a úrovňou batérie a stlmené karty OFFLINE s časmi „Naposledy videný“.*

## Karty UAV

Hlavička zobrazuje **UAV (n)**. Každá karta ukazuje:

- **Názov** a odznak stavu: **ONLINE**, **OFFLINE** alebo **PÁROVANIE**.
- **Batéria** v percentách. Pod 50 % sa zafarbí na žlto a pod 20 % na červeno.
- **Naposledy videný** ako relatívny čas. Offline karty sú stlmené.
- **Treba znova spárovať**, keď musíte dron spárovať znova (pozrite si [Znova spárovať dron](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone)).

Dron sa považuje za offline, ak **20 sekúnd** nedorazí žiadna správa od UAVcast-Pro. UAVcast-Pro posiela heartbeat každých 5 sekúnd.

Každá karta má dve tlačidlá:

- **Operácie** otvoria [ovládací panel](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remote-control/): letové režimy, armovanie a disarmovanie, misie.
- **Podrobnosti** otvoria [stránku UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/): živú telemetriu, terminál, záznamy, systémové akcie, premenovanie a odstránenie.

## Tlačidlá na stránke

- **Spárovať zariadenie** spustí [sprievodcu párovaním](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/). Len vlastníci a správcovia.
- **Obnoviť** znova načíta zoznam.
- **Potrebujete viac zariadení?** → **Zobraziť plány** otvorí obchod UAVmatrix, kde si kúpite ďalšie licencie UAVcast-Pro. Pozrite si [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).

## Banner o opätovnom párovaní

Ak niektoré drony používajú starší certifikát pripojenia, banner hore zobrazí **n UAV musí byť znova spárovaných**. Každý uvedený dron znova spárujte raz. Zachová si názov aj históriu. Pozrite si [Znova spárovať dron](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

![Stránka Flotila s banerom o opätovnom párovaní a odznakmi Treba znova spárovať na dvoch kartách](https://docs.uavmatrix.com/img/screenshots/fleet-manager/fleet--repair-required.webp)

*Stránka Flotila s banerom „2 UAV musia byť znova spárované“ a odznakom „Treba znova spárovať“ na dvoch dotknutých kartách.*

## Tipy pre veľké flotily

- **Pomenujte drony pre mapu.** Názvy sa zobrazujú na popiskoch na mape a v zoznamoch priradení. Registračné číslo alebo úloha (napríklad „Inspection-07“) je lepšia než predvolený názov hostiteľa. Premenovať ich môžete na stránke UAV.
- **Každému dronu dajte vlastnú farbu.** Fleet Manager priraďuje farby automaticky z palety 24 farieb. Pevnú farbu nastavte v ovládacom paneli (**Zmeniť farbu na mape**) pri dronoch, ktoré má váš tím rozoznať na prvý pohľad.
- **Na oddelenie zákazníkov používajte organizácie.** Každý dron patrí práve do jednej organizácie. Ak lietate pre viacerých zákazníkov a každý z nich má vidieť len svoje drony, dajte každému z nich vlastnú organizáciu.

Source: https://docs.uavmatrix.com/sk/fleet-manager/fleet/
