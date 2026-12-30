# Přístroje

> Přidejte přístroje do pohledu Let v MavCraft GCS, použijte Rychlé hodnoty, změňte vzhled přístroje a sestavte ovládací panel s vlastními akčními tlačítky.

Přístroje jsou nástroje, které umisťujete do pohledu Let: ciferník, číslo, sloupec, graf, sadu **Rychlých hodnot** nebo ovládací panel s vlastními tlačítky. Každý přístroj můžete přesouvat, měnit mu velikost, zamknout ho nebo ho otevřít v samostatném okně.

## Přidání přístroje

![Nabídka Přístroj: hotové panely jako Ovládací panel a Baterie, Uložené panely a Kokpity, navrhovaný seznam hodnot s jejich druhy a vlastní formulář s druhy Ciferník, Číslo, Sloupec a Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Klikněte na **+ Přístroj** vpravo nahoře v pohledu Let.

2. Vyberte z nabídky:

   - **Ovládací panel**, **Ovládání letu**, **Ovládání nákladu**, **Blízkost** a **Baterie** jsou hotové panely.
   - **Uložené panely** a **Kokpity** obsahují panely a desky, které jste už dříve uložili.
   - **Navrhované** vypisuje běžné hodnoty, například Vzdušná rychlost, Rychlost nad zemí, Výška, Rychlost stoupání a Napětí baterie. Zvolte jednu a přidejte ji.
   - **Vlastní** přidá libovolnou hodnotu. Vyhledejte ji, například `servo3` nebo `ekf vel`, pak zvolte druh: **Ciferník**, **Číslo**, **Sloupec** nebo **Graf**, a vyberte **Přidat přístroj**.

Kliknutím pravým tlačítkem na přístroj otevřete jeho nabídku:

- **Upravit…** změní, co ukazuje, jeho rozsah a úrovně varování.
- **Styl** a **Vzhled…** změní, jak vypadá (viz níže).
- **Duplikovat**, **Zamknout pozici**, **Otevřít v samostatném okně** a **Odebrat**.

Přetažením přístroj přesunete. Zamknutý přístroj nejde přesunout, dokud ho neodemknete.

## Rychlé hodnoty

**Rychlé hodnoty** je malý seznam hodnot, jednu na řádek, který si vyberete sami. Použijte ho ke sledování několika čísel, na kterých vám nejvíc záleží.

- Hodnotu přidáte tlačítkem **Přidat hodnotu…**, nebo ji označte hvězdičkou ve vysouvacím panelu **Stav**. Hodnota označená hvězdičkou v panelu Stav se tady objeví.
- Hodnotu odeberete tlačítkem **Odebrat hodnotu** a celý přístroj tlačítkem **Odebrat prvek**.
- Prázdný přístroj říká *Přidejte hodnotu, nebo ji označte hvězdičkou v panelu Stav*.

## Vzhled

Kliknutím pravým tlačítkem na přístroj a volbou **Vzhled…** změníte jeho vzhled. Panel má tato nastavení:

![Panel Vzhled pro přístroj typu ciferník s nastavením Pozadí, Text, Barva a Měřítko a tlačítky Obnovit a Použít na všechny gadgety dole](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Pozadí:** neprůhlednost, rozostření, ohraničení a stín.
- **Text:** zobrazit název, obrys textu, jas názvu, jas hodnoty a velikost hodnoty.
- **Barva:** akcentní barva z deseti barev na panelu (oranžová je barva motivu).
- **Měřítko:** čísla na stupnici, jas a velikost popisků os a dráha.

Kliknutím na **Obnovit** se vrátíte ke standardnímu vzhledu. Kliknutím na **Použít na všechny gadgety** dáte tento vzhled všem přístrojům, i novým.

## Ovládací panel

![Přístroj ovládací panel s výchozími tlačítky: Návrat, Přistát, Držet, Spustit misi, Arm a Disarm](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Ovládací panel je skupina tlačítek, která posílají vozidlu příkazy. Použijte ho pro akce, které opakujete: návrat, přistání, držení, spuštění mise, armování, změnu režimu nebo nastavení výstupu.

### Přidání a úprava tlačítek

Kliknutím pravým tlačítkem na panel zvolte **Přidat tlačítko**. Kliknutím pravým tlačítkem na tlačítko ho upravíte, duplikujete, přesunete nebo odeberete. Každé tlačítko má:

- **Akci:** návrat, přistání, držení, spuštění mise, vzlet, armování, odarmování, režim letu, nastavení serva, relé, pomocnou funkci, pořízení fotografie nebo změnu rychlosti.
- **Popisek, ikonu a barvu**, a nadpis panelu.
- **Potvrzení:** jak se tlačítko ptá, než odešle. Vyberte **Okamžitě**, **2 kliknutí** (klik a znovu klik do 3 sekund), **Držet** (stiskněte a držte, dokud se tlačítko nevyplní), nebo **Posun** (posuňte pro odeslání).

Některé akce vždy potřebují potvrzení. Když je vozidlo armované, tlačítko může žádat víc.

Každé tlačítko ukáže, proč je vypnuté, když ho nejde použít, například *Žádné vozidlo není připojeno*, *Vozidlo není armované*, nebo *Toto vozidlo nemá takový příkaz*.

### Tlačítka a změny vozidla

Tlačítko je nastavené pro vozidlo, pro které vzniklo. Když zvolíte jiný typ vozidla, tlačítko ukáže **Nastaveno pro …, ne pro …** a počká. Kliknutím na něj ho přemapujete, zkontrolujete nastavení a pak stisknete **Hotovo**, abyste ho použili na tomto vozidle.

Panely, které vytvoříte, se ukládají pod **Uložené panely**, takže je můžete znovu přidat i po zavření.

## Ovládání letu

**Ovládání letu** je hotový panel s obvyklými tlačítky pro let: Pozastavit, Výška, Rychlost a vaše vlastní tlačítka. Je to dobré místo, kde začít, než si sestavíte vlastní ovládací panel.

Source: https://docs.uavmatrix.com/cs/mavcraft/gadgets/
