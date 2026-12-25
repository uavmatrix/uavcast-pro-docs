# Configurarea organizației

> Conectați-vă la Fleet Manager cu contul UAVmatrix, creați organizația căreia îi aparțin dronele și echipa, apoi comutați, redenumiți sau ștergeți organizația.

Totul în Fleet Manager aparține unei organizații: dronele, misiunile, rețeaua VPN, atribuirile de fluxuri și membrii echipei. Creați una înainte de a asocia prima dronă.

## Conectarea

Fleet Manager nu are o parolă separată. Vă conectează cu contul UAVmatrix, același cont cu care cumpărați și administrați licențele UAVcast-Pro de la [uavmatrix.com](https://uavmatrix.com/).

1. Accesați [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) și selectați **Conectare** (sau **Începe**).
2. Conectați-vă pe pagina UAVmatrix unde sunteți redirecționat. Dacă nu aveți încă un cont, creați-l acolo.
3. Reveniți la **Panoul de control** al Fleet Manager.

> **Conectați-vă cu e-mailul care deține licențele**
>
> Fleet Manager acceptă o dronă doar dacă licența UAVcast-Pro este deținută de un membru al organizației, potrivit după e-mail. Dacă vă conectați cu contul cu care ați cumpărat licențele, evitați ulterior o cerere către suport. Consultați [Licențe](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).

Datele de profil (nume, e-mail, parolă) se administrează în contul UAVmatrix, nu în Fleet Manager. **Setări → Profil** duce acolo.

## Crearea organizației

1. Deschideți comutatorul de organizație din partea de sus a barei laterale și selectați **Creează organizația**. Dacă nu aveți încă o organizație, pagini precum **Flotă** și **Rețea** afișează și **Nicio organizație încă**, cu butonul **Creează organizația**.
2. Introduceți **Numele organizației** (între 2 și 50 de caractere), de exemplu numele companiei sau „Operațiuni de cartografiere Nord”. Adăugați o **Descriere (opțional)** dacă doriți.
3. Selectați **Creează**.

![Dialogul Creează organizația cu câmpurile Numele organizației și Descriere](https://docs.uavmatrix.com/img/screenshots/fleet-manager/onboarding--create-organization.webp)

*Dialogul Creează organizația, completat cu un nume de companie, cum ar fi Nordic Aerial Survey AS.*

Veți deveni **Proprietarul** organizației. Fleet Manager creează și o rețea VPN privată pentru organizație, în fundal. Ea rămâne oprită până când [activați VPN-ul](https://docs.uavmatrix.com/ro/fleet-manager/network/).

> **O organizație per proprietar**
>
> Fiecare utilizator poate crea (deține) o singură organizație. Dacă încercați să creați a doua, Fleet Manager răspunde **Dețineți deja o organizație**. Puteți fi în continuare Administrator sau Observator în oricâte alte organizații, de exemplu ale unui client sau ale unui partener.

## Comutarea între organizații

Dacă faceți parte din mai multe organizații, comutatorul din partea de sus a barei laterale le listează sub **Organizații**. Organizația aleasă determină ce afișează **Flotă**, **Harta flotei**, **Misiuni**, **Rețea** și panoul de control. Fleet Manager reține alegerea în acest browser.

![Comutatorul de organizație din bara laterală deschis, cu două organizații listate](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard--organization-switcher.webp)

*Comutatorul de organizație deschis, cu Nordwind Aerial Services și Nordwind R&D Sandbox.*

## Redenumirea sau ștergerea organizației

Accesați **Setări → Organizații**. Fila listează organizațiile în care sunteți Proprietar sau Administrator.

- **Redenumire sau schimbarea descrierii:** Proprietar sau Administrator. Modificați **Nume** sau **Descriere** și selectați **Salvează modificările**.
- **Ștergere:** doar Proprietarul. Selectați **Șterge organizația** și confirmați. Acest lucru elimină toate dronele, istoricul lor de telemetrie, misiunile, atribuirile de fluxuri și apartenențele la echipă, iar acțiunea nu poate fi anulată.

![Fila Organizații din Setări, cu câmpurile pentru nume și descriere și butonul Șterge organizația](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--organizations.webp)

*Setări → Organizații pentru Proprietar, cu Salvează modificările și Șterge organizația.*

> **Dezasociați dronele înainte de a șterge o organizație**
>
> Ștergerea organizației nu anunță dronele. Ele continuă să încerce reconectarea până când selectați **Deconectează-te de la Fleet** în UAVcast-Pro, pe fiecare. Eliminați mai întâi dronele din pagina lor (consultați [Eliminarea sau transferul unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/)), ca Fleet Manager să le dezasocieze în locul dumneavoastră.

Dacă vreți să predați organizația altcuiva, [transferați proprietatea](https://docs.uavmatrix.com/ro/fleet-manager/team/#transfer-ownership).

## Pașii următori

- [Adăugarea primei drone](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/)
- [Invitarea echipei](https://docs.uavmatrix.com/ro/fleet-manager/team/)

Source: https://docs.uavmatrix.com/ro/fleet-manager/set-up-organization/
