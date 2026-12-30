# Nėra MAVLink heartbeat signalo iš skrydžio valdiklio

> UAVcast-Pro rodo Nėra gyvybės signalo arba Laukiama įrenginio? Patikrinkite USB kabelį, TELEM laidus, SERIAL protokolą ir perdavimo spartą, tada naudokite Automatinis aptikimas.

Puslapyje **Skrydžio valdiklis → Ryšys** rodoma **Nėra gyvybės signalo**, **Laukiama įrenginio**, **Nustatomas perdavimo greitis** arba **Ieškoma**, o valdymo skydelio eilutė **Skrydžio valdiklis** niekada nepasidaro žalia. UAVcast-Pro dar negirdi skrydžio valdiklio.

Puslapyje yra gyvas **Ryšio patikrinimas**, kuris kas sekundę tikrina kiekvieną žingsnį ir paaiškina pirmą rastą problemą. Pirmiausia pažiūrėkite į jį: dažnai tai greičiau nei šis puslapis.

![Kortelė Ryšio patikrinimas su keturiomis eilutėmis: Skrydžio valdiklis prijungtas, Nuskaitomi skrydžio valdiklio duomenys, Skrydžio valdiklis atsako ir Siunčiama antžeminei stotiai](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/flight-controller--connection-check.webp)

*Ryšio patikrinimas veikiančiame ryšyje: visi keturi žingsniai pereina. Kai ryšys nutrūksta, pažymimas pirmas nepavykęs žingsnis ir paaiškinama priežastis.*

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Laukiama įrenginio arba Skrydžio valdiklis prijungtas: Nerasta | Nėra duomenų kabelio arba plokštė nemaitinama | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/#check-1) |
| Signalas laiduose, bet nėra skaitomų duomenų | Neteisinga perdavimo sparta, sukeisti TX ir RX arba prievadas nenustatytas į MAVLink | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/#check-2) |
| Skaitomi duomenys rodo didelį procentą sugadintų | Laisvas arba ilgas laidas, nėra įžeminimo arba elektriniai trikdžiai | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/#check-3) |
| Prievadas rodomas kaip naudojamas kitos programos | Kitas įrankis užima nuoseklųjį prievadą | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/#check-4) |
| Būsena Ryšys sustabdytas | Ryšys išjungtas | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/#check-5) |

## 1 patikra: ar skrydžio valdiklis apskritai matomas?

**Per USB:**

1. Įsitikinkite, kad skrydžio valdiklis maitinamas ir jo USB kabelis eina į borto kompiuterį.
2. Išbandykite kitą kabelį. Daugelis USB kabelių tik įkrauna ir nieko neperduoda. Jei plokštės lemputė šviečia, o **Skrydžio valdiklis prijungtas** rodo **Nerasta**, dažniausia priežastis yra kabelis.
3. Skiltyje **Ryšio tipas** pasirinkite **USB** ir palikite lauke **Prievadas** reikšmę **Automatinis**. Automatinis režimas randa skrydžio valdiklį ir jį seka, jei pasikeičia įrenginio numeris.

**Per TELEM prievadą (UART / Serial):**

1. Skiltyje **Ryšio tipas** pasirinkite **UART / nuoseklusis**.
2. Patikrinkite laidus: skrydžio valdiklio **TX → RX** prie borto kompiuterio, **RX → TX** ir **GND → GND**. Dažna priežastis yra nesujungtas įžeminimo laidas.
3. Niekada nemaitinkite Raspberry Pi per TELEM prievadą. Maitinkite jį atskirai.

> **Raspberry Pi nuoseklusis prievadas**
>
> Diegimo programa įjungia Pi UART ir pašalina nuoseklią konsolę iš `cmdline.txt`. Pi 3, 4 ar Zero 2 W ji taip pat išjungia Bluetooth, kad visas UART būtų laisvas. Jei OS įdiegėte iš naujo po UAVcast-Pro, paleiskite diegimo programą dar kartą.

## 2 patikra: suderinkite skrydžio valdiklio prievado nustatymus

TELEM prievade skrydžio valdiklis turi kalbėti MAVLink ta sparta, kuria klauso UAVcast-Pro. USB ryšiai perdavimo spartos nenaudoja.

1. Prijunkite skrydžio valdiklį prie Mission Planner ar QGroundControl per USB.
2. Atidarykite visą parametrų sąrašą ir raskite nuoseklųjį prievadą, prie kurio prijungėte laidus: `SERIAL1` TELEM1, `SERIAL2` TELEM2.
3. Nustatykite `SERIALx_PROTOCOL` į `2` (MAVLink2). Įrašykite parametrus ir paleiskite skrydžio valdiklį iš naujo.
4. Pažymėkite `SERIALx_BAUD`. UAVcast-Pro lauke **Perdavimo sparta** palikite **Automatinis** arba pasirinkite tą pačią vertę.

Su **Automatinis** UAVcast-Pro bando šias perdavimo spartas: 57600, 115200, 921600, 1500000, 460800, 230400 ir 500000 – ir prisimena tą, kuri veikė. Ieškodamas būsenoje rodoma *Trying … baud (n of 7)*.

> **Leiskite UAVcast-Pro ieškoti**
>
> Paspauskite **Automatinis aptikimas**. Jis sustabdo ryšį, klausosi kiekvieno prievado ir perdavimo spartos, tada išsaugo tai, ką rado. Tai gali užtrukti iki minutės. Jei pranešama **Skrydžio valdiklis nerastas**, atidarykite **Rodyti, ką bandyta**, kad pamatytumėte kiekvieną išbandytą prievadą ir spartą.

## 3 patikra: sugadinti duomenys

Jei **Nuskaitomi skrydžio valdiklio duomenys** rodo procentą *sugadinta*, baitai ateina, bet yra sugadinti. Dažniausiai tai reiškia laisvą ar ilgą laidą, nesujungtą įžeminimą arba variklių ir maitinimo kabelių trikdžius.

- Iš naujo įstatykite jungtis ir sutrumpinkite kabelį.
- Signalo laidus nutieskite toliau nuo ESC ir akumuliatoriaus laidų.
- Išbandykite mažesnį `SERIALx_BAUD`, pavyzdžiui, 57600 ar 115200.

## 4 patikra: prievadas užimtas

Lauke **Prievadas** prievadai, kuriuos naudoja kita programa, pažymimi (*in use by …*). Sustabdykite tą programą, pavyzdžiui, MAVProxy ar antrą maršrutizatorių, kurį paleidote patys, arba pasirinkite kitą prievadą.

## 5 patikra: ar ryšys įjungtas?

Puslapio viršuje turi būti įjungtas **Ryšys įjungtas**. Jei būsena rodo **Ryšys sustabdytas**, paspauskite **Prisijungti**. Nustatymai taikomi iš karto, be paleidimo iš naujo.

## Heartbeat signalo vis dar nėra

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Mavlink tvarkytuvė**. Įtrauktame `diagnostics.txt` išvardyti nuoseklieji įrenginiai ir kas juos naudoja, taip pat USB ir maitinimo įvykiai iš branduolio – tai palaikymui reikalinga ryšio problemoms spręsti.

Kai skrydžio valdiklis rodomas kaip **Prisijungta**, bet antžeminė stotis vis dar laukia, eikite į [Nėra telemetrijos antžeminėje stotyje](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/).

Susiję: [Skrydžio valdiklio ryšys](https://docs.uavmatrix.com/lt/uavcast-pro/flight-controller/) · [Aparatinės įrangos reikalavimai](https://docs.uavmatrix.com/lt/get-started/hardware-requirements/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/
