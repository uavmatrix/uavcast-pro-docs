# AI asistent

> Kako radi opcioni AI asistent u MavCraft GCS-u: odgovori sa linkovima do prave stranice, dijagnoza armovanja i padova iz zapisa letova, parametri, režimi leta i nacrti misija, vaš sopstveni API ključ i zašto nikada ne šalje ništa kontroleru leta.

AI asistent odgovara na pitanja o MavCraft GCS-u i vašem vozilu jednostavnim jezikom. Pitajte „kako da dugme na džojstiku menja režim leta?“, „postavi serial0 baud na 57600“, „zašto ne može da se armuje?“, „zašto je pao u prošlom letu?“ ili „uradi survey polja na mapi na 60 m“, i on traži odgovor, čita stanje vozila i zapise letova, vodi vas do prave stranice preko dugmeta, predlaže promenu ili priprema misiju.

Asistent je **podrazumevano isključen**. Vi ga uključujete, birate AI dobavljača i unosite sopstveni API ključ. Dok je isključen, ništa se ne šalje dobavljaču.

> **Nikada ne šalje komande kontroleru leta**
>
> Asistent može samo da čita i predlaže. Predložena promena parametra ide na stranicu Parametri kao nesačuvana izmena, i stiže do vozila tek kada **vi** tamo pritisnete **Upiši**, isto kao i promena koju biste sami upisali. Pripremljena misija ide na prikaz Plan kao nesačuvane izmene, i stiže do vozila tek kada **vi** tamo pritisnete **Upiši**. Asistent ne može da armuje, menja režime, upisuje parametre, otprema misije ili šalje bilo koju drugu komandu.

