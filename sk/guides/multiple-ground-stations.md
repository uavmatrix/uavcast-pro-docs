# Posielanie do viacerých pozemných staníc

> Posielajte telemetriu a živé video z jedného dronu do viacerých staníc QGroundControl alebo Mission Planner s UAVcast-Pro, vrátane pozorovateľov v režime iba na čítanie.

Jeden dron, viac obrazoviek: pilot v Mission Planner, operátor nákladu v QGroundControl a vedúci, ktorý sleduje z kancelárie. UAVcast-Pro posiela telemetriu a video každému cieľu, ktorý pridáte, a každý má vlastné prepínače.

## Ako to funguje

Každá položka v **Pozemné stanice** je jeden cieľ: IPv4 adresa plus port telemetrie a port videa. UAVcast-Pro posiela:

- telemetriu MAVLink cez UDP na **Port telemetrie** (predvolene 14550), keď je zapnuté **Zapnúť telemetriu**,
- video H.264 cez RTP/UDP na **Port videa** (predvolene 5600), keď je zapnuté **Zapnúť video**,
- nič, keď je vypnuté **Zapnúť koncový bod**.

Príkazy z každého cieľa sa dostanú k riadiacej jednotke letu, pokiaľ cieľ nemá **Iba na čítanie**.

## 1. Pridajte cieľ pre každú stanicu

1. Otvorte **Pozemné stanice** a pre každú stanicu stlačte **Pridať cieľ**.
2. Dajte každému **Názov**, ktorý v poli spoznáte, napríklad *Pilot – Mission Planner* a *Náklad – QGC*.
3. Zadajte IPv4 adresu každého počítača do poľa **Cieľová IP adresa alebo hostiteľ**. Cez 4G používajte adresy VPN.
4. Zapnite **Zapnúť telemetriu** a **Zapnúť video** tam, kde sú potrebné. Stanica, ktorá potrebuje iba telemetriu, ušetrí šírku pásma, keď má video vypnuté.

![Stránka Pozemná stanica s dvoma kartami cieľov a tlačidlom Pridať cieľ](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control.webp)

*Pozemná stanica s dvoma kartami cieľov. Tlačidlo Pridať cieľ pridá jednu kartu pre každú stanicu.*

## 2. Nastavte pozorovateľov na režim iba na čítanie

Pre každého, kto má sledovať, ale nikdy neriadiť let, zapnite na jeho cieli **Iba na čítanie**. Stanica stále prijíma živú telemetriu, ale nemôže na vozidle nič zmeniť: príkazy, zmeny režimov letu, armovanie, zápis parametrov, zápis misie a RC prepisovanie z nej sú blokované. Platí to od UAVcast-Pro 6.5.3; na starších verziách režim Iba na čítanie neblokuje zápis parametrov. Softvér pozemnej stanice môže v tomto režime zobrazovať upozornenia, pretože niektoré jeho požiadavky (napríklad sťahovanie parametrov alebo misie) zostanú bez odpovede.

> **Dvaja piloti, jeden dron**
>
> Bez režimu Iba na čítanie môže každá stanica ovládať dron. Dohodnite sa, kto lieta, a všetky ostatné stanice nastavte na režim iba na čítanie.

## 3. Dve stanice na jednom počítači

Dva programy na jednom počítači nemôžu počúvať na rovnakom porte. Pridajte dva ciele s rovnakou IP adresou a rôznymi portmi, napríklad:

| Cieľ | Port telemetrie | Port videa |
| --- | --- | --- |
| Mission Planner | 14550 | 5600 |
| QGroundControl | 14551 | 5603 |

Potom nastavte druhý program, aby počúval na týchto portoch (v QGroundControl pridajte UDP komunikačné spojenie na 14551 a nastavte UDP port videa na 5603).

Porty videa rozostavte **po 3** (5600, 5603, 5606 …). Každý cieľ používa svoj port videa, plus port videa + 1 pre druhú kameru v [dvojitom streame](https://docs.uavmatrix.com/sk/guides/dual-camera-rc-switching/) a port videa + 2 pre [zvuk](https://docs.uavmatrix.com/sk/uavcast-pro/camera/audio/). Porty, ktoré sú bližšie k sebe, sa začnú kolidovať, hneď ako zapnete dvojitý stream alebo zvuk.

## 4. Sledujte uplink

Každý video cieľ je samostatná kópia streamu. Tri video ciele pri 1500 kbps potrebujú asi 4,5 Mbit/s uplinku z dronu. Cez 4G posielajte video iba stanicám, ktoré ho potrebujú, alebo znížte bitovú rýchlosť v **Kamera → Nastavenia kamery**. **Dashboard → Sieťová prevádzka** ukazuje, čo modem skutočne posiela.

## 5. Overte, že každá stanica dostáva dáta

Na **Dashboard** zobrazuje riadok **Pozemná stanica** údaj *Odosiela sa na n · x paketov/s*. **Kontrola pripojenia** v **Riadiaca jednotka letu → Pripojenie** vypíše výstup každej pozemnej stanice a každý cieľ, ktorý chýba, lebo jeho adresa je neplatná.

## S Fleet Manager

Vo Fleet Manager sa pozemné stanice pripájajú do VPN organizácie a k dronom ich priradíte v časti **Sieť** pomocou **Priradenia streamov**. Každý ďalší dron priradený k tej istej pozemnej stanici dostane vlastný blok portov. Pozrite si [Priradenia streamov](https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/).

Source: https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/
