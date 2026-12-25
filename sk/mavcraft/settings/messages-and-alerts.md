# Správy a upozornenia

> Vyberte, ktoré správy sa zobrazia v MavCraft GCS vo vyskakovacom okne, ako dlho zostanú a čo sa povie nahlas. Nastavte úrovne varovaní pre batériu a spojenie a vytvorte si vlastné pravidlá varovaní.

Karta **Správy a upozornenia** na pravom okraji určuje, ako sa dozviete o problémoch. Tieto nastavenia platia pre tento počítač. Nemenia, čo vozidlo robí. Na to pozri [Bezpečnosť](https://docs.uavmatrix.com/sk/mavcraft/settings/safety/).

## Vyskakovacie správy

![Sekcia Vyskakovacie správy: výber polohy, veľkosť textu, najnižšia úroveň, ktorá sa zobrazí pre správy aplikácie a pre texty autopilota, ako dlho každá úroveň zostane a tlačidlo Zobraziť testovaciu správu](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-popups.webp)

- **Poloha** a **Veľkosť textu:** kde sa okná zobrazujú a aká sú veľké.
- **Správy aplikácie sa zobrazujú od:** najnižšia úroveň, ktorá sa zobrazí pre vlastné správy MavCraftu.
- **Texty autopilota sa zobrazujú od:** to isté pre texty, ktoré posiela vozidlo.
- **Zostáva zobrazené:** ako dlho každá úroveň ostane na obrazovke. **Dokým sa nezatvorí** ju tam nechá.
- **Zobraziť testovaciu správu** vám ukáže výsledok.

Všetko je vždy vypísané na paneli Správy, aj keď sa nezobrazí vo vyskakovacom okne. Bezpečnostné alarmy z armovaného vozidla sa vždy zobrazia vo vyskakovacom okne.

## Panel Správy

![Sekcia Panel Správy: Zoskupiť opakovania zapnuté, pripojiť opakovanie, ktoré príde do 2 minút, a Stĺpec Aktívne teraz zapnutý](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-panel.webp)

- **Zoskupiť opakovania:** rovnaký text znova pridá k počítadlu namiesto nového riadka.
- **Pripojiť opakovanie, ktoré príde do:** ako dlho čakať, kým sa opakovanie dostane na nový riadok.
- **Stĺpec Aktívne teraz:** ukazuje varovania a chyby, ktoré stále trvajú.

## Dočasne stíšené

![Sekcia Dočasne stíšené s jednou správou, GPS 1: zistené rušenie, zostáva 15 minút, a tlačidlom Zrušiť stíšenie](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-silenced.webp)

Kliknite pravým tlačidlom na vyskakovacie okno alebo na riadok v Správach a stíšte ho na 1 minútu až 1 hodinu, alebo na **tento let**. Stále je vypísaný v Správach, ale nezobrazuje sa vo vyskakovacom okne a nehovorí sa nahlas. Stíšené správy sú uvedené tu, s tlačidlom na ich obnovenie.

Keď je vozidlo armované, bezpečnostný alarm sa dá stíšiť najviac na 5 minút.

## Stíšené texty

![Sekcia Stíšené texty s jedným textom, EKF3 IMU0 používa GPS, tlačidlom Zrušiť stíšenie a tlačidlom Obnoviť nastavenia správ](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-muted.webp)

Stíšený text zostáva ticho, kým ho znova nezrušíte. Text stíšite z jeho riadka v paneli Správy. **Obnoviť nastavenia správ** vráti predvolené hodnoty.

## Hlas

![Sekcia Hlas: Hlasovo hlásiť upozornenia zapnuté, hlas Ava English, hlasitosť, rýchlosť hovorenia, výstražné tóny a tlačidlo Test](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-voice.webp)

- **Hlasovo hlásiť upozornenia:** zapína alebo vypína hlas.
- **Hlas:** **Ava** je nahraný anglický hlas. Získate ju ako bezplatný doplnok. **Systémový predvolený** použije hlas vášho počítača.
- **Nahrávať nové názvy a texty:** keď Ava prvýkrát potrebuje nový názov alebo text, tieto slová sa raz odošlú spoločnosti UAVmatrix na nahratie a nahrávka sa uchová v tomto počítači. Text sa neukladá. Ak to vypnete, nič sa neodošle.
- **Výstražné tóny:** jeden tón pre varovanie, dva pre kritické.
- **Test** prehrá ukážku.

## Hlásenia

![Sekcia Hlásenia: prepínače pre zmeny režimu, armovanie, body trasy, batériu, spojenie, GPS, správy autopilota a premávku a hlásenie výšky](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-announce.webp)

Vyberte, čo sa povie nahlas.

- **Hlásiť správy od:** aká vážna musí byť správa autopilota, aby sa prečítala nahlas.
- **Hlásenie výšky:** povie výšku po toľkých metroch. 0 ho vypne.
- **Hlásenie stavu:** povie výšku, rýchlosť a batériu po toľkých sekundách. 0 ho vypne.

Kritická batéria sa vždy ohlasuje.

## Prahové hodnoty varovaní

![Sekcia Prahové hodnoty varovaní: batéria nízka 30 %, batéria kritická 15 %, napätia, rozdiel článkov, signál rádia, strata paketov, výška a vzdialenosť od domova](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-thresholds.webp)

Úrovne, pri ktorých MavCraft varuje na HUD, na hornom paneli a hlasom. 0 vypne kontrolu.

- Dve úrovne **napätia** použite vtedy, keď percentá batérie nie sú kalibrované. Platia pre celý akumulátor.
- **Varovanie o rozdiele článkov** potrebuje batériu, ktorá hlási každý článok.
- **Výška nad domovom** a **Vzdialenosť od domova** iba varujú. Nezastavujú vozidlo. Na to použite [geofence](https://docs.uavmatrix.com/sk/mavcraft/settings/safety/#geofence).

## Pravidlá varovaní

Vytvorte si vlastné varovania pre ľubovoľnú hodnotu, ktorú vozidlo posiela.

![Otvorené pravidlo varovania: hodnota Prúd, kedy nad 45 A, aspoň 3 s, povedať Vysoký prúd, závažnosť Varovanie, potom hlas, tón a správa, pre aktívne vozidlo, opakovať každých 30 s](https://docs.uavmatrix.com/sk/img/mavcraft/settings/alerts-rule-open.webp)

1. Kliknite na **Pridať pravidlo**.
2. Vyberte **Hodnotu**, napríklad **Prúd**.
3. V **Kedy** vyberte nad alebo pod a zadajte limit. **Teraz** zobrazí hodnotu v tomto okamihu.
4. **Aspoň** je ako dlho musí trvať. Pár sekúnd zabráni falošným poplachom.
5. V **Povedať** napíšte, čo chcete počuť a vidieť.
6. Vyberte **Závažnosť** a to, čo sa má stať: **Vysloviť**, **Tón** alebo **Správa**.
7. Kliknite na **Test** a vyskúšajte to.

Niekoľko užitočných pravidiel:

| Pravidlo | Hodnota | Kedy | Aspoň |
| --- | --- | --- | --- |
| Vysoký prúd | Prúd | nad 45 A | 3 s |
| Blízko limitu výšky | Výška | nad 110 m | 1 s |
| Málo satelitov | Satelity | pod 8 | 5 s |

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/messages-and-alerts/
