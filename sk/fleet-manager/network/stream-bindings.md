# Priradenia streamov

> Smerujte video a MAVLink z ľubovoľného dronu na ľubovoľnú pozemnú stanicu cez VPN, pozrite si, ako Fleet Manager prideľuje porty UDP, a nastavenie QGC a Mission Planner.

Priradenie streamu nariaďuje dronu, aby poslal video a telemetriu jednej pozemnej stanici cez VPN vašej organizácie. Jeden dron môže streamovať do viacerých pozemných staníc a jedna pozemná stanica môže prijímať viacero dronov. Fleet Manager vyberá porty tak, aby sa streamy nikdy neprekrývali.

## Pred začatím

- [Zapnutá VPN](https://docs.uavmatrix.com/sk/fleet-manager/network/#enable-vpn) a dron vo VPN (typ **UAV** v zozname **Pripojené zariadenia**).
- Pozemná stanica je [pripojená a nastavená ako **GCS**](https://docs.uavmatrix.com/sk/fleet-manager/connect-gcs/).
- Rola **Vlastník** alebo **Správca**.
- Dron je **online**. Fleet Manager okamžite pošle nové ciele do UAVcast-Pro a čaká, kým to potvrdí.

## Pridanie priradenia

1. Prejdite na **Sieť → Priradenia streamov** a vyberte **Pridať priradenie**.
2. V dialógu **Pridať priradenie streamu** vyberte **Dron** a **Pozemná stanica**.
3. Vyberte **Vytvoriť priradenie**.

![Dialóg Pridať priradenie streamu s výberom dronu a pozemnej stanice a poznámkou o automatických portoch](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Dialóg Pridať priradenie streamu s vybraným dronom a pozemnou stanicou a poznámkou, že porty sa priraďujú automaticky.*

Priradenie sa zobrazí v tabuľke so zapnutými prepínačmi **Video** a **Telemetria** a so svojimi **Porty** (video / telemetria). UAVcast-Pro začne odosielať do niekoľkých sekúnd.

Ak dron nepotvrdí do 15 sekúnd, Fleet Manager priradenie zruší s hlásením **Konfiguráciu sa nepodarilo odoslať do dronu – možno je offline**. Skontrolujte, či je dron online, a skúste to znova.

## Ako sa prideľujú porty

Porty sa počítajú **pre každú pozemnú stanicu**. Každé priradenie dostane vlastný blok portov UDP na tejto pozemnej stanici, takže sa drony nikdy neprekrývajú:

- port pre **Video** kamery 1, za ním miesto pre **kameru 2** (duálny stream) a **zvuk**, ktorý UAVcast-Pro posiela na ďalšie porty za portom videa;
- port pre **telemetriu** (MAVLink).

Prvé priradenie na pozemnej stanici používa predvolené hodnoty, video **5600** a telemetria **14550**. Ďalšie priradenia dostanú najbližší voľný blok.

Niekoľko dôsledkov, ktoré stojí za to poznať:

- **Každá pozemná stanica začína s predvolenými hodnotami.** Ten istý dron môže mať na dvoch notebookoch rôzne porty, podľa toho, čo každý notebook ďalej prijíma.
- **Uvoľnené porty sa znova používajú.** Odstránením priradenia sa jeho blok uvoľní pre ďalšie nové priradenie k tomuto notebooku.
- **Porty nesledujú dron.** Odstránenie a opätovné pridanie priradenia mu môže priradiť iné porty. Pred nastavením softvéru pozemnej stanice vždy prečítajte stĺpec **Porty**.
- Porty prideľuje Fleet Manager a v aplikácii sa nedajú upraviť.
- **Port videa (kamera 2)**, ktorý sa na drone nastaví ručne, zostane zachovaný, keď Fleet Manager aktualizuje jeho ciele, len od verzie UAVcast-Pro 6.5.3. Na starších verziách ho ďalšia aktualizácia vymaže.

## Nastavenie softvéru pozemnej stanice

Použite porty zo stĺpca **Porty** priradenia. Stream prichádza z VPN adresy dronu.

**QGroundControl**

- **Telemetria:** QGroundControl predvolene počúva na UDP 14550, takže prvý dron sa pripojí sám. Pre ďalšie drony otvorte **Application Settings → Comm Links**, pridajte spojenie typu **UDP** s telemetrickým portom priradenia a pripojte ho.
- **Video:** v **Application Settings → Video** (v starších verziách pod **General**) nastavte **Source** na **UDP h.264 Video Stream** a port UDP na video port priradenia (**UDP URL** `0.0.0.0:<port>` v aktuálnych verziách). QGroundControl zobrazuje naraz jedno video. Ak chcete sledovať viacero dronov, spustite druhú inštanciu alebo na ostatné použite prehrávač videa.

**Mission Planner**

- **Telemetria:** v rozbaľovacom zozname pripojenia vpravo hore vyberte **UDP**, zvoľte **Connect** a zadajte telemetrický port priradenia. Pre viacero dronov sa pripojte raz na každý port; Mission Planner vypíše každé vozidlo podľa ID systému.
- **Video:** kliknite pravým tlačidlom na HUD, vyberte **Video → Set GStreamer Source** a zadajte pipeline, ktorá počúva na video porte priradenia. Presnú pipeline nájdete v časti [Mission Planner](https://docs.uavmatrix.com/sk/uavcast-pro/ground-stations/mission-planner/).

> **Každému dronu dajte vlastné ID systému MAVLink**
>
> Ak jedna pozemná stanica prijíma viacero dronov, každá riadiaca jednotka letu potrebuje jedinečný `SYSID_THISMAV` (ArduPilot) alebo `MAV_SYS_ID` (PX4). Inak pozemná stanica drony zamieňa.

Viac o riadení viacerých vozidiel z jednej stanice: [Stream do viacerých pozemných staníc](https://docs.uavmatrix.com/sk/guides/multiple-ground-stations/).

## Pozastavenie alebo odstránenie priradenia

- V tabuľke vypnite prepínač **Video** alebo **Telemetria**, čím zastavíte daný stream bez straty priradenia alebo jeho portov. Urobte to, keď je dron online, aby zmenu dostal.
- Vyberte ikonu koša a priradenie odstráňte. Porty sa uvoľnia pre ďalšie priradenie k tejto pozemnej stanici.

Na vyhľadanie priradení vo veľkej flotile použite vyhľadávacie pole a filter **Stav videa** (**Všetko video**, **Video zapnuté**, **Video vypnuté**).

![Tabuľka Priradenia streamov s dronmi, pozemnými stanicami, prepínačmi videa a telemetrie a portami](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Karta Priradenia streamov: každé priradenie uvádza dron, pozemnú stanicu, prepínače Video a Telemetria a svoje porty.*

## Priradenia na stránke UAV

Každý dron má na [stránke UAV](https://docs.uavmatrix.com/sk/fleet-manager/fleet/uav-details/#connected-ground-stations) v časti **Pripojené pozemné stanice** zoznam svojich pozemných staníc, s rovnakými prepínačmi a tlačidlami **Pozastaviť** / **Pokračovať**. **Pridať GCS** tam vytvorí priradenie rovnakým spôsobom ako **Pridať priradenie** tu, s najbližšími voľnými portmi na tej pozemnej stanici.

## Stream nedorazí?

Pozrite si [Žiadna telemetria v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-telemetry-in-gcs/) a [Žiadne video v pozemnej stanici](https://docs.uavmatrix.com/sk/troubleshooting/no-video-in-gcs/). Obvyklé príčiny sú firewall na notebooku, ktorý blokuje prichádzajúci UDP, softvér pozemnej stanice počúvajúci na zlom porte, alebo stream vypnutý v priradení.

Source: https://docs.uavmatrix.com/sk/fleet-manager/network/stream-bindings/
