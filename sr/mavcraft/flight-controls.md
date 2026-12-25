# Upravljanje letom

> Koristite gadžet Upravljanje letom na prikazu Let u MavCraft GCS-u da pauzirate ili nastavite vozilo, menjate visinu ili brzinu, prekinete sletanje i nastavite zaustavljenu misiju.

MavCraft GCS je u alfa fazi. Očekujte greške i pažljivo testirajte komande u letu pre nego što se oslonite na njih.

Gadžet **Upravljanje letom** je mali red dugmadi za vreme leta na prikazu Let. Radi nad vozilima koja ste izabrali u panelu [Flota](https://docs.uavmatrix.com/sr/mavcraft/fleet/), ili nad aktivnim vozilom kada nijedno nije izabrano.

## Gadžet Upravljanje letom

![Red Upravljanje letom: narandžasto dugme Pauziraj, dugme visine koje prikazuje 42 m sa strelicom gore-dole, i dugme brzine koje prikazuje 6,5 m/s sa meračem. Red ima tamnu zaobljenu pozadinu](https://docs.uavmatrix.com/img/mavcraft/flight-controls-row.webp)

Red je gadžet na prikazu Let. Nalazi se u gornjem desnom uglu, odmah levo od **+ Gadžet**, a prikaz Let ga na početku dodaje jednom. Njegova dugmad prikazuju žive vrednosti: visinu i brzinu vozila kojim upravljate.

- Uklonite ga kao i svaki gadžet. Da ga vratite, izaberite **Gadžet**, pa **Upravljanje letom**. Na svakom prikazu Let je jedan red.
- Pomerajte ga, menjajte mu stil ili ga zaključavajte kao i svaki drugi gadžet. Red dobija širinu od svojih dugmadi i ne može da mu se menja veličina.
- Kliknite desnim tasterom na red i izaberite **Uredi upravljanje letom** da dodajete, uklanjate ili prevlačite dugmad. Možete dodati i sopstvena dugmad sa radnjama, koja se pritiskaju uz istu potvrdu kao na upravljačkom panelu.
- Svaka vrsta vozila ima sopstvenu listu: multikopteri, avioni, VTOL avioni, rover-i i čamci, podmornice i ostala vozila. **Vrati za ...** vraća jednu listu na podrazumevano.

Red prikazuje ugrađene komande u nastavku. Komanda se pojavljuje samo kada izabrana vozila mogu da je koriste.

| Komanda | Prikazuje se kada | Radi kada |
| --- | --- | --- |
| Pauziraj, pa Nastavi | Vozilo ima režim Hold | Pauziraj: armovano je i nije pauzirano. Nastavi: pauzirano je |
| Visina | Vozilo može da menja visinu | Armovano je i leti |
| Brzina | Vozilo može da menja brzinu | Armovano je |
| Poluprečnik | Vozilo je avion | Uvek |
| Prekini sletanje | Aktivno vozilo leti sletanje u misiji | Uvek |

## Pauza i nastavak

![Red Upravljanje letom dok je vozilo pauzirano: dugme Pauziraj se promenilo u narandžasto dugme Nastavi sa ikonom za reprodukciju, a iza njega su dugme visine sa 42 m i dugme brzine sa 6,5 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-paused.webp)

**Pauziraj** zaustavlja izabrana vozila tamo gde su. U misiji, **Nastavi** nastavlja misiju tamo gde je stala. Dok je vozilo pauzirano, njegovo dugme Pauziraj postaje **Nastavi**, a dugme ostaje istaknuto.

Tamo gde režim leta vozila može da stane na mestu, Pauziraj ga ostavlja u tom režimu. U ostalim režimima, Pauziraj prebacuje vozilo u njegov režim Hold. Nastavi traži pregled i prevlačenje, kao i ostale komande koje se šalju vozilu.

Pauziraj podrazumevano traži drugi klik. To možete da promenite u **Uredi upravljanje letom**.

## Promena visine

![Panel Promena visine: očitavanje Sada 42 m, dugme minus, polje sa 42 i jedinicom m, dugme plus, red Iznad početnog položaja i narandžasto dugme Idi na 42 m](https://docs.uavmatrix.com/img/mavcraft/flight-controls-altitude.webp)

Kliknite dugme visine da otvorite **Promena visine**. Panel prikazuje trenutnu visinu kao **Sada**, i ciljnu visinu iznad početnog položaja u jedinici koju koristite. Podesite je dugmadima **−** i **+** ili je upišite, zatim pritisnite **Idi na** novu visinu. Kada je cilj trenutna visina, panel to kaže i dugme je isključeno.

Kada je izabrano više vozila, panel kreće od najvišeg. Komanda prolazi kroz isti pregled kao i ostale komande flote, pa možete da proverite svako vozilo pre nego što prevučete da pošaljete.

Visina može i da se menja za fiksni korak pri svakom kliku, umesto da se otvara panel. Za to izaberite **Koraci** u **Uredi upravljanje letom**.

## Promena brzine

![Panel Brzina nad tlom: očitavanje Sada 6,5 m/s, dugme minus, polje sa 7 i jedinicom m/s, dugme plus, i narandžasto dugme Postavi 7 m/s](https://docs.uavmatrix.com/img/mavcraft/flight-controls-speed.webp)

Kliknite dugme brzine da otvorite panel za brzinu. Naslov mu je **Brzina nad tlom** za većinu vozila, ili **Brzina kroz vazduh** za avione, i prikazuje trenutnu vrednost kao **Sada**. Podesite cilj dugmadima **−** i **+** ili ga upišite, zatim pritisnite **Postavi** sa novom brzinom.

Promena brzine se prihvata samo u režimima Auto ili Guided. U bilo kom drugom režimu pregled upozorava da je *Nije prihvaćeno u ...*, pa prvo promenite režim.

## Poluprečnik (avioni)

Dugme **Poluprečnik** se pojavljuje samo za avione. Podešava poluprečnik kruga kojim avioni kruže kada se zadržavaju u režimima Loiter, Guided i Return i u kruženjima u misiji. Podesite ga i pre poletanja.

## Orbitiraj ovde

**Orbitiraj ovde** nije u tom redu. Kliknite desnim tasterom na tačku na mapi i izaberite **Orbitiraj ovde…**. Kartica traži poluprečnik, smer, brzinu i visinu, a krug na mapi prikazuje orbitu, koju možete da prevučete da joj promenite veličinu.

Samo vozila koja mogu da kruže oko tačke nude ovu opciju. Kod multikoptera ručica gasa se i dalje diže i spušta u režimu kruženja, pa je držite na sredini dok vozilo orbitira. Pregled kaže kada vozilo prvo leti do centra u režimu Guided, a zatim izlazi na krug.

## Prekid sletanja

**Prekini sletanje** se pojavljuje samo dok aktivno vozilo leti deo sletanja u misiji. To je ponovni prilaz: vozilo se penje na visinu za prekid sletanja i ponovo leti sletanje. Podrazumevano traži drugi klik.

Dugme se prikazuje samo za vozila koja mogu da naprave ponovni prilaz, na primer ArduPlane i QuadPlane.

## Nastavak misije

**Nastavi misiju** je kartica na prikazu Let. Pojavljuje se posle zaustavljanja misije, na primer posle povratka, sletanja ili disarmovanja, i prati gde je vozilo stalo:

- Dok je vozilo još armovano, kartica nudi **Nastavi misiju na WP** i broj putne tačke.
- Kada je vozilo disarmovano, birate **Nastavi od** putne tačke pomoću brojača. Kartica zatim može da **Otpremi misiju od WP** i kaže *Armujte vozilo, pa pokrenite misiju*.
- Kada vozilo sleti posle poslednje putne tačke, kartica kaže *Sletelo posle poslednje putne tačke* i pita da li da se misija ukloni iz vozila. **Zadrži** je ostavlja u vozilu.

Nastavak preskače putne tačke koje su već preletene i zadržava podešavanja poletanja, brzine i kamere iz plana.

Source: https://docs.uavmatrix.com/sr/mavcraft/flight-controls/
