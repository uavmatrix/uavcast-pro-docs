# Srautų priskyrimai

> Nukreipkite vaizdą ir MAVLink iš bet kurio drono į bet kurią antžeminę stotį per VPN, sužinokite, kaip Fleet Manager priskiria UDP prievadus, ir kaip nustatyti QGC bei Mission Planner.

Srautų priskyrimas nurodo dronui siųsti vaizdą ir telemetriją į vieną antžeminę stotį per organizacijos VPN. Vienas dronas gali siųsti srautus į kelias antžemines stotis, o viena antžeminė stotis gali priimti kelių dronų srautus. Fleet Manager parenka prievadus taip, kad srautai niekada nesusipainiotų.

## Prieš pradedant

- Įjungtas [VPN](https://docs.uavmatrix.com/lt/fleet-manager/network/#enable-vpn) ir dronas VPN (tipas **UAV** lentelėje **Prijungti įrenginiai**).
- Antžeminė stotis [prijungta ir sukonfigūruota kaip **GCS**](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).
- Vaidmuo **Savininkas** arba **Administratorius**.
- Dronas **prisijungęs**. Fleet Manager nedelsdamas siunčia naujus paskirties adresus UAVcast-Pro ir laukia patvirtinimo.

## Priskyrimo pridėjimas

1. Eikite į **Tinklas → Srautų priskyrimai** ir pasirinkite **Pridėti priskyrimą**.
2. Lange **Pridėti srauto priskyrimą** pasirinkite **Dronas** ir **Antžeminė stotis**.
3. Pasirinkite **Sukurti priskyrimą**.

![Langas Pridėti srauto priskyrimą su dronų ir antžeminių stočių pasirinkimo laukais bei pastaba apie automatinius prievadus](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--add-binding.webp)

*Langas Pridėti srauto priskyrimą, pasirinkus droną ir antžeminę stotį, su pastaba, kad prievadai priskiriami automatiškai.*

Priskyrimas atsiranda lentelėje su įjungtais **Vaizdas** ir **Telemetrija** jungikliais ir savo **Prievadais** (vaizdo / telemetrijos). UAVcast-Pro pradeda siųsti per kelias sekundes.

Jei dronas nepatvirtina per 15 sekundžių, Fleet Manager atšaukia priskyrimą su pranešimu **Nepavyko išsiųsti konfigūracijos į droną – galbūt jis neprisijungęs**. Patikrinkite, ar dronas prisijungęs, ir bandykite dar kartą.

## Kaip priskiriami prievadai

Prievadai skaičiuojami **kiekvienai antžeminei stočiai** atskirai. Kiekvienas priskyrimas gauna savo UDP prievadų bloką toje antžeminėje stotyje, todėl dronai niekada nesikerta:

- **vaizdo** prievadas kamerai 1, toliau vieta **kamerai 2** (dvigubas srautas) ir **garsui**, kuriuos UAVcast-Pro siunčia kitiems prievadams po vaizdo prievado;
- **telemetrijos** prievadas MAVLink srautui.

Pirmasis priskyrimas antžeminėje stotyje naudoja numatytuosius prievadus: vaizdo **5600** ir telemetrijos **14550**. Vėlesni priskyrimai gauna kitą laisvą bloką.

Verta žinoti kelias pasekmes:

- **Kiekviena antžeminė stotis pradeda nuo numatytųjų prievadų.** Tas pats dronas gali turėti skirtingus prievadus dviejuose nešiojamuosiuose kompiuteriuose, priklausomai nuo to, ką kiekvienas iš jų dar priima.
- **Atlaisvinti prievadai naudojami iš naujo.** Pašalinus priskyrimą, jo blokas atlaisvinamas kitam naujam to nešiojamojo kompiuterio priskyrimui.
- **Prievadai nelieka su dronu.** Pašalinus ir vėl pridėjus priskyrimą, prievadai gali pasikeisti. Prieš nustatydami antžeminės stoties programinę įrangą, visada perskaitykite stulpelį **Prievadai**.
- Prievadus priskiria Fleet Manager, jų programoje keisti negalima.
- Rankiniu būdu drone nustatytas **Vaizdo prievadas (kamera 2)** išlieka tik tada, kai paskirties adresus atnaujina UAVcast-Pro 6.5.3. Ankstesnėse versijose kitas atnaujinimas jį išvalo.

## Antžeminės stoties programinės įrangos nustatymas

Naudokite prievadus iš priskyrimo stulpelio **Prievadai**. Srautas ateina iš drono VPN adreso.

**QGroundControl**

- **Telemetrija:** QGroundControl pagal numatytuosius nustatymus klauso UDP 14550, todėl pirmasis dronas prisijungia pats. Daugiau dronų pridėkite per **Application Settings → Comm Links**: sukurkite **UDP** tipo ryšį su priskyrimo telemetrijos prievadu ir prisijunkite prie jo.
- **Vaizdas:** skyriuje **Application Settings → Video** (senesnėse versijose – **General**) nustatykite **Source** į **UDP h.264 Video Stream** ir UDP prievadą į priskyrimo vaizdo prievadą (naujesnėse versijose – **UDP URL** `0.0.0.0:<port>`). QGroundControl vienu metu rodo vieną vaizdą; norėdami stebėti kelis dronus, paleiskite antrą egzempliorių arba kitiems naudokite vaizdo grotuvą.

**Mission Planner**

- **Telemetrija:** viršutiniame dešiniajame kampe esančiame ryšio sąraše pasirinkite **UDP**, spustelėkite **Connect** ir įveskite priskyrimo telemetrijos prievadą. Keliems dronams prisijunkite kartą kiekvienam prievadui; Mission Planner kiekvieną aparatą rodo pagal sistemos ID.
- **Vaizdas:** dešiniuoju pelės klavišu spustelėkite HUD, pasirinkite **Video → Set GStreamer Source** ir įveskite GStreamer grandinę (pipeline), kuri klausosi priskyrimo vaizdo prievado. Tikslią grandinę žr. [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/).

> **Kiekvienam dronui nustatykite atskirą MAVLink sistemos ID**
>
> Kai viena antžeminė stotis priima kelių dronų srautus, kiekvienam skrydžio valdikliui reikia unikalaus `SYSID_THISMAV` (ArduPilot) arba `MAV_SYS_ID` (PX4). Kitaip antžeminė stotis juos supainios.

Daugiau apie kelių aparatų valdymą iš vienos stoties: [Srautai į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/).

## Priskyrimo pristabdymas ar pašalinimas

- Lentelėje išjunkite **Vaizdas** arba **Telemetrija**, kad sustabdytumėte tą srautą, nepraradę priskyrimo ar jo prievadų. Tai atlikite, kai dronas prisijungęs, kad jis gautų pakeitimą.
- Pasirinkite šiukšliadėžės piktogramą, kad pašalintumėte priskyrimą. Prievadai atlaisvinami kitam to antžeminės stoties priskyrimui.

Didelėje parke priskyrimus rasite paieškos lauke ir filtre **Vaizdo būsena** (**Visas vaizdas**, **Vaizdas įjungtas**, **Vaizdas išjungtas**).

![Srautų priskyrimų lentelė su dronais, antžeminėmis stotimis, vaizdo ir telemetrijos jungikliais bei prievadais](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--stream-bindings.webp)

*Skirtukas Srautų priskyrimai: kiekvienas priskyrimas rodo savo droną, antžeminę stotį, jungiklius Vaizdas ir Telemetrija bei prievadus.*

## Priskyrimai drono puslapyje

Kiekvieno drono [puslapyje](https://docs.uavmatrix.com/lt/fleet-manager/fleet/uav-details/#connected-ground-stations) jo antžeminės stotys išvardytos skiltyje **Prijungtos antžeminės stotys**, su tais pačiais jungikliais ir **Pauzė** / **Tęsti**. **Pridėti GCS** ten sukuria priskyrimą tuo pačiu būdu, kaip čia **Pridėti priskyrimą**, su kitais laisvais tos antžeminės stoties prievadais.

## Srautas nepasiekia?

Žr. [Antžeminėje stotyje nėra telemetrijos](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/) ir [Antžeminėje stotyje nėra vaizdo](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/). Dažniausios priežastys: nešiojamajame kompiuteryje ugniasienė blokuoja gaunamą UDP, antžeminės stoties programa klausosi netinkamo prievado arba priskyrimu srautas išjungtas.

Source: https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/
