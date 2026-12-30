# Misiuni

> Trasați misiuni cu puncte de traseu pe hartă, alegeți comenzile MAVLink și referințele de altitudine, salvați misiunile pentru toată organizația și încărcați-le pe orice dronă online.

**Misiuni** (din bara laterală, **Gestionarea flotei → Misiuni**) este un planificator de puncte de traseu în browser. Misiunile sunt salvate pentru organizație, deci oricine din echipă le poate încărca, iar un Proprietar sau un Administrator le poate încărca pe orice dronă online.

![Planificatorul de misiuni cu un model de cartografiere pe o hartă prin satelit](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions.webp)

*Planificatorul de misiuni în stilul Satelit, cu o grilă de cartografiere cu 18 puncte de traseu, Decolare și Revenire la lansare, iar antetul arată 18 puncte de traseu și distanța totală.*

Observatorii pot deschide și vedea misiunile salvate. Salvarea, încărcarea și ștergerea necesită rolul de Proprietar sau Administrator.

## Planificarea unei misiuni

1. Selectați **Creează una nouă** (sau **Misiuni → Misiune nouă**).
2. Faceți clic pe hartă pentru a adăuga puncte de traseu. Trageți un punct de traseu ca să-l mutați. În timpul plasării, **WP următor** arată distanța față de punctul anterior (**Ant.:**) și față de punctul de start (**Punct de start:**).
3. Deschideți panoul punctelor de traseu (**n Puncte de traseu**) ca să editați fiecare rând: **Comandă**, **Parametri**, **Alt**, **Referință** și **Rază**. Trageți rândurile ca să le reordonați. Rândul **H** este punctul de start.
4. Setați **Valori implicite:** pentru punctele noi, în partea de sus a panoului: **Alt** (implicit 50 m) și **Rază WP** (implicit 30 m).

![Panoul punctelor de traseu cu coloane pentru comandă, parametri, coordonate, altitudine, referință, rază și distanță](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--waypoint-drawer.webp)

*Panoul punctelor de traseu cu un Decolare, mai multe rânduri Punct de traseu, o Schimbare viteză și o Revenire la lansare, cu Referința setată la Relativă.*

### Referințele altitudinii

| Referință | Altitudinea se măsoară față de |
| --- | --- |
| **Relativă** (implicit) | Punctul de start |
| **Absolută** | Nivelul mării |
| **Teren** | Solul de sub punctul de traseu (are nevoie de date despre teren pe controlerul de zbor) |

### Comenzi

Selectorul de **Comandă** poate fi căutat și listează comenzile de misiune MAVLink pe care le înțelege ArduPilot, grupate astfel:

- **Navigație:** Punct de traseu, Decolare, Aterizare, Revenire la lansare, Loiter Unlim, Loiter Turns, Loiter Time, Loiter to Alt, Spline Waypoint, Vtol Takeoff, Vtol Land, Payload Place, Întârziere și altele.
- **Condiții:** Întârziere, Schimbare altitudine, Distanță, Girație.
- **Comenzi Do:** Schimbare viteză, Set ROI Location, Set Servo, Set Relay, Jump, Digicam Control, Set Cam Trigg Dist, Mount Control, Gripper, Parachute, VTOL Transition și altele.

Comenzile care au parametri (de exemplu timpul de întârziere, numărul de ture, viteza sau PWM-ul servo) au câmpuri editabile la **Parametri**.

Limite: altitudine între 0 și 10.000 m, rază între 1 și 1.000 m, cel puțin un punct de traseu.

## Salvarea

Selectați **Salvează**, introduceți un **Nume** (până la 100 de caractere) și, opțional, o **Descriere**, apoi confirmați cu **Salvează misiunea**. Antetul afișează **Nesalvată** cât timp există modificări; **Actualizează misiunea** le salvează. Deschideți misiunile salvate din **Misiuni → Misiuni salvate**.

## Încărcarea pe o dronă

1. Salvați misiunea. O misiune nesalvată nu poate fi încărcată (**Misiunea nu este salvată**).
2. Selectați **Încarcă pe dronă**, alegeți drona sub **Selectați drona** și confirmați.
3. Așteptați confirmarea. Încărcarea expiră după 30 de secunde dacă drona nu răspunde.

![Dialogul Încarcă misiunea pe dronă, cu lista dronelor online](https://docs.uavmatrix.com/img/screenshots/fleet-manager/missions--upload.webp)

*Dialogul Încarcă misiunea pe dronă, cu dronele online din care puteți alege.*

Ca să zburați misiunea, selectați-o în [panoul de control](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/#mission) al dronei și selectați **Pornește**. Dacă misiunea de pe dronă diferă de cea selectată, panoul oferă **Încarcă și pornește**.

## Citirea unei misiuni de pe dronă

La **Misiuni → Citește de pe dronă**, alegeți o dronă online. Misiunea ei curentă se încarcă în planificator ca **Misiune de la *nume***. Salvați-o ca să păstrați o copie, de exemplu înainte de a o suprascrie.

> **Verificați misiunea în stația de sol înainte de zbor**
>
> Fleet Manager încarcă exact ce ați planificat. Înainte de un zbor automat, verificați misiunea și failsafe-urile vehiculului în QGroundControl sau Mission Planner, așa cum ați face cu orice alt instrument de planificare.

Source: https://docs.uavmatrix.com/ro/fleet-manager/missions/
