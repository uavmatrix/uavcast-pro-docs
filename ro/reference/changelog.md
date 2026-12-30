# Noutăți

> Ce s-a schimbat în fiecare versiune UAVcast-Pro v6, de la rescrierea în Rust din v6.0.0 la înregistrare, analiza zborului, sunet, RTK prin NTRIP și Fleet Manager.

Toate versiunile UAVcast-Pro v6, cele mai noi primele. Actualizați din **Aplicație → Actualizează aplicația** sau rulați din nou instalatorul.

## v6.6.7 (30 dec. 2026)

**Nou**

- **Camere de rețea (IP)**: o cameră IP sau un gimbal care trimite RTSP, pe portul Ethernet al dronei sau printr-un switch, poate fi acum adăugată ca oricare altă cameră. La **Cameră → Setările camerei**, ambele locuri de cameră oferă **Cameră de rețea (RTSP)…**. Fereastra completează adresa pentru camerele SIYI, ViewPro, Hikvision, Dahua, Axis și altele, iar **Testează conexiunea** arată ce trimite camera sau ce nu merge și ce trebuie verificat. O cameră de rețea folosește lista de stații la sol, legătura directă, previzualizarea în direct, înregistrarea, fluxul dublu și comutarea RC (între două camere, cu un comutator de pe emițătorul radio), și funcționează alături de o cameră USB sau CSI. Videoul H.264 și H.265 este trimis mai departe așa cum este, fără codificare pe dronă. Setările de imagine care nu se aplică sunt ascunse, iar **Codifică din nou pe dronă** le aduce înapoi. Drona așteaptă camera la pornire și se reconectează singură, iar pagina Cameră arată starea fiecărei camere de rețea și de ce nu trimite. Parola camerei rămâne pe dronă și nu mai este afișată niciodată. Sunetul de la o cameră de rețea nu este încă trimis mai departe. Vezi [Camere de rețea (IP)](https://docs.uavmatrix.com/ro/uavcast-pro/camera/network-camera/).

**Îmbunătățiri**

- **Gestionarea flotei**: pagina a fost refăcută în jurul unui singur lucru, conectarea dronei la Fleet Manager. Codul rămâne după reîncărcarea paginii, arată când a expirat și deschide Fleet Manager cu codul deja completat. **Conectat** înseamnă acum că Fleet Manager aude chiar drona, nu doar că drona este asociată. Vezi [Asociere cu gestionarea flotei](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/).

**Remedieri**

- După o întrerupere a internetului, drona putea înceta să raporteze către Fleet Manager până la repornire. Acum începe din nou să raporteze singură când internetul revine.

## v6.6.6 (25 dec. 2026)

**Nou**

- **36 de limbi**: UAVcast-Pro este acum disponibil în 36 de limbi în loc de 10. Cele noi sunt araba, bulgara, ceha, coreeana, croata, daneza, ebraica, filipineza, finlandeza, franceza, germana, greaca, hindi, indoneziana, japoneza, lituaniana, maghiara, malaeza, norvegiana, româna, sârba, slovaca, suedeza, thailandeza, ucraineana și vietnameza. Au fost traduse și textele care în celelalte limbi erau încă în engleză, de exemplu pe pagina Gestionarea flotei. Datele și numerele urmează limba aleasă, iar araba și ebraica sunt afișate de la dreapta la stânga. Unele mesaje trimise chiar de dronă, de exemplu de ce a eșuat legătura cu controlerul de zbor, sunt încă în engleză.
- **Meniu nou pentru limbi**: pagina de autentificare, meniul utilizatorului și pagina Aplicație folosesc acum același meniu, cu un steag lângă fiecare limbă și un câmp de căutare. Limba aleasă deja se păstrează.

**Îmbunătățiri**

- Textele lungi nu mai împing butoane și câmpuri în afara zonei vizibile pe paginile pentru cameră, controler de zbor, NTRIP, gestionarea flotei, stații la sol și harta zborului. Pe telefon se poate ajunge acum la instrumentele hărții de zbor care rămâneau în afara ecranului.
- Pagina Aplicație oferă o actualizare numai când este mai nouă decât versiunea instalată. Unei drone cu o versiune beta nu i se mai oferă ca actualizare o versiune stabilă mai veche.

**Remedieri**

- **Un microfon pierdut oprește sunetul doar pentru camera lui**: în flux dublu, deconectarea unei camere oprea sunetul ambelor și întrerupea imaginea celeilalte, iar sunetul nu revenea până la următoarea repornire. Acum cealaltă cameră își păstrează imaginea și sunetul, iar microfonul pierdut revine singur când este conectat din nou. Pagina Cameră arată eroarea audio doar pentru camera care și-a pierdut microfonul.
- Când drona nu putea contacta serverul de actualizări, pagina Aplicație spunea că aveți cea mai nouă versiune. Acum afișează **Nu se pot verifica actualizările**, cu un buton **Încearcă din nou**.

## v6.6.5 (22 dec. 2026)

**Nou**

- **Sunet AAC**: secțiunea Audio de pe pagina Cameră are o setare nouă, **Format**, cu **Opus** (implicit) sau **AAC**, pentru camera 1 și camera 2. Alegeți AAC când un server de streaming sau un player nu acceptă Opus. Un server RTMP poate prelua atunci imaginea și sunetul RTSP ale dronei fără să le recodifice. AAC se folosește și în înregistrări și în sunetul trimis către stațiile la sol și adaugă puțin mai multă întârziere decât Opus. Previzualizarea în direct are sunet în ambele formate. MavCraft trebuie să fie actualizat ca să redea AAC. Vezi [Alegerea între Opus și AAC](https://docs.uavmatrix.com/ro/uavcast-pro/camera/audio/#aac).

## v6.6.4 (18 dec. 2026)

**Nou**

- **Sunetul camerei prin legătura directă**: când sunetul unei camere este pornit și **Legătură directă** este pornită, MavCraft primește acum și sunetul, chiar dacă **Trimite sunetul către stațiile de sol** este oprit. MavCraft redă sunetul când îl porniți pentru acel video. Doar stațiile la sol aprobate pentru video primesc sunetul.
- **Sunet pentru camera 2**: în flux dublu, secțiunea Audio are acum **Audio cu camera 1** și **Audio cu camera 2**. Camera 2 poate folosi propriul microfon, orice alt dispozitiv de captură, tonul de test sau **Același sunet ca la camera 1**. Sunetul ei se redă în previzualizarea camerei 2 și ajunge la fiecare stație la sol pe portul video al camerei 2 + 2 (5603 implicit). Fiecare previzualizare arată propriul nivel audio.
- **Inversare și rotație pentru ambele camere** în modul de comutare (două camere, dintre care una trimisă la un moment dat): pagina Cameră listează setările ambelor camere, cu eticheta **LIVE** pe cea trimisă, ca să puteți inversa camera 2 fără să o comutați mai întâi.
- **Fiecare pagină în limba dumneavoastră**: circa 530 de texte pe limbă erau încă în engleză (camera, panoul de control, controlerul de zbor, stațiile la sol, VPN și paginile Aplicație și de conectare). Acum sunt traduse în toate cele zece limbi, la fel ca numele modurilor de zbor, descrierile și dialogurile de confirmare de pe harta de zbor. După o actualizare, browserul încarcă imediat noile traduceri.

**Îmbunătățiri**

- **Actualizările nu mai blochează pagina**: ecranul de actualizare rămânea la „Stopping UAVcast services...” (14%) până la terminarea instalării, iar o instalare eșuată lăsa pagina web și legătura cu controlerul de zbor oprite. Acum totul rămâne pornit în timpul instalării, iar fiecare serviciu repornește o dată, la final, pe noua versiune, așa că telemetria și video-ul se opresc doar câteva secunde. Progresul se actualizează și dacă pagina a ratat unele mesaje.
- **Nicio cameră atașată**: camera așteaptă acum o cameră în loc să repornească la fiecare 10 secunde, așa că pagina Cameră și panoul de control nu mai trec între **LIVE** și oprit. Pagina Cameră afișează **Se așteaptă o cameră**, panoul de control afișează **Nicio cameră găsită**, iar transmisia pornește singură când este conectată o cameră.
- **Panoul de control**: fără **Legătura s-a oprit** și **1 problemă** false în primele secunde după deschidere, cu controlerul de zbor conectat. Timpul de funcționare se afișează în limba dumneavoastră și arată „1 h 44 min” în loc de „0 days 1 hours 44 minutes”. Numele procesorului nu mai repetă producătorul („Intel Intel(R) …”).
- **Moduri de zbor**: ArduPlane listează acum **Manual** și **Antrenament**, ArduSub listează **Manual**, iar decacopterele primesc o listă de moduri.
- **Rețele**: când **Interfețe pentru streaming** este gol, pagina explică de ce: NetworkManager nu controlează nicio interfață pe această placă, deci video-ul și telemetria folosesc ruta implicită a sistemului.
- **Jurnalele de acțiuni** de pe pagina Controler de zbor nu mai sunt umplute cu mesajele despre fișierul misiunii de fiecare dată când se deschide harta de zbor.
- Instalatorul nu se mai oprește la primul pas pe sistemele fără comanda `ping`.

**Remedieri**

- ArduPilot afișa „No ap_message for mavlink id (252)” la fiecare conectare, iar mesajul era trimis mai departe la fiecare stație la sol. UAVcast-Pro nu mai cere fluxuri pe care ArduPilot nu le are.
- **RTL** pe un submarin era mereu respins; acum trece în modul Surface. **Orbitare nelimitată** pe un rover era mereu respinsă; acum trece în modul Loiter.
- HDOP și VDOP erau afișate de 100 de ori prea mari (de exemplu 121.00 în loc de 1.21), iar cardul de pe hartă care eticheta HDOP-ul folosea metri.
- Altitudinea și viteza ascensională la sol puteau afișa „-0.0”.
- Pe avioane, caseta vitezei aerodinamice de pe HUD era în afara liniei centrale, iar „GS” era desenat peste bandă.
- Verificarea conexiunii cu controlerul de zbor afișa de două ori numele portului, de exemplu „Hardware UART (ttyS0) (ttyS0)”.
- Legătura **dispozitive compatibile** de pe pagina Modem nu făcea nimic, iar câmpurile PPP erau înghesuite.

## v6.6.3 (17 dec. 2026)

**Îmbunătățiri**

- **Fluxul dublu continuă când o cameră se deconectează**: cu două camere USB, scoaterea uneia (sau un conector slăbit care se zguduie în zbor) oprea ambele, iar prima cameră revenea abia după ce a doua era scoasă manual. Acum se oprește doar camera pierdută. Cealaltă continuă să trimită către fiecare stație la sol și către previzualizarea ei, iar sunetul nu se oprește. Camera pierdută revine singură când este conectată din nou, și atunci când revine ca alt dispozitiv `/dev/video`. O cameră lipsă sau care nu se poate deschide la pornire nu mai împiedică pornirea celeilalte.
- **Lista de camere rămâne actualizată**: lista de camere de pe pagina Cameră se reîmprospătează când deschideți meniul unei camere și la fiecare 15 secunde, astfel încât o cameră conectată mai târziu apare în **Adaugă cameră**.
- **Inversare pentru camerele USB**: **Inversare orizontală** și **Inversare verticală** sunt acum pe pagina Cameră (și în setările fluxului dublu) și pentru camerele USB, nu doar pentru camerele Raspberry Pi. Dacă imaginea este oglindită și textul se citește invers, activați **Inversare orizontală**.
- **Rotație mai clară**: butoanele **Rotație** arată acum cum este montată camera, privită din spate: **Drept**, **Rotit spre dreapta**, **Cu susul în jos** sau **Rotit spre stânga**, cu o mică ilustrație. Video-ul este readus drept.

**Remedieri**

- Cu procesare video hardware (GPU), rotația se pierdea când era activată și inversarea, deci 180° plus **Inversare orizontală** dădea doar inversarea. Acum rotația și inversarea se aplică amândouă, la fel ca la procesarea software.

## v6.6.2 (14 dec. 2026)

**Remedieri**

- **Previzualizarea în direct pe Raspberry Pi**: previzualizarea de pe pagina Cameră de pe Raspberry Pi și de pe alte plăci arm64 arăta „could not load reader.js” și nu reda nimic. Funcționează din nou, iar previzualizarea reîncearcă singură dacă playerul nu se încarcă din prima, inclusiv într-o fereastră care avea în cache eroarea veche.
- **Video fluid de la camerele USB cu rata de cadre pe Automat**: Automat putea alege un mod brut pe care camera îl rula doar la 5 fps (frecvent la 1080p prin USB 2.0), așa că video-ul era sacadat și îngheța câteva secunde după orice pachet pierdut. Acum Automat folosește MJPEG la aceeași dimensiune, la cea mai bună rată de până la 30 fps, și trimite un cadru cheie la fiecare secundă, ca imaginea să revină repede.
- **Diagnostic în timp real** de pe pagina Cameră arată rata reală de biți și starea de transmisie pentru fiecare stație la sol. Înainte, stațiile puteau arăta circa 1 kbit/s și **Nu se trimite**, deși video-ul ieșea.

## v6.6.1 (13 dec. 2026)

**Nou**

- **Actualizări semnate**: fiecare actualizare UAVcast-Pro este acum semnată de UAVmatrix, iar drona verifică semnătura înainte să șteargă sau să dezarhiveze ceva. O actualizare care nu trece verificarea, sau care a fost făcută pentru alt canal, alt tip de placă sau altă versiune, este refuzată, iar drona rămâne pe versiunea pe care o are. Comanda de instalare verifică și ea semnătura.

**Îmbunătățiri**

- Când o actualizare eșuează, pagina Aplicație spune acum de ce: descărcarea a eșuat, pachetul nu a trecut verificarea semnăturii sau instalarea s-a oprit la jumătate.

## v6.6.0 (11 dec. 2026)

**Nou**

- **Legătură directă**: zburați cu MavCraft prin 4G/5G de oriunde, fără VPN de configurat. Porniți-o la **Stații la sol → Legătură directă**, lipiți **Connect ID**-ul dronei în MavCraft, apoi aprobați stația la sol scriind codul din șase cifre pe care îl afișează. Legătura este criptată cap la cap (cu schimb de chei post-cuantic) și merge peer to peer; serverul UAVmatrix doar prezintă cele două capete și releează traficul când o cale directă este blocată. Pornirea ei necesită un cont de administrator, iar legătura rămâne oprită pe o dronă care nu are unul.
- **Stații la sol** redesenate: destinațiile IP într-un singur tabel, cu un comutator pornit/oprit pe fiecare rând, și un panou lateral pentru adăugarea sau editarea uneia, cu presetări pentru Mission Planner, QGroundControl și MavCraft. **Care dintre ele îmi trebuie?** deschide o diagramă animată care explică destinațiile IP și legătura directă.
- **Panoul de control** redesenat ca o cale live a legăturii: controlerul de zbor și camera, acest dispozitiv, fiecare rețea (celular, Ethernet, Wi-Fi, VPN), apoi stațiile la sol și RTK, cu starea fiecăruia și ce circulă între ele. Traficul de rețea pe interfață, memoria și stocarea sunt mai jos.
- **Interfețe pentru streaming** pe pagina Rețele: alegeți ordinea Ethernet, Wi-Fi și celular, opriți o interfață și folosiți **Failover automat** ca să săriți peste o interfață fără internet. Fără o ordine salvată, Ethernet și modemul vin acum înaintea Wi-Fi-ului, astfel încât fluxul nu mai rămâne pe Wi-Fi-ul de acasă când este conectat un modem.
- **VPN** are propria pagină la **Rețele → VPN**, cu o configurare în 1-2-3 pentru ZeroTier sau Tailscale și adresa VPN a dronei, cu un buton de copiere.
- Pagina **Cameră** redesenată: toate setările într-o singură listă, cu previzualizarea în direct, starea fluxului și destinația video fixate în dreapta.
- **Codificare video hardware**: camera codifică H.264 pe GPU-ul sau codificatorul video al plăcii, când are unul (VA-API Intel/AMD, NVIDIA, Jetson, Rockchip, camerele USB ale Raspberry Pi 4 și alți codificatori V4L2), ceea ce folosește mult mai puțin CPU. UAVcast-Pro verifică dacă codificatorul ține ritmul ratei de cadre și trece pe software în caz contrar. Alegeți-l cu noua setare **Codificator**; pagina Cameră spune care este în uz și de ce.
- **Diagnostic în timp real** pe pagina Cameră: CPU-ul camerei, rata de cadre și rata de biți față de setări, ce trimite camera, cadrele pierdute ale camerei, codificatorul folosit și starea de transmitere a fiecărei stații la sol.
- **Previzualizarea în direct**: playerul are o întârziere mai mică, arată întârzierea curentă și recuperează singur când rămâne în urmă.
- **Numele plăcii**: denumiți fiecare dronă din **Aplicație → Nume placă**. Numele apare în bara de sus și în fila browserului și este trimis către Fleet Manager și MavCraft.
- Pagina **Aplicație** redesenată, cu mesaje clare despre licență: fiecare problemă (cheie necunoscută, toate dronele folosite, expirată, fără internet) spune ce s-a întâmplat și oferă butonul care o rezolvă. **Schimbă cheia** pornește de la cheia completă actuală (doar administratori).
- Pagină nouă de **Conectare**: Tab trece direct de la numele de utilizator la parolă, **Alt+F8** arată sau ascunde parola, iar o instalare nouă cere să creați contul de administrator.
- **Harta de zbor**: fiecare vehicul are o pictogramă pentru cadrul său (quad, hexa, octo, elicopter, avion, VTOL, rover, barcă, submarin și altele), iar un vehicul care pierde legătura este estompat la ultima poziție și marcat **Fără legătură**.

**Îmbunătățiri**

- **Camera pornește singură** după o repornire sau o actualizare. **Oprirea** rămâne reținută până când apăsați **Pornește**, iar modificările setărilor camerei se aplică fără repornire manuală.
- O stație la sol lentă nu mai poate ține pe loc video-ul pentru celelalte sau pentru previzualizarea în direct.
- **Camerele USB**: modurile pe care camera le oferă doar ca MJPEG funcționează acum, iar 5, 10 și 15 fps pot fi alese.
- **Controlerele de zbor pe cabluri USB-serial** (FTDI, CP210x, CH340, PL2303) funcționează mai fiabil: instalatorul oprește managerul de modem și driverele braille care le-ar captura și setează o latență FTDI mai mică. Pe calculatoarele x86, **Serial automat** încearcă mai întâi cablurile USB-serial, iar porturile seriale goale nu mai sunt oferite.
- UAVcast-Pro rulează acum **complet în Rust** pe dronă (fără Node.js, Redis sau Python), iar descărcarea este cu circa 25 MB mai mică.
- Instalatorul are un aspect nou în terminal: o listă de pași cu progres, un rezumat cu adresa web la final și un mesaj clar de eroare dacă ceva eșuează.
- Revenirea la o versiune mai veche, din pagina Aplicație sau cu instalatorul, funcționează din nou.
- Butoanele **Copiază** funcționează când UAVcast-Pro este deschis prin `http://` simplu. Dacă browserul tot blochează copierea, textul este selectat pentru dumneavoastră.
- Setarea **Limbă** nu mai este goală la o instalare nouă când limba browserului nu este printre cele zece acceptate.
- Fișierul de diagnostic din descărcările de jurnale include mai multe detalii despre sistem, USB, dispozitivele video și SSH, pentru suport.
- Paginile redesenate poartă o etichetă **Nou** în bara laterală până le deschideți.
- Turul ghidat a fost eliminat.

## v6.5.3 (4 dec. 2026)

**Nou**

- Comutatorul **Flux RTSP** de pe pagina Cameră, cu un nume de utilizator și o parolă opționale. Alte dispozitive pot prelua video-ul prin RTSP (portul 8554) doar cât timp comutatorul este pornit și, dacă este setat un nume de utilizator, trebuie să se conecteze. Previzualizarea în direct din browser nu este afectată. **RTSP este oprit după actualizare**: dacă un calculator de înregistrare, un player video sau o stație la sol trage video-ul prin RTSP, porniți **Flux RTSP**.
- **Alarmă failsafe în Fleet Manager**: când controlerul de zbor declanșează un failsafe, drona îl raportează, iar Fleet Manager arată **Failsafe activ** cu motivul, de exemplu *Failsafe radio*. Alarma dispare când controlerul de zbor șterge failsafe-ul.
- **Viteza aerodinamică pentru avioane și VTOL**: vizualizarea din cabină și playerul de analiză a zborului arată întâi viteza aerodinamică, cu viteza față de sol dedesubt. Viteza față de sol este marcată ca nesigură fără fix GPS 3D.

**Îmbunătățiri**

- Stațiile la sol cu **Doar citire** nu mai pot schimba nimic la vehicul: scrierile de parametri, încărcările de misiune, comenzile și suprascrierea RC venite de la ele sunt blocate. Înainte, Doar citire nu bloca scrierea parametrilor.
- Instalatorul funcționează acum pe **orice placă arm64** (Jetson, Orange Pi, Banana Pi și altele), nu doar pe Raspberry Pi. Pachetele camerei Raspberry Pi și configurarea portului serial se aplică doar pe un Pi.
- Un **Port server** personalizat de pe pagina Aplicație este păstrat la actualizare (versiunile anterioare îl resetau la 80). Sunt acceptate doar numere de port întregi, de la 80 la 65535.
- **Dezinstalarea** funcționează din nou. Cere confirmare și păstrează înregistrările de zbor, dacă nu adăugați `--delete-recordings`.
- **RTK**: mesajele mari de corecție (cum sunt MSM7 cu mulți sateliți) sunt acum trimise către GPS, nu eliminate.
- Când autentificarea a expirat, UAVcast-Pro spune acum **ați fost deconectat** și deschide pagina de conectare, apoi vă readuce pe pagina unde erați. Înainte, apăreau erori fără legătură, precum *Insufficient permissions*.
- Un port video pentru Camera 2 setat manual este păstrat când Fleet Manager actualizează destinațiile stațiilor la sol.
- Linkuri corectate către documentație.

## v6.5.2 (21 nov. 2026)

- Remediat: activarea camerei putea afișa **„Insufficient permissions”**.
- Remediat: camera se oprea când **previzualizarea în direct** era oprită în timp ce înregistrarea era pornită. Fluxul video către stația la sol continuă acum, iar previzualizarea și înregistrarea revin singure când serverul video este din nou disponibil.
- Remediat: serviciul camerei se putea bloca după o repornire automată a video-ului, până când serviciul era repornit.

## v6.5.1 (16 nov. 2026)

**Nou**

- **Înregistrare pe cameră**: înregistrați camera 1 și camera 2 dintr-un clic de pe harta de zbor sau automat cât timp drona este armată. Înregistrarea folosește fluxul deja codificat, deci nu costă CPU în plus și nu întrerupe niciodată video-ul în direct către stația la sol.
- **Gestionarea stocării**: înregistrați pe discul intern, pe o unitate USB sau pe un SSD, păstrați o rezervă de spațiu liber și ștergeți automat cele mai vechi înregistrări înainte ca discul să se umple (sau opriți înregistrarea în schimb).
- Pagina **Cameră → Înregistrări**: fiecare zbor cu video-ul și telemetria lui, miniaturi, o insignă care arată înregistrarea în curs, descărcări MP4 și ștergere (doar video, sau video și telemetrie).
- **Playerul de analiză a zborului**: video-ul unui zbor împreună cu traseul de pe hartă, vizualizarea din cabină și datele de zbor pe o singură cronologie, cu marcaje pentru armare, dezarmare și modurile de zbor, viteză de la 0,5× la 4× și aspecte pentru două camere.
- Setarea **Înregistrează telemetria**: Când este armată (implicit), Mereu, cât timp este conectată sau Oprit.
- Butonul **ARMARE / DEZARMARE** de pe harta de zbor, care cere mereu confirmare. Verificările de siguranță ale controlerului de zbor decid în continuare.
- Lista **Mesaje** de pe harta de zbor: fiecare mesaj al controlerului de zbor, cu problemele actuale de pre-armare afișate separat. Mesajele care sosesc în rafale nu se mai pierd.
- **APN automat**: lăsați APN-ul gol și UAVcast-Pro găsește APN-ul potrivit pentru cartela SIM și îl reține.

**Îmbunătățiri**

- **Șterge misiunea** șterge acum misiunea din controlerul de zbor și așteaptă confirmarea lui; înainte doar o ascundea pe hartă.
- Altitudinea **AGL** arată acum înălțimea față de punctul de decolare (arăta înălțimea deasupra nivelului mării).
- **Vizualizarea din cabină** redesenată, astfel încât niciun text nu se suprapune la nicio dimensiune a panoului; panoul lateral are un mâner vizibil pentru redimensionare.
- **Fereastra camerei** redesenată: păstrează forma proprie a camerei (fără benzi negre), cu comenzi care apar când treceți cursorul peste ea.
- **Latență video mai mică pe Raspberry Pi 5**: aproximativ jumătate din CPU, fără bufferizare a cadrelor și rată completă de cadre pe camerele CSI.
- Previzualizarea în direct se recuperează singură dacă serverul video repornește.
- **Utilizatorii cu drept doar de citire** pot urmări tot, dar nu mai pot controla drona sau înregistrările.
- Conectarea automată a modemului este reparată pe Ubuntu și pe alte sisteme netplan; un modem conectat se conectează acum automat implicit.
- Conexiuni mai robuste ale modemului, inclusiv pentru modemurile care s-au conectat fără să primească o adresă de internet.
- Pagina modemului arată informațiile imediat ce se deschide.
- Versiunea instalată este afișată în bara laterală.

## v6.5.0 (9 nov. 2026)

- **Sunet de la cameră** nou: sunet de la un microfon USB sau de la microfonul încorporat al unei camere USB, codificat în Opus. Microfonul camerei este ales automat când are unul.
- Sunetul este transportat în **previzualizarea în direct** (activați sunetul playerului ca să-l auziți) și poate fi trimis către fiecare stație la sol ca flux RTP/Opus separat, pe **Port video + 2**, pentru receptoarele GStreamer sau VLC.
- **Indicator de sunet** nou pe pagina Cameră: un indicator de nivel în timp real, dispozitivul activ și un motiv clar, în limbaj simplu, dacă sunetul nu a putut porni. Un microfon defect nu întrerupe niciodată video-ul.
- Selectarea unei camere care nu poate livra rezoluția setată nu mai oprește video-ul: fluxul trece la cea mai mare dimensiune acceptată, iar jurnalul spune ce rezoluție să alegeți.
- O eroare video fatală repornește acum automat fluxul.
- **Recuperare NTRIP/RTK mai rapidă**: după o scurtă întrerupere a internetului, corecțiile reiau în câteva secunde, nu în până la aproximativ 18 minute. O conexiune cu serverul care tace este detectată în 15 s și reconectată.
- **Comutatorul de telemetrie controlează acum complet accesul**: routerul de telemetrie nu mai acceptă conexiuni TCP pe portul 5760, deci o stație la sol cu telemetria dezactivată nu primește date. Dacă v-ați conectat prin TCP 5760, adăugați PC-ul ca stație la sol și conectați-vă prin UDP.
- Oprirea **Activează punctul final** pe o stație la sol oprește acum și video-ul și sunetul ei, nu doar telemetria.
- Straturile Light și Dark ale hărții de zbor nu mai afișează „API key required”.
- Etichetele de altitudine redenumite în termeni aviatici: **Rel → AGL** și **MSL → AMSL**.
- Remediată problema în care acțiunile serviciilor (comutatorul previzualizării în direct, pornirea și oprirea camerei) eșuau în instalările de dezvoltare.

## v6.4.3 (2 oct. 2026)

- **Conexiunea cu controlerul de zbor, refăcută pentru fiabilitate**: legătura se reconectează singură după o repornire a controlerului de zbor, după o defecțiune trecătoare USB sau după o pornire târzie.
- Port și **rată baud automate** noi, implicite, și după actualizare: UAVcast-Pro găsește controlerul de zbor, reține ce a funcționat și îl urmărește dacă se schimbă numele dispozitivului.
- Buton nou **Detectare automată** și **Verificarea conexiunii** în timp real pe pagina Controler de zbor, care arată pas cu pas dacă dispozitivul este găsit, dacă sosesc date și dacă telemetria ajunge la fiecare stație la sol, cu o remediere în limbaj simplu pentru prima problemă găsită.
- Telemetria și video-ul **pornesc la alimentare fără să aștepte internetul**, și încep transmisia imediat ce conexiunea este activă, oricât ar dura modemul.
- **Cardul de stare** al panoului de control, redesenat, cu un rezumat general al stării, tipul fixului GPS, bateria, semnalul celular, traficul stațiilor la sol și un avertisment de alimentare (subtensiune).
- **Descărcările de jurnale** includ acum un instantaneu `diagnostics.txt` (setări, porturi seriale, evenimente de alimentare și USB).
- Alegerea tipului de controler a fost eliminată (doar ArduPilot), iar setările conexiunii se aplică instant, fără repornire.

## v6.4.2 (26 iul. 2026)

- Instalări mai fiabile pe plăci cu putere redusă (Pi Zero 2 W), cu o estimare realistă a timpului.
- Jurnalizare completă și persistentă pe toate serviciile, grupată în arhiva de jurnale descărcabilă, și jurnalizare mai clară a conexiunii cu controlerul de zbor.
- Remediat: o adresă IP de destinație lipsă sau nevalidă putea strica conexiunea cu controlerul de zbor. Astfel de adrese sunt acum respinse în interfață și sărite de routerul de telemetrie.

## v6.4.1 (9 iul. 2026)

- Transmitere nouă cu **două camere**: transmiteți două camere în același timp, fiecare cu propria rezoluție, FPS și rată de biți.
- **Indicator nou al încărcării CPU** pe pagina Cameră, care avertizează când codificarea H.264 software se apropie de limită.
- **Harta de zbor** arată o fereastră video pentru fiecare flux activ, pe care o puteți ascunde ca file în partea de jos a hărții.
- Instalatorul rezolvă pachetele camerei redenumite (`rpicam-apps` → `rpicam-apps-core`) și plugin-urile GStreamer, reparând instalările pe Raspberry Pi OS și Debian mai noi.
- Transmiterea CSI trece la un lanț GStreamer x264 când rpicam-apps nu are suport H.264 (Raspberry Pi OS Lite / Debian trixie pe Pi 5).
- Transmiterea cu mai multe camere și cu flux dublu pornește fiabil pe fiecare sistem de operare suportat, cu recuperare automată dacă fluxul se blochează.
- Rezoluțiile nesuportate nu mai opresc pornirea camerei (inclusiv **Potrivește rezoluția Camerei 1**): captura trece pe o alternativă, iar ieșirea este scalată.

## v6.4.0 (20 mai 2026)

- Pagină nouă **Fluxuri de date**: panouri personalizate de telemetrie cu grafice, indicatoare, sparkline-uri și plăci numerice legate de orice valoare MAVLink sau semnal `NAMED_VALUE_FLOAT`. Mai multe panouri, aspect cu glisare și redimensionare, istoric păstrat la reîncărcarea paginii.
- **Injectori de telemetrie** noi (Controler de zbor → Injectori): introduc date de la senzori externi în fluxul MAVLink, prin HTTP, UDP sau serial, ca `NAMED_VALUE_FLOAT` / `NAMED_VALUE_INT`. Ascultătorii pornesc la pornire, fără ca interfața web să fie deschisă.
- Filă nouă **NTRIP / RTK**: conectați-vă la un server NTRIP, răsfoiți punctele lui de montare și transmiteți corecții RTCM către controlerul de zbor, inclusiv către serverele cu TLS.
- Mulțumim lui Bobby Russell pentru cererea de funcționalitate și pentru feedback-ul de la zborurile lui cu balonul la mare altitudine, care au inspirat Fluxurile de date și injectorii.

## v6.3.2 (13 apr. 2026)

- Actualizări ale dependențelor pentru securitate și performanță (Vite, Axios, bibliotecile backend și frontend, crate-urile Rust).

## v6.3.1 (20 mar. 2026)

- Remediat instalatorul pe Raspberry Pi Compute Module.
- Mai multe opțiuni de rată baud pentru telemetria serială.
- Gestionare mai bună a erorilor și feedback mai clar.
- Actualizări ale dependențelor.

## v6.3.0 (19 feb. 2026)

- **Gestionarea flotei** nouă: conectați dispozitive UAVcast-Pro la Fleet Manager ca să monitorizați și să gestionați toată flota dintr-un singur loc.
- Aspect unitar pentru UAVcast-Pro, Fleet Manager și magazin.
- Previzualizare în direct pentru lanțuri personalizate cu fluxuri RTSP, pe pagina Cameră.

## v6.2.3 (12 ian. 2026)

- Mai multe camere CSI apar fiecare ca dispozitiv separat (de exemplu „Raspberry Pi Camera 0 - imx219” și „Raspberry Pi Camera 1 - imx708”).
- Rezoluțiile camerelor CSI și FPS-ul maxim sunt detectate din senzorul conectat.

## v6.2.2 (5 ian. 2026)

- Categorii în bara laterală.
- Remediată restaurarea aplicației dintr-un backup al bazei de date.
- Pictograme mai bune pentru harta de zbor.
- Legătură către jurnalul modificărilor în cardul de actualizare.
- Remediată salvarea înregistrărilor în dosarul greșit.
- Instalatorul adaugă `rpicam-apps` pe Ubuntu și Debian de pe Raspberry Pi pentru camerele CSI și mărește memoria CMA (128 MB → 512 MB) în `config.txt` pentru configurațiile cu mai multe camere.
- Remediată comutarea manuală a camerelor după dezactivarea comutării pe canal RC.
- Remediat: datele MAVLink nu se încărcau pe filele Radio și Inspector fără reîncărcarea paginii.

## v6.2.1 (29 dec. 2025)

- Limba chineză (tradițională).
- Validare îmbunătățită a licenței; unii utilizatori nu puteau anula înregistrarea dispozitivelor vechi.

## v6.2.0 (20 dec. 2025)

- **Suport arm64 și amd64**: UAVcast-Pro nu mai este limitat la Raspberry Pi și rulează pe NVIDIA Jetson, calculatoare x86/x64 și alte dispozitive arm64/amd64.

## v6.1.0 (7 dec. 2025)

- **Suport pentru două camere** cu comutare instantanee din interfață sau dintr-un canal RC (canalele 1–18).

## v6.0.5

- Remediat faptul că portul de telemetrie nu era salvat când diferea de 14550.
- Remediate conflictele de nume ale punctelor finale când mai multe destinații au aceeași adresă IP și porturi diferite.

## v6.0.4

- Suport pentru toate tipurile de vehicule ArduPilot, inclusiv VTOL.
- Gestionare mai stabilă a conexiunii MAVLink.

## v6.0.3

- Pagină nouă **Analiza zborului**, cu date MAVLink în grafice.
- Înregistrare MAVLink într-un fișier, pentru analiză.
- Permisiuni mai stricte pentru utilizatorii cu drept doar de citire.

## v6.0.2

- ID-ul sistemului MAVLink și versiunea MAVLink sunt detectate de la controlerul de zbor.

## v6.0.1

- Instalator mai fiabil pe dispozitive cu resurse reduse, precum Raspberry Pi Zero 2 W.
- Configurare UART mai bună pe Pi Zero 2 W.

## v6.0.0

- Versiune majoră: backend-ul a fost rescris în Rust pentru performanță și consum mai mic de resurse, iar pachetul este cu circa 70% mai mic.
- Pagini noi: **Harta de zbor**, **Mission Planner**, **Inspector MAVLink** și **Radio**.
- Setare nouă de **Prioritate rețea** pentru alegerea între Wi-Fi și modem.
- **Gestionarea utilizatorilor** nouă, cu roluri.
- Gestionare nouă a camerelor și previzualizare în direct bazată pe MediaMTX.
- v6 folosește o bază de date nouă: setările din v4 și v5 nu pot fi importate.

Source: https://docs.uavmatrix.com/ro/reference/changelog/
