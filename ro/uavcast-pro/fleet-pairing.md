# Asocierea cu Fleet Manager

> Conectați o dronă cu UAVcast-Pro la UAVmatrix Fleet Manager: obțineți codul de asociere pe dronă, introduceți-l în Fleet Manager, verificați conexiunea, redenumiți sau dezasociați.

Asocierea conectează o dronă cu UAVcast-Pro la organizația din [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/), panoul cloud pentru flotă. Odată asociată, drona păstrează o conexiune criptată, autentificată prin certificat, către Fleet Manager și se reconectează singură după o repornire sau o schimbare de rețea. Începeți asocierea pe dronă și o terminați în Fleet Manager. Durează aproximativ două minute.

## Înainte de a începe

- UAVcast-Pro cu o **licență activată** pe dronă. Fără ea, asocierea este refuzată (*Nu s-a găsit nicio licență validă. Activați mai întâi licența.*).
- Un utilizator **administrator** în UAVcast-Pro. **Gestionarea flotei** este ascunsă pentru utilizatorii cu acces doar la citire.
- Un cont Fleet Manager cu rolul **Proprietar** sau **Administrator** în organizație. Licența dronei trebuie să aparțină unui membru al acelei organizații.
- Internet pe dronă, cu TCP **8883** (MQTT peste TLS) și HTTPS (443) permise pe ieșire.

## Asocierea dronei

1. În interfața web a dronei, mergeți la **Administrare → Gestionarea flotei**.
2. Selectați **Conectare la Fleet Manager**. Drona cere un cod de la Fleet Manager și afișează un **Cod de asociere** cu numărătoarea **Expiră în**, apoi *Se așteaptă confirmarea asocierii de către Manager...*.
3. Într-un alt tab, conectați-vă la [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) și mergeți la **Flotă → Asociază dispozitiv**.
4. Introduceți codul de pe dronă și confirmați că detaliile dispozitivului (nume gazdă, arhitectură, versiunea UAVcast-Pro) corespund dronei din față.
5. Terminați pașii din Fleet Manager (alegerea VPN-ului și numele).
6. Înapoi pe dronă, pagina trece la **Conexiune la Fleet**, cu starea **Conectat**.

![Cardul Conectare la Fleet Manager, cu butonul Conectare la Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

*Administrare → Gestionarea flotei pe o dronă care nu este asociată încă. Selectarea Conectare la Fleet Manager înlocuiește acest card cu codul de asociere din 8 cifre și numărătoarea Expiră în.*

> **Codul este valabil 5 minute**
>
> Dacă expiră înainte să îl introduceți, selectați din nou **Conectare la Fleet Manager** pentru un cod nou.

Partea din Fleet Manager, inclusiv organizațiile, VPN-ul și ce faceți cu drona după ce ajunge în flotă, este descrisă în [Adăugarea primei drone în Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).

## După asociere

Cardul **Conexiune la Fleet** arată:

| Câmp | Înseamnă |
| --- | --- |
| **Conectat** / **Deconectat** | Dacă drona comunică acum cu Fleet Manager. |
| **Numele dispozitivului** | Numele afișat în Fleet Manager. Îl editați aici sau în Fleet Manager. *Administrat de Fleet Manager* înseamnă că numele este setat acolo. |
| **Nume gazdă**, **ID dispozitiv** | Cum identifică Fleet Manager drona. |
| **URL Manager** | Instanța Fleet Manager cu care este asociată drona. |
| **Ultima conectare** | Când a ajuns ultima dată drona la Fleet Manager. |

Fleet Manager primește de la dronă telemetria în timp real (poziția, bateria, GPS-ul și starea de zbor), starea sistemului UAVcast-Pro și controlul de la distanță al serviciilor. Destinațiile de stații de sol pe care Fleet Manager le creează prin atribuiri de fluxuri apar în [Stații la sol](https://docs.uavmatrix.com/ro/uavcast-pro/ground-stations/), cu o pictogramă de cloud.

Ca să adăugați drona la VPN-ul organizației mai târziu, folosiți fila **Fleet Manager** din [Rețea privată virtuală](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/vpn/).

## Dezasociere

1. Mergeți la **Administrare → Gestionarea flotei**.
2. Selectați **Deconectează-te de la Fleet** și confirmați.

Asta elimină asocierea și certificatele dronei. Ca să folosiți din nou drona în Fleet Manager, asociați-o cu un cod nou. Scoateți drona din flotă și în Fleet Manager, ca să nu rămână în listă ca offline.

## Depanare

| Simptom | Verificați |
| --- | --- |
| *No valid license found. Please activate your license first.* | Activați licența din **Aplicație**. Vezi [Licențiere și activare](https://docs.uavmatrix.com/ro/get-started/license-activation/). |
| Fleet Manager spune că licența nu aparține unui membru al organizației | Licența a fost cumpărată cu un e-mail care nu este membru. Adăugați acel e-mail în Fleet Manager (vezi [Licențe](https://docs.uavmatrix.com/ro/fleet-manager/licenses/)) sau invitați contul respectiv în organizație. |
| Codul a expirat | Selectați din nou **Conectare la Fleet Manager**. |
| Asociată, dar starea rămâne **Deconectat** | Drona nu poate ajunge la Fleet Manager pe TCP 8883. Unele rețele blochează acest port. Verificați conexiunea la internet a dronei și firewall-ul. |

Mai mult ajutor: [Cod de asociere invalid](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/) și [Drona este offline în Fleet Manager](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/).

Source: https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/
