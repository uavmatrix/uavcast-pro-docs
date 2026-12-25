# Flota

> Koristite panel Flota na prikazu Let u MavCraft GCS-u za odabir, upravljanje i letenje s više dronova, vođenje formacije i slanje jednog plana cijeloj floti.

MavCraft GCS je u alfa fazi. Očekujte greške i svaki novi tijek rada pažljivo isprobajte prije nego što se na njega oslonite.

Panel **Flota** popisuje svako vozilo koje ste uparili s MavCraft GCS-om. Odaberite jedno ili više vozila u njemu, zatim im pošaljite naredbe, letite s njima u formaciji ili im dodijelite isti plan.

## Panel Flota

![Panel Flota na prikazu Let s četiri vozila: Copter 1 je aktivan i armiran na 42 m, s 76 % baterije; Copter 2 je također armiran i odabran; Copter 3 je disarmiran u Kruženju s upozorenjem o bateriji; Copter 4 je armiran sa zastarjelom vezom. Traka naredbi nalazi se pri dnu panela](https://docs.uavmatrix.com/img/mavcraft/fleet-panel.webp)

Svaki red prikazuje jedno vozilo:

- Njegov naziv, s oznakom **Aktivno** i krunom na aktivnom vozilu.
- Njegov način leta, visinu iznad početnog položaja i udaljenost do početnog položaja, ili upozorenje, na primjer *Baterija na 31 %*.
- **ARMIRANO** ili **Disarmirano**, razinu baterije i točkicu za vezu: zelena kad su podaci aktualni, žuta kad su zastarjeli, crvena kad je veza izgubljena.

Zaglavlje panela pokazuje koliko je vozila odabrano od ukupnog broja.

## Odabir i postavljanje aktivnog vozila

- Kliknite red da odaberete to vozilo. Shift + klik ili Ctrl + klik dodaje vozilo u odabir.
- Dvaput kliknite red ili pritisnite Enter na njemu da to vozilo postane **aktivno**. HUD, Konfiguracija i Parametri prate aktivno vozilo, osim ako HUD zadržite na jednom vozilu pomoću **Zadrži HUD na ovom vozilu**.
- **Odaberi sve** odabire svako vozilo. **Očisti** prazni odabir.
- Kad je odabrano dva ili više vozila, **Spremi kao grupu** daje odabiru naziv. Spremljene grupe pojavljuju se kao oznake iznad redova: kliknite oznaku da odaberete njezine članove, a njezinim gumbom za brisanje uklonite grupu.
- Desnom tipkom miša kliknite red da otvorite njegov izbornik.

![Izbornik desnim klikom za Copter 2 u panelu Flota: Prikaži na karti, Postavi kao aktivno, Zadrži HUD na ovom vozilu, Prati me, Vodi formaciju, Konfiguracija, Parametri, Video, Naziv i boja, Ikona vozila, Oznake vozila, Grupe, Način, Povratak na polazište, Sleti, Zaustavi i zadrži, Odspoji i Ukloni uparivanje](https://docs.uavmatrix.com/img/mavcraft/fleet-menu.webp)

Izbornik ima ove radnje za jedno vozilo:

- **Prikaži na karti** centrira kartu na vozilu i prati ga.
- **Postavi kao aktivno**, **Zadrži HUD na ovom vozilu**, **Konfiguracija**, **Parametri** i **Video**.
- **Prati me…** i **Vodi formaciju**.
- **Naziv i boja**, **Ikona vozila**, **Oznake vozila** i **Grupe**.
- **Način**, **Povratak na polazište**, **Sleti** i **Zaustavi i zadrži**, koji djeluju samo na ovo vozilo.
- **Odspoji** prestaje slušati vozilo, ali ga zadržava uparenim. **Ukloni uparivanje** uklanja ga iz flote.

## Naredbe za odabrana vozila

Traka naredbi pri dnu panela šalje naredbe odabranim vozilima. Ako ništa nije odabrano, šalje ih cijeloj floti, a oznaka to kaže (*Naredba, sva 4 vozila*).

![Traka naredbi flote za dva odabrana vozila: gumbi Armiraj, Polijetanje, Misija, Način, RTL, Sleti i Disarmiraj u nizu; ispod njih gumb Formacija i crvena traka Držite za zaustavljanje svih](https://docs.uavmatrix.com/img/mavcraft/fleet-command-bar.webp)

Gumbi su **Armiraj**, **Polijetanje**, **Misija**, **Način**, **RTL**, **Sleti** i **Disarmiraj**. **Način** navodi načine leta koje dijele sva odabrana vozila, pa zatim one koje imaju samo neka.

Svaka naredba prije slanja otvara pregled. Pregled kaže što se događa sa svakim vozilom, na primjer *Sleti ovdje s 40 m*, i navodi svako vozilo koje se preskače i zašto, na primjer *Već disarmirano*. Visine možete postupno razmaknuti tako da se svako vozilo penje za jedan korak više od prethodnog, a možete postaviti i razmak polaska u sekundama, tako da vozila kreću jedno za drugim. Prevucite za slanje.

**Držite za zaustavljanje svih** zaustavlja svako armirano vozilo na mjestu gdje se nalazi. Pritisnite i držite jednu sekundu.

## Let u formaciji

Formacija ima jednog vođu i krilna vozila. Vođa leti kao i obično, a krilna vozila zadržavaju svoja mjesta oko njega.

![Dijalog Let u formaciji: Copter 1 kao vođa, odabran oblik Vee, razmak 15 m i visinski slojevi 5 m. Copter 2 označen kao krilno vozilo na sloju 1 i 5 m više; Copter 3 označen, ali ne leti; Copter 4 nije označen. Klizač pri dnu glasi Prevucite za pokretanje s 1 krilnim vozilom](https://docs.uavmatrix.com/img/mavcraft/fleet-formation.webp)

Za pokretanje formacije:

1. Odaberite vozila, dva ili više, i na traci naredbi odaberite **Formacija**. Ili desnom tipkom miša kliknite vozilo i odaberite **Vodi formaciju**.
2. Odaberite **Vođa**. Aktivno vozilo bira se prvo.
3. Odaberite oblik: Vee, Linija jedno uz drugo, Kolona, Ešalon desno, Ešalon lijevo, Romb, Pravokutnik ili Krug.
4. Postavite **Razmak**, od 5 do 200 m između susjednih mjesta, i **Visinski slojevi**, od 0 do 20 m, tako da nijedna dva krilna vozila ne lete na istoj visini.
5. Označite krilna vozila. Krilno vozilo mora biti armirano i u letu, s položajem, da se pridruži. Vozilo koje nije spremno kaže zašto, na primjer *Ne leti*.
6. Prevucite za pokretanje.

Od tada krilna vozila prelaze u Guided i prate položaj i smjer vođe. Leti na, Misija, Zadrži, visina i brzina poslani grupi idu vođi, a krilna vozila ga slijede. Povratak, Sleti i promjene načina idu svakom vozilu. Krilno vozilo napušta formaciju kad mu se promijeni način ili mu pošaljete vlastitu naredbu. Avioni lete u točki ispred svog mjesta i ubrzavaju ili usporavaju da je zadrže.

**Zaustavi** na traci formacije u panelu Flota završava formaciju, a krilna vozila zadržavaju se na mjestu dok im ne pošaljete naredbu. Ako se izgubi veza s vođom ili se vođa disarmira, svako krilno vozilo zadržava se na mjestu.

## Slanje jednog plana floti

U prikazu Plan gumb **Za flotu** na alatnoj traci šalje jedan plan većem broju vozila, svakom na vlastitoj ruti. Potrebna su dva ili više vozila u floti.

![Alatna traka prikaza Plan s karticama Misija, Geoograda i Rally, gumbima Čitaj i Zapiši, gumbom Za flotu s ikonom grupe i djelomično vidljivim gumbom Let](https://docs.uavmatrix.com/img/mavcraft/fleet-to-fleet.webp)

Svako vozilo dobiva vlastitu kopiju plana. Birate kako se rute raspodjeljuju:

- **Jedno uz drugo** daje svakom vozilu cijeli plan, pomaknut u stranu u odnosu na sljedeće, s razmakom između ruta.
- **Podijeljene linije** raspodjeljuje putne točke, pa svako vozilo leti vlastitim nizom linija mapiranja.

Možete postaviti i korak visine između vozila, razmak polaska u sekundama i udaljenost koju rute moraju zadržati. Prije nego što se išta pošalje, MavCraft provjerava rute jednu u odnosu na drugu kroz vrijeme i upozorava ako se dva vozila približe na manje od najmanje dopuštene udaljenosti.

## Dodavanje drona

![Zaglavlje panela Flota: naslov Flota, brojač 2 od 4 odabrana, poveznice Očisti i Odaberi sve, gumb + Dodaj te ikone za minimiziranje i otvaranje u vlastitom prozoru](https://docs.uavmatrix.com/img/mavcraft/fleet-add.webp)

Kliknite **+ Dodaj** u zaglavlju panela Flota da povežete još jedno vozilo uz ona koja su već povezana. Upišite njegov Connect ID, UDP port, TCP adresu ili USB port. Isti obrazac otvara **Dodaj vozilo** na bočnoj ploči Veze.

Vozila koja MavCraft čuje na vezi, a koja nisu u floti, pojavljuju se pod **Viđeno novo vozilo**. Naredbe dobivaju samo vozila koja dodate. Vozilo koje dijeli ID sustava s drugim vozilom traži da mu dodijelite novi ID.

## Minimiziranje i izdvajanje

Zaglavlje panela Flota ima i dva gumba:

- **Minimiziraj** premješta flotu u navigaciju.
- **Otvori flotu u vlastitom prozoru** prikazuje panel u zasebnom prozoru. Odabir i postavke praćenja ostaju usklađeni između glavnog prozora i prozora Flota.

Za upravljanje tijekom leta koje djeluje na odabrana vozila pogledajte [Upravljanje letom](https://docs.uavmatrix.com/hr/mavcraft/flight-controls/).

Source: https://docs.uavmatrix.com/hr/mavcraft/fleet/
