# Ovládání letu

> Použijte přístroj Ovládání letu v pohledu Let v MavCraft GCS k pozastavení nebo pokračování vozidla, změně jeho výšky nebo rychlosti, přerušení přistání a obnovení zastavené mise.

MavCraft GCS je v alfa verzi. Počítejte s chybami a příkazy za letu pečlivě vyzkoušejte, než se na ně spolehnete.

Přístroj **Ovládání letu** je malý řádek tlačítek za letu v pohledu Let. Působí na vozidla, která jste vybrali v panelu [Flotila](https://docs.uavmatrix.com/cs/mavcraft/fleet/), nebo na aktivní vozidlo, když žádné vybrané není.

## Přístroj Ovládání letu

![Řádek Ovládání letu: oranžové tlačítko Pozastavit, tlačítko výšky s 42 m a šipkou nahoru a dolů a tlačítko rychlosti s 6,5 m/s s ukazatelem. Řádek má tmavé zaoblené pozadí](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Řádek je přístroj v pohledu Let. Je v pravém horním rohu, hned vlevo od **+ Přístroj**, a pohled Let ho obsahuje jednou od začátku. Jeho tlačítka ukazují živé hodnoty: výšku a rychlost vozidla, které ovládáte.

- Odeberte ho jako každý přístroj. Chcete-li ho vrátit, zvolte **Přístroj** a pak **Ovládání letu**. Každý pohled Let má jen jeden řádek.
- Přesouvejte ho, upravujte jeho vzhled nebo ho zamykejte jako jakýkoli jiný přístroj. Řádek převezme šířku od svých tlačítek a nejde měnit jeho velikost.
- Kliknutím pravým tlačítkem na řádek a volbou **Upravit ovládání letu** přidáte, odeberete nebo přetáhnete tlačítka. Můžete přidat i vlastní akční tlačítka, která se stisknou se stejným potvrzením jako v ovládacím panelu.
- Každý druh vozidla má vlastní seznam: koptéry, letadla, VTOL letadla, rovery a lodě, ponorky a ostatní vozidla. **Obnovit pro …** vrátí jeden seznam na výchozí hodnoty.

Řádek zobrazuje vestavěná ovládání uvedená níže. Ovládací prvek se objeví jen tehdy, když ho vybraná vozidla mohou použít.

| Ovládací prvek | Zobrazí se, když | Funguje, když |
| --- | --- | --- |
| Pozastavit, pak Pokračovat | Vozidlo má režim Držet | Pozastavit: vozidlo je armované a není pozastavené. Pokračovat: je pozastavené |
| Výška | Vozidlo může měnit výšku | Je armované a letí |
| Rychlost | Vozidlo může měnit rychlost | Je armované |
| Poloměr | Vozidlo je letadlo | Vždy |
| Přerušit přistání | Aktivní vozidlo provádí přistání v misi | Vždy |

## Pozastavit a pokračovat

![Řádek Ovládání letu, když je vozidlo pozastaveno: tlačítko Pozastavit se změnilo na oranžové tlačítko Pokračovat s ikonou přehrávání, za ním tlačítko výšky s 42 m a tlačítko rychlosti s 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pozastavit** zastaví vybraná vozidla tam, kde jsou. V misi **Pokračovat** misi obnoví. Když je vozidlo pozastavené, jeho tlačítko Pozastavit se změní na **Pokračovat** a zůstane zvýrazněné.

Pokud letový režim vozidla umí zastavit na místě, Pozastavit ho v tomto režimu ponechá. V ostatních režimech Pozastavit přepne vozidlo do jeho režimu Držet. Pokračovat, stejně jako ostatní příkazy odesílané vozidlu, vyžaduje náhled a posunutí.

Pozastavit ve výchozím nastavení vyžaduje druhé kliknutí. To můžete změnit v **Upravit ovládání letu**.

## Změna výšky

![Panel Změnit výšku: údaj Nyní 42 m, tlačítko minus, pole s 42 a jednotkou m, tlačítko plus, řádek Nad domovem a oranžové tlačítko Přejít na 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Klikněte na tlačítko výšky a otevřete **Změnit výšku**. Panel ukazuje aktuální výšku jako **Nyní** a cílovou výšku nad domovem v jednotce, kterou používáte. Nastavte ji tlačítky **−** a **+**, nebo ji napište, a pak stiskněte **Přejít na** novou výšku. Když je cíl stejný jako aktuální výška, panel to řekne a tlačítko je vypnuté.

Když je vybraných více vozidel, panel začne od nejvyššího z nich. Příkaz prochází stejným náhledem jako ostatní příkazy flotily, takže můžete zkontrolovat každé vozidlo, než posunete pro odeslání.

Výšku lze také měnit o pevný krok při každém kliknutí, bez otevírání panelu. Zvolte pro ni **Kroky** v **Upravit ovládání letu**.

## Změna rychlosti

![Panel Rychlost nad zemí: údaj Nyní 6,5 m/s, tlačítko minus, pole se 7 a jednotkou m/s, tlačítko plus a oranžové tlačítko Nastavit 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Klikněte na tlačítko rychlosti a otevřete panel rychlosti. Nadpis je u většiny vozidel **Rychlost nad zemí**, u letadel **Vzdušná rychlost**, a aktuální hodnotu ukazuje jako **Nyní**. Cíl nastavte tlačítky **−** a **+**, nebo ho napište, a pak stiskněte **Nastavit** s novou rychlostí.

Změna rychlosti se přijme jen v režimech Auto nebo Guided. V jakémkoli jiném režimu náhled upozorní, že se *Nepřijato v …*, takže nejdřív změňte režim.

## Poloměr (letadla)

Tlačítko **Poloměr** se zobrazí jen u letadel. Nastavuje poloměr kruhu, po kterém letadla krouží v režimech Kroužení, Guided a Návrat a při kroužení v misi. Nastavte ho i před vzletem.

## Kroužit zde

**Kroužit zde** není na řádku. Klikněte pravým tlačítkem na bod na mapě a zvolte **Kroužit zde…**. Karta se zeptá na poloměr, směr, rychlost a výšku a kruh na mapě ukáže oběžnou dráhu, kterou můžete přetažením zvětšit nebo zmenšit.

Nabízejí ji jen vozidla, která umějí kroužit kolem bodu. U kopterů páka plynu v režimu kruhu stále stoupá a klesá, takže ji při kroužení vozidla držte uprostřed. Náhled řekne, kdy vozidlo nejdřív přeletí v režimu Guided do středu a pak se dostane na kruh.

## Přerušení přistání

**Přerušit přistání** se zobrazí jen tehdy, když aktivní vozidlo letí přistávací část mise. Jde o odlet a nové přiblížení: vozidlo stoupne do výšky přerušení přistání a přistání znovu zopakuje. Ve výchozím nastavení vyžaduje druhé kliknutí.

Tlačítko se ukáže jen u vozidel, která umějí přiblížení opakovat, například ArduPlane a QuadPlane.

## Obnovení mise

**Obnovit misi** je karta v pohledu Let. Objeví se poté, co se mise zastavila, například po Návratu, Přistání nebo odarmování, a sleduje, kde se vozidlo zastavilo:

- Dokud je vozidlo stále armované, karta nabízí **Pokračovat v misi u WP** a číslo bodu trasy.
- Jakmile je vozidlo odarmované, vyberete bod trasy, od kterého chcete **Obnovit od**, pomocí číselníku. Karta pak může **Nahrát misi od WP** a říct *Armujte vozidlo, pak spusťte misi*.
- Když vozidlo přistálo po posledním bodu trasy, karta řekne *Přistáno po posledním bodu trasy* a zeptá se, zda z vozidla odebrat misi. Tlačítko **Ponechat** ji tam nechá.

Obnovení přeskočí body trasy, které už byly proletěny, a ponechá nastavení vzletu, rychlosti a kamery z plánu.

Source: https://docs.uavmatrix.com/cs/mavcraft/flight-controls/
