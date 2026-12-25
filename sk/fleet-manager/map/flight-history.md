# História letov

> Prehrajte zaznamenaný let dronu na mape Fleet Manager, pozrite si trvanie, maximálnu výšku a rýchlosť, uložte pomenované lety a nastavte, ako dlho sa uchováva telemetria.

Fleet Manager zaznamenáva telemetriu každého dronu raz za sekundu, kým je pripojený: polohu, výšku, rýchlosť, kurz, batériu, letový režim, stav armovania a GPS. **História letov** prehrá tento záznam na mape.

## Otvorenie histórie dronu

Na **Mapa flotily** vyberte značku dronu a potom v bublinke vyberte **História**. Panel ***názov* – História letov** sa otvorí v dolnej časti mapy.

![Panel histórie letov pod mapou s výberom relácie, ovládaním prehrávania, štatistikami a prehrávanou trasou letu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*História letov pre inšpekčný dron: vybraný uložený let „Turbine blade inspection“, prehrávanie na 4x a hodnoty Trvanie, Max. výška, Max. rýchlosť a Priem. batéria.*

## Výber relácie

**Vyberte letovú reláciu** zobrazí:

1. Najskôr **uložené lety** (s ikonou záložky), ktoré váš tím pomenoval.
2. Potom jednu položku za každý **deň** so zaznamenanou telemetriou za posledných 30 dní.

Deň zoskupuje všetku telemetriu z daného dátumu, takže viac letov v jeden deň sa zobrazí ako jedna relácia. Úsek, ktorý vás zaujíma, uložte ako pomenovaný let, aby ste ho potom rýchlo našli.

## Prehrávanie

- Prehrať a pozastaviť, krok dozadu alebo dopredu o 5 % relácie, alebo skok na začiatok či koniec. Časovú os prechádzajte ťahaním.
- Rýchlosti: **0.5x**, **1x** (reálny čas), **2x**, **4x**, **8x**, **10x** a **20x**.
- Klávesnica: **Medzerník** prehrať alebo pozastaviť, **←** / **→** krok, **Esc** zavrieť.

Na mape ohraničujú let zelená značka **Začiatok** a červená značka **Koniec**. Časť, ktorá sa už prehrala, je nakreslená tyrkysovou farbou, zvyšok prerušovanou sivou čiarou a ikona dronu s popiskom výšky sa pohybuje po trase.

Panel štatistík ukazuje **Trvanie**, **Max. výška**, **Max. rýchlosť** a **Priem. batéria**. V bode prehrávania ukazuje **Aktuálna poloha** hodnoty **Výš.**, **Rýchlosť**, **Kurz** a **Režim**.

## Ukladanie, premenovanie a odstraňovanie letov

Vlastníci a správcovia môžu ukladať, premenúvať a odstraňovať pomenované lety. Pozorovatelia ich môžu prehrávať.

- **Uložiť a pomenovať tento let** uloží aktuálny časový rozsah pod názvom (až 100 znakov), napríklad „Prieskum poľa A“. Uložené lety sa nemôžu prekrývať: **Pre tento časový rozsah už existuje uložená relácia**.
- **Premenovať let** zmení názov.
- **Odstrániť uložený let** odstráni len názov. **Odstrániť uložený let?** vysvetľuje, že samotná telemetria sa nevymaže.

## Ako dlho sa história uchováva

Vlastníci a správcovia nastavujú uchovávanie pre každú organizáciu v **Nastavenia → História** (**História telemetrie**):

- **Uchovávanie:** 7, 14, 30, 60 alebo 90 dní, **6 mesiacov** alebo **1 rok**. Predvolená a zároveň maximálna hodnota je 1 rok.
- **Prečistiť teraz** okamžite odstráni údaje staršie ako 7, 14, 30, 60 alebo 90 dní (predvolene 30), po potvrdení **Prečistiť starú históriu**.
- **Odstrániť históriu dronu** (ikona koša pri každom drone) alebo **Vybrať všetko** → **Odstrániť vybrané (n)** vymaže históriu vybraných dronov.
- Karty zobrazujú **Využité úložisko**, **Záznamy spolu** a **Uchovávanie**.

Služba Fleet Manager odstraňuje údaje po uplynutí doby uchovávania raz denne. Staršie údaje sa komprimujú po 7 dňoch, takže rok histórie pre veľkú flotilu zostáva zvládnuteľný.

![Karta História v nastaveniach s výberom uchovávania, možnosťami prečistenia a zoznamom histórie pre každý dron](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Nastavenia → História organizácie s 46 drónmi: Využité úložisko, Záznamy spolu, Uchovávanie 90 dní a zoznam dronov s tlačidlami Odstrániť.*

> **Žiadny export záznamov**
>
> Fleet Manager neexportuje históriu letov do súboru a neukladá video ani záznamy riadiacej jednotky letu (`.tlog`, DataFlash). Tieto záznamy si uschovajte v softvéri pozemnej stanice alebo na SD karte riadiacej jednotky letu. Videonahrávky z dronu nájdete v časti [Nahrávky a rozbor letu](https://docs.uavmatrix.com/sk/guides/recording-flight-review/).

Odstránenie dronu vymaže celú jeho históriu vrátane uložených letov. Pozrite si [Odstrániť alebo preniesť dron](https://docs.uavmatrix.com/sk/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/sk/fleet-manager/map/flight-history/
