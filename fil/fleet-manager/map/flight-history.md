# History ng lipad

> I-replay ang naitalang lipad ng drone sa mapa ng Fleet Manager, basahin ang tagal, max altitude at bilis, mag-save ng pinangalanang lipad at itakda ang retention ng telemetry.

Nagre-record ang Fleet Manager ng telemetry ng bawat drone kada segundo habang konektado ito: posisyon, altitude, bilis, heading, baterya, flight mode, estado ng arm at GPS. Ini-replay ng **History ng lipad** ang recording na iyon sa mapa.

## Buksan ang history ng drone

Sa **Mapa ng Fleet**, piliin ang marker ng drone at pagkatapos ang **History** sa popup. Bubukas sa ibaba ng mapa ang drawer na ***pangalan* - History ng lipad**.

![Drawer ng history ng lipad sa ilalim ng mapa na may session picker, mga kontrol ng playback, stats at replay ng path ng lipad](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--history.webp)

*History ng lipad para sa isang inspection drone: napiling naka-save na lipad na Inspeksyon ng turbine blade, playback sa 4x, at Tagal, Max alt, Max na bilis at Avg na baterya.*

## Pumili ng session

Inililista ng **Pumili ng flight session**:

1. Muna ang **mga naka-save na lipad** (may icon na bookmark), ang mga pinangalanan ng team mo.
2. Saka, isang entry bawat **araw** na may naitalang telemetry, para sa huling 30 araw.

Pinagsasama ng isang araw ang lahat ng telemetry ng petsang iyon, kaya lalabas bilang iisang session ang ilang lipad sa iisang araw. I-save bilang pinangalanang lipad ang bahaging gusto mo para mabilis mo itong mahanap ulit.

## I-playback

- I-play at i-pause, umatras o sumulong ng 5 % ng session, o tumalon sa simula o dulo. I-drag ang timeline para mag-scrub.
- Bilis: **0.5x**, **1x** (totoong oras), **2x**, **4x**, **8x**, **10x** at **20x**.
- Keyboard: **Space** i-play/i-pause, **←** / **→** umatras/sumulong, **Esc** isara.

Sa mapa, ang berdeng marker na **Simula** at ang pulang marker na **Dulo** ang nagbabalangkas sa lipad. Ang bahaging napatugtog na ay kulay cyan, ang natitira ay kulay abo na naputol-putol, at ang icon ng drone na may label na altitude nito ay gumagalaw sa path.

Ipinapakita ng stats panel ang **Tagal**, **Max alt**, **Max na bilis** at **Avg na baterya**, at ipinapakita ng **Kasalukuyang posisyon** ang **Alt**, **Bilis**, **Heading** at **Mode** sa punto ng playback.

## I-save, palitan ang pangalan at burahin ang mga lipad

Puwedeng mag-save, magpalit ng pangalan at magbura ng pinangalanang lipad ang Owner at Admin. Puwedeng i-playback ng Viewer ang mga ito.

- **I-save at pangalanan ang lipad na ito** ang kasalukuyang saklaw ng oras sa ilalim ng pangalan (hanggang 100 character), halimbawa "Survey sa Field A". Hindi puwedeng mag-overlap ang dalawang naka-save na lipad: **May naka-save nang session para sa saklaw ng oras na ito**.
- Binabago ng **Palitan ang pangalan ng lipad** ang pangalan.
- Inaalis lang ng **Burahin ang naka-save na lipad** ang pangalan. Ipinapaliwanag ng **Burahin ang naka-save na lipad?** na hindi nabubura ang mismong telemetry.

## Gaano katagal itinatago ang history

Itinatakda ng Owner at Admin ang retention bawat organisasyon sa **Mga setting → History** (**History ng telemetry**):

- **Retention:** 7, 14, 30, 60 o 90 araw, **6 na buwan** o **1 taon**. Ang default at ang pinakamataas ay 1 taon.
- **Burahin na ngayon** ay agad nagbubura ng data na mas luma sa 7, 14, 30, 60 o 90 araw (default ay 30), pagkatapos ng kumpirmasyong **Burahin ang lumang history**.
- Nililinis ng **Burahin ang history ng drone** (icon ng basurahan bawat drone) o ng **Piliin lahat** → **Burahin ang napili (n)** ang history ng mga napiling drone.
- Ipinapakita ng mga card ang **Nagamit na storage**, **Kabuuang record** at **Retention**.

Araw-araw na inaalis ng Fleet Manager ang data na lampas na sa retention period. Kino-compress ang mas lumang data pagkatapos ng 7 araw, kaya nananatiling praktikal ang isang taong history para sa malaking fleet.

![Tab na History sa Mga setting na may pumipiling retention, mga opsyon sa pagbura at listahan ng history bawat drone](https://docs.uavmatrix.com/img/screenshots/fleet-manager/settings--history.webp)

*Mga setting → History ng isang organisasyon na may 46 na drone: Nagamit na storage, Kabuuang record, Retention 90 araw, at listahan bawat drone na may mga button na Burahin.*

> **Walang pag-export ng log**
>
> Hindi nag-e-export ng history ng lipad bilang file ang Fleet Manager, at hindi rin ito nag-iimbak ng video o flight controller log (`.tlog`, DataFlash). Itabi ang mga iyon mula sa software ng ground station o sa SD card ng flight controller. Para sa mga video recording sa drone, tingnan ang [Mga recording at flight review](https://docs.uavmatrix.com/fil/guides/recording-flight-review/).

Kapag inalis ang drone, nabubura ang buong history nito, kasama ang mga naka-save na lipad. Tingnan ang [I-re-pair, alisin o ilipat ang drone](https://docs.uavmatrix.com/fil/fleet-manager/fleet/remove-or-transfer/).

Source: https://docs.uavmatrix.com/fil/fleet-manager/map/flight-history/
