# Reasociere, eliminare sau transfer al unei drone

> Reasociați o dronă când Fleet Manager o cere, scoateți-o din organizația dumneavoastră, mutați-o în alta sau înlocuiți calculatorul companion.

O dronă aparține unei singure organizații la un moment dat. Această pagină acoperă cele trei operațiuni pe care le faceți cu o dronă existentă: o asociați din nou, o eliminați și o mutați în altă parte.

## Reasocierea unei drone

Reasocierea reînnoiește certificatul de conexiune al dronei. Drona își păstrează înregistrarea din Fleet Manager: numele, istoricul de telemetrie, zborurile salvate și atribuirile de fluxuri rămân neschimbate.

Aveți nevoie de ea atunci când:

- Fleet Manager afișează **Reasociere necesară** la dronă sau bannerul **Această dronă trebuie reasociată** pe pagina sa. Fleet Manager a trecut la un certificat mai nou și mai strict, iar această dronă are încă unul vechi.
- Cineva a selectat **Deconectează-te de la Fleet** în UAVcast-Pro.

![Pagina dronei cu bannerul Această dronă trebuie reasociată](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--repair-required.webp)

*Pagina dronei cu bannerul Această dronă trebuie reasociată, care explică pașii Deconectare și Conectare la Fleet Manager.*

1. În interfața UAVcast-Pro a dronei, deschideți **Gestionarea flotei** și selectați **Deconectează-te de la Fleet**. Confirmați **Te deconectezi de la Fleet?**. Dacă pagina afișează deja **Conectează-te la Fleet Manager**, puteți sări peste acest pas.
2. Selectați **Conectează-te la Fleet Manager** pentru a obține un cod nou de 8 cifre.
3. În Fleet Manager, mergeți la **Flotă → Asociază dispozitiv**, alegeți **aceeași organizație** și introduceți codul. Urmați asistentul ca în [Adăugarea primei drone](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).

Nu eliminați mai întâi drona din Fleet Manager. Eliminarea îi șterge istoricul, iar reasocierea îl păstrează.

## Eliminarea unei drone

Folosiți această procedură când o dronă este scoasă din uz, vândută sau trecută la altă organizație. Doar proprietarii și administratorii.

1. Deschideți [pagina dronei](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/) și selectați **Elimină**.
2. Confirmați **Șterge drona**.

Dacă drona este online, Fleet Manager îi cere mai întâi UAVcast-Pro să se dezasocieze și așteaptă până la 5 secunde un răspuns. Apoi UAVcast-Pro afișează din nou **Conectează-te la Fleet Manager** și părăsește VPN-ul organizației.

Dacă drona este offline sau nu răspunde, **UAVcast nu răspunde** întreabă dacă doriți să continuați. **Șterge oricum** elimină drona doar din Fleet Manager. Apoi, data viitoare când puteți ajunge la dronă, selectați **Deconectează-te de la Fleet** în UAVcast-Pro. Până atunci, drona tot se consideră asociată.

![Dialogul Șterge drona, care avertizează că toate datele de telemetrie și istoricul comenzilor vor fi eliminate](https://docs.uavmatrix.com/img/screenshots/fleet-manager/drone-detail--delete.webp)

*Dialogul Șterge drona pentru o aeronavă scoasă din uz, cu avertismentul că toate datele de telemetrie și istoricul comenzilor vor fi șters definitiv.*

### Ce șterge eliminarea

| Șters | Păstrat |
| --- | --- |
| Înregistrarea dronei și numele ei | Intrările din **Activitate recentă** |
| Toată telemetria stocată și istoricul zborurilor, inclusiv zborurile salvate | Misiunile salvate (aparțin organizației) |
| Istoricul comenzilor și atribuirile de fluxuri | Licența UAVcast-Pro, care rămâne activată pe dronă |
| Dispozitivul VPN al dronei |  |

> **Această acțiune nu poate fi anulată**
>
> Nu există un export al istoricului zborurilor înainte de eliminarea unei drone. Dacă aveți nevoie de date, redați sau înregistrați ce vă trebuie din [Istoricul zborurilor](https://docs.uavmatrix.com/ro/fleet-manager/map/flight-history/) mai întâi.

## Mutarea unei drone într-o altă organizație

Fleet Manager nu are buton de „transfer” pentru o singură dronă, deoarece istoricul rămâne la organizația care l-a înregistrat. Ca să mutați o dronă:

1. În organizația actuală, [eliminați drona](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#remove-a-drone). Istoricul ei de acolo este șters.
2. Asigurați-vă că licența UAVcast-Pro a dronei aparține unui membru al noii organizații. Vezi [Licențele](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).
3. În noua organizație, [asociați drona](https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/).

Dacă încercați să asociați o dronă care aparține încă altei organizații, Fleet Manager se oprește cu mesajul **Această dronă este deja asociată unei organizații**. Doar un proprietar sau un administrator al acelei organizații o poate elibera.

Ca să predați o **flotă întreagă** cu istoricul ei (de exemplu, când o companie este vândută), păstrați organizația și [transferați proprietatea](https://docs.uavmatrix.com/ro/fleet-manager/team/#transfer-ownership) noului proprietar.

## Înlocuirea calculatorului companion

Fleet Manager recunoaște o dronă după un ID de dispozitiv pe care UAVcast-Pro îl calculează din numărul de serie al procesorului calculatorului companion și din discul de pornire (card SD sau SSD). Un calculator companion nou, sau un card SD ori un SSD nou în același calculator, apare ca o dronă **nouă**. Reinstalarea UAVcast-Pro pe aceeași placă și același disc păstrează același ID de dispozitiv.

1. Eliminați vechea dronă din Fleet Manager (sau păstrați-o până nu mai aveți nevoie de istoricul ei).
2. Instalați UAVcast-Pro pe noul calculator și activați licența. Vezi [Activarea licenței](https://docs.uavmatrix.com/ro/get-started/license-activation/).
3. Asociați-o ca dronă nouă și recreați atribuirile de fluxuri.

Source: https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/
