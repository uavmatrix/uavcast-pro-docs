# Pohled Plán

> Sestavte misi v pohledu Plán v MavCraft GCS, zapište ji do vozidla, spusťte nebo obnovte, zkontrolujte statistiky, přidejte průzkumné vzory a geofence a uložte si mapu pro létání offline.

Pohled Plán je místo, kde sestavujete misi: body trasy, vzlet, přistání a návrat, které vozidlo letí. Otevřete ho tlačítkem **Plán** v levém panelu.

> **Software v alfa verzi**
>
> MavCraft GCS je v alfa verzi. Zkontrolujte každou misi na mapě i v seznamu, než ji zapíšete, a nejdřív ji vyzkoušejte v simulátoru.

## Přehled

![Pohled Plán: mapa nahoře s misí o šesti položkách nakreslenou nad satelitním snímkem Mestie v Gruzii a seznam misí v panelu pod ní, s tlačítkem Zapsat a záložkami Mise, Geofence a Rally na liště nástrojů](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Mapa vyplňuje horní část obrazovky. **Seznam misí** běží podél spodního okraje: jeden řádek na položku, s příkazem, jeho parametry, pozicí, výškou a rámcem a s vzdáleností, sklonem, azimutem a odhadovaným časem od položky před ní. První řádek, **Domov**, tam je vždy.

Plánovat můžete i bez vozidla. Body trasy přidávejte, přesouvejte a ukládejte, i když nic připojené není. **Načíst** a **Zapsat** potřebují vozidlo, které MavCraft vidí, takže zůstanou šedé, dokud se nějaké nepřipojí. Plán, který jste změnili, ukazuje značku **Neuloženo**.

## Vytvoření mise

- **Přidejte bod trasy:** klikněte na mapu. Bod trasy se přidá na konec mise, s výchozí výškou a rámcem nastavenými na liště nástrojů.
- **Přidejte další položky:** použijte **+Vzlet**, **+Bod trasy**, **+Přistát** nebo **+RTL** na liště nástrojů, nebo tlačítko **+** na řádku přidá položku za něj.
- **Upravte řádek:** změňte jeho příkaz v seznamu, nebo napište jeho hodnoty přímo do řádku.
- **Změňte pořadí:** přetáhněte řádek za úchyt na nové místo v seznamu. Můžete také vybrat řádek a použít šipky **Posunout nahoru** a **Posunout dolů**.
- **Smažte:** vyberte řádek a stiskněte **Delete**, nebo použijte tlačítko smazání na řádku.

Domov zůstává vždy první. Bod trasy na 0° 0° nemá pozici: MavCraft ho tak označí, protože ArduPilot by ho letěl jako „tam, kde je vozidlo právě teď“. Klikněte na značku toho řádku a pak ji přetáhněte na místo, které chcete.

## Zápis mise do vozidla

![Detail řádků seznamu misí se štítkem Zapsáno do vozidla 1, nad nimi tlačítka Načíst a Zapsat a sloupce Příkaz, P1 až P4, Lat, Lon a Výška](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Stiskněte na liště nástrojů **Zapsat**, čímž pošlete misi připojenému vozidlu. **Načíst** dělá opak: načte misi vozidla na mapu.

![Lišta nástrojů pohledu Plán se záložkami Mise, Geofence a Rally, zeleným štítkem Zapsáno do vozidla 1, 6 položek, 19:16, a tlačítky Načíst a Zapsat](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Štítek vedle tlačítek říká, co vozidlo má:

- **Zapisuje se do vozidla, s ukazatelem průběhu:** položky se posílají. Štítek je počítá, jak se odesílají.
- **Zapsáno do vozidla, s počtem položek a časem:** vozidlo má tento plán.
- **Zatím není ve vozidle:** plán na obrazovce se od chvíle, kdy byl zapsán nebo načten, změnil. Stiskněte **Zapsat**, abyste ho odeslali.
- **Má jiný plán:** plán vozidla byl nahrazen z jiné pozemní stanice nebo skriptem. Načtěte ho, nebo zapište tento.
- **Nezapsáno, s důvodem:** vozidlo odmítlo položku. Důvod říká, co je špatně, například „neplatná položka“ nebo „jeho výškový rámec není podporován“. Kliknutím na zprávu vyberte položku, které se týká, změňte ji a zapište znovu.

## Spuštění mise

Zapsanou misi spustíte v sekci **Akce** vysouvacího panelu **Vozidlo** v pohledu Let. **Spustit misi** před během požádá o potvrzení. **Armovat a spustit misi** nejdřív armuje vozidlo, pokud není armované.

- **Obnovit misi:** pokud se vozidlo zastavilo uprostřed, například po RTL nebo přistání, karta **Obnovit misi** v pohledu Let nabídne pokračování od bodu trasy, který zvolíte. Bod posouvejte šipkami a pak pokračujte. Pokud ještě nebyl dosažen žádný bod trasy, karta řekne, že se mise spustí od začátku.
- **Přerušit přistání:** když je vozidlo armované, v režimu AUTO a letí položku přistání, objeví se **Přerušit přistání**. Vozidlo stoupne do výšky přerušení přistání a přistání znovu zopakuje. Je určeno jen pro ArduPlane a QuadPlane.
- **Změnit rychlost:** pohled Let může změnit cestovní rychlost za letu. ArduPlane ji přijme v režimech AUTO, GUIDED nebo AVOID_ADSB. Copter ji přijme v režimech AUTO, GUIDED, RTL, FOLLOW nebo AVOID_ADSB. Zvýšení o 5 m/s nebo více vyžaduje potvrzení.
- **Kroužit zde:** klikněte pravým tlačítkem na bod na mapě a zvolte **Kroužit zde…**, čímž nastavíte jeho poloměr, směr, rychlost a výšku. Potřebuje letící vozidlo, které umí kroužit.

## Statistiky mise

Počet položek na konci lišty nástrojů otevře panel statistik mise (jeho popisek zní „Zobrazit statistiky mise“). Před letem spočítá, co mise vyžaduje.

![Skupina Doba letu v panelu statistik mise: celkem 12:23, cesta 11:18, stoupání 0:12, klesání 0:53, držení a zpoždění 0:00 a návrat domů 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Doba letu:** celkem a kolik z ní připadá na cestu, stoupání, klesání, držení a zpoždění a na návrat domů.
- **Trasa:** vzdálenost, kolik z ní se letí domů, nejvzdálenější bod od domova, a výška nad domovem i nad zemí.
- **Baterie:** spotřebovaný náboj a zbytek při přistání. K tomu je potřeba kapacita baterie nastavená v **Nastavení › Baterie**. Průměrný proud pochází z letů tohoto vozidla delších než minutu, nebo můžete napsat vlastní hodnotu.
- **Ostatní:** počet položek fotografií, způsob, jakým mise končí, a rychlosti stoupání a klesání.

Výšky nad zemí potřebují výšku terénu, nastavenou v **Nastavení mapy**. Bez ní MavCraft počítá výšky terénu jako výšky nad domovem.

## Průzkum, geofence a rally

- **+Průzkum:** přidá vzor průzkumu. **Mřížka** letí pruhy tam a zpět přes oblast. **Koridor** letí pruhy podél silnice, řeky nebo vedení. **Struktura** letí kroužky kolem budovy nebo věže, vrstvu po vrstvě. Typ vozidla, které průzkumné mise nelétá, ukáže tyto možnosti jako nedostupné.
- **Geofence:** záložka **Geofence** kreslí oblasti a kruhy. Oblasti setrvání jsou ty, kde musí vozidlo zůstat. Zakázané oblasti jsou ty, kam nesmí. Co vozidlo udělá na hranici geofence, nastavte ve vysouvacím panelu **Bezpečnost**. Viz [Vysouvací panely nastavení](https://docs.uavmatrix.com/cs/mavcraft/settings/).
- **Rally:** záložka **Rally** přidává body shromáždění. Klikněte na mapu a umístěte každý z nich.

![Záložka Geofence na liště nástrojů Plán, s tlačítky Načíst a Zapsat, čtyřmi tlačítky Oblast setrvání, Kruh setrvání, Zakázaná oblast a Zakázaný kruh a zprávou, že zatím nejsou nastaveny žádné zóny](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Záložky Geofence a Rally mají vlastní tlačítka **Načíst**, **Zapsat**, **Načíst ze souboru** a **Uložit**.

## Uložení této mise pro offline použití

**Uložit tuto misi** (ikona cloudu na liště nástrojů) stáhne dlaždice mapy a terénu kolem mise, takže ji můžete letět bez internetu. Tečka na tlačítku ukazuje, zda je oblast uložená celá (zeleně), nebo jen částečně (oranžově). Položka offline kontroly před letem v **Plán › Uložit tuto misi** vypisuje, co chybí.

Source: https://docs.uavmatrix.com/cs/mavcraft/plan/
