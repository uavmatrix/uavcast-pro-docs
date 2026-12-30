# Codul de asociere nu este valid sau a expirat

> Rezolvați erorile Cod de asociere nevalid, Acest cod de asociere a expirat și Licența nu aparține niciunui membru al acestei organizații la asocierea unei drone cu Fleet Manager.

Ați introdus în asistentul **Asociază dispozitiv** din Fleet Manager codul afișat de UAVcast-Pro, iar acesta a fost refuzat.

Asocierea merge în această direcție: **UAVcast-Pro afișează codul, iar dumneavoastră îl introduceți în Fleet Manager**. Codul are 8 cifre și este valabil 5 minute.

![Asistentul Connect a drone din Fleet Manager cu notificarea de eroare This pairing code has expired](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code-expired.webp)

*Fleet Manager refuză un cod: eroarea apare ca notificare la pasul Cod de asociere, aici This pairing code has expired.*

| Eroare în Fleet Manager | Cauză | Remediere |
| --- | --- | --- |
| **Codul de asociere trebuie să aibă 8 cifre** / **Introduceți un cod valid din 8 cifre** | Prea puține cifre sau litere | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-1) |
| **Cod de asociere nevalid** | O greșeală de scriere, sau un cod care nu a existat niciodată | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-1) |
| **Acest cod de asociere a expirat** | Au trecut mai mult de 5 minute | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-2) |
| **Acest cod de asociere a fost deja folosit** | Codul a fost folosit o dată | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-2) |
| **Licența nu aparține niciunui membru al acestei organizații** | Licența dronei aparține unui cont din afara organizației | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-3) |
| **Cheie de licență nevalidă** / **Licența a expirat** / **Licența a fost rambursată** | Licența dronei nu este validă în magazin | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-4) |
| **Această dronă este deja asociată unei organizații** | Drona este asociată altei organizații | [Verificarea 5](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/#check-5) |
| **Prea multe încercări. Așteptați un minut și încercați din nou.** | Limită de frecvență după încercări repetate | Așteptați un minut |

## Verificarea 1: introduceți codul actual

1. În UAVcast-Pro, mergeți la **Gestionarea flotei** și apăsați **Conectare la Fleet Manager**.
2. Copiați cele 8 cifre afișate sub **Cod de asociere**.
3. În Fleet Manager, mergeți la **Flotă → Asociază dispozitiv**, alegeți organizația și introduceți codul la **Introduceți codul de asociere**.

## Verificarea 2: obțineți un cod nou

Un cod este valabil 5 minute și funcționează o singură dată. Când **Expiră în** ajunge la zero, apăsați din nou **Conectare la Fleet Manager** în UAVcast-Pro pentru un cod nou. Dacă UAVcast-Pro nu poate obține deloc un cod, afișează *Nu se poate conecta la Fleet Manager. Verificați conexiunea la internet.*: reparați mai întâi internetul dronei.

## Verificarea 3: licență deținută de cineva din afara organizației

Fleet Manager acceptă doar o dronă a cărei licență UAVcast-Pro a fost cumpărată de un membru al organizației în care asociați. Potrivirea se face după adresa de e-mail a contului din magazin care deține licența.

Remediați într-unul dintre aceste moduri:

- Invitați contul care a cumpărat licența în organizație (**Echipă**), apoi asociați din nou.
- Asociați-vă într-o organizație în care proprietarul licenței este membru.
- Dacă licența a fost cumpărată cu o altă adresă de e-mail a dumneavoastră, cereți la **[support@uavmatrix.com](mailto:support@uavmatrix.com)** să adauge acea adresă ca e-mail de licență pe utilizatorul dumneavoastră Fleet Manager.

Vezi [Licențele în Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).

## Verificarea 4: licență care nu este validă

Deschideți **Aplicație → Manager de licențe** pe dronă și verificați **Starea licenței**. O licență expirată sau rambursată trebuie reînnoită pe [uavmatrix.com](https://uavmatrix.com/). Dacă UAVcast-Pro nu are deloc o licență activă, nu poate cere un cod (*Nu s-a găsit nicio licență validă. Activați mai întâi licența.*): vezi [Licența nu se activează](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/).

## Verificarea 5: deja asociată altundeva

O dronă aparține unei singure organizații. Ca s-o mutați, scoateți-o mai întâi din organizația veche. Asocierea din nou în aceeași organizație este permisă și păstrează istoricul UAV-ului. Vezi [Scoaterea sau transferul unui UAV](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/).

## Încă refuzat?

Trimiteți textul exact al erorii, numele de gazdă al UAV-ului și numele organizației la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**.

Vezi și: [Asocierea cu Fleet Manager din UAVcast-Pro](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/) · [Asocierea primului UAV](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/
