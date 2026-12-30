# A repülésvezérlő csatlakoztatása

> Pixhawk vagy más ArduPilot- vagy PX4-repülésvezérlő csatlakoztatása az UAVcast-Pro szoftverhez USB-n vagy UART-on, automatikus port- és baud-ráta-felismeréssel és élő kapcsolat-ellenőrzéssel.

Az UAVcast-Pro USB-n vagy UART-on (TELEM-porton) olvassa a MAVLinket a repülésvezérlőből (ArduPilot, PX4 vagy bármely más MAVLink-autopilóta), és továbbítja minden hozzáadott földi állomásnak. Ha a **Port** és a **Baud-ráta** mezőben az **Automatikus** van beállítva (ez az alapérték), a szoftver magától megtalálja a repülésvezérlőt, megjegyzi, mi működött, és újracsatlakozik rendszerindítás, USB-hiba vagy később bekapcsolás után is. A beállítás a **Repülésvezérlő → Kapcsolat** alatt található.

![Repülésvezérlő kapcsolat oldal: Csatlakozva állapot, a kapcsolat-ellenőrzés négy sikeres lépéssel, és a MAVLink-vizsgáló](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Repülésvezérlő → Kapcsolat, USB-kapcsolattal egy Pixhawkhoz.*

## A csatlakoztatás USB-n

1. Csatlakoztassa a repülésvezérlő USB-portját a társszámítógéphez adatátvitelre alkalmas kábellel.
2. Nyissa meg a **Repülésvezérlő → Kapcsolat** oldalt, és válassza az **USB** lehetőséget a **Kapcsolat típusa** alatt.
3. Hagyja a **Port** mezőt **Automatikus** értéken. USB-kapcsolatnál nincs baud-ráta.
4. Ha az állapotpanelen a **A kapcsolat leállt** felirat látszik, kattintson a **Csatlakozás** gombra.

Néhány másodpercen belül az állapot **CSATLAKOZVA** lesz, a jármű típusával és rendszerazonosítójával együtt, például: *Csatlakozva: Quadrotor (system 1), ArduPilot fmuv2 (ttyACM0)*.

## A csatlakoztatás TELEM-porton (UART)

1. Kösse be a TELEM-portot: a repülésvezérlő **TX → RX** a társszámítógépen, **RX → TX**, és **GND → GND**. Ha mindkét kártyának saját tápellátása van, ne kössön 5 V-ot.
2. A repülésvezérlőn állítsa a portot MAVLink 2-re: a TELEM2-nél ez `SERIAL2_PROTOCOL = 2`. Jegyezze fel a `SERIAL2_BAUD` értékét.
3. Az UAVcast-Pro szoftverben válassza az **UART / soros** lehetőséget a **Kapcsolat típusa** alatt.
4. Hagyja a **Port** és a **Baud-ráta** mezőt **Automatikus** értéken, vagy válasszon portot (Raspberry Pi-n a GPIO UART **ajánlott** jelöléssel szerepel), és a `SERIALx_BAUD`-nak megfelelő baud-rátát.
5. Ha a kapcsolat leállt, kattintson a **Csatlakozás** gombra.

A módosítások azonnal érvénybe lépnek. Semmit sem kell újraindítani.

> **Automatikus baud-ráta**
>
> Automatikus módban az UAVcast-Pro ezeket a baud-rátákat próbálja sorban: 57600, 115200, 921600, 1500000, 460800, 230400 és 500000 baud, az utoljára működő sebességgel kezdve. Ha a heartbeatek 20 másodpercig elmaradnak, miközben az adatok még érkeznek (például a `SERIALx_BAUD` módosítása után), újra keres.

## Beállítások leírása

| Beállítás | Alapérték | Értékek | Megjegyzés |
| --- | --- | --- | --- |
| **Kapcsolat engedélyezve** | Be | Be, ki | A Ki felszabadítja a soros portot, és leállítja a telemetriát minden földi állomásnak. |
| **Kapcsolat típusa** | **USB** | **USB**, **UART / soros** | Meghatározza, mely portokat keresi az **Automatikus** mód. |
| **Port** | **Automatikus** | **Automatikus**, észlelt port, **Egyéni útvonal…** | Az Automatikus a stabil `/dev/serial/by-id/…` útvonalat részesíti előnyben, és követi az eszközt, ha a száma megváltozik. Az Egyéni útvonal bármely eszközt elfogad, például a `/dev/ttyAMA0`-t. Más program által használt portoknál a *használja: …* felirat jelenik meg. |
| **Baud-ráta** | **Automatikus** | **Automatikus** vagy fix sebesség | USB-nél nincs hatása. Fix érték esetén meg kell egyeznie a `SERIALx_BAUD` értékkel. |

## Az állapotpanel olvasása

| Állapot | Jelentés |
| --- | --- |
| **Csatlakozva** | Heartbeatek érkeznek. A **Kapcsolat ideje**, az **Utolsó heartbeat** és az **Automatikus újracsatlakozások** mutatják a kapcsolat állapotát. |
| **Eszközre várakozás** | A port nem létezik. A repülésvezérlő le van választva, nincs árama, vagy még indul. |
| **Baud-ráta észlelése** | Baud-ráták próbálgatása (*Próbálkozás 115200 baudon (2 / 7)*). |
| **Nincs heartbeat** | A port nyitva van, de nem érkezik érvényes MAVLink: rossz baud-ráta, felcserélt TX/RX, vagy a port nincs MAVLinkre állítva. |
| **Újracsatlakozás** | A kapcsolat megszakadt, és magától tér vissza. |
| **Keresés** | Az **Automatikus észlelés** minden portot és sebességet átvizsgál. Ez akár egy percig is eltarthat. |
| **Ki** / **Leállítva** | A kapcsolat ki van kapcsolva vagy le van állítva. Kattintson a **Csatlakozás** gombra. |

### Kapcsolat-ellenőrzés

A **Kapcsolat-ellenőrzés** kártya, amely másodpercenként frissül, a vezetéktől a földi állomásig követi az adatokat. Az első nem zöld sor a probléma:

1. **A repülésvezérlő csatlakoztatva** (USB) vagy **Soros port elérhető** (UART). A *Nem észlelhető* általában töltésre használt USB-kábelt vagy tápellátás hiányát jelenti.
2. **Jel a vezetéken**: bájtok érkeznek a porton.
3. **Olvasható repülésvezérlő-adat**: a bájtok MAVLinkként dekódolhatók. A *% sérült* laza vagy hosszú vezetékre, hiányzó földelésre vagy a tápkábelek zajára utal.
4. **A repülésvezérlő válaszol**: heartbeatek érkeznek a járműtől.
5. **Küldés a földi állomásnak**: csomagok másodpercenként minden engedélyezett célnak, vagy a *Nincs beállított földi állomás* felirat.

### Automatikus észlelés

Az **Automatikus észlelés** szünetelteti a kapcsolatot, minden soros portot minden baud-rátán átvizsgál, elmenti a talált portot és sebességet, és ezekkel indítja el a kapcsolatot. Akkor használja, ha nem tudja, melyik portot vagy baud-rátát használja a repülésvezérlő. A **Megjelenítés, mi lett kipróbálva** gomb listázza minden próbálkozást.

## MAVLink-vizsgáló panel

A jobb oldali oszlop a jármű aktuális állapotát mutatja: a kapcsolatot, a **GCS failsafe információt**, a **Járműinformációt** (típus, vezérlő, repülési mód, élesítve), az **Akkumulátor állapotát**, a **GPS-információt** és a repülési adatokat. Ha a panelen a **Figyelmeztetés – GCS failsafe letiltva** felirat jelenik meg, a repülésvezérlőnek nincs GCS failsafe-je. Engedélyezze (ArduPiloton a `FS_GCS_ENABLE`), mielőtt mobilhálózaton keresztül repül.

## Biztonság: nincs nyitott telemetriaport

Az UAVcast-Pro nem fogad bejövő telemetriakapcsolatokat. A mavlink-router általában megnyitott TCP-szervere az 5760-as porton ki van kapcsolva, így csak azok a földi állomások kapnak telemetriát, amelyeket a [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/) oldalon adott hozzá, és csak akkor, ha a **Telemetria engedélyezése** be van kapcsolva.

> **Korábbi verzióról érkezőknek**
>
> Korábbi verziókban alapértelmezés szerint a `/dev/ttyACM0` eszköz, 57600 baud volt, és az 5760-as porton TCP-kapcsolatokat fogadtak. A 6.4.3-as verziótól kezdve minden eszköz egyszer átvált **Automatikus** módba, a régi port és baud-ráta próbálkozik elsőként. A 6.5.0-tól az 5760-as TCP-port zárva van: adja hozzá a PC-jét földi állomásként, és UDP-n csatlakozzon.

## Kapcsolódó

- [NTRIP / RTK-korrekciók](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektorok: saját szenzoradatok küldése a MAVLinkbe](https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/injectors/)
- [Földi állomások](https://docs.uavmatrix.com/hu/uavcast-pro/ground-stations/)
- [Hibaelhárítás: nincs MAVLink heartbeat](https://docs.uavmatrix.com/hu/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/hu/uavcast-pro/flight-controller/
