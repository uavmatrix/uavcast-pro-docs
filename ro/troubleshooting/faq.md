# Întrebări frecvente

> Răspunsuri scurte despre hardware-ul UAVcast-Pro, modemurile LTE, stațiile la sol, porturi, utilizarea offline, licențiere, actualizări, înregistrare și asocierea cu Fleet Manager.

## Hardware și configurare

### Am nevoie de un modem LTE?

Nu. UAVcast-Pro funcționează prin orice conexiune IP: 4G/LTE, Wi-Fi sau Ethernet. Modemul vă permite să zburați dincolo de raza Wi-Fi. Mulți operatori fac testele pe Wi-Fi și trec pe modem înainte de zbor, din **Rețele → Prioritate rețea → Prioritate modem (mod exterior)**.

### Ce calculatoare pot rula UAVcast-Pro?

Orice placă sau PC Linux pe 64 de biți, arm64 sau amd64, cu Raspberry Pi OS, Debian sau Ubuntu: Raspberry Pi Zero 2 W, 3, 4 și 5, NVIDIA Jetson, Orange Pi și minicalculatoare x86. Un Raspberry Pi 4 sau 5 este alegerea confortabilă pentru video. Vezi [Hardware suportat](https://docs.uavmatrix.com/ro/reference/supported-hardware/).

### Ce controlere de zbor sunt suportate?

Orice controler de zbor care vorbește MAVLink prin USB sau printr-un port TELEM: ArduPilot (Copter, Plane, Rover, VTOL și celelalte tipuri de vehicule) și PX4, pe plăcile din familiile Pixhawk și Cube, Matek și altele asemănătoare. Telemetria, video-ul și rutarea către stațiile la sol funcționează cu oricare dintre ele. Butoanele de mod de zbor din Harta de zbor și din Fleet Manager folosesc numele modurilor ArduPilot; cu PX4, schimbați modurile din stația la sol.

### Pot să mă conectez prin portul USB al controlerului de zbor?

Da, și este cea mai simplă variantă: conectați-l și lăsați **Port** pe **Automat**. Folosiți un cablu scurt care transmite date. Vezi [Heartbeat MAVLink lipsă](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/) dacă nu este găsit.

## Stații la sol și rețea

### Ce stații la sol funcționează?

Orice software care primește MAVLink prin UDP, inclusiv QGroundControl, Mission Planner și MAVProxy. Video-ul este H.264 prin RTP/UDP, pe care QGroundControl și Mission Planner îl redau direct. GStreamer și VLC funcționează și ele: vezi [Stații la sol și video](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/).

### Pot mai multe stații la sol să urmărească în același timp?

Da. Adăugați câte o destinație pentru fiecare calculator, sub **Stații la sol**, fiecare cu propriile comutatoare pentru video și telemetrie. Folosiți **Doar citire** pentru stațiile care trebuie doar să urmărească. Vezi [Transmiterea către mai multe stații la sol](https://docs.uavmatrix.com/ro/guides/multiple-ground-stations/).

### Ce porturi folosește UAVcast-Pro?

Implicit, telemetria merge pe UDP **14550**, iar video-ul pe UDP **5600** de la fiecare stație la sol. A doua cameră folosește portul video + 1, iar audio portul video + 2. Interfața web este pe portul **80**. Lista completă este în [Porturi și protocoale](https://docs.uavmatrix.com/ro/reference/ports-and-protocols/).

### Am nevoie de redirecționare de porturi pe router?

Nu. Prin 4G, puneți drona și stația la sol în același VPN: VPN-ul Fleet Manager (inclus în licență), sau propria rețea Tailscale ori ZeroTier. Drona trimite telemetria și video-ul la adresa VPN a stației la sol. Vezi [Zborul dincolo de vederea vizuală prin 4G](https://docs.uavmatrix.com/ro/guides/bvlos-4g/).

### Pot să mă conectez în continuare prin TCP 5760?

Nu. Din versiunea v6.5.0, TCP 5760 este închis, astfel că primesc date doar stațiile la sol pe care le adăugați. Adăugați calculatorul ca destinație și folosiți UDP.

### Funcționează fără internet?

Da. Legătura cu controlerul de zbor, telemetria și video-ul pornesc la alimentare fără să aștepte internetul, deci funcționează o rețea Wi-Fi locală sau o legătură radio. Activarea licenței necesită internet o singură dată. După aceea, o verificare eșuată a licenței din cauza unei conexiuni pierdute nu dezactivează dispozitivul.

## Licență și cont

> Aveți nevoie de o licență UAVcast-Pro ca să activați drona. Cumpărați una din magazinul UAVmatrix.
>
> [Cumpărați UAVcast-Pro](https://uavmatrix.com/ro/checkout) · [Vedeți planurile și prețurile](https://uavmatrix.com/ro/products)

### Licența nu se activează. Ce fac acum?

Vezi [Licența nu se activează](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/). Cauzele obișnuite sunt o cheie scrisă greșit, lipsa unui loc liber pentru dispozitiv sau lipsa internetului pe dispozitiv.

### Ce se întâmplă când expiră licența?

UAVcast-Pro este blocat: interfața web deschide doar **Aplicație**, iar telemetria, video-ul și celelalte servicii se opresc până la reînnoire. Reînnoiți în magazin înainte de data expirării, apoi validați cheia pe dronă. Vezi [Când expiră o licență](https://docs.uavmatrix.com/ro/get-started/license-activation/#when-a-license-expires).

### Este Fleet Manager inclus în licența mea?

Da. Fleet Manager, împreună cu VPN-ul său, este inclus în licența UAVcast-Pro fără costuri suplimentare.

### Am înlocuit cardul SD. Am nevoie de o licență nouă?

Nu, dar dispozitivul este considerat nou și ocupă un loc. Anulați înregistrarea vechii intrări din **Aplicație → Manager de licențe → Dispozitive activate**.

### Fleet Manager este un produs separat?

Fleet Manager este panoul web UAVmatrix pentru gestionarea mai multor drone, la [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Este inclus în licența UAVcast-Pro. Vă conectați cu contul dumneavoastră uavmatrix.com, iar fiecare dronă asociată are nevoie de o licență UAVcast-Pro activă, deținută de un membru al organizației dumneavoastră. Vezi [Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/).

### Cum asociez o dronă cu Fleet Manager?

În UAVcast-Pro, deschideți **Gestionarea flotei** și apăsați **Conectare la Fleet Manager**. Introduceți codul din 8 cifre în Fleet Manager, la **Flotă → Asociază dispozitiv**, în maximum 5 minute. Vezi [Asocierea primului UAV](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/) și, dacă eșuează, [Codul de asociere nu este valid sau a expirat](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/).

## Actualizări și date

### Cum actualizez UAVcast-Pro?

Mergeți la **Aplicație → Actualizează aplicația**, alegeți o versiune la **Selectează versiunea de actualizat** și apăsați **Actualizează acum**. Dacă cardul afișează **Repornire în așteptare**, apăsați **Repornește acum**. Puteți rula și din nou instalatorul.

### Pot importa setările din v4 sau v5?

Nu. v6 folosește o bază de date nouă, deci configurați din nou după o instalare nouă. În interiorul v6, folosiți **Aplicație → Bază de date → Fă backup bazei de date** și **Restaurează baza de date** pentru a muta setările între instalări.

### Poate UAVcast-Pro să înregistreze video?

Da, din versiunea v6.5.1. Înregistrează camerele 1 și 2 din harta de zbor, sau automat cât timp drona este armată, împreună cu un jurnal de telemetrie. Vezi [Înregistrarea zborurilor și analiza lor](https://docs.uavmatrix.com/ro/guides/recording-flight-review/).

### Unde își păstrează UAVcast-Pro fișierele?

În `/opt/uavcast-pro`: baza de date `uavcast.db`, `logs/`, `recordings/` și `missions/`. Vezi [Servicii și fișiere](https://docs.uavmatrix.com/ro/reference/services-and-files/).

### Mi-am uitat parola de administrator.

Interfața web nu are resetare a parolei. Alt administrator poate să vă șteargă utilizatorul din **Utilizatori** și să îl creeze din nou. Dacă ați fost singurul administrator, recuperarea nu este self-service: scrieți la **[support@uavmatrix.com](mailto:support@uavmatrix.com)** cu detaliile listate la [Ați uitat parola de administrator](https://docs.uavmatrix.com/ro/uavcast-pro/users/#forgot-the-admin-password).

### Unde pot obține ajutor?

Colectați jurnalele cum se descrie în [Colectarea jurnalelor pentru suport](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) și scrieți la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, sau întrebați pe [serverul Discord UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/ro/troubleshooting/faq/
