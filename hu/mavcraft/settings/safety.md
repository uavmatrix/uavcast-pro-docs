# Biztonság

> Állítsa be, mit csinál az ArduPilot vagy PX4 jármű alacsony akkumulátornál, elveszett rádiónál vagy elveszett földi állomásnál, valamint a visszatérési magasságot, a leszállási sebességet és a geokerítést a MavCraft GCS-ben.

A **Biztonság** fül a jobb szélen azt állítja be, mit csinál a jármű magától, ha valami nem stimmel. Ezek a beállítások a járművön lévő paraméterek, ezért akkor is működnek, ha a MavCraft be van zárva.

Az érték a módosításkor kerül a járműre. Csak azokat a szakaszokat és beállításokat látja, amelyek a járművén vannak. Az itt látható képek egy ArduPilot kopterről készültek. A **Minden paraméter megjelenítése** megnyitja a teljes listát a Paraméterekben.

> **Előbb teszteljen, mielőtt megbízna benne**
>
> Módosítás után ellenőrizze a földön, a légcsavarok leszerelése mellett, vagy repülje ki előbb a [szimulátorban](https://docs.uavmatrix.com/hu/mavcraft/simulator/).

## Akkumulátor

![Az Akkumulátor szakasz: alacsony feszültség 14 V, művelet RTL, kritikus feszültség 13.2 V, művelet Leszállás, alacsony kapacitás kikapcsolva és kapacitás 5200 mAh](https://docs.uavmatrix.com/hu/img/mavcraft/settings/safety-battery.webp)

Két szint van. Az **Alacsony** szintnek elegendő energiát kell hagynia a home pozícióba való visszarepüléshez. A **Kritikus** az utolsó lehetőség a leszállásra.

- **Alacsony feszültség** és **Alacsony szint művelete**: általában **RTL**.
- **Kritikus feszültség** és **Kritikus művelet**: általában **Leszállás**.
- **Alacsony kapacitás**: alacsonynak számít akkor is, ha ennél kevesebb mAh marad. A 0 kikapcsolja.
- **Kapacitás**: az akkumulátor mérete mAh-ban.

LiPo-nál gyakori kiindulópont cellánként 3.5 V az alacsony és 3.3 V a kritikus szinthez. 4 cellánál ez 14.0 V és 13.2 V. Ellenőrizze az akkumulátora adatlapját.

PX4-nél a szintek százalékban vannak: **Alacsony**, **Kritikus** és **Vészhelyzeti küszöb**.

## Rádió

![A Rádió szakasz: Rádió művelet RTL és Rádió PWM 975 µs](https://docs.uavmatrix.com/hu/img/mavcraft/settings/safety-radio.webp)

Mit csinál a jármű, ha elveszik az adóvevő jele.

- **Rádió művelet**: általában **RTL**.
- **Rádió PWM**: a jel elveszettnek számít, ha a gáz ennél az értéknél alacsonyabb. Legalább 10 µs-szal a legalacsonyabb gázállás alá állítsa, és a vevő által küldött érték fölé, amikor már elvesztette az adót.

PX4-nél a **Rádióvesztés időtúllépése** azt adja meg, meddig kell hiányoznia a jelnek.

## GCS-kapcsolat

![A GCS-kapcsolat szakasz: GCS művelet RTL és GCS időtúllépés 5 másodperc](https://docs.uavmatrix.com/hu/img/mavcraft/settings/safety-gcs.webp)

Mit csinál a jármű, ha már nem hallja a MavCraftot.

- **GCS művelet**: mit tegyen. Kapcsolja be, ha adó nélkül repül, például 4G-n keresztül.
- **GCS időtúllépés**: hány másodpercet várjon. A mobilhálózaton rövid kimaradások lehetnek, ezért az 5 másodperc vagy több megakadályozza a téves riasztásokat.

> **megjegyzés**
>
> Ha ez be van kapcsolva, a MavCraft bezárása vagy a kapcsolatának megszakadása repülés közben is kiváltja a műveletet.

## EKF

![Az EKF szakasz: EKF művelet Leszállás és EKF-küszöb 0.8](https://docs.uavmatrix.com/hu/img/mavcraft/settings/safety-ekf.webp)

Az EKF határozza meg, hol van a jármű. Ha már nem biztos ebben, például rossz GPS-jel vagy zavart iránytű esetén, ez a művelet elindul. A küszöböt tartsa 0.8-on, hacsak nem tudja, miért módosítja.

## Visszatérés

![A Visszatérés szakasz: visszatérési magasság 30 m, visszatérési sebesség 0, körözés a home pontnál 5 másodperc és leszállási sebesség 0.5 m/s](https://docs.uavmatrix.com/hu/img/mavcraft/settings/safety-return.webp)

- **Visszatérési magasság**: a jármű ennyi magasságra emelkedik, mielőtt a home pozíció felé repül. Állítsa magasabbra minden fánál, árbocnál és épületnél, ami Ön körül van.
- **Visszatérési sebesség**: a 0 a jármű normál sebességét használja.
- **Körözés a home pontnál**: meddig vár a home pont fölött, mielőtt leszáll.
- **Leszállási sebesség**: a leszállás utolsó szakaszának sebessége.

## Geokerítés

![A Geokerítés szakasz: Kerítés bekapcsolva, maximális magasság 100 m, sugár 300 m és kerítés művelet RTL vagy Leszállás](https://docs.uavmatrix.com/hu/img/mavcraft/settings/safety-fence.webp)

Korlát, amelynél a jármű visszafordul.

- **Kerítés**: be vagy ki.
- **Maximális magasság** és **Sugár**: a home-tól mérve.
- **Kerítés művelet**: mi történik, ha eléri.

A térképen bent tartó és kizáró területek rajzolásához használja a **Kerítés** fület a [Tervezés](https://docs.uavmatrix.com/hu/mavcraft/plan/) nézetben.

## Offboard (PX4)

![Az Offboard szakasz egy PX4-járművön: Offboard-kapcsolat elvesztésének művelete Pozíció mód](https://docs.uavmatrix.com/hu/img/mavcraft/settings/px4-offboard.webp)

Mit csinál egy PX4-jármű, ha az Offboard módban repítő társszámítógép elhallgat.

## Más autopilóták

Néhány repülésvezérlő ArduPilotnak vagy PX4-nek mondja magát, de saját paraméterneveket használ. Ilyenkor a MavCraft azokat a paramétereket sorolja fel, amelyek biztonsági jellegűnek tűnnek. Módosítás előtt olvassa el a repülésvezérlő kézikönyvét.

Source: https://docs.uavmatrix.com/hu/mavcraft/settings/safety/
