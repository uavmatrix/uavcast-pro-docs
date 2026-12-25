# Gadžeti

> Dodajte gadžete na prikaz Let u MavCraft GCS-u, koristite brze vrednosti, menjajte izgled gadžeta i napravite upravljački panel sa sopstvenim dugmadima.

Gadžeti su instrumenti koje stavljate na prikaz Let: brojčanik, broj, traku, grafik, skup brzih vrednosti ili upravljački panel sa sopstvenim dugmadima. Svaki gadžet možete da pomerate, menjate mu veličinu, zaključate ili izvučete u poseban prozor.

## Dodavanje gadžeta

![Meni Gadžet: gotovi paneli, kao što su Upravljački panel i Baterija, Sačuvani paneli i Kokpiti, lista Predloženo sa vrstama vrednosti i obrazac Prilagođeno sa vrstama Brojčanik, Broj, Traka i Grafik](https://docs.uavmatrix.com/img/mavcraft/gadget-add.webp)

1. Kliknite **Gadžet** u gornjem desnom uglu prikaza Let.

2. Izaberite iz menija:

   - **Upravljački panel**, **Upravljanje letom**, **Upravljanje teretom**, **Blizina** i **Baterija** su gotovi paneli.
   - **Sačuvani paneli** i **Kokpiti** sadrže panele i kokpite koje ste ranije sačuvali.
   - **Predloženo** prikazuje česte vrednosti, kao što su Brzina kroz vazduh, Brzina nad tlom, Visina, brzina penjanja i napon baterije. Izaberite jednu da je dodate.
   - **Prilagođeno** dodaje bilo koju vrednost. Pretražite je, na primer `servo3` ili `ekf vel`, zatim izaberite vrstu: **Brojčanik**, **Broj**, **Traka** ili **Grafik**, i kliknite **Dodaj gadžet**.

Desnim klikom na gadžet otvorite njegov meni:

- **Izmeni…** menja šta prikazuje, njegov opseg i nivoe upozorenja.
- **Stil** i **Izgled…** menjaju kako izgleda (pogledajte dole).
- **Dupliraj**, **Zaključaj položaj**, **Otvori u sopstvenom prozoru** i **Ukloni**.

Prevucite gadžet da ga pomerite. Zaključani gadžet ne može da se pomera dok ga ne otključate.

## Brze vrednosti

**Brze vrednosti** je kratka lista vrednosti, po jedna u redu, koje sami birate. Koristite je da pratite nekoliko brojeva koji vam najviše znače.

- Dodajte vrednost pomoću **Dodaj vrednost…** ili je označite zvezdicom u panelu **Status**. Ako označite vrednost u panelu Status, ona se pojavljuje ovde.
- Uklonite vrednost pomoću **Ukloni vrednost**, a ceo gadžet pomoću **Ukloni gadžet**.
- Prazan gadžet kaže *Dodajte vrednost ili je označite zvezdicom u panelu Status*.

## Izgled

Kliknite desnim tasterom na gadžet i izaberite **Izgled…** da promenite njegov izgled. Panel ima ova podešavanja:

![Panel Izgled za brojčanik sa podešavanjima Pozadina, Tekst, Boja i Skala i dugmadima Vrati i Primeni na sve elemente na dnu](https://docs.uavmatrix.com/img/mavcraft/gadget-appearance.webp)

- **Pozadina:** neprozirnost, zamućenje, ivica i senka.
- **Tekst:** prikaz naziva, kontura teksta, svetlina naziva, svetlina vrednosti i veličina vrednosti.
- **Boja:** boja naglaska, izabrana od deset boja na panelu (narandžasta je boja teme).
- **Skala:** brojevi na skali, svetlina i veličina teksta na osama i traka.

Kliknite **Vrati** da se vratite na standardni izgled. Kliknite **Primeni na sve elemente** da svi gadžeti, i novi, dobiju ovaj izgled.

## Upravljački panel

![Gadžet upravljačkog panela sa podrazumevanim dugmadima: Povratak, Sleti, Zadrži, Pokreni misiju, Armuj i Disarmuj](https://docs.uavmatrix.com/img/mavcraft/gadget-control-panel.webp)

Upravljački panel je grupa dugmadi koja šalju komande vozilu. Koristite ga za radnje koje ponavljate: povratak, sletanje, zadržavanje, pokretanje misije, armovanje, promenu režima ili postavljanje izlaza.

### Dodavanje i uređivanje dugmadi

Kliknite desnim tasterom na panel i izaberite **Dodaj dugme**. Kliknite desnim tasterom na dugme da ga izmenite, duplirajte, pomerite ili uklonite. Svako dugme ima:

- **Radnja:** povratak, sletanje, zadržavanje, pokretanje misije, poletanje, armovanje, disarmovanje, režim leta, postavljanje servoa, relej, aux funkcija, snimanje fotografije ili promena brzine.
- **Natpis, ikona i boja**, i naslov panela.
- **Potvrda:** kako dugme traži potvrdu pre slanja. Izaberite **Odmah**, **2 klika** (kliknite, pa ponovo kliknite u roku od 3 sekunde), **Zadrži** (držite pritisnuto dok se dugme ne popuni) ili **Prevlačenje** (prevucite da pošaljete).

Neke radnje uvek traže potvrdu. Dok je vozilo armovano, dugme može da traži još jednu potvrdu.

Svako dugme pokazuje zašto je isključeno kada se ne može koristiti, na primer *Nijedno vozilo nije povezano*, *Vozilo nije armovano* ili *Ovo vozilo nema takvu komandu*.

### Dugmad i promena vozila

Dugme je podešeno za vozilo za koje je napravljeno. Ako izaberete drugi tip vozila, dugme prikazuje **Podesite za ..., a ne za ...** i čeka. Kliknite ga da ga ponovo dodelite, proverite podešavanja, pa pritisnite **Gotovo** da ga koristite na ovom vozilu.

Paneli koje napravite čuvaju se pod **Sačuvani paneli**, pa ih možete ponovo dodati i posle zatvaranja.

## Upravljanje letom

**Upravljanje letom** je gotov panel sa uobičajenim dugmadima za let: Pauziraj, Visina, Brzina i vaša sopstvena dugmad. Dobro je mesto za početak pre nego što napravite sopstveni upravljački panel.

Source: https://docs.uavmatrix.com/sr/mavcraft/gadgets/
