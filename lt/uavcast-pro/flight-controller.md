# Prijunkite skrydžio valdiklį

> Prijunkite Pixhawk ar bet kurį kitą ArduPilot arba PX4 skrydžio valdiklį prie UAVcast-Pro per USB arba UART, automatiškai aptinkant prievadą ir perdavimo spartą, su gyvu ryšio patikrinimu.

UAVcast-Pro nuskaito MAVLink iš jūsų skrydžio valdiklio (ArduPilot, PX4 arba bet kurio kito MAVLink autopiloto) per USB arba UART (TELEM prievadą) ir perduoda jį kiekvienai pridėtai antžeminei stočiai. Kai **Prievadas** ir **Perdavimo sparta** nustatyti į **Automatinis** (numatytoji reikšmė), programa pati randa skrydžio valdiklį, prisimena, kas veikė, ir prisijungia iš naujo po paleidimo iš naujo, USB sutrikimo ar vėliau įjungto maitinimo. Jį rasite **Skrydžio valdiklis → Ryšys**.

![Skrydžio valdiklio ryšio puslapis: būsena Prisijungta, ryšio patikrinimas su keturiais įvykdytais žingsniais ir MAVLink inspektorius](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller.webp)

*Skrydžio valdiklis → Ryšys su USB ryšiu su Pixhawk.*

## Prijunkite per USB

1. Prijunkite skrydžio valdiklio USB prievadą prie borto kompiuterio kabeliu, kuris perduoda duomenis.
2. Eikite į **Skrydžio valdiklis → Ryšys** ir lauke **Ryšio tipas** pasirinkite **USB**.
3. Palikite **Prievadas** reikšmėje **Automatinis**. USB ryšiams perdavimo sparta nenaudojama.
4. Jei būsenos skydelyje rodoma **Ryšys sustabdytas**, pasirinkite **Prisijungti**.

Per kelias sekundes būsena rodo **PRISIJUNGTA** su skrydžio aparato tipu ir sistemos ID, pavyzdžiui, *Prisijungta prie Quadrotor (sistema 1) su ArduPilot fmuv2 (ttyACM0)*.

## Prijunkite per TELEM prievadą (UART)

1. Prijunkite TELEM prievadą: skrydžio valdiklio **TX → RX** prie borto kompiuterio, **RX → TX** ir **GND → GND**. Nejunkite 5 V, jei abi plokštės turi savo maitinimą.
2. Skrydžio valdiklyje nustatykite prievadą į MAVLink 2: TELEM2 atveju tai `SERIAL2_PROTOCOL = 2`. Užsirašykite `SERIAL2_BAUD`.
3. UAVcast-Pro lauke **Ryšio tipas** pasirinkite **UART / nuoseklusis**.
4. Palikite **Prievadas** ir **Perdavimo sparta** reikšmėje **Automatinis** arba pasirinkite prievadą (Raspberry Pi GPIO UART pažymėtas **rekomenduojama**) ir perdavimo spartą, kuri atitinka `SERIALx_BAUD`.
5. Jei ryšys sustabdytas, pasirinkite **Prisijungti**.

Pakeitimai įsigalioja iš karto. Nieko paleisti iš naujo nereikia.

> **Automatinis perdavimo greitis**
>
> Automatiniu režimu UAVcast-Pro bando 57600, 115200, 921600, 1500000, 460800, 230400 ir 500000 baud, pradedant nuo paskutinio veikusio greičio. Jei heartbeat signalai nutrūksta 20 sekundžių, o duomenys vis dar ateina (pavyzdžiui, pakeitus `SERIALx_BAUD`), ieškoma iš naujo.

## Nustatymų aprašas

| Nustatymas | Numatytoji reikšmė | Reikšmės | Pastabos |
| --- | --- | --- | --- |
| **Ryšys įjungtas** | Įjungta | Įjungta, išjungta | Išjungus atlaisvinamas nuoseklusis prievadas ir sustabdomas telemetrijos siuntimas visoms antžeminėms stotims. |
| **Ryšio tipas** | **USB** | **USB**, **UART / nuoseklusis** | Nustato, kuriuos prievadus ieško **Automatinis**. |
| **Prievadas** | **Automatinis** | **Automatinis**, aptiktas prievadas, **Pasirinktinis kelias…** | Automatinis režimas pirmenybę teikia stabiliam `/dev/serial/by-id/…` keliui ir seka įrenginį, jei pasikeičia jo numeris. Pasirinktinis kelias priima bet kurį įrenginį, pavyzdžiui, `/dev/ttyAMA0`. Prievadai, kuriuos naudoja kita programa, rodo *naudoja …*. |
| **Perdavimo sparta** | **Automatinis** | **Automatinis** arba fiksuota sparta | USB atveju nenaudojama. Kai nustatyta fiksuota, turi sutapti su `SERIALx_BAUD`. |