![Panel AI asistenta koji predlaže novu vrednost SERIAL0_BAUD na prikazu Let](https://docs.uavmatrix.com/sr/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Uključivanje

1. Otvorite panel **Asistent**: karticu sa iskricom na dnu desne ivice prikaza Let. Dok se ne sačuva ključ, otvara se na kartici **Podešavanja**. (**Aplikacija** › **AI asistent** ima dugme koje vas tamo vodi takođe.)

2. Izaberite **Dobavljač**:

   - **Anthropic** za Claude modele. Ključ napravite na [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** za GPT modele. Ključ napravite na [platform.openai.com](https://platform.openai.com/api-keys).
   - **Sopstveni server** za bilo koji server kompatibilan sa OpenAI-jem, na primer Ollama, LM Studio ili vLLM, na vašem računaru ili u vašoj mreži.

3. Proverite **Model**. MavCraft upisuje podrazumevani za svakog dobavljača. **Proveri vezu** učitava modele koje vaš ključ može da koristi, pa možete da izaberete drugi sa liste.

4. Nalepite **API ključ** i pritisnite **Sačuvaj ključ**. Čuvanje ključa uključuje **Asistent**. Lokalni server često ne traži ključ: sami postavite **Asistent** na **Uključeno**.

5. Za **Sopstveni server** unesite **Adresu servera**, na primer `http://localhost:11434/v1` za Ollama.

6. Pritisnite **Proveri vezu** da proverite da li ključ i adresa rade.

Kada se ključ sačuva, panel prelazi na karticu **Razgovor**, i možete da počnete da pitate. Između **Razgovor** i **Podešavanja** možete da se prebacujete na vrhu panela u bilo kom trenutku. Pritisnite **Ctrl+K** (**Cmd+K** na macOS-u) i ukucajte „asistent“ ili „API ključ“ da ga otvorite odakle god hoćete.

![Kartica Podešavanja panela Asistent, sa napomenom o bezbednosti na vrhu](https://docs.uavmatrix.com/sr/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Vaš API ključ

Ključ je vaš, a dobavljač vam naplaćuje ono što pitate. MavCraft ga čuva u sistemskom skladištu ključeva: Windows Credential Manager, macOS Keychain ili Linux Secret Service. Ako skladište nije dostupno, ključ se čuva samo dok ne zatvorite MavCraft, a podešavanja to kažu. Pritisnite **Ukloni ključ** (dugme **×** pored njega) da ga obrišete.

Ključ se šalje samo dobavljaču koga ste izabrali, i samo kada postavite pitanje.

## Postavljanje pitanja

Ukucajte u polje na dnu panela i pritisnite **Enter**. **Shift+Enter** dodaje novi red. Primeri ispod praznog razgovora su dobar početak.

Dok radi, asistent pretražuje MavCraft: svaku stranicu, panel, gadžet i alat za Plan i kako se svaki koristi, sopstvene režime leta vašeg vozila, nazive parametara i njihovu dokumentaciju, serijske portove, skorašnje poruke vozila i gde se nalazi svako podešavanje. Ispod svakog odgovora, **Pogledano** navodi šta je proverio. Pritisnite **Zaustavi** da otkažete, i **Novi razgovor** da počnete ispočetka.

Asistent odgovara na jeziku na kojem pišete. Zna nazive parametara za ArduPilot i PX4, uključujući one koje je ArduPilot 4.7 preimenovao, i parametre koje MavCraft zna na ACFLY kontrolerima leta.

### Kako da...?

Pitajte gde je nešto ili kako se radi, i odgovor daje putanju i korake, na primer **Konfiguracija › Radio › Džojstik** sa tim kako dati dugmetu radnju **Režim**. Dugme ispod odgovora, kao što je **Otvori Konfiguracija › Radio › Džojstik**, vodi vas tamo.

### Režimi leta

Režimi se razlikuju između autopilota: ArduPilot ima **Loiter** i, na avionima, **Cruise**, a PX4 i ACFLY imaju **Position**. Asistent čita sopstvenu listu režima vašeg vozila. Ako tražite režim koji vaše vozilo nema, na primer Cruise na multikopteru, on to kaže i navodi najbliži od svojih režima.

## Predložene promene

Kada je odgovor promena, asistent je prikazuje kao karticu sa oznakom **Predložena promena · nije poslato**:

- parametar, njegovu trenutnu vrednost i predloženu, sa objašnjenjem šta svaka vrednost znači
- jedinicu, i **Potrebno ponovno pokretanje** kada vozilo koristi novu vrednost tek posle ponovnog pokretanja
- zašto predlaže promenu
- upozorenja kada su važna: vozilo je armovano, vrednost je rezultat kalibracije, port je USB port, ili bi promena isključila MAVLink na portu preko kog ste povezani

MavCraft proverava svaki predlog pre nego što prikaže karticu. Parametar mora da postoji na vašem vozilu, ne sme biti samo za čitanje, a vrednost mora biti u opsegu i jedna od dozvoljenih opcija. Na primer, ArduPilot nema brzinu prenosa od 57000 baud-a, pa asistent predlaže 57600 (sačuvano kao `57`) i kaže zašto.

### Pregled i upisivanje

Pritisnite **Pregledajte u Parametrima** na kartici. MavCraft otvara stranicu Parametri filtriranu na taj parametar, sa predloženom vrednošću kao nesačuvanom izmenom označenom sa **od asistenta**.

![Stranica Parametri sa predloženom vrednošću pripremljenom kao nesačuvana izmena, označena sa od asistenta, i dugme Upiši](https://docs.uavmatrix.com/sr/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Proverite vrednost, pa pritisnite **Upiši** da je pošaljete vozilu. Umesto toga, pritisnite **×** u vrednosti da je odbacite. Ništa se ne upisuje dok ne pritisnete **Upiši**. **Odbaci** na kartici ignoriše predlog.

### Podešavanja MavCraft-a

Neki zahtevi se tiču samog MavCraft-a, a ne vozila: „pomeri upozorenja na vrh prozora“, „prikaži visinu u stopama“, „satelitska mapa“, „povećaj tekst“. Asistent zna MavCraft-ova podešavanja, njihove trenutne vrednosti i svaki izbor pod nazivom koji aplikacija prikazuje, i menja ih umesto vas na ovom računaru:

- Svakodnevna podešavanja (položaj iskačućih poruka i veličina teksta, jedinice, tema, jezik, veličina interfejsa, mapa, video, podrazumevana podešavanja za planiranje i tako dalje) menjaju se odmah. Kartica pokazuje **Promenjeno**, sa **Poništi** da se vrati i **Prikaži** da se panel otvori na tom podešavanju.
- Podešavanja koja određuju da li vidite ili čujete upozorenje (glasovna upozorenja, tonovi upozorenja, koje se iskačuće poruke pojavljuju, nivoi upozorenja za bateriju i vezu) čekaju vas: kartica prikazuje **Primeni**, i ništa se ne menja dok ga ne pritisnete. **Poništi** radi i tu.

Podešavanja koja ne može da promeni, na primer ključevi za mapu ili adrese veza, dobijaju dugme koje otvara panel u kom se podešavanje nalazi i pokazuje na njega. Nijedno od ovih podešavanja ne stiže do vozila.

## Dijagnoza problema

Pitajte asistenta šta je pošlo po zlu, na primer:

- „Zašto ne može da se armuje?“
- „Zašto je pao u prošlom letu?“
- „Zašto je prešao u RTL?“
- „Da li su vibracije u mom prošlom letu previsoke?“
- „U Loiter-u se vrti u krug, šta treba da proverim?“

Odgovara na osnovu dokaza, a ne pretpostavki. Navodi vremena, vrednosti i poruke koje je našao, objašnjava šta znače, i predlaže sledeći korak dugmetom do prave stranice. Kada dokaza nema dovoljno, to kaže i kaže vam šta da proverite.

### Šta proverava

- **Stanje vozila:** iste provere armovanja i senzora kao na listi Preflight i u gornjoj traci, plus najnovije PreArm poruke, za svako povezano vozilo.
- **Zapisi letova:** `.bin` i `.ulg` zapisi na stranici **Zapisi**, i zapis otvoren u **Pregled zapisa**. Prvo čita sažetak leta (režime, greške, failsafe-ove, događaje, vibracije, bateriju, GPS, EKF, izlaze motora, kako je let završen), a zatim pogleda izbliza trenutak koji je važan, na primer sekunde pre pada. `.tlog` zapis telemetrije ima samo ono što je poslato preko veze, pa može da kaže manje.
- **Dnevnik aplikacije:** skorašnji dnevnik samog MavCraft-a, za probleme sa vezom, videom i povezivanjem.
- **Promenjeni parametri:** parametri koji se razlikuju od podrazumevanih, a kalibracione vrednosti su odvojene.
- **Vodič za rešavanje problema** za česte probleme (armovanje, kompas, GPS, EKF, vibracije, padovi, failsafe-ovi, baterija, napajanje, motori, podešavanje, radio, veza, video, misije), sa parametrima i stranicama koje ih popravljaju.

Da asistent pročita zapis leta koji je još na vozilu, prvo ga preuzmite: otvorite **Zapisi**, zatim **Na vozilu**, i preuzmite let. Asistent čita zapise samo na ovom računaru.

Položaji iz zapisa (geografska širina i dužina) se nikada ne šalju dobavljaču. Dobija događaje, greške i očitavanja kao što su visina, brzina, stav, vibracije i baterija.

## Priprema misije

Zatražite putne tačke ili survey, na primer:

- „Uradi survey polja na mapi na 60 m“
- „Dodaj 6 putnih tačaka u krugu od 40 m oko početnog položaja“
- „Preleti koridor duž ovog puta, širine 50 m“

Asistent ne vidi mapu. Misiju postavlja tamo gde je centrirana mapa na prikazu Plan (ili oko početnog položaja, ili na koordinate koje date), a survey pravi istim alatom za survey kao prikaz Plan. Kartica sa oznakom **Pripremljena misija · nije poslato** prikazuje broj redova, razdaljinu, vreme leta, visinu i fotografije, i upozorava na vazdušni prostor u koji ruta ulazi ili na obližnje aerodrome, prema istoj proveri kao na traci sa alatkama za Plan.

Pritisnite **Stavi u Plan**. Redovi se pojavljuju na prikazu Plan kao nesačuvane izmene. Survey ostaje izmenjiv: prevucite njegove uglove na pravo polje i pritisnite **Ažuriraj** u panelu za survey. Proverite misiju, pa pritisnite **Upiši** da je pošaljete vozilu.

## Šta sme da čita

Pod **Šta sme da čita** na kartici **Podešavanja** asistenta birate šta MavCraft sme da deli sa dobavljačem:

| Stavka | Podrazumevano | Šta se deli |
| --- | --- | --- |
| Tip vozila, firmver i parametri | Uključeno | Nazivi parametara, vrednosti i njihova dokumentacija, serijski portovi |
| Podešavanja MavCraft GCS-a | Uključeno | Mapa, video, jedinice, iskačuće poruke, upozorenja i druga podešavanja aplikacije sa trenutnim vrednostima, i u kom se panelu nalazi svako. Isključeno takođe sprečava da ih menja |
| Poruke vozila, razlozi PreArm-a i stanje | Uključeno | Skorašnji tekstovi stanja i provere armovanja i senzora, da može da objasni neuspeh PreArm-a |
| Zapisi letova i dnevnik aplikacije | Uključeno | Događaji, greške i očitavanja iz zapisa letova na ovom računaru (nikada položaji), i skorašnji dnevnik MavCraft-a |
| Misija koja se menja i oblast mape | Uključeno | Putne tačke, početni položaj i centar mape, da može da priprema misije |
| Telemetrija i položaj uživo | Isključeno | Režim, stav, brzine, visina, položaj, GPS, baterija i kvalitet veze |

Asistent vidi samo ono što je označeno. Dobija kopiju vrednosti kada pitate, a ne stalnu vezu sa vozilom. Vaša pitanja i deljene vrednosti idu dobavljaču koga ste izabrali, po uslovima privatnosti tog dobavljača. Sa **Sopstveni server**, ništa ne napušta vašu mrežu.

## Kako MavCraft sprečava asistenta da leti vašim dronom

Pravilo da asistent nikada ne šalje ništa kontroleru leta ugrađeno je u MavCraft, a ne prepušteno AI modelu:

- Asistent ima dve vrste alata: alate koji **čitaju** kopiju stanja MavCraft-a, i alate koji **predlažu** promenu kao karticu. Jedino što sam može da promeni su podešavanja samog MavCraft-a na ovom računaru, nabrojana jedno po jedno, svako sa opcijom Poništi. Ne postoji alat koji upisuje parametar, otprema misiju ili šalje komandu.
- Deo MavCraft-a koji razgovara sa AI dobavljačem nema pristup vezi sa vozilom.
- Predloženi parametar postaje nesačuvana izmena na stranici Parametri tek kada pritisnete **Pregledajte u Parametrima**. Za upisivanje je i dalje potrebno da pritisnete **Upiši**, uz iste provere kao kod svake druge promene parametra. Pripremljena misija funkcioniše isto na prikazu Plan.
- Automatski testovi proveravaju u svakom izdanju da nijedan deo koda asistenta ne može da stigne do delova MavCraft-a koji šalju podatke vozilu.

Ipak, odgovori AI-ja mogu biti pogrešni. Pročitajte svaki predlog pre nego što ga upišete, naročito za failsafe-ove, serijske portove i vrednosti kalibracije, i proverite promene na zemlji.

## Rešavanje problema

- **Nijedan ključ nije sačuvan:** nalepite ključ na kartici **Podešavanja** asistenta i pritisnite **Sačuvaj ključ**.
- **Ključ je odbijen:** proverite da li ste kopirali ceo ključ i da li pripada dobavljaču koga ste izabrali.
- **Model nije pronađen:** pritisnite **Proveri vezu** i izaberite model sa liste.
- **Ograničen broj zahteva ili nema kredita:** sačekajte malo, ili proverite stranicu za naplatu vašeg dobavljača.
- **Ne može da nađe moj zapis:** preuzmite let sa vozila na **Zapisi** › **Na vozilu**, ili ga otvorite u **Pregled zapisa**, pa ponovo pitajte.
- **Sopstveni server ne odgovara:** proverite adresu servera, uključujući `/v1` na kraju, i da server radi i da je dostupan sa ovog računara.

Source: https://docs.uavmatrix.com/sr/mavcraft/ai-assistant/
