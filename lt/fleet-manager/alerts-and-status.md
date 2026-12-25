# Būsenos rodikliai ir pranešimai

> Ką reiškia Fleet Manager rodikliai: neprisijungęs dronas, nėra MAVLink, GPS, failsafe ir akumuliatoriaus indikatoriai, sistemos pranešimai, būsenos puslapis ir įspėjimai.

Fleet Manager rodo problemas ten, kur jau žiūrite: žemėlapyje, parko sąraše ir kiekvieno drono puslapyje. Šiame puslapyje surašyti visi rodikliai ir tai, ką su jais daryti.

## Drono rodikliai

| Rodiklis | Kur | Reiškia | Pirmiausia patikrinkite |
| --- | --- | --- | --- |
| **NEPRISIJUNGĘS**, pilkas žymeklis su laikrodžio ženklu | Parkas, žemėlapis, drono puslapis | UAVcast-Pro per 20 sekundžių nieko neatsiuntė | Drono interneto ryšį ir 8883 prievadą. Žr. [Dronas neprisijungęs prie Fleet Manager](https://docs.uavmatrix.com/lt/troubleshooting/drone-offline-fleet-manager/). |
| **NĖRA MAVLINK**, oranžinis žiedas su **!** | Žemėlapis | UAVcast-Pro veikia, bet 10 sekundžių negauna jokių skrydžio valdiklio duomenų | Skrydžio valdiklio maitinimą ir kabelį. Žr. [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/). |
| Raudonas brūkšninis žiedas, **NĖRA GPS** | Žemėlapis | Nėra palydovų arba nėra padėties nustatymo | Antenos matomumą į dangų ir GPS kabelį. |
| Geltonas brūkšninis žiedas, **SILPNAS GPS** | Žemėlapis | Mažiau nei 6 palydovai arba tik 2D padėties nustatymas | Prieš skrydį palaukite, kol bus daugiau palydovų. |
| Akumuliatorius geltonas / raudonas | Parko kortelės | Mažiau nei 50% / mažiau nei 20% | Suplanuokite nusileidimą. |
| **ARMUOTA** | Drono puslapis, valdymo skydelis, žemėlapio iššokantis langelis | Varikliai armuoti | Elkitės su aparatu kaip su įjungtu. |
| **FAILSAFE** | Drono puslapis, valdymo skydelis | Skrydžio valdiklis veikia failsafe režimu | Skrydžio valdiklio pranešimus, rodomus žemėlapio iššokančiame langelyje ir **Žurnalai**. |
| **GCS failsafe** / **GCS failsafe neįjungtas** | Drono puslapis, valdymo skydelis | Antžeminės stoties failsafe suveikė arba jis nesukonfigūruotas | Prieš BVLOS skrydžius nustatykite `FS_GCS_ENABLE`. |
| **Reikia susieti iš naujo** | Parkas, drono puslapis | Dronas naudoja senesnį ryšio sertifikatą | [Susiekite droną iš naujo](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/#re-pair-a-drone). |
| **Signalas** silpnas | Žemėlapio iššokantis langelis | Ryšio delsa iki drono viršija 600 ms arba praleisti trys pingai | Mobiliojo ryšio aprėptį arba perkrautą ryšį. |

Rodikliai atsinaujina, kol puslapis atviras. Fleet Manager tikrina, ar dronai neprisijungę, kas 5 sekundes.

![Žemėlapio fragmentas su rodikliais: neprisijungęs, be MAVLink ir silpno GPS žiedais](https://docs.uavmatrix.com/img/screenshots/fleet-manager/map--indicators.webp)

*Keturi žymekliai iš arti: sveikas dronas, vienas NEPRISIJUNGĘS su laikrodžio ženklu, vienas NĖRA MAVLINK su oranžiniu žiedu ir vienas SILPNAS GPS su geltonu brūkšniniu žiedu.*

## Veiklos žurnalas

Komandos pakeitimai (susiejimas, dronų pašalinimas, srautų priskyrimai, kvietimai, vaidmenų keitimas ir VPN) įrašomi skiltyje **Naujausia veikla** puslapyje [Suvestinė](https://docs.uavmatrix.com/lt/fleet-manager/dashboard/), nurodant, kas juos atliko.

## Sistemos pranešimai

Kai UAVmatrix planuoja techninę priežiūrą arba įvyksta incidentas, kiekvieno puslapio viršuje pasirodo juosta: mėlyna – informacinė, gintaro spalvos – įspėjimas, raudona – kritinė. Ją uždarius juosta nebus rodoma, kol neatidarysite Fleet Manager naujame naršyklės seanse.

## Būsenos puslapis

**Sistema → Būsena** (puslapis **Sistemos būsena**) rodo, ar Fleet Manager veikia įprastai: **Visos sistemos veikia** arba **Šiuo metu turime nesklandumų** su **Aktyvūs incidentai**. **Ankstesni incidentai** rodo paskutinius išspręstus incidentus ir jų **Sprendimą**. Pirmiausia tikrinkite jį, kai vienu metu neprisijungia daug dronų.

![Sistemos būsenos puslapis su užrašu Visos sistemos veikia ir ankstesnių incidentų sąrašu](https://docs.uavmatrix.com/img/screenshots/fleet-manager/status.webp)

*Sistemos būsena: Visos sistemos veikia ir du ankstesni incidentai, pažymėti kaip Išspręsta.*

## El. laiškai ir webhook įspėjimai

Fleet Manager dronų įvykiams (pavyzdžiui, mažai baterijai ar dronui neprisijungus) dar nesiunčia el. laiškų, SMS ar webhook įspėjimų. Laikykite žemėlapį arba parko sąrašą atvirą valdymo patalpoje, o baterijos ir ryšio nutrūkimo atvejais pasikliaukite paties skrydžio valdiklio failsafe funkcijomis.

Source: https://docs.uavmatrix.com/lt/fleet-manager/alerts-and-status/
