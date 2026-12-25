# Nėra telemetrijos QGroundControl ar Mission Planner

> Skrydžio valdiklis prijungtas UAVcast-Pro, bet QGroundControl ar Mission Planner vis laukia? Patikrinkite Įjungti telemetriją, IP adresą, UDP 14550 ir VPN.

UAVcast-Pro rodo skrydžio valdiklį kaip **Prisijungta**, bet QGroundControl rodo *Waiting for vehicle connection*, o Mission Planner baigiasi laikas su *No heartbeat packets received*. Dronas girdi skrydžio valdiklį; telemetrija tiesiog nepasiekia jūsų antžeminės stoties.

Jei pačiame UAVcast-Pro rodoma **Nėra gyvybės signalo**, pirmiausia ištaisykite tai: [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/).

| Ką matote | Tikėtina priežastis | Pradėkite nuo |
| --- | --- | --- |
| Valdymo skydelis: Antžeminė stotis Nenustatyta arba Nesiunčiama | Nėra paskirties vietos arba išjungta Įjungti telemetriją | [Patikra 1](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/#check-1) |
| Valdymo skydelis rodo Siunčiama antžeminei stotiai, bet antžeminė stotis nieko nemato | Neteisingas IP, ugniasienė arba antžeminė stotis klauso kito prievado | [Patikra 2](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/#check-2) |
| Veikė Wi-Fi, bet per 4G neveikia | Paskirties vieta yra vietinis IP, o ne VPN IP | [Patikra 3](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/#check-3) |
| Anksčiau jungėsi per TCP 5760, po naujinimo nebeveikia | TCP 5760 uždarytas v6.5.0 | [Patikra 4](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/#check-4) |
| Telemetrija rodoma, bet komandos ir režimų keitimas neveikia | Tai paskirties vietai įjungtas Tik skaitymui | [Patikra 5](https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/#check-5) |

## 1 patikra: ar telemetrija siunčiama?

1. Atidarykite **Valdymo skydelis** ir perskaitykite eilutę **Antžeminė stotis** būsenos kortelėje.

   - **Nenustatyta**: paskirties vietos nėra. Pridėkite ją 2 žingsnyje.
   - **Nesiunčiama**: paskirties vieta yra, bet nieko neišsiunčiama.
   - **Siunčiama antžeminei stotiai … · n paketų/s**: telemetrija išeina iš drono. Eikite į 2 patikrą.

2. Eikite į **Antžeminės stotys**. Jei sąrašas tuščias, paspauskite **Pridėti paskirties vietą**.

3. Savo kompiuterio kortelėje įjunkite **Įjungti galinį tašką** ir **Įjungti telemetriją**. Ir vaizdas, ir telemetrija naujoje paskirties vietoje išjungti.

4. Kompiuterio IPv4 adresą įveskite į **Paskirties IP arba serveris** ir palikite **Telemetrijos prievadas** reikšmę `14550`.

![Telemetrijos dalis paskirties vietoje su įjungtu Įjungti telemetriją ir išjungtu Tik skaitymui](https://docs.uavmatrix.com/img/screenshots/uavcast-pro/ground-control--telemetry-enabled.webp)

*Antžeminės stotys: paskirties vieta su įjungta telemetrija.*

> **Netinkami adresai praleidžiami**
>
> UAVcast-Pro priima tik IPv4 adresus, pavyzdžiui, `192.168.1.10`. Jei bandote išsaugoti kompiuterio vardą, gaunate klaidą *Enter a valid IPv4 address, for example 192.168.1.10.* Trūkstamas ar neteisingas adresas neįtraukiamas į telemetrijos maršrutizatorių, o skrydžio valdiklio puslapio **Ryšio patikrinimas** jį nurodo.

## 2 patikra: įsitikinkite, kad antžeminė stotis klauso

UAVcast-Pro siunčia MAVLink per UDP į nustatytą adresą ir prievadą. Antžeminė stotis turi klausyti to prievado.

- **QGroundControl** pagal numatytuosius nustatymus klauso UDP 14550. Jei pakeitėte **Telemetrijos prievadas**, pridėkite UDP ryšio nuorodą tame pačiame prievade skiltyje Application Settings → Comm Links.
- **Mission Planner**: viršutiniame dešiniajame kampe esančiame išskleidžiamajame sąraše pasirinkite **UDP**, paspauskite **Connect** ir priimkite prievadą `14550`.
- Tik viena programa gali klausyti prievado. Uždarykite MAVProxy, antrą QGroundControl ar kitą įrankį, kuris gali užimti 14550.
- Ugniasienėje leiskite įeinantį UDP 14550. Komandos aprašytos [Nėra vaizdo, 3 patikra](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-3).

## 3 patikra: per 4G naudokite VPN adresą

Per 4G dronas nepasiekia vietinio adreso, pavyzdžiui, `192.168.1.20`. Į lauką **Paskirties IP arba serveris** įveskite savo kompiuterio VPN adresą (Fleet Manager VPN, Tailscale ar ZeroTier).

Iš kompiuterio komanda ping patikrinkite droną jo VPN adresu. Jei ping nepavyksta, problema yra VPN: žr. [VPN prijungtas, bet dronas nepasiekiamas](https://docs.uavmatrix.com/lt/troubleshooting/vpn-cant-reach-drone/).

## 4 patikra: TCP 5760 nebeveikia

Nuo v6.5.0 telemetrijos maršrutizatorius nepriima TCP ryšių prievade 5760, todėl duomenis gauna tik pridėtos ir įjungtos antžeminės stotys. Jei anksčiau Mission Planner jungėte per TCP 5760, pridėkite savo kompiuterį kaip paskirties vietą ir jungkitės per UDP.

## 5 patikra: komandos ignoruojamos

Jei telemetrija rodoma, bet armavimas, režimų keitimas ar misijų įkėlimas nieko nedaro, patikrinkite jungiklį **Tik skaitymui** toje paskirties vietoje. **Tik skaitymui** blokuoja viską, kas keistų droną (komandas, režimų keitimą, parametrų ir misijų įrašymą), todėl antžeminė stotis gali tik stebėti. Tai galioja nuo UAVcast-Pro 6.5.3; ankstesnėse versijose **Tik skaitymui** neblokuoja parametrų įrašymo. Kai kurios antžeminės stotys šiame režime rodo įspėjimus, nes dalis jų užklausų lieka neatsakytos.

## Telemetrijos nėra ir toliau

[Atsisiųskite žurnalus](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) pasirinkę **Mavlink tvarkytuvė** ir siųskite juos el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)**. Nurodykite, kurią antžeminę stotį naudojate, ir jos IP adresą.

Susiję: [Antžeminės stotys](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/) · [Prievadai ir protokolai](https://docs.uavmatrix.com/lt/reference/ports-and-protocols/)

Source: https://docs.uavmatrix.com/lt/troubleshooting/no-telemetry-in-gcs/
