# Přiřazení streamů

> Směrujte video a MAVLink z libovolného dronu do libovolné pozemní stanice přes VPN, zjistěte, jak Fleet Manager přiřazuje porty UDP, a nastavte QGroundControl a Mission Planner.

Přiřazení streamu říká dronu, aby posílal své video a telemetrii jedné pozemní stanici přes VPN vaší organizace. Jeden dron může streamovat více pozemním stanicím a jedna pozemní stanice může přijímat více dronů. Fleet Manager vybírá porty tak, aby se streamy nikdy nekřížily.

## Než začnete

- [VPN zapnutá](https://docs.uavmatrix.com/cs/fleet-manager/network/#enable-vpn) a dron ve VPN (typ **UAV** v **Připojená zařízení**).
- Pozemní stanice [připojena a nakonfigurována jako **GCS**](https://docs.uavmatrix.com/cs/fleet-manager/connect-gcs/).
- Role **Vlastník nebo správce**.
- Dron je **online**. Fleet Manager pošle nové cíle do UAVcast-Pro okamžitě a čeká na jejich potvrzení.

## Přidání přiřazení

1. Přejděte na **Síť → Přiřazení streamů** a vyberte **Přidat přiřazení**.
2. V dialogu **Přidat přiřazení streamu** vyberte **Dron** a **Pozemní stanici**.
3. Vyberte **Vytvořit přiřazení**.

![Dialog Přidat přiřazení streamu s výběrem dronu a pozemní stanice a poznámkou o automatických portech](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialog Přidat přiřazení streamu s vybraným dronem a pozemní stanicí a poznámkou, že porty se přiřazují automaticky.*

Přiřazení se objeví v tabulce se zapnutými přepínači **Video** a **Telemetrie** a se svými **Porty** (video / telemetrie). UAVcast-Pro začne posílat během několika sekund.

Pokud dron nepotvrdí do 15 sekund, Fleet Manager přiřazení zruší s hlášením **Konfiguraci se nepodařilo odeslat do dronu – možná je offline**. Zkontrolujte, že je dron online, a zkuste to znovu.

## Jak se přiřazují porty

Porty se počítají **pro každou pozemní stanici** zvlášť. Každé přiřazení dostane vlastní blok portů UDP na dané pozemní stanici, takže se drony nikdy nepřekrývají:

- port **video** pro kameru 1, za nímž je místo pro **kameru 2** (dvojitý stream) a **zvuk**, které UAVcast-Pro posílá na další porty za portem videa;
- port **telemetrie** pro MAVLink.

První přiřazení na pozemní stanici používá výchozí hodnoty, video **5600** a telemetrii **14550**. Další přiřazení dostanou další volný blok.

Několik věcí, které stojí za to vědět:

- **Každá pozemní stanice začíná na výchozích hodnotách.** Stejný dron může mít na dvou notebookách jiné porty, podle toho, co každý notebook přijímá.
- **Uvolněné porty se znovu použijí.** Odebráním přiřazení uvolníte jeho blok pro další nové přiřazení k danému notebooku.
- **Porty nejdou za dronem.** Odebráním a znovu přidáním přiřazení může dron dostat jiné porty. Před nastavováním softwaru pozemní stanice vždy přečtěte sloupec **Porty**.
- Porty přiřazuje Fleet Manager a v aplikaci je nelze upravit.
- **Port videa (kamera 2)** nastavený ručně na dronu se zachová, když Fleet Manager aktualizuje jeho cíle jen z UAVcast-Pro 6.5.3. Na starších verzích ho při další aktualizaci vymaže.

## Nastavení softwaru pozemní stanice

Použijte porty ze sloupce **Porty** přiřazení. Stream přichází z VPN adresy dronu.

**QGroundControl**

- **Telemetrie:** QGroundControl naslouchá ve výchozím nastavení na UDP 14550, takže první dron se připojí sám. Pro další drony otevřete **Application Settings → Comm Links**, přidejte spojení typu **UDP** s telemetrickým portem přiřazení a připojte ho.
- **Video:** v **Application Settings → Video** (ve starších verzích pod **General**) nastavte **Source** na **UDP h.264 Video Stream** a UDP port na video port přiřazení (v aktuálních verzích **UDP URL** `0.0.0.0:<port>`). QGroundControl ukazuje najednou jedno video. Chcete-li sledovat více dronů, spusťte druhou instanci, nebo pro ostatní použijte přehrávač videa.

**Mission Planner**

- **Telemetrie:** v rozbalovací nabídce připojení vpravo nahoře vyberte **UDP**, zvolte **Connect** a zadejte telemetrický port přiřazení. Pro více dronů se připojte jednou na každý port; Mission Planner vypíše každé vozidlo podle ID systému.
- **Video:** klikněte pravým tlačítkem na HUD, vyberte **Video → Set GStreamer Source** a zadejte pipeline, která naslouchá na video portu přiřazení. Přesnou pipeline najdete v [Mission Planneru](https://docs.uavmatrix.com/cs/uavcast-pro/ground-stations/mission-planner/).

> **Každý dron musí mít vlastní MAVLink system ID**
>
> Pokud jedna pozemní stanice přijímá více dronů, každá řídicí jednotka potřebuje jedinečný `SYSID_THISMAV` (ArduPilot) nebo `MAV_SYS_ID` (PX4). Jinak je pozemní stanice zamění.

Více o provozu mnoha vozidel z jedné stanice najdete v článku [Streamování do více pozemních stanic](https://docs.uavmatrix.com/cs/guides/multiple-ground-stations/).

## Pozastavení nebo odebrání přiřazení

- Vypněte přepínač **Video** nebo **Telemetrie** v tabulce, čímž zastavíte daný stream, aniž přijdete o přiřazení nebo jeho porty. Udělejte to, když je dron online, aby změnu dostal.
- Kliknutím na ikonu koše přiřazení odeberete. Porty se uvolní pro další přiřazení k dané pozemní stanici.

Pro hledání přiřazení ve velké flotile použijte vyhledávací pole a filtr **Stav videa** (**Veškeré video**, **Video zapnuté**, **Video vypnuté**).

![Tabulka Přiřazení streamů s drony, pozemními stanicemi, přepínači videa a telemetrie a porty](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Záložka Přiřazení streamů: každé přiřazení ukazuje svůj dron, pozemní stanici, přepínače Video a Telemetrie a své porty.*

## Přiřazení na stránce dronu

Na [stránce každého dronu](https://docs.uavmatrix.com/cs/fleet-manager/fleet/uav-details/#connected-ground-stations) jsou jeho pozemní stanice vypsané pod **Připojené pozemní stanice**, se stejnými přepínači a tlačítky **Pozastavit** / **Pokračovat**. Tlačítko **Přidat GCS** tam vytvoří přiřazení stejně jako **Přidat přiřazení** tady, s dalšími volnými porty na dané pozemní stanici.

## Žádný stream nepřichází?

Viz [Žádná telemetrie v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-telemetry-in-gcs/) a [Žádné video v pozemní stanici](https://docs.uavmatrix.com/cs/troubleshooting/no-video-in-gcs/). Obvyklé příčiny jsou firewall na notebooku blokující příchozí UDP, software pozemní stanice naslouchající na špatném portu, nebo stream vypnutý v přiřazení.

Source: https://docs.uavmatrix.com/cs/fleet-manager/network/stream-bindings/
