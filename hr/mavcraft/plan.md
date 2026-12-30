# Prikaz Plan

> Izradite misiju u prikazu Plan u MavCraft GCS-u, zapišite je u vozilo, pokrenite ili nastavite, provjerite statistiku, dodajte mapiranja i ograde te unaprijed spremite kartu za rad bez interneta.

U prikazu Plan izrađujete misiju: putne točke, polijetanje, slijetanje i povratak koje vozilo leti. Otvorite ga gumbom **Plan** u lijevoj traci.

> **Softver u alfa fazi**
>
> MavCraft GCS je u alfa fazi. Provjerite svaku misiju na karti i na popisu prije nego što je zapišete, i prvo je isprobajte u simulatoru.

## Pregled

![Prikaz Plan: karta na vrhu s misijom od šest stavki nacrtanom preko satelitskih snimki Mestije, Gruzija, i popis misije u panelu ispod, sa gumbom Zapiši i karticama Misija, Geoograda i Rally na alatnoj traci](https://docs.uavmatrix.com/img/mavcraft/plan-overview.webp)

Karta ispunjava vrh zaslona. **Popis misije** ide uz dno: jedan red po stavci, s naredbom, njezinim parametrima, položajem, visinom i referencom visine te udaljenošću, nagibom, smjerom i procijenjenim vremenom od prethodne stavke. Prvi red, **Početni položaj**, uvijek je tu.

Možete planirati bez vozila. Dodajte, premještajte i spremajte putne točke bez ičega povezanog. **Čitaj** i **Zapiši** trebaju vozilo koje MavCraft može vidjeti, pa ostaju zasivljeni dok se jedno ne poveže. Plan koji ste promijenili pokazuje oznaku **Nespremljeno**.

## Izrada misije

- **Dodajte putnu točku:** kliknite kartu. Putna točka dolazi na kraj misije, na zadanu visinu i referencu visine postavljenu na alatnoj traci.
- **Dodajte ostale stavke:** koristite **+Polijetanje**, **+Putna točka**, **+Sleti** ili **+RTL** na alatnoj traci, ili gumb **+** na redu da dodate stavku iza njega.
- **Uredite red:** promijenite njegovu naredbu s popisa ili upišite vrijednosti u red.
- **Promijenite redoslijed:** povucite red za ručku na novo mjesto na popisu. Možete i odabrati red i koristiti strelice **Pomakni gore** i **Pomakni dolje**.
- **Izbrišite:** odaberite red i pritisnite **Delete**, ili upotrijebite gumb za brisanje na redu.

Početni položaj uvijek ostaje na prvom mjestu. Putna točka na 0° 0° nema položaj: MavCraft je tako označava, jer bi ArduPilot to shvatio kao „gdje je vozilo sada”. Kliknite oznaku tog reda, zatim je povucite na mjesto koje želite.

## Zapisivanje misije u vozilo

![Bliski prikaz redaka popisa misije, s oznakom Zapisano na vozilo 1, gumbima Čitaj i Zapiši iznad njih te stupcima Naredba, P1 do P4, Lat, Lon i Alt](https://docs.uavmatrix.com/img/mavcraft/plan-mission-list.webp)

Pritisnite **Zapiši** na alatnoj traci da pošaljete misiju povezanom vozilu. **Čitaj** radi obrnuto: učitava misiju vozila na kartu.

![Alatna traka prikaza Plan sa zelenom oznakom Zapisano na vozilo 1, 6 stavki, 19:16, te gumbima Čitaj i Zapiši, uz kartice Misija, Geoograda i Rally](https://docs.uavmatrix.com/img/mavcraft/plan-write-chip.webp)

Oznaka pored gumba pokazuje što vozilo ima:

- **Zapisivanje u vozilo, s trakom napretka:** stavke se šalju. Oznaka ih broji dok se šalju.
- **Zapisano na vozilo, s brojem stavki i vremenom:** vozilo ima ovaj plan.
- **Još nije na vozilu:** plan na ekranu promijenio se otkako je zapisan ili pročitan. Pritisnite **Zapiši** da ga pošaljete.
- **Ima drugi plan:** plan vozila zamijenjen je iz druge zemaljske stanice ili skripte. Pročitajte ga ili zapišite ovaj.
- **Nije zapisano, s razlogom:** vozilo je odbilo stavku. Razlog kaže što nije u redu, na primjer „neispravna stavka” ili „njegova referenca visine nije podržana”. Kliknite poruku da odaberete stavku na koju se odnosi, promijenite je i ponovno zapišite.

## Pokretanje misije

Zapisanu misiju pokrenite iz odjeljka **Radnje** na bočnoj ploči **Vozilo** na prikazu Let. Pokreni misiju traži potvrdu prije nego što se pokrene. **Armiraj i pokreni misiju** prvo armira vozilo ako nije armirano.

- **Nastavi misiju:** ako je vozilo stalo na pola puta, na primjer nakon RTL-a ili slijetanja, kartica **Nastavi misiju** na prikazu Let nudi nastavak od putne točke koju odaberete. Pomičite putnu točku strelicama, zatim nastavite. Ako još nijedna putna točka nije dosegnuta, kartica kaže da će misija početi od početka.
- **Prekini slijetanje:** dok je vozilo armirano, u AUTO načinu i dok leti stavku slijetanja, pojavljuje se **Prekini slijetanje**. Vozilo se penje na visinu prekida slijetanja i ponovno leti slijetanje. Namijenjeno je samo za ArduPlane i QuadPlane.
- **Promijenite brzinu:** prikaz Let može mijenjati brzinu krstarenja u letu. ArduPlane je prihvaća u načinima AUTO, GUIDED ili AVOID_ADSB. Multikopter je prihvaća u načinima AUTO, GUIDED, RTL, FOLLOW ili AVOID_ADSB. Povećanje od 5 m/s ili više traži potvrdu.
- **Kruži ovdje:** desnom tipkom miša kliknite točku na karti i odaberite **Kruži ovdje…** da postavite polumjer, smjer, brzinu i visinu. Potrebno je vozilo koje leti i može kružiti.

## Statistika misije

Broj stavki na kraju alatne trake otvara panel statistike misije (njegov opis glasi „Prikaži statistiku misije”). Izračunava što misija zahtijeva prije nego što njome poletite.

![Grupa Vrijeme leta u panelu statistike misije: ukupno 12:23, krstarenje 11:18, penjanje 0:12, spuštanje 0:53, zadržavanja i kašnjenja 0:00 te povratak na početni položaj 0:00](https://docs.uavmatrix.com/img/mavcraft/plan-stats-flight-time.webp)

- **Vrijeme leta:** ukupno i koliko od toga otpada na krstarenje, penjanje, spuštanje, zadržavanja i kašnjenja te povratak na početni položaj.
- **Ruta:** udaljenost, koliko se od nje leti prema početnom položaju, najudaljenija točka od početnog položaja te visina iznad početnog položaja i iznad tla.
- **Baterija:** potrošeni naboj i što ostaje pri slijetanju. Za to treba kapacitet baterije postavljen u **Konfiguracija › Baterija**. Prosječna struja dolazi iz letova ovog vozila duljih od minute, ili je možete sami upisati.
- **Ostalo:** broj stavki fotografiranja, kako misija završava te brzine penjanja i spuštanja.

Visine iznad tla trebaju nadmorsku visinu terena, koja se postavlja pod **Postavke karte**. Bez nje MavCraft visine terena računa kao visine iznad početnog položaja.

## Mapiranje, geoograda i rally

- **+Mapiranje:** dodaje uzorak mapiranja. **Mreža** leti linijama naprijed i natrag preko područja. **Koridor** leti linijama uz cestu, rijeku ili dalekovod. **Građevina** leti krugovima oko zgrade ili tornja, sloj po sloj. Vrsta vozila koja ne može letjeti misijama mapiranja prikazuje ove opcije kao nedostupne.
- **Geoograda:** kartica **Geoograda** crta područja i krugove ostanka i zabrane. Područja ostanka su područja unutar kojih vozilo mora ostati. Područja zabrane su područja u koja ne smije ući. Što vozilo radi na ogradi postavite u bočnoj ploči **Sigurnost**. Pogledajte [Bočne ploče postavki](https://docs.uavmatrix.com/hr/mavcraft/settings/).
- **Rally:** kartica **Rally** dodaje pričuvne točke. Kliknite kartu da postavite svaku.

![Kartica Geoograda na alatnoj traci prikaza Plan, s gumbima Čitaj i Zapiši, četiri gumba Područje ostanka, Krug ostanka, Područje zabrane i Krug zabrane te porukom da zone još nisu postavljene](https://docs.uavmatrix.com/img/mavcraft/plan-fence-tab.webp)

Kartice Geoograda i Rally imaju vlastite gumbe **Čitaj**, **Zapiši**, **Učitaj** i **Spremi**.

## Spremanje misije za rad bez interneta

**Spremi misiju za rad bez interneta** (ikona oblaka na alatnoj traci) preuzima pločice karte i teren oko misije, pa je možete letjeti bez interneta. Točkica na gumbu pokazuje je li područje spremljeno (zeleno) ili djelomično spremljeno (žuto). Stavka provjere prije leta za rad bez interneta, pod **Plan › Spremi misiju za rad bez interneta**, navodi što nedostaje.

Source: https://docs.uavmatrix.com/hr/mavcraft/plan/
