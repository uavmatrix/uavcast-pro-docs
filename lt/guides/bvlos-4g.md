# Skrydis už regos ribų per 4G

> Skraidykite dronu per 4G/LTE su UAVcast-Pro, mobiliojo ryšio modemu ir Fleet Manager VPN: telemetrija ir tiesioginis vaizdas QGroundControl arba Mission Planner.

Šis vadovas nuves jus nuo bandymų stendo iki skrydžio per mobiliojo ryšio tinklą: telemetrija ir tiesioginis vaizdas QGroundControl arba Mission Planner, kur tik abi pusės turi ryšį. Naudojamas VPN iš [Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/), kuris įeina į jūsų UAVcast-Pro licenciją, todėl nei vienai pusei nereikia viešo IP adreso ar prievadų peradresavimo.

**Trukmė:** apie valandą. **Jums reikės:**

- Borto kompiuteris (Raspberry Pi 4 arba 5, arba kita [palaikoma plokštė](https://docs.uavmatrix.com/lt/reference/supported-hardware/)) su įdiegta [UAVcast-Pro](https://docs.uavmatrix.com/lt/get-started/installation/) ir [aktyvinta licencija](https://docs.uavmatrix.com/lt/get-started/license-activation/).
- MAVLink skrydžio valdiklis (ArduPilot arba PX4), USB duomenų kabelis arba TELEM laidai.
- USB 4G/LTE modemas ir duomenų SIM kortelė. Prieš tai telefone išjunkite SIM PIN kodą, tai sutaupys vargo.
- Kamera, jei norite vaizdo.
- Nešiojamasis kompiuteris su QGroundControl arba Mission Planner ir [Tailscale klientas](https://tailscale.com/download).
- [Fleet Manager organizacija](https://docs.uavmatrix.com/lt/fleet-manager/set-up-organization/), kurioje esate savininkas arba administratorius.

> **Taisyklės skrydžiams už regos ribų**
>
> Skrydžiams už regos ribų (BVLOS) daugumoje šalių reikia leidimo. UAVcast-Pro suteikia jums ryšį; eksploatavimo patvirtinimas, rizikos vertinimas ir failsafe nustatymai yra jūsų atsakomybė.

## Kaip viskas susiję

```text
Skrydžio valdiklis ──USB/UART── UAVcast-Pro ──4G──► internetas ──► nešiojamasis kompiuteris
                                    │                               │
                                    └──── Fleet Manager VPN ────────┘
                  telemetrija ir vaizdas per srauto priskyrimo prievadus
```

Dronas siunčia MAVLink ir H.264 vaizdą į jūsų nešiojamojo kompiuterio VPN adresą. VPN leidžia pasiekti nešiojamąjį kompiuterį per 4G taip, lyg abu būtų tame pačiame vietiniame tinkle.

> **Norite naudoti savo VPN?**
>
> Vietoj Fleet Manager galite naudoti savo ZeroTier tinklą arba Tailscale tailnet: žr. [VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/) ir [Nuotolinė prieiga su Tailscale](https://docs.uavmatrix.com/lt/guides/remote-access-tailscale/). Žingsniai 1, 2 ir 7–9 žemiau lieka tokie patys.

## 1. Skrydžio valdiklio prijungimas

1. Prijunkite skrydžio valdiklį prie borto kompiuterio per USB arba prijunkite TELEM prievadą (TX→RX, RX→TX, GND→GND) ir įjunkite MAVLink tame prievade (`SERIALx_PROTOCOL = 2` ArduPilot, `MAV_x_CONFIG` PX4).
2. UAVcast-Pro atidarykite **Skrydžio valdiklis → Ryšys**. Lauke **Ryšio tipas** pasirinkite **USB** arba **UART / nuoseklusis**, o laukuose **Prievadas** ir **Perdavimo sparta** palikite **Automatinis**.
3. Palaukite būsenos **Prisijungta** ir kol lauke **Aparatas** atsiras aparatas. Jei lieka **Nėra gyvybės signalo**, žr. [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/).

## 2. Mobiliojo ryšio modemo sąranka

1. Prijunkite modemą ir atidarykite **Modemas**.
2. Nustatykite **Įjungti mobiliojo ryšio modemą?** į **Taip** ir pasirinkite **Modemo tipas**: **HiLink**, jei modemas veikia kaip USB tinklo adapteris (pavyzdžiui, Huawei E3372h), **Tradicinis (PPP)** visiems kitiems.
3. Tradiciniam modemui palikite **Prieigos taško pavadinimas (neprivaloma)** tuščią. UAVcast-Pro pats suranda jūsų SIM kortelės APN ir jį prisimena.
4. Skiltyje **Modemo informacija** palaukite mobiliojo ryšio operatoriaus ir IPv4 adreso.
5. Eikite į **Tinklai** ir pasirinkite **Modemo prioritetas (lauko režimas)**, kad duomenys keliautų per modemą, net jei aplinkui yra Wi-Fi.

Išsamiau: [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/). Jei modemas prisijungia, bet interneto nėra: [Modemas prisijungęs, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).

## 3. VPN įjungimas programoje Fleet Manager

Programoje Fleet Manager atidarykite **Tinklas**. Jei rodomas **Įjungti VPN tinklą**, pasirinkite jį. Taip sukuriamas jūsų organizacijos privatus tinklas. Žr. [Tinklas ir VPN](https://docs.uavmatrix.com/lt/fleet-manager/network/).

## 4. Drono susiejimas ir prijungimas prie VPN

1. UAVcast-Pro eikite į **Valdymas → Parko valdymas** ir pasirinkite **Prisijungti prie Fleet Manager**. Užsirašykite 8 skaitmenų kodą.
2. Programoje Fleet Manager eikite į **Parkas → Susieti įrenginį**, įveskite kodą ir patvirtinkite įrenginį.
3. Žingsnyje **VPN ryšys** palikite pažymėtą **Įjungti VPN šiam dronui** ir pasirinkite **Baigti susiejimą**.
4. Dronas atsiranda skiltyje **Tinklas → Prijungti įrenginiai** su tipu **UAV** ir adresu `100.x.y.z`.

Visas žingsnis po žingsnio: [Pirmojo drono susiejimas su Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/pair-uav/).

## 5. Nešiojamojo kompiuterio prijungimas prie VPN

1. Įdiekite Tailscale nešiojamajame kompiuteryje. Tailscale paskyros nereikia: Fleet Manager turi savo VPN serverį.
2. Programoje Fleet Manager, skiltyje **Tinklas → Įrenginiai**, nukopijuokite komandą **GCS prisijungimo komanda**, esančią skiltyje **Prijungti įrenginį**, ir paleiskite ją nešiojamajame kompiuteryje kaip administratorius (macOS ir Linux sistemose su `sudo`).
3. Nešiojamasis kompiuteris atsiranda skiltyje **Prijungti įrenginiai**. Stulpelyje **Tipas** pasirinkite **Konfigūruoti**, pasirinkite **Antžeminė valdymo stotis (GCS)** ir spauskite **Baigti sąranką**.
4. Patikrinkite: nešiojamajame kompiuteryje paleiskite `ping <drone VPN IP>`. Dabar galite atidaryti drono žiniatinklio sąsają adresu `http://<drone VPN IP>/`.

Išsamiau ir ekrano nuotraukos: [Antžeminės stoties prijungimas](https://docs.uavmatrix.com/lt/fleet-manager/connect-gcs/).

## 6. Telemetrijos ir vaizdo siuntimas į nešiojamąjį kompiuterį

1. Programoje Fleet Manager eikite į **Tinklas → Srautų priskyrimai** ir pasirinkite **Pridėti priskyrimą**.
2. Pasirinkite droną ir nešiojamąjį kompiuterį, tada pasirinkite **Sukurti priskyrimą**. Fleet Manager siunčia paskirties vietą dronui; ji atsiranda drono puslapyje **Antžeminės stotys** su debesies piktograma.
3. Priskyrimo stulpelyje **Prievadai** perskaitykite vaizdo ir telemetrijos prievadus. Jei tai pirmas dronas nešiojamajame kompiuteryje, prievadai yra numatytieji: `5600` ir `14550`.
4. Nešiojamajame kompiuteryje ugniasienėje leiskite įeinantį UDP srautą per tuos prievadus (komandos – [Nėra vaizdo, 3 patikra](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-3)).

## 7. Kameros paleidimas

1. Atidarykite **Kamera → Kameros nustatymai**, nustatykite **Įjungti kamerą?** į **Taip** ir lauke **Pasirinkti kamerą** pasirinkite kamerą.
2. LTE ryšiui pradėkite nuo **Skiriamoji geba** 1280×720, **Pasirinkite kadrų dažnį** 15–20 ir **Bitų srautas:** apie 1000–1500 kbps.
3. Nustatymai išsisaugo, kai juos keičiate. Jei kamera dar neveikia, spauskite **Pradėti**.

## 8. Antžeminės stoties atidarymas

- **QGroundControl** prisijungia prie UDP 14550 savaime. Vaizdui vaizdo nustatymuose nustatykite **Šaltinis** į **UDP h.264 Video Stream** ir priskyrimo vaizdo prievadą.
- **Mission Planner**: pasirinkite **UDP**, spauskite **Prisijungti** ir įveskite priskyrimo telemetrijos prievadą. Vaizdui nustatykite GStreamer šaltinį, kaip aprašyta puslapyje [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/).

## 9. Bandymas per 4G prieš skrydį

1. Išjunkite borto kompiuterio Wi-Fi arba nuneškite droną toliau nuo jo, kad vienintelis kelias būtų modemas.
2. Patikrinkite valdymo skydelį: **Mobilusis ryšys** prisijungęs, **VPN** prisijungęs, **Antžeminė stotis** – *Siunčiama*, **Vaizdas** veikia.
3. Ryšį stebėkite 10 minučių ant žemės, idealiai pakilimo vietoje. Ieškokite vaizdo sustojimų ir telemetrijos spragų.
4. Skiltyje **Skrydžio valdiklis → Ryšys** patikrinkite **GCS failsafe informacija**. Jei rodoma **Įspėjimas – GCS failsafe išjungtas**, įjunkite GCS failsafe skrydžio valdiklyje (ArduPilot: `FS_GCS_ENABL` Plane, `FS_GCS_ENABLE` Copter; PX4: `NAV_DLL_ACT`) ir pasirinkite jo veiksmą, kad dronas pats reaguotų, kai nutrūksta ryšys.

> **Įrašykite kiekvieną skrydį**
>
> Skiltyje **Kamera → Įrašai → Nustatymai** įjunkite **Įrašyti automatiškai, kai armuota**. Gausite vaizdą ir telemetrijos žurnalą kiekvienam skrydžiui vėlesnei peržiūrai: [Skrydžių įrašymas ir peržiūra](https://docs.uavmatrix.com/lt/guides/recording-flight-review/).

> **UAVnet nutraukiamas**
>
> UAVnet – UAVmatrix talpinamas ZeroTier valdiklis – nutraukiamas, o jo vietą užima Fleet Manager. Jei jūsų dronai šiuo metu naudoja UAVnet tinklą, perkelkite juos į Fleet Manager VPN, kaip aprašyta aukščiau.

## Tolesni žingsniai

- [Srautas į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/)
- [Pataisų pridėjimas iš NTRIP serverio RTK tikslumui](https://docs.uavmatrix.com/lt/guides/rtk-ntrip-caster/)
- Valdote kelis dronus? [Dronų parko įtraukimas su Fleet Manager](https://docs.uavmatrix.com/lt/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/lt/guides/bvlos-4g/
