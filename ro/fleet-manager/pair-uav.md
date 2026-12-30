# Adăugarea primei drone

> Asociați o dronă cu UAVcast-Pro la organizația Fleet Manager folosind codul de asociere de 8 cifre și vedeți drona în timp real pe harta flotei.

Asocierea leagă o dronă cu UAVcast-Pro de organizație. După asociere, drona păstrează o conexiune autentificată prin certificat către Fleet Manager și se reconectează singură după o repornire sau o schimbare de rețea. Fiecare dronă se asociază o singură dată, iar procesul durează aproximativ două minute.

Lucrați în două file de browser: interfața web UAVcast-Pro a dronei și Fleet Manager. Mențineți ambele deschise.

## Înainte de a începe

- **UAVcast-Pro instalat, cu o licență activată.** UAVcast-Pro refuză să înceapă asocierea fără una și afișează **Nu a fost găsită nicio licență validă. Activați mai întâi licența.** Consultați [Activarea licenței](https://docs.uavmatrix.com/ro/get-started/license-activation/).
- **Licența aparține unui membru al organizației.** Fleet Manager compară e-mailul proprietarului licenței din magazinul UAVmatrix cu e-mailurile membrilor. Consultați [Licențe](https://docs.uavmatrix.com/ro/fleet-manager/licenses/).
- **Rolul de Proprietar sau Administrator** în organizație. Observatorii nu văd **Asociază dispozitiv**. Consultați [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/).
- **Internet pe dronă**, prin Ethernet, Wi-Fi sau un modem mobil, cu HTTPS de ieșire (TCP 443) și TCP **8883** deschise. Portul 8883 transportă conexiunea MQTT criptată către Fleet Manager.
- **O versiune actuală UAVcast-Pro 6.** Asocierea pornește din **Administrare → Gestionarea flotei** în UAVcast-Pro. Armarea și dezarmarea, precum și calibrarea dinaintea zborului din Fleet Manager necesită UAVcast-Pro 6.3.0_rc13 sau mai nou; Fleet Manager marchează dronele mai vechi cu o insignă de versiune.

## Asocierea dronei

1. **Obțineți un cod de asociere în UAVcast-Pro.** Deschideți interfața web a dronei. În bara laterală, sub **Administrare**, selectați **Gestionarea flotei**, apoi **Conectează-te la Fleet Manager**. UAVcast-Pro afișează un **Cod de asociere** de 8 cifre, un contor **Expiră în** și mesajul **Se așteaptă confirmarea asocierii de către Manager...**

   ![Cardul UAVcast-Pro Conectează-te la Fleet Manager, cu butonul Conectează-te la Fleet Manager](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/fleet--connect.webp)

   *UAVcast-Pro → Gestionarea flotei înainte de asociere. După ce selectați Conectează-te la Fleet Manager, apar codul de 8 cifre, contorul Expiră în și mesajul Se așteaptă confirmarea asocierii de către Manager...*

   > **Codul este valabil 5 minute**
   >
   > Dacă numărătoarea expiră înainte să introduceți codul, selectați din nou **Conectează-te la Fleet Manager**. Introduceți întotdeauna codul afișat acum pe ecran: UAVcast-Pro așteaptă doar cel mai nou cod.

2. **Deschideți Asociază dispozitiv în Fleet Manager.** Accesați **Flotă** și selectați **Asociază dispozitiv**. Se deschide asistentul **Asociază o dronă**.

3. **Alegeți organizația.** La pasul **Organizație**, alegeți organizația din care trebuie să facă parte drona și selectați **Continuă**. Lista arată doar organizațiile în care sunteți Proprietar sau Administrator. Dacă aveți una singură, Fleet Manager o selectează și sare peste acest pas.

4. **Introduceți codul.** La pasul **Cod de asociere**, introduceți cele 8 cifre și selectați **Continuă**. Fleet Manager verifică codul și trece la **Confirmați dispozitivul**.

   ![Asistentul Asociază o dronă la pasul Cod de asociere, cu un cod de 8 cifre introdus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--code.webp)

   *Flotă → Asociază dispozitiv, pasul Cod de asociere, cu bara de progres care arată Organizația finalizată.*

5. **Confirmați dispozitivul.** Verificați datele trimise de UAVcast-Pro: **Nume**, **Nume gazdă**, **SO**, **Arhitectură** și **Versiune UAVcast**. Asigurați-vă că se potrivesc cu drona aflată în față, apoi selectați **Finalizează asocierea**.

   ![Pasul Confirmați dispozitivul cu nume, nume gazdă, SO, arhitectură și versiunea UAVcast](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--confirm.webp)

   *Pasul Confirmați dispozitivul: verificați că numele, numele gazdei, SO, arhitectura și Versiunea UAVcast se potrivesc cu drona aflată în față.*

6. **Denumiți drona.** Apare **Asociere finalizată!** cu câmpul **Numele dronei**. Introduceți un nume pe care echipa îl recunoaște pe hartă, de exemplu numărul de înmatriculare al aeronavei sau „Cercetare-14”, apoi selectați **Salvează**. Numele se sincronizează cu UAVcast-Pro când drona este online. Selectați **Vezi drona** ca să deschideți pagina ei.

   ![Ecranul Asociere finalizată cu câmpul Numele dronei și butonul Vezi drona](https://docs.uavmatrix.com/img/screenshots/fleet-manager/pair-device--complete.webp)

   *Asociere finalizată! cu câmpul Numele dronei completat cu un număr de înmatriculare.*

Între timp, UAVcast-Pro, care verifică din 5 în 5 secunde, primește certificatul dronei și setările de conexiune. Pagina sa Gestionarea flotei trece la **Conectat**.

## Verificarea conexiunii

Drona apare la **Flotă** și pe **Harta flotei** în câteva secunde. Insigna ei arată:

| Insignă | Ce înseamnă |
| --- | --- |
| **ASOCIERE** | Fleet Manager a emis certificatul și așteaptă primul heartbeat al dronei. |
| **ONLINE** | Drona este conectată. UAVcast-Pro trimite un heartbeat la fiecare 5 secunde. |
| **OFFLINE** | Nu s-a primit nimic timp de 20 de secunde. Cardul arată când a fost văzută ultima dată drona. |

Dacă insigna rămâne pe **ASOCIERE** sau trece pe **OFFLINE**, verificați de pe dronă că poate ajunge la Fleet Manager pe portul 8883:

```bash
nc -vz fleet-manager.uavmatrix.com 8883
```

O linie care se termină cu `succeeded!` înseamnă că portul este deschis. Orice altceva indică un firewall sau un operator mobil care blochează portul. Consultați [Drona este offline în Fleet Manager](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/).

## Trimiterea video și a telemetriei către o stație de sol

Asocierea nu pornește fluxuri, iar Fleet Manager afișează deja drona pe harta în timp real, cu telemetria și fără configurare suplimentară. Ca să o zburați dintr-un software de control la sol separat, de pe propriul calculator, consultați [Conectarea unei stații de sol](https://docs.uavmatrix.com/ro/fleet-manager/connect-gcs/): MavCraft se conectează prin **Direct link**, iar QGroundControl sau Mission Planner prin propriul VPN al dronei.

## Dacă asocierea eșuează

| Mesaj | Cauză și remediere |
| --- | --- |
| **Cod de asociere nevalid** | Codul nu există. Verificați cifrele sau cereți un cod nou în UAVcast-Pro. |
| **Acest cod de asociere a expirat** | Au trecut mai mult de 5 minute. Selectați din nou **Conectează-te la Fleet Manager** în UAVcast-Pro. |
| **Acest cod de asociere a fost deja folosit** | Codul a fost deja folosit, de cineva din echipă sau de dumneavoastră. Verificați **Flotă** pentru drona respectivă înainte de a asocia din nou. |
| **Licența nu aparține niciunui membru al acestei organizații** | Licența de pe dronă aparține unui e-mail care nu este membru. Invitați persoana în organizație sau cereți suportului să adauge e-mailul la contul Fleet Manager. Consultați [Licențe](https://docs.uavmatrix.com/ro/fleet-manager/licenses/#licenses-bought-with-another-email). |
| **Licența a expirat** / **Licența a fost rambursată** | Licența de pe dronă nu mai este activă. Reînnoiți-o sau activați o altă licență în UAVcast-Pro. |
| **Această dronă este deja asociată unei organizații** | Drona aparține altei organizații și trebuie eliminată mai întâi de acolo. Consultați [Eliminarea sau transferul unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/). |
| **Prea multe încercări. Așteptați un minut și încercați din nou.** | Au fost peste 10 verificări ale codului sau peste 5 încercări de asociere într-un minut. Așteptați un minut. |

Mai multe cauze și verificări: [Codul de asociere nu este valid sau a expirat](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/).

## Asocierea aceleiași drone din nou

Reasocierea unei drone în **aceeași** organizație îi păstrează numele și istoricul telemetriei și reînnoiește doar certificatul. Aveți nevoie de asta după ce selectați **Deconectează-te de la Fleet** în UAVcast-Pro sau când Fleet Manager afișează **Reasociere necesară**. Consultați [Reasocierea unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone).

Source: https://docs.uavmatrix.com/ro/fleet-manager/pair-uav/
