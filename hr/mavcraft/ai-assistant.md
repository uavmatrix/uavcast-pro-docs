# AI asistent

> AI asistent u MavCraft GCS-u: kako radi, odgovori s poveznicama na prave stranice, dijagnoza armiranja i padova iz zapisa letova, parametri i načini leta, vlastiti API ključ i zašto nikad ne šalje ništa kontroleru leta.

AI asistent odgovara na pitanja o MavCraft GCS-u i o vašem vozilu jednostavnim jezikom. Pitajte „kako gumb na joysticku mogu postaviti da mijenja način leta?”, „postavi baud za serial0 na 57600”, „zašto se ne armira?”, „zašto je pao na zadnjem letu?” ili „isplaniraj mapiranje polja na karti na 60 m”. Asistent potraži odgovor, pročita zdravlje vozila i zapise letova, uputi vas na pravu stranicu gumbom, predloži promjenu ili pripremi nacrt misije.

Asistent je **isključen** prema zadanim postavkama. Vi ga uključujete, birate AI pružatelja i unosite vlastiti API ključ. Dok je isključen, ništa se ne šalje pružatelju.

> **Nikad ne šalje naredbe kontroleru leta**
>
> Asistent može samo čitati i predlagati. Predložena promjena parametra ulazi na stranicu Parametri kao nespremljena izmjena, a do vozila dolazi tek kad **vi** pritisnete **Zapiši** na toj stranici, isto kao i promjena koju ste sami upisali. Nacrt misije ulazi u prikaz Plan kao nespremljene izmjene i do vozila dolazi tek kad **vi** pritisnete **Zapiši** tamo. Asistent ne može armirati, mijenjati načine leta, pisati parametre, učitavati misije ni slati bilo koju drugu naredbu.

