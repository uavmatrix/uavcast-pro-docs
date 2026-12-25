# Fleet Manager

> UAVmatrix Fleet Manager rodo visus UAVcast-Pro dronus viename gyvame žemėlapyje: nuotolinis valdymas, misijos, srautai per VPN į antžemines stotis ir komandos vaidmenys.

UAVmatrix Fleet Manager – tai žiniatinklio programa adresu [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/), skirta valdyti daugybę dronų vienoje vietoje. Kiekvieną droną, kuriame veikia UAVcast-Pro, galima susieti su jūsų organizacija. Po to matote jį gyvame žemėlapyje, galite atidaryti jo terminalą, siųsti komandas, įkelti misijas ir nukreipti jo vaizdą bei telemetriją į antžemines stotis, kurias naudoja jūsų pilotai.

![Fleet Manager suvestinė su statistikos kortelėmis, dronų būsenos sąrašu ir naujausia veikla](https://docs.uavmatrix.com/img/screenshots/fleet-manager/dashboard.webp)

*Suvestinė: statistikos kortelės, dronų būsenos sąrašas ir naujausia veikla iš kelių komandos narių.*

## Ką galite daryti

[Pridėkite pirmąjį dronąSusiekite UAVcast-Pro droną su 8 skaitmenų kodu maždaug per dvi minutes.](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/)[Stebėkite parką gyvaiVisi dronai viename žemėlapyje su būsenos žiedais, 5 minučių pėdsaku ir sekimo režimu.](https://docs.uavmatrix.com/lt/fleet-manager/map/)[Valdykite dronus nuotoliniu būduSkrydžio režimai, armavimas ir disarmavimas, misijos ir prieškrydinė kalibracija tiesiai naršyklėje.](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remote-control/)[Siųskite srautus į antžemines stotisSiųskite vaizdą ir MAVLink iš daugelio dronų į QGroundControl ar Mission Planner per VPN.](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/)[Pakvieskite komandąSavininko, administratoriaus ir stebėtojo vaidmenys kiekvienai organizacijai.](https://docs.uavmatrix.com/lt/fleet-manager/team/)[Planuokite misijasBraižykite maršrutų taškus, išsaugokite misijas organizacijai ir įkelkite jas į bet kurį droną.](https://docs.uavmatrix.com/lt/fleet-manager/missions/)

## Kaip tai veikia kartu

Fleet Manager niekada nebendrauja su skrydžio valdikliu tiesiogiai. Tai daro UAVcast-Pro, veikiantis drono borto kompiuteryje, ir palaiko vieną šifruotą ryšį su Fleet Manager:

1. **Susiejimas.** UAVcast-Pro paprašo Fleet Manager susiejimo kodo. Jūs įvedate kodą į Fleet Manager. Tada Fleet Manager droną aprūpina jo paties kliento sertifikatu.
2. **Valdymo kanalas.** Dronas jungiasi prie Fleet Manager MQTT brokerio per TLS 8883 prievadu, autentifikuodamasis savo sertifikatu. Telemetrija, heartbeat signalai, komandos, terminalo sesijos ir nuotolinė prieiga prie UAVcast-Pro žiniatinklio sąsajos keliauja šiuo ryšiu. Jis veikia per NAT ir mobiliuosius tinklus, nes dronas visada jungiasi išeinančiai.
3. **Duomenų kanalas (pasirinktinai).** Vaizdas ir MAVLink į antžeminę stotį keliauja tiesiogiai tarp įrenginių, per jūsų organizacijos privatų VPN – WireGuard tinklą, kurį valdo Fleet Manager. Be VPN Fleet Manager vis tiek rodo ir valdo droną, bet srautų nekreipia.

## Sąvokos

| Terminas | Ką tai reiškia Fleet Manager |
| --- | --- |
| **Organizacija** | Jūsų įmonė ar komanda. Dronai, misijos, VPN tinklas ir nariai priklauso vienai organizacijai. Kiekvienas naudotojas gali turėti vieną organizaciją ir būti bet kurios kitos organizacijos nariu. |
| **Dronas** | Dronas (arba roveris, valtis ar kita transporto priemonė), kuriame veikia UAVcast-Pro ir kuris vienu metu susietas su viena organizacija. Fleet Manager jį atpažįsta pagal įrenginio ID, kurį UAVcast-Pro sudaro iš borto kompiuterio CPU serijinio numerio ir įkrovos disko. Todėl dronas išlaiko tapatybę po perkrovimų ir tinklo pakeitimų. |
| **Susiejimas** | Drono susiejimas su organizacija 8 skaitmenų kodu, kurį rodo UAVcast-Pro. Kodas galioja 5 minutes. |
| **Antžeminė stotis (GCS)** | Nešiojamasis ar stacionarus kompiuteris su QGroundControl, Mission Planner ar panašia programa, prijungtas prie organizacijos VPN, kad galėtų gauti srautus. |
| **Srautų priskyrimas** | Taisyklė, nurodanti: siųsti šio drono vaizdą ir telemetriją į tą antžeminę stotį. Kiekvienas priskyrimas gauna savo UDP prievadus, todėl viena antžeminė stotis gali priimti daugelį dronų vienu metu. |
| **Vaidmenys** | **Savininkas**, **Administratorius** arba **Stebėtojas**, nustatomi kiekvienai organizacijai. Stebėtojai gali tik žiūrėti. Administratoriai ir savininkas gali susieti, valdyti ir konfigūruoti. Žr. [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/). |
| **Licencijos ir vietos** | Kiekvienam susietam droniui reikia aktyvios UAVcast-Pro licencijos, priklausančios organizacijos nariui. Komandos nariai vietų nenaudoja. Žr. [Licencijos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/). |
| **Būsena ir pranešimai** | Prisijungęs, neprisijungęs, be MAVLink ir GPS įspėjimai žemėlapyje bei parko sąraše, taip pat sistemos pranešimai. Žr. [Būsenos rodikliai ir pranešimai](https://docs.uavmatrix.com/lt/fleet-manager/alerts-and-status/). |

## Ko jums reikia

Fleet Manager įtrauktas į jūsų UAVcast-Pro licenciją: jokios atskiros prenumeratos, jokių papildomų vietų.

> Fleet Manager įeina į UAVcast-Pro licenciją. Kiekvienam susiejamam dronui jos reikia.
>
> [Įsigyti UAVcast-Pro](https://uavmatrix.com/lt/checkout) · [Žr. planus ir kainas](https://uavmatrix.com/lt/products)

- UAVmatrix paskyra (ta pati, kurią naudojate licencijoms įsigyti adresu [uavmatrix.com](https://uavmatrix.com/)).
- Bent vienas borto kompiuteris su įdiegta ir aktyvinta UAVcast-Pro licencija. Žr. [Diegimas](https://docs.uavmatrix.com/lt/get-started/installation/) ir [Aktyvinkite licenciją](https://docs.uavmatrix.com/lt/get-started/license-activation/).
- Internetas drone su išeinančiu HTTPS (443) ir atidarytu TCP **8883** prievadu.

## Pradėkite čia

1. [Nustatykite organizaciją](https://docs.uavmatrix.com/lt/fleet-manager/set-up-organization/)
2. [Pridėkite pirmąjį droną](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/)
3. [Prijunkite antžeminę stotį](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/)
4. [Pakvieskite komandą](https://docs.uavmatrix.com/lt/fleet-manager/team/)

Source: https://docs.uavmatrix.com/lt/fleet-manager/
