# Panourile de setări

> Ce face fiecare panou de setări MavCraft GCS, cu un ghid cu imagini pentru fiecare secțiune: vehicul, ieșiri, pre-zbor, siguranță, mesaje și alerte, video, transmisie live, hartă și setările aplicației.

Setările se deschid în panouri. Panourile vehiculului stau în **marginea din dreapta** a vederii Zbor, cu o filă pentru fiecare panou. Panourile aplicației stau în **bara din stânga**. Fiecare setare este la cel mult trei clicuri distanță.

![Panoul Vehicul deschis în dreapta vederii Zbor](https://docs.uavmatrix.com/ro/assets/images/drawer-vehicle-4ee9c5c23a5321fda0c1de08313f30e9.webp)

[Transmisie liveTransmiteți pe YouTube, Twitch, Facebook sau un receptor SRT, pas cu pas.](https://docs.uavmatrix.com/ro/mavcraft/settings/go-live/)[VideoGăsiți un flux, HUD-ul peste video, decodarea și înregistrările.](https://docs.uavmatrix.com/ro/mavcraft/settings/video/)[Ieșire HUDTrimiteți video-ul cu HUD către OBS, VLC sau altă stație la sol.](https://docs.uavmatrix.com/ro/mavcraft/settings/hud-output/)[Vehicul, Ieșiri și Pre-zborArmare, schimbare de mod, mutarea servo-urilor și releelor, și lista de verificare.](https://docs.uavmatrix.com/ro/mavcraft/settings/vehicle/)[SiguranțăCe face vehiculul la baterie scăzută sau la pierderea legăturii, și geofence-ul.](https://docs.uavmatrix.com/ro/mavcraft/settings/safety/)[Mesaje și alertePop-up-uri, voce, niveluri de avertizare și propriile reguli de avertizare.](https://docs.uavmatrix.com/ro/mavcraft/settings/messages-and-alerts/)[HartăFurnizori de hărți, vedere 3D, hărți offline și chei API.](https://docs.uavmatrix.com/ro/mavcraft/settings/map/)[Suprapuneri pe hartăSpațiu aerian, meteo, trafic aerian, etichete și linii de direcție.](https://docs.uavmatrix.com/ro/mavcraft/settings/map-overlays/)[Aplicație, jurnale și ajutorTemă, limbă, unități, actualizări, jurnale de zbor și diagnostic.](https://docs.uavmatrix.com/ro/mavcraft/settings/app/)

## Folosirea unui panou

- **Deschideți** un panou făcând clic pe filă. Faceți clic din nou pe filă, sau apăsați **ESC**, ca să-l închideți. Un clic în afara unui panou neblocat îl închide și el.
- **Blocați** un panou cu iconița cu ac, ca să rămână deschis cât timp folosiți harta.
- **Redimensionați** un panou trăgând de marginea lui interioară. Faceți dublu clic pe margine ca să resetați lățimea.
- **Restrânge tot** sau **Extinde tot** secțiunile cu cele două iconițe din partea de sus a unui panou de setări.
- **Citește mai mult** dintr-o secțiune deschisă deschide ghidul acelei secțiuni în browser.
- Un avertisment dintr-un panou este listat în partea de sus a lui, cu un buton către panoul care îl rezolvă.

> **sfat**
>
> Apăsați **Ctrl+K** (**⌘K** pe Mac) și scrieți ce căutați. Căutarea găsește setările după nume și deschide panoul și secțiunea potrivite.

## Vehicul

Fila **Vehicul** este pentru vehiculul din fața dumneavoastră: armare, decolare, revenire, aterizare și schimbare de mod de zbor, verificarea stării lui și deschiderea paginilor de configurare. Vezi [Vehicul](https://docs.uavmatrix.com/ro/mavcraft/settings/vehicle/).

## Ieșiri

Fila **Ieșiri** mută servo-uri și comută relee manual, pentru un cleste, o lumină sau un declanșator de cameră. Vezi [Ieșiri](https://docs.uavmatrix.com/ro/mavcraft/settings/vehicle/#outputs).

## Pre-zbor

Fila **Pre-zbor** arată lista de verificare înainte de zbor, cu verificări pe care MavCraft le face pentru dumneavoastră și verificări pe care le bifați singur. Vezi [Pre-zbor](https://docs.uavmatrix.com/ro/mavcraft/settings/vehicle/#preflight).

## Siguranță

Fila **Siguranță** setează failsafe-urile: ce face vehiculul când bateria este scăzută, când se pierde radioul sau stația la sol, sau când ajunge la geofence. Vezi [Siguranță](https://docs.uavmatrix.com/ro/mavcraft/settings/safety/).

## Mesaje și alerte

Fila **Mesaje și alerte** stabilește cum aflați despre probleme: pop-up-uri, voce, niveluri de avertizare și propriile reguli. Vezi [Mesaje și alerte](https://docs.uavmatrix.com/ro/mavcraft/settings/messages-and-alerts/).

## Video

Fila **Video** stabilește de unde vine video-ul și cum se afișează, se înregistrează și se trimite mai departe.

- [Video](https://docs.uavmatrix.com/ro/mavcraft/settings/video/): sursa, HUD-ul peste video, decodarea și înregistrările.
- [Transmisie live](https://docs.uavmatrix.com/ro/mavcraft/settings/go-live/): transmiteți pe YouTube, Twitch, Facebook sau un receptor SRT.
- [Ieșire HUD](https://docs.uavmatrix.com/ro/mavcraft/settings/hud-output/): trimiteți video-ul cu HUD către alte programe.

## Hartă

![Panoul Hartă cu secțiunile sale închise](https://docs.uavmatrix.com/img/mavcraft/drawer-map.webp)

Fila **Hartă** controlează harta și ce se desenează pe ea.

- [Hartă](https://docs.uavmatrix.com/ro/mavcraft/settings/map/): furnizorul, vederea 3D, vederea sintetică, hărțile offline, cheile API și cache-ul de dale.
- [Suprapuneri pe hartă](https://docs.uavmatrix.com/ro/mavcraft/settings/map-overlays/): spațiu aerian, meteo, banda de telemetrie, liniile de direcție, etichete, trafic aerian, valorile implicite de planificare și caseta de informații a cursorului.

## Stare

Fila **Stare** listează fiecare valoare în timp real pe care o trimite vehiculul. Marcați o valoare cu o steluță ca s-o adăugați la un gadget **Valori rapide**, sau adăugați-o din chiar gadgetul. Vezi [Gadgeturi](https://docs.uavmatrix.com/ro/mavcraft/gadgets/#quick-values).

## Partajare

Fila **Partajare** creează un link web privat, criptat cap-coadă, către această hartă și vehiculele pe care le alegeți. Oricine are linkul poate urmări într-un browser, iar cei care urmăresc nu pot controla nimic. Alegeți titlul, vehiculele, ce se partajează, calitatea video, cât timp rămâne activ linkul și câți oameni pot urmări.

Vezi [Linkul de partajare și confidențialitatea](https://docs.uavmatrix.com/ro/mavcraft/share/) ca să aflați cum funcționează și ce se stochează sau nu.

## Panourile aplicației

Bara din stânga conține panourile de la nivelul întregii aplicații.

- **Conexiuni:** se deschide din insigna de legătură din bara de sus. Vezi [Conexiuni](https://docs.uavmatrix.com/ro/mavcraft/connections/).
- **Jurnale:** jurnalele de zbor de pe acest calculator, cu redare. Vezi [Jurnale](https://docs.uavmatrix.com/ro/mavcraft/settings/app/#logs).
- **Aplicație:** temă, limbă, unități, pluginuri, actualizări și [asistentul AI](https://docs.uavmatrix.com/ro/mavcraft/ai-assistant/). Vezi [Aplicație](https://docs.uavmatrix.com/ro/mavcraft/settings/app/).
- **Ajutor:** diagnostic pentru asistență, linkuri și scurtături. Vezi [Ajutor](https://docs.uavmatrix.com/ro/mavcraft/settings/app/#help).

Source: https://docs.uavmatrix.com/ro/mavcraft/settings/
