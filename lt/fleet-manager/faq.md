# Fleet Manager DUK

> Atsakymai į dažniausius Fleet Manager klausimus: dronų limitai, licencijos, VPN, antžeminės stotys, ArduPilot ir PX4, duomenų saugojimas ir dronų perkėlimas.

### Ko reikia norint naudotis Fleet Manager?

UAVmatrix paskyros ir dronų su įdiegta bei aktyvinta UAVcast-Pro licencija. Kiekvienos drono licencija turi priklausyti organizacijos nariui. Žr. [Licencijos ir įrenginių vietos](https://docs.uavmatrix.com/lt/fleet-manager/licenses/).

### Ar Fleet Manager kainuoja papildomai?

Ne. Fleet Manager įtrauktas į jūsų UAVcast-Pro licenciją. Atskiros prenumeratos nėra, o komandos nariai nemokami.

### Kiek dronų galiu valdyti?

Pats Fleet Manager jokio limito nenustato. Kiekvienam droniui reikia atskiro UAVcast-Pro licencijos aktyvinimo, todėl dronų skaičius priklauso nuo jūsų turimų licencijų ir įrenginių vietų.

### Ar komandos nariams reikia licencijos?

Ne. Galite pakviesti kiek reikia administratorių ir stebėtojų. Žr. [Pakvieskite komandą](https://docs.uavmatrix.com/lt/fleet-manager/team/).

### Kokie yra vaidmenys?

**Savininkas**, **Administratorius** ir **Stebėtojas**. Vaidmens „Narys“ nėra. Žr. [Vaidmenys ir leidimai](https://docs.uavmatrix.com/lt/fleet-manager/team/roles-and-permissions/).

### Iš kur paimti susiejimo kodą?

Iš drono. UAVcast-Pro atidarykite **Parko valdymas → Prisijungti prie Fleet Manager**. Ten rodomas 8 skaitmenų kodas, galiojantis 5 minutes. Jį įveskite Fleet Manager skiltyje **Parkas → Susieti įrenginį**. Žr. [Pridėkite pirmąjį droną](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).

### Ar Fleet Manager veikia per 4G/LTE?

Taip. Dronas jungiasi į Fleet Manager išeinančiai per TCP 8883, todėl veikia už operatoriaus NAT be viešo IP adreso. Operatorius neturi blokuoti 8883 prievado.

### Ar man reikia VPN?

Ne. Fleet Manager nebeturi savo VPN. Jis rodo dronus žemėlapyje ir valdo juos per jų šifruotą ryšį, nieko nereikia nustatyti. Norėdami skraidinti iš MavCraft, prisijunkite per drono tiesioginį ryšį, kuriam VPN nereikia. Tik QGroundControl ir Mission Planner reikia tinklo iki drono, o tam naudojate paties drono Tailscale ar ZeroTier VPN. Žr. [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

### Ar viena antžeminė stotis gali priimti kelis dronus?

Taip. MavCraft programoje prijunkite kiekvieną droną pagal jo Connect ID. Jei QGroundControl ar Mission Planner naudojate per savo VPN, UAVcast-Pro kiekvienam droniui pridėkite paskirties vietą su jo prievadais. Žr. [Telemetrijos ir vaizdo srautas į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/).

### Ar galiu naudoti savo ZeroTier ar Tailscale tinklą?

Taip. Tailscale ar ZeroTier nustatykite UAVcast-Pro programoje, o Fleet Manager jo nepaliečia. Susiejant nebėra VPN žingsnio, o Fleet Manager nebeturi savo VPN, todėl jūsų tinklas yra tai, per ką QGroundControl ar Mission Planner pasiekia droną.

### Ar tai veikia su ArduPilot ir PX4?

Fleet Manager veikia su bet kuriuo MAVLink skrydžio valdikliu, su kuriuo kalba UAVcast-Pro: ArduPilot ar PX4. Gyvas žemėlapis, telemetrija, būsena ir terminalas yra tie patys. Skrydžio režimų valdikliai naudoja ArduPilot režimus Copter, Plane, Rover ir Sub, o misijų komandų sąrašas seka ArduPilot pavadinimus. Todėl su PX4 režimus keiskite ir misijas planuokite antžeminėje stotyje.

### Ar galiu skraidinti droną vien per Fleet Manager?

Fleet Manager gali keisti režimus, armuoti ir pradėti, pristabdyti bei sustabdyti misijas. Jis nėra skirtas rankiniam valdymui lazdele. Visada turėkite pilotą, kuris valdo droną per antžeminę stotį arba RC siųstuvą, ir laikykitės savo vietos taisyklių.

### Kiek laiko saugoma skrydžių istorija?

Pagal numatytuosius nustatymus iki 1 metų. Savininkai ir administratoriai gali ją sutrumpinti iki 7, 14, 30, 60 ar 90 dienų arba 6 mėnesių. Žr. [Skrydžių istorija](https://docs.uavmatrix.com/lt/fleet-manager/map/flight-history/#how-long-history-is-kept).

### Ar galiu eksportuoti skrydžių žurnalus?

Šiuo metu ne. Fleet Manager atkuria skrydžius žemėlapyje, bet failų neeksportuoja ir `.tlog`, DataFlash ar vaizdo įrašų nesaugo.

### Ar Fleet Manager siunčia pranešimus el. paštu?

Kol kas ne. Būsena rodoma gyvai žemėlapyje, parko sąraše ir dronų puslapiuose. Žr. [Būsenos rodikliai ir pranešimai](https://docs.uavmatrix.com/lt/fleet-manager/alerts-and-status/).

### Kas nutinka, kai dronas praranda ryšį?

Po 20 sekundžių be duomenų jis rodomas kaip **NEPRISIJUNGĘS**, o kai ryšys atsistato, prisijungia pats. Ką daro pats orlaivis, nusprendžia skrydžio valdiklio failsafe funkcijos. Ryšio nutrūkimo atveju Fleet Manager nieko nevaldo.

### Kaip perkelti droną į kitą organizaciją?

Pašalinkite jį iš dabartinės organizacijos (tai ištrina jo istoriją ten), tada susiekite jį su nauja organizacija. Žr. [Pašalinkite arba perkelkite droną](https://docs.uavmatrix.com/lt/fleet-manager/fleet/remove-or-transfer/).

### Įsigijau licencijas su kitu el. paštu. Ką daryti?

Pakvieskite tą el. pašto adresą į organizaciją arba paprašykite UAVmatrix palaikymo tarnybos pridėti jį kaip papildomą licencijos el. paštą prie jūsų paskyros. Žr. [Licencijos, įsigytos su kitu el. paštu](https://docs.uavmatrix.com/lt/fleet-manager/licenses/#licenses-bought-with-another-email).

### Ar yra mobilioji programėlė?

Yra telefonams patogus [Supaprastintas rodinys](https://docs.uavmatrix.com/lt/fleet-manager/lite-view/) naršyklėje.

### Ar mano duomenys saugūs?

Kiekvienas dronas turi savo TLS kliento sertifikatą, bendrauja su Fleet Manager per savo šifruotą ryšį, o vaidmenis serveris taiko kiekvienam veiksmui. Žr. [Saugumas ir privatumas](https://docs.uavmatrix.com/lt/fleet-manager/security/).

Source: https://docs.uavmatrix.com/lt/fleet-manager/faq/
