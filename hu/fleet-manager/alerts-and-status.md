# Állapotjelzők és értesítések

> Mit jelentenek a Fleet Manager offline, NINCS MAVLINK, GPS, failsafe és akkumulátor-jelzői, valamint a rendszerüzenetek, az állapotoldal és a riasztások.

A Fleet Manager ott jelzi a problémákat, ahol éppen néz: a térképen, a flottalistában és az egyes drónok oldalán. Ez az oldal felsorolja az összes jelzőt, és leírja, mit kell tenni velük.

## Drónjelzők

| Jelző | Hol | Jelentés | Első teendő |
| --- | --- | --- | --- |
| **OFFLINE**, szürke jelölő óra jelvénnyel | Flotta, térkép, UAV-oldal | 20 másodperce nem érkezett adat az UAVcast-Pro szoftvertől | A drón internetkapcsolata és a 8883-as port. Lásd: [Drón offline állapot a Fleet Managerben](https://docs.uavmatrix.com/hu/troubleshooting/drone-offline-fleet-manager/). |
| **NINCS MAVLINK**, narancssárga gyűrű, benne **!** jellel | Térkép | Az UAVcast-Pro szoftver elérhető, de 10 másodperce nem érkezett adat a repülésvezérlőtől | A repülésvezérlő tápellátása és kábele. Lásd: [Nincs MAVLink heartbeat](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/). |
| Piros szaggatott gyűrű, **NINCS GPS** | Térkép | Nincs műhold, vagy nincs rögzített pozíció | Az antenna kilátása az égboltra, és a GPS-kábel. |
| Sárga szaggatott gyűrű, **GYENGE GPS** | Térkép | Hatnál kevesebb műhold, vagy csak 2D-s pozíció | Repülés előtt várjon több műholdra. |
| Akku sárga vagy piros színben | Flotta-kártyák | 50 % alatt, illetve 20 % alatt | Tervezze meg a leszállást. |
| **ÉLESÍTVE** | UAV-oldal, vezérlőpanel, térképi felugró ablak | A motorok élesítve | Kezelje a gépet élesként. |
| **FAILSAFE** | UAV-oldal, vezérlőpanel | A repülésvezérlő failsafe állapotban van | A repülésvezérlő üzenetei a térképi felugró ablakban és a **Naplók** részben. |
| **GCS failsafe** / **A GCS failsafe nincs engedélyezve** | UAV-oldal, vezérlőpanel | A földi állomás failsafe-je aktiválódott, vagy nincs beállítva | Állítsa be a `FS_GCS_ENABLE` paramétert, mielőtt BVLOS-repülést végez. |
| **Újrapárosítás szükséges** | Flotta, UAV-oldal | A drón régi kapcsolati tanúsítványt használ | [A drón újrapárosítása](https://docs.uavmatrix.com/hu/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Jel** gyenge | Térképi felugró ablak | Az oda-vissza idő 600 ms fölé nő, vagy három ping nem kap választ | Mobilhálózati lefedettség, vagy túlterhelt adatkapcsolat. |

A jelzők élőben frissülnek, amíg az oldal nyitva van. A Fleet Manager 5 másodpercenként ellenőrzi az offline drónokat.

![Térképrészlet közelről: jelzők offline, NINCS MAVLINK és GYENGE GPS gyűrűkkel](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Négy jelző közelről: egy egészséges drón, egy OFFLINE jelző óra jelvénnyel, egy NINCS MAVLINK narancssárga gyűrűvel, és egy GYENGE GPS sárga szaggatott gyűrűvel.*

## Tevékenységnapló

A csapat változásai (párosítás, drónok eltávolítása, adatfolyam-hozzárendelések, meghívások, szerepkör-módosítások, VPN) a [Vezérlőpult](https://docs.uavmatrix.com/hu/fleet-manager/dashboard/) oldalon, a **Legutóbbi tevékenységek** alatt jelennek meg, azzal együtt, hogy ki végezte őket.

## Rendszerüzenetek

Ha az UAVmatrix tervezett karbantartást vagy incidenst jelez, minden oldal tetején sáv jelenik meg: kék az információhoz, borostyánsárga a figyelmeztetéshez, piros a kritikus eseményhez. A bezárás után a sáv addig rejtve marad, amíg új böngészőmunkamenetben meg nem nyitja a Fleet Managert.

## Állapotoldal

A **Rendszer → Állapot** oldalon (ez a **Rendszerállapot** oldal) látható, hogy a Fleet Manager rendben működik-e: **Minden rendszer működik**, vagy **Problémákat tapasztalunk**, és alatta az **Aktív incidensek** listája. A **Korábbi incidensek** a már megoldott eseteket mutatja a **Felbontás** megjelölésével. Ha sok drón egyszerre megy offline, ezt nézze meg elsőként.

![A Rendszerállapot oldal: Minden rendszer működik, és a korábbi incidensek listája](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Rendszerállapot: Minden rendszer működik, két korábbi incidens Megoldva állapotban.*

## E-mail és webhook-riasztások

A Fleet Manager egyelőre nem küld e-mailben, SMS-ben vagy webhookon riasztást a drónesemények miatt (például alacsony akkumulátor vagy offline drón esetén). A térképet vagy a flottalistát tartsa nyitva az irányítóteremben, az akkumulátor és az adatkapcsolat megszakadása elleni védelemhez pedig a repülésvezérlő saját failsafe-funkcióira támaszkodjon.

Source: https://docs.uavmatrix.com/hu/fleet-manager/alerts-and-status/
