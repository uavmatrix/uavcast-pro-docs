# Nahrávanie letov a ich rozbor

> Automaticky nahrávajte video z kamery a telemetriu priamo na drone pri armovaní, ukladajte ich na USB alebo SSD a prehrávajte video, mapu a údaje o lete na jednej časovej osi.

Od verzie v6.5.1 UAVcast-Pro nahráva priamo na drone: video z kamery a telemetrický záznam, jedným kliknutím na letovej mape alebo automaticky pri každom armovaní. Nahrávanie využíva stream, ktorý je už zakódovaný, takže nezaťažuje CPU navyše a nikdy nepreruší živé video pre pozemnú stanicu. Potom prehrávač rozboru letu zobrazuje video, stopu na mape, pohľad z kokpitu a údaje o lete na jednej časovej osi.

## 1. Vyberte, kam sa nahrávky uložia

1. Ak chcete nahrávať na USB disk alebo SSD, pripojte ho. Nahrávky rýchlo zaplnia úložisko a USB SSD je odolnejší ako SD karta.
2. Otvorte **Kamera → Nahrávky** a záložku **Nastavenia**.
3. V časti **Úložisko** vyberte disk, alebo **Interné úložisko**. Ak ste disk pripojili až po otvorení stránky, stlačte **Znovu vyhľadať disky**. **Alebo iný priečinok** vám umožní zadať cestu a potvrdiť ju tlačidlom **Použiť tento priečinok**.
4. Nastavte **Ponechať voľné** (predvolene 2 GB). Nahrávanie nikdy nezaplní disk nad túto hodnotu.

![Záložka Nastavenia nahrávok s umiestnením úložiska, položkou Ponechať voľné, Pri nedostatku miesta odstrániť najstaršie nahrávky, Odstrániť nahrávky staršie ako a Nahrávať automaticky pri armovaní](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings-settings.webp)

*Kamera → Nahrávky → Nastavenia s vybraným Interné úložisko a zapnutým Nahrávať automaticky pri armovaní.*

## 2. Určte, kedy nahrávať

| Nastavenie | Predvolené | Čo robí |
| --- | --- | --- |
| **Nahrávať automaticky pri armovaní** | Zapnuté | Spustí sa, keď sa motory armujú, a zastaví, keď sa disarmujú. Ak sa počas letu preruší spojenie, nahrávanie pokračuje. |
| **Nahrávať kameru 1** / **Nahrávať kameru 2** | Zapnuté | Kamera 2 sa nahráva iba vtedy, keď je zapnutý dvojitý stream. |
| **Pri nedostatku miesta odstrániť najstaršie nahrávky** | Zapnuté | Funguje ako palubná kamera: nahrávanie sa kvôli nedostatku miesta nikdy nezastaví. Ak je vypnuté, nahrávanie sa zastaví. |
| **Odstrániť nahrávky staršie ako** | 0 dní | 0 ponechá nahrávky, kým nebude treba miesto. |
| **Dĺžka súboru** | 1 min | Nahrávky sa ukladajú v častiach po 1 až 30 minút. Kratšie časti stratia po výpadku prúdu menej. |
| **Nahrávať telemetriu** | **Pri armovaní** | **Vždy, keď je pripojené** zapíše aj na zemi a pri každom armovaní, disarmovaní a každú hodinu začne nový súbor. **Vypnuté** nahráva iba video. |

## 3. Nahrávajte ručne

Na stránke **Letová mapa** tlačidlá **Nahrávanie** spúšťajú a zastavujú každú kameru (**Nahrávať kameru 1**, **Zastaviť nahrávanie kamery 1**) a záznam telemetrie. Používatelia v režime iba na čítanie môžu sledovať, ale nemôžu spúšťať nahrávky.

## 4. Nájdite let

Otvorte **Kamera → Nahrávky → Knižnica**. Každý let je uvedený so svojím videom, miniatúrou a telemetriou. Nahrávka, ktorá práve beží, má odznak **Rec**.

![Knižnica nahrávok s panelom úložiska a dvoma nahratými letmi, každý s odznakmi CAM 1 a Telemetria a tlačidlom Prehrať](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--recordings.webp)

*Kamera → Nahrávky → Knižnica s dvoma nahratými letmi, každý s videom z kamery a telemetriou.*

Z knižnice môžete:

- **Prehrať** let v prehrávači rozboru letu,
- **Stiahnuť** video klipy ako MP4,
- **Odstrániť** nahrávku: **Odstrániť iba video**, alebo **Odstrániť video a telemetriu**.

## 5. Rozoberte let

Prehrávač rozboru letu prehráva video vedľa stopy na mape, pohľadu z kokpitu a údajov o lete (**Výška**, **Rýchlosť**, **Batéria**, **Satelity**, **Režim**) na jednej časovej osi.

![Prehrávač rozboru letu s oblasťou videa, mapou, pohľadom z kokpitu a časovou osou s ovládaním prehrávania](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/camera--flight-review.webp)

*Prehrávač rozboru letu: video, mapa a pohľad z kokpitu nad jednou časovou osou.*

- Časová os označuje armovanie, disarmovanie a zmeny režimu letu, takže môžete rýchlo prejsť na dôležitý okamih.
- Použite **Späť o 10 sekúnd** a **Vpred o 10 sekúnd** a **Rýchlosť prehrávania** od 0,5× do 4×.
- Pri dvoch kamerách prepína **Zmeniť rozloženie videa** medzi **Obraz v obraze** a **Vedľa seba**; **Zobraziť túto kameru vo veľkom** ich vymení.
- Ak nahrávka nemá telemetriu, prehrávač zobrazí: *Pre tento záznam nie je telemetrický záznam. Telemetria sa zaznamenáva, keď je dron armovaný.*

## Dobré vedieť

- Nahrávky sa ukladajú na drone. Stiahnite si, čo chcete zachovať, skôr ako **Pri nedostatku miesta odstrániť najstaršie nahrávky** nahrávku odstráni.
- Karta **Úložisko** na dashboarde a súhrn **Úložisko nahrávok** ukazujú voľné miesto.
- Nahrávanie pokračuje, aj keď je vypnutý **Zapnúť živý náhľad?**.
- Ak služba nahrávania prestane odpovedať, stránka zobrazí: *Služba nahrávania neodpovedá.* Reštartujte službu kamery v **Kamera → Nastavenia kamery** a ak sa to zopakuje, [zhromaždite záznamy](https://docs.uavmatrix.com/sk/troubleshooting/collect-logs/).

Source: https://docs.uavmatrix.com/sk/guides/recording-flight-review/
