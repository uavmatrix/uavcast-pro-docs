# Gadgeti

> Dodajte gadgete na prikaz Let u MavCraft GCS-u, koristite brze vrijednosti, promijenite izgled gadgeta i izradite upravljačku ploču s vlastitim gumbima radnji.

Gadgeti su instrumenti koje postavljate na prikaz Let: brojčanik, broj, traka, graf, skup brzih vrijednosti ili upravljačka ploča s vlastitim gumbima. Možete premjestiti, promijeniti veličinu, zaključati i izdvojiti u zaseban prozor bilo koji gadget.

## Dodavanje gadgeta

![Izbornik Gadget: gotove ploče poput Upravljačka ploča i Baterija, Spremljene ploče i Kokpiti, popis Predloženo s vrstama vrijednosti te obrazac Prilagođeno s vrstama Brojčanik, Broj, Traka i Graf](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Kliknite **Gadget** u gornjem desnom kutu prikaza Let.

2. Odaberite iz izbornika:

   - **Upravljačka ploča**, **Upravljanje letom**, **Upravljanje teretom**, **Blizina** i **Baterija** gotove su ploče.
   - **Spremljene ploče** i **Kokpiti** sadrže ploče i kokpite koje ste ranije spremili.
   - **Predloženo** navodi česte vrijednosti, kao što su Brzina kroz zrak, Brzina nad tlom, Visina, Brzina penjanja i Napon baterije. Odaberite jednu da je dodate.
   - **Prilagođeno** dodaje bilo koju vrijednost. Potražite je, na primjer `servo3` ili `ekf vel`, zatim odaberite vrstu: **Brojčanik**, **Broj**, **Traka** ili **Graf**, i odaberite **Dodaj gadget**.

Desnom tipkom miša kliknite gadget da otvorite njegov izbornik:

- **Uredi…** mijenja što prikazuje, njegov raspon i razine upozorenja.
- **Stil** i **Izgled…** mijenjaju kako izgleda (vidi u nastavku).
- **Dupliciraj**, **Zaključaj položaj**, **Otvori u vlastitom prozoru** i **Ukloni**.

Povucite gadget da ga premjestite. Zaključani gadget ne može se premjestiti dok ga ne otključate.

## Brze vrijednosti

**Brze vrijednosti** mali je popis vrijednosti, po jedna u retku, koje sami birate. Koristite ih za praćenje nekoliko brojeva koji vam najviše znače.

- Dodajte vrijednost pomoću **Dodaj vrijednost…** ili je označite zvjezdicom u bočnoj ploči **Status**. Vrijednost označena u ploči Status pojavljuje se ovdje.
- Vrijednost uklonite pomoću **Ukloni vrijednost**, a cijeli gadget pomoću **Ukloni gadget**.
- Prazan gadget kaže *Dodajte vrijednost ili označite jednu u ploči Status*.

## Izgled

Desnom tipkom miša kliknite gadget i odaberite **Izgled…** da promijenite njegov izgled. Panel ima ove postavke:

![Panel Izgled za gadget brojčanika s postavkama Pozadina, Tekst, Boja i Skala te gumbima Vrati na zadano i Primijeni na sve gadgete pri dnu](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Pozadina:** neprozirnost, zamućenje, obrub i sjena.
- **Tekst:** prikaz naziva, obrub teksta, svjetlina naziva, svjetlina vrijednosti i veličina vrijednosti.
- **Boja:** boja naglaska, od deset boja na panelu (narančasta je boja teme).
- **Skala:** brojevi na skali, svjetlina i veličina teksta osi te staza.

Kliknite **Vrati na zadano** da se vratite na standardni izgled. Kliknite **Primijeni na sve gadgete** da svaki gadget, i novi, dobije taj izgled.

## Upravljačka ploča

![Gadget upravljačka ploča sa zadanim gumbima: Povratak, Sleti, Zadrži, Pokreni misiju, Armiraj i Disarmiraj](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Upravljačka ploča skup je gumba koji šalju naredbe vozilu. Koristite je za radnje koje ponavljate: povratak, slijetanje, zadržavanje, pokretanje misije, armiranje, promjenu načina ili postavljanje izlaza.

### Dodavanje i uređivanje gumba

Desnom tipkom miša kliknite ploču i odaberite **Dodaj gumb**. Desnom tipkom miša kliknite gumb da ga uredite, duplicirate, premjestite ili uklonite. Svaki gumb ima:

- **Radnja:** povratak, slijetanje, zadržavanje, pokretanje misije, polijetanje, armiranje, disarmiranje, način leta, postavljanje servo-motora, relej, pomoćna funkcija, snimanje fotografije ili promjena brzine.
- **Oznaka, ikona i boja**, te naslov ploče.
- **Potvrda:** kako gumb traži potvrdu prije slanja. Odaberite **Odmah**, **2 klika** (kliknite, zatim ponovno kliknite u roku od 3 sekunde), **Zadrži** (pritisnite i držite dok se gumb ne napuni) ili **Klizanje** (prevucite preko gumba da pošaljete).

Neke radnje uvijek traže potvrdu. Dok je vozilo armirano, gumb može tražiti i više.

Svaki gumb pokazuje zašto je isključen kad se ne može koristiti, na primjer *Nijedno vozilo nije povezano*, *Vozilo nije armirano* ili *Ovo vozilo nema takvu naredbu*.

### Gumbi i promjena vozila

Gumb je postavljen za vozilo za koje je napravljen. Ako odaberete drugu vrstu vozila, gumb prikazuje **Postavi za ..., ne za ovo ...** i čeka. Kliknite ga da ga ponovno dodijelite, provjerite postavke, zatim pritisnite **Gotovo** da ga koristite na ovom vozilu.

Ploče koje napravite čuvaju se pod **Spremljene ploče**, pa ih možete ponovno dodati nakon zatvaranja.

## Upravljanje letom

**Upravljanje letom** gotova je ploča s uobičajenim gumbima za let: Pauziraj, Visina, Brzina i vlastiti gumbi. Dobro je mjesto za početak prije nego što izradite vlastitu upravljačku ploču.

Source: https://docs.uavmatrix.com/hr/mavcraft/gadgets/
