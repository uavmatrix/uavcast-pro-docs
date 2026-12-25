# Prikaz Plan

> Napravite misiju u prikazu Plan u MavCraft GCS-u, upišite je u vozilo, pokrenite ili nastavite je, proverite statistiku, dodajte survey obrasce i geoograde i keširajte mapu za let van mreže.

Prikaz Plan je mesto gde pravite misiju: putne tačke, poletanje, sletanje i povratak koje vozilo leti. Otvorite ga dugmetom **Plan** u levoj traci.

> **Alfa softver**
>
> MavCraft GCS je u alfa fazi. Proverite svaku misiju na mapi i na listi pre nego što je upišete, i prvo je testirajte u simulatoru.

## Pregled

![Prikaz Plan: mapa na vrhu sa misijom od šest stavki nacrtanom preko satelitskog snimka Mestije, Gruzija, i lista misije u panelu ispod, sa dugmetom Upiši i karticama Misija, Geoograda i Rally na traci sa alatkama](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Mapa ispunjava gornji deo ekrana. **Lista misije** ide duž dna: jedan red po stavci, sa komandom, njenim parametrima, položajem, visinom i referencom visine, i razdaljinom, nagibom, smerom i procenjenim vremenom od prethodne stavke. Prvi red, **Početni položaj**, uvek je tu.

Možete da planirate i bez vozila. Dodajte, pomerajte i čuvajte putne tačke dok ništa nije povezano. **Pročitaj** i **Upiši** zahtevaju vozilo koje MavCraft vidi, pa su sivi dok se jedno ne poveže. Plan koji ste promenili prikazuje oznaku **Nije sačuvano**.

## Pravljenje misije

- **Dodajte putnu tačku:** kliknite na mapu. Putna tačka ide na kraj misije, na podrazumevanoj visini i referenci koja je podešena na traci sa alatkama.
- **Dodajte druge stavke:** koristite **+Poletanje**, **+Putna tačka**, **+Sletanje** ili **+RTL** na traci sa alatkama, ili dugme **+** na redu da dodate stavku iza njega.
- **Izmenite red:** promenite komandu iz liste ili upišite vrednosti u red.
- **Promenite redosled:** prevucite red za ručicu na novo mesto u listi. Možete i da izaberete red i koristite strelice **Pomeri gore** i **Pomeri dole**.
- **Izbrišite:** izaberite red i pritisnite **Delete**, ili koristite dugme za brisanje na redu.

Početni položaj uvek ostaje prvi. Putna tačka na 0° 0° nema položaj: MavCraft je tako i označava, jer bi je ArduPilot leteo kao „tamo gde je vozilo sada“. Kliknite oznaku tog reda, pa je prevucite na mesto koje želite.

## Upisivanje misije u vozilo

![Bliži prikaz redova liste misije, sa čipom Upisano u vozilo 1, dugmadima Pročitaj i Upiši iznad njih, i kolonama Komanda, P1 do P4, Lat, Lon i Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Pritisnite **Upiši** na traci sa alatkama da pošaljete misiju povezanom vozilu. **Pročitaj** radi suprotno: učitava misiju vozila na mapu.

![Traka sa alatkama prikaza Plan sa karticama Misija, Geoograda i Rally, zeleni čip sa tekstom Upisano u vozilo 1, 6 stavki, 19:16, i dugmadima Pročitaj i Upiši](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Čip pored dugmadi kaže šta vozilo ima:

- **Upisivanje u vozilo, sa trakom napretka:** stavke se šalju. Čip ih broji dok se šalju.
- **Upisano u vozilo, sa brojem stavki i vremenom:** vozilo ima ovaj plan.
- **Još nije u vozilu:** plan na ekranu se promenio od upisivanja ili čitanja. Pritisnite **Upiši** da ga pošaljete.
- **Ima drugi plan:** plan vozila je zamenjen iz druge zemaljske stanice ili skripte. Pročitajte ga, ili upišite ovaj.
- **Nije upisano, sa razlogom:** vozilo je odbilo stavku. Razlog kaže šta nije u redu, na primer „invalid item“ ili „its altitude frame is not supported“. Kliknite poruku da izaberete stavku na koju se odnosi, promenite je, pa ponovo upišite.

## Pokretanje misije

Pokrenite upisanu misiju iz odeljka **Radnje** u panelu **Vozilo** na prikazu Let. Pokretanje misije traži potvrdu pre nego što počne. **Armuj i pokreni misiju** prvo armuje vozilo ako nije armovano.

- **Nastavi misiju:** ako je vozilo stalo usred misije, na primer posle RTL-a ili sletanja, kartica **Nastavi misiju** na prikazu Let nudi da nastavi od putne tačke koju izaberete. Pomerajte putnu tačku strelicama, pa nastavite. Ako još nijedna putna tačka nije dostignuta, kartica kaže da će misija početi od početka.
- **Prekini sletanje:** dok je vozilo armovano, u režimu AUTO i leti stavku sletanja, pojavljuje se **Prekini sletanje**. Vozilo se penje na visinu za prekid sletanja i ponovo leti sletanje. Namenjeno je samo za ArduPlane i QuadPlane.
- **Promena brzine:** prikaz Let može da menja brzinu krstarenja u letu. ArduPlane je prihvata u režimima AUTO, GUIDED ili AVOID_ADSB. Copter je prihvata u režimima AUTO, GUIDED, RTL, FOLLOW ili AVOID_ADSB. Povećanje od 5 m/s ili više traži potvrdu.
- **Orbitiraj ovde:** kliknite desnim tasterom na tačku na mapi i izaberite **Orbitiraj ovde…** da podesite poluprečnik, smer, brzinu i visinu. Potrebno je vozilo u letu koje može da orbitira.

## Statistika misije

Broj stavki na kraju trake sa alatkama otvara panel sa statistikom misije (njegov opis glasi „Prikaži statistiku misije“). Panel izračunava šta misija zahteva pre leta.

![Grupa Vreme leta u panelu statistike misije: ukupno 12:23, krstarenje 11:18, penjanje 0:12, spuštanje 0:53, zadržavanja i kašnjenja 0:00 i povratak na početni položaj 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Vreme leta:** ukupno, i koliko od toga je krstarenje, penjanje, spuštanje, zadržavanja i kašnjenja, i povratak na početni položaj.
- **Ruta:** razdaljina, koliko se leti pri povratku na početni položaj, najudaljenija tačka od početnog položaja, i visina iznad početnog položaja i iznad tla.
- **Baterija:** utrošeno punjenje i koliko ostaje pri sletanju. Potrebno je da je kapacitet baterije podešen u **Konfiguracija › Baterija**. Prosečna struja dolazi iz letova ovog vozila dužih od minut, ili možete sami da upišete vrednost.
- **Ostalo:** broj stavki za fotografije, kako se misija završava, i brzine penjanja i spuštanja.

Visine iznad tla zahtevaju visinu terena, koja se podešava pod **Podešavanja mape**. Bez nje, MavCraft računa visine terena kao visine iznad početnog položaja.

## Survey, geoograda i rally

- **+Survey:** dodaje survey obrazac. **Mreža** leti linije napred-nazad preko oblasti. **Koridor** leti linije duž puta, reke ili dalekovoda. **Objekat** leti krugove oko zgrade ili tornja, sloj po sloj. Vrsta vozila koja ne može da leti survey misije prikazuje ove opcije kao nedostupne.
- **Geoograda:** kartica **Geoograda** crta oblasti i krugove za zadržavanje i za izbegavanje. Oblasti za zadržavanje su mesta na kojima vozilo mora da ostane. Oblasti za izbegavanje su mesta na koja ne sme da ide. Podesite šta vozilo radi na geoogradi u panelu **Bezbednost**. Pogledajte [Paneli za podešavanja](https://docs.uavmatrix.com/sr/mavcraft/settings/).
- **Rally:** kartica **Rally** dodaje rally tačke. Kliknite na mapu da postavite svaku.

![Kartica Geoograda na traci sa alatkama prikaza Plan, sa dugmadima Čitaj i Upiši, četiri dugmeta Oblast za zadržavanje, Krug za zadržavanje, Oblast za izbegavanje i Krug za izbegavanje, i porukom da zone još nisu postavljene](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Kartice Geoograda i Rally imaju sopstvena dugmad **Pročitaj**, **Upiši**, **Učitaj** i **Sačuvaj**.

## Keširanje ove misije za rad van mreže

**Keširaj ovu misiju** (ikona oblaka na traci sa alatkama) preuzima pločice mape i teren oko misije, da biste je leteli bez interneta. Tačkica na dugmetu pokazuje da li je oblast keširana (zelena) ili delimično keširana (žuta). Stavka za proveru pre leta van mreže, pod **Plan › Keširaj ovu misiju**, navodi šta nedostaje.

Source: https://docs.uavmatrix.com/sr/mavcraft/plan/
