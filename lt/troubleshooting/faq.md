# Dažniausiai užduodami klausimai

> Trumpi atsakymai apie UAVcast-Pro įrangą, LTE modemus, antžemines stotis, prievadus, veikimą be interneto, licencijavimą, naujinimus, įrašymą ir Fleet Manager susiejimą.

## Įranga ir diegimas

### Ar man reikia LTE modemo?

Ne. UAVcast-Pro veikia per bet kurį IP ryšį: 4G/LTE, Wi-Fi ar Ethernet. Modemas leidžia skristi už Wi-Fi zonos ribų. Daugelis pilotų bando Wi-Fi ryšiu, o prieš skrydį persijungia į modemą: **Tinklai → Tinklo prioritetas → Modemo prioritetas (lauko režimas)**.

### Kurie kompiuteriai tinka UAVcast-Pro?

Bet kuri 64 bitų Linux plokštė ar kompiuteris su arm64 arba amd64 architektūra, veikiantys su Raspberry Pi OS, Debian ar Ubuntu: Raspberry Pi Zero 2 W, 3, 4 ir 5, NVIDIA Jetson, Orange Pi ir x86 mini PC. Vaizdui patogiausias pasirinkimas – Raspberry Pi 4 arba 5. Žr. [Palaikoma įranga](https://docs.uavmatrix.com/lt/reference/supported-hardware/).

### Kurie skrydžio valdikliai palaikomi?

Bet kuris skrydžio valdiklis, kalbantis MAVLink per USB ar TELEM prievadą: ArduPilot (Copter, Plane, Rover, VTOL ir kiti aparatų tipai) bei PX4 ant Pixhawk ir Cube šeimos plokščių, Matek ir panašių. Telemetrija, vaizdas ir siuntimas į antžemines stotis veikia su visais jais. Skrydžio režimų mygtukuose skrydžio žemėlapyje ir programoje Fleet Manager naudojami ArduPilot režimų pavadinimai; su PX4 režimus keiskite antžeminėje stotyje.

### Ar galiu jungtis per skrydžio valdiklio USB prievadą?

Taip, tai paprasčiausias variantas: prijunkite ir palikite lauke **Prievadas** reikšmę **Automatinis**. Naudokite trumpą kabelį, kuris perduoda duomenis. Jei valdiklis neaptinkamas, žr. [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/).

## Antžeminės stotys ir tinklas

### Kurios antžeminės stotys veikia?

Bet kuri programa, priimanti MAVLink per UDP, pavyzdžiui, QGroundControl, Mission Planner ir MAVProxy. Vaizdas perduodamas H.264 per RTP/UDP, todėl QGroundControl ir Mission Planner jį atkuria tiesiogiai. Veikia ir GStreamer bei VLC: žr. [Antžeminės stotys ir vaizdas](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/).

### Ar kelios antžeminės stotys gali stebėti vienu metu?

Taip. Kiekvienam kompiuteriui pridėkite po vieną paskirties vietą skiltyje **Antžeminės stotys**, kiekvienai su savo vaizdo ir telemetrijos jungikliais. Stotims, kurios turi tik stebėti, naudokite **Tik skaitymui**. Žr. [Srauto siuntimas į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/).

### Kuriuos prievadus naudoja UAVcast-Pro?

Pagal numatytuosius nustatymus telemetrija siunčiama į UDP **14550**, o vaizdas – į UDP **5600** kiekvienai antžeminei stotiai. Antra kamera naudoja vaizdo prievadą + 1, o garsas – vaizdo prievadą + 2. Žiniatinklio sąsaja veikia prievade **80**. Visą sąrašą rasite [Prievadai ir protokolai](https://docs.uavmatrix.com/lt/reference/ports-and-protocols/).

### Ar reikia prievadų peradresavimo maršrutizatoriuje?

Ne. Per 4G įjunkite droną ir antžeminę stotį į tą patį VPN: Fleet Manager VPN (įtrauktas į jūsų licenciją) arba savo Tailscale ar ZeroTier tinklą. Dronas telemetriją ir vaizdą siunčia į antžeminės stoties VPN adresą. Žr. [Skrydis už vizualaus matomumo ribų per 4G](https://docs.uavmatrix.com/lt/guides/bvlos-4g/).

### Ar galima jungtis per TCP 5760?

Ne. Nuo v6.5.0 TCP 5760 uždarytas, todėl duomenis gauna tik pridėtos ir įjungtos antžeminės stotys. Pridėkite savo kompiuterį kaip paskirties vietą ir jungkitės per UDP.

### Ar veikia be interneto?

Taip. Skrydžio valdiklio ryšys, telemetrija ir vaizdas pradeda veikti įjungus maitinimą, nelaukdami interneto, todėl veikia vietinis Wi-Fi tinklas ar radijo ryšys. Licencijai aktyvuoti interneto reikia vieną kartą. Vėliau licencijos patikra, nepavykusi dėl prarasto ryšio, įrenginio neišjungia.

## Licencija ir paskyra

> Dronui aktyvinti reikia UAVcast-Pro licencijos. Įsigykite ją UAVmatrix parduotuvėje.
>
> [Įsigyti UAVcast-Pro](https://uavmatrix.com/lt/checkout) · [Žr. planus ir kainas](https://uavmatrix.com/lt/products)

### Mano licencija neaktyvuojasi. Ką daryti?

Žr. [Licencija neaktyvuojasi](https://docs.uavmatrix.com/lt/troubleshooting/license-activation-failed/). Dažniausios priežastys: neteisingai įvestas raktas, nėra laisvos įrenginio vietos arba įrenginyje nėra interneto.

### Kas nutinka, kai licencijos galiojimas baigiasi?

UAVcast-Pro užrakinamas: žiniatinklio sąsaja atveria tik **Programa**, o telemetrija, vaizdas ir kitos paslaugos sustoja, kol pratęsiate licenciją. Pratęskite ją parduotuvėje prieš galiojimo pabaigos datą, tada drone paspauskite **Patikrinti**, kad patvirtintumėte raktą. Žr. [Kai licencijos galiojimas baigiasi](https://docs.uavmatrix.com/lt/get-started/license-activation/#when-a-license-expires).

### Ar Fleet Manager įtrauktas į mano licenciją?

Taip. Fleet Manager, įskaitant jo VPN, įtrauktas į jūsų UAVcast-Pro licenciją be papildomo mokesčio.

### Pakeičiau SD kortelę. Ar man reikia naujos licencijos?

Ne, bet įrenginys laikomas nauju ir užima laisvą vietą. Senąjį įrašą išregistruokite skiltyje **Programa → Licencijų tvarkytuvė → Aktyvinti įrenginiai**.

### Ar Fleet Manager yra atskiras produktas?

Fleet Manager – tai UAVmatrix žiniatinklio programa daugeliui dronų valdyti adresu [fleet-manager.uavmatrix.com](https://fleet-manager.uavmatrix.com/). Ji įtraukta į jūsų UAVcast-Pro licenciją. Prisijungiate su savo uavmatrix.com paskyra, o kiekvienam susietam dronui reikalinga aktyvi UAVcast-Pro licencija, priklausanti jūsų organizacijos nariui. Žr. [Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/).

### Kaip susieti droną su Fleet Manager?

Programoje UAVcast-Pro atidarykite **Parko valdymas** ir paspauskite **Prisijungti prie Fleet Manager**. Fleet Manager per 5 minutes įveskite 8 skaitmenų kodą skiltyje **Parkas → Susieti įrenginį**. Žr. [Pirmojo drono susiejimas](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/) ir, jei nepavyksta, [Susiejimo kodas netinkamas arba pasibaigęs](https://docs.uavmatrix.com/lt/troubleshooting/pairing-code-invalid/).

## Atnaujinimai ir duomenys

### Kaip atnaujinti UAVcast-Pro?

Eikite į **Programa → Atnaujinti programą**, pasirinkite versiją lauke **Pasirinkite versiją atnaujinimui** ir paspauskite **Atnaujinti dabar**. Jei kortelėje rodoma **Laukiama paleidimo iš naujo**, paspauskite **Paleisti iš naujo dabar**. Taip pat galite tiesiog dar kartą paleisti diegimo programą.

### Ar galiu importuoti nustatymus iš v4 ar v5?

Ne. v6 naudoja naują duomenų bazę, todėl po švaraus diegimo nustatymus reikia nustatyti iš naujo. v6 viduje nustatymus tarp diegimų galima perkelti su **Programa → Duomenų bazė → Kurti duomenų bazės atsarginę kopiją** ir **Atkurti duomenų bazę**.

### Ar UAVcast-Pro gali įrašyti vaizdą?

Taip, nuo v6.5.1. Jis įrašo kamerą 1 ir 2 iš skrydžio žemėlapio arba automatiškai, kol dronas armuotas, kartu su telemetrijos žurnalu. Žr. [Skrydžių įrašymas ir peržiūra](https://docs.uavmatrix.com/lt/guides/recording-flight-review/).

### Kur UAVcast-Pro saugo savo failus?

Kataloge `/opt/uavcast-pro`: duomenų bazė `uavcast.db`, katalogai `logs/`, `recordings/` ir `missions/`. Žr. [Paslaugos ir failai](https://docs.uavmatrix.com/lt/reference/services-and-files/).

### Pamiršau administratoriaus slaptažodį.

Žiniatinklio sąsajoje slaptažodžio atstatymo nėra. Kitas administratorius gali ištrinti jūsų naudotoją skiltyje **Naudotojai** ir sukurti jį iš naujo. Jei buvote vienintelis administratorius, atkurti savarankiškai nepavyks: susisiekite el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** ir pateikite duomenis, nurodytus skyriuje [Administratoriaus slaptažodžio pamiršimas](https://docs.uavmatrix.com/lt/uavcast-pro/users/#forgot-the-admin-password).

### Kur gauti pagalbos?

Surinkite žurnalus pagal [Žurnalų surinkimas palaikymui](https://docs.uavmatrix.com/lt/troubleshooting/collect-logs/) aprašymą ir rašykite el. paštu **[support@uavmatrix.com](mailto:support@uavmatrix.com)** arba klauskite [UAVmatrix Discord](https://discord.gg/xwqMTXh) serveryje.

Source: https://docs.uavmatrix.com/lt/troubleshooting/faq/
