# Corecțiile RTK nu sosesc

> NTRIP blocat în starea de conectare, fără RTCM redirecționat sau fără RTK fixat? Verificați gazda casterului, portul, punctul de montare, datele de autentificare, GGA în amonte și receptorul GPS.

Sub **Controler de zbor → NTRIP / RTK**, starea nu ajunge la **Trimite corecții**, **Mesaje RTCM redirecționate** rămâne la zero, sau corecțiile curg, dar controlerul de zbor nu trece niciodată de **Fix 3D** sau **RTK float**.

Lanțul are patru verigi: internet → caster → UAVcast-Pro → controlerul de zbor → receptorul GPS. Găsiți prima verigă care se rupe.

![Fila NTRIP / RTK cu panoul de stare, contoarele, linia de răspuns a casterului și cardul Calitatea GPS](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--ntrip.webp)

*Controler de zbor → NTRIP / RTK pe un echipament fără caster configurat: starea Dezactivat, contoarele la zero și Răspunsul casterului gol. Starea sănătoasă este Trimite corecții, cu răspuns 200 de la caster și contoare în creștere.*

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Starea Se conectează sau Eroare, fără răspuns de la caster | Gazdă sau port greșit, nepotrivire TLS sau lipsa internetului | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/#check-1) |
| Răspuns caster 401 Unauthorized | Nume de utilizator, parolă sau punct de montare greșit | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Jurnalul spune caster returned sourcetable | Numele punctului de montare este greșit | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/#check-2) |
| Conectat, dar fără date RTCM, se reconectează la câteva secunde | Casterul cere mai întâi o poziție GGA | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/#check-3) |
| RTCM redirecționat, fixul rămâne la Fix 3D | Legătura cu controlerul de zbor este întreruptă sau receptorul nu poate face RTK | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/#check-4) |
| RTK float, niciodată RTK fixat | Vizibilitatea cerului, distanța până la stația de bază sau timpul | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/#check-5) |

## Verificarea 1: conectarea la caster

1. Verificați **Gazdă server** și **Port**. Majoritatea casterelor publice folosesc TCP simplu pe portul `2101`.
2. **Folosește TLS (HTTPS)** trebuie să corespundă casterului. Casterele comerciale (Trimble, Hexagon, Topcon și altele) cer adesea TLS, de obicei tot pe portul 2101, uneori 2102 sau 443. Casterele publice nu folosesc de obicei TLS.
3. Asigurați-vă că drona are internet. **Panou de control → Celular** ar trebui să fie conectat. Dacă nu, vezi [Modem conectat, dar fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).
4. Unele planuri mobile blochează porturile de ieșire neobișnuite. Dacă casterul oferă portul 443, încercați-l.

## Verificarea 2: date de autentificare și punct de montare

1. Apăsați **Testează conexiunea**. **Serverul a acceptat datele de autentificare.** înseamnă că numele de utilizator și parola sunt corecte.
2. Pentru rtk2go.com, folosiți o adresă de e-mail reală ca **Nume de utilizator** și lăsați **Parolă** goală.
3. Apăsați **Răsfoiește punctele de montare** și alegeți un punct din listă, în loc să scrieți numele. Preferați unul apropiat de zona în care zburați.

Dacă casterul răspunde cu sourcetable în loc de date, jurnalul NTRIP spune *caster returned sourcetable — check mountpoint*. Numele punctului de montare este greșit sau nu mai există.

## Verificarea 3: trimiteți GGA în amonte

Casterele VRS și cele cu punctul cel mai apropiat trimit corecții doar după ce află unde sunteți. Coloana **NMEA** din browserul punctelor de montare arată **Obligatoriu** pentru aceste puncte.

1. Activați **Trimite GGA în amonte** (implicit este activat). **Interval de trimitere (secunde)** are valoarea implicită 10.
2. **Sursa poziției**: **Poziție live de la controlerul de zbor** este varianta corectă în zbor. Până când controlerul de zbor raportează un fix GPS, UAVcast-Pro folosește **Poziție manuală fixă**, deci introduceți o latitudine și o longitudine apropiate de dumneavoastră pentru testele pe banc.
3. Urmăriți cum se actualizează **Ultimul GGA trimis**.

UAVcast-Pro se reconectează singur când casterul tace, iar jurnalul arată *no data from caster for …s — reconnecting*. După o scurtă întrerupere de internet, corecțiile reiau în câteva secunde.

## Verificarea 4: de la UAVcast-Pro până la receptor

Corecțiile ajung la GPS prin legătura cu controlerul de zbor, ca mesaj MAVLink `GPS_RTCM_DATA`.

1. Controlerul de zbor trebuie să fie **Conectat** la **Controler de zbor → Conexiune**. Dacă nu, vezi [Heartbeat MAVLink lipsă](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/).
2. Uitați-vă la cardul **Calitatea GPS**. **Nicio stare RTK de la receptor** înseamnă că controlerul de zbor nu a raportat niciodată starea RTK. GPS-ul conectat nu este de obicei capabil de RTK: RTK are nevoie de un receptor RTK cu fază purtătoare, precum u-blox F9P, Here3+ sau Septentrio Mosaic. Un modul standard de navigație M8N sau M10 nu face RTK.
3. **Tipuri recente de mesaje** ar trebui să includă constelațiile pe care le folosește receptorul (de exemplu 1077 GPS, 1087 GLONASS, 1097 Galileo, 1127 BeiDou) și un mesaj cu poziția bazei (1005 sau 1006).

## Verificarea 5: RTK float, dar niciodată RTK fixat

- Asigurați antenei cer liber. Copacii, clădirile și propria electronică a dronei provoacă multipath și zgomot.
- Așteptați. Un start la rece poate dura un minut sau două, chiar și în condiții bune.
- Alegeți o bază mai apropiată. Precizia și șansa unui fix scad odată cu distanța față de stația de bază.
- **Ultima corecție** din **Calitatea GPS** trebuie să rămână la câteva secunde. Dacă crește, corecțiile se pierd pe legătură.

## Încă nu funcționează?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) cu **Client NTRIP** selectat și trimiteți-le, împreună cu furnizorul de caster și modelul GPS, la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Configurarea completă este în [Configurarea RTK cu un caster NTRIP](https://docs.uavmatrix.com/ro/guides/rtk-ntrip-caster/).

Vezi și: [Setările NTRIP / RTK](https://docs.uavmatrix.com/ro/uavcast-pro/flight-controller/ntrip-rtk/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/rtk-corrections-not-arriving/
