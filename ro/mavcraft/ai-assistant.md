# Asistentul AI

> Cum funcționează asistentul AI opțional din MavCraft GCS: răspunsuri la întrebări, diagnoza armării și a prăbușirilor din jurnalele de zbor, parametri, moduri de zbor și misiuni schițate, cu propria cheie API și de ce nu trimite nimic către controlerul de zbor.

Asistentul AI răspunde în limbaj simplu la întrebări despre MavCraft GCS și despre vehiculul dumneavoastră. Întrebați „cum fac ca un buton de joystick să schimbe modul de zbor?”, „setează baud-ul serial0 la 57600”, „de ce nu se armează?”, „de ce s-a prăbușit la ultimul zbor?” sau „fă un releveu al terenului pe hartă la 60 m”. Asistentul caută răspunsul, citește starea vehiculului și jurnalele de zbor, vă indică pagina potrivită printr-un buton, propune modificarea sau schițează misiunea.

Asistentul este **dezactivat implicit**. Îl porniți, alegeți furnizorul AI și introduceți propria cheie API. Cât timp este dezactivat, nu se trimite nimic către un furnizor.

> **Nu trimite niciodată comenzi către controlerul de zbor**
>
> Asistentul poate doar să citească și să propună. O modificare de parametru propusă ajunge în pagina Parametri ca modificare nesalvată și ajunge la vehicul doar când **dumneavoastră** apăsați **Scrie** acolo, la fel ca la o modificare introdusă de dumneavoastră. O misiune schițată ajunge în vizualizarea Plan ca modificări nesalvate și ajunge la vehicul doar când **dumneavoastră** apăsați **Scrie** acolo. Asistentul nu poate arma, schimba modurile, scrie parametri, încărca misiuni sau trimite vreo altă comandă.

