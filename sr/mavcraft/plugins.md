# Dodaci

> Šta je dodatak za MavCraft GCS i kako se koristi: instalacija iz registra, oznake Zvanični, Zajednica, Pregledan i Neproveren, šta dodatak dodaje (teme, rasporedi HUD-a, slojevi mape, kontrolne liste, Lua skripte, komande, zamenjeni prikazi, upravljači uređaja), predlozi parametara i misija, znak Leti dronom i Pristup letu, dodaci sa potpunim pristupom, traka bezbednosti, potpisivanje i bezbedno pokretanje.

Dodaci u MavCraft GCS-u dodaju gadžete, teme, podatke mape, komande, upravljače uređaja i druge funkcije, bez menjanja aplikacije. Instalirate ih sa stranice **Dodaci**. UAVmatrix-ovi sopstveni dodaci, kao što je **Agent MCP** (pogledajte [Kontrola agenata (MCP)](https://docs.uavmatrix.com/sr/mavcraft/plugins/agent-control/)), navedeni su pod **Od UAVmatrix**.

## Vrste dodataka

Stranica dodatka kaže kojoj vrsti pripada.

| Vrsta | Šta je | Šta radi |
| --- | --- | --- |
| **Samo podaci** (paket) | Teme boja, rasporedi HUD-a, slojevi mape, kontrolne liste pre leta i Lua skripte za dron. | Ništa. MavCraft koristi same podatke. |
| **Gadžeti i stranice** (UI dodatak) | Mala web stranica: gadžeti, komande, stranica koja radi u pozadini ili stranica koja zamenjuje ugrađeni prikaz. | Njen kod radi u peščaniku. Do MavCraft-a dolazi samo preko SDK-a. Pogledajte [Peščanik](https://docs.uavmatrix.com/sr/mavcraft/plugins/#the-sandbox). |
| **Upravljač uređaja** | Čita uređaj, na primer senzor za daljinu ili senzor gasa, na jednom portu koji izaberete, i prikazuje njegove vrednosti. | U peščaniku unutar MavCraft-a, sa ograničenim procesorom i memorijom. Dobija samo taj port. Samo na računaru. |
| **Program sa potpunim pristupom** | Sopstveni program na računaru, za stvari koje peščanik ne može, na primer softver proizvođača kamere ili radija. | Poseban program sa svim pravima vašeg korisničkog naloga. Pogledajte [Potpuni pristup ovom računaru](https://docs.uavmatrix.com/sr/mavcraft/plugins/#full-access-to-this-computer). Samo na računaru. |

## Instalacija dodatka

1. Otvorite **Dodaci** sa leve trake. Koristite čipove da prikažete samo **Paketi**, **Pregledani** dodaci, **Ažuriranja** ili dodatke koji **Rade sa ovim dronom**.

2. Izaberite dodatak. Panel navodi šta sme da radi, od najrizičnijeg ka manje rizičnom.

3. Kliknite **Instaliraj**. Dijalog traži da prihvatite svaku dozvolu koju dodatak navodi.

   - Dodaci iz zajednice traže da štiklirate polje za rizik.
   - Dodatak koji može da leti dronom traži svoje štiklirano polje. Pogledajte [Leti dronom](https://docs.uavmatrix.com/sr/mavcraft/plugins/#flies-the-drone).
   - Dodatak sa potpunim pristupom traži da štiklirate **Razumem da ovaj program može sve što može moj korisnički nalog**, pri svakoj instalaciji i svakom ažuriranju.

4. Koristite ono što dodatak dodaje, sa njegove stranice. Pogledajte [Šta dodaje](https://docs.uavmatrix.com/sr/mavcraft/plugins/#what-it-adds).

Instalirane dodatke upravljate u **Aplikacija › Dodaci**. Tu možete uključiti ili isključiti dodatak, vratiti ažuriranje na prethodnu verziju, ukloniti ga ili odjednom isključiti sve dodatke pomoću **Svi dodaci isključeni**.

Ništa se ne instalira ni ažurira samo od sebe. Ažuriranje koje dodaje dozvolu pita vas ponovo. Ažuriranja čekaju dok svi dronovi nisu disarmovani.

## Šta dodaje

Na stranici dodatka je spisak **Šta dodaje**. Svaka stavka ima dugme kojim se koristi, pa ne morate da tražite po aplikaciji. Dugmad rade dok je dodatak uključen.

| Stavka | Dugme | Šta se dešava |
| --- | --- | --- |
| Gadžet | **Dodaj u Let** ili **Prikaži** | Dodaje gadžet u prikaz Let, ili prikazuje onaj koji je već tu. |
| Tema boja | **Koristi** | Prebacuje aplikaciju na temu. Možete je izabrati i pod **Aplikacija › Izgled › Tema dodatka**. |
| Raspored HUD-a | **Koristi na HUD-u** | Zamenjuje vaš raspored HUD-a za taj tip vozila. **Vrati** u uređivaču rasporeda HUD-a vraća podrazumevani. |
| Sloj mape | **Prikaži** ili **Sakrij** | Prikazuje sloj na svakoj mapi. Slojeve dodatka nalazite i pod **Mapa › Slojevi dodatka**. |
| Kontrolna lista pre leta | **Dodaj u proveru pre leta** | Dodaje stavke na vašu kontrolnu listu pre leta. Stavke postaju vaše, pa ostaju i ako uklonite dodatak. |
| Lua skripta | **Instaliraj na dron** | Kopira skriptu na kontroler leta (samo ArduPilot). Samo dok su svi dronovi disarmovani, posle potvrde. |
| Komanda | **Pokreni** | Pokreće komandu iz Ctrl+K. Pogledajte [Komande](https://docs.uavmatrix.com/sr/mavcraft/plugins/#commands). |
| Zamenjuje prikaz | **Koristi umesto Let** (ili drugog prikaza) | Pogledajte [Prikazi koje prikazuje dodatak](https://docs.uavmatrix.com/sr/mavcraft/plugins/#views-shown-by-a-plugin). |
| Vrednost | (nema) | Vrednost sa upravljača uređaja. Pogledajte [Upravljači uređaja](https://docs.uavmatrix.com/sr/mavcraft/plugins/#device-drivers). |

### Teme

Tema dodatka menja boje, a može da menja i fontove, veličine i oblike u celoj aplikaciji. Važi samo dok je njen dodatak uključen. U bezbednom pokretanju, kad je dodatak isključen i posle **Svi dodaci isključeni**, aplikacija se vraća na svoj običan izgled.

Dok je tema dodatka uključena, na dnu prozora prikazuje se [traka bezbednosti](https://docs.uavmatrix.com/sr/mavcraft/plugins/#the-safety-strip).

### Komande

Dodaci mogu da dodaju komande na tri mesta:

- **Ctrl+K**, paleta komandi;
- **meni desnog klika na svakoj mapi**, sa mestom na koje ste kliknuli;
- **meni vozila**, sa tim vozilom.

Svaka komanda se prikazuje sa imenom dodatka. Komanda ne može ništa što dodatak već ne može: svaki poziv koji napravi proverava se prema njegovim dozvolama. Ako komanda treba gadžet dodatka, a nijedan nije prikazan, MavCraft vam kaže da prvo prikažete gadžet.

Neki dodaci dok su uključeni pokreću stranicu bez prozora, pa njihove komande rade bez gadžeta. To je dozvola **Rad u pozadini**.

### Predlozi

Dodatak može da predloži promene parametara ili misiju. Nikad ih sam ne upisuje. Dobijate karticu koja kaže šta dodatak predlaže:

1. Pritisnite **Pregled**. Promene idu u **Parametri**, ili misija u **Plan**, kao nesačuvane izmene obeležene imenom dodatka.
2. Pogledajte ih. Menjajte ih ili ih odbacite, kako hoćete.
3. Na dron šalje nešto samo vaše dugme **Upiši**.

Pritisnite **Odbaci** da odbacite predlog.

### Prikazi koje prikazuje dodatak

Dodatak sa dozvolom **Zamena ugrađenih prikaza** može da prikaže sopstvenu stranicu umesto Let, Plan, Podešavanje, Parametri ili Alati. Ništa se ne menja dok na stranici dodatka ne pritisnete **Koristi umesto Let** (ili prikaz koji navodi).

Prikaz tada na vrhu ima traku: **Prikazuje** dodatak i **Koristi ugrađeni prikaz**. Jedan klik vas vraća, a MavCraft pamti vaš izbor za taj prikaz. [Traka bezbednosti](https://docs.uavmatrix.com/sr/mavcraft/plugins/#the-safety-strip) ostaje na dnu. Ništa se ne zamenjuje u bezbednom pokretanju ili dok je dodatak isključen.

### Upravljači uređaja

Upravljač čita uređaj na serijskom portu ovog računara, UDP utičnici ili TCP vezi. Na stranici dodatka, pod **Port uređaja**:

1. Izaberite port (i brzinu, ako je serijski port), ili upišite adresu uređaja.
2. Pritisnite **Pokreni**.

Stranica pokazuje da li radi, koliko vrednosti u sekundi čita, njegove vrednosti i poslednju grešku. Brojčane vrednosti prikazuju se i u **Status** pod **Vrednosti dodatka**, u izboru vrednosti gadžeta (Brze vrednosti, brojčanici, trake) i u pravilima upozorenja, pod imenima kao „Distance (Line sensor)“.

Upravljač ne može da preuzme serijski port koji koristi veza sa dronom. Ako ne uspe, pokušaće još tri puta, pa ostaje zaustavljen dok ne pritisnete **Pokreni**. Upravljači rade samo na desktop računarima.

## Oznake

Svaki dodatak nosi jednu od ovih oznaka.

| Oznaka | Značenje |
| --- | --- |
| **Zvanični** | Pravi ga UAVmatrix. |
| **Zajednica** | Napravio ga je neko drugi, a u registar je unet pull zahtevom. UAVmatrix ga nije potpuno testirao. Instalacioni program traži da štiklirate polje za rizik. Prvo ga probajte u simulatoru. |
| **Pregledan** | Dodatak iz zajednice čiju je trenutnu verziju pregledao održavalac. To nije obećanje da je bezbedan za let. |
| **Neproveren** | Učitan iz fascikle na računaru, a ne iz registra. Pogledajte [Neproverene dodatke](https://docs.uavmatrix.com/sr/mavcraft/plugins/#unverified-plugins). |

Dve crvene oznake upozoravaju na to šta dodatak može da radi:

- **Leti dronom**: može da šalje komande za let. Pogledajte [Leti dronom](https://docs.uavmatrix.com/sr/mavcraft/plugins/#flies-the-drone).
- **Potpuni pristup ovom računaru**: pokreće sopstveni program. Pogledajte [Potpuni pristup](https://docs.uavmatrix.com/sr/mavcraft/plugins/#full-access-to-this-computer).

## Dozvole

Dijalog za instalaciju navodi svaku dozvolu pre nego što se saglasite. Ažuriranje koje doda dozvolu pita ponovo.

| Dozvola | U dijalogu | Šta dodatku omogućava | Rizik |
| --- | --- | --- | --- |
| `telemetry.read` | Čitanje telemetrije | Čita položaj, visinu, brzinu, bateriju i režim vaših dronova, i vrednosti pokrenutih upravljača uređaja. | Nizak |
| `gadget` | Dodavanje gadžeta | Dodaje gadžete u prikaz Let i čuva njihova podešavanja uz vaš raspored. | Nizak |
| `notify` | Prikazivanje poruka | Prikazuje kratke iskačuće poruke sa svojim imenom, najviše 6 u minuti. | Nizak |
| `storage` | Čuvanje sopstvenih podešavanja | Čuva malo skladište na ovom računaru, do 256 KB. | Nizak |
| `net` | Pristup internetu | Preuzima https adrese, samo sa hostova koje navodi. Paket ga koristi za pločice mape. | Srednji |
| `service` | Rad u pozadini | Pokreće stranicu bez prozora dok je dodatak uključen. | Srednji |
| `params.propose` | Predlaganje promena parametara | Čita parametre drona i predlaže nove vrednosti. Ništa se ne upisuje dok ne pritisnete Upiši. | Srednji |
| `mission.propose` | Predlaganje misija | Čita plan i predlaže misiju. Ništa se ne šalje dok ne pritisnete Upiši. | Srednji |
| `ui.replace` | Zamena ugrađenih prikaza | Prikazuje sopstvenu stranicu umesto ugrađenog prikaza, samo kad to uključite. | Srednji |
| `local.server` | Slušanje na ovom računaru | Sluša na 127.0.0.1, samo za programe na ovom računaru. Agent MCP ga koristi. | Srednji |
| `device.port` | Korišćenje porta uređaja | Čita i piše na jedan port koji izaberete na svojoj stranici. Bez dronova, datoteka i interneta. Samo upravljači. | Visok |
| `vehicle.scripts` | Lua skripte na dronu | Nudi Lua skripte koje možete instalirati na kontroler leta, samo kad pritisnete Instaliraj dok su svi dronovi disarmovani. | Visok |
| `flight.command` | Letenje dronom | Šalje komande za let kroz kontrolu komandi, samo na dronove koje dozvolite. Prikazuje se sa crvenom oznakom **Leti dronom**. | Visok |
| `system.full` | Potpuni pristup ovom računaru | Pokreće sopstveni program sa pravima vašeg korisničkog naloga. MavCraft ne može da ograniči šta radi. | Pun (iznad visokog) |

Ne postoji dozvola za sirove MAVLink poruke, armovanje van kontrole komandi, upisivanje parametara bez vas, veze ili datoteke. Port upravljača je onaj koji izaberete, nikad veza sa dronom.

## Leti dronom

Dodatak sa dozvolom `flight.command` nosi crveni znak **Leti dronom** na svom spisku, u dijalogu za instalaciju i na spisku dodataka. Njegov dijalog za instalaciju traži još jedno štiklirano polje.

- **Samo kroz kontrolu komandi.** Dodatak šalje tipizovane zahteve, kao što su poletanje, odlazak na tačku, kruženje, povratak ili sletanje. MavCraft proverava svaki zahtev prema tipu drona, njegovom stanju i vašim ograničenjima, a njegov nadzornik prati posao. Dodatak nikad ne šalje komande direktno dronu.
- **Ništa ne leti dok ne dozvolite.** Instalacija ne daje nikakvu dozvolu. Na stranici dodatka, pod **Pristup letu**, izaberite za svaki dron: **Ne (samo pregled)**, **Pitaj za svaki posao** (svaki posao čeka da ga odobrite u gornjoj traci) ili **Bez pitanja**. Izaberite **Ova sesija** ili **Uvek**.
- **Zaustavite ga kad god hoćete.** **Ukini** (za jedan dron, ili **Ukini sve**) odmah zaustavlja poslove dodatka, a dronovi zadržavaju položaj. **Zaustavi** u gornjoj traci ili na traci bezbednosti radi isto. Isključivanje dodatka, uklanjanje, ažuriranje i **Svi dodaci isključeni** takođe zaustavljaju njegove poslove.
- **Vi uvek preuzimate.** Ako promenite režim, pomerite stikove ili pritisnete Return, posao odmah pušta taj dron.
- **Samo simulatori.** U ovoj verziji se svaki pravi dron odbija, šta god da dozvolite. Neproveren dodatak sme da leti samo simulatorima.

Pod **Aplikacija › Dodaci › Ograničenja za dodatke koji lete** nalaze se ograničenja kojih se dodatak mora držati, na primer najveća visina i najveća udaljenost. Važe za svaki dodatak koji leti, uključujući Agent MCP. Svaki zahtev, odbijanje i komanda upisuju se u `plugin-flight-audit.jsonl` u fascikli za zapise.

Za Agent MCP pogledajte [Kontrola agenata (MCP)](https://docs.uavmatrix.com/sr/mavcraft/plugins/agent-control/).

## Potpuni pristup ovom računaru

Dodatak sa potpunim pristupom pokreće sopstveni program na računaru, sa pravima vašeg korisničkog naloga. Može da čita, menja i šalje vaše datoteke, koristi mrežu i uređaje i radi sve što možete i vi. MavCraft ga ne može staviti u peščanik. Zato:

- nosi najveću crvenu oznaku, **Potpuni pristup ovom računaru**, na svojoj kartici, stranici i u **Aplikacija › Dodaci**;
- dijalog za instalaciju traži da štiklirate **Razumem da ovaj program može sve što može moj korisnički nalog**, pri svakoj instalaciji i svakom ažuriranju;
- u registru mora biti **otvorenog koda**, registar pravi njegov program **iz izvornog koda**, a održavalac **pregleda svaku verziju**. MavCraft odbija da instalira onaj koji nije pregledan;
- MavCraft pre svakog pokretanja proverava da je program onaj koji je registar potpisao. Ako je promenjen, ne pokreće se.

Njegove komande za let i dalje idu samo kroz kontrolu komandi, na dronove koje dozvolite.

Na stranici dodatka, pod **Program**, vidite da li radi, koliko je puta ponovo pokrenut posle pada i njegov zapis. **Zaustavi** ga drži zaustavljenim dok ne pritisnete **Pokreni**. Ako tri puta zaredom padne, ostaje zaustavljen dok ne pritisnete **Pokreni**.

Nikad ne radi u bezbednom pokretanju. **Svi dodaci isključeni**, isključivanje, uklanjanje, ažuriranje ili vraćanje na prethodnu verziju, blokada iz registra i zatvaranje MavCraft-a zaustavljaju njega i sve što je pokrenuo. Dodaci sa potpunim pristupom rade samo na desktop računarima.

Instalirajte ga samo kad verujete autoru i kad vam treba ono što radi.

## Traka bezbednosti

Dok je tema dodatka uključena, prikaz prikazuje dodatak ili dodatak leti, MavCraft na dnu prozora drži tanku traku. Nijedan dodatak je ne može prekriti ni promeniti joj izgled. Ona prikazuje:

- koliko je dronova armovano;
- najnoviji kritični alarm ili failsafe;
- koji dodatak leti, sa **Zaustavi**;
- **Koristi ugrađeni prikaz** kad dodatak prikazuje prikaz;
- **Svi dodaci isključeni**, što traži potvrdu na samoj traci.

## Potpisivanje i provere

Dodaci iz registra proveravaju se pre instalacije.

- **Potpisani spisak.** Registar objavljuje spisak dodataka (`index.json`) sa Ed25519 potpisom. MavCraft ima javne ključeve registra. Spisak koji ni jedan od tih ključeva ne potvrđuje se odbija, uključujući i keširanu kopiju.
- **Provera paketa.** Preuzeti paket mora da se poklapa sa veličinom i SHA-256 heš vrednošću koju navodi potpisani spisak. Ako se ne poklapa, MavCraft ga ne raspakuje.
- **Provera datoteka.** Potpisani spisak sadrži i SHA-256 svake datoteke u paketu. Posle raspakivanja ništa ne sme da nedostaje, bude promenjeno ili dodato. Dodatak sa potpunim pristupom ne može da se instalira bez ovog spiska.
- **Provera manifesta.** `plugin.toml` paketa mora tačno da se poklapa sa potpisanim unosom, uključujući dozvole, hostove kojima sme da pristupi i gadžete.
- **Bezbedno raspakivanje.** Datoteke se raspakuju u novu fasciklu. Putanje koje bi izašle van te fascikle, kao i veze, se odbijaju.
- **Spisak blokiranih.** Registar može da blokira dodatak. MavCraft ga tada isključuje: dodatak koji može da leti zaustavlja se odmah, a ostali pri sledećem disarmovanju. Blokirani dodatak ne može ponovo da se uključi.

Dodaci učitani iz fascikle registar ne potpisuje, pa su uvek **Neprovereni**.

## Neprovereni dodaci

Dodatak učitan iz fascikle na računaru radi samo sa simulatorom, demo režimom ili reprodukcijom zapisa. Da bi radio sa pravim dronovima, uključite **Neprovereni dodaci na pravim dronovima** u **Aplikacija › Dodaci**. Kad vam više ne treba, ponovo ga isključite.

Ovim prekidačem se nikad ne menjaju dve stvari:

- Neproveren dodatak sme da leti samo simulatorima.
- Program neproverenog dodatka sa potpunim pristupom pokreće se samo kad uključite **Pokreni neproverene dodatke sa punim pristupom** u **Aplikacija › Dodaci**, i nikad dok je pravi dron povezan. Taj prekidač je za programere dodataka.

## Peščanik

Kod dodatka ne radi u glavnom prozoru MavCraft-a.

- Stranica UI dodatka prikazuje se u okviru u peščaniku. Nema kolačića, lokalnog skladišta, pristupa unutrašnjosti aplikacije ni pristupa prozoru MavCraft-a.
- Može da učita samo sopstvene datoteke. Ne može sam da otvara mrežne veze ni okvire.
- Svaki poziv ka MavCraft-u ide preko posrednika, koji ga proverava prema dozvolama na koje ste pristali. Dodatak koji je isključen ne dobija ništa.
- Pristup mreži ide samo preko MavCraft-a, samo do hostova koje dodatak navodi, preko https-a.
- Upravljač uređaja radi u interpreteru unutar MavCraft-a, uz ograničenja procesora i memorije. Dobija samo svoj port.

## Bezbedno pokretanje

Da biste pokrenuli MavCraft sa svim dodacima isključenim, pokrenite ga sa opcijom `--no-plugins`. Možete i da pritisnete **Aplikacija › Dodaci › Svi dodaci isključeni** dok MavCraft radi. Ništa ne radi dok ponovo ne uključite dodatke: nema gadžeta, tema, zamenjenih prikaza, upravljača, programa ni letačkih poslova. Stranica Dodaci prikazuje obaveštenje kad je MavCraft pokrenut u bezbednom režimu.

## Dobre navike

- Instalirajte samo ono što vam treba i pročitajte dozvole pre nego što se saglasite.
- Kad imate izbor, birajte paket ili pregledan dodatak.
- Najpre probajte dodatak iz zajednice ili neproveren dodatak u simulatoru ili demo režimu.
- Držite isključene **Neprovereni dodaci na pravim dronovima** i **Pokreni neproverene dodatke sa punim pristupom**, osim ako imate razlog da ih uključite.
- Štetan dodatak prijavite [registru dodataka](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Primeri dodataka

[Registar dodataka](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) ima primer svake vrste. Učitajte jedan pomoću **Dodaci › Učitaj iz fascikle…** da vidite šta radi.

| Primer | Prikazuje |
| --- | --- |
| Praćenje kiše | Gadžet sa prognozom kiše i upozorenjem. Pogledajte [Praćenje kiše](https://docs.uavmatrix.com/sr/mavcraft/plugins/rain-watch/). |
| Paket za teren | Temu, raspored HUD-a, slojeve mape, kontrolnu listu i Lua skriptu. |
| Brze komande | Komande u Ctrl+K i u menijima mape i vozila, sa predlozima parametara i misija. |
| Jednostavna kabina | Kabinu sa velikim brojevima koju možete koristiti umesto prikaza Let. |
| Kruži ovde | Dodatak koji leti: kruži simulatorom oko mesta na kom se nalazi. |
| Linijski senzor | Upravljač uređaja za serijski senzor rastojanja. |
| Zdravo (potpuni pristup) | Program sa potpunim pristupom koji prikazuje iskačuću poruku kad dron pređe 10 m visine. |

## Stranice u ovom odeljku

- [Kontrola agenata (MCP)](https://docs.uavmatrix.com/sr/mavcraft/plugins/agent-control/): dodatak Agent MCP, koji AI agentima omogućava da lete simulatorima.
- [Praćenje kiše](https://docs.uavmatrix.com/sr/mavcraft/plugins/rain-watch/): zvanični primer dodatka.
- [Napravite dodatak](https://docs.uavmatrix.com/sr/mavcraft/plugins/developers/): kako napisati dodatak svake vrste, testirati ga i upisati u registar.

Source: https://docs.uavmatrix.com/sr/mavcraft/plugins/
