# Tinklas ir VPN

> Įjunkite organizacijos privatų WireGuard VPN programoje Fleet Manager, prijunkite dronus ir antžeminių stočių nešiojamuosius kompiuterius ir tvarkykite įrenginių lentelę.

Kiekviena organizacija gali turėti savo privatų VPN: WireGuard tinklą tarp jūsų dronų ir antžeminių stočių, kurį valdo Fleet Manager. Jame kiekvienas įrenginys gauna pastovų `100.x.y.z` adresą ir gali tiesiogiai pasiekti kitus, nesvarbu, ar jis yra 4G, Wi-Fi ar palydoviniame ryšyje, be prievadų peradresavimo ir viešųjų IP adresų.

Fleet Manager naudoja šį tinklą [srautų priskyrimams](https://docs.uavmatrix.com/lt/fleet-manager/network/stream-bindings/) nukreipti: vaizdą ir MAVLink iš drono į nešiojamuosius kompiuterius, kuriuose veikia QGroundControl arba Mission Planner.

Visa tai yra skiltyje **Tinklas** (šoninė juosta **Parko valdymas → Tinklas**).

## Kada reikia VPN?

VPN yra **neprivalomas**: Fleet Manager rodo, žemėlapyje atvaizduoja ir valdo dronus ir be jo, per paties drono šifruotą ryšį. Įjunkite jį, kai norite, kad srautai pasiektų antžemines stotis.

| Rekomenduojama VPN | VPN nereikalingas |
| --- | --- |
| Dronas ir antžeminė stotis skirtinguose tinkluose (4G, nuotoliniai objektai) | Dronas ir antžeminė stotis tame pačiame vietiniame Wi-Fi |
| Norite tiesioginio vaizdo ir telemetrijos srautų | Naudojate tiesioginį USB ar nuoseklųjį telemetrijos ryšį |
| Reikia šifruotų ryšių tarp vietų | Bandote kontroliuojamoje aplinkoje |
| Dirbate keliose vietose |  |

## VPN įjungimas

Tik savininkams ir administratoriams.

1. Atidarykite **Tinklas**. Jei VPN išjungtas, puslapyje rodomas **Įjungti VPN tinklą** ir tai, ką jis suteikia: saugūs WireGuard pagrindu veikiantys ryšiai, mažos delsos vaizdo ir telemetrijos srautai ir veikimas bet kuriame tinkle.
2. Pasirinkite **Įjungti VPN tinklą**.

![Tinklo puslapis su kortele Įjungti VPN tinklą organizacijai, kurioje VPN nėra įjungtas](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network--enable.webp)

*Tinklo puslapis prieš VPN įjungimą: trys privalumai ir mygtukas Įjungti VPN tinklą.*

Įjungus VPN, puslapyje rodomi keturi skaitikliai (**Iš viso įrenginių**, **Prisijungę**, **Dronai**, **Antžeminės stotys**) ir trys skirtukai: **Įrenginiai**, **Srautų priskyrimai** ir **Nustatymai**.

![Tinklo puslapio skirtukas Įrenginiai su būsenos skaitikliais ir prijungtų įrenginių lentele](https://docs.uavmatrix.com/img/screenshots/fleet-manager/network.webp)

*Tinklas → Įrenginiai didelio operatoriaus atveju: Iš viso įrenginių 51, Prisijungę 39, Dronai 44, Antžeminės stotys 7 ir lentelė Prijungti įrenginiai.*

## Dronų prijungimas prie VPN

Dronams rankinė komanda niekada nereikalinga. Yra du būdai:

- **Susiejant.** Jei VPN įjungtas prieš susiejimą, vedlio žingsnis **VPN ryšys** prijungia droną. Žr. [Pirmo drono pridėjimas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).
- **Siųsti į droną.** Dronams, susietiems prieš įjungiant VPN, kortelė **Siųsti į droną** skirtuke **Įrenginiai** išvardija kiekvieną droną, kurio nėra jūsų tinkle. Pasirinkite **Prisijungti** šalia drono, kad jam būtų išsiųsti VPN nustatymai. Dronas turi būti prisijungęs.

Jei dronas jau yra kitame Tailscale tinkle, jis turi ženklelį **Esamas VPN**. Tada **Prisijungti** paprašo patvirtinimo (**Aptiktas esamas VPN ryšys**), o **Pakeisti ir prisijungti** perkelia jį į organizacijos tinklą.

Dronas rodomas lentelėje **Prijungti įrenginiai** su tipu **UAV** ir savo VPN adresu, o drono puslapyje atsiranda mygtukas **Atidaryti per VPN**.

## Antžeminių stočių prijungimas prie VPN

Antžeminės stotys prisijungia vienos Tailscale komanda iš **Prijungti įrenginį**. Vadovaukitės [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

## Prijungti įrenginiai

Lentelėje išvardyti visi tinklo įrenginiai:

| Stulpelis | Rodo |
| --- | --- |
| **Būsena** | Prisijungęs ar neprisijungęs prie VPN |
| **Įrenginys** | Pavadinimą ir kompiuterio vardą |
| **Tipas** | **UAV**, **GCS** arba **Nežinomas**. Nežinomi įrenginiai turi mygtuką **Konfigūruoti**. |
| **IP adresas** | Įrenginio VPN adresą (`100.x.y.z`) |
| **Paskutinis ryšys** | Kada įrenginys paskutinį kartą buvo matytas tinkle |

Pasirinkite **Sinchronizuoti**, kad iš VPN serverio atnaujintumėte sąrašą. Kiekvienos eilutės veiksmų meniu turi:

- **Pervadinti**: suprantamą pavadinimą, pavyzdžiui „Lauko nešiojamasis – Šiaurės komanda“.
- **Keisti tipą**: perjunkite tarp **UAV**, **GCS** ir **Nežinomas**. Jei tai dronas, pasirinkite, kuris susietas dronas tai yra.
- **Pašalinti įrenginį**: pašalina įrenginį iš tinklo. Dronui Fleet Manager nurodo palikti VPN, o jo srautų priskyrimai pašalinami.

### Nežinomo įrenginio konfigūravimas

Naujos antžeminės stotys rodomos kaip **Nežinomas**, o juosta suskaičiuoja įrenginius, kuriuos reikia sukonfigūruoti. Pasirinkite **Konfigūruoti** ir atsakykite į klausimą **Koks tai įrenginys?**

- **Antžeminė valdymo stotis (GCS):** kompiuteris, kuriame veikia QGroundControl, Mission Planner ar panaši programa. Jis **priims** vaizdą ir telemetriją ir taps prieinamas srautų priskyrimams.
- **Dronas:** dronas su UAVcast-Pro. Pasirinkite, kuris susietas dronas tai yra, kad galėtumėte tvarkyti jo srautus.

Pasirinkite **Tęsti**, tada **Baigti sąranką**.

## Nustatymų skirtukas

**Pavojinga zona → Ištrinti tinklą** visam laikui ištrina VPN tinklą, visus prijungtus įrenginius, visus autentifikavimo raktus ir visus srautų priskyrimus. Įrenginiai iškrenta iš tinklo, o kiekvieną antžeminę stotį ir droną tektų prijungti iš naujo.

Ištrynus tinklą, organizacijai VPN taip pat išjungiamas, o prisijungusiems dronams nurodoma palikti VPN. Tada tinklo puslapyje vėl rodomas **Įjungti VPN tinklą**, kuris sukuria naują, tuščią tinklą. Atskiro jungiklio VPN išjungti nėra: VPN išjungiama būtent per **Ištrinti tinklą**.

## Tinklo reikalavimai

| Įrenginys | Reikia išeinančio ryšio |
| --- | --- |
| Dronas (Fleet Manager ryšys) | HTTPS (TCP 443) į `fleet-manager.uavmatrix.com`, TCP 8883 MQTT per TLS |
| Dronas ir antžeminė stotis (VPN) | HTTPS (TCP 443) į `vpn-connect.uavmatrix.com` ir UDP WireGuard ryšiui. Tailscale pagal numatytuosius nustatymus naudoja UDP 41641. |

Dauguma mobiliojo ryšio ir biuro tinklų tai leidžia. Jei įrenginiai prisijungia prie VPN, bet nemato vienas kito, žr. [VPN prijungtas, bet į droną nepavyksta prisijungti](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/).

Kai du įrenginiai negali tiesiogiai pasiekti vienas kito per UDP, jų srautas perduodamas per viešuosius Tailscale DERP perdavimo serverius per HTTPS (TCP 443). Jis lieka visapusiškai šifruotas, bet perdavimo serveris prideda delsą, todėl kur galite, leiskite išeinantį UDP.

Source: https://docs.uavmatrix.com/lt/fleet-manager/network/
