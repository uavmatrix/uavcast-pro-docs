# Flotila

> Použite panel Flotila v zobrazení Let v MavCraft GCS na výber, ovládanie a lietanie s viacerými dronmi, na vedenie formácie a na poslanie jedného plánu celej flotile.

MavCraft GCS je v alfa verzii. Počítajte s chybami a každý nový postup dôkladne otestujte, skôr než sa na neho spoliehate.

Panel **Flotila** zobrazuje každé vozidlo, ktoré ste spárovali s MavCraft GCS. Vyberte v ňom jedno alebo viac vozidiel a pošlite im príkazy, nechajte ich letieť vo formácii alebo im dajte rovnaký plán.

## Panel Flotila

![Panel Flotila v zobrazení Let so štyrmi vozidlami: Copter 1 je aktívny a armovaný vo výške 42 m s batériou na 76 %; Copter 2 je tiež armovaný a vybraný; Copter 3 je disarmovaný v režime Loiter s upozornením na batériu; Copter 4 je armovaný so zastaralým spojením. Lišta príkazov je na spodku panela](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Každý riadok zobrazuje jedno vozidlo:

- Jeho názov, s označením **Aktívne** a korunkou pri aktívnom vozidle.
- Jeho letový režim, výšku nad domovskou polohou a vzdialenosť k nej, alebo upozornenie, napríklad *Batéria na 31 %*.
- **Armované** alebo **Disarmované**, úroveň batérie a bodka pre spojenie: zelená, keď sú údaje aktuálne, oranžová, keď sú zastarané, červená, keď je spojenie stratené.

Hlavička panela ukazuje, koľko vozidiel je vybratých, z celkového počtu.

## Výber vozidla a jeho nastavenie ako aktívneho

- Kliknutím na riadok vyberiete vozidlo. Kliknutím s podržaním Shift alebo Ctrl pridáte vozidlo do výberu.
- Dvakrát kliknite na riadok alebo stlačte Enter na ňom, čím vozidlo nastavíte ako **aktívne**. HUD, Konfigurácia a Parametre sa riadia aktívnym vozidlom, pokiaľ HUD nepripnete na jedno vozidlo cez **Ponechať HUD na tomto vozidle**.
- **Vybrať všetko** vyberie každé vozidlo. **Vymazať** vyprázdni výber.
- Keď sú vybrané dve alebo viac vozidiel, tlačidlo **Uložiť ako skupinu** pomenuje výber. Uložené skupiny sa zobrazia ako štítky nad riadkami: kliknutím na štítok vyberiete jeho členov a jeho tlačidlom na odstránenie skupinu zmažete.
- Kliknutím pravým tlačidlom na riadok otvoríte jeho ponuku.

![Ponuka pravým tlačidlom pre Copter 2 v paneli Flotila: Zobraziť na mape, Nastaviť ako aktívne, Ponechať HUD na tomto vozidle, Sledovať ma, Viesť formáciu, Konfigurácia, Parametre, Video, Názov a farba, Ikona vozidla, Popisky vozidiel, Skupiny, Režim, Návrat na miesto štartu, Pristáť, Zastaviť a podržať, Odpojiť a Zrušiť párovanie](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Ponuka má pre jedno vozidlo tieto akcie:

- **Zobraziť na mape** vycentruje mapu na vozidlo a bude ho sledovať.
- **Nastaviť ako aktívne**, **Ponechať HUD na tomto vozidle**, **Konfigurácia**, **Parametre** a **Video**.
- **Sledovať ma…** a **Viesť formáciu**.
- **Názov a farba**, **Ikona vozidla**, **Popisky vozidiel** a **Skupiny**.
- **Režim**, **Návrat na miesto štartu**, **Pristáť** a **Zastaviť a podržať**, ktoré platia len pre toto vozidlo.
- **Odpojiť** zastaví počúvanie vozidla, ale ponechá ho spárované. **Zrušiť párovanie** ho odstráni z flotily.

## Príkazy pre výber

Lišta príkazov na spodku panela posiela príkazy vybraným vozidlám. Ak nie je nič vybraté, pošle ich celej flotile a štítok to uvedie (*Príkaz, všetkých 4 vozidiel*).

![Lišta príkazov Flotily pre dve vybraté vozidlá: tlačidlá Armovať, Vzlet, Misia, Režim, RTL, Pristáť a Disarmovať v rade; pod nimi tlačidlo Formácia a červená lišta Podržte na zastavenie všetkých](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Tlačidlá sú **Armovať**, **Vzlet**, **Misia**, **Režim**, **RTL**, **Pristáť** a **Disarmovať**. **Režim** ponúka letové režimy, ktoré majú všetky cieľové vozidlá spoločné, a potom tie, ktoré majú len niektoré z nich.

Pred odoslaním každého príkazu sa zobrazí náhľad. Náhľad ukáže, čo sa stane s každým vozidlom, napríklad *Pristane tu z 40 m*, a uvedie každé vozidlo, ktoré sa preskočí, a prečo, napríklad *Už je disarmované*. Výšky môžete odstupňovať, takže každé vozidlo vystúpi o krok vyššie než predchádzajúce, a nastaviť medzeru štartu v sekundách, aby vozidlá štartovali jedno za druhým. Na odoslanie posuňte.

**Podržte na zastavenie všetkých** zastaví každé armované vozidlo tam, kde je. Podržte ho jednu sekundu.

## Letová formácia

Formácia má jedného vedúceho a krídlové drony. Vedúci dron letí ako obvykle a krídlové drony si držia svoje miesta okolo neho.

![Dialóg Lietať vo formácii: vedúci je Copter 1, tvar V je vybratý, rozostup 15 m a výškové vrstvy 5 m. Copter 2 je označený ako krídlový dron na vrstve 1 a o 5 m vyššie; Copter 3 je označený, ale nelieta; Copter 4 nie je označený. Posúvač na spodku hovorí Posuňte na začatie s 1 krídlovým dronom](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Ak chcete formáciu spustiť:

1. Vyberte vozidlá, dve alebo viac, a v lište príkazov zvoľte **Formácia**. Alebo kliknite pravým tlačidlom na vozidlo a zvoľte **Viesť formáciu**.
2. Vyberte **Vedúci**. Ako prvé sa vyberie aktívne vozidlo.
3. Vyberte tvar: V, Rad vedľa seba, Kolóna, Echelon vpravo, Echelon vľavo, Diamant, Štvorec alebo Kruh.
4. Nastavte **Rozostup**, od 5 do 200 m medzi susednými miestami, a **Výškové vrstvy**, od 0 do 20 m, aby nelietali dvaja krídloví drony vo rovnakej výške.
5. Označte krídlové drony. Krídlový dron sa musí armovať a lietať, s polohou, aby sa mohol pripojiť. Vozidlo, ktoré nie je pripravené, uvedie dôvod, napríklad *Nelieta*.
6. Posuňte na začatie.

Od tej chvíle krídloví drony prejdú do režimu Guided a budú sledovať polohu a kurz vedúceho. Prelet do bodu, Misia, Hold, výška a rýchlosť odoslané skupine idú vedúcemu a krídlové drony ho nasledujú. Návrat, Pristáť a zmeny režimu idú každému vozidlu. Krídlový dron opustí formáciu, keď sa zmení jeho režim alebo keď mu pošlete vlastný príkaz. Lietadlá letia v bode pred svojím miestom a zrýchľujú alebo spomaľujú, aby ho udržali.

**Zastaviť** na lište formácie v paneli Flotila ukončí formáciu a krídlové drony zostanú držať polohu, kým im nepošlete príkaz. Ak je vedúci stratený alebo sa disarmuje, každý krídlový dron zostane držať polohu.

## Jeden plán pre flotilu

V zobrazení Plán tlačidlo **Pre flotilu** na paneli nástrojov pošle jeden plán viacerým vozidlám, každému po vlastnej trase. Potrebujete dve alebo viac vozidiel vo flotile.

![Panel nástrojov zobrazenia Plán s kartami Misia, Geofence a Rally, tlačidlami Načítať a Zapísať, tlačidlom Pre flotilu s ikonou skupiny a čiastočne viditeľným tlačidlom Let](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Každé vozidlo dostane vlastnú kópiu plánu. Vy určujete, ako sa trasy rozdelia:

- **Vedľa seba** dá každému vozidlu celý plán, posunutý do strany od ďalšieho, s medzerou medzi trasami.
- **Rozdelené pruhy** rozdelí body trasy, takže každé vozidlo letí svoj úsek mapovacích pruhov.

Môžete tiež nastaviť výškový krok medzi vozidlami, medzeru štartu v sekundách a minimálnu vzdialenosť, ktorú musia trasy zachovať. Pred odoslaním MavCraft skontroluje trasy voči sebe v čase a upozorní, ak sa dve vozidlá priblížia bližšie, než je táto vzdialenosť.

## Pridanie dronu

![Hlavička panela Flotila: nadpis Flotila, počet 2 z 4 vybraných, odkazy Vymazať a Vybrať všetko, tlačidlo + Pridať a ikony minimalizovať a otvoriť v okne](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Kliknutím na **+ Pridať** v hlavičke panela Flotila pripojíte ešte jedno vozidlo k tým, ktoré sú už pripojené. Zadajte jeho Connect ID, UDP port, TCP adresu alebo USB port. Rovnaký formulár otvorí tlačidlo **Pridať vozidlo** v paneli Pripojenia.

Vozidlá, ktoré MavCraft počuje na spojení, ale nie sú vo flotile, sa zobrazia v časti **Zistené nové vozidlo**. Príkazy dostanú len vozidlá, ktoré ste pridali. Vozidlo, ktoré zdieľa ID systému s iným vozidlom, vás požiada, aby mu dali nové ID.

## Minimalizovanie a otvorenie do okna

Hlavička panela Flotila má aj dve tlačidlá:

- **Minimalizovať** presunie flotilu do navigácie.
- **Otvoriť flotilu v samostatnom okne** zobrazí panel v osobitnom okne. Výber a nastavenia sledovania zostávajú zosúladené medzi hlavným oknom a oknom Flotila.

Ovládacie prvky za letu, ktoré pôsobia na vybraté vozidlá, nájdete v článku [Ovládanie letu](https://docs.uavmatrix.com/sk/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/sk/mavcraft/fleet/
