# Znova spárovať, odstrániť alebo preniesť dron

> Znova spárujte dron, keď o to služba Fleet Manager požiada, odstráňte ho z organizácie, presuňte ho do inej alebo vymeňte jeho palubný počítač.

Dron patrí vždy len do jednej organizácie. Táto stránka popisuje tri úkony s existujúcim dronom: znova ho spárovať, odstrániť a presunúť inam.

## Znova spárovať dron

Opätovné spárovanie obnoví certifikát pripojenia dronu. Dron si v službe Fleet Manager zachová svoj záznam: názov, históriu telemetrie, uložené lety a priradenia streamov ostanú nezmenené.

Potrebujete ho, keď:

- služba Fleet Manager pri drone zobrazí **Treba znova spárovať**, alebo na jeho stránke banner **Toto UAV treba znova spárovať**. Služba Fleet Manager prešla na novší a prísnejší certifikát a tento dron má ešte starý.
- niekto v UAVcast-Pro vybral **Odpojiť od flotily**.

![Stránka UAV s banerom Toto UAV treba znova spárovať](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Stránka UAV s banerom „Toto UAV treba znova spárovať“, ktorý vysvetľuje kroky Odpojiť od flotily a Pripojiť k Fleet Manager.*

1. V rozhraní UAVcast-Pro dronu otvorte **Správa flotily** a vyberte **Odpojiť od flotily**. Potvrďte **Odpojiť od flotily?** Ak stránka už zobrazuje **Pripojiť k Fleet Manager**, tento krok preskočte.
2. Vyberte **Pripojiť k Fleet Manager** a získajte nový 8-miestny kód.
3. Vo Fleet Manager prejdite na **Flotila → Spárovať zariadenie**, vyberte **rovnakú organizáciu** a zadajte kód. Postupujte podľa sprievodcu ako v časti [Pridanie prvého dronu](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

Dron vo Fleet Manager neodstraňujte ako prvé. Odstránením by sa vymazala jeho história, kým opätovné spárovanie ju zachová.

## Odstránenie dronu

Použite to, keď je dron vyradený, predaný alebo presúvaný do inej organizácie. Len vlastníci a správcovia.

1. Otvorte [stránku UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/) dronu a vyberte **Odstrániť**.
2. Potvrďte **Odstrániť UAV**.

Ak je dron online, služba Fleet Manager najprv pošle UAVcast-Pro pokyn na zrušenie párovania a čaká na odpoveď najviac 5 sekúnd. Potom UAVcast-Pro znova zobrazí **Pripojiť k Fleet Manager** a opustí VPN organizácie.

Ak je dron offline alebo neodpovedá, zobrazí sa **UAVcast neodpovedá** s otázkou, či pokračovať. **Aj tak odstrániť** odstráni dron len zo služby Fleet Manager. Potom pri najbližšej možnosti spojenia s dronom vyberte v UAVcast-Pro **Odpojiť od flotily** sami. Dovtedy si dron stále myslí, že je spárovaný.

![Potvrdzovací dialóg Odstrániť UAV s upozornením, že telemetria a história príkazov sa odstránia](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialóg Odstrániť UAV pre vyradený rám, ktorý upozorňuje, že všetky telemetrické dáta a história príkazov sa natrvalo odstránia.*

### Čo odstránenie vymaže

| Vymazané | Zachované |
| --- | --- |
| Záznam dronu a jeho názov | Záznamy v **Nedávna aktivita** |
| Všetka uložená telemetria a história letov vrátane uložených letov | Uložené misie (patria organizácii) |
| História príkazov a priradenia streamov | Licencia UAVcast-Pro, ktorá na drone zostane aktivovaná |
| VPN zariadenie dronu |  |

> **Toto sa nedá vrátiť späť**
>
> Pred odstránením dronu neexistuje export histórie letov. Ak údaje potrebujete, najskôr si ich prehrajte alebo zaznamenajte z [História letov](https://docs.uavmatrix.com/sk/fleet-manager/map/flight-history/).

## Presun dronu do inej organizácie

Fleet Manager nemá tlačidlo „Preniesť“ pre jeden dron, lebo história zostáva v organizácii, ktorá ju zaznamenala. Dron presuniete takto:

1. V aktuálnej organizácii [odstráňte dron](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Jeho história v nej sa vymaže.
2. Uistite sa, že licenciu UAVcast-Pro dronu vlastní člen novej organizácie. Pozrite si [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).
3. V novej organizácii [spárujte dron](https://docs.uavmatrix.com/sk/fleet-manager/pair-uav/).

Ak sa pokúsite spárovať dron, ktorý ešte patrí inej organizácii, služba Fleet Manager sa zastaví s hlásením **Toto UAV je už spárované s organizáciou**. Uvoľniť ho môže len vlastník alebo správca tej organizácie.

Ak chcete odovzdať **celú flotilu** aj s históriou (napríklad pri predaji firmy), ponechajte organizáciu a namiesto toho [preneste vlastníctvo](https://docs.uavmatrix.com/sk/fleet-manager/team/#transfer-ownership) na nového vlastníka.

## Výmena palubného počítača

Služba Fleet Manager rozpoznáva dron podľa ID zariadenia, ktoré UAVcast-Pro vypočíta zo sériového čísla CPU palubného počítača a zavádzacieho disku (SD karta alebo SSD). Nový palubný počítač alebo nová SD karta či SSD v tom istom počítači sa zobrazí ako **nový** dron. Opätovná inštalácia UAVcast-Pro na tú istú dosku a ten istý disk zachová rovnaké ID zariadenia.

1. Vo Fleet Manager odstráňte starý dron (alebo ho ponechajte, kým nebudete potrebovať jeho históriu).
2. Nainštalujte UAVcast-Pro na nový počítač a aktivujte licenciu. Pozrite si [Aktivácia licencie](https://docs.uavmatrix.com/sk/get-started/license-activation/).
3. Spárujte ho ako nový dron a znova vytvorte jeho priradenia streamov.

Source: https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/
