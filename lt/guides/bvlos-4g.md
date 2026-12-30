# Skrydis už regos ribų per 4G

> Skraidykite dronu per 4G/LTE su UAVcast-Pro, mobiliojo ryšio modemu ir savo Tailscale ar ZeroTier VPN: telemetrija ir tiesioginis vaizdas QGroundControl arba Mission Planner.

Šis vadovas nuves jus nuo bandymų stendo iki skrydžio per mobiliojo ryšio tinklą: telemetrija ir tiesioginis vaizdas QGroundControl arba Mission Planner, kur tik abi pusės turi ryšį. Per 4G dronas neturi viešo adreso, kurį nešiojamasis kompiuteris galėtų pasiekti, todėl dronas ir nešiojamasis kompiuteris prisijungia prie to paties VPN – jūsų pačių Tailscale tailnet ar ZeroTier tinklo – ir nei vienai pusei nereikia viešo IP adreso ar prievadų peradresavimo.

[Fleet Manager](https://docs.uavmatrix.com/lt/fleet-manager/) parodo ir valdo droną visai be VPN; šis vadovas skirtas tada, kai norite dar ir savo antžeminės stoties.

**Trukmė:** apie valandą. **Jums reikės:**

- Borto kompiuteris (Raspberry Pi 4 arba 5, arba kita [palaikoma plokštė](https://docs.uavmatrix.com/lt/reference/supported-hardware/)) su įdiegta [UAVcast-Pro](https://docs.uavmatrix.com/lt/get-started/installation/) ir [aktyvinta licencija](https://docs.uavmatrix.com/lt/get-started/license-activation/).
- MAVLink skrydžio valdiklis (ArduPilot arba PX4), USB duomenų kabelis arba TELEM laidai.
- USB 4G/LTE modemas ir duomenų SIM kortelė. Prieš tai telefone išjunkite SIM PIN kodą, tai sutaupys vargo.
- Kamera, jei norite vaizdo.
- Nešiojamasis kompiuteris su QGroundControl arba Mission Planner ir [Tailscale klientas](https://tailscale.com/download) arba ZeroTier.
- Jūsų pačių Tailscale tailnet ar ZeroTier tinklas su paskyra, kuria galite prijungti įrenginius.

> **Taisyklės skrydžiams už regos ribų**
>
> Skrydžiams už regos linijos ribų (BVLOS) daugumoje šalių reikia leidimo. UAVcast-Pro suteikia jums ryšį; eksploatavimo patvirtinimas, rizikos vertinimas ir failsafe nustatymai yra jūsų atsakomybė.

## Kaip viskas susiję

```text
Flight controller ──USB/UART── UAVcast-Pro ──4G──► internet ──► laptop
                                    │                               │
                                    └──── your VPN (Tailscale/ZeroTier) ────┘
                           telemetry and video to the laptop's VPN address
```

Dronas siunčia MAVLink ir H.264 vaizdą į jūsų nešiojamojo kompiuterio VPN adresą. VPN leidžia pasiekti nešiojamąjį kompiuterį per 4G taip, lyg abu būtų tame pačiame vietiniame tinkle.

## 1. Skrydžio valdiklio prijungimas

1. Prijunkite skrydžio valdiklį prie borto kompiuterio per USB arba prijunkite TELEM prievadą (TX→RX, RX→TX, GND→GND) ir įjunkite MAVLink tame prievade (`SERIALx_PROTOCOL = 2` ArduPilot, `MAV_x_CONFIG` PX4).
2. UAVcast-Pro atidarykite **Skrydžio valdiklis → Ryšys**. Skiltyje **Ryšio tipas** pasirinkite **USB** arba **UART / nuoseklusis**, o laukuose **Prievadas** ir **Perdavimo sparta** palikite **Automatinis**.
3. Palaukite būsenos **Prisijungta** ir kol lauke **Aparatas** atsiras aparatas. Jei lieka **Nėra gyvybės signalo**, žr. [Nėra MAVLink heartbeat signalo](https://docs.uavmatrix.com/lt/troubleshooting/no-mavlink-heartbeat/).

## 2. Mobiliojo ryšio modemo sąranka

1. Prijunkite modemą ir atidarykite **Modemas**.
2. Nustatykite **Įjungti mobiliojo ryšio modemą?** į **Taip** ir pasirinkite **Modemo tipas**: **HiLink**, jei modemas veikia kaip USB tinklo adapteris (pavyzdžiui, Huawei E3372h), **Tradicinis (PPP)** visiems kitiems.
3. Tradiciniam modemui palikite **Prieigos taško pavadinimas (neprivaloma)** tuščią. UAVcast-Pro pats suranda jūsų SIM kortelės APN ir jį prisimena.
4. Skiltyje **Modemo informacija** palaukite mobiliojo ryšio operatoriaus ir IPv4 adreso.
5. Eikite į **Tinklai** ir pasirinkite **Modemo prioritetas (lauko režimas)**, kad duomenys keliautų per modemą, net jei aplinkui yra Wi-Fi.

Išsamiau: [Mobiliojo ryšio modemas](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/cellular-modem/). Jei modemas prisijungia, bet interneto nėra: [Modemas prisijungęs, bet interneto nėra](https://docs.uavmatrix.com/lt/troubleshooting/modem-no-internet/).

## 3. Dronas prijungiamas prie VPN

1. UAVcast-Pro atidarykite **Virtualus privatus tinklas** nustatymus ir nustatykite **Įjungti VPN** į **Taip**.
2. Pasirinkite **Tailscale** arba **ZeroTier** ir prijunkite droną: Tailscale atveju naudokite **Prisijungimas per naršyklę → Generuoti prisijungimo URL** arba **Autentifikavimo raktas**; ZeroTier atveju įveskite savo **Tinklo ID** ir autorizuokite droną ZeroTier valdiklyje.
3. Palaukite, kol **VPN informacija** rodys **Prisijungta** su adresu `100.x.y.z` (Tailscale) arba `10.x` (ZeroTier).

Išsamiau: [Dronas per 4G su VPN](https://docs.uavmatrix.com/lt/uavcast-pro/connectivity/vpn/) ir [Nuotolinė prieiga su Tailscale](https://docs.uavmatrix.com/lt/guides/remote-access-tailscale/).

## 4. Nešiojamasis kompiuteris prijungiamas prie to paties VPN

1. Įdiekite Tailscale ar ZeroTier klientą nešiojamajame kompiuteryje ir prisijunkite prie to paties tailnet ar tinklo.
2. Užsirašykite nešiojamojo kompiuterio VPN adresą: `tailscale ip` (arba Tailscale programa) arba ZeroTier adapterio adresą.
3. Patikrinkite: iš nešiojamojo kompiuterio paleiskite `ping <drone VPN IP>`. Dabar galite atidaryti drono žiniatinklio sąsają adresu `http://<drone VPN IP>/`.

## 5. Telemetrijos ir vaizdo siuntimas į nešiojamąjį kompiuterį

1. UAVcast-Pro atidarykite **Ground Control Stations** ir spauskite **Pridėti paskirties vietą**.
2. Lauke **Paskirties IP arba serveris** įveskite nešiojamojo kompiuterio **VPN** adresą, o ne jo Wi-Fi adresą.
3. Nustatykite telemetrijos ir vaizdo prievadus. Numatytieji yra `14550` ir `5600`. Įjunkite **Įjungti telemetriją** ir **Įjungti vaizdą**.
4. Nešiojamajame kompiuteryje ugniasienėje leiskite įeinantį UDP per tuos prievadus (komandos – [Nėra vaizdo, 3 patikra](https://docs.uavmatrix.com/lt/troubleshooting/no-video-in-gcs/#check-3)).

## 6. Kameros paleidimas

1. Atidarykite **Kamera → Kameros nustatymai**, nustatykite **Įjungti kamerą?** į **Taip** ir lauke **Pasirinkti kamerą** pasirinkite kamerą.
2. LTE ryšiui pradėkite nuo **Skiriamoji geba** 1280×720, **FPS** 15–20 ir **Bitų srautas:** apie 1000–1500 kbps.
3. Nustatymai išsisaugo, kai juos keičiate. Jei kamera dar neveikia, spauskite **Pradėti**.

## 7. Antžeminės stoties atidarymas

- **QGroundControl** prisijungia prie UDP 14550 savaime. Vaizdui vaizdo nustatymuose nustatykite **Source** į **UDP h.264 Video Stream** ir paskirties vietos vaizdo prievadą.
- **Mission Planner**: pasirinkite **UDP**, spauskite **Connect** ir įveskite paskirties vietos telemetrijos prievadą. Vaizdui nustatykite GStreamer šaltinį, kaip aprašyta puslapyje [Mission Planner](https://docs.uavmatrix.com/lt/uavcast-pro/ground-stations/mission-planner/).

## 8. Bandymas per 4G prieš skrydį

1. Išjunkite borto kompiuterio Wi-Fi arba nuneškite droną toliau nuo jo, kad vienintelis kelias būtų modemas.
2. Patikrinkite valdymo skydelį: **Mobilusis ryšys** prisijungęs, **VPN** prisijungęs, **Antžeminė stotis** – *Siunčiama*, **Vaizdas** veikia.
3. Ryšį stebėkite 10 minučių ant žemės, idealiai pakilimo vietoje. Ieškokite vaizdo sustojimų ir telemetrijos spragų.
4. Skiltyje **Skrydžio valdiklis → Ryšys** patikrinkite **GCS failsafe informacija**. Jei rodoma **Warning - Failsafe Disabled**, įjunkite GCS failsafe skrydžio valdiklyje (ArduPilot: `FS_GCS_ENABL` Plane, `FS_GCS_ENABLE` Copter; PX4: `NAV_DLL_ACT`) ir pasirinkite jo veiksmą, kad dronas pats reaguotų, kai nutrūksta ryšys.

> **Įrašykite kiekvieną skrydį**
>
> Skiltyje **Kamera → Įrašai → Nustatymai** įjunkite **Įrašyti automatiškai, kai armuota**. Gausite vaizdą ir telemetrijos žurnalą kiekvienam skrydžiui vėlesnei peržiūrai: [Skrydžių įrašymas ir peržiūra](https://docs.uavmatrix.com/lt/guides/recording-flight-review/).

> **UAVnet nutraukiamas**
>
> UAVnet – UAVmatrix talpinamas ZeroTier valdiklis – nutraukiamas. Jei jūsų dronai šiuo metu naudoja UAVnet tinklą, perkelkite juos į savo Tailscale ar ZeroTier tinklą, kaip aprašyta aukščiau.

## Tolesni žingsniai

- [Srautas į kelias antžemines stotis](https://docs.uavmatrix.com/lt/guides/multiple-ground-stations/)
- [Pataisų pridėjimas iš NTRIP serverio RTK tikslumui](https://docs.uavmatrix.com/lt/guides/rtk-ntrip-caster/)
- Valdote kelis dronus? [Dronų parko įtraukimas su Fleet Manager](https://docs.uavmatrix.com/lt/guides/fleet-onboarding/)

Source: https://docs.uavmatrix.com/lt/guides/bvlos-4g/
