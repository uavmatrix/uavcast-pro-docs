# Licență și activare

> Cum cumpărați o licență UAVcast-Pro, o activați pe o dronă, verificați locurile pentru dispozitive, o reînnoiți și o mutați pe un Raspberry Pi sau un card SD nou.

UAVcast-Pro are nevoie de o cheie de licență activată pe fiecare dronă. Cumpărați o licență din magazinul UAVmatrix, lipiți cheia în **Aplicație → Manager de licențe** de pe dronă și selectați **Validează**. Fiecare licență are un număr de locuri pentru dispozitive. Activarea unei drone folosește un loc; anularea înregistrării îl eliberează pentru altă dronă.

> Aveți nevoie de o licență UAVcast-Pro ca să activați drona. Cumpărați una din magazinul UAVmatrix.
>
> [Cumpărați UAVcast-Pro](https://uavmatrix.com/ro/checkout) · [Vedeți planurile și prețurile](https://uavmatrix.com/ro/products)

## Cumpărați o licență

Licențele se vând pe [uavmatrix.com/products](https://uavmatrix.com/products/). Fiecare licență include actualizări pe toată perioada sa și [Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/), inclusiv VPN-ul pentru accesul la dronă prin 4G.

| Plan | Locuri pentru dispozitive | Valabilă |
| --- | --- | --- |
| Basic | 1 | 1 an |
| Silver | 2 | 1 an |
| Gold | 4 | 2 ani |

Pagina magazinului arată mereu planurile și prețurile actuale. Nu există licență de probă gratuită.

După plată primiți un e-mail de confirmare a comenzii, cu **cheia de licență**, formată din cinci grupuri de câte patru caractere.

Cheia se află și în contul dvs. din magazin, la **Licențe**, împreună cu locurile pentru dispozitive și data expirării.

> **Perioada de licență începe la prima activare**
>
> O licență cumpărată azi și activată luna viitoare expiră la o perioadă după data activării, nu după data cumpărării.

## Activați licența pe o dronă

Drona are nevoie de acces la internet în timpul activării (Wi-Fi, Ethernet sau modem).

1. Deschideți interfața web UAVcast-Pro. Un dispozitiv fără licență se deschide mereu la **Aplicație**.
2. În **Manager de licențe**, lipiți cheia în **Introdu cheia de licență**.
3. Selectați **Validează**. Vedeți *Licența a fost activată cu succes*, iar restul barei laterale se deblochează.

![Manager de licențe UAVcast-Pro cu o licență activă, nume înregistrat, dispozitive permise și rămase, data expirării și tabelul dispozitivelor activate](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/application--license-activated.webp)

*Aplicație → Manager de licențe după activare. Dispozitivul curent este marcat Actual în Dispozitive activate.*

**Detaliile licenței** arată:

| Câmp | Înseamnă |
| --- | --- |
| **Nume înregistrat** | Contul din magazin căruia îi aparține licența. |
| **Starea licenței** | **Activă**, **Inactivă** sau **Expirată**. |
| **Dispozitive permise** | Numărul total de locuri pentru dispozitive. |
| **Dispozitive rămase** | Locurile libere. |
| **Data activării** / **Data expirării** | Când a început și când se termină perioada licenței. |

**Dispozitive activate** listează fiecare dronă din această licență, cu **Numele dispozitivului**, **Nume gazdă** și **Data activării**. Drona pe care sunteți este marcată **Actual**. Selectați **Editează** ca să dați dispozitivului un nume pe care îl recunoașteți.

### Erori la activare

| Mesaj | Ce trebuie făcut |
| --- | --- |
| *Maximum activations reached. Please deactivate another device first or upgrade your license.* | Toate locurile sunt ocupate. [Anulați înregistrarea unui dispozitiv](https://docs.uavmatrix.com/ro/get-started/license-activation/#unregister-a-device) sau adăugați locuri. |
| *Cheie de licență nevalidă* | Verificați greșelile de scriere sau spațiile în plus. Copiați cheia din contul dvs. din magazin. |
| *Licența este deja activată pe acest dispozitiv* | Nu trebuie făcut nimic. Dispozitivul are deja un loc (de exemplu după o reinstalare pe același card SD). |
| *Eroare de rețea! Nu s-au putut prelua detaliile licenței…* | Dispozitivul nu are internet. Verificați **Rețele** și încercați din nou. |

## Cum se verifică licența

- Drona verifică licența la serverul de licențe UAVmatrix la fiecare **4 ore**.
- Dacă serverul nu poate fi contactat, drona păstrează ultima stare cunoscută. Puteți zbura chiar și fără internet; nimic nu se blochează când sunteți offline.
- Un dispozitiv este identificat după numărul de serie al procesorului și după numărul de serie al discului de boot (card SD sau SSD). Reinstalarea pe același Pi și pe același card păstrează aceeași identitate și același loc. Un card SD sau un SSD nou înseamnă un **dispozitiv nou**.
- Datele de licență de pe dronă sunt criptate cu această identitate, deci o [copie de rezervă a bazei de date](https://docs.uavmatrix.com/ro/uavcast-pro/application-settings/#database) restaurată pe alt hardware necesită reactivarea licenței.

## Anulați înregistrarea unui dispozitiv

Anularea înregistrării eliberează imediat un loc. Puteți anula înregistrarea **oricărui** dispozitiv al licenței din **orice** dronă pe care licența este activă, nu doar din drona pe care sunteți.

1. Mergeți la **Aplicație → Manager de licențe → Dispozitive activate**.
2. Găsiți dispozitivul și selectați **Anulează înregistrarea**. Vedeți *Înregistrarea dispozitivului a fost anulată cu succes*.

Dacă anulați înregistrarea dronei cu care lucrați, aceasta devine fără licență, iar interfața web se blochează pe pagina **Aplicație** până când activați din nou o cheie.

> **Nu puteți anula din magazin**
>
> Magazinul arată dispozitivele înregistrate, dar nu le poate scoate. Anulați înregistrarea din UAVcast-Pro, de pe unul dintre dispozitivele licenței. Dacă toate dispozitivele licenței sunt pierdute sau șterse, scrieți la [support@uavmatrix.com](mailto:support@uavmatrix.com) cu cheia de licență.

## Mutarea pe alt hardware

Folosiți acest pas când înlocuiți Pi-ul, schimbați cardul SD sau treceți de pe un banc de test pe aeronavă.

1. Pe dispozitivul **vechi**, mergeți la **Aplicație → Manager de licențe** și selectați **Anulează înregistrarea** lângă el. Faceți asta înainte de a șterge cardul.
2. Instalați UAVcast-Pro pe noul hardware. Vezi [Instalare](https://docs.uavmatrix.com/ro/get-started/installation/).
3. Activați aceeași cheie pe noul dispozitiv.

Dacă dispozitivul vechi nu mai funcționează, anulați-i înregistrarea de pe altă dronă din aceeași licență sau contactați suportul.

## Reînnoire sau upgrade

Din contul dvs. din magazin, deschideți licența și selectați **Opțiuni de upgrade**:

- **Extinde abonamentul** adaugă o nouă perioadă. Dacă licența este încă valabilă, perioada nouă se adaugă la data de expirare curentă; dacă a expirat, începe la data reînnoirii. Cheia rămâne aceeași.
- **Adaugă dispozitive** adaugă locuri la licență. O licență expirată trebuie reînnoită întâi.
- **Treceți la un plan superior** mută licența pe un plan cu mai multe locuri.

Drona preia noua dată de expirare și locurile la următoarea verificare, în cel mult 4 ore. Ca să o actualizați imediat, selectați **Schimbă** în **Manager de licențe**, introduceți aceeași cheie și selectați **Validează**.

## Când expiră o licență

> **O licență expirată blochează UAVcast-Pro**
>
> Când o licență expiră, UAVcast-Pro nu mai poate fi folosit pe niciuna dintre dronele din licență. Nu continuă să ruleze pe versiunea instalată.

Când serverul de licențe raportează licența ca expirată, drona se marchează singură fără licență: interfața web deschide doar **Aplicație**, iar telemetria, video-ul, NTRIP și DNS dinamic se opresc la următoarea repornire a serviciilor. Reînnoiți licența înainte de data expirării ca să evitați întreruperea, apoi validați din nou cheia pe dronă (sau așteptați următoarea verificare, în cel mult 4 ore) ca să o deblocați.

## Licențe și Fleet Manager

Fleet Manager este inclus în licența UAVcast-Pro și folosește aceeași licență. O dronă poate fi asociată unei organizații doar dacă licența ei aparține unui membru al organizației. Dacă ați cumpărat licența cu alt e-mail decât cel cu care vă autentificați în Fleet Manager, adăugați acel e-mail în Fleet Manager (vezi [Licențele în Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/licenses/)). Vezi [Asocierea unei drone cu Fleet Manager](https://docs.uavmatrix.com/ro/uavcast-pro/fleet-pairing/).

Probleme la activare: vezi [Activarea licenței a eșuat](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/).

Source: https://docs.uavmatrix.com/ro/get-started/license-activation/
