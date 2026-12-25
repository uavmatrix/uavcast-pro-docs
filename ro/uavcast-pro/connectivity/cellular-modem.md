# Modem mobil (4G/LTE)

> Conectați un modem USB 4G/LTE HiLink sau tradițional la UAVcast-Pro, cu detectarea automată a APN-ului, cod PIN, reconectare automată și informații despre semnalul modemului pentru zboruri pe rețeaua mobilă.

Un modem 4G/LTE îi oferă dronei acces la internet oriunde există acoperire mobilă, astfel încât telemetria și video-ul ajung la stația la sol mult peste raza Wi-Fi. UAVcast-Pro acceptă modemuri **HiLink**, care se conectează singure, și modemuri **Tradițional (PPP)**, pe care UAVcast-Pro le conectează prin ModemManager. Pentru modemurile tradiționale, aplicația găsește automat APN-ul, se conectează la pornire și se reconectează după întreruperi. Deschideți **Modem** din bara laterală.

![Pagina Modem cu Tradițional (PPP) selectat, APN-ul lăsat pe Automat și panoul Niciun modem conectat](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/modem.webp)

*Pagina Modem cu Tradițional (PPP) selectat și APN-ul lăsat pe Automat, înainte de a conecta un modem.*

## Tipul modemului

|  | HiLink | Tradițional (PPP) |
| --- | --- | --- |
| Cum apare | O placă de rețea (`usb0` sau `eth1`). Modemul rulează propriul router și propria pagină web, de obicei la `192.168.8.1`. | Un dispozitiv modem gestionat de ModemManager. Conexiunea apare de obicei ca `ppp0` sau `wwan0`. |
| Cine se conectează | Modemul însuși. | UAVcast-Pro, prin ModemManager și NetworkManager. |
| Setări în UAVcast-Pro | Niciuna. Setați APN-ul pe pagina web a modemului, dacă este nevoie. | APN (opțional), nume de utilizator, parolă, cod PIN. |
| Exemple | Huawei E3372h, E8372 | Huawei E3372s, Quectel EC25 / EG25, Sierra Wireless |

Nu sunteți sigur? Conectați modemul și rulați `mmcli -L` pe dronă. Dacă ModemManager îl listează, folosiți **Tradițional (PPP)**. Dacă nu, dar apare o interfață nouă de rețea în **Rețele**, este un modem HiLink.

## Configurarea modemului tradițional

1. Introduceți o cartelă SIM cu date și conectați modemul la calculatorul companion.
2. Mergeți la **Modem**. Setați **Activează modemul** pe **Da** și **Tip modem** pe **Tradițional (PPP)**.
3. Lăsați **Access Point Name (opțional)** gol. UAVcast-Pro îl detectează.
4. Introduceți **Cod PIN (opțional)** dacă SIM-ul îl cere.
5. Așteptați între 30 și 90 de secunde. **Informații despre modem** afișează operatorul, tehnologia și **Informații IPv4** după ce conexiunea se stabilește.

Un modem conectat se pornește automat. Dacă selectați **Deconectează**, rămâne deconectat până îl conectați din nou, și după o repornire.

### Cum funcționează APN-ul automat

Dacă câmpul APN este gol, UAVcast-Pro încearcă, în această ordine:

1. APN-ul care a funcționat data trecută cu operatorul acestei cartele SIM,
2. APN-ul implicit al rețelei (APN gol),
3. APN-ul cu care modemul s-a atașat la LTE,
4. APN-urile de internet ale operatorului din baza de date a furnizorilor de bandă largă mobilă.

Primul APN care obține o adresă de internet este salvat pentru operatorul respectiv. Dacă introduceți o cartelă nouă de la alt operator, detectarea se face din nou. Dacă operatorul dvs. cere un APN special (APN privat, cartele M2M sau cartele corporative), introduceți-l manual. Un APN setat de utilizator este singurul încercat.

## Configurarea modemului HiLink

1. Conectați modemul. Așteptați până când LED-ul arată o conexiune stabilă.
2. Pe **Modem**, setați **Activează modemul** pe **Da** și **Tip modem** pe **HiLink**.
3. Verificați **Informații despre modemul Hilink**: ar trebui să vedeți **Interfață** și o **Adresă IP**.

Modemurile HiLink se conectează, aleg rețeaua și se reconectează singure, așa că nu există butoane de conectare. Schimbați APN-ul, codul PIN sau modul de rețea în pagina web a modemului (accesați-o din rețeaua dronei, de obicei la `http://192.168.8.1`).

## Referința setărilor

| Setare | Implicit | Valori | Note |
| --- | --- | --- | --- |
| **Activează modemul** | **Da** | **Da**, **Nu** |  |
| **Tip modem** | **Tradițional (PPP)** | **HiLink**, **Tradițional (PPP)** |  |
| **Access Point Name (opțional)** | gol (**Automat**) | APN-ul de la operator | Doar pentru modemurile tradiționale. |
| **Nume de utilizator (opțional)** / **Parolă (opțional)** | gol |  | Doar pentru modemurile tradiționale. Majoritatea operatorilor nu cer niciunul dintre ele. |
| **Cod PIN (opțional)** | gol | codul PIN al cartelei SIM | Doar pentru modemurile tradiționale. Lăsați gol dacă SIM-ul nu are cod PIN. |

## Informații despre modem

Pentru modemurile tradiționale, **Informații despre modem** afișează **Calitatea semnalului**, **Tehnologie** (LTE, UMTS …), **Necesită deblocare**, **Stare**, **Producător**, **IMEI**, rețeaua (**Operator**, **Cod**, **Înmatriculare**), **Informații IPv4** (**Adresă IP**, **Gateway**, **DNS**, **MTU**) și **Proprietăți conexiune** (**APN**, tipul IP, **Roaming**).

Rândul **Celular** din panoul de control arată același rezumat al semnalului.

## Înainte de zbor pe rețeaua mobilă

- Pe pagina [Rețele](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/networks/), selectați **Prioritate modem (mod exterior)**, ca traficul să rămână pe modem chiar dacă Wi-Fi-ul mai este în rază la decolare.
- Folosiți un [VPN](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/): operatorii mobili nu îi dau dronei o adresă la care stația la sol să poată ajunge.
- Activați failsafe GCS pe controlerul de zbor.
- Verificați semnalul la altitudine: acoperirea este planificată pentru sol, iar semnalul se schimbă pe măsură ce urcați.

## Depanare

| Simptom | Verificare |
| --- | --- |
| *Niciun modem conectat* | Modemul nu este detectat. Verificați conexiunea USB și LED-ul de alimentare al modemului. Folosiți un hub cu alimentare proprie dacă Raspberry Pi se resetează când se conectează modemul. |
| **Necesită deblocare** afișează *blocat* | Introduceți codul PIN al cartelei SIM sau dezactivați codul PIN de pe un telefon. |
| Înregistrat, dar fără adresă IP | APN greșit. Introduceți APN-ul operatorului în loc să folosiți Automat. |
| Se conectează, apoi se întrerupe sub sarcină | De obicei este vorba de alimentare. Verificați rândul **Sursă de alimentare** din panoul de control. |

**Jurnalele de acțiuni** arată fiecare încercare de APN și motivul eșecului. Pentru mai mult ajutor, consultați [Modem conectat, dar fără internet](https://docs.uavmatrix.com/ro/troubleshooting/modem-no-internet/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/
