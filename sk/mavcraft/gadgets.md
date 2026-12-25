# Gadgety

> Pridávajte gadgety do zobrazenia Let v MavCraft GCS, používajte rýchle hodnoty, meňte vzhľad gadgetu a vytvorte ovládací panel s vlastnými akčnými tlačidlami.

Gadgety sú prístroje, ktoré umiestnite na zobrazenie Let: ciferník, číslo, stĺpec, graf, sadu rýchlych hodnôt alebo ovládací panel s vlastnými tlačidlami. Každý gadget môžete presúvať, meniť jeho veľkosť, zamknúť a vytiahnuť do samostatného okna.

## Pridanie gadgetu

![Ponuka Gadget: hotové panely ako Ovládací panel a Batéria, Uložené panely a Kokpity, zoznam Navrhované hodnôt s ich druhmi a formulár Vlastný s druhmi Ciferník, Číslo, Stĺpec a Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Kliknite na **Gadget** vpravo hore na zobrazení Let.

2. Vyberte z ponuky:

   - **Ovládací panel**, **Ovládanie letu**, **Ovládanie nákladu**, **Senzor blízkosti** a **Batéria** sú hotové panely.
   - **Uložené panely** a **Kokpity** obsahujú panely a zostavy, ktoré ste uložili skôr.
   - **Navrhované** zobrazuje bežné hodnoty, napríklad Vzdušnú rýchlosť, Rýchlosť nad zemou, Výšku, Rýchlosť stúpania a Napätie batérie. Vyberte jednu a pridajte ju.
   - **Vlastný** pridá ľubovoľnú hodnotu. Vyhľadajte ju, napríklad `servo3` alebo `ekf vel`, potom vyberte druh: **Ciferník**, **Číslo**, **Stĺpec** alebo **Graf** a stlačte **Pridať gadget**.

Kliknite pravým tlačidlom na gadget a otvorte jeho ponuku:

- **Upraviť…** mení, čo zobrazuje, jeho rozsah a úrovne varovaní.
- **Štýl** a **Vzhľad…** menia jeho vzhľad (pozri nižšie).
- **Duplikovať**, **Uzamknúť polohu**, **Otvoriť vo vlastnom okne** a **Odstrániť**.

Gadget presuniete potiahnutím. Uzamknutý gadget sa nedá presunúť, kým ho neodomknete.

## Rýchle hodnoty

**Rýchle hodnoty** je malý zoznam hodnôt, jedna na riadok, ktoré si vyberiete sami. Použite ho na sledovanie niekoľkých čísel, na ktorých vám najviac záleží.

- Hodnotu pridajte cez **Pridať hodnotu…** alebo označte jednu v paneli **Stav**. Hodnota označená v paneli Stav sa tu zobrazí.
- Hodnotu odstránite cez **Odstrániť hodnotu** a celý gadget cez **Odstrániť gadget**.
- Prázdny gadget hovorí *Pridajte hodnotu alebo označte jednu v paneli Stav*.

## Vzhľad

Kliknite pravým tlačidlom na gadget a zvoľte **Vzhľad…**, aby ste zmenili jeho vzhľad. Panel má tieto nastavenia:

![Panel Vzhľad pre gadget ciferníka s nastaveniami Pozadie, Text, Farba a Mierka a tlačidlami Obnoviť a Použiť na všetky gadgety dole](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Pozadie:** nepriehľadnosť, rozmazanie, rám a tieň.
- **Text:** zobraziť názov, obrys textu, jas názvu, jas hodnoty a veľkosť hodnoty.
- **Farba:** farba zvýraznenia z desiatich farieb na paneli (oranžová je farba motívu).
- **Mierka:** čísla stupnice, jas a veľkosť textu osi a dráha.

Kliknutím na **Obnoviť** sa vrátite k štandardnému vzhľadu. Kliknutím na **Použiť na všetky gadgety** dáte tento vzhľad každému gadgetu aj novým.

## Ovládací panel

![Gadget ovládacieho panela s predvolenými tlačidlami: Návrat, Pristáť, Hold, Spustiť misiu, Armovať a Disarmovať](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Ovládací panel je skupina tlačidiel, ktoré posielajú príkazy vozidlu. Použite ho na akcie, ktoré opakujete: návrat, pristátie, držanie polohy, spustenie misie, armovanie, zmenu režimu alebo nastavenie výstupu.

### Pridanie a úprava tlačidiel

Kliknite pravým tlačidlom na panel a zvoľte **Pridať tlačidlo**. Kliknutím pravým tlačidlom na tlačidlo ho upravíte, duplikujete, presuniete alebo odstránite. Každé tlačidlo má:

- **Akcia:** návrat, pristátie, držanie polohy, spustenie misie, vzlet, armovanie, disarmovanie, letový režim, nastavenie serva, relé, pomocná funkcia, odfotenie alebo zmena rýchlosti.
- **Štítok, ikona a farba** a názov panela.
- **Potvrdenie:** ako tlačidlo žiada o potvrdenie pred odoslaním. Zvoľte **Okamžite**, **2 kliknutia** (kliknutie, potom ďalšie kliknutie do 3 sekúnd), **Podržanie** (držte stlačené, kým sa tlačidlo nenaplní) alebo **Posunutie** (posuňte cez tlačidlo na odoslanie).

Niektoré akcie vždy vyžadujú potvrdenie. Keď je vozidlo armované, tlačidlo môže žiadať viac.

Každé tlačidlo ukáže, prečo je vypnuté, keď sa nedá použiť, napríklad *Nie je pripojené žiadne vozidlo*, *Vozidlo nie je armované* alebo *Toto vozidlo nemá takýto príkaz*.

### Tlačidlá a zmeny vozidla

Tlačidlo sa nastaví pre vozidlo, pre ktoré bolo vytvorené. Ak vyberiete iný typ vozidla, tlačidlo zobrazí **Nastavené pre ..., nie pre toto ...** a počká. Kliknite naň, aby ste ho znova namapovali a skontrolovali nastavenia, a potom stlačte **Hotovo**, aby ste ho mohli použiť na tomto vozidle.

Panely, ktoré vytvoríte, sa ukladajú pod **Uložené panely**, takže ich môžete znova pridať aj po ich zatvorení.

## Ovládanie letu

**Ovládanie letu** je hotový panel s obvyklými tlačidlami letu: Pozastaviť, Výška, Rýchlosť a vaše vlastné tlačidlá. Je to dobré miesto na začiatok, skôr než vytvoríte vlastný ovládací panel.

Source: https://docs.uavmatrix.com/sk/mavcraft/gadgets/
