# Pluginuri

> Ce este un plugin MavCraft GCS și cum îl folosiți: instalarea din registru, etichetele oficial, Comunitate, verificat și Neverificat, ce adaugă un plugin (teme, layouturi HUD, straturi de hartă, liste de verificare, scripturi Lua, comenzi, vederi înlocuite, drivere de dispozitiv), propunerile de parametri și misiuni, eticheta Zboară drona și Accesul la zbor, pluginurile cu acces complet, bara de siguranță, semnarea și pornirea sigură.

Pluginurile adaugă gadgeturi, teme, date de hartă, comenzi, drivere de dispozitiv și alte funcții în MavCraft GCS, fără să schimbe aplicația. Le instalați din pagina **Pluginuri**. Pluginurile oficiale ale UAVmatrix, cum este **Agent MCP** (vezi [Controlul agentului (MCP)](https://docs.uavmatrix.com/ro/mavcraft/plugins/agent-control/)), sunt listate la **De la UAVmatrix**.

## Tipurile de plugin

Pagina pluginului arată ce tip este.

| Tip | Ce este | Ce rulează |
| --- | --- | --- |
| **Doar date** (pachet) | Teme de culori, layouturi HUD, straturi de hartă, liste de verificare pre-zbor și scripturi Lua pentru dronă. | Nimic. MavCraft folosește direct datele. |
| **Gadgeturi și pagini** (plugin de interfață) | O pagină web mică: gadgeturi, comenzi, o pagină care rulează în fundal sau o pagină care ține locul unei vederi integrate. | Codul rulează într-un sandbox. Ajunge la MavCraft doar prin SDK. Vezi [Sandboxul](https://docs.uavmatrix.com/ro/mavcraft/plugins/#the-sandbox). |
| **Driver de dispozitiv** | Citește un dispozitiv, cum este un sonar sau un senzor de gaz, pe un port ales de dumneavoastră, și afișează valorile lui. | Într-un sandbox din MavCraft, cu CPU și memorie limitate. Primește doar acel port. Doar pe desktop. |
| **Program cu acces complet** | Propriul program de pe calculator, pentru lucruri pe care un sandbox nu le poate face, cum ar fi software-ul camerei sau al radioului unui producător. | Un program separat, cu toate drepturile contului dumneavoastră de utilizator. Vezi [Accesul complet](https://docs.uavmatrix.com/ro/mavcraft/plugins/#full-access-to-this-computer). Doar pe desktop. |

## Instalarea unui plugin

1. Deschideți **Pluginuri** din **bara din stânga**. Folosiți filtrele ca să arătați doar **Pachete**, pluginurile **verificate**, **Actualizări** sau pluginurile care **Funcționează cu această dronă**.

2. Alegeți un plugin. Panoul listează ce are voie să facă, cele mai riscante primele.

3. Apăsați **Instalează**. Dialogul vă cere să acceptați fiecare permisiune listată de plugin.

   - Pluginurile din comunitate cer să bifați o casetă de risc.
   - Un plugin care poate zbura drona cere propria bifă. Vezi [Zboară drona](https://docs.uavmatrix.com/ro/mavcraft/plugins/#flies-the-drone).
   - Un plugin cu acces complet cere să bifați **Înțeleg că acest program poate face orice poate face contul meu de utilizator.**, la fiecare instalare și la fiecare actualizare.

4. Folosiți ce adaugă din pagina lui. Vezi [Ce adaugă](https://docs.uavmatrix.com/ro/mavcraft/plugins/#what-it-adds).

Pentru a gestiona pluginurile instalate, deschideți **Aplicație › Pluginuri**. Acolo puteți porni sau opri un plugin, reveni la o versiune anterioară după o actualizare, îl puteți elimina sau puteți apăsa **Toate pluginurile oprite** dintr-o dată.

Nimic nu se instalează sau nu se actualizează singur. O actualizare care adaugă o permisiune vă întreabă din nou. Actualizările așteaptă până când toate dronele sunt dezarmate.

## Ce adaugă

Pagina unui plugin are o listă numită **Ce adaugă**. Fiecare element are un buton care îl folosește, ca să nu fie nevoie să căutați prin aplicație. Butoanele funcționează cât timp pluginul este pornit.

| Element | Buton | Ce se întâmplă |
| --- | --- | --- |
| Gadget | **Adaugă în Zbor** sau **Arată** | Adaugă gadgetul în vederea Zbor sau îl arată pe cel care este deja acolo. |
| Temă de culori | **Folosește** | Schimbă aplicația la tema respectivă. O puteți alege și din **Aplicație › Aspect › Tema pluginului**. |
| Layout HUD | **Folosește pe HUD** | Înlocuiește layoutul HUD pentru acel tip de vehicul. **Resetează** din editorul layoutului HUD aduce înapoi valoarea implicită. |
| Strat de hartă | **Arată** sau **Ascunde** | Arată stratul pe fiecare hartă. Straturile pluginurilor le găsiți și la **Hartă › Straturile pluginului**. |
| Listă de verificare pre-zbor | **Adaugă la pre-zbor** | Adaugă elementele în lista dumneavoastră de verificare pre-zbor. Ele devin ale dumneavoastră, deci rămân dacă eliminați pluginul. |
| Script Lua | **Instalează pe dronă** | Copiază scriptul pe controlerul de zbor (doar ArduPilot). Doar cât timp toate dronele sunt dezarmate, după confirmare. |
| Comandă | **Rulează** | Rulează o comandă Ctrl+K. Vezi [Comenzi](https://docs.uavmatrix.com/ro/mavcraft/plugins/#commands). |
| Înlocuiește o vedere | **Folosește în locul Zbor** (sau altă vedere) | Vezi [Vederi afișate de un plugin](https://docs.uavmatrix.com/ro/mavcraft/plugins/#views-shown-by-a-plugin). |
| Valoare | (niciuna) | O valoare de la un driver de dispozitiv. Vezi [Drivere de dispozitiv](https://docs.uavmatrix.com/ro/mavcraft/plugins/#device-drivers). |

### Teme

O temă de plugin schimbă culorile și poate schimba și fonturile, mărimile și formele din întreaga aplicație. Se aplică doar cât timp pluginul ei este pornit. În pornirea în siguranță, când pluginul este oprit și după **Toate pluginurile oprite**, aplicația revine la aspectul ei obișnuit.

Cât timp o temă de plugin este activă, [bara de siguranță](https://docs.uavmatrix.com/ro/mavcraft/plugins/#the-safety-strip) apare în partea de jos a ferestrei.

### Comenzi

Pluginurile pot adăuga comenzi în trei locuri:

- **Ctrl+K**, paleta de comenzi;
- **meniul cu clic dreapta de pe fiecare hartă**, cu locul pe care l-ați apăsat;
- **meniul unui vehicul**, cu vehiculul respectiv.

Fiecare comandă apare cu numele pluginului. O comandă nu poate face nimic ce pluginul nu poate face deja: fiecare apel pe care îl face este verificat față de permisiunile lui. Dacă o comandă are nevoie de gadgetul pluginului și niciun gadget nu este afișat, MavCraft vă spune să arătați mai întâi gadgetul.

Unele pluginuri rulează o pagină fără fereastră cât timp sunt pornite, deci comenzile lor funcționează fără un gadget. Aceasta este permisiunea **Rulează în fundal**.

### Propuneri

Un plugin poate sugera modificări de parametri sau o misiune. Nu le scrie niciodată. Primiți un card care spune ce sugerează pluginul:

1. Apăsați **Verifică**. Modificările intră în **Parametri**, sau misiunea în **Plan**, ca modificări nesalvate marcate cu numele pluginului.
2. Uitați-vă la ele. Schimbați-le sau renunțați la ele, cum doriți.
3. Doar **Scrie** trimite ceva către dronă.

Apăsați **Închide** ca să aruncați sugestia.

### Vederi afișate de un plugin

Un plugin cu permisiunea **Înlocuiește vederile integrate** poate afișa propria pagină în locul vederilor Zbor, Plan, Configurare, Parametri sau Unelte. Nimic nu se schimbă până nu apăsați **Folosește în locul Zbor** (sau vederea pe care o indică) pe pagina pluginului.

Vederea afișează apoi o bară în partea de sus: **Afișată de** pluginul și **Folosește vederea integrată**. Un clic vă duce înapoi, iar MavCraft ține minte alegerea pentru acea vedere. [Bara de siguranță](https://docs.uavmatrix.com/ro/mavcraft/plugins/#the-safety-strip) rămâne în partea de jos. Nimic nu este înlocuit în pornirea în siguranță sau cât timp pluginul este oprit.

### Drivere de dispozitiv

Un driver citește un dispozitiv de pe un port serial al acestui calculator, de pe un socket UDP sau de pe o conexiune TCP. Pe pagina pluginului, la **Port de dispozitiv**:

1. Alegeți portul (și viteza, pentru un port serial), sau scrieți adresa dispozitivului.
2. Apăsați **Pornește**.

Pagina arată dacă rulează, câte valori pe secundă citește, valorile lui și ultima eroare. Valorile numerice apar și în **Stare**, la **Valorile pluginului**, în selectorul de valori al gadgeturilor (Valori rapide, cadrane, bare) și în regulile de avertizare, cu nume ca „Distanță (Line sensor)”.

Un driver nu poate prelua un port serial pe care îl folosește o legătură cu dronă. Dacă eșuează, încearcă din nou de trei ori, apoi rămâne oprit până apăsați **Pornește**. Driverele rulează doar pe calculatoare desktop.

## Etichete

Fiecare plugin are una dintre aceste etichete.

| Etichetă | Înseamnă |
| --- | --- |
| **oficial** | Realizat de UAVmatrix. |
| **Comunitate** | Făcut de altcineva și trecut în registru printr-o cerere de modificare. UAVmatrix nu l-a testat complet. Instalatorul cere să bifați o casetă de risc. Testați-l mai întâi în simulator. |
| **verificat** | Un plugin din comunitate a cărui versiune curentă a fost citită de un responsabil. Nu este o garanție că este sigur de zburat cu el. |
| **Neverificat** | Încărcat dintr-un dosar de pe calculatorul dumneavoastră, nu din registru. Vezi [Pluginuri neverificate](https://docs.uavmatrix.com/ro/mavcraft/plugins/#unverified-plugins). |

Două etichete roșii vă avertizează ce poate face un plugin:

- **Zboară drona**: poate trimite comenzi de zbor. Vezi [Zboară drona](https://docs.uavmatrix.com/ro/mavcraft/plugins/#flies-the-drone).
- **Acces complet la acest computer**: își rulează propriul program. Vezi [Acces complet](https://docs.uavmatrix.com/ro/mavcraft/plugins/#full-access-to-this-computer).

## Permisiuni

Dialogul de instalare listează fiecare permisiune înainte să acceptați. O actualizare care adaugă una vă întreabă din nou.

| Permisiune | În dialog | Ce îi permite pluginului | Risc |
| --- | --- | --- | --- |
| `telemetry.read` | Citește telemetria | Citește poziția, înălțimea, viteza, bateria și modul dronelor dumneavoastră, precum și valorile driverelor de dispozitiv pornite. | Scăzut |
| `gadget` | Adaugă gadgeturi | Adaugă gadgeturi în vederea Zbor și păstrează setările lor cu layoutul dumneavoastră. | Scăzut |
| `notify` | Arată mesaje | Arată mesaje scurte cu numele lui, până la 6 pe minut. | Scăzut |
| `storage` | Păstrează propriile setări | Păstrează un mic depozit pe acest calculator, de până la 256 KB. | Scăzut |
| `net` | Accesează internetul | Preia adrese https, doar de la gazdele listate. Un pachet îl folosește pentru dalele hărții. | Mediu |
| `service` | Rulează în fundal | Rulează o pagină fără fereastră cât timp pluginul este pornit. | Mediu |
| `params.propose` | Propune modificări de parametri | Citește parametrii dronei și sugerează valori noi. Nimic nu se scrie până nu apăsați Scrie. | Mediu |
| `mission.propose` | Propune misiuni | Citește planul și sugerează o misiune. Nimic nu se trimite până nu apăsați Scrie. | Mediu |
| `ui.replace` | Înlocuiește vederile integrate | Afișează propria pagină în locul unei vederi integrate, doar după ce activați asta. | Mediu |
| `local.server` | Ascultă pe acest computer | Ascultă pe 127.0.0.1, doar pentru programe de pe acest calculator. Agent MCP o folosește. | Mediu |
| `device.port` | Folosește un port de dispozitiv | Citește și scrie pe singurul port pe care îl alegeți pe pagina lui. Fără drone, fișiere sau internet. Doar drivere. | Ridicat |
| `vehicle.scripts` | Pune scripturi Lua pe dronă | Oferă scripturi Lua pe care le puteți instala pe controlerul de zbor, doar când apăsați Instalează cu toate dronele dezarmate. | Ridicat |
| `flight.command` | Zboară drona | Trimite comenzi de zbor prin poarta de verificare, doar către dronele pe care le permiteți. Este afișată cu insigna roșie **Zboară drona**. | Ridicat |
| `system.full` | Acces complet la acest computer | Rulează propriul program cu drepturile contului dumneavoastră de utilizator. MavCraft nu poate limita ce face. | Complet (peste ridicat) |

Nu există nicio permisiune pentru mesaje MAVLink brute, armare în afara porții de verificare, scrierea parametrilor fără dumneavoastră, legături sau fișiere. Portul unui driver este unul pe care îl alegeți, niciodată o legătură cu dronă.

## Zboară drona

Un plugin cu permisiunea `flight.command` are o insignă roșie **Zboară drona** pe listarea lui, în dialogul de instalare și în lista de pluginuri. Dialogul lui de instalare cere o bifă în plus.

- **Doar prin poarta de verificare.** Pluginul trimite cereri tipizate, cum sunt decolarea, deplasarea la un punct, orbitarea, revenirea sau aterizarea. MavCraft verifică fiecare cerere față de tipul dronei, starea ei și limitele dumneavoastră, iar supervizorul ei urmărește sarcina. Pluginul nu trimite niciodată comenzi direct către dronă.
- **Nimic nu zboară până nu permiteți.** Instalarea nu acordă nimic. Pe pagina pluginului, la **Acces la zbor**, alegeți pentru fiecare dronă: **Nu (doar vizualizare)**, **Întreabă la fiecare sarcină** (fiecare sarcină așteaptă să o aprobați în bara de sus) sau **Fără întrebare**. Alegeți **Această sesiune** sau **Mereu**.
- **Opriți-l oricând.** **Retrage** (pentru fiecare dronă, sau **Retrage tot**) oprește imediat sarcinile pluginului; dronele rămân pe loc. **Oprește** din bara de sus sau din bara de siguranță face la fel. Oprirea pluginului, eliminarea lui, actualizarea și **Toate pluginurile oprite** îi opresc și sarcinile.
- **Dumneavoastră aveți mereu ultimul cuvânt.** Dacă schimbați modul, mișcați manșele sau apăsați Enter, sarcina eliberează imediat dronă respectivă.
- **Doar simulatoare.** În această versiune, fiecare dronă reală este refuzată, indiferent ce permiteți. Un plugin neverificat poate zbura doar simulatoare.

Limitele pe care trebuie să le respecte un plugin, cum sunt altitudinea cea mai mare și distanța cea mai mare, sunt cele de la **Aplicație › Pluginuri › Limite pentru pluginurile care zboară**. Ele se aplică fiecărui plugin care zboară, inclusiv Agent MCP. Fiecare cerere, refuz și comandă se scrie în `plugin-flight-audit.jsonl`, în dosarul de jurnale.

Pentru Agent MCP, vezi [Controlul agentului (MCP)](https://docs.uavmatrix.com/ro/mavcraft/plugins/agent-control/).

## Acces complet la acest computer

Un plugin cu acces complet își rulează propriul program pe calculatorul dumneavoastră, cu drepturile contului dumneavoastră de utilizator. Poate citi, schimba și trimite fișierele dumneavoastră, poate folosi rețeaua și dispozitivele și poate face orice ați putea face dumneavoastră. MavCraft nu îl poate pune într-un sandbox. De aceea:

- are cea mai mare etichetă roșie, **Acces complet la acest computer**, pe cardul lui, pe pagina lui și în **Aplicație › Pluginuri**;
- dialogul de instalare cere să bifați **Înțeleg că acest program poate face orice poate face contul meu de utilizator.**, la fiecare instalare și la fiecare actualizare;
- în registru, trebuie să fie **open source**, programul lui este **compilat din sursă de registru**, iar **fiecare versiune este verificată** de un responsabil. MavCraft refuză să instaleze unul care nu este verificat;
- MavCraft verifică înainte de fiecare pornire că programul este cel semnat de registru. Dacă a fost modificat, nu pornește.

Comenzile lui de zbor trec tot prin poarta de verificare, către dronele pe care le permiteți.

Pe pagina pluginului, la **Program**, vedeți dacă rulează, de câte ori a repornit după o cădere și jurnalul lui. **Oprește** îl ține oprit până apăsați **Pornește**. Dacă se blochează de trei ori la rând, rămâne oprit până apăsați **Pornește**.

Nu rulează niciodată în pornirea în siguranță. **Toate pluginurile oprite**, oprirea lui, eliminarea, actualizarea sau revenirea lui, o blocare din registru și închiderea MavCraft îl opresc, împreună cu tot ce a pornit. Pluginurile cu acces complet rulează doar pe calculatoare desktop.

Instalați unul doar dacă aveți încredere în autorul lui și aveți nevoie de ce face.

## Bara de siguranță

Cât timp o temă de plugin este activă, o vedere este afișată de un plugin sau un plugin zboară, MavCraft păstrează o bandă subțire în partea de jos a ferestrei. Niciun plugin nu o poate acoperi sau reda în alt stil. Ea arată:

- câte drone sunt armate;
- cea mai nouă alarmă critică sau failsafe;
- ce plugin zboară, cu **Oprește**;
- **Folosește vederea integrată** când un plugin afișează o vedere;
- **Toate pluginurile oprite**, care cere confirmare chiar în bandă.

## Verificarea semnăturii

Pluginurile din registru sunt verificate înainte de instalare.

- **Lista semnată.** Registrul publică lista lui de pluginuri (`index.json`), cu o semnătură Ed25519. MavCraft are cheile publice ale registrului. O listă pe care nicio cheie nu o verifică este refuzată, inclusiv o copie din memoria cache.
- **Verificarea pachetului.** Un pachet descărcat trebuie să aibă dimensiunea și hash-ul SHA-256 indicate de lista semnată. Dacă nu are, MavCraft nu îl dezarhivează.
- **Verificarea fișierelor.** Lista semnată conține și SHA-256 pentru fiecare fișier din pachet. După dezarhivare, nu trebuie să lipsească, să fie modificat sau să existe în plus niciun fișier. Un plugin cu acces complet nu poate fi instalat fără această listă.
- **Verificarea manifestului.** `plugin.toml` din pachet trebuie să corespundă exact cu intrarea semnată, inclusiv permisiunile, gazdele pe care le poate accesa și gadgeturile lui.
- **Dezarhivare sigură.** Fișierele se dezarhivează într-un dosar nou. Căile care ar ieși din acel dosar și legăturile sunt refuzate.
- **Lista de blocare.** Registrul poate bloca un plugin. Atunci MavCraft îl oprește: un plugin care poate zbura este oprit imediat, iar celelalte la următoarea dezarmare. Un plugin blocat nu mai poate fi pornit.

Pluginurile încărcate dintr-un dosar nu sunt semnate de registru, deci sunt mereu **Neverificate**.

## Pluginuri neverificate

Un plugin încărcat dintr-un dosar de pe calculatorul dumneavoastră rulează doar cu un simulator, cu demo-ul sau cu redarea unui jurnal. Ca să-l lăsați să ruleze cu drone reale, activați **Pluginuri neverificate pe drone reale** din **Aplicație › Pluginuri**. Dezactivați-l din nou când nu mai aveți nevoie.

Două lucruri nu se schimbă niciodată cu acest comutator:

- Un plugin neverificat poate zbura doar simulatoare.
- Programul unui plugin neverificat cu acces complet pornește doar când activați **Rulează pluginurile neverificate cu acces complet** din **Aplicație › Pluginuri**, și niciodată cât timp este conectată o dronă reală. Acest comutator este pentru dezvoltatorii de pluginuri.

## Sandboxul

Codul pluginurilor nu rulează în fereastra principală a MavCraft.

- Pagina unui plugin de interfață este afișată într-un cadru sandbox. Nu are cookie-uri, nu are stocare locală, nu are acces la componentele interne ale aplicației și nici la fereastra MavCraft.
- Poate încărca doar propriile fișiere. Nu poate deschide singur conexiuni de rețea sau cadre.
- Fiecare apel către MavCraft trece printr-un intermediar, care îl verifică față de permisiunile pe care le-ați acceptat. Un plugin oprit nu primește nimic.
- Accesul la rețea trece doar prin MavCraft, doar către gazdele listate de plugin, prin https.
- Un driver de dispozitiv rulează într-un interpretor din MavCraft, cu limite de CPU și memorie. Primește doar portul lui.

## Pornire sigură

Ca să porniți MavCraft cu toate pluginurile oprite, porniți-l cu opțiunea `--no-plugins`. Puteți apăsa și **Aplicație › Pluginuri › Toate pluginurile oprite** cât timp MavCraft rulează. Nimic nu rulează până nu reactivați pluginurile: nu gadgeturi, teme, vederi înlocuite, drivere, programe sau sarcini de zbor. Pagina Pluginuri arată o notificare când MavCraft a pornit în modul sigur.

## Bune practici

- Instalați doar ce aveți nevoie și citiți permisiunile înainte să acceptați.
- Preferați un pachet sau un plugin verificat, atunci când există alegere.
- Testați un plugin din comunitate sau neverificat în simulator sau în demo, mai întâi.
- Lăsați **Pluginuri neverificate pe drone reale** și **Rulează pluginurile neverificate cu acces complet** dezactivate, dacă nu aveți un motiv să le activați.
- Raportați un plugin periculos la [registrul de pluginuri](https://github.com/uavmatrix/mavcraft-plugins/issues/new?template=report_plugin.yml).

## Pluginuri exemplu

[Registrul de pluginuri](https://github.com/uavmatrix/mavcraft-plugins/tree/main/examples) are un exemplu pentru fiecare tip. Încărcați unul cu **Pluginuri › Încarcă din dosar…** ca să vedeți ce face.

| Exemplu | Arată |
| --- | --- |
| Rain watch | Un gadget cu prognoza ploii și un avertisment. Vezi [Rain watch](https://docs.uavmatrix.com/ro/mavcraft/plugins/rain-watch/). |
| Field pack | O temă, un layout HUD, straturi de hartă, o listă de verificare și un script Lua. |
| Quick commands | Comenzi în Ctrl+K și în meniurile hărții și ale vehiculului, cu propuneri de parametri și misiuni. |
| Simple cockpit | O cabină cu cifre mari, pe care o puteți folosi în locul vederii Zbor. |
| Orbit here | Un plugin care zboară: orbitează un simulator în jurul locului unde se află. |
| Line sensor | Un driver de dispozitiv pentru un senzor serial de distanță. |
| Hello (full access) | Un program cu acces complet care afișează un mesaj când o dronă urcă peste 10 m. |

## Pagini din această secțiune

- [Controlul agentului (MCP)](https://docs.uavmatrix.com/ro/mavcraft/plugins/agent-control/): pluginul Agent MCP, care le permite agenților AI să zboare simulatoare.
- [Rain watch](https://docs.uavmatrix.com/ro/mavcraft/plugins/rain-watch/): pluginul oficial exemplu.
- [Construiți un plugin](https://docs.uavmatrix.com/ro/mavcraft/plugins/developers/): cum scrieți un plugin de fiecare tip, îl testați și îl trecați în registru.

Source: https://docs.uavmatrix.com/ro/mavcraft/plugins/
