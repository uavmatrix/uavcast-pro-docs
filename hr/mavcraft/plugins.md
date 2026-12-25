# Dodaci

> Što je dodatak u MavCraft GCS-u i kako ga koristiti: instalacija iz registra, oznake službena, zajednica, provjereno i Neprovjereno, što dodatak dodaje (teme, HUD rasporedi, slojevi karte, provjere, Lua skripte, naredbe, zamijenjeni prikazi, upravljački programi za uređaje), oznaka Upravlja dronom i Pristup letu, dodaci s punim pristupom, traka sigurnosti i sigurno pokretanje.

Dodaci dodaju gadgete, teme, podatke o karti, naredbe, upravljačke programe za uređaje i druge značajke u MavCraft GCS, bez promjene same aplikacije. Instalirate ih na stranici **Dodaci**. Službeni dodaci UAVmatrixa, kao što je **Agent MCP** (vidi [Upravljanje agentom (MCP)](https://docs.uavmatrix.com/hr/mavcraft/plugins/agent-control/)), navedeni su pod **Od UAVmatrixa**.

## Vrste dodataka

Stranica dodatka kaže o kojoj je vrsti riječ.

| Vrsta | Što je | Što se izvodi |
| --- | --- | --- |
| **Samo podaci** (paket) | Boje tema, HUD rasporedi, slojevi karte, popisi provjera prije leta i Lua skripte za dron. | Ništa. MavCraft koristi same podatke. |
| **Gadgeti i stranice** (UI dodatak) | Mala web stranica: gadgeti, naredbe, stranica koja radi u pozadini ili stranica koja zamjenjuje ugrađeni prikaz. | Njezin kod radi u pješčaniku. Do MavCraft-a dolazi samo preko SDK-a. Vidi [Pješčanik](https://docs.uavmatrix.com/hr/mavcraft/plugins/#the-sandbox). |
| **Upravljački program za uređaj** | Čita uređaj, kao što su senzor udaljenosti ili senzor plina, na jednom priključku koji odaberete, i prikazuje njegove vrijednosti. | U pješčaniku unutar MavCraft-a, s ograničenim procesorom i memorijom. Dobiva samo taj priključak. Samo na desktopu. |
| **Program s punim pristupom** | Vlastiti program na vašem računalu, za stvari koje pješčanik ne može, kao što je softver proizvođača kamere ili radija. | Zaseban program s punim pravima vašeg korisničkog računa. Vidi [Potpuni pristup ovom računalu](https://docs.uavmatrix.com/hr/mavcraft/plugins/#full-access-to-this-computer). Samo na desktopu. |

## Instalacija dodatka

1. Iz lijeve trake otvorite stranicu **Dodaci**. Koristite čipove da prikažete samo **Paketi**, dodatke s oznakom **provjereno**, **Ažuriranja** ili dodatke koji **Rade s ovim dronom**.

2. Odaberite dodatak. Panel navodi što smije raditi, od najrizičnijeg prema najmanje rizičnom.

3. Kliknite **Instaliraj**. Dijalog traži da prihvatite svaku dozvolu koju dodatak navodi.

   - Dodaci zajednice traže da označite okvir s upozorenjem o rizicima.
   - Dodatak koji može upravljati dronom traži vlastitu oznaku. Vidi [Upravlja dronom](https://docs.uavmatrix.com/hr/mavcraft/plugins/#flies-the-drone).
   - Dodatak s punim pristupom traži da označite **Razumijem da ovaj program može sve što može moj korisnički račun**, pri svakoj instalaciji i svakom ažuriranju.

4. Koristite što dodaje s njegove stranice. Vidi [Što dodaje](https://docs.uavmatrix.com/hr/mavcraft/plugins/#what-it-adds).

Za upravljanje instaliranim dodacima otvorite **Aplikacija › Dodaci**. Tu možete uključiti ili isključiti dodatak, vratiti ga na prethodnu verziju, ukloniti ga ili odjednom isključiti **Svi dodaci isključeni**.

Ništa se ne instalira niti ažurira samo od sebe. Ažuriranje koje dodaje dozvolu ponovno pita. Ažuriranja čekaju dok su svi dronovi disarmirani.

## Što dodaje

Stranica dodatka ima popis **Što dodaje**. Svaka stavka ima gumb kojim se koristi, pa ne morate tražiti po aplikaciji. Gumbi rade dok je dodatak uključen.

| Stavka | Gumb | Što se događa |
| --- | --- | --- |
| Gadget | **Dodaj u Let** ili **Prikaži** | Dodaje gadget na prikaz Let ili prikazuje onaj koji je već tamo. |
| Boja teme | **Koristi** | Prebacuje aplikaciju na temu. Možete je odabrati i pod **Aplikacija › Izgled › Tema dodatka**. |
| HUD raspored | **Koristi na HUD-u** | Zamjenjuje vaš HUD raspored za taj tip vozila. **Vrati na zadano** u uređivaču HUD rasporeda vraća zadani. |
| Sloj karte | **Prikaži** ili **Sakrij** | Prikazuje sloj na svakoj karti. Slojeve dodataka nalazite i pod **Karta › Slojevi dodatka**. |
| Popis provjera prije leta | **Dodaj u provjeru prije leta** | Dodaje stavke na vaš popis provjere prije leta. Postaju vaše, pa ostaju ako uklonite dodatak. |
| Lua skripta | **Instaliraj na dron** | Kopira skriptu na kontroler leta (samo ArduPilot). Samo dok su svi dronovi disarmirani, nakon potvrde. |
| Naredba | **Pokreni** | Pokreće naredbu Ctrl+K. Vidi [Naredbe](https://docs.uavmatrix.com/hr/mavcraft/plugins/#commands). |
| Zamjenjuje prikaz | **Koristi umjesto Leta** (ili drugi prikaz) | Vidi [Prikazi koje prikazuje dodatak](https://docs.uavmatrix.com/hr/mavcraft/plugins/#views-shown-by-a-plugin). |
| Vrijednost | (nema) | Vrijednost s upravljačkog programa za uređaj. Vidi [Upravljački programi za uređaje](https://docs.uavmatrix.com/hr/mavcraft/plugins/#device-drivers). |

### Teme

Tema dodatka mijenja boje, a može mijenjati i fontove, veličine i oblike u cijeloj aplikaciji. Vrijedi samo dok je njezin dodatak uključen. U sigurnom pokretanju, kad je dodatak isključen i nakon **Svi dodaci isključeni**, aplikacija se vraća na svoj obični izgled.

Dok je tema dodatka uključena, [traka sigurnosti](https://docs.uavmatrix.com/hr/mavcraft/plugins/#the-safety-strip) prikazuje se na dnu prozora.

### Naredbe

Dodaci mogu dodati naredbe na tri mjesta:

- **Ctrl+K**, paleta naredbi;
- **izbornik desnim klikom na svakoj karti**, s mjestom na koje ste kliknuli;
- **izbornik vozila**, s tim vozilom.

Svaka naredba prikazuje se s imenom dodatka. Naredba ne može učiniti ništa što dodatak već ne može: svaki poziv koji napravi provjerava se prema njegovim dozvolama. Ako naredba treba gadget dodatka, a gadget nije prikazan, MavCraft vam kaže da prvo prikažete gadget.

Neki dodaci dok su uključeni pokreću stranicu bez prozora, pa njihove naredbe rade bez gadgeta. To je dozvola **Rad u pozadini**.

### Prijedlozi

Dodatak može predložiti promjene parametara ili misiju. Nikad ih sam ne upisuje. Dobivate karticu koja kaže što dodatak predlaže:

1. Pritisnite **Pregledaj**. Promjene idu u **Parametri**, ili misija u **Plan**, kao nespremljene izmjene označene imenom dodatka.
2. Pregledajte ih. Promijenite ih ili odbacite kako želite.
3. Tek kad pritisnete **Zapiši**, nešto se šalje dronu.

Pritisnite **Odbaci** da odbacite prijedlog.

### Prikazi koje prikazuje dodatak

Dodatak s dozvolom **Zamjena ugrađenih prikaza** može prikazati vlastitu stranicu umjesto Leta, Plana, Konfiguracije, Parametara ili Alata. Ništa se ne mijenja dok ne pritisnete **Koristi umjesto Leta** (ili prikaz koji dodatak navede) na stranici dodatka.

Prikaz tada na vrhu pokazuje traku: **Prikazuje** dodatak i **Koristi ugrađeni prikaz**. Jedan klik vas vraća, a MavCraft pamti vaš izbor za taj prikaz. [Traka sigurnosti](https://docs.uavmatrix.com/hr/mavcraft/plugins/#the-safety-strip) ostaje na dnu. Ništa se ne zamjenjuje u sigurnom pokretanju ni dok je dodatak isključen.

### Upravljački programi za uređaje

Upravljački program čita uređaj na serijskom priključku ovog računala, UDP utičnici ili TCP vezi. Na stranici dodatka, pod **Priključak uređaja**:

1. Odaberite priključak (i brzinu za serijski priključak) ili upišite adresu uređaja.
2. Pritisnite **Pokreni**.

Stranica prikazuje radi li, koliko vrijednosti u sekundi čita, njegove vrijednosti i posljednju grešku. Brojčane vrijednosti prikazuju se i pod **Status**, u **Vrijednosti dodataka**, u biraču vrijednosti gadgeta (Brze vrijednosti, brojčanici, trake) i u pravilima upozorenja, s imenom poput „Udaljenost (Linijski senzor)”.

Upravljački program ne može preuzeti serijski priključak koji koristi veza s dronom. Ako ne uspije, pokušava ponovno tri puta, a zatim ostaje zaustavljen dok ne pritisnete **Pokreni**. Upravljački programi rade samo na desktop računalima.

## Oznake

Svaki dodatak nosi jednu od ovih oznaka.

| Oznaka | Značenje |
| --- | --- |
| **službena** | Izradio UAVmatrix. |
| **zajednica** | Napravio netko drugi i uvrstio ga u registar putem pull requesta. UAVmatrix ga nije u potpunosti testirao. Njegov instalacijski program traži da označite okvir o rizicima. Prvo ga isprobajte u simulatoru. |
| **provjereno** | Dodatak zajednice čiju je trenutnu verziju pročitao održavatelj. To nije jamstvo da je siguran za let. |
| **Neprovjereno** | Učitan iz mape na vašem računalu, a ne iz registra. Vidi [Neprovjereni dodaci](https://docs.uavmatrix.com/hr/mavcraft/plugins/#unverified-plugins). |

Dvije crvene oznake upozoravaju što dodatak može raditi:

- **Upravlja dronom**: može slati naredbe za let. Vidi [Upravlja dronom](https://docs.uavmatrix.com/hr/mavcraft/plugins/#flies-the-drone).
- **Potpuni pristup ovom računalu**: pokreće vlastiti program. Vidi [Potpuni pristup ovom računalu](https://docs.uavmatrix.com/hr/mavcraft/plugins/#full-access-to-this-computer).

## Dozvole

Dijalog za instalaciju navodi svaku dozvolu prije nego što pristanete. Ažuriranje koje dodaje dozvolu pita ponovno.

| Dozvola | U dijalogu | Što dodatku omogućuje | Rizik |
| --- | --- | --- | --- |
| `telemetry.read` | Čitanje telemetrije | Čita položaj, visinu, brzinu, bateriju i način vaših dronova te vrijednosti pokrenutih upravljačkih programa. | Nisko |
| `gadget` | Dodavanje gadgeta | Dodaje gadgete u prikaz Let i čuva njihove postavke uz vaš raspored. | Nisko |
| `notify` | Prikaz poruka | Prikazuje kratke iskakajuće poruke s njegovim imenom, najviše 6 u minuti. | Nisko |
| `storage` | Čuvanje vlastitih postavki | Čuva mali spremnik na ovom računalu, do 256 KB. | Nisko |
| `net` | Pristup internetu | Dohvaća https adrese, samo na hostovima koje navodi. Paket ga koristi za pločice karte. | Srednje |
| `service` | Rad u pozadini | Pokreće stranicu bez prozora dok je dodatak uključen. | Srednje |
| `params.propose` | Predlaganje promjena parametara | Čita parametre drona i predlaže nove vrijednosti. Ništa se ne upisuje dok ne pritisnete Zapiši. | Srednje |
| `mission.propose` | Predlaganje misija | Čita plan i predlaže misiju. Ništa se ne šalje dok ne pritisnete Zapiši. | Srednje |
| `ui.replace` | Zamjena ugrađenih prikaza | Prikazuje vlastitu stranicu umjesto ugrađenog prikaza, tek kad to uključite. | Srednje |
| `local.server` | Slušanje na ovom računalu | Sluša na 127.0.0.1, samo za programe na ovom računalu. Agent MCP to koristi. | Srednje |
| `device.port` | Korištenje priključka uređaja | Čita i piše na jedan priključak koji odaberete na njegovoj stranici. Bez dronova, datoteka ili interneta. Samo upravljački programi. | Visoko |
| `vehicle.scripts` | Stavljanje Lua skripti na dron | Nudi Lua skripte koje možete instalirati na kontroler leta, samo kad pritisnete Instaliraj dok su svi dronovi disarmirani. | Visoko |
| `flight.command` | Upravlja dronom | Šalje naredbe za let kroz kontrolu naredbi, samo dronovima koje dopustite. Prikazuje se s crvenom oznakom **Upravlja dronom**. | Visoko |
| `system.full` | Potpuni pristup ovom računalu | Pokreće vlastiti program s pravima vašeg korisničkog računa. MavCraft ne može ograničiti što radi. | Potpuno (iznad visokog) |

Nema dozvole za sirove MAVLink poruke, armiranje izvan kontrole naredbi, upisivanje parametara bez vas, veze ni datoteke. Priključak upravljačkog programa je onaj koji odaberete, nikad veza s dronom.

## Upravlja dronom

Dodatak s dozvolom `flight.command` nosi crvenu oznaku **Upravlja dronom** na svom popisu, u dijalogu za instalaciju i na popisu dodataka. Njegov dijalog za instalaciju traži dodatnu oznaku.

- **Samo kroz kontrolu naredbi.** Dodatak šalje tipizirane zahtjeve, kao što su polijetanje, odlazak do točke, kruženje, povratak ili slijetanje. MavCraft svaki provjerava prema tipu drona, njegovom stanju i vašim ograničenjima, a nadzornik prati posao. Dodatak nikad ne šalje naredbe izravno dronu.
- **Ništa ne leti dok to ne dopustite.** Instalacija ne daje nikakvo dopuštenje. Na stranici dodatka, pod **Pristup letu**, odaberite za svaki dron: **Ne (samo pregled)**, **Pitaj za svaki posao** (svaki posao čeka da ga odobrite na gornjoj traci) ili **Bez pitanja**. Odaberite **Ova sesija** ili **Uvijek**.
- **Zaustavite ga kad god želite.** **Opozovi** (za svaki dron ili **Opozovi sve**) odmah zaustavlja poslove dodatka, a dronovi drže položaj. **Zaustavi** na gornjoj traci ili na traci sigurnosti radi isto. Isključivanje, uklanjanje, ažuriranje dodatka i **Svi dodaci isključeni** također zaustavljaju njegove poslove.
- **Vi uvijek preuzimate.** Ako promijenite način, pomaknete palice ili pritisnete tipku Return, posao odmah pušta taj dron.
- **Samo simulatori.** U ovoj verziji svaki pravi dron se odbija, bez obzira na to što dopustite. Neprovjereni dodatak smije letjeti samo simulatorima.

Ograničenja kojih se dodatak mora držati, kao što su najveća visina i najveća udaljenost, ona su pod **Aplikacija › Dodaci › Ograničenja za dodatke koji lete**. Vrijede za svaki dodatak koji leti, uključujući Agent MCP. Svaki zahtjev, odbijanje i naredba upisuju se u `plugin-flight-audit.jsonl` u mapi zapisa.

Za Agent MCP vidi [Upravljanje agentom (MCP)](https://docs.uavmatrix.com/hr/mavcraft/plugins/agent-control/).

## Potpuni pristup ovom računalu

Program s punim pristupom pokreće vlastiti program na vašem računalu, s pravima vašeg korisničkog računa. Može čitati, mijenjati i slati vaše datoteke, koristiti mrežu i uređaje te raditi sve što vi možete. MavCraft ga ne može zatvoriti u pješčanik. Zato:

- nosi najveću crvenu oznaku, **Potpuni pristup ovom računalu**, na svojoj kartici, na svojoj stranici i u **Aplikacija › Dodaci**;
- dijalog za instalaciju traži da označite **Razumijem da ovaj program može sve što može moj korisnički račun**, pri svakoj instalaciji i svakom ažuriranju;
- u registru mora biti **otvorenog koda**, njegov program mora biti **izgrađen iz izvornog koda u registru**, a **svaka verzija mora biti pregledana** od održavatelja. MavCraft odbija instalirati onu koja nije pregledana;
- MavCraft prije svakog pokretanja provjerava da je program onaj koji je registar potpisao. Ako je promijenjen, ne pokreće se.

Njegove naredbe za let i dalje idu samo kroz kontrolu naredbi, do dronova koje dopustite.

Na stranici dodatka, pod **Program**, vidite radi li, koliko se puta ponovno pokrenuo nakon rušenja i njegov zapis. **Zaustavi** ga drži dok ne pritisnete **Pokreni**. Ako se sruši tri puta zaredom, ostaje zaustavljen dok ne pritisnete **Pokreni**.

Nikad ne radi u sigurnom pokretanju. **Svi dodaci isključeni**, isključivanje, uklanjanje, ažuriranje ili vraćanje na prethodnu verziju, blokada iz registra i zatvaranje MavCraft-a zaustavljaju njega i sve što je pokrenuo. Programi s punim pristupom rade samo na desktop računalima.

Instalirajte ga samo ako vjerujete njegovu autoru i trebate ono što radi.

## Traka sigurnosti

Dok je tema dodatka uključena, dok dodatak prikazuje prikaz ili dodatak leti, MavCraft na dnu prozora drži tanku traku. Nijedan dodatak ne može je prekriti ni promijeniti joj izgled. Prikazuje:

- koliko je dronova armirano;
- najnoviji kritični alarm ili failsafe;
- koji dodatak leti, s **Zaustavi**;
- **Koristi ugrađeni prikaz** kad dodatak prikazuje prikaz;
- **Svi dodaci isključeni**, što traži potvrdu na samoj traci.

## Potpisivanje i provjere

Dodaci iz registra provjeravaju se prije instalacije.

- **Potpisani popis.** Registar objavljuje svoj popis dodataka (`index.json`) s Ed25519 potpisom. MavCraft isporučuje javne ključeve registra. Popis koji nijedan od tih ključeva ne potvrđuje odbija se, uključujući i predmemoriranu kopiju.
- **Provjera paketa.** Preuzeti paket mora imati veličinu i SHA-256 hash koje navodi potpisani popis. Ako se ne podudaraju, MavCraft ga ne raspakira.
- **Provjera datoteka.** Potpisani popis također sadrži SHA-256 svake datoteke u paketu. Nakon raspakiranja ništa ne smije nedostajati, biti promijenjeno ili biti višak. Dodatak s punim pristupom ne može se instalirati bez ovog popisa.
- **Provjera manifesta.** `plugin.toml` iz paketa mora točno odgovarati potpisanom unosu, uključujući dozvole, hostove kojima smije pristupiti i gadgete.
- **Sigurno raspakiranje.** Datoteke se raspakiraju u novu mapu. Putanje koje bi izašle izvan te mape, kao i poveznice, odbijaju se.
- **Popis blokiranih.** Registar može blokirati dodatak. MavCraft ga tada isključuje: dodatak koji može letjeti odmah se zaustavlja, a ostali pri sljedećem disarmiranju. Blokirani dodatak ne može se ponovno uključiti.

Dodaci učitani iz mape nisu potpisani od strane registra, pa su uvijek **Neprovjereno**.

## Neprovjereni dodaci

Dodatak učitan iz mape na vašem računalu radi samo sa simulatorom, demom ili reprodukcijom zapisa. Da ga pustite s pravim dronovima, uključite **Neprovjereni dodaci na pravim dronovima** pod **Aplikacija › Dodaci**. Isključite ga kad vam više ne treba.

Dvije stvari se tim prekidačem nikad ne mijenjaju:

- Neprovjereni dodatak smije upravljati samo simulatorima.
- Program neprovjerenog dodatka s punim pristupom pokreće se samo kad uključite **Pokreni neprovjerene dodatke s punim pristupom** pod **Aplikacija › Dodaci**, i nikad dok je pravi dron spojen. Taj prekidač služi razvojnim programerima dodataka.

## Pješčanik

Kod dodatka ne radi u glavnom prozoru MavCraft-a.

- Stranica UI dodatka prikazuje se u pješčaničkom okviru. Nema kolačića, lokalne pohrane, pristupa unutarnjim dijelovima aplikacije ni prozoru MavCraft-a.
- Može učitati samo svoje datoteke. Ne može sam otvarati mrežne veze ni okvire.
- Svaki poziv MavCraft-u prolazi kroz posrednika, koji ga provjerava prema dozvolama koje ste prihvatili. Dodatak koji je isključen ne dobiva ništa.
- Mrežni pristup ide samo kroz MavCraft, samo na hostove koje dodatak navodi, preko https-a.
- Upravljački program za uređaj radi u interpreteru unutar MavCraft-a, s ograničenjima procesora i memorije. Dobiva samo svoj priključak.

## Sigurno pokretanje

Da pokrenete MavCraft sa svim isključenim dodacima, pokrenite ga s opcijom `--no-plugins`. Također možete pritisnuti **Aplikacija › Dodaci › Svi dodaci isključeni** dok MavCraft radi. Ništa se ne pokreće dok ponovno ne uključite dodatke: nema gadgeta, tema, zamijenjenih prikaza, upravljačkih programa, programa ni poslova leta. Stranica Dodaci prikazuje obavijest kad je MavCraft pokrenut u sigurnom načinu.

## Dobre navike

- Instalirajte samo ono što trebate i pročitajte dozvole prije nego pristanete.
- Kad imate izbor, radije uzmite paket ili provjereni dodatak.
- Dodatak zajednice ili neprovjereni dodatak prvo isprobajte u simulatoru ili demu.
- Držite **Neprovjereni dodaci na pravim dronovima** i **Pokreni neprovjerene dodatke s punim pristupom** isključeno, osim ako za to imate razlog.
- Štetan dodatak prijavite [registru dodataka](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Primjeri dodataka

[Registar dodataka](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) ima primjer svake vrste. Učitajte jedan s **Dodaci › Učitaj iz mape…** da vidite što radi.

| Primjer | Prikazuje |
| --- | --- |
| Praćenje kiše | Gadget s prognozom kiše i upozorenjem. Vidi [Praćenje kiše](https://docs.uavmatrix.com/hr/mavcraft/plugins/rain-watch/). |
| Paket za teren | Temu, HUD raspored, slojeve karte, popis provjera i Lua skriptu. |
| Brze naredbe | Naredbe u Ctrl+K i izbornicima karte i vozila, s prijedlozima parametara i misija. |
| Jednostavna kabina | Kabinu s velikim brojevima koju možete koristiti umjesto prikaza Let. |
| Kruženje ovdje | Dodatak koji leti: kruži simulatorom oko mjesta na kojem je. |
| Linijski senzor | Upravljački program za serijski senzor udaljenosti. |
| Hello (pun pristup) | Program s punim pristupom koji prikazuje iskačuću poruku kad dron poraste iznad 10 m. |

## Stranice u ovom odjeljku

- [Upravljanje agentom (MCP)](https://docs.uavmatrix.com/hr/mavcraft/plugins/agent-control/): dodatak Agent MCP, koji omogućuje AI agentima da lete simulatorima.
- [Praćenje kiše](https://docs.uavmatrix.com/hr/mavcraft/plugins/rain-watch/): službeni primjer dodatka.
- [Izrada dodatka](https://docs.uavmatrix.com/hr/mavcraft/plugins/developers/): kako napisati dodatak svake vrste, testirati ga i uvrstiti u registar.

Source: https://docs.uavmatrix.com/hr/mavcraft/plugins/