![Bočna ploča Asistent predlaže novu vrijednost SERIAL0_BAUD na prikazu Let](https://docs.uavmatrix.com/hr/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Uključivanje

1. Otvorite bočnu ploču **Asistent**: kartica s ikonom iskrice pri dnu desnog ruba prikaza Let. Dok ne spremite ključ, ploča se otvara na kartici **Postavke**. (**Aplikacija** › **AI asistent** ima gumb koji vas također tamo vodi.)

2. Odaberite **Pružatelj**:

   - **Anthropic** za Claude modele. Ključ napravite na [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** za GPT modele. Ključ napravite na [platform.openai.com](https://platform.openai.com/api-keys).
   - **Vlastiti poslužitelj** za bilo koji OpenAI-kompatibilni poslužitelj, kao što su Ollama, LM Studio ili vLLM, na vašem računalu ili u mreži.

3. Provjerite **Model**. MavCraft za svakog pružatelja unosi zadani model. Gumb **Testiraj vezu** učitava modele koje vaš ključ smije koristiti, pa iz popisa možete odabrati drugi.

4. Zalijepite svoj **API ključ** i pritisnite **Spremi ključ**. Spremanjem ključa uključuje se **Asistent**. Lokalnom poslužitelju često ključ nije potreban: postavite **Asistent** na **Uključeno** sami.

5. Za **Vlastiti poslužitelj** unesite **URL poslužitelja**, na primjer `http://localhost:11434/v1` za Ollamu.

6. Pritisnite **Testiraj vezu** da provjerite rade li ključ i URL.

Kad se ključ spremi, bočna ploča prelazi na karticu **Razgovor** i možete postaviti pitanje. Između kartica **Razgovor** i **Postavke** prebacujete se na vrhu ploče u bilo kojem trenutku. Pritisnite **Ctrl+K** (**Cmd+K** na macOS-u) i upišite „asistent” ili „API ključ” da je otvorite odakle god jeste.

![Kartica Postavke bočne ploče Asistent, s sigurnosnom napomenom na vrhu](https://docs.uavmatrix.com/hr/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Vaš API ključ

Ključ je vaš, a pružatelj naplaćuje ono što pitate. MavCraft ga sprema u sustavni privjesak ključeva: Windows Credential Manager, macOS Keychain ili Linux Secret Service. Ako privjesak nije dostupan, ključ se čuva samo do zatvaranja MavCrafta, a postavke to navode. Pritisnite **Ukloni ključ** (**×** pored njega) da ga izbrišete.

Ključ se šalje samo pružatelju kojeg ste odabrali i samo kad postavite pitanje.

## Postavljanje pitanja

Upišite u polje pri dnu ploče i pritisnite **Enter**. **Shift+Enter** dodaje novi red. Primjeri ispod praznog razgovora dobar su početak.

Dok radi, asistent traži podatke u MavCraftu: svaku stranicu, bočnu ploču, gadget i alat prikaza Plan te čemu svaki služi, vlastite načine leta vozila, nazive parametara i njihovu dokumentaciju, serijske portove, nedavne poruke vozila i gdje se nalazi svaka postavka. Ispod svakog odgovora **Pogledano** popisuje što je provjerio. Pritisnite **Zaustavi** za otkazivanje, a **Novi razgovor** za početak ispočetka.

Asistent odgovara na jeziku na kojem pišete. Poznaje nazive parametara za ArduPilot i PX4, uključujući one koje je ArduPilot 4.7 preimenovao, te parametre koje MavCraft poznaje na kontrolerima leta ACFLY.

### Kako napraviti...?

Pitajte gdje se nešto nalazi ili kako se nešto radi. Odgovor daje put i korake, na primjer **Konfiguracija › Radio › Joystick** s objašnjenjem kako gumbu dodijeliti radnju **Način**. Gumb ispod odgovora, na primjer **Otvori Konfiguracija › Radio › Joystick**, vas tamo odvodi.

### Načini leta

Načini se razlikuju među autopilotima: ArduPilot ima **Kruženje** i, na avionima, **Krstarenje**, dok PX4 i ACFLY imaju **Položaj**. Asistent čita popis načina leta vašeg vozila. Ako zatražite način koji vaše vozilo nema, na primjer Krstarenje na multikopteru, asistent to kaže i navede najbliži od svojih načina.

## Predložene promjene

Kad je odgovor promjena, asistent je prikazuje na kartici označenoj s **Predložena promjena · nije poslano**:

- parametar, njegovu trenutačnu vrijednost i predloženu, s objašnjenjem što znači svaka vrijednost
- mjernu jedinicu i **Potrebno ponovno pokretanje** kad vozilo novu vrijednost koristi tek nakon ponovnog pokretanja
- zašto predlaže promjenu
- upozorenja kad su važna: vozilo je armirano, vrijednost je rezultat kalibracije, port je USB port ili bi promjena isključila MAVLink na portu preko kojeg ste spojeni

MavCraft provjerava svaki prijedlog prije nego što prikaže karticu. Parametar mora postojati na vašem vozilu, ne smije biti samo za čitanje, a vrijednost mora biti u dopuštenom rasponu i među dopuštenim opcijama. Na primjer, ArduPilot nema brzinu prijenosa od 57000 baud, pa asistent predlaže 57600 (spremljeno kao `57`) i kaže zašto.

### Pregled i zapisivanje

Na kartici pritisnite **Pregledajte u Parametrima**. MavCraft otvara stranicu Parametri filtriranu na taj parametar, s predloženom vrijednošću kao nespremljenom izmjenom označenom s **od asistenta**.

![Stranica Parametri s predloženom vrijednošću kao nespremljenom izmjenom označenom s „od asistenta” i gumb Zapiši](https://docs.uavmatrix.com/hr/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Provjerite vrijednost, pa pritisnite **Zapiši** da je pošaljete vozilu. Umjesto toga pritisnite **×** u vrijednosti da je odbacite. Ništa se ne zapisuje dok ne pritisnete **Zapiši**. **Odbaci** na kartici zanemaruje prijedlog.

### Postavke MavCrafta

Neki zahtjevi odnose se na sam MavCraft, a ne na vozilo: „pomakni upozorenja na vrh prozora”, „prikaži visinu u stopama”, „satelitska karta”, „povećaj tekst”. Asistent poznaje postavke MavCrafta, njihove trenutačne vrijednosti i svaki izbor pod nazivom koji program prikazuje, i mijenja ih umjesto vas na ovom računalu:

- Svakodnevne postavke (položaj i veličina teksta skočnih prozora, mjerne jedinice, tema, jezik, veličina sučelja, karta, video, zadane vrijednosti za planiranje i tako dalje) mijenjaju se odmah. Kartica prikazuje **Promijenjeno**, s **Poništi** za vraćanje i **Prikaži** za otvaranje bočne ploče na toj postavci.
- Postavke koje određuju hoćete li vidjeti ili čuti upozorenje (glasovna upozorenja, zvučni signali upozorenja, koji se skočni prozori pojavljuju, razine upozorenja za bateriju i vezu) čekaju vašu potvrdu: kartica prikazuje **Primijeni**, i ništa se ne mijenja dok ga ne pritisnete. **Poništi** radi i tamo.

Postavke koje asistent ne može promijeniti, kao što su ključevi za karte ili adrese veza, dobiju gumb koji otvara bočnu ploču u kojoj postavka živi i pokazuje na nju. Nijedna od tih postavki ne dolazi do vozila.

## Dijagnoza problema

Pitajte asistenta što je pošlo po zlu, na primjer:

- „Zašto se ne armira?”
- „Zašto se srušio na zadnjem letu?”
- „Zašto je prešao u RTL?”
- „Je li vibracija na mom zadnjem letu prevelika?”
- „U Kruženju vozilo kruži u krug, što treba provjeriti?”

Odgovara na temelju dokaza, a ne pretpostavki. Navodi vremena, vrijednosti i poruke koje je pronašao, objašnjava što znače i predlaže sljedeći korak s gumbom koji vodi na pravu stranicu. Kad dokaza nema dovoljno, to kaže i navodi što treba provjeriti.

### Što pregledava

- **Zdravlje vozila:** iste provjere armiranja i senzora kao na popisu Preflight i u gornjoj traci, uz najnovije PreArm poruke, za svako povezano vozilo.
- **Zapisi letova:** datoteke `.bin` i `.ulg` na stranici **Zapisi** i zapis otvoren u **Pregled zapisa**. Prvo čita sažetak leta (načine, greške, failsafe, događaje, vibracije, bateriju, GPS, EKF, izlaze motora i kako je let završio), a zatim bolje pogleda trenutak koji je važan, na primjer zadnjih nekoliko sekundi prije rušenja. Zapis telemetrije `.tlog` sadrži samo ono što je poslano preko veze, pa može reći manje.
- **Zapisnik aplikacije:** nedavni zapisnik samog MavCrafta, za probleme s vezom, videom i povezivanjem.
- **Promijenjeni parametri:** parametri koji se razlikuju od zadanih vrijednosti, uz vrijednosti kalibracije odvojene.
- **Vodič za rješavanje problema** za česte probleme (armiranje, kompas, GPS, EKF, vibracije, rušenja, failsafe, baterija, napajanje, motori, podešavanje, radio, veza, video, misije), s parametrima i stranicama koje ih rješavaju.

Kako bi asistent pročitao zapis leta koji je još na vozilu, prvo ga preuzmite: otvorite **Zapisi**, zatim **Na vozilu**, i preuzmite let. Asistent čita zapise samo na ovom računalu.

Položaji iz zapisa (geografska širina i dužina) nikad se ne šalju pružatelju. Dobiva događaje, greške i očitanja poput visine, brzine, stava, vibracija i baterije.

## Nacrt misije

Zatražite putne točke ili mapiranje, na primjer:

- „Isplaniraj mapiranje polja na karti na 60 m”
- „Dodaj 6 putnih točaka u krugu od 40 m oko početnog položaja”
- „Leti koridorom uz ovu cestu, širokim 50 m”

Asistent ne vidi kartu. Misiju postavlja tamo gdje je karta prikaza Plan centrirana (ili oko početnog položaja, ili na koordinatama koje mu date), a mapiranja izrađuje istim alatom za mapiranje kao prikaz Plan. Kartica označena s **Nacrt misije · nije poslano** prikazuje broj redaka, udaljenost, vrijeme leta, visinu i fotografije te upozorava na zračni prostor u koji ruta ulazi ili na obližnje zračne luke, prema istoj provjeri kao u alatnoj traci prikaza Plan.

Pritisnite **Stavi u Plan**. Retci se pojavljuju u prikazu Plan kao nespremljene izmjene. Mapiranje se i dalje može uređivati: povucite njegove kutove na stvarno polje i pritisnite **Ažuriraj** na ploči mapiranja. Provjerite misiju, pa pritisnite **Zapiši** da je pošaljete vozilu.

## Što asistent smije čitati

Na kartici **Postavke** asistenta, pod **Što smije čitati**, birate što MavCraft smije dijeliti s pružateljem:

| Stavka | Zadano | Što se dijeli |
| --- | --- | --- |
| Vrsta vozila, firmver i parametri | Uključeno | Nazivi parametara, vrijednosti i njihova dokumentacija, serijski portovi |
| Postavke MavCraft GCS | Uključeno | Karta, video, mjerne jedinice, skočni prozori, upozorenja i ostale postavke aplikacije s trenutačnim vrijednostima te bočna ploča u kojoj se svaka nalazi. Isključeno ujedno sprječava njihovu promjenu |
| Poruke vozila, razlozi PreArm-a i zdravlje | Uključeno | Nedavni statusni tekstovi te provjere armiranja i senzora, kako bi mogao objasniti neuspjeh PreArm-a |
| Zapisi letova i zapisnik aplikacije | Uključeno | Događaji, greške i očitanja iz zapisa letova na ovom računalu (nikad položaji), te nedavni zapisnik aplikacije |
| Misija koja se uređuje i područje karte | Uključeno | Putne točke, početni položaj i središte karte, kako bi mogao pripremiti nacrte misija |
| Telemetrija uživo i položaj | Isključeno | Način, stav, brzine, visina, položaj, GPS, baterija i kvaliteta veze |

Asistent vidi samo ono što je označeno. Kopiju vrijednosti dobiva kad postavite pitanje, a ne kao stalnu vezu s vozilom. Vaša pitanja i podijeljene vrijednosti idu pružatelju kojeg ste odabrali, prema njegovim uvjetima privatnosti. S **Vlastiti poslužitelj** ništa ne napušta vašu mrežu.

## Kako MavCraft onemogućuje asistentu upravljanje dronom

Pravilo da asistent nikad ne šalje ništa kontroleru leta ugrađeno je u MavCraft, a ne prepušteno AI modelu:

- Asistent ima dvije vrste alata: alate koji **čitaju** kopiju stanja MavCrafta i alate koji **predlažu** promjenu kao karticu. Jedino što sam može mijenjati jesu postavke samog MavCrafta na ovom računalu, navedene jednu po jednu, svaka s gumbom **Poništi**. Ne postoji alat koji zapisuje parametar, učitava misiju ili šalje naredbu.
- Dio MavCrafta koji komunicira s AI pružateljem nema pristup vezi s vozilom.
- Predloženi parametar postaje nespremljena izmjena na stranici Parametri tek kad pritisnete **Pregledajte u Parametrima**. Za zapisivanje i dalje je potreban vaš pritisak na **Zapiši**, uz iste provjere kao i za svaku drugu promjenu parametra. Nacrt misije u prikazu Plan funkcionira na isti način.
- Automatski testovi pri svakom izdanju provjeravaju da nijedan kod asistenta ne može doći do dijelova MavCrafta koji šalju podatke vozilu.

Ipak, odgovori AI-ja mogu biti netočni. Pročitajte svaki prijedlog prije nego što ga zapišete, posebno za failsafe, serijske portove i vrijednosti kalibracije, i promjene isprobajte na tlu.

## Rješavanje problema

- **Nijedan ključ nije spremljen:** zalijepite ključ na kartici **Postavke** asistenta i pritisnite **Spremi ključ**.
- **Ključ je odbijen:** provjerite jeste li kopirali cijeli ključ i pripada li pružatelju kojeg ste odabrali.
- **Model nije pronađen:** pritisnite **Testiraj vezu** i odaberite model s popisa.
- **Ograničenje broja zahtjeva ili nema kredita:** pričekajte malo ili provjerite stranicu za naplatu svog pružatelja.
- **Ne može pronaći moj zapis:** preuzmite let s vozila na **Zapisi** › **Na vozilu** ili ga otvorite u **Pregled zapisa**, pa ponovno postavite pitanje.
- **Vlastiti poslužitelj ne odgovara:** provjerite URL poslužitelja, uključujući `/v1` na kraju, i je li poslužitelj pokrenut i dostupan s ovog računala.

Source: https://docs.uavmatrix.com/hr/mavcraft/ai-assistant/
