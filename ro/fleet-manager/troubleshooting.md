# Depanarea Fleet Manager

> Rezolvați problemele frecvente din Fleet Manager: erori de asociere, drone blocate pe ASOCIERE sau offline, reasociere necesară, fluxuri lipsă și comenzi eșuate.

Porniți de la ce vedeți. Fiecare rând duce la remediere, fie mai jos, fie pe paginile comune de [depanare](https://docs.uavmatrix.com/ro/troubleshooting/).

| Ce vedeți | Cauza probabilă | Mergeți la |
| --- | --- | --- |
| **Cod de asociere nevalid**, **Acest cod de asociere a expirat**, **Acest cod de asociere a fost deja folosit** | Greșeală de scriere, cod mai vechi de 5 minute sau deja folosit | [Codul de asociere nu este valid sau a expirat](https://docs.uavmatrix.com/ro/troubleshooting/pairing-code-invalid/) |
| **Licența nu aparține niciunui membru al acestei organizații** | Licența a fost cumpărată cu un e-mail care nu este membru | [Licențe cumpărate cu alt e-mail](https://docs.uavmatrix.com/ro/fleet-manager/licenses/#licenses-bought-with-another-email) |
| **Această dronă este deja asociată unei organizații** | Drona aparține încă altei organizații | [Mutarea unei drone într-o altă organizație](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#move-a-drone-to-another-organization) |
| UAVcast-Pro afișează **Nu a fost găsită nicio licență validă** sau **Licență nevalidă sau inactivă** | Licența nu este activată pe dronă, a expirat sau a fost rambursată | [Licența nu se activează](https://docs.uavmatrix.com/ro/troubleshooting/license-activation-failed/) |
| Nu există butonul **Asociază dispozitiv** | Sunteți Observator | [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/) |
| Drona este blocată pe **ASOCIERE** | Drona nu s-a conectat încă la broker | [Blocată pe ASOCIERE](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/#stuck-on-pairing) |
| Drona este **OFFLINE** | Fără internet, port 8883 blocat sau UAVcast-Pro nu rulează | [Drona este offline în Fleet Manager](https://docs.uavmatrix.com/ro/troubleshooting/drone-offline-fleet-manager/) |
| **Reasociere necesară** | Certificat de conexiune vechi | [Reasocierea unei drone](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone) |
| **FĂRĂ MAVLINK** pe hartă | UAVcast-Pro nu are date de la controlerul de zbor | [Lipsește heartbeat-ul MAVLink](https://docs.uavmatrix.com/ro/troubleshooting/no-mavlink-heartbeat/) |
| Atribuirea eșuează: **Configurația nu a putut fi trimisă dronei - este posibil să fie offline** | Drona este offline sau nu a confirmat în 15 s | [Atribuirea nu se salvează](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/#binding-wont-save) |
| Atribuirea există, dar nu ajung telemetria și video în stația de sol | Firewall, port greșit sau flux oprit | [Niciun flux în stația de sol](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/#no-stream-at-the-ground-station) |
| Stația de sol s-a alăturat VPN-ului, dar nu ajunge la dronă | Tipul dispozitivului, drona nu este în VPN sau UDP blocat | [VPN-ul este conectat, dar nu ajungeți la drone](https://docs.uavmatrix.com/ro/troubleshooting/vpn-cant-reach-drone/) |
| Comenzile nu funcționează, apare **Este necesară actualizarea UAVcast** | Drona este offline, rol de Observator sau UAVcast-Pro vechi | [Comenzile eșuează](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/#commands-fail) |
| **Cererea a expirat. Este posibil ca UAVcast să nu poată fi accesat.** la deschiderea UAVcast-Pro de la distanță | Legătură lentă prin proxy | [Proxy-ul este lent sau incomplet](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/#proxy-is-slow-or-incomplete) |
| E-mailul de invitație nu a ajuns niciodată | Filtrul de spam sau adresă greșită | [Invitația nu a fost primită](https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/#invitation-not-received) |

## Blocată pe ASOCIERE

**ASOCIERE** înseamnă că Fleet Manager a acceptat codul și așteaptă primul heartbeat al dronei prin MQTT.

1. Uitați-vă pe pagina **Gestionarea flotei** din UAVcast-Pro. Dacă încă scrie **Se așteaptă confirmarea asocierii de către Manager...**, drona nu și-a luat certificatul. Verificați dacă are internet.

2. Verificați TCP 8883 de ieșire de pe dronă:

   ```bash
   nc -vz fleet-manager.uavmatrix.com 8883
   ```

3. Dacă ați introdus un cod **mai vechi** de la aceeași dronă (de exemplu după ce ați selectat **Conectează-te la Fleet Manager** de două ori), UAVcast-Pro nu îl mai așteaptă. Selectați **Deconectează-te de la Fleet**, dacă apare, obțineți un cod nou și asociați din nou în aceeași organizație. Drona își păstrează înregistrarea.

Drona are 15 minute de la expirarea codului ca să-și ia certificatul. După aceea, asociați din nou.

## Atribuirea nu se salvează

Fleet Manager salvează o atribuire doar după ce drona o confirmă. Verificați că drona apare **ONLINE**, apoi încercați din nou. Dacă drona este online, dar atribuirile eșuează în continuare, este posibil ca drona să nu fie în VPN: verificați la **Rețea → Dispozitive conectate** dacă apare cu tipul **UAV**, sau folosiți **Trimite pe dronă**.

## Niciun flux în stația de sol

1. La **Rețea → Atribuiri de fluxuri**, verificați că **Video** și **Telemetrie** sunt pornite și notați **Porturile**.
2. Verificați că programul stației de sol ascultă exact pe aceste porturi. Doar prima dronă de pe un laptop folosește 5600 / 14550; fiecare altă dronă are porturile ei.
3. Permiteți UDP de intrare pe aceste porturi în firewall-ul laptopului. Pe Windows, permiteți QGroundControl sau Mission Planner pe rețelele **Private** și **Public**.
4. Rulați `tailscale status` pe laptop și verificați că drona apare în listă.

Mai multe detalii: [Telemetria nu ajunge în stația de sol](https://docs.uavmatrix.com/ro/troubleshooting/no-telemetry-in-gcs/) și [Nu există video în stația de sol](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/).

## Comenzile eșuează

- Drona trebuie să fie **ONLINE**.
- Doar Proprietarii și Administratorii pot trimite comenzi. Observatorii nu primesc butoanele de comandă, iar serverul respinge comenzile de la ei.
- Armarea, dezarmarea și calibrarea dinaintea zborului necesită UAVcast-Pro 6.3.0_rc13 sau mai nou. [Actualizați UAVcast-Pro](https://docs.uavmatrix.com/ro/get-started/updating/).
- Controlerul de zbor poate refuza o comandă, de exemplu armarea cu verificările de pre-armare eșuate. Citiți mesajul lui în fereastra de pe hartă sau în fila **Jurnale**.

## Proxy-ul este lent sau incomplet

**Deschide prin proxy** trimite fiecare cerere de pagină prin legătura dronei, cu 30 de secunde pentru fiecare cerere, și nu transportă funcțiile în timp real (WebSocket). Pe o legătură mobilă slabă, așteptați să se încarce complet pagina sau alăturați-vă VPN-ului și folosiți **Deschide prin VPN**. Consultați [Deschiderea UAVcast-Pro de la distanță](https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-uavcast/).

## Invitația nu a fost primită

Rugați persoana să verifice spamul. La **Echipă**, verificați e-mailul din **Invitații în așteptare**. Dacă este greșit, **Revocați**-l și invitați din nou. Invitațiile expiră după 7 zile.

## Încă blocat

Deschideți un tichet din butonul de suport, cu o captură de ecran, sau scrieți la [support@uavmatrix.com](mailto:support@uavmatrix.com). Includeți numele dronei și ID-ul dispozitivului (de pe pagina dronei). Trimiteți pachetul de jurnale UAVcast-Pro (un ZIP) la [support@uavmatrix.com](mailto:support@uavmatrix.com), cu numărul tichetului, deoarece tichetele acceptă doar imagini. Consultați [Suport](https://docs.uavmatrix.com/ro/fleet-manager/support/) și [Colectarea jurnalelor](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/troubleshooting/