![Panoul asistentului AI care propune o nouă valoare SERIAL0_BAUD în vizualizarea Zbor](https://docs.uavmatrix.com/ro/assets/images/ai-assistant-drawer-ff3f7c36daa9ba36780b28b68bcec4ac.webp)

## Activarea asistentului

1. Deschideți panoul **Asistent**: fila cu steluță din marginea dreaptă jos a vizualizării Zbor. Până când este salvată o cheie, panoul se deschide pe fila **Setări**. (**Aplicație** › **Asistent AI** are și un buton care vă duce acolo.)

2. Alegeți un **Furnizor**:

   - **Anthropic** pentru modelele Claude. Creați o cheie la [console.anthropic.com](https://console.anthropic.com/).
   - **OpenAI** pentru modelele GPT. Creați o cheie la [platform.openai.com](https://platform.openai.com/api-keys).
   - **Server propriu** pentru orice server compatibil cu OpenAI, cum ar fi Ollama, LM Studio sau vLLM, pe calculatorul dumneavoastră sau în rețeaua dumneavoastră.

3. Verificați **Model**. MavCraft completează un model implicit pentru fiecare furnizor. **Testează conexiunea** încarcă modelele pe care le poate folosi cheia dumneavoastră, ca să alegeți altul din listă.

4. Lipiți **Cheia API** și apăsați **Salvează cheia**. Salvarea unei chei pornește **Asistent**. Un server local nu are de obicei nevoie de cheie: setați singur **Asistent** pe **Pornit**.

5. Pentru **Server propriu**, introduceți **Adresa serverului**, de exemplu `http://localhost:11434/v1` pentru Ollama.

6. Apăsați **Testează conexiunea** ca să verificați că cheia și adresa funcționează.

Odată ce cheia este salvată, panoul trece pe fila **Chat** și puteți începe să puneți întrebări. Treceți între **Chat** și **Setări**, din partea de sus a panoului, oricând. Apăsați **Ctrl+K** (**Cmd+K** pe macOS) și scrieți „asistent” sau „cheie API” ca să-l deschideți de oriunde.

![Fila Setări a panoului Asistent, cu nota de siguranță în partea de sus](https://docs.uavmatrix.com/ro/assets/images/ai-assistant-settings-2266a1433a4cf04d5695abb0d529c971.webp)

### Cheia API

Cheia vă aparține, iar furnizorul vă facturează întrebările. MavCraft o păstrează în keychain-ul sistemului: Windows Credential Manager, Keychain pe macOS sau Secret Service pe Linux. Dacă nu există keychain, cheia rămâne doar până închideți MavCraft, iar setările spun asta. Apăsați **Elimină cheia** (butonul **×** de lângă ea) ca s-o ștergeți.

Cheia este trimisă doar furnizorului ales și doar când puneți o întrebare.

## Puneți o întrebare

Scrieți în caseta de jos a panoului și apăsați **Enter**. **Shift+Enter** adaugă un rând nou. Exemplele de sub o conversație goală sunt un bun punct de plecare.

Cât timp lucrează, asistentul caută lucruri în MavCraft: fiecare pagină, panou, gadget și instrument din Plan, cum se folosește fiecare, modurile de zbor ale vehiculului, numele parametrilor și documentația lor, porturile seriale, mesajele recente ale vehiculului și unde se află fiecare setare. Sub fiecare răspuns, **S-a uitat la** arată ce a verificat. Apăsați **Oprește** ca să anulați și **Conversație nouă** ca să începeți de la capăt.

Asistentul răspunde în limba în care scrieți. Cunoaște numele parametrilor ArduPilot și PX4, inclusiv pe cei pe care ArduPilot 4.7 i-a redenumit, și parametrii pe care MavCraft îi cunoaște pe controlerele ACFLY.

### Cum fac...?

Întrebați unde se află ceva sau cum se face, iar răspunsul dă calea și pașii, de exemplu **Setup › Radio › Joystick** și cum dați unui buton acțiunea **Mod**. Un buton sub răspuns, cum ar fi **Deschide Setup › Radio › Joystick**, vă duce direct acolo.

### Moduri de zbor

Modurile diferă între piloții automați: ArduPilot are **Orbitare** și, la avioane, **Croazieră**, iar PX4 și ACFLY au **Poziție**. Asistentul citește lista de moduri a vehiculului dumneavoastră. Dacă cereți un mod pe care vehiculul nu-l are, de exemplu Croazieră pe un multicopter, asistentul spune asta și numește cel mai apropiat dintre modurile sale.

## Modificări propuse

Când răspunsul este o modificare, asistentul o arată ca un card marcat **Modificare sugerată · netrimisă**:

- parametrul, valoarea lui actuală și cea propusă, cu explicația fiecărei valori
- unitatea de măsură și **Necesită repornire** atunci când vehiculul folosește noua valoare abia după o repornire
- motivul pentru care propune modificarea
- avertismente, când contează: vehiculul este armat, valoarea este rezultatul unei calibrări, portul este portul USB sau modificarea ar opri MAVLink pe portul prin care sunteți conectat

MavCraft verifică fiecare propunere înainte să arate cardul. Parametrul trebuie să existe pe vehicul și să nu fie doar de citire, iar valoarea trebuie să fie în interval și să fie una dintre opțiunile permise. De exemplu, ArduPilot nu are rata de 57000 baud, așa că asistentul propune 57600 (salvat ca `57`) și spune de ce.

### Verificare și scriere

Apăsați **Verifică în Parametri** de pe card. MavCraft deschide pagina Parametri filtrată după parametru, cu valoarea propusă ca modificare nesalvată, marcată **de la asistent**.

![Pagina Parametri cu valoarea propusă pusă ca modificare nesalvată, marcată de la asistent, și butonul Scrie](https://docs.uavmatrix.com/ro/assets/images/ai-assistant-params-c478de8f8dfcbf8df8f326aaf24f4c80.webp)

Verificați valoarea, apoi apăsați **Scrie** ca s-o trimiteți vehiculului. Apăsați **×** din valoare ca s-o renunțați. Nimic nu se scrie până nu apăsați **Scrie**. **Închide** de pe card ignoră sugestia.

### Setările MavCraft

Unele cereri privesc MavCraft în sine, nu vehiculul: „mută alarmele în partea de sus a ferestrei”, „arată altitudinea în picioare”, „harta prin satelit”, „mărește textul”. Asistentul cunoaște setările MavCraft, valorile lor actuale și fiecare alegere, după numele afișat în aplicație, și le schimbă pentru dumneavoastră pe acest calculator:

- Setările obișnuite (poziția și dimensiunea textului ferestrelor pop-up, unitățile, tema, limba, dimensiunea interfeței, harta, video, valorile implicite de planificare și altele) se schimbă imediat. Cardul arată **Modificat**, cu **Anulează** ca s-o puneți la loc și **Arată** ca să deschideți panoul la acea setare.
- Setările care decid dacă vedeți sau auziți un avertisment (alertele vocale, tonurile de avertizare, ce ferestre pop-up apar, nivelurile de avertizare pentru baterie și legătură) așteaptă după dumneavoastră: cardul arată **Aplică**, iar nimic nu se schimbă până nu apăsați butonul. **Anulează** funcționează și aici.

Setările pe care nu le poate schimba, cum ar fi cheile hărții sau adresele conexiunilor, primesc un buton care deschide panoul unde se află setarea și o indică. Niciuna dintre aceste setări nu ajunge la vehicul.

## Diagnosticarea problemelor

Întrebați asistentul ce a mers prost, de exemplu:

- „De ce nu se armează?”
- „De ce s-a prăbușit la ultimul zbor?”
- „De ce a intrat în RTL?”
- „Vibrația de la ultimul zbor este prea mare?”
- „Se învârte în cerc în Orbitare, ce ar trebui să verific?”

Răspunde pe baza dovezilor, nu a presupunerilor. Numește momentele, valorile și mesajele pe care le-a găsit, explică ce înseamnă și propune următorul pas, cu un buton spre pagina potrivită. Când dovezile nu sunt suficiente, spune asta și vă spune ce să verificați.

### Ce analizează

- **Starea vehiculului:** aceleași verificări de armare și de senzori ca lista Verificări înainte de zbor și bara de sus, plus ultimele mesaje PreArm, pentru fiecare vehicul conectat.
- **Jurnalele de zbor:** fișierele `.bin` și `.ulg` din pagina **Jurnale** și jurnalul deschis în **Analiza jurnalului**. Întâi citește un rezumat al zborului (moduri, erori, failsafe-uri, evenimente, vibrații, baterie, GPS, EKF, ieșirile motoarelor, cum s-a încheiat zborul), apoi se uită mai atent la momentul care contează, de exemplu la ultimele secunde dinaintea unei prăbușiri. Un jurnal de telemetrie `.tlog` are doar ce a fost trimis prin legătură, așa că poate spune mai puțin.
- **Jurnalul aplicației:** jurnalul recent al MavCraft, pentru probleme de legătură, video și conexiune.
- **Parametrii modificați:** parametrii care diferă de valorile implicite, cu valorile de calibrare ținute separat.
- **Un ghid de depanare** pentru problemele frecvente (armare, busolă, GPS, EKF, vibrații, prăbușiri, failsafe-uri, baterie, alimentare, motoare, reglaje, radio, legătură, video, misiuni), cu parametrii și paginile care le rezolvă.

Ca să-i permiteți să citească jurnalul unui zbor încă aflat pe vehicul, descărcați-l întâi: deschideți **Jurnale**, apoi **Pe vehicul**, și descărcați zborul. Asistentul citește jurnalele doar de pe acest calculator.

Pozițiile din jurnale (latitudinea și longitudinea) nu sunt trimise niciodată furnizorului. Acesta primește evenimente, erori și citiri, cum ar fi înălțimea, viteza, atitudinea, vibrațiile și bateria.

## Schițarea unei misiuni

Cereți puncte de traseu sau un releveu, de exemplu:

- „Fă un releveu al terenului de pe hartă la 60 m”
- „Adaugă 6 puncte de traseu pe un cerc de 40 m în jurul punctului de start”
- „Zboară de-a lungul acestui drum, pe un coridor de 50 m lățime”

Asistentul nu vede harta. Plasează misiunea acolo unde este centrată harta din Plan (sau în jurul punctului de start ori la coordonatele pe care le dați) și construiește releveurile cu același instrument ca în vizualizarea Plan. Cardul marcat **Misiune schițată · netrimisă** arată numărul de rânduri, distanța, timpul de zbor, înălțimea și fotografiile și avertizează despre spațiul aerian pe care îl intră traseul sau despre aeroporturile din apropiere, din aceeași verificare ca bara de instrumente din Plan.

Apăsați **Pune în Planificare**. Rândurile apar în vizualizarea Plan ca modificări nesalvate. Un releveu rămâne editabil: trageți colțurile lui pe terenul real și apăsați **Actualizează** în panoul releveului. Verificați misiunea, apoi apăsați **Scrie** ca s-o trimiteți vehiculului.

## Ce poate citi

Sub **Ce poate citi** din fila **Setări** a asistentului alegeți ce poate trimite MavCraft furnizorului:

| Element | Implicit | Ce se trimite |
| --- | --- | --- |
| Tipul vehiculului, firmware-ul și parametrii | Pornit | Numele parametrilor, valorile și documentația lor, porturile seriale |
| Setările MavCraft GCS | Pornit | Harta, video, unitățile, ferestrele pop-up, alertele și celelalte setări ale aplicației, cu valorile lor actuale și panoul în care se află fiecare. Oprit oprește și modificarea lor |
| Mesajele vehiculului, motivele PreArm și starea | Pornit | Mesajele de stare recente și verificările de armare și senzori, ca să poată explica un eșec PreArm |
| Jurnalele de zbor și jurnalul aplicației | Pornit | Evenimente, erori și citiri din jurnalele de zbor de pe acest calculator (niciodată poziții) și jurnalul recent al aplicației MavCraft |
| Misiunea editată și zona hărții | Pornit | Punctele de traseu, punctul de start și centrul hărții, ca să poată schița misiuni |
| Telemetria live și poziția | Oprit | Modul, atitudinea, vitezele, altitudinea, poziția, GPS, bateria și calitatea legăturii |

Asistentul vede doar ce este bifat. Primește o copie a valorilor când îi puneți o întrebare, nu o legătură permanentă cu vehiculul. Întrebările dumneavoastră și valorile partajate merg la furnizorul ales, sub condițiile lui de confidențialitate. Cu **Server propriu**, nimic nu iese din rețeaua dumneavoastră.

## Cum împiedică MavCraft asistentul să zboare cu drona

Regula că asistentul nu trimite nimic către controlerul de zbor este integrată în MavCraft, nu lăsată pe seama modelului AI:

- Asistentul are două feluri de unelte: unelte care **citesc** o copie a stării MavCraft și unelte care **propun** o modificare sub forma unui card. Singurele lucruri pe care le poate schimba singur sunt setările MavCraft de pe acest calculator, enumerate una câte una, fiecare cu Anulează. Nu există nicio unealtă care să scrie un parametru, să încarce o misiune sau să trimită o comandă.
- Partea din MavCraft care vorbește cu furnizorul AI nu are acces la legătura cu vehiculul.
- O modificare propusă devine modificare nesalvată în pagina Parametri abia când apăsați **Verifică în Parametri**. Scrierea ei cere tot apăsarea dumneavoastră pe **Scrie**, cu aceleași verificări ca la orice altă modificare de parametru. O misiune schițată funcționează la fel în vizualizarea Plan.
- Testele automate verifică la fiecare versiune că nimic din codul asistentului nu poate ajunge la părțile MavCraft care trimit date către vehicul.

Chiar și așa, răspunsurile AI pot fi greșite. Citiți fiecare sugestie înainte s-o scrieți, mai ales cele pentru failsafe-uri, porturi seriale și valori de calibrare, și testați modificările la sol.

## Depanare

- **Nicio cheie salvată:** lipiți cheia pe fila **Setări** a asistentului și apăsați **Salvează cheia**.
- **Cheia a fost refuzată:** verificați că ați copiat cheia întreagă și că aparține furnizorului ales.
- **Modelul nu a fost găsit:** apăsați **Testează conexiunea** și alegeți un model din listă.
- **Limită de cereri sau credit epuizat:** așteptați puțin sau verificați pagina de facturare a furnizorului.
- **Nu găsește jurnalul:** descărcați zborul de pe vehicul din **Jurnale** › **Pe vehicul** sau deschideți-l în **Analiza jurnalului**, apoi întrebați din nou.
- **Serverul propriu nu răspunde:** verificați Adresa serverului, inclusiv `/v1` de la final, și că serverul rulează și este accesibil de pe acest calculator.

Source: https://docs.uavmatrix.com/ro/mavcraft/ai-assistant/
