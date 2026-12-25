# Upravljanje letom

> Koristite gadget Upravljanje letom na prikazu Let u MavCraft GCS-u za pauziranje ili nastavak vozila, promjenu visine ili brzine, prekid slijetanja i nastavak zaustavljene misije.

MavCraft GCS je u alfa fazi. Očekujte greške i naredbe tijekom leta pažljivo isprobajte prije nego što se oslonite na njih.

Gadget **Upravljanje letom** mali je red gumba za vrijeme leta na prikazu Let. Djeluje na vozila koja ste odabrali na panelu [Flota](https://docs.uavmatrix.com/hr/mavcraft/fleet/), ili na aktivno vozilo kad ništa nije odabrano.

## Gadget Upravljanje letom

![Red Upravljanje letom: narančasti gumb Pauziraj, gumb visine s 42 m i strelicom gore-dolje te gumb brzine s 6,5 m/s i mjeračem. Red ima tamnu zaobljenu pozadinu](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Red je gadget na prikazu Let. Nalazi se u gornjem desnom kutu, odmah lijevo od **+ Gadget**, a prikaz Let ga na početku sadrži jednom. Njegovi gumbi prikazuju vrijednosti uživo: visinu i brzinu vozila kojim upravljate.

- Uklonite ga kao i svaki drugi gadget. Za vraćanje odaberite **Gadget**, zatim **Upravljanje letom**. Jedan red postoji po prikazu Let.
- Premjestite ga, promijenite mu izgled ili ga zaključajte kao i svaki drugi gadget. Red širinu preuzima iz svojih gumba i ne može se mijenjati veličina.
- Desnom tipkom miša kliknite red i odaberite **Uredi upravljanje letom** da dodate, uklonite ili povučete gumbe. Možete dodati i vlastite gumbe radnji, a pritisak na njih potvrđuje se kao i na upravljačkoj ploči.
- Svaka vrsta vozila ima vlastiti popis: multikopteri, avioni, VTOL avioni, roveri i čamci, podmornice i ostala vozila. **Vrati na zadano za ...** vraća jedan popis na zadano.

Red prikazuje ugrađene upravljačke elemente u nastavku. Upravljački element pojavljuje se samo kad ga odabrana vozila mogu koristiti.

| Upravljački element | Prikazuje se kad | Radi kad |
| --- | --- | --- |
| Pauziraj, zatim Nastavi | Vozilo ima način Zadrži | Pauziraj: vozilo je armirano i nije pauzirano. Nastavi: vozilo je pauzirano |
| Visina | Vozilo može mijenjati visinu | Armirano je i u letu |
| Brzina | Vozilo može mijenjati brzinu | Armirano je |
| Polumjer | Vozilo je avion | Uvijek |
| Prekini slijetanje | Aktivno vozilo izvodi slijetanje u misiji | Uvijek |

## Pauziranje i nastavak

![Red Upravljanje letom dok je vozilo pauzirano: gumb Pauziraj promijenjen je u narančasti gumb Nastavi s ikonom za reprodukciju, a iza njega su gumb visine s 42 m i gumb brzine s 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pauziraj** zaustavlja odabrana vozila na mjestu gdje se nalaze. U misiji **Nastavi** ponovno pokreće misiju. Dok je vozilo pauzirano, njegov gumb Pauziraj postaje **Nastavi**, a gumb ostaje označen.

Ako način leta vozila može zaustaviti vozilo na mjestu, Pauziraj ga zadržava u tom načinu. U drugim načinima Pauziraj prebacuje vozilo u njegov način Zadrži. Nastavi traži pregled i prevlačenje, kao i ostale naredbe koje šalju vozilu.

Pauziraj zadano traži drugi klik. To možete promijeniti u **Uredi upravljanje letom**.

## Promjena visine

![Panel Promijeni visinu: pokazatelj Sada 42 m, gumb minus, polje s 42 i jedinicom m, gumb plus, redak Iznad početnog položaja te narančasti gumb Idi na 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Kliknite gumb visine da otvorite **Promijeni visinu**. Panel trenutačnu visinu prikazuje kao **Sada**, a ciljanu visinu iznad početnog položaja u jedinici koju koristite. Postavite je gumbima **−** i **+** ili je upišite, zatim pritisnite **Idi na** novu visinu. Kad je cilj jednak trenutačnoj visini, panel to kaže i gumb je isključen.

Kad je odabrano više vozila, panel kreće od najvišeg. Naredba prolazi isti pregled kao i ostale naredbe za flotu, pa možete provjeriti svako vozilo prije nego što prevučete za slanje.

Visina se može i mijenjati u koracima fiksnog iznosa pri svakom kliku, umjesto otvaranja panela. Za to odaberite **Koraci** u **Uredi upravljanje letom**.

## Promjena brzine

![Panel Brzina nad tlom: pokazatelj Sada 6,5 m/s, gumb minus, polje sa 7 i jedinicom m/s, gumb plus i narančasti gumb Postavi 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Kliknite gumb brzine da otvorite panel brzine. Za većinu vozila naslov je **Brzina nad tlom**, a za avione **Brzina kroz zrak**, i trenutačnu vrijednost prikazuje kao **Sada**. Postavite cilj gumbima **−** i **+** ili ga upišite, zatim pritisnite **Postavi** s novom brzinom.

Promjena brzine prihvaća se samo u načinima Auto ili Guided. U bilo kojem drugom načinu pregled upozorava da se *Ne prihvaća u ...*, pa prvo promijenite način.

## Polumjer (avioni)

Gumb **Polumjer** pojavljuje se samo za avione. Postavlja polumjer kruga koji avioni lete kad kruže, u načinu Kruženje, Guided, Povratak i u kruženjima u misiji. Postavite ga i prije polijetanja.

## Kruži ovdje

**Kruži ovdje** nije među gumbima u redu. Desnom tipkom miša kliknite točku na karti i odaberite **Kruži ovdje…**. Kartica traži polumjer, smjer, brzinu i visinu, a krug na karti prikazuje putanju koju možete povući da promijenite veličinu.

Nude ga samo vozila koja mogu kružiti oko točke. Kod multikoptera ručica gasa i dalje se penje i spušta u načinu kruženja, zato je držite u središnjem položaju dok vozilo kruži. Pregled kaže kad vozilo prvo leti u središte u načinu Guided, a zatim izlazi na krug.

## Prekini slijetanje

**Prekini slijetanje** pojavljuje se samo dok aktivno vozilo izvodi dio slijetanja u misiji. To je odlazak u krug: vozilo se penje na visinu prekida slijetanja i ponovno izvodi slijetanje. Zadano traži drugi klik.

Gumb se prikazuje samo za vozila koja mogu otići u krug, kao što su ArduPlane i QuadPlane.

## Nastavi misiju

**Nastavi misiju** je kartica na prikazu Let. Pojavljuje se nakon što se misija zaustavi, na primjer nakon povratka, slijetanja ili disarmiranja, i prati gdje je vozilo stalo:

- Dok je vozilo još armirano, kartica nudi **Nastavi misiju na WP** i broj putne točke.
- Kad je vozilo disarmirano, odaberete **Nastavi od** putne točke pomoću brojača. Kartica tada može **Učitaj misiju od WP** i reći *Armirajte vozilo, zatim pokrenite misiju*.
- Kad vozilo sleti nakon zadnje putne točke, kartica kaže *Sletjelo nakon zadnje putne točke* i pita želite li ukloniti misiju s vozila. **Zadrži** je ostavlja tamo.

Nastavak preskače putne točke koje su već preletjene i zadržava postavke polijetanja, brzine i kamere iz plana.

Source: https://docs.uavmatrix.com/hr/mavcraft/flight-controls/
