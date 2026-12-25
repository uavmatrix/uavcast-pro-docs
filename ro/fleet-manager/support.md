# Suport și FleetBot

> Obțineți ajutor în Fleet Manager: întrebați asistentul FleetBot, deschideți un tichet de suport cu captură de ecran, urmăriți starea lui și verificați starea sistemului.

Ajutorul este la un clic distanță pe fiecare pagină din Fleet Manager: butonul rotund de suport din dreapta jos deschide un panou cu două file, **FleetBot** și **Tichet**.

## Întrebați FleetBot

**FleetBot** este un asistent AI care cunoaște paginile și funcțiile Fleet Manager. Întrebați-l lucruri precum „Cum conectez o a doua stație de sol?”, iar el răspunde cu linkuri către pagina potrivită.

![Panoul de suport pe fila FleetBot, cu o întrebare și un răspuns cu link către pagina Rețea](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--fleetbot.webp)

*Panoul de suport, fila FleetBot, care răspunde la modul de a adăuga o atribuire de flux, cu link către Rețea → Atribuiri de fluxuri.*

- Scrieți întrebarea în câmpul **Întrebați FleetBot...** și trimiteți-o.
- O conversație are cel mult 20 de mesaje, fiecare de cel mult 2.000 de caractere. Dacă ajungeți la limită, începeți o conversație nouă.
- FleetBot poate greși, mai ales la cifre. Acolo unde nu este de acord cu această documentație, documentația are prioritate.

> **Ce vede FleetBot**
>
> FleetBot primește doar ce scrieți în chat, nu datele dronelor. Mesajele sunt trimise modelului AI Claude de la Anthropic, pentru a genera răspunsul. Nu lipiți chei de autentificare, parole sau chei de licență.

## Deschiderea unui tichet de suport

1. Deschideți panoul de suport și alegeți fila **Tichet**.
2. Alegeți o **Categorie**: **Raportare eroare**, **Solicitare de funcție**, **Solicitare generală** sau **Întrebare**.
3. Introduceți un **Subiect** (între 5 și 200 de caractere) și un **Mesaj** (între 20 și 5.000 de caractere). Precizați ce dronă, ce ați făcut și ce ați așteptat.
4. Opțional: adăugați o captură de ecran. **Capturează** preia ecranul prin browser (alegeți fereastra), iar **Încarcă** atașează un fișier imagine de până la 5 MB.
5. Selectați **Trimite tichetul**.

![Panoul de suport pe fila Tichet, cu câmpuri pentru categorie, subiect, mesaj și captură de ecran](https://docs.uavmatrix.com/img/screenshots/fleet-manager/support-bubble--ticket.webp)

*Fila Tichet completată ca raport de eroare despre o dronă blocată pe ASOCIERE, cu Capturează și Încarcă pentru o captură de ecran opțională.*

Primiți un număr de tichet, de exemplu `SUP-7KQ2XA`. Fleet Manager înregistrează și pagina pe care ați fost și browserul, ca suportul să poată reproduce problema.

> **Includeți jurnalele pentru probleme cu drona**
>
> Pentru probleme de pe partea dronei, jurnalele ajută cel mai mult. Un tichet acceptă doar o imagine, așa că trimiteți pe e-mail pachetul de jurnale UAVcast-Pro (un fișier ZIP, consultați [Colectarea jurnalelor](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/)) sau fișierul **Descarcă jurnalele** din fila **Jurnale** a dronei la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, cu numărul tichetului (de exemplu `SUP-7KQ2XA`) în subiect.

## Urmărirea tichetelor

**Setări → Suport** listează tichetele cu starea lor: **Deschis**, **În lucru**, **Rezolvat** sau **Închis**. Deschideți unul ca să vedeți detaliile și captura de ecran atașată. Selectați **Închide tichetul** când problema este rezolvată. Puteți crea un tichet și de acolo, cu **Creează un tichet de suport**.

## Ascunderea butonului de suport

Selectați pictograma de ascundere (**Ascunde butonul de suport**) din antetul panoului, sau dezactivați **Buton de chat pentru suport** din **Setări → Suport**. Îl reactivați în același loc. Tichetele se pot deschide oricând din **Setări → Suport**.

## Alte modalități de ajutor

- **Starea sistemului:** **Sistem → Stare** arată incidentele active și cele anterioare. Dacă mai multe drone trec offline deodată, verificați-o mai întâi. Consultați [Indicatoarele de stare și notificările](https://docs.uavmatrix.com/ro/fleet-manager/alerts-and-status/#status-page).
- **E-mail:** [support@uavmatrix.com](mailto:support@uavmatrix.com).
- **Comunitate:** [Discord-ul UAVmatrix](https://discord.gg/xwqMTXh).

Source: https://docs.uavmatrix.com/ro/fleet-manager/support/
