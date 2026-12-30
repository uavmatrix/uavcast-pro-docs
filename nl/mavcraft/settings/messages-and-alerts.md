# Meldingen en waarschuwingen

> Kies welke meldingen in MavCraft GCS als pop-up verschijnen, hoe lang ze blijven staan en wat er wordt uitgesproken. Stel waarschuwingsniveaus voor accu en verbinding in en maak eigen waarschuwingsregels.

Het tabblad **Meldingen** aan de rechterrand bepaalt hoe u van problemen hoort. Deze instellingen gelden voor deze computer. Ze veranderen niet wat het voertuig doet. Daarvoor zie [Veiligheid](https://docs.uavmatrix.com/nl/mavcraft/settings/safety/).

## Pop-upberichten

![De sectie Pop-upberichten: een positiekiezer, tekstgrootte, het laagste niveau dat als pop-up verschijnt voor app-berichten en voor teksten van de autopiloot, hoelang elk niveau blijft staan, en een knop Toon een testbericht](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-popups.webp)

- **Positie** en **Tekstgrootte:** waar pop-ups verschijnen en hoe groot ze zijn.
- **App-berichten komen als pop-up van:** het laagste niveau dat als pop-up verschijnt voor de eigen berichten van MavCraft.
- **Teksten van de autopilot verschijnen als pop-up van:** hetzelfde, voor teksten die het voertuig verstuurt.
- **Blijft staan voor:** hoe lang elk niveau in beeld blijft. **Tot gesloten** houdt het daar tot u het sluit.
- **Toon een testbericht** laat u het resultaat zien.

Alles staat altijd in het Meldingenpaneel, ook als het niet als pop-up verschijnt. Veiligheidsalarmen van een gescherpt voertuig verschijnen altijd als pop-up.

## Meldingenpaneel

![De sectie Meldingenpaneel: Herhalingen groeperen aan, een herhaling toevoegen die binnen 2 minuten komt, en Kolom Nu actief aan](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-panel.webp)

- **Herhalingen groeperen:** dezelfde tekst die opnieuw komt, telt mee op een teller in plaats van een nieuwe rij.
- **Voeg een herhaling toe die binnen:** hoelang gewacht wordt voordat een herhaling een nieuwe rij krijgt.
- **Kolom Nu actief:** toont waarschuwingen en fouten die nog aan de gang zijn.

## Tijdelijk gedempt

![De sectie Tijdelijk gedempt met één bericht, GPS 1: storing gedetecteerd, nog 15 minuten, en een knop Demping opheffen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-silenced.webp)

Klik met de rechtermuisknop op een pop-up of een rij in Meldingen om die 1 minuut tot 1 uur te dempen, of voor **deze vlucht**. Het staat nog in Meldingen, maar het verschijnt niet als pop-up en wordt niet uitgesproken. Gedempte meldingen staan hier, met een knop om ze terug te zetten.

Terwijl het voertuig scherp staat, kan een veiligheidsalarm hoogstens 5 minuten worden gedempt.

## Gedempte teksten

![De sectie Gedempte teksten met één tekst, EKF3 IMU0 gebruikt GPS, een knop Dempen opheffen en Herstel berichtinstellingen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-muted.webp)

Een gedempte tekst blijft stil totdat u het dempen opheft. Demp een tekst vanuit de rij in het Meldingenpaneel. **Herstel berichtinstellingen** zet de standaardwaarden terug.

## Stem

![De sectie Stem: Waarschuwingen uitspreken aan, Stem Ava Engels, volume, spreeksnelheid, waarschuwingstonen en een knop Testen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-voice.webp)

- **Waarschuwingen uitspreken:** zet de stem aan of uit.
- **Stem:** **Ava** is een opgenomen Engelse stem. Ze komt als gratis plug-in. **Systeemstandaard** gebruikt de stem van uw computer.
- **Nieuwe namen en teksten opnemen:** de eerste keer dat Ava een nieuwe naam of tekst nodig heeft, worden die woorden één keer naar UAVmatrix gestuurd om opgenomen te worden, en de opname wordt op deze computer bewaard. De tekst wordt niet opgeslagen. Zet dit uit om niets te versturen.
- **Waarschuwingstonen:** één toon voor een waarschuwing, twee voor een kritieke.
- **Testen** speelt een voorbeeld af.

## Aankondigen

![De sectie Aankondigen: een aan-uitschakelaar voor modewijzigingen, scherpzetten, routepunten, accu, verbinding, GPS, berichten van de autopiloot en verkeer, en hoogte-aankondigingen](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-announce.webp)

Kies wat er wordt uitgesproken.

- **Berichten uitspreken vanaf:** hoe ernstig een bericht van de autopiloot moet zijn om voorgelezen te worden.
- **Hoogte-aankondigingen:** zegt de hoogte elke zoveel meter. 0 zet het uit.
- **Statusuitlezing:** zegt hoogte, snelheid en accu elke zoveel seconden. 0 zet het uit.

Een kritieke accustand wordt altijd aangekondigd.

## Waarschuwingsdrempels

![De sectie Waarschuwingsdrempels: accu laag 30 %, accu kritiek 15 %, spanningen, celspreiding, radiosignaal, pakketverlies, hoogte en afstand van start](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-thresholds.webp)

De niveaus waarop MavCraft u waarschuwt op de HUD, in de bovenbalk en met spraak. 0 schakelt een controle uit.

- Gebruik de twee niveaus voor de **spanning** wanneer het accupercentage niet gekalibreerd is. Ze gelden voor het hele pack.
- **Waarschuwing celspreiding** heeft een accu nodig die elke cel rapporteert.
- **Hoogte boven start** en **Afstand van start** waarschuwen alleen. Ze stoppen het voertuig niet. Gebruik daarvoor de [geofence](https://docs.uavmatrix.com/nl/mavcraft/settings/safety/#geofence).

## Waarschuwingsregels

Maak uw eigen waarschuwingen voor elke waarde die het voertuig verstuurt.

![Een open waarschuwingsregel: waarde Stroom, wanneer boven 45 A, minstens 3 s, zeg Hoge stroom, ernst Waarschuwing, dan uitspreken, toon en bericht, voor het actieve voertuig, herhalen elke 30 s](https://docs.uavmatrix.com/nl/img/mavcraft/settings/alerts-rule-open.webp)

1. Klik op **Regel toevoegen**.
2. Kies de **Waarde**, bijvoorbeeld **Stroom**.
3. Kies bij **Wanneer** boven of onder en typ de grens. **Nu** toont de waarde op dit moment.
4. **Minstens** is hoelang het moet aanhouden. Een paar seconden voorkomt valse alarmen.
5. Typ bij **Zeg** wat u wilt horen en zien.
6. Kies de **Ernst** en wat er moet gebeuren: **Spreek uit**, **Toon** of **Bericht**.
7. Klik op **Testen** om het uit te proberen.

Enkele handige regels:

| Regel | Waarde | Wanneer | Minstens |
| --- | --- | --- | --- |
| Hoge stroom | Stroom | boven 45 A | 3 s |
| Dichtbij de hoogtelimiet | Hoogte | boven 110 m | 1 s |
| Weinig satellieten | Satellieten | onder 8 | 5 s |

Source: https://docs.uavmatrix.com/nl/mavcraft/settings/messages-and-alerts/
