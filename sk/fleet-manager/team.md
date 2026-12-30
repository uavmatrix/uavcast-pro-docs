# Pozvanie tímu

> Pozvite pilotov, operátorov a zákazníkov do vašej organizácie Fleet Manager e-mailom, meňte roly, rušte pozvánky a prenášajte vlastníctvo.

Každá osoba sa prihlási vlastným účtom UAVmatrix a vo vašej organizácii dostane rolu: **Správca** alebo **Pozorovateľ** (existuje presne jeden **Vlastník**). Fleet Manager neobmedzuje počet členov a členovia nevyčerpávajú licencie. Presne to, čo každá rola môže robiť, nájdete v časti [Roly a oprávnenia](https://docs.uavmatrix.com/sk/fleet-manager/team/roles-and-permissions/).

Všetko to sa deje na karte **Tím** (názov stránky **Správa tímu**). Vlastníci a správcovia môžu spravovať členov. Pozorovatelia vidia len zoznam členov.

![Stránka Správa tímu s členmi organizácie, ich rolami a čakajúcimi pozvánkami](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team.webp)

*Správa tímu pre prevádzkovateľa s 13 členmi: jeden Vlastník, štyria Správcovia a osem Pozorovateľov.*

## Pozvanie člena

1. Na karte **Tím** vyberte **Pozvať člena**.
2. V dialógu **Pozvať člena tímu** zadajte **E-mailovú adresu** osoby, vyberte **Organizáciu** (ak spravujete viac organizácií) a **Rolu**: **Správca** alebo **Pozorovateľ**.
3. Vyberte **Odoslať pozvánku**.

![Dialóg Pozvať člena tímu s poľami pre e-mail, organizáciu a rolu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--invite.webp)

*Dialóg Pozvať člena tímu s rolou Pozorovateľ pre kontakt zákazníka.*

Služba Fleet Manager pošle e-mailom odkaz na pozvánku. Pozvánka je uvedená v časti **Čakajúce pozvánky**, kým sa neprijme, a platnosť jej vyprší za **7 dní**. Druhú pozvánku nemožno poslať na e-mail, ktorý už má čakajúcu pozvánku: najskôr zrušte starú.

> **Pozvite s e-mailom, ktorým si kúpili licencie**
>
> Ak táto osoba vlastní licencie UAVcast-Pro pre drony, ktoré chcete spárovať, pozvite ju s rovnakým e-mailom, akým nakupovala v obchode UAVmatrix. Fleet Manager páruje vlastníkov licencií s členmi podľa e-mailovej adresy. Pozrite si [Licencie](https://docs.uavmatrix.com/sk/fleet-manager/licenses/).

## Prijatie pozvánky

Pozvaná osoba otvorí odkaz z e-mailu. Stránka pozvánky zobrazuje organizáciu, **Pozvánka odoslaná na** a **Vaša rola** s krátkym popisom.

- Ak ste už prihlásení, vyberte **Prijať pozvánku**.
- Ak nie ste prihlásení, vyberte **Prihlásiť sa** pod textom **Na prijatie tejto pozvánky sa prihláste**. Noví používatelia vyberú **Vytvoriť účet**, ktorý otvorí registráciu UAVmatrix s vyplneným e-mailom, a potom sa vrátia k pozvánke.

![Stránka pozvánky s názvom organizácie, pozvaným e-mailom, popisom roly a tlačidlom Prijať pozvánku](https://docs.uavmatrix.com/img/screenshots/fleet-manager/invite.webp)

*Stránka pozvánky tak, ako ju vidí pozvaný: Vaša rola Pozorovateľ, len na zobrazenie dronov a údajov flotily, a tlačidlo Prijať pozvánku.*

Ak stránka hlási **Platnosť pozvánky vypršala**, **Pozvánka už bola použitá** alebo **Už ste členom**, požiadajte vlastníka alebo správcu o novú pozvánku, alebo sa len prihláste.

## Zmena roly člena

Otvorte ponuku pri člene a vyberte **Zmeniť rolu → Správca** alebo **Pozorovateľ**. Zmena platí hneď, no na jej zobrazenie môže byť potrebné obnoviť stránku. Správcovia môžu meniť rolu iným správcom. Rolu vlastníka nemení nikto: namiesto toho [preneste vlastníctvo](https://docs.uavmatrix.com/sk/fleet-manager/team/#transfer-ownership).

![Ponuka člena s možnosťami Zmeniť rolu, Previesť vlastníctvo a Odstrániť člena](https://docs.uavmatrix.com/img/screenshots/fleet-manager/team--member-menu.webp)

*Ponuka člena, ktorú otvoril Vlastník, s možnosťami Zmeniť rolu, Previesť vlastníctvo a Odstrániť člena.*

## Odstránenie člena alebo zrušenie pozvánky

- **Odstránenie člena:** otvorte ponuku člena a vyberte **Odstrániť člena**. Prístup stratí okamžite. Vlastníka nemožno odstrániť.
- **Zrušenie pozvánky:** v časti **Čakajúce pozvánky** vyberte **Odvolať**. Odkaz prestane fungovať.

> **Bez potvrdzovacieho kroku**
>
> **Odstrániť člena** a **Previesť vlastníctvo** sa vykonajú hneď, ako ich vyberiete. Pred kliknutím skontrolujte meno.

Odstránenie člena sa dronov nedotkne. Ak však táto osoba vlastní licencie dronov, ktoré chcete neskôr spárovať, párovanie týchto dronov zlyhá, kým nebude znova členom.

## Previesť vlastníctvo

To môže urobiť len vlastník. Otvorte ponuku člena, ktorý má prevziať vlastníctvo, a vyberte **Previesť vlastníctvo**. Tento člen získa rolu **Vlastník** a vy získate rolu **Správca**.

Použite to, keď osoba, ktorá organizáciu založila, odchádza, alebo pred zrušením účtu UAVmatrix: Fleet Manager neodstráni účet, ktorý ešte vlastní organizáciu.

## Práca so zákazníkmi a partnermi

Používateľ môže byť členom ľubovoľného počtu organizácií, pričom v každej má inú rolu. Typické nastavenia:

- **Poskytovateľ služieb:** vaši zamestnanci sú správcami vo vašej organizácii. Každý zákazník dostane rolu Pozorovateľ, aby mohol sledovať svoje lety naživo na mape.
- **Subdodávateľ:** partner pozve vášho pilota ako správcu vo svojej organizácii. Pilot prepína medzi oboma organizáciami pomocou prepínača organizácií.

Source: https://docs.uavmatrix.com/sk/fleet-manager/team/
