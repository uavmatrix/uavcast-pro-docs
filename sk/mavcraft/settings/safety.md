# Bezpečnosť

> Nastavte, čo vaše vozidlo ArduPilot alebo PX4 urobí pri nízkej batérii, strate rádia alebo strate pozemnej stanice, a tiež výšku návratu, rýchlosť pristátia a geofence v MavCraft GCS.

Karta **Bezpečnosť** na pravom okraji určuje, čo vozidlo urobí samo, keď sa niečo pokazí. Tieto nastavenia sú parametre vo vozidle, takže fungujú aj vtedy, keď je MavCraft zatvorený.

Hodnota sa pošle do vozidla, keď ju zmeníte. Vidíte iba sekcie a nastavenia, ktoré vaše vozidlo má. Obrázky tu ukazujú kopter ArduPilot. **Zobraziť všetky parametre** otvorí úplný zoznam v Param.

> **Pred dôverou to otestujte**
>
> Po zmene to skontrolujte na zemi s vrtuľami zloženými, alebo najprv preletite v [simulátore](https://docs.uavmatrix.com/sk/mavcraft/simulator/).

## Batéria

![Sekcia Batéria: nízke napätie 14 V s akciou RTL, kritické napätie 13,2 V s akciou Pristáť, nízka kapacita vypnutá a kapacita 5200 mAh](https://docs.uavmatrix.com/sk/img/mavcraft/settings/safety-battery.webp)

Sú dve úrovne. **Nízka** by mala nechať dosť energie na let domov. **Kritická** je posledná šanca pristáť.

- **Nízke napätie** a **Akcia pri nízkej hodnote:** zvyčajne **RTL**.
- **Kritické napätie** a **Kritická akcia:** zvyčajne **Pristáť**.
- **Nízka kapacita:** platí aj ako nízka, keď zostane menej tohto počtu mAh. 0 ju vypne.
- **Kapacita:** veľkosť batérie v mAh.

Bežný štart pre LiPo je 3,5 V na článok pre nízku a 3,3 V pre kritickú úroveň. Pri 4 článkoch je to 14,0 V a 13,2 V. Skontrolujte katalógový list vašej batérie.

Na PX4 sú úrovne v percentách: **Nízka**, **Kritická** a **Núdzový prah**.

## Rádio

![Sekcia Rádio: Akcia rádia RTL a PWM rádia 975 µs](https://docs.uavmatrix.com/sk/img/mavcraft/settings/safety-radio.webp)

Čo vozidlo urobí, keď sa stratí signál vysielačky.

- **Akcia rádia:** zvyčajne **RTL**.
- **PWM rádia:** signál sa považuje za stratený, keď plyn klesne pod túto hodnotu. Nastavte ju aspoň o 10 µs pod najnižší plyn a nad to, čo prijímač posiela, keď stratil vysielačku.

Na PX4 je **Časový limit straty rádia** doba, počas ktorej signál musí chýbať.

## Spojenie s GCS

![Sekcia Spojenie s GCS: Akcia GCS RTL a Časový limit GCS 5 sekúnd](https://docs.uavmatrix.com/sk/img/mavcraft/settings/safety-gcs.webp)

Čo vozidlo urobí, keď už nepočuje MavCraft.

- **Akcia GCS:** čo urobiť. Zapnite to, keď lietate bez vysielačky, napríklad cez 4G.
- **Časový limit GCS:** koľko sekúnd čakať. Mobilná sieť môže mať krátke výpadky, takže 5 sekúnd alebo viac zabráni falošným poplachom.

> **poznámka**
>
> Keď je toto zapnuté, zatvorenie MavCraftu alebo jeho spojenia za letu tiež spustí túto akciu.

## EKF

![Sekcia EKF: Akcia EKF Pristáť a Prah EKF 0,8](https://docs.uavmatrix.com/sk/img/mavcraft/settings/safety-ekf.webp)

EKF určuje, kde sa vozidlo nachádza. Keď si nie je istý, napríklad pri zlom GPS alebo rušenom kompase, táto akcia sa spustí. Prah nechajte na 0,8, pokiaľ neviete, prečo ho meníte.

## Návrat

![Sekcia Návrat: výška návratu 30 m, rýchlosť návratu 0, krúženie nad domovom 5 sekúnd a rýchlosť pristátia 0,5 m/s](https://docs.uavmatrix.com/sk/img/mavcraft/settings/safety-return.webp)

- **Výška návratu:** vozidlo pred letom domov vystúpi do tejto výšky. Nastavte ju vyššie ako každý strom, stožiar a budovu okolo vás.
- **Rýchlosť návratu:** 0 použije bežnú rýchlosť vozidla.
- **Krúženie nad domovom:** ako dlho čaká nad domovom, skôr než pristane.
- **Rýchlosť pristátia:** rýchlosť pri poslednej časti pristátia.

## Geofence

![Sekcia Geofence: Geofence zapnutý, maximálna výška 100 m, polomer 300 m a akcia geofence RTL alebo Pristáť](https://docs.uavmatrix.com/sk/img/mavcraft/settings/safety-fence.webp)

Hranica, na ktorej sa vozidlo otočí.

- **Geofence:** zapnuté alebo vypnuté.
- **Maximálna výška** a **Polomer:** merané od domova.
- **Akcia geofence:** čo sa stane, keď ju dosiahne.

Na nakreslenie oblastí, ktoré majú zostať vnútri alebo vonku, na mape použite kartu **Geofence** v [Plán](https://docs.uavmatrix.com/sk/mavcraft/plan/).

## Offboard (PX4)

![Sekcia Offboard na vozidle PX4: Akcia pri strate Offboard, režim Position](https://docs.uavmatrix.com/sk/img/mavcraft/settings/px4-offboard.webp)

Čo urobí vozidlo PX4, keď palubný počítač, ktorý ho lieta v režime Offboard, stíchne.

## Iné autopiloty

Niektoré riadiace jednotky letu sa hlásia ako ArduPilot alebo PX4, ale používajú vlastné názvy parametrov. MavCraft potom vypíše parametre, ktoré vyzerajú ako bezpečnostné. Pred ich zmenou si prečítajte návod riadiacej jednotky letu.

Source: https://docs.uavmatrix.com/sk/mavcraft/settings/safety/