## Perskaitykite būsenos skydelį

| Būsena | Reikšmė |
| --- | --- |
| **Prisijungta** | Ateina heartbeat signalai. **Prijungta jau**, **Paskutinis gyvybės signalas** ir **Automatinis jungimasis iš naujo** rodo ryšio būklę. |
| **Laukiama įrenginio** | Prievado nėra. Skrydžio valdiklis atjungtas, nemaitinamas arba dar įsijungia. |
| **Nustatomas perdavimo greitis** | Bandomi perdavimo greičiai (*Bandoma 115200 baud (2 iš 7)*). |
| **Nėra gyvybės signalo** | Prievadas atidarytas, bet MAVLink nenaudojamas: neteisinga perdavimo sparta, sukeisti TX/RX arba prievadas nenustatytas į MAVLink. |
| **Jungiamasi iš naujo** | Ryšys nutrūko ir atsistato pats. |
| **Ieškoma** | **Automatinis aptikimas** skenuoja kiekvieną prievadą ir kiekvieną spartą. Tai gali užtrukti iki minutės. |
| **Išjungta** / **Sustabdyta** | Ryšys išjungtas arba sustabdytas. Pasirinkite **Prisijungti**. |

### Ryšio patikrinimas

Kortelė **Ryšio patikrinimas**, atnaujinama kas sekundę, seka duomenis nuo laido iki antžeminės stoties. Pirmoji eilutė, kuri nėra žalia, yra problema:

1. **Skrydžio valdiklis prijungtas** (USB) arba **Nuoseklusis prievadas pasiekiamas** (UART). *Nerasta* paprastai reiškia tik įkrovimo USB kabelį arba nėra maitinimo.
2. **Signalas linijoje**: baitai ateina į prievadą.
3. **Nuskaitomi skrydžio valdiklio duomenys**: baitai iškoduojami kaip MAVLink. *% pažeista* rodo laisvą arba ilgą laidą, prastą įžeminimą ar triukšmą iš maitinimo kabelių.
4. **Skrydžio valdiklis atsako**: heartbeat signalai iš aparato.
5. **Siunčiama antžeminei stotiai**: paketai per sekundę kiekvienai įjungtai paskirties vietai arba *Nėra nustatytos antžeminės stoties*.

### Automatinis aptikimas

**Automatinis aptikimas** laikinai sustabdo ryšį, klausosi kiekviename nuosekliajame prievade ir kiekvienu baud greičiu, išsaugo rastą prievadą ir greitį bei paleidžia ryšį su jais. Naudokite, kai nežinote, kuris prievadas ar perdavimo sparta naudojami. **Rodyti, ką bandyta** parodo kiekvieną bandymą.

## MAVLink inspektoriaus skydelis

Dešiniajame stulpelyje rodoma gyva aparato būsena: ryšys, **GCS failsafe informacija**, **Aparato informacija** (tipas, valdiklis, skrydžio režimas, armuota), **Akumuliatoriaus būsena**, **GPS informacija** ir skrydžio duomenys. Jei skydelyje rodoma **Įspėjimas – GCS failsafe išjungtas**, skrydžio valdiklis neturi GCS failsafe. Įjunkite jį (`FS_GCS_ENABLE` ArduPilot) prieš skraidydami per mobilųjį ryšį.

## Saugumas: jokio atviro telemetrijos prievado

UAVcast-Pro nepriima įeinančių telemetrijos ryšių. TCP serveris prievade 5760, kurį įprastai atidaro mavlink-router, yra išjungtas, todėl telemetriją gauna tik antžeminės stotys, kurias pridėjote puslapyje [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/), ir tik tuo metu, kai įjungtas **Įjungti telemetriją**.

> **Jei naudojote senesnę versiją**
>
> Ankstesnėse versijose numatytasis įrenginys buvo `/dev/ttyACM0` su 57600 baud, o TCP ryšiai buvo priimami prievade 5760. Nuo v6.4.3 kiekvienas įrenginys vieną kartą perkeliamas į **Automatinis**, o senas prievadas ir sparta bandomi pirmiausia. Nuo v6.5.0 TCP 5760 uždarytas: pridėkite savo kompiuterį kaip antžeminę stotį ir jungkitės per UDP.

## Susiję

- [NTRIP / RTK pataisos](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/ntrip-rtk/)
- [Injektoriai: siųskite savo jutiklių duomenis į MAVLink](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/injectors/)
- [Antžeminės valdymo stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/)
- [Trikčių šalinimas: nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/)

Source: https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/
