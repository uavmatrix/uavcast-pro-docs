# Video sacadat, întârziat sau gri pe 4G

> Remediați blocajele, petele gri și întârzierea video-ului UAVcast-Pro prin LTE sau VPN, potrivind rata de biți, rezoluția, FPS-ul și rata de recuperare a fluxului cu legătura.

Imaginea ajunge, dar se sacadează, îngheață, are pete gri pe ecran sau rămâne în urma cu câteva secunde. Aproape întotdeauna fluxul cere mai mult decât poate transporta legătura, sau encoderul trimite cadre cheie prea rar ca să se poată recupera după pachetele pierdute.

| Ce vedeți | Cauza probabilă | Începeți la |
| --- | --- | --- |
| Pete gri sau verzi care dispar după o secundă sau două | Pachete pierdute și prea puține cadre cheie pentru recuperare | [Verificarea 2](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/#check-2) |
| Fluent pe Wi-Fi, se sacadează sau îngheață pe LTE | Rata de biți depășește ce poate transporta uplinkul mobil | [Verificarea 1](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/#check-1) |
| Se sacadează chiar și în rețeaua locală | Limita procesorului dronei sau stația la sol nu poate decoda suficient de repede | [Verificarea 3](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/#check-3) |
| Video-ul are secunde de întârziere față de dronă | Vă uitați la previzualizarea din browser sau stația la sol face buffer | [Verificarea 4](https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/#check-4) |

## Verificarea 1: reduceți rata de biți și rezoluția

Uplinkul mobil este mult mai lent decât viteza de download și se schimbă când drona trece dintr-o celulă în alta. Porniți de jos și urcați treptat.

1. Mergeți la **Cameră → Setări cameră**.
2. Setați **Rezoluție** la 1280×720 sau mai mic.
3. Setați **Alege FPS** la 15 sau 20.
4. Mutați glisorul **Rata de biți:** la aproximativ 1000–1500 kbps. `0` înseamnă automat.
5. Setările se salvează pe măsură ce le modificați, iar camera le preia.
6. Zburați sau conduceți traseul care vă interesează. Dacă rezistă, creșteți câte o valoare pe rând.

![Card Setări cameră cu Rezoluție, Alege FPS, Rata de biți și Rata de recuperare a fluxului](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--settings.webp)

*Cameră → Setări cameră: Rezoluție, Alege FPS, Rata de biți și Rata de recuperare a fluxului sunt valorile de reglat pentru uplink.*

> **Cât de mult transportă legătura?**
>
> **Panou de control → Trafic de rețea** arată rata TX live pentru fiecare interfață. Dacă interfața modemului stă la același plafon indiferent de rata de biți setată, acel plafon este uplinkul dumneavoastră.

## Verificarea 2: setați o rată de recuperare a fluxului mai rapidă

Petele gri apar din pachetele pierdute. Decodorul poate repara imaginea doar la următorul cadru cheie. **Rata de recuperare a fluxului** stabilește cât de des se trimit cadrele cheie.

1. În **Cameră → Setări cameră**, găsiți **Rata de recuperare a fluxului**.
2. Mutați glisorul de la **Auto** spre **Ultra rapid**: mai puține cadre între cadrele cheie repară imaginea mai repede, dar folosesc mai multă lățime de bandă. Spre **Economisire de lățime de bandă** se economisește lățime de bandă, dar recuperarea este lentă. Indicația de sub glisor (de exemplu *Compatibil cu VPN/WiFi*) vă spune pentru ce se potrivește fiecare poziție.
3. Salvați și comparați. Dacă legătura este foarte lentă, combinați o rată de recuperare mai rapidă cu o rată de biți mai mică (verificarea 1).

Pe **Auto**, UAVcast-Pro trimite un cadru cheie pe secundă (unul la fiecare *FPS* cadre, sau la fiecare 30 de cadre când FPS-ul este pe auto).

## Verificarea 3: verificați încărcarea procesorului

UAVcast-Pro codifică H.264 prin software. Pe un Raspberry Pi Zero 2 W, sau cu două camere care transmit simultan, procesorul poate rămâne fără resurse.

1. Deschideți **Cameră → Setări cameră** și uitați-vă la cardul **Încărcarea sistemului**.
2. Dacă scrie **CPU-ul este aproape de limită. Reduce rezoluția sau rata de biți.**, faceți exact asta.
3. Cu **Flux dublu** activat, reduceți rezoluția sau rata de biți a unui flux, sau opriți al doilea flux.
4. Verificați **Panou de control** pentru **Încetinită (căldură sau alimentare)** de sub **Sursă de alimentare**. Un procesor limitat codifică mai lent. Vezi [Subtensiune și limitarea procesorului](https://docs.uavmatrix.com/ro/troubleshooting/undervoltage-and-throttling/).

## Verificarea 4: știți ce flux urmăriți

**Previzualizarea în direct** din browser și fereastra video de pe **Harta de zbor** trec prin serverul media integrat, care adaugă întârziere. Sunt pentru configurare, nu pentru zbor. Fluxul către stația la sol merge direct prin UDP și are latență mult mai mică.

Dacă stația la sol în sine întârzie:

- În QGroundControl, verificați că modul cu latență mică este activat în setările video.
- În pipeline-urile GStreamer, folosiți `sync=false` la sink-ul video, ca în [comanda de test](https://docs.uavmatrix.com/ro/troubleshooting/no-video-in-gcs/#check-5).
- Pe VPN, asigurați-vă că ZeroTier sau Tailscale ajunge direct la dronă și nu printr-un releu. Tailscale arată releul folosit sub **Releu**, pe pagina **Rețea privată virtuală**.

## Verificarea 5: verificați semnalul mobil

Mergeți la **Modem** și uitați-vă la **Calitatea semnalului** și **Tehnologie** din **Informații despre modem**. Un semnal slab, sau o revenire de la LTE la 3G, reduce uplinkul. Mutați modemul departe de controlerul de zbor, de ESC-uri și de firele de alimentare, sau folosiți un modem cu antene externe.

## Încă sacadat?

[Descărcați jurnalele](https://docs.uavmatrix.com/ro/troubleshooting/collect-logs/) (**Server cameră**, ultimele 30 de minute) și trimiteți-le la **[support@uavmatrix.com](mailto:support@uavmatrix.com)**, împreună cu modelul camerei, rezoluția, FPS-ul, rata de biți și tipul de legătură pe care zburați.

Vezi și: [Setări cameră](https://docs.uavmatrix.com/ro/uavcast-pro/camera/) · [Modem mobil](https://docs.uavmatrix.com/ro/uavcast-pro/connectivity/cellular-modem/)

Source: https://docs.uavmatrix.com/ro/troubleshooting/choppy-or-delayed-video/
