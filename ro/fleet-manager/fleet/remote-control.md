# Comenzi de la distanță

> Schimbați modurile de zbor, armați sau dezarmați, rulați misiuni și porniți calibrarea pre-zbor din panoul de control al dronei din Fleet Manager, cu verificări de siguranță.

**Panoul de control dronă** trimite comenzi către controlerul de zbor prin UAVcast-Pro și conexiunea criptată a Fleet Manager. Funcționează prin orice legătură de internet a dronei, inclusiv 4G, și nu are nevoie de VPN.

Deschideți-l cu **Operațiuni** de pe un card din [Flotă](https://docs.uavmatrix.com/ro/fleet-manager/fleet/), sau cu **Comenzi** din fereastra unei drone de pe [Harta flotei](https://docs.uavmatrix.com/ro/fleet-manager/map/). Pe hartă, panoul mai are filele **Terminal** și **Jurnale**.

![Panoul de control dronă cu coloanele Mod de zbor, Misiune și Acțiuni pentru un quadcopter armat](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel.webp)

*Panoul de control dronă pentru un quadcopter armat în LOITER: Mod de zbor cu butoanele RTL, Cerc și Loiter, Misiune cu o misiune de recunoaștere de 18 puncte selectată și Acțiuni cu Armare și Dezarmare.*

Doar utilizatorii cu rolurile **Proprietar** și **Administrator** pot trimite comenzi. Vezi [Roluri și permisiuni](https://docs.uavmatrix.com/ro/fleet-manager/team/roles-and-permissions/).

> **Comenzile de la distanță pun în mișcare aeronave reale**
>
> O comandă din Fleet Manager acționează asupra aeronavei ca și cum ar fi fost trimisă de o stație la sol. Păstrați un pilot cu stația la sol sau cu emițătorul RC în control la fiecare zbor, respectați regulile locale pentru operațiunile la distanță și BVLOS și tratați Fleet Manager ca pe un instrument de supraveghere și dispecerat, nu ca pe unica legătură.

## Antet

Antetul afișează starea dronei, indicatoarele **ARMAT** și **FAILSAFE**, insigna **Failsafe GCS**, selectorul de culoare de pe hartă (**Schimbă culoarea pe hartă**, cu **Revino la automat**) și un link **Detalii** către [pagina dronei](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/).

Dacă failsafe-ul GCS al controlerului de zbor este dezactivat, panoul afișează avertismentul: **Failsafe GCS nu este activat. Fără failsafe GCS, vehiculul nu va executa revenirea la lansare dacă pierde conexiunea cu stația la sol.** Configurați failsafe-ul în software-ul stației la sol (parametrul ArduPilot `FS_GCS_ENABLE`) înainte de a zbura în afara liniei vizuale directe.

## Mod de zbor

Alegeți un mod din lista derulantă sau folosiți butoanele rapide **RTL**, **Cerc** și **Loiter** (**Menținere** la rovere). Fiecare schimbare de mod cere confirmare, iar cu cât modul este mai periculos, cu atât verificarea este mai strictă:

| Confirmare | Moduri |
| --- | --- |
| Simplă: **Schimbați la *MODE*?** | STABILIZE, ALT_HOLD, LOITER, POSHOLD, BRAKE, FLOWHOLD, HOLD, FBWA, FBWB, CRUISE, QHOVER, QLOITER, QSTABILIZE |
| Cu o descriere a ce face modul | AUTO, GUIDED, RTL, SMART_RTL, CIRCLE, FOLLOW, ZIGZAG, QRTL, TAKEOFF, AVOID_ADSB, ACRO, MANUAL |
| Scrieți numele modului pentru confirmare | LAND, SPORT, AUTOTUNE, FLIP, DRIFT, THROW, QLAND, QACRO, AUTOROTATE |

![Dialog de confirmare a schimbării modului, care cere scrierea LAND pentru confirmare](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--mode-confirm.webp)

*Confirmare pentru LAND, un mod care trebuie scris pentru a fi confirmat.*

Listele de moduri sunt cele ale ArduPilot (Copter, Plane, Rover și Sub). Pe un controler de zbor PX4, schimbați modurile din stația la sol.

## Misiune

Rulează [misiunile](https://docs.uavmatrix.com/ro/fleet-manager/missions/) salvate în organizația dumneavoastră:

- **Selectați misiunea** alege o misiune salvată. Contorul arată punctul de traseu curent și totalul, de exemplu `3/18`, sau **Niciunul**.
- **Pornește** citește mai întâi misiunea de pe dronă și o compară cu cea selectată. Dacă diferă, apare mesajul **Misiunea nu este încărcată pe dronă**, cu butonul **Încarcă și pornește**.
- **Oprește**, **Citește** (descarcă misiunea de pe dronă) și **Golește**.

Fiecare acțiune cere confirmare.

## Acțiuni

- **Armare** și **Dezarmare**. Dialogul de armare spune **Această acțiune va arma drona. Înainte de armare, asigurați-vă că toată lumea este departe de elice.** Bifați **Armare forțată (ignoră verificările înainte de armare)** doar pe banc de probă: opțiunea sare peste verificările care opresc o decolare nesigură.
- **Selectați acțiunea... → Calibrare pre-zbor** calibrează giroscopul și nivelează accelerometrul. Mențineți vehiculul complet nemișcat pe o suprafață orizontală, apoi selectați **Începe calibrarea**.

![Dialog de armare cu avertismentul despre elice și caseta Armare forțată](https://docs.uavmatrix.com/img/screenshots/fleet-manager/control-panel--arm-confirm.webp)

*Dialogul de armare cu avertismentul despre elice și caseta Armare forțată (ignoră verificările înainte de armare) nebifată.*

Armarea, dezarmarea și calibrarea pre-zbor necesită UAVcast-Pro **6.3.0_rc13** sau mai nou pe dronă. Pe versiunile mai vechi, panoul afișează **Este necesară actualizarea UAVcast**. Vezi [Actualizarea](https://docs.uavmatrix.com/ro/get-started/updating/).

## Când o comandă nu ajunge la destinație

- Drona trebuie să fie online. Comenzile către o dronă offline eșuează.
- Fleet Manager așteaptă ca drona să confirme fiecare comandă. Dacă controlerul de zbor refuză, de exemplu la armare cu verificările de pre-armare nereușite, eroarea apare în panou și în mesajele de stare ale dronei.
- Mesajele controlerului de zbor (erorile de pre-armare, schimbările de mod) apar în fereastra dronei de pe hartă și în fila [Jurnale](https://docs.uavmatrix.com/ro/fleet-manager/fleet/uav-details/#logs).

Pentru ecrane de telefon, vezi [Vizualizarea lite](https://docs.uavmatrix.com/ro/fleet-manager/lite-view/).

Source: https://docs.uavmatrix.com/ro/fleet-manager/fleet/remote-control/
