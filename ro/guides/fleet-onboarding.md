# Configurarea unei flote de drone cu Fleet Manager

> Planificați licențele, apoi denumiți, asociați și conectați peste 20 de drone UAVcast-Pro la UAVmatrix Fleet Manager, cu roluri de echipă, VPN-ul organizației și atribuiri de fluxuri.

Acest ghid vă arată cum aduceți o flotă de, să zicem, 20 de drone în [UAVmatrix Fleet Manager](https://docs.uavmatrix.com/ro/fleet-manager/), dintr-o dată: licențe, denumire, asociere, VPN-ul organizației și legarea stațiilor la sol de drone. Presupune că fiecare dronă rulează deja UAVcast-Pro, cu controlerul de zbor conectat și cu acces la internet.

## 1. Planificarea licențelor

Două reguli decid dacă o dronă poate fi asociată:

- **Fiecare dronă are nevoie de o licență UAVcast-Pro activă** pe dispozitiv. O singură licență poate acoperi mai multe drone: numărul ei de **Dispozitive permise** este numărul de sloturi. Pentru 20 de drone aveți nevoie de 20 de sloturi în total, pe una sau mai multe licențe.
- **Licența trebuie să fie deținută de un membru al organizației** în care faceți asocierea. Fleet Manager compară adresa de e-mail a contului din magazin care a cumpărat licența cu adresele de e-mail ale membrilor. Dacă achiziția a fost făcută pe alt cont, invitați acel cont în organizație sau cereți suportului să asocieze e-mailul de cumpărare cu utilizatorul dumneavoastră.

Verificați acest lucru înainte de ziua asocierii: o dronă a cărei licență aparține unei persoane din afara organizației este refuzată cu mesajul **Licența nu aparține niciunui membru al acestei organizații**.

## 2. Configurarea organizației și a echipei

1. Conectați-vă la [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/) cu contul dumneavoastră uavmatrix.com și creați organizația. Vezi [Configurarea unei organizații](https://docs.uavmatrix.com/ro/fleet-manager/set-up-organization/).
2. La **Echipă**, invitați oamenii. Proprietarii și administratorii pot asocia, controla și scoate drone; observatorii pot doar să le urmărească. Vezi [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/).
3. Împărțiți lucrul de asociere între doi sau trei administratori, dacă aveți multe drone. Fiecare utilizator poate face 5 asocieri pe minut. Limita oprește ghicirea prin încercări repetate și încetinește și situația în care o singură persoană asociază 20 de drone una după alta.

## 3. Denumirea fiecărei drone înainte de asociere

Numele pe care îl are o dronă în UAVcast-Pro devine numele ei în Fleet Manager. Stabiliți un model, de exemplu `SURVEY-01` … `SURVEY-20`, și etichetați cadrele fizice în același fel.

Pe fiecare dronă, deschideți UAVcast-Pro → **Administrare → Gestionarea flotei** și completați **Numele dispozitivului**. Fără nume, drona apare cu numele gazdei. Îl puteți redenumi ulterior în Fleet Manager.

## 4. Asocierea fiecărei drone

Repetați pentru fiecare dronă. Cu două ferestre de browser una lângă alta (UAVcast-Pro al dronei și Fleet Manager), fiecare asociere durează circa un minut.

1. În UAVcast-Pro, deschideți **Administrare → Gestionarea flotei** și apăsați **Conectare la Fleet Manager**. Apare un **Cod de asociere** de 8 cifre. Expiră după 5 minute.
2. În Fleet Manager, mergeți la **Flotă → Asociază dispozitiv**.
3. **Selectați organizația**, apoi **Introduceți codul de asociere**.
4. **Confirmați dispozitivul**: verificați numele, numele gazdei, arhitectura și versiunea UAVcast, ca să fiți sigur că asociați drona corectă.
5. **Conexiune VPN**: bifați **Activează VPN pentru această dronă** dacă stațiile la sol trebuie să ajungă la dronă prin VPN-ul organizației. Dacă drona folosește deja Tailscale, **Înlocuiește VPN-ul existent cu rețeaua Fleet Manager** o mută în rețeaua organizației.
6. **Finalizează asocierea**. În UAVcast-Pro, **Conexiune la Fleet** trece la **Conectat**.

![Asistentul de asociere din Fleet Manager, la pasul Confirmați dispozitivul, cu numele dronei, numele gazdei, arhitectura și versiunea UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

*Flotă → Asociază dispozitiv, pasul Confirmați dispozitivul.*

Erorile și ce înseamnă ele: [Cod de asociere invalid sau expirat](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/). Asistentul complet este descris în [Asocierea primei drone](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).

## 5. Verificarea flotei

Deschideți **Flotă**. Fiecare dronă ar trebui să apară ca online. Pe **Harta flotei**, fiecare dronă apare la poziția ei GPS, după ce controlerul de zbor are fix. O dronă care arată **Offline** nu a transmis de 20 de secunde: vezi [Drona este offline în Fleet Manager](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/).

## 6. Conectarea stațiilor la sol

1. Mergeți la **Rețea** și apăsați **Activează rețeaua VPN** dacă VPN-ul organizației nu este încă pornit.
2. Apăsați **Conectează un dispozitiv**, alegeți **Stație de control la sol (GCS)** și copiați **Comanda de conectare GCS**. Rulați-o într-un terminal **pe laptopul stației la sol**, cu Tailscale instalat. Nu o lipiți în UAVcast-Pro.
3. Laptopul apare la **Stații de sol** după ce se conectează.
4. La **Atribuiri de fluxuri**, apăsați **Adaugă atribuire de flux** și legați fiecare dronă de stația la sol care trebuie să o primească. Drona trebuie să fie online, pentru că Fleet Manager îi trimite destinația.
5. Fiecare atribuire primește propriul bloc de porturi pe stația la sol: prima dronă folosește valorile implicite, 5600 (video) și 14550 (telemetrie), iar fiecare următoare primește următorul bloc liber. Configurați software-ul stației la sol cu porturile afișate la fiecare atribuire.

![Pagina Rețea din Fleet Manager cu atribuiri de fluxuri care leagă mai multe drone de o singură stație la sol, cu porturi atribuite automat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Rețea → Atribuiri de fluxuri: fiecare atribuire arată stația la sol și porturile ei de video și de telemetrie.*

Detalii: [Conectarea unei stații la sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/) și [Atribuiri de fluxuri](https://docs.uavmatrix.com/ro/fleet-manager/network/stream-bindings/).

> **Flux dublu și sunet**
>
> Fiecare atribuire primește propriul bloc de porturi pe stația la sol, cu loc pentru a doua cameră a dronei și pentru sunet după portul ei video, astfel încât mai multe drone pot folosi aceeași stație la sol.

## 7. Operarea de zi cu zi

- **Reasociere necesară**: când Fleet Manager arată această insignă, asociați din nou drona o singură dată din UAVcast-Pro. Drona își păstrează numele și istoricul. Vezi [Scoaterea sau transferul unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/).
- **Înlocuirea cardului SD sau a plăcii unei drone nu eliberează nimic de la sine**: anulați înregistrarea vechiului dispozitiv din **Aplicație → Manager de licențe → Dispozitive activate**, de pe orice dronă care folosește aceeași licență, apoi asociați-l pe cel nou.
- **Lucrul de la distanță pe o dronă**: pagina de detalii a dronei din Fleet Manager are un terminal, jurnale și acțiuni precum repornirea. Vezi [Detaliile dronei](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/).

Source: https://docs.uavmatrix.com/ro/guides/fleet-onboarding/
