# Lite View

> Lite View ang control screen ng Fleet Manager para sa telepono: listahan ng fleet, live na baterya, GPS at altitude, flight mode at pag-start, pause at RTL ng mission.

**Lite Control** ay bersyon ng Fleet Manager na angkop sa telepono para gamitin sa field: malalaking button, mga pangunahing bagay lang, at live na update sa mobile data ng telepono mo.

## Buksan ang Lite View

Sa telepono mo, mag-sign in sa Fleet Manager, buksan ang menu at piliin ang **Fleet → Lite View**. Puwede ka ring pumunta nang diretso sa `https://fleet-manager.uavmatrix.com/lite`. Idagdag ito sa home screen mo para mabuksan sa isang tap.

## Listahan ng fleet

Ipinapakita ng listahan ang bawat drone kasama ang status at baterya nito (kulay kahel kapag mas mababa sa 40 %, pula kapag mas mababa sa 20 %), ang indicator na **Live updates active**, at ang bilang na **n online / n total**. I-tap ang isang drone para buksan ang control screen nito.

![Listahan ng fleet sa Lite View sa telepono, may ilang drone, status at baterya](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite.webp)

*Lite View sa telepono na 390 × 844: listahan ng Fleet na may 33 online / 46 total, flight mode at baterya bawat drone.*

## Screen ng drone

- Mga banner para sa **Naka-arm ang sasakyan** at **Aktibo ang failsafe**.
- Mga card para sa **Baterya**, **GPS**, **Altitude** at **Bilis**.
- **Device ID**, **Organisasyon**, **Posisyon** at **Tingnan ang lahat ng detalye** (magbubukas ng buong UAV page).

![Screen ng drone sa Lite View na may banner ng armed, mga status card at control button](https://docs.uavmatrix.com/img/screenshots/fleet-manager/lite--drone.webp)

*Lite View para sa drone na naka-arm sa AUTO: banner na Naka-arm ang sasakyan, mga card na Baterya, GPS, Altitude at Bilis, at ang mga control ng mode at mission.*

### Status ng kaligtasan

Ipinapakita ng Lite View ang **NAKA-ARM** (*Aktibo ang mga motor - mag-ingat*) o **NAKA-DISARM** (*Ligtas lapitan*), pero walang button na i-arm o i-disarm: **Para sa kaligtasan, dapat gawin ang pag-arm/disarm sa iyong Ground Control Station (QGC, Mission Planner).**

### Flight mode (Owner at Admin)

Ipinapakita ng **Mabilis na access** ang mga mode na madalas mong gamitin para sa uri ng sasakyan, at ang **Lahat ng mode** ang buong listahan. Lumilipat nang may simpleng kumpirmasyon ang mga ligtas na mode. Ang mga navigation mode at mapanganib na mode naman ay nagtatanong ng **Palitan sa *MODE*?** na may mas mahigpit na pagsusuri, gaya ng sa [control panel](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remote-control/#flight-mode).

### Mission control (Owner at Admin)

Para sa mission na nasa drone na:

- **Simulan** / **Ituloy**, **I-pause**, **RTL** at **Itigil**, bawat isa ay may kumpirmasyon. Gumagamit ang mga rover ng HOLD sa halip na LOITER para mag-pause at mag-stop.
- **Tumalon sa waypoint**: piliin ang numero gamit ang − at +, pagkatapos **Tumalon sa WP n**. Ipinapakita ng **Kasalukuyang nasa waypoint n** ang progreso.
- **I-refresh ang data ng misyon** ang nagre-reload ng mission mula sa drone.

Kung walang mission ang drone, makikita mo ang **Walang naka-load na misyon**. I-upload muna ang isa mula sa [Mga misyon](https://docs.uavmatrix.com/fil/fleet-manager/missions/) sa computer.

Source: https://docs.uavmatrix.com/fil/fleet-manager/lite-view/
