# Flota

> Koristite panel Flota u prikazu Let u MavCraft GCS-u da birate, komandujete i letite sa više dronova, predvodite formaciju i pošaljete jedan plan floti.

MavCraft GCS je u alfa fazi. Očekujte greške i pažljivo testirajte svaki novi tok rada pre nego što se oslonite na njega.

Panel **Flota** prikazuje svako vozilo koje ste uparili sa MavCraft GCS-om. Izaberite jedno ili više vozila u njemu, pa im pošaljite komande, letite u formaciji ili im dodelite isti plan.

## Panel Flota

![Panel Flota u prikazu Let sa četiri vozila: Kopter 1 je aktivan i armovan na 42 m sa 76 odsto baterije; Kopter 2 je takođe armovan i izabran; Kopter 3 je disarmovan u režimu Loiter sa upozorenjem za bateriju; Kopter 4 je armovan sa zastarelom vezom. Traka komandi je na dnu panela](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Svaki red prikazuje jedno vozilo:

- Naziv, sa oznakom **Aktivno** i krunom na aktivnom vozilu.
- Režim leta, visina iznad početnog položaja i razdaljina do početnog položaja, ili upozorenje, na primer *Baterija je na 31%*.
- **Armovano** ili **Disarmovano**, nivo baterije i tačkica za vezu: zelena kada su podaci sveži, žuta kada su zastareli, crvena kada je veza izgubljena.

Zaglavlje panela pokazuje koliko je vozila izabrano od ukupnog broja.

## Izbor i postavljanje aktivnog vozila

- Kliknite red da izaberete vozilo. Shift-klik ili Ctrl-klik dodaje vozilo u izbor.
- Dvaput kliknite red ili pritisnite Enter na njemu da to vozilo postane **aktivno**. HUD, Konfiguracija i Parametri prate aktivno vozilo, osim ako HUD ne zadržite na jednom vozilu pomoću **Zadrži HUD na ovom vozilu**.
- **Izaberi sve** bira svako vozilo. **Obriši** prazni izbor.
- Kada je izabrano dva ili više vozila, **Sačuvaj kao grupu** daje naziv izboru. Sačuvane grupe se pojavljuju kao čipovi iznad redova: kliknite čip da izaberete njegove članove, a dugmetom za brisanje uklonite grupu.
- Kliknite desnim tasterom na red da otvorite njegov meni.

![Meni desnim klikom za Kopter 2 u panelu Flota: Prikaži na mapi, Postavi kao aktivno, Zadrži HUD na ovom vozilu, Prati me, Predvodi formaciju, Konfiguracija, Parametri, Video, Naziv i boja, Ikona vozila, Oznake vozila, Grupe, Režim, Povratak na polazište, Sleti, Zaustavi i zadrži, Prekini vezu i Odpari](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Meni ima ove radnje za jedno vozilo:

- **Prikaži na mapi** centrira mapu na vozilo i prati ga.
- **Postavi kao aktivno**, **Zadrži HUD na ovom vozilu**, **Konfiguracija**, **Parametri** i **Video**.
- **Prati me…** i **Predvodi formaciju**.
- **Naziv i boja**, **Ikona vozila**, **Oznake vozila** i **Grupe**.
- **Režim**, **Povratak na polazište**, **Sleti** i **Zaustavi i zadrži**, koje deluju samo na ovo vozilo.
- **Prekini vezu** prestaje da sluša vozilo, ali ga zadržava kao upareno. **Odpari** ga uklanja iz flote.

## Komande za izbor

Traka komandi na dnu panela šalje komande izabranim vozilima. Kada ništa nije izabrano, šalje celoj floti, a natpis to kaže (*Komanda, sva 4 vozila*).

![Traka komandi flote za dva izabrana vozila: dugmad Armuj, Poletanje, Misija, Režim, RTL, Sleti i Disarmuj u nizu; ispod njih dugme Formacija i crvena traka Zadrži da zaustaviš sve](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Dugmad su **Armuj**, **Poletanje**, **Misija**, **Režim**, **RTL**, **Sleti** i **Disarmuj**. **Režim** prikazuje režime leta koje svi ciljevi dele, pa one koje imaju samo neki od njih.

Svaka komanda otvara pregled pre nego što se išta pošalje. Pregled kaže šta se dešava sa svakim vozilom, na primer *Sleće ovde sa 40 m*, i navodi svako vozilo koje se preskače i zašto, na primer *Već disarmovano*. Visine možete da raspodelite, pa se svako vozilo penje za jedan korak više od prethodnog, i da podesite razmak pokretanja u sekundama, pa vozila kreću jedno za drugim. Prevucite da pošaljete.

**Zadrži da zaustaviš sve** zaustavlja svako armovano vozilo tamo gde je. Pritisnite i držite jednu sekundu.

## Letenje u formaciji

Formacija ima jednog vođu i pratioce. Vođa leti kao obično, a pratioci zadržavaju svoja mesta oko njega.

![Dijalog Leti u formaciji sa Kopterom 1 kao vođom, izabranim oblikom V, razmakom 15 m i visinskim slojevima 5 m. Kopter 2 je označen kao pratilac na sloju 1 i 5 m više; Kopter 3 je označen, ali ne leti; Kopter 4 nije označen. Klizač na dnu kaže Prevucite da pokrenete sa 1 pratiocem](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Da pokrenete formaciju:

1. Izaberite vozila, dva ili više, i izaberite **Formacija** u traci komandi. Ili kliknite desnim tasterom na vozilo i izaberite **Predvodi formaciju**.
2. Izaberite **Vođa**. Aktivno vozilo se prvo bira.
3. Izaberite oblik: V, Linija jedno pored drugog, Kolona, Ešelon desno, Ešelon levo, Romb, Kvadrat ili Krug.
4. Podesite **Razmak**, od 5 do 200 m između susednih mesta, i **Visinski slojevi**, od 0 do 20 m, da nijedna dva pratioca ne lete na istoj visini.
5. Štiklirajte pratioce. Pratilac mora da bude armovan i u letu, sa položajem, da bi se pridružio. Vozilo koje nije spremno kaže zašto, na primer *Ne leti*.
6. Prevucite da pokrenete.

Od tada pratioci prelaze u režim Guided i prate položaj i pravac vođe. Leti do, Misija, Zadrži, visina i brzina poslati grupi idu vođi, a pratioci ga prate. Povratak, sletanje i promene režima idu svakom vozilu. Pratilac napušta formaciju kada se promeni njegov režim ili mu pošaljete sopstvenu komandu. Avioni lete u tački ispred svog mesta i ubrzavaju ili usporavaju da bi je zadržali.

**Zaustavi** u traci formacije, u panelu Flota, završava formaciju, a pratioci zadržavaju mesto dok im ne pošaljete komandu. Ako se vođa izgubi ili disarmuje, svi pratioci zadržavaju položaj.

## Slanje jednog plana floti

Na prikazu Plan, dugme **Na flotu** na traci sa alatkama šalje jedan plan nekoliko vozila, svakom na sopstvenoj ruti. Potrebna su dva ili više vozila u floti.

![Traka sa alatkama prikaza Plan sa karticama Misija, Geoograda i Rally, dugmadima Pročitaj i Upiši, dugmetom Na flotu sa ikonom grupe i delimično vidljivim dugmetom Let](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Svako vozilo dobija sopstvenu kopiju plana. Vi birate kako se rute raspoređuju:

- **Jedno pored drugog** daje svakom vozilu ceo plan, pomeren u stranu u odnosu na sledeći, sa razmakom između ruta.
- **Podeljene linije** deli putne tačke, pa svako vozilo leti sopstveni niz survey linija.

Možete i da podesite korak visine između vozila, razmak pokretanja u sekundama i rastojanje na kojem rute moraju da ostanu razdvojene. Pre slanja, MavCraft proverava rute jednu u odnosu na drugu kroz vreme i upozorava ako se dva vozila približe na manje od tog rastojanja.

## Dodavanje drona

![Zaglavlje panela Flota: naslov Flota, brojač 2 od 4 izabrana, veze Obriši i Izaberi sve, dugme + Dodaj, i ikone za smanjivanje i otvaranje u prozoru](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Kliknite **+ Dodaj** u zaglavlju panela Flota da povežete još jedno vozilo uz već povezana. Upišite njegov Connect ID, UDP port, TCP adresu ili USB port. Isti obrazac otvara i **Dodaj vozilo** u panelu Veze.

Vozila koja MavCraft čuje preko veze, a koja nisu u floti, pojavljuju se pod **Viđeno novo vozilo**. Komande dobijaju samo vozila koja dodate. Vozilo koje deli sistemski ID sa drugim vozilom traži da mu dodelite novi ID.

## Smanjivanje i izvlačenje u poseban prozor

Zaglavlje panela Flota ima još dva dugmeta:

- **Smanji** premešta flotu u navigaciju.
- **Otvori flotu u sopstvenom prozoru** prikazuje panel u zasebnom prozoru. Izbor i podešavanja praćenja ostaju usklađeni između glavnog prozora i prozora Flota.

Za komande u letu koje deluju na izabrana vozila, pogledajte [Upravljanje letom](https://docs.uavmatrix.com/sr/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/sr/mavcraft/fleet/
